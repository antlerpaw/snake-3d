import {test} from 'node:test';
import assert from 'node:assert/strict';
import {astarPath, verifyPathSafety, chooseAutopilotMove, spawnPortalPair,
        portalMap, planBlizzardDrift, planLightningColumn, lightningPhase, key}
  from '../snake-depth.js';

const seeded = seed => () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

test('A* finds shortest path around obstacles', () => {
  const blocked = new Set(['1,0','1,1','1,2']);
  const p = astarPath({x:0,z:0}, {x:2,z:0}, {N:5, blocked});
  assert.equal(p.length, 8); // down around the wall and back up
  assert.deepEqual(p[p.length-1], {x:2,z:0});
});

test('A* uses portal shortcut', () => {
  const portals = portalMap([{a:{x:1,z:0}, b:{x:18,z:0}}]);
  const p = astarPath({x:0,z:0}, {x:19,z:0}, {N:21, portals});
  assert.equal(p.length, 2);
});

test('safety verification rejects a trapping apple', () => {
  // Apple in a 1-wide pocket: eating it leaves no route back to the tail.
  const snake = [{x:2,z:1},{x:2,z:2},{x:2,z:3},{x:1,z:3},{x:0,z:3}];
  const obstacles = [{x:1,z:0},{x:3,z:0},{x:1,z:1},{x:3,z:1}];
  const v = verifyPathSafety(snake, [{x:2,z:0}], {N:6, obstacles});
  assert.equal(v.safe, false);
});

test('autopilot takes verified safe apple path', () => {
  const snake = [{x:5,z:10},{x:4,z:10},{x:3,z:10}];
  const m = chooseAutopilotMove({snake, dir:{x:1,z:0}, apple:{x:9,z:10}, N:21});
  assert.deepEqual(m.dir, {x:1,z:0});
  assert.equal(m.verified, true);
  assert.equal(m.pathLength, 4);
});

test('autopilot refuses trapping apple, stays tail-reachable', () => {
  const snake = [{x:2,z:2},{x:2,z:3},{x:2,z:4},{x:1,z:4},{x:0,z:4},{x:0,z:5}];
  const obstacles = [{x:1,z:0},{x:3,z:0},{x:1,z:1},{x:3,z:1}];
  const m = chooseAutopilotMove({snake, dir:{x:0,z:-1}, apple:{x:2,z:0}, obstacles, N:8});
  assert.equal(m.verified, false);
  assert.equal(m.safe, true);
  assert.notDeepEqual(m.dir, {x:0,z:-1}); // does not dive into the pocket
});

test('autopilot survives a long solo run', () => {
  const rng = seeded(42), N = 21;
  let snake = [{x:5,z:10},{x:4,z:10},{x:3,z:10}], dir = {x:1,z:0};
  const obstacles = [];
  for (let i=3;i<=7;i++){obstacles.push({x:i,z:5});obstacles.push({x:N-1-i,z:N-6});}
  const place = () => { for (;;) { const c = {x:Math.floor(rng()*N), z:Math.floor(rng()*N)};
    if (!snake.some(s=>key(s)===key(c)) && !obstacles.some(s=>key(s)===key(c))) return c; } };
  let apple = place(), eaten = 0;
  for (let t=0;t<2500;t++) {
    const m = chooseAutopilotMove({snake, dir, apple, obstacles, N});
    assert.ok(m, 'autopilot must always have a move at tick ' + t);
    dir = m.dir;
    const head = {x:snake[0].x+dir.x, z:snake[0].z+dir.z};
    assert.ok(head.x>=0 && head.z>=0 && head.x<N && head.z<N, 'wall at ' + t);
    assert.ok(!obstacles.some(s=>key(s)===key(head)), 'obstacle at ' + t);
    const eats = key(head) === key(apple);
    assert.ok(!snake.slice(0, eats?snake.length:-1).some(s=>key(s)===key(head)), 'tail bite at ' + t);
    snake.unshift(head);
    if (eats) { eaten++; apple = place(); } else snake.pop();
  }
  assert.ok(eaten >= 25, 'ate only ' + eaten);
});

test('portal pair spawns fair and far apart', () => {
  const rng = seeded(7);
  const snake = [{x:10,z:10},{x:9,z:10},{x:8,z:10}];
  const p = spawnPortalPair({rng, N:21, snake, apple:{x:15,z:10}, tick:100});
  assert.ok(p);
  assert.ok(Math.abs(p.a.x-p.b.x)+Math.abs(p.a.z-p.b.z) >= 8);
  for (const c of [p.a,p.b])
    assert.ok(Math.abs(c.x-10)+Math.abs(c.z-10) >= 4);
  assert.equal(p.untilTick, 340);
});

test('blizzard drift never seals off the apple or spawns on head', () => {
  const rng = seeded(99), N = 11;
  const snake = [{x:5,z:5},{x:4,z:5},{x:3,z:5}], apple = {x:9,z:5};
  let hazards = [];
  for (let t=0;t<200;t++) {
    const d = planBlizzardDrift({rng, N, snake, apple, hazards, tick:t});
    if (d) {
      assert.ok(Math.abs(d.x-5)+Math.abs(d.z-5) >= 4);
      assert.notEqual(key(d), key(apple));
      hazards.push(d);
    }
    const blocked = new Set([...snake.slice(0,-1),
      ...hazards.filter(h=>t<h.until)].map(key));
    assert.ok(astarPath(snake[0], apple, {N, blocked}), 'apple sealed at ' + t);
  }
  assert.ok(hazards.length > 5);
});

test('lightning column is telegraphed, gapped and fair', () => {
  const rng = seeded(5), N = 21;
  const snake = [{x:10,z:10},{x:9,z:10},{x:8,z:10}];
  for (let i=0;i<50;i++) {
    const col = planLightningColumn({rng, N, snake, apple:{x:15,z:10}, tick:0});
    assert.ok(col);
    assert.ok(col.cells.length >= N - 2); // gap, plus apple cell skipped if in column
    const headAt = col.vertical ? 10 : 10;
    assert.ok(Math.abs(col.at - headAt) >= 3);
    assert.equal(lightningPhase(col, 0), 'warning');
    assert.equal(lightningPhase(col, col.warnUntil), 'strike');
    assert.equal(lightningPhase(col, col.strikeUntil), 'done');
  }
});
