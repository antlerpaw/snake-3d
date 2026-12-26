// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011090-snake-joker-order-body",
  "label": "🃏 Snake Joker Order Body",
  "family": "joker",
  "desc": "Your segments are jokers that fire left to right.",
  "tempo": 1.0,
  "rules": {
    "objective": "Reach 12 apples while playing the joker layer on its true 3D map. Every apple adds a joker segment with its own trick: multiplier, shield spark, golden scent, slow deer. When you eat, jokers trigger in body order from head to tail, so a multiplier sitting before a golden joker pays far more than the same pair reversed. Eating in a tight coil reorders nothing, but shedding length by looping past the tail shrine rotates the whole line.",
    "win": "Eat 12 apples and trigger a three joker chain in one bite. Order is the build, length is the deck.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the living card line, head reads the hand aloud.",
    "scoring": "Apples are worth 1 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D joker map geometry in the three.js scene, 4 obstacles, tick 86 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.0.",
    "special": "Every apple adds a joker segment with its own trick: multiplier, shield spark, golden scent, slow deer. When you eat, jokers trigger in body order from head to tail, so a multiplier sitting before a golden joker pays far more than the same pair reversed. Eating in a tight coil reorders nothing, but shedding length by looping past the tail shrine rotates the whole line. Eat 12 apples and trigger a three joker chain in one bite. Order is the build, length is the deck.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011090-snake-joker-order-body",
    "🃏 Snake Joker Order Body",
    "Your segments are jokers that fire left to right.",
    86,
    4,
    16,
    1,
    2,
    0,
    72,
    12,
    0
  ]
};
