// Snake 3D — weather / disaster modes (SWARM batch WEATHER, Antler & Paw Labs)
// Pure data only: the coordinator wires these into index.html rendering/input.
//
// Field units / semantics:
//   tick        ms per snake step (lower = faster)
//   hazard      hazard kind spawned on the board
//   spawnEvery  ticks between hazard spawns
//   hazardLife  ticks a spawned hazard stays lethal/active
//   maxHazards  cap on simultaneously active hazards
//   wrap        (optional) walls wrap to the opposite side instead of killing
//   fog         (optional) limited visibility around the head
//   appleValue  (optional) points per apple (default 1)
//   growth      (optional) segments gained per apple (default 1)
//   timer       (optional) seconds on the clock
//   target      (optional) points needed to win before the timer runs out
//   hud         short status line shown during play

export const WEATHER_MODES = {
  blizzard: {
    label: "❄️ Blizzard",
    desc: "Real blizzard: snowdrifts grow in clusters and melt over time, never sealing off the apple or spawning on your head. Fog limits visibility, apples worth double.",
    tick: 200,
    hazard: "snow",
    spawnEvery: 6,
    hazardLife: 40,
    maxHazards: 18,
    fog: true,
    appleValue: 2,
    hud: "❄️ blizzard: drifts are growing, visibility is poor",
  },
  storm: {
    label: "⛈️ Storm",
    desc: "Real storm: lightning columns are telegraphed in yellow first, then strike — always with a gap to escape through. Fast pace, apples worth double.",
    tick: 135,
    hazard: "lightning",
    spawnEvery: 5,
    hazardLife: 8,
    maxHazards: 6,
    appleValue: 2,
    hud: "⛈️ storm: watch out for lightning",
  },
  quake: {
    label: "🌍 Earthquake",
    desc: "The ground cracks, and rubble lingers on the board for a long time. Each apple grows you by 2 segments.",
    tick: 160,
    hazard: "rubble",
    spawnEvery: 7,
    hazardLife: 60,
    maxHazards: 14,
    growth: 2,
    hud: "🌍 earthquake: rubble blocks the way",
  },
  volcano: {
    label: "🌋 Volcano",
    desc: "Pools of lava slowly flood the board and take a long time to cool. Apples worth 3, growth +2.",
    tick: 150,
    hazard: "lava",
    spawnEvery: 8,
    hazardLife: 90,
    maxHazards: 12,
    appleValue: 3,
    growth: 2,
    hud: "🌋 volcano: lava shows no mercy",
  },
  tornado: {
    label: "🌪️ Tornado",
    desc: "Spinning whirlwinds wander across the board. Walls don't kill — you come out the other side.",
    tick: 120,
    hazard: "vortex",
    spawnEvery: 10,
    hazardLife: 30,
    maxHazards: 4,
    wrap: true,
    hud: "🌪️ tornado: walls wrap, vortices kill",
  },
  asteroids: {
    label: "☄️ Asteroid Rain",
    desc: "Meteors fall thick and fast. Score 15 points in 90 seconds.",
    tick: 130,
    hazard: "meteor",
    spawnEvery: 4,
    hazardLife: 12,
    maxHazards: 10,
    timer: 90,
    target: 15,
    hud: "☄️ asteroids: goal 15 pts / 90 s",
  },
  rain: {
    label: "🌧️ Downpour",
    desc: "Heavy rain floods cells with puddles. A calmer pace, but there are loads of puddles.",
    tick: 155,
    hazard: "rain",
    spawnEvery: 3,
    hazardLife: 20,
    maxHazards: 20,
    hud: "🌧️ downpour: puddles everywhere",
  },
  heatwave: {
    label: "🔥 Heatwave",
    desc: "Fire spreads across the dried-out board. Score 12 points in 60 seconds, apples worth double.",
    tick: 125,
    hazard: "fire",
    spawnEvery: 6,
    hazardLife: 35,
    maxHazards: 10,
    appleValue: 2,
    timer: 60,
    target: 12,
    hud: "🔥 heat: goal 12 pts / 60 s",
  },
  flood: {
    label: "🌊 Flood",
    desc: "The water rises and takes a long time to recede, flooding more and more cells. Walls wrap to the other side.",
    tick: 175,
    hazard: "rain",
    spawnEvery: 5,
    hazardLife: 70,
    maxHazards: 22,
    wrap: true,
    hud: "🌊 flood: water is rising, walls wrap",
  },
  eclipse: {
    label: "🌑 Eclipse",
    desc: "Darkness and fog, with discharges flashing in the gloom. Apples worth 3, you have 75 seconds for 15 points.",
    tick: 165,
    hazard: "lightning",
    spawnEvery: 9,
    hazardLife: 25,
    maxHazards: 8,
    fog: true,
    appleValue: 3,
    timer: 75,
    target: 15,
    hud: "🌑 eclipse: goal 15 pts / 75 s, fog",
  },
};
