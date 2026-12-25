// Snake 3D — save/load, skins & arena themes (Antler & Paw Labs)
// Pure data + validation, no DOM/three.js, so it can be unit-tested in Node.

export const SAVE_VERSION = 1;
export const SAVE_KEY = 'snake3d-save';
export const PENDING_LOAD_KEY = 'snake3d-pending-load';

// Snake skins: body + head colors (hex numbers for three.js materials).
export const SKINS = {
  classic:   {label: '🌿 Classic Green', body: 0x22c55e, head: 0x16a34a},
  puppygirl: {label: '🎀 Puppygirl Pink', body: 0xff7eb6, head: 0xff4f9a},
  golden:    {label: '🦴 Golden Bone', body: 0xffd23f, head: 0xf5a623},
  galaxy:    {label: '🌌 Galaxy Purple', body: 0xa855f7, head: 0x7e22ce},
  mint:      {label: '🍬 Mint Candy', body: 0x5eead4, head: 0x14b8a6},
  lava:      {label: '🌋 Lava', body: 0xff5722, head: 0xd84315},
  ice:       {label: '🧊 Ice', body: 0x7dd3fc, head: 0x0284c7},
  shadow:    {label: '🦇 Shadow', body: 0x374151, head: 0x111827},
};

// Arena themes: sky/fog, checkerboard tiles, fence.
export const THEMES = {
  forest: {label: '🌲 Deer Forest', sky: 0x87ceeb, tileA: 0x57b24a, tileB: 0x4aa33f, fence: 0x8b5a2b},
  neon:   {label: '🌃 Neon Night', sky: 0x0b0620, tileA: 0x1e1b4b, tileB: 0x312e81, fence: 0x00e5ff},
  sunset: {label: '🌅 Sunset', sky: 0xffb37e, tileA: 0xe08e45, tileB: 0xc96f2e, fence: 0x6d3b1f},
  arctic: {label: '❄️ Arctic', sky: 0xd6f0ff, tileA: 0xffffff, tileB: 0xcfe9f7, fence: 0x5b8db8},
  candy:  {label: '🍭 Candy Kingdom', sky: 0xffd6f2, tileA: 0xffb3e2, tileB: 0xff8fd0, fence: 0xffffff},
  void:   {label: '🕳️ The Void', sky: 0x050508, tileA: 0x17171f, tileB: 0x23232f, fence: 0xa855f7},
  desert: {label: '🏜️ Desert', sky: 0xffe3a3, tileA: 0xe8c877, tileB: 0xd9b45c, fence: 0x8b5a2b},
  ocean:  {label: '🌊 Ocean Floor', sky: 0x0a4d68, tileA: 0x0e7490, tileB: 0x155e75, fence: 0xf59e0b},
};

const isCell = c => c && Number.isInteger(c.x) && Number.isInteger(c.z);
const isDir = d => isCell(d) && Math.abs(d.x) + Math.abs(d.z) === 1;
const cells = a => Array.isArray(a) && a.length > 0 && a.every(isCell);
const num = (v, dflt) => (Number.isFinite(v) ? v : dflt);

// Validate + normalize an imported/localStorage save. Returns null if unusable.
export function validateSave(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (raw.game !== 'snake3d' || raw.version !== SAVE_VERSION) return null;
  if (typeof raw.mode !== 'string' || !raw.mode) return null;
  if (![21, 25, 31].includes(raw.arena)) return null;
  if (!cells(raw.snake) || !isCell(raw.appleCell) || !isDir(raw.dir)) return null;
  const inBounds = c => c.x >= 0 && c.z >= 0 && c.x < raw.arena && c.z < raw.arena;
  if (!raw.snake.every(inBounds) || !inBounds(raw.appleCell)) return null;
  return {
    game: 'snake3d', version: SAVE_VERSION,
    savedAt: typeof raw.savedAt === 'string' ? raw.savedAt : new Date().toISOString(),
    mode: raw.mode, arena: raw.arena,
    daily: typeof raw.daily === 'string' ? raw.daily : null,
    score: num(raw.score, 0), aiScore: num(raw.aiScore, 0),
    snake: raw.snake.map(c => ({x: c.x, z: c.z})),
    aiSnake: cells(raw.aiSnake) ? raw.aiSnake.filter(inBounds).map(c => ({x: c.x, z: c.z})) : [],
    dir: {x: raw.dir.x, z: raw.dir.z},
    nextDir: isDir(raw.nextDir) ? {x: raw.nextDir.x, z: raw.nextDir.z} : {x: raw.dir.x, z: raw.dir.z},
    aiDir: isDir(raw.aiDir) ? {x: raw.aiDir.x, z: raw.aiDir.z} : {x: -1, z: 0},
    p2Dir: isDir(raw.p2Dir) ? {x: raw.p2Dir.x, z: raw.p2Dir.z} : {x: -1, z: 0},
    p2NextDir: isDir(raw.p2NextDir) ? {x: raw.p2NextDir.x, z: raw.p2NextDir.z} : {x: -1, z: 0},
    appleCell: {x: raw.appleCell.x, z: raw.appleCell.z},
    tickCount: num(raw.tickCount, 0), tickMs: Math.min(1000, Math.max(30, num(raw.tickMs, 170))),
    deer: isCell(raw.deer) ? {x: raw.deer.x, z: raw.deer.z} : {x: raw.arena - 3, z: raw.arena - 3},
    goldenCell: isCell(raw.goldenCell) && inBounds(raw.goldenCell) ? {x: raw.goldenCell.x, z: raw.goldenCell.z} : null,
    goldenSpawnTick: num(raw.goldenSpawnTick, -999),
    timeLeft: num(raw.timeLeft, 60), level: num(raw.level, 1),
    bossHp: num(raw.bossHp, 3), shield: !!raw.shield,
    powerCell: isCell(raw.powerCell) && inBounds(raw.powerCell) ? {x: raw.powerCell.x, z: raw.powerCell.z} : null,
    powerType: typeof raw.powerType === 'string' ? raw.powerType : null,
    trailQueue: Array.isArray(raw.trailQueue) ? raw.trailQueue.filter(c => isCell(c) && inBounds(c)) : [],
    trailStreak: num(raw.trailStreak, 0), lastEatTick: num(raw.lastEatTick, -999),
    comboCount: num(raw.comboCount, 0),
    gen: num(raw.gen, 1), applesEaten: num(raw.applesEaten, 0), mutCount: num(raw.mutCount, 0),
    bull: raw.bull && typeof raw.bull === 'object' ? raw.bull : null,
    evoGen: num(raw.evoGen, 1), evoBest: num(raw.evoBest, 0), evoLast: num(raw.evoLast, 0),
    evoW: raw.evoW && typeof raw.evoW === 'object' ? raw.evoW : null,
    autoToggle: !!raw.autoToggle,
    obstacles: Array.isArray(raw.obstacles) ? raw.obstacles.filter(c => isCell(c) && inBounds(c)) : [],
    hazards: Array.isArray(raw.hazards)
      ? raw.hazards.filter(h => isCell(h) && inBounds(h) && typeof h.type === 'string')
          .map(h => ({x: h.x, z: h.z, type: h.type, until: num(h.until, 0)}))
      : [],
    turf: Array.isArray(raw.turf) ? raw.turf.filter(t => typeof t === 'string') : [],
    skin: SKINS[raw.skin] ? raw.skin : 'classic',
    theme: THEMES[raw.theme] ? raw.theme : 'forest',
  };
}
