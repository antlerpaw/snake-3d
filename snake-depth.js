// Snake 3D depth systems: A* autopilot with safety verification,
// dynamic portal pairs, and fair real weather hazards.
// Pure logic (no THREE / DOM) so it is unit-testable in Node.

export const DIRS = [{x:1,z:0},{x:-1,z:0},{x:0,z:1},{x:0,z:-1}];
export const key = c => c.x + ',' + c.z;
const manhattan = (a,b) => Math.abs(a.x-b.x) + Math.abs(a.z-b.z);

function neighbors(c, {N, blocked, portals, wrap}) {
  const out = [];
  for (const d of DIRS) {
    let n = {x:c.x+d.x, z:c.z+d.z};
    if (wrap) n = {x:(n.x+N)%N, z:(n.z+N)%N};
    else if (n.x<0 || n.z<0 || n.x>=N || n.z>=N) continue;
    // Stepping onto a portal cell exits at its pair (same cost as the step).
    const exit = portals && portals.get(key(n));
    if (exit) n = {...exit};
    if (blocked && blocked.has(key(n))) continue;
    out.push(n);
  }
  return out;
}

// A* search. Returns the path (excluding start, including goal) or null.
// Heuristic stays admissible with portals by falling back to 0 when portals
// exist (a portal can shortcut Manhattan distance arbitrarily).
export function astarPath(start, goal, opts) {
  const {N, blocked = new Set(), portals = null, wrap = false} = opts;
  if (key(start) === key(goal)) return [];
  const h = c => (portals && portals.size) || wrap ? 0 : manhattan(c, goal);
  const open = [{c:start, g:0, f:h(start)}];
  const came = new Map(), gScore = new Map([[key(start), 0]]), closed = new Set();
  while (open.length) {
    let bi = 0;
    for (let i=1;i<open.length;i++) if (open[i].f < open[bi].f) bi = i;
    const {c, g} = open.splice(bi,1)[0];
    if (key(c) === key(goal)) {
      const path = [c]; let k = key(c);
      while (came.has(k)) { const p = came.get(k); path.unshift(p); k = key(p); }
      return path.slice(1);
    }
    if (closed.has(key(c))) continue;
    closed.add(key(c));
    for (const n of neighbors(c, {N, blocked, portals, wrap})) {
      if (closed.has(key(n))) continue;
      const ng = g + 1;
      if (ng < (gScore.get(key(n)) ?? Infinity)) {
        gScore.set(key(n), ng); came.set(key(n), c);
        open.push({c:n, g:ng, f:ng + h(n)});
      }
    }
  }
  return null;
}

export function floodSpace(start, {N, blocked = new Set(), portals = null, wrap = false, cap = 400}) {
  const seen = new Set([key(start)]), q = [start];
  while (q.length && seen.size < cap) {
    const c = q.pop();
    for (const n of neighbors(c, {N, blocked, portals, wrap}))
      if (!seen.has(key(n))) { seen.add(key(n)); q.push(n); }
  }
  return seen.size;
}

// Simulate following `path` (growing by `growth` at the end), then verify the
// new head can still reach the new tail — the classic snake safety proof.
export function verifyPathSafety(snake, path, {N, obstacles = [], portals = null, wrap = false, growth = 1}) {
  const virt = snake.map(c => ({...c}));
  for (const step of path) { virt.unshift({...step}); virt.pop(); }
  for (let i=0;i<growth;i++) virt.push({...virt[virt.length-1]});
  const head = virt[0], tail = virt[virt.length-1];
  const blocked = new Set([...virt.slice(0,-1), ...obstacles].map(key));
  blocked.delete(key(tail));
  const tailPath = astarPath(head, tail, {N, blocked, portals, wrap});
  const space = floodSpace(head, {N, blocked, portals, wrap});
  return {safe: tailPath !== null, tailDist: tailPath ? tailPath.length : Infinity, space, virtualSnake: virt};
}

// Full autopilot decision.
// 1. A* to the apple; take it only if eating it keeps the tail reachable.
// 2. Otherwise pick the move that keeps the tail reachable with the most
//    breathing room (stall / chase tail until a safe apple path opens).
export function chooseAutopilotMove({snake, dir, apple, obstacles = [], hazards = [], N,
                                     weights = {apple:3, space:.35, tail:.6},
                                     portals = null, wrap = false}) {
  const head = snake[0], tail = snake[snake.length-1];
  const blocked = new Set([...snake.slice(0,-1), ...obstacles, ...hazards].map(key));
  blocked.delete(key(apple));
  const applePath = astarPath(head, apple, {N, blocked, portals, wrap});
  if (applePath && applePath.length) {
    const v = verifyPathSafety(snake, applePath, {N, obstacles:[...obstacles, ...hazards], portals, wrap});
    if (v.safe) return {dir: stepDir(head, applePath[0], N, wrap, portals),
                        pathLength: applePath.length, safe:true, verified:true, space:v.space};
  }
  let best = null, bestScore = -Infinity;
  for (const d of DIRS) {
    if (d.x === -dir.x && d.z === -dir.z) continue;
    let c = {x:head.x+d.x, z:head.z+d.z};
    if (wrap) c = {x:(c.x+N)%N, z:(c.z+N)%N};
    else if (c.x<0 || c.z<0 || c.x>=N || c.z>=N) continue;
    const exit = portals && portals.get(key(c));
    if (exit) c = {...exit};
    if (blocked.has(key(c))) continue;
    const eats = key(c) === key(apple);
    const virt = [c, ...snake.slice(0, eats ? snake.length : -1)];
    const vBlocked = new Set([...virt.slice(0,-1), ...obstacles, ...hazards].map(key));
    vBlocked.delete(key(virt[virt.length-1]));
    const tailPath = astarPath(c, virt[virt.length-1], {N, blocked:vBlocked, portals, wrap});
    const space = floodSpace(c, {N, blocked:vBlocked, portals, wrap});
    const appleDist = applePath ? manhattan(c, apple) : 0;
    const score = (tailPath ? 1000 : 0) + (space >= snake.length ? 500 : 0) + space * weights.space
      - (tailPath ? tailPath.length : 60) * weights.tail
      - appleDist * weights.apple * .1
      - (space < snake.length ? (snake.length-space) * 8 : 0);
    if (score > bestScore) { bestScore = score;
      best = {dir:d, pathLength: applePath ? applePath.length : 999,
              safe: tailPath !== null, verified:false, space}; }
  }
  return best;
}

