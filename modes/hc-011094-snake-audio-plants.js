// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011094-snake-audio-plants",
  "label": "🎵 Snake Audio Plants",
  "family": "audio",
  "desc": "Plants sing their notes, eat by ear in the dark beds.",
  "tempo": 0.98,
  "rules": {
    "objective": "Reach 10 apples while playing the audio layer on its true 3D map. Five singing plants stand in fog, each holding one note of a melody the garden hums once. Touch the plants in the sung order to bloom them and release golden apples; a wrong note wilts the row and the melody changes. The plants glow faintly on their own note, so eyes help, but the order lives in your ears and the deer hum decoys off key.",
    "win": "Eat 10 apples and bloom the full five note melody twice. Listen first, move second, distrust humming deer.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the conductor with a tail, head is the baton.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D audio map geometry in the three.js scene, 5 obstacles, tick 86 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.98.",
    "special": "Five singing plants stand in fog, each holding one note of a melody the garden hums once. Touch the plants in the sung order to bloom them and release golden apples; a wrong note wilts the row and the melody changes. The plants glow faintly on their own note, so eyes help, but the order lives in your ears and the deer hum decoys off key. Eat 10 apples and bloom the full five note melody twice. Listen first, move second, distrust humming deer.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011094-snake-audio-plants",
    "🎵 Snake Audio Plants",
    "Plants sing their notes, eat by ear in the dark beds.",
    86,
    5,
    2,
    2,
    1,
    0,
    74,
    10,
    0
  ]
};
