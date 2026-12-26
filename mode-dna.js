// Mode DNA: every explicit mode entry drives MANY coupled gameplay systems,
// not one number. Jan's audit (2026-12-25): modes must actually differ in
// play, not only in description or a single parameter. The authored tuple
// (tick, obstacles, flags, apple, growth, hazard, timer, target, ai) plus
// the mode's own identity seed derive: a stable obstacle layout pattern,
// start length, speed ramp, combo window/cap, golden cadence/life/value,
// shield recharge, deer/intern cadence, fog radius, shrink rate, hazard
// cadence/life/cap per hazard kind, apple spawn distance, timer bonus,
// AI cadence, portal cadence, power-up cadence and obstacle shifting.
// This adds NO new modes and does not change the handcrafted count: it
// makes the existing explicit entries play as differently as they read.

export function seedFromId(id) {
  let s = 2166136261 >>> 0;
  for (const ch of String(id)) { s ^= ch.codePointAt(0); s = Math.imul(s, 16777619) >>> 0; }
  return s >>> 0;
}
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const HAZARD_ENGINE = {
  blizzard: 'snow', storm: 'lightning', wildfire: 'fire', minefield: 'mine',
  snow: 'snow', lightning: 'lightning', fire: 'fire', mine: 'mine',
  lava: 'lava', rain: 'rain', vortex: 'vortex', meteor: 'meteor', laser: 'laser',
};
// Each hazard kind behaves differently in the engine (see index.html):
// snow drifts grow/melt, lightning telegraphs columns, lava spreads to a
// neighbour, fire trails the tail, rain gusts rotate steering, vortex
// pulls the apple to the centre, meteor warns before it lands, mine
// blinks lethal/safe, laser sweeps a row with a gap.
export const HAZARD_BEHAVIOUR = {
  snow: 'drifts grow in clusters and melt',
  lightning: 'telegraphed columns strike with a gap',
  lava: 'pools spread to a neighbouring cell',
  fire: 'flames trail behind your tail',
  rain: 'gusts rotate your steering',
  vortex: 'the apple spirals toward the centre',
  meteor: 'shadows warn before meteors land',
  mine: 'mines blink lethal, then safe',
  laser: 'a laser row sweeps with one gap',
};

const LAYOUTS = ['scatter', 'rows', 'columns', 'ring', 'diagonal', 'clusters', 'cross', 'corners'];

export function deriveDNA(id, c = {}) {
  const seed = seedFromId(id);
  const rng = mulberry(seed);
  const tick = c.tick || 170;
  const obstacles = c.obstacles || 0;
  const apple = c.appleValue || 1;
  const growth = c.growth || 0;
  const hazard = c.hazard ? (HAZARD_ENGINE[c.hazard] || c.hazard) : null;
  const fast = tick <= 120, slow = tick >= 180;
  const dna = {
    seed,
    layout: LAYOUTS[Math.floor(rng() * LAYOUTS.length)],
    startLength: 3 + (growth >= 2 ? 2 : growth === 1 ? 1 : 0) + (hazard ? 1 : 0),
    speedRamp: fast ? 1 : slow ? 3 : 2,          // ms faster per apple
    minTick: Math.max(55, tick - (fast ? 35 : slow ? 70 : 50)),
    comboWindow: fast ? 55 : slow ? 110 : 80,    // ticks to keep a combo
    comboCap: 1 + apple,                          // x2..x4 by apple value
    goldenEvery: c.golden ? Math.max(3, 8 - apple * 2) : 0,
    goldenLife: fast ? 55 : slow ? 35 : 45,       // ticks before it vanishes
    goldenValue: 3 + apple * 2,
    shieldRecharge: c.shield ? 4 + growth * 2 : 0, // apples to earn shield back
    deerPeriod: c.deer ? (fast ? 3 : 2) : 0,      // deer moves every N ticks
    internPeriod: c.intern ? (fast ? 12 : slow ? 7 : 9) : 0,
    fogRadius: c.fog ? (fast ? 5 : slow ? 3 : 4) : 0,
    shrinkEvery: c.shrink ? Math.max(3, 7 - apple) : 0, // score per ring
    hazard,
    hazardSpawnEvery: hazard ? (hazard === 'laser' ? 34 : hazard === 'lightning' ? 28 : fast ? 8 : slow ? 5 : 6) : 0,
    hazardLife: hazard ? (hazard === 'mine' ? 90 : hazard === 'laser' ? 14 : hazard === 'meteor' ? 40 : slow ? 45 : 32) : 0,
    hazardMax: hazard ? Math.min(18, 5 + Math.floor(obstacles / 2) + apple * 2) : 0,
    appleMinDist: 3 + apple + (obstacles >= 10 ? 2 : 0),
    timerBonus: c.timer ? apple + (fast ? 2 : 1) : 0, // seconds per apple
    aiPeriod: c.ai ? (fast ? 1 : slow ? 3 : 2) : 0,   // AI moves every N ticks
    portalEvery: c.wrap ? (fast ? 170 : slow ? 110 : 140) : 0,
    powerEvery: 34 + Math.floor(rng() * 22) + growth * 6,
    obstacleShiftEvery: obstacles >= 5 ? 3 + Math.floor(rng() * 4) : 0, // apples
    gustEvery: hazard === 'rain' ? 16 + Math.floor(rng() * 8) : 0,
    vortexEvery: hazard === 'vortex' ? 5 : 0,
  };
  dna.dimensions = dimensionList(id, c, dna).length;
  return dna;
}

