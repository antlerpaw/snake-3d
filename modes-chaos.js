// Snake 3D — CHAOS modes (Antler & Paw Labs, swarm batch CHAOS)
// Pure data only: no logic, no rendering. index.html interprets these fields.
//   tick        ms per step (lower = faster)
//   wrap        walls teleport to the opposite side instead of killing
//   mirror      left/right controls are swapped
//   ghost       snake passes through its own body
//   fog         visibility radius in cells around the head
//   hazard      hazard kind spawned on the board
//   spawnEvery  ticks between hazard spawns
//   hazardLife  ticks a hazard stays active
//   maxHazards  cap on simultaneous hazards
//   appleValue  points per apple
//   growth      segments gained per apple
//   timer       seconds on the clock
//   target      apples needed to win
//   hud         short status line shown during play

export const CHAOS_MODES = {
  "gravity": {
    label: "Gravity",
    desc: "An invisible force pulls the snake down the board. Fight for every move upward.",
    tick: 150,
    hazard: "gravity-pull",
    appleValue: 2,
    growth: 1,
    hud: "Gravity: pulling you down!",
  },
  "ice": {
    label: "Ice Rink",
    desc: "A slippery surface, zero brakes: the snake slides further than you planned.",
    tick: 110,
    appleValue: 1,
    growth: 1,
    hud: "Ice: watch out for sliding!",
  },
  "mines": {
    label: "Minefield",
    desc: "Mines appear every so often and never disappear. Apples worth double.",
    tick: 170,
    hazard: "mine",
    spawnEvery: 18,
    hazardLife: 9999,
    maxHazards: 12,
    appleValue: 2,
    growth: 1,
    hud: "Mines don't disappear. Dodge them!",
  },
  "lasers": {
    label: "Lasers",
    desc: "Laser beams cut across the board and fade after a moment. Wait it out or die.",
    tick: 150,
    hazard: "laser",
    spawnEvery: 24,
    hazardLife: 18,
    maxHazards: 3,
    appleValue: 2,
    growth: 1,
    hud: "Laser active — don't cross the beam!",
  },
  "black-hole": {
    label: "Black Hole",
    desc: "A black hole wanders across the board and devours anything that gets too close.",
    tick: 160,
    wrap: true,
    hazard: "black-hole",
    spawnEvery: 90,
    hazardLife: 60,
    maxHazards: 1,
    appleValue: 3,
    growth: 2,
    hud: "The black hole pulls you in. Keep your distance!",
  },
  "giant": {
    label: "Giant",
    desc: "Every apple means four new segments. You'll run out of board fast.",
    tick: 200,
    appleValue: 1,
    growth: 4,
    hud: "Giant: +4 segments per apple!",
  },
  "tiny": {
    label: "Tiny",
    desc: "The snake doesn't grow, but time is running out: collect 15 apples in 90 seconds.",
    tick: 130,
    wrap: true,
    appleValue: 2,
    growth: 0,
    timer: 90,
    target: 15,
    hud: "Goal: 15 apples before time runs out!",
  },
  "rainbow": {
    label: "Rainbow",
    desc: "Colorful apples, triple points and double growth. A psychedelic forest.",
    tick: 140,
    appleValue: 3,
    growth: 2,
    hud: "Rainbow: an apple is worth 3 points!",
  },
  "hardcore": {
    label: "Hardcore",
    desc: "Lightning pace, triple growth, zero mercy. Walls kill.",
    tick: 90,
    appleValue: 1,
    growth: 3,
    hud: "Hardcore: one mistake and it's over!",
  },
  "zen": {
    label: "Zen",
    desc: "Slowly, with no walls and no death from your own tail. Pure meditation.",
    tick: 260,
    wrap: true,
    ghost: true,
    appleValue: 1,
    growth: 1,
    hud: "Zen: breathe and slither.",
  },
  "drunk": {
    label: "Drunk Snake",
    desc: "Mirrored controls: left is right. Good luck after three beers.",
    tick: 170,
    wrap: true,
    mirror: true,
    appleValue: 2,
    growth: 1,
    hud: "Mirror: left = right!",
  },
  "teleport": {
    label: "Teleports",
    desc: "Portals appear on the board and throw the snake to a random spot. Fog included free.",
    tick: 150,
    wrap: true,
    fog: 5,
    hazard: "teleport",
    spawnEvery: 30,
    hazardLife: 40,
    maxHazards: 2,
    appleValue: 2,
    growth: 1,
    hud: "Portal active — where to this time?",
  },
};
