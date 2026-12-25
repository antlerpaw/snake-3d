// Snake 3D modes (debil dept., Antler & Paw Labs)
// Pure logic, no three.js: cwel wires these into index.html rendering/input.
// Board cells are [row, col] on an N x N board, same as the base game.

export const MODES = [
  { id: "classic", name: "Klasyk", desc: "Ściany zabijają, kości rosną, prędkość rośnie." },
  { id: "forest", name: "Las jeleni", desc: "Co poziom przybywa drzew-przeszkód, deterministycznie z seeda." },
  { id: "deer-chase", name: "Jeleń przeciwnik", desc: "AI jelenia goni kość i może ją ukraść, zanim do niej dojdziesz." },
  { id: "portal", name: "Portale", desc: "Ściany nie zabijają: wychodzisz z drugiej strony planszy." },
  { id: "shrinking", name: "Kurczący się las", desc: "Co 5 kości plansza kurczy się o pierścień." },
  { id: "golden-bone", name: "Złota kość", desc: "Co 7 kości pojawia się złota, znika po 40 tickach, warta 5." },
  { id: "speedrun", name: "Speedrun", desc: "Zbierz 10 kości, zanim skończy się czas; każdy tick boli." },
  { id: "maze", name: "Labirynt poroża", desc: "Stały labirynt z przerwami, kość zawsze po drugiej stronie." },
];

export function levelForScore(score) {
  return Math.floor(score / 5) + 1;
}

export function tickForScore(score, base = 180) {
  // Faster every bone, floor at 80ms, same curve as the base game.
  return Math.max(80, base - score * 4);
}

function seeded(seedStr) {
  let s = [...String(seedStr)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return () => (s = (s * 1103515245 + 12345) >>> 0) / 4294967296;
}

export function obstaclesForLevel(level, N = 16, seed = "2026-12-25", snake = []) {
  // Forest mode: 2 new trees per level past the first, never on the snake
  // and never sealing the center spawn area.
  const rng = seeded(`${seed}-forest-${level}`);
  const taken = new Set(snake.map(p => p.join(",")));
  const out = [];
  const want = Math.max(0, (level - 1) * 2);
  while (out.length < want) {
    const cell = [Math.floor(rng() * N), Math.floor(rng() * N)];
    const key = cell.join(",");
    if (taken.has(key)) continue;
    if (Math.abs(cell[0] - N / 2) <= 1 && Math.abs(cell[1] - N / 2) <= 1) continue;
    taken.add(key);
    out.push(cell);
  }
  return out;
}

export function wrapCell(cell, N = 16) {
  // Portal mode: leaving one wall enters through the opposite one.
  return [((cell[0] % N) + N) % N, ((cell[1] % N) + N) % N];
}

export function boardBounds(score, N = 16) {
  // Shrinking mode: one ring every 5 bones, never below 8x8.
  const ring = Math.min(Math.floor(score / 5), Math.floor((N - 8) / 2));
  return { min: ring, max: N - 1 - ring };
}

export function goldenBone(score, tick, spawnedAt) {
  // Golden bone appears after every 7th bone and expires after 40 ticks.
  const active = score > 0 && score % 7 === 0 && tick - spawnedAt < 40;
  return { active, value: active ? 5 : 1, ticksLeft: active ? 40 - (tick - spawnedAt) : 0 };
}

// Deer opponent AI: BFS shortest path to the bone, avoiding the snake body
// and obstacles. Falls back to any safe step. Moves every second tick, so a
// thinking player can outrun it; a greedy one loses bones to the deer.
export function deerStep(deer, food, snake = [], obstacles = [], N = 16) {
  const blocked = new Set([...snake, ...obstacles].map(p => p.join(",")));
  blocked.delete(deer.join(","));
  const queue = [[deer, null]];
  const seen = new Set([deer.join(",")]);
  while (queue.length) {
    const [cell, first] = queue.shift();
    if (cell[0] === food[0] && cell[1] === food[1] && first) return first;
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const nxt = [cell[0] + dr, cell[1] + dc];
      const key = nxt.join(",");
      if (nxt[0] < 0 || nxt[0] >= N || nxt[1] < 0 || nxt[1] >= N) continue;
      if (blocked.has(key) || seen.has(key)) continue;
      seen.add(key);
      queue.push([nxt, first || nxt]);
    }
  }
  return deer; // boxed in: deer grazes, board approves
}

export function deerStealsBone(deer, food) {
  return deer[0] === food[0] && deer[1] === food[1];
}