// Gameplay dimensions in which this mode differs from plain classic.
export function dimensionList(id, c = {}, dna = deriveDNA(id, c)) {
  const d = [];
  if ((c.tick || 170) !== 170) d.push('speed');
  d.push('speed-ramp', 'combo', 'power-ups', 'seeded-layout', 'apple-distance');
  if (c.obstacles) d.push('obstacles:' + dna.layout);
  if (dna.obstacleShiftEvery) d.push('shifting-obstacles');
  if (dna.startLength !== 3) d.push('start-length');
  for (const f of ['wrap', 'fog', 'mirror', 'ghost', 'golden', 'shield', 'deer', 'intern', 'shrink'])
    if (c[f]) d.push(f);
  if ((c.appleValue || 1) !== 1) d.push('apple-value');
  if (c.growth) d.push('growth');
  if (dna.hazard) d.push('hazard:' + dna.hazard);
  if (c.timer) d.push('timer');
  if (c.target) d.push('target');
  if (c.ai) d.push('ai-rival');
  return d;
}

export function rulesSummary(id, c = {}, dna = deriveDNA(id, c)) {
  const p = [
    `${c.tick || 170} ms ticks, speeding up ${dna.speedRamp} ms per apple (floor ${dna.minTick})`,
    `start length ${dna.startLength}`,
    `combo up to x${dna.comboCap} inside ${dna.comboWindow} ticks`,
    `power-up star every ~${dna.powerEvery} ticks`,
    `apples spawn at least ${dna.appleMinDist} cells away`,
  ];
  if (c.obstacles) p.push(`${c.obstacles} obstacles in a ${dna.layout} layout` +
    (dna.obstacleShiftEvery ? `, shifting every ${dna.obstacleShiftEvery} apples` : ''));
  if (c.wrap) p.push(`walls wrap, portal pair every ~${dna.portalEvery} ticks`);
  if (c.fog) p.push(`fog radius ${dna.fogRadius}`);
  if (c.mirror) p.push('reversed controls');
  if (c.ghost) p.push('ghost tail (passes through itself)');
  if (c.golden) p.push(`golden bone +${dna.goldenValue} every ${dna.goldenEvery} score, gone in ${dna.goldenLife} ticks`);
  if (c.shield) p.push(`shield, recharges every ${dna.shieldRecharge} apples`);
  if (c.deer) p.push(`deer rival moves every ${dna.deerPeriod} ticks and steals apples`);
  if (c.intern) p.push(`intern turns you every ${dna.internPeriod} ticks`);
  if (c.shrink) p.push(`arena shrinks a ring every ${dna.shrinkEvery} score`);
  if ((c.appleValue || 1) !== 1) p.push(`apple worth +${c.appleValue}`);
  if (c.growth) p.push(`growth +${c.growth} per apple`);
  if (dna.hazard) p.push(`${dna.hazard} hazard: ${HAZARD_BEHAVIOUR[dna.hazard] || 'lethal tiles'}`);
  if (c.timer) p.push(`${c.timer} s clock, +${dna.timerBonus} s per apple`);
  if (c.target) p.push(`reach ${c.target} to win`);
  if (c.ai) p.push(`AI rival moves every ${dna.aiPeriod} tick${dna.aiPeriod > 1 ? 's' : ''}`);
  return 'Rules: ' + p.join('; ') + '.';
}

