// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011092-snake-bomb-propulsion",
  "label": "💣 Snake Bomb Propulsion",
  "family": "bomb",
  "desc": "You cannot jump, so bombs throw you over the chasms.",
  "tempo": 1.16,
  "rules": {
    "objective": "Reach 10 apples while playing the bomb layer on its true 3D map. Chasms split the arena and the snake has no jump at all. Lit bombs roll from the foundry gate; coil beside one and its blast throws your head in a clean arc over the gap, body following like a rope. Blast direction is set by where your head sits relative to the fuse, and a bomb eaten by mistake ends the run, so treat every fuse as a steering wheel with a timer.",
    "win": "Eat 10 apples across both chasms. Aim with your head position, launch, and land already turning.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the demolition passenger, body is the fuse and the rope.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D bomb map geometry in the three.js scene, 8 obstacles, tick 78 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.16.",
    "special": "Chasms split the arena and the snake has no jump at all. Lit bombs roll from the foundry gate; coil beside one and its blast throws your head in a clean arc over the gap, body following like a rope. Blast direction is set by where your head sits relative to the fuse, and a bomb eaten by mistake ends the run, so treat every fuse as a steering wheel with a timer. Eat 10 apples across both chasms. Aim with your head position, launch, and land already turning.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011092-snake-bomb-propulsion",
    "💣 Snake Bomb Propulsion",
    "You cannot jump, so bombs throw you over the chasms.",
    78,
    8,
    0,
    2,
    1,
    5,
    64,
    10,
    0
  ]
};