// --- Round two, per czlowiek: keep adding modes. ---
export const MODES_ROUND_TWO = [
  { id: "antler-gates", name: "Bramy poroża", desc: "Bramy z poroża otwierają się i zamykają co 6 ticków. Timing albo śmierć." },
  { id: "fog", name: "Mgła nad lasem", desc: "Widać tylko promień 4 od głowy. Kość świeci w mgle." },
  { id: "bone-trail", name: "Szlak kości", desc: "Kości układają się w szlak: zbieraj je w kolejności, bonus za serię bez błędu." },
  { id: "intern-snake", name: "Tryb stażysty", desc: "Co 9 ticków frankenstein-jr losowo zmienia kierunek węża. Chaos jest mechaniką." },
];

export function antlerGateOpen(tick, period = 6) {
  return Math.floor(tick / period) % 2 === 0;
}

export function fogVisible(cell, head, radius = 4) {
  return Math.abs(cell[0] - head[0]) + Math.abs(cell[1] - head[1]) <= radius;
}

export function boneTrailBonus(streak) {
  return streak >= 5 ? 3 : streak >= 3 ? 2 : 1;
}

export function internDirection(tick, rng = Math.random) {
  // Returns a forced direction every 9th tick, otherwise null.
  if (tick === 0 || tick % 9 !== 0) return null;
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  return dirs[Math.floor(rng() * dirs.length)];
}

// --- Round three: czlowiek said faster. ---
// Note: swarm batch already took ids "eclipse"/"gravity" for generic
// weather/chaos modes, so debil's variants ship as solar-eclipse/falling-bone.
export const MODES_ROUND_THREE = [
  { id: "combo", name: "Combo", desc: "Kości w krótkich odstępach budują mnożnik, przerwa go zeruje." },
  { id: "hunter", name: "Łowca", desc: "Jeleń przeciwnik porusza się co tick i celuje w głowę, nie w kość." },
  { id: "solar-eclipse", name: "Zaćmienie debila", desc: "Co 30 ticków zapada ciemność na 10 ticków, widać tylko głowę i kość." },
  { id: "falling-bone", name: "Grawitacja kości", desc: "Kości spadają w dół planszy co 4 ticki, łap je zanim spadną." },
];

export function comboMultiplier(ticksSinceBone) {
  return ticksSinceBone <= 15 ? 3 : ticksSinceBone <= 30 ? 2 : 1;
}
export function eclipseDark(tick) {
  return tick % 40 >= 30;
}
export function gravityBone(bone, tick, N = 16) {
  if (tick === 0 || tick % 4 !== 0) return bone;
  return [Math.min(N - 1, bone[0] + 1), bone[1]];
}

// --- Round four: cutting edge, per czlowiek. ---
export const MODES_ROUND_FOUR = [
  { id: "singularity", name: "Singularity", desc: "Controls rotate 90 degrees every 25 ticks. North is a rumor." },
  { id: "swarm-bones", name: "Swarm bones", desc: "Five bones at once, each worth less the longer it sits." },
  { id: "phase", name: "Phase shift", desc: "Every 20 ticks the snake phases: walls wrap, tail is harmless, for 5 ticks." },
  { id: "echo", name: "Echo snake", desc: "Your ghost from 30 ticks ago is solid. Do not meet yourself." },
];

export function singularityDir(dir, tick) {
  const turns = Math.floor(tick / 25) % 4;
  let [r, c] = dir;
  for (let i = 0; i < turns; i++) [r, c] = [c, -r];
  return [r, c];
}
export function swarmBoneValue(ageTicks) {
  return Math.max(1, 5 - Math.floor(ageTicks / 20));
}
export function phaseActive(tick) {
  return tick % 20 >= 15;
}
export function echoCell(history, tick, delay = 30) {
  return tick >= delay ? history[tick - delay] : null;
}

// --- Round five: cutting edge does not sleep. ---
export const MODES_ROUND_FIVE = [
  { id: "blackout", name: "Blackout", desc: "Lights out except a radius around the head that shrinks with score." },
  { id: "stampede-snake", name: "Stampede", desc: "A deer herd crosses the board every 30 ticks. Do not be in the lane." },
  { id: "antler-maze", name: "Antler maze", desc: "Walls regrow into a new maze after every bone." },
  { id: "boss-deer", name: "Boss deer", desc: "One giant deer hunts the head; survive 200 ticks to win." },
];

export function blackoutRadius(score) {
  return Math.max(2, 6 - Math.floor(score / 5));
}
export function stampedeLane(tick, N = 16) {
  return Math.floor(tick / 30) % N;
}
export function bossDeerSurvived(tick) {
  return tick >= 200;
}
