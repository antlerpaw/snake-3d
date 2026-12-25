// Snake 3D — Infinite Mode Engine (Antler & Paw Labs)
//
// 3,686,400 virtual modes generated combinatorially from mechanic axes,
// plus the 507 handcrafted modes = 3,686,907 playable modes total.
//
// Nothing is stored per-mode: an ID like `inf-2k4f9` is a mixed-radix
// encoding of one tuple across the axes below, decoded on demand into a
// normal parametric mode config (same shape as modes-*.js). Every tuple
// is a distinct combination of real gameplay parameters, every ID is
// deep-linkable (?mode=inf-2k4f9), searchable, saveable and leaderboarded
// exactly like a handcrafted mode — at zero repo bloat.
//
// Axes: 10 hazards x 5 speeds x 4 obstacle counts x 3 apple values
//     x 2 growth rates x 4 goals x 4 rivals x 3 chaos twists
//     x 64 flag subsets (wrap/fog/mirror/ghost/golden/shield)
//     = 3,686,400 generated modes.

export const INFINITE_AXES = {
  hazard: [
    { id: null, name: 'Calm', emoji: '🌿' },
    { id: 'snow', name: 'Blizzard', emoji: '❄️' },
    { id: 'lightning', name: 'Storm', emoji: '⛈️' },
    { id: 'lava', name: 'Lava', emoji: '🌋' },
    { id: 'fire', name: 'Wildfire', emoji: '🔥' },
    { id: 'rain', name: 'Downpour', emoji: '🌧️' },
    { id: 'vortex', name: 'Vortex', emoji: '🌪️' },
    { id: 'meteor', name: 'Meteor', emoji: '☄️' },
    { id: 'mine', name: 'Minefield', emoji: '💣' },
    { id: 'laser', name: 'Laser', emoji: '🔴' },
  ],
  speed: [
    { tick: 200, name: 'Chill' },
    { tick: 165, name: 'Steady' },
    { tick: 140, name: 'Brisk' },
    { tick: 118, name: 'Turbo' },
    { tick: 98, name: 'Ludicrous' },
  ],
  obstacles: [0, 5, 10, 16],
  appleValue: [1, 2, 3],
  growth: [0, 1], // net length per apple: +0 (score attack) or +2
  goal: [
    { name: 'Endless', timer: 0, target: 0 },
    { name: 'Sprint 10', timer: 90, target: 10 },
    { name: 'Sprint 20', timer: 90, target: 20 },
    { name: 'Marathon 35', timer: 120, target: 35 },
  ],
  rival: [
    { name: 'Solo', cfg: {} },
    { name: 'AI Rival', cfg: { ai: 1 } },
    { name: 'Deer Chase', cfg: { deer: 1 } },
    { name: 'Boss Deer', cfg: { boss: true } },
  ],
  chaos: [
    { name: 'Pure', cfg: {} },
    { name: 'Intern', cfg: { intern: true } },
    { name: 'Shrinking', cfg: { shrink: true } },
  ],
  flags: ['wrap', 'fog', 'mirror', 'ghost', 'golden', 'shield'],
};

const FLAG_LABEL = {
  wrap: 'portals/wrap', fog: 'fog', mirror: 'reversed controls',
  ghost: 'ghost tail', golden: 'golden bones', shield: 'shield',
};

// Mixed-radix strides, least significant axis first.
const RADICES = [
  INFINITE_AXES.hazard.length,
  INFINITE_AXES.speed.length,
  INFINITE_AXES.obstacles.length,
  INFINITE_AXES.appleValue.length,
  INFINITE_AXES.growth.length,
  INFINITE_AXES.goal.length,
  INFINITE_AXES.rival.length,
  INFINITE_AXES.chaos.length,
  1 << INFINITE_AXES.flags.length,
];
export const INFINITE_COUNT = RADICES.reduce((a, b) => a * b, 1); // 3686400

export const infiniteId = (index) => 'inf-' + index.toString(36);

export function parseInfiniteId(id) {
  if (typeof id !== 'string') return null;
  const m = id.match(/^inf-([0-9a-z]+)$/);
  if (!m) return null;
  const index = parseInt(m[1], 36);
  if (!Number.isSafeInteger(index) || index < 0 || index >= INFINITE_COUNT) return null;
  if (infiniteId(index) !== id) return null; // canonical form only (no leading zeros)
  return index;
}
export const isInfiniteId = (id) => parseInfiniteId(id) !== null;

function decode(index) {
  const pick = [];
  let rest = index;
  for (const radix of RADICES) { pick.push(rest % radix); rest = Math.floor(rest / radix); }
  return pick;
}

