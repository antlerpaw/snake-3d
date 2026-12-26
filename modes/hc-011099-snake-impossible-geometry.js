// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011099-snake-impossible-geometry",
  "label": "♾️ Snake Impossible Geometry",
  "family": "impossible",
  "desc": "The arena loops impossibly, exits depend on your angle.",
  "tempo": 1.06,
  "rules": {
    "objective": "Reach 11 apples while playing the impossible layer on its true 3D map. Four archways stand on a square that cannot exist: enter the north arch heading east and you leave the south arch heading north, with your body threaded through both. Which exit you get depends on the angle your head crosses the threshold, so the same door is four different doors. Apples hide on the impossible roof, reachable only by entering a door wrong on purpose.",
    "win": "Eat 11 apples including two from the impossible roof. Learn each arch by angle, not by name.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the topology tourist, body proves the loop.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D impossible map geometry in the three.js scene, 6 obstacles, tick 82 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x1.06.",
    "special": "Four archways stand on a square that cannot exist: enter the north arch heading east and you leave the south arch heading north, with your body threaded through both. Which exit you get depends on the angle your head crosses the threshold, so the same door is four different doors. Apples hide on the impossible roof, reachable only by entering a door wrong on purpose. Eat 11 apples including two from the impossible roof. Learn each arch by angle, not by name.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011099-snake-impossible-geometry",
    "♾️ Snake Impossible Geometry",
    "The arena loops impossibly, exits depend on your angle.",
    82,
    6,
    1,
    1,
    1,
    6,
    74,
    11,
    0
  ]
};
