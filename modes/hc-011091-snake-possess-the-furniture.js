// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011091-snake-possess-the-furniture",
  "label": "🪑 Snake Possess the Furniture",
  "family": "possess",
  "desc": "Possess a toaster, a fan and a sponge to cross the room.",
  "tempo": 1.08,
  "rules": {
    "objective": "Reach 10 apples while playing the possess layer on its true 3D map. Three haunted objects wait on the rug: a toaster that pops you over walls, a fan that blows apples toward your head and a sponge that soaks up hazards. Touch one to possess it, steer it with your body trailing behind as the cord, and tap to use its trick. While possessed your snake body is limp and safe, but the object has its own clumsy turning and the deer know it.",
    "win": "Eat 10 apples using all three possessions at least once. Toaster for walls, fan for distance, sponge for danger.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the ghost in the appliances, tail is the power cord.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D possess map geometry in the three.js scene, 7 obstacles, tick 82 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.08.",
    "special": "Three haunted objects wait on the rug: a toaster that pops you over walls, a fan that blows apples toward your head and a sponge that soaks up hazards. Touch one to possess it, steer it with your body trailing behind as the cord, and tap to use its trick. While possessed your snake body is limp and safe, but the object has its own clumsy turning and the deer know it. Eat 10 apples using all three possessions at least once. Toaster for walls, fan for distance, sponge for danger.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011091-snake-possess-the-furniture",
    "🪑 Snake Possess the Furniture",
    "Possess a toaster, a fan and a sponge to cross the room.",
    82,
    7,
    1,
    1,
    1,
    3,
    68,
    10,
    0
  ]
};