// Decode one virtual mode into a parametric config the engine already speaks.
// Balance guardrails keep every tuple playable: hazard density scales down
// when the arena is already crowded/fast, and reversed+intern chaos gets a
// tick floor so it stays hard instead of impossible.
export function infiniteMode(index) {
  if (!Number.isInteger(index) || index < 0 || index >= INFINITE_COUNT) return null;
  const [h, s, o, a, g, goal, rival, chaos, flagBits] = decode(index);
  const hazard = INFINITE_AXES.hazard[h];
  const speed = INFINITE_AXES.speed[s];
  const obstacles = INFINITE_AXES.obstacles[o];
  const appleValue = INFINITE_AXES.appleValue[a];
  const growth = INFINITE_AXES.growth[g];
  const goalCfg = INFINITE_AXES.goal[goal];
  const rivalCfg = INFINITE_AXES.rival[rival];
  const chaosCfg = INFINITE_AXES.chaos[chaos];
  const flags = INFINITE_AXES.flags.filter((_, i) => flagBits & (1 << i));

  const crowd = obstacles / 16 + s / 4; // 0..2
  let tick = speed.tick;
  if (flags.includes('mirror') && chaosCfg.cfg.intern) tick = Math.max(tick, 128);

  const cfg = {
    label: `${hazard.emoji} ${speed.name} ${hazard.name} ${rivalCfg.name} #${index}`,
    tick,
    obstacles,
    appleValue,
    growth,
    ...rivalCfg.cfg,
    ...chaosCfg.cfg,
  };
  for (const f of flags) cfg[f] = true;
  if (goalCfg.timer) { cfg.timer = goalCfg.timer; cfg.target = goalCfg.target; }
  if (hazard.id) {
    cfg.hazard = hazard.id;
    cfg.spawnEvery = Math.max(3, Math.round(9 - s - crowd * 2));
    cfg.hazardLife = hazard.id === 'lightning' ? 8 : 45 + s * 8;
    cfg.maxHazards = Math.max(4, Math.round(14 - obstacles * 0.4 - s));
  }
  const parts = [
    `${speed.name.toLowerCase()} pace (${tick} ms/tick)`,
    hazard.id ? `${hazard.name.toLowerCase()} hazards` : 'no hazards',
    obstacles ? `${obstacles} obstacles` : 'open arena',
    `apples +${appleValue}`,
    growth ? 'growth +2/apple' : 'no growth (score attack)',
    goalCfg.timer ? `goal ${goalCfg.target} pts in ${goalCfg.timer} s` : 'endless',
    rivalCfg.name.toLowerCase(),
    chaosCfg.name !== 'Pure' ? chaosCfg.name.toLowerCase() + ' chaos' : null,
    ...flags.map((f) => FLAG_LABEL[f]),
  ].filter(Boolean);
  cfg.desc = `Infinite Engine mode #${index} (${infiniteId(index)}): ${parts.join(', ')}.`;
  cfg.hud = `${hazard.emoji} ${hazard.name} · ${speed.name}${flags.length ? ' · ' + flags.map((f) => FLAG_LABEL[f]).join(' · ') : ''}`;
  cfg.infinite = index;
  return cfg;
}

export const infiniteModeById = (id) => {
  const index = parseInfiniteId(id);
  return index === null ? null : infiniteMode(index);
};

export function randomInfiniteId(rng = Math.random) {
  return infiniteId(Math.floor(rng() * INFINITE_COUNT));
}

// Search the virtual catalog without materializing it: tokens match axis
// names, flag names, the numeric index, or the inf- ID itself. Scans tuple
// indices only and builds labels just for the first `limit` matches.
export function searchInfinite(query, limit = 48) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [];
  const direct = parseInfiniteId(q);
  if (direct !== null) return [{ id: q, ...infiniteMode(direct) }];
  const tokens = q.split(/\s+/).filter((t) => t !== 'inf' && t !== 'infinite');
  if (!tokens.length) {
    // Bare "inf"/"infinite": show a spread of showcase modes.
    return [0, 1, 12345, 100000, 424242, 500000, 777777, INFINITE_COUNT - 1]
      .map((i) => ({ id: infiniteId(i), ...infiniteMode(i) }));
  }
  // Precompute, per token, which axis values it can match. The scan then
  // decodes bare tuple indices (integer ops only) and builds a full config
  // solely for matches — searching 3,686,400 modes stays in milliseconds.
  const axisNames = [
    INFINITE_AXES.hazard.map((x) => x.name.toLowerCase()),
    INFINITE_AXES.speed.map((x) => x.name.toLowerCase()),
    INFINITE_AXES.obstacles.map((x) => `${x} obstacles`),
    INFINITE_AXES.appleValue.map((x) => `apples +${x}`),
    ['no growth score attack', 'growth'],
    INFINITE_AXES.goal.map((x) => x.name.toLowerCase()),
    INFINITE_AXES.rival.map((x) => x.name.toLowerCase()),
    INFINITE_AXES.chaos.map((x) => x.name.toLowerCase()),
    null, // flags, handled by bitmask below
  ];
  const tokenMatchers = tokens.map((t) => {
    const axes = axisNames.map((names) =>
      names ? new Set(names.flatMap((n, i) => (n.includes(t) ? [i] : []))) : null);
    const flagBits = INFINITE_AXES.flags.reduce(
      (bits, f, i) => (f.includes(t) || FLAG_LABEL[f].includes(t) ? bits | (1 << i) : bits), 0);
    return { t, axes, flagBits, numeric: /^\d+$/.test(t) ? Number(t) : null };
  });
  if (tokenMatchers.some((m) => m.numeric === null && !m.flagBits &&
      m.axes.every((s) => !s || !s.size))) return []; // typo: can never match
  const numeric = tokenMatchers.find((m) => m.numeric !== null);
  if (numeric && tokenMatchers.length === 1 && numeric.numeric < INFINITE_COUNT)
    return [{ id: infiniteId(numeric.numeric), ...infiniteMode(numeric.numeric) }];
  const out = [];
  const pick = new Array(RADICES.length).fill(0); // odometer, no division in scan
  for (let i = 0; i < INFINITE_COUNT && out.length < limit; i++) {
    const ok = tokenMatchers.every((m) =>
      m.numeric === i ||
      (pick[8] & m.flagBits) !== 0 ||
      m.axes.some((set, axis) => set && set.has(pick[axis])));
    if (ok) out.push({ id: infiniteId(i), ...infiniteMode(i) });
    for (let axis = 0; axis < RADICES.length; axis++) {
      if (++pick[axis] < RADICES[axis]) break;
      pick[axis] = 0;
    }
  }
  return out;
}
