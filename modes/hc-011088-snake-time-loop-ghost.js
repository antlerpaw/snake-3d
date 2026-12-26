// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011088-snake-time-loop-ghost",
  "label": "⏳ Snake Time Loop Ghost",
  "family": "timeloop",
  "desc": "Your previous run replays as a ghost holding the pressure plate.",
  "tempo": 0.96,
  "rules": {
    "objective": "Reach 10 apples while playing the timeloop layer on its true 3D map. Every 18 seconds the loop resets the plate and a translucent ghost snake replays the exact path you just took, head to tail, holding the plate down with its body. Plan a first lap that parks the ghost across the plate, then spend the second lap eating behind the gate it keeps open. Crossing your own ghost is safe, crossing your living tail still kills.",
    "win": "Eat 10 apples across at least two loops. Spend loop one drawing a useful ghost, loop two cashing it in.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the time traveller, your body is the recording.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D timeloop map geometry in the three.js scene, 6 obstacles, tick 88 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.96.",
    "special": "Every 18 seconds the loop resets the plate and a translucent ghost snake replays the exact path you just took, head to tail, holding the plate down with its body. Plan a first lap that parks the ghost across the plate, then spend the second lap eating behind the gate it keeps open. Crossing your own ghost is safe, crossing your living tail still kills. Eat 10 apples across at least two loops. Spend loop one drawing a useful ghost, loop two cashing it in.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011088-snake-time-loop-ghost",
    "⏳ Snake Time Loop Ghost",
    "Your previous run replays as a ghost holding the pressure plate.",
    88,
    6,
    8,
    1,
    1,
    0,
    75,
    10,
    0
  ]
};