// Stable per-mode obstacle layout: same mode, same board every run;
// two modes with identical numbers still get different boards.
export function obstacleCells(id, c = {}, N = 21, snake = []) {
  const dna = deriveDNA(id, c);
  const rng = mulberry(dna.seed ^ 0x9e3779b9);
  const want = c.obstacles || 0;
  const cells = [], taken = new Set();
  const nearSnake = (x, z) => snake.some(s => Math.abs(s.x - x) + Math.abs(s.z - z) < 4);
  // Spawn safety (nat blocker 2026-12-26): the snake spawns heading +x and
  // the shield respawn is the arena centre heading +x, so both corridors
  // stay clear. A cross layout used to wall the spawn row 4 ticks ahead
  // and surround the respawn, ending Mode of the Day in about a second.
  const half = (N - 1) / 2;
  const head = snake[0] || { x: 5, z: half };
  const inCorridor = (x, z) =>
    (z === head.z && x > head.x && x <= head.x + 7) ||
    (Math.abs(z - head.z) === 1 && x > head.x && x <= head.x + 3) ||
    (z === half && x >= half - 2 && x <= half + 7) ||
    (Math.abs(z - half) === 1 && x >= half && x <= half + 3);
  const add = (x, z) => {
    x = ((x % N) + N) % N; z = ((z % N) + N) % N;
    const k = x + ',' + z;
    if (taken.has(k) || nearSnake(x, z) || inCorridor(x, z) || cells.length >= want) return;
    taken.add(k); cells.push({ x, z });
  };
  let guard = 0;
  while (cells.length < want && guard++ < 4000) {
    const i = cells.length;
    if (dna.layout === 'rows') add(Math.floor(rng() * N), 2 + (i % 4) * Math.floor((N - 4) / 3));
    else if (dna.layout === 'columns') add(2 + (i % 4) * Math.floor((N - 4) / 3), Math.floor(rng() * N));
    else if (dna.layout === 'ring') { const r = 3 + Math.floor(rng() * 3), a = rng() * Math.PI * 2; add(Math.round(N / 2 + Math.cos(a) * r), Math.round(N / 2 + Math.sin(a) * r)); }
    else if (dna.layout === 'diagonal') { const t = Math.floor(rng() * N); add(t, (t + Math.floor(rng() * 5) - 2 + N) % N); }
    else if (dna.layout === 'clusters') { const cx = Math.floor(rng() * N), cz = Math.floor(rng() * N); add(cx, cz); add(cx + 1, cz); add(cx, cz + 1); }
    else if (dna.layout === 'cross') { if (rng() < .5) add(Math.floor(N / 2) + Math.floor(rng() * 3) - 1, Math.floor(rng() * N)); else add(Math.floor(rng() * N), Math.floor(N / 2) + Math.floor(rng() * 3) - 1); }
    else if (dna.layout === 'corners') { const cx = rng() < .5 ? 2 : N - 3, cz = rng() < .5 ? 2 : N - 3; add(cx + Math.floor(rng() * 4) - 2, cz + Math.floor(rng() * 4) - 2); }
    else add(Math.floor(rng() * N), Math.floor(rng() * N));
  }
  return cells;
}
