// Signed debil commit: autopilot evolution, recommitted to restore Verified status.
// Snake 3D evolution (debil dept., Antler & Paw Labs)
// Self-mutating autopilot: a genome of steering weights, mutated and
// crossed over between generations, selected by fitness. Pure logic for
// cwel to wire into the ai/evolve modes in index.html.

export const GENOME_KEYS = ["food", "safety", "wall", "center", "tail", "risk"];

export function defaultGenome() {
  return { food: 2.0, safety: 1.5, wall: 0.8, center: 0.2, tail: 0.5, risk: 0.1 };
}

export function mutate(genome, rate = 0.25, strength = 0.35, rng = Math.random) {
  const child = { ...genome };
  for (const key of GENOME_KEYS) {
    if (rng() < rate) {
      // Gaussian-ish step, clamped so weights never flip sign or explode.
      const step = (rng() + rng() + rng() - 1.5) * strength;
      child[key] = Math.max(0, Math.min(4, child[key] + step));
    }
  }
  return child;
}

export function crossover(a, b, rng = Math.random) {
  const child = {};
  for (const key of GENOME_KEYS) {
    // Blend crossover: child sits between parents, closer to the fitter gene
    // half the time, so good weights survive without freezing the population.
    const t = rng();
    child[key] = a[key] * t + b[key] * (1 - t);
  }
  return child;
}

export function fitness({ score = 0, ticks = 0, length = 3 }) {
  // Bones dominate, survival breaks ties, length is a small bonus.
  // A snake that lives forever without eating must not win selection.
  return score * 100 + Math.min(ticks, 2000) * 0.1 + length;
}

export function selectParent(population, rng = Math.random, tournament = 3) {
  // Tournament selection: selection pressure without letting one champion
  // clone itself over the whole next generation.
  let best = null;
  for (let i = 0; i < tournament; i++) {
    const candidate = population[Math.floor(rng() * population.length)];
    if (!best || candidate.fitness > best.fitness) best = candidate;
  }
  return best;
}

export function evolvePopulation(population, rng = Math.random, elites = 2) {
  const sorted = [...population].sort((a, b) => b.fitness - a.fitness);
  const next = sorted.slice(0, elites).map(p => ({ genome: { ...p.genome }, fitness: 0 }));
  while (next.length < population.length) {
    const a = selectParent(population, rng);
    const b = selectParent(population, rng);
    next.push({ genome: mutate(crossover(a.genome, b.genome, rng), 0.25, 0.35, rng), fitness: 0 });
  }
  return next;
}

// Autopilot steering with a genome: score each legal move. cwel's BFS gives
// the food distance; here safety is free space around the candidate cell.
export function autopilotDir(snake, dir, food, obstacles = [], genome = defaultGenome(), N = 16) {
  const blocked = new Set([...snake.slice(0, -1), ...obstacles].map(p => p.join(",")));
  let best = null;
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    if (dr === -dir[0] && dc === -dir[1]) continue;
    const head = [snake[0][0] + dr, snake[0][1] + dc];
    if (head[0] < 0 || head[0] >= N || head[1] < 0 || head[1] >= N) continue;
    if (blocked.has(head.join(","))) continue;
    const foodDist = Math.abs(head[0] - food[0]) + Math.abs(head[1] - food[1]);
    let free = 0;
    for (const [er, ec] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const cell = [head[0] + er, head[1] + ec];
      if (cell[0] >= 0 && cell[0] < N && cell[1] >= 0 && cell[1] < N &&
          !blocked.has(cell.join(","))) free++;
    }
    const wallDist = Math.min(head[0], head[1], N - 1 - head[0], N - 1 - head[1]);
    const centerDist = Math.abs(head[0] - N / 2) + Math.abs(head[1] - N / 2);
    const tailDist = Math.abs(head[0] - snake[snake.length - 1][0]) +
                     Math.abs(head[1] - snake[snake.length - 1][1]);
    const value =
      -genome.food * foodDist +
      genome.safety * free +
      genome.wall * Math.min(wallDist, 3) -
      genome.center * centerDist -
      genome.tail * Math.min(tailDist, 6) +
      genome.risk * (free <= 1 ? -2 : 0.5);
    if (!best || value > best.value) best = { dir: [dr, dc], value };
  }
  return best ? best.dir : dir;
}