function stepDir(head, next, N, wrap, portals) {
  // If the first A* step lands through a portal, direction is toward the
  // portal entrance, which may not be `next` itself; find it by probing.
  for (const d of DIRS) {
    let c = {x:head.x+d.x, z:head.z+d.z};
    if (wrap) c = {x:(c.x+N)%N, z:(c.z+N)%N};
    const exit = portals && portals.get(key(c));
    if (exit) c = {...exit};
    if (key(c) === key(next)) return d;
  }
  return {x:Math.sign(next.x-head.x), z:Math.sign(next.z-head.z)};
}

// ---- Dynamic portal pairs -------------------------------------------------
// Fair spawn: both ends far from the head/apple, far from each other, on
// free cells. Returns {a, b, bornTick, untilTick} or null.
export function spawnPortalPair({rng = Math.random, N, snake, apple, obstacles = [], hazards = [],
                                 tick = 0, life = 240, minPairDist = 8, minHeadDist = 4}) {
  const bad = new Set([...snake, ...obstacles, ...hazards, apple].map(key));
  const free = () => {
    for (let i=0;i<300;i++) {
      const c = {x:Math.floor(rng()*N), z:Math.floor(rng()*N)};
      if (bad.has(key(c))) continue;
      if (manhattan(c, snake[0]) < minHeadDist) continue;
      if (manhattan(c, apple) < 3) continue;
      return c;
    }
    return null;
  };
  const a = free(); if (!a) return null;
  bad.add(key(a));
  for (let i=0;i<300;i++) {
    const b = free();
    if (b && manhattan(a,b) >= minPairDist)
      return {a, b, bornTick: tick, untilTick: tick + life};
  }
  return null;
}
export function portalMap(pairs) {
  const m = new Map();
  for (const p of pairs) { m.set(key(p.a), p.b); m.set(key(p.b), p.a); }
  return m;
}

// ---- Real weather hazards (fair rules) ------------------------------------
// Blizzard: snowdrifts grow in clusters next to existing drifts. A drift is
// only placed if the head can still A*-reach the apple afterwards, drifts
// melt after `life` ticks, and nothing spawns near the head or on the apple.
export function planBlizzardDrift({rng = Math.random, N, snake, apple, obstacles = [], hazards = [],
                                   tick = 0, life = 90, maxDrifts = 26}) {
  const drifts = hazards.filter(h => h.type === 'snow' && tick < h.until);
  if (drifts.length >= maxDrifts) return null;
  const occupied = new Set([...snake, ...obstacles, ...hazards, apple].map(key));
  const candidates = [];
  if (drifts.length && rng() < .75) {
    const seed = drifts[Math.floor(rng()*drifts.length)];
    for (const d of DIRS) candidates.push({x:seed.x+d.x, z:seed.z+d.z});
  }
  for (let i=0;i<24;i++) candidates.push({x:Math.floor(rng()*N), z:Math.floor(rng()*N)});
  for (const c of candidates) {
    if (c.x<0 || c.z<0 || c.x>=N || c.z>=N || occupied.has(key(c))) continue;
    if (manhattan(c, snake[0]) < 4) continue;
    const blocked = new Set([...snake.slice(0,-1), ...obstacles,
      ...hazards.filter(h => tick < h.until), c].map(key));
    blocked.delete(key(apple));
    if (!astarPath(snake[0], apple, {N, blocked})) continue; // never seal the apple off
    return {...c, type:'snow', bornTick:tick, until:tick+life};
  }
  return null;
}

// Storm: lightning columns are telegraphed first (warning, harmless), then
// strike briefly. The column always leaves a gap row, and is chosen at a
// fair distance from the head when the warning starts.
export function planLightningColumn({rng = Math.random, N, snake, apple, tick = 0,
                                     warnTicks = 7, strikeTicks = 2}) {
  for (let i=0;i<60;i++) {
    const vertical = rng() < .5;
    const at = Math.floor(rng()*N);
    const headAt = vertical ? snake[0].x : snake[0].z;
    if (Math.abs(at - headAt) < 3) continue;              // fair warning distance
    const gap = Math.floor(rng()*N);                       // guaranteed escape gap
    const cells = [];
    for (let j=0;j<N;j++) {
      if (j === gap) continue;
      const c = vertical ? {x:at, z:j} : {x:j, z:at};
      if (key(c) === key(apple)) continue;
      cells.push(c);
    }
    return {vertical, at, gap, cells, warnUntil: tick + warnTicks,
            strikeUntil: tick + warnTicks + strikeTicks};
  }
  return null;
}
export function lightningPhase(col, tick) {
  if (!col || tick >= col.strikeUntil) return 'done';
  return tick < col.warnUntil ? 'warning' : 'strike';
}
