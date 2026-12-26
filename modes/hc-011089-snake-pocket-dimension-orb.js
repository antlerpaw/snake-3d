// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011089-snake-pocket-dimension-orb",
  "label": "🔮 Snake Pocket Dimension Orb",
  "family": "pocket",
  "desc": "Carry a glass orb with a whole mini arena inside it.",
  "tempo": 1.04,
  "rules": {
    "objective": "Reach 11 apples while playing the pocket layer on its true 3D map. A glass orb rolls on the arena with a tiny orchard sealed inside. Push it with your head to roll it, then dive through its glowing mouth to eat the miniature apple, which counts double outside. The orb shrinks a little with every dive and deer outside keep hunting your real tail, so position it somewhere your exit is not a trap.",
    "win": "Eat 11 apples, at least three of them inside the orb. Roll first, dive second, never dive with the orb against a wall.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the orb carrier, head is the hand that rolls the world.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pocket map geometry in the three.js scene, 5 obstacles, tick 84 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.04.",
    "special": "A glass orb rolls on the arena with a tiny orchard sealed inside. Push it with your head to roll it, then dive through its glowing mouth to eat the miniature apple, which counts double outside. The orb shrinks a little with every dive and deer outside keep hunting your real tail, so position it somewhere your exit is not a trap. Eat 11 apples, at least three of them inside the orb. Roll first, dive second, never dive with the orb against a wall.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011089-snake-pocket-dimension-orb",
    "🔮 Snake Pocket Dimension Orb",
    "Carry a glass orb with a whole mini arena inside it.",
    84,
    5,
    32,
    2,
    1,
    0,
    70,
    11,
    0
  ]
};
