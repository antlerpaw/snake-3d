// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011081-snake-rhythm-circles-clockwork-waltz",
  "label": "🕰️ Snake Rhythm Circles Clockwork Waltz",
  "family": "rhythm",
  "desc": "Clockwork waltz rhythm circles: hit circles on a three beat waltz, sliders turn like gears.",
  "tempo": 1.24,
  "rules": {
    "objective": "Reach 14 apples while playing the rhythm layer on its true 3D map. Circles arrive in a strict three beat waltz on the 3D beatmap, strong beat, weak, weak, and sliders curve like gear teeth between them. Hitting the strong beat dead centre winds the clock and widens the next timing window, while rushing the weak beats unwinds it. The snake head is the cursor and its coiled body is the mainspring.",
    "win": "Eat 14 apples within 50 seconds with the rhythm layer still alive. Count one two three out loud, strike the strong beat first and let the weak beats come to you.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the rhythm cursor walking the 3D beatmap, your body writes the waltz trail and coils the spinner.",
    "scoring": "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D rhythm map geometry in the three.js scene, 2 obstacles, tick 62 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 2, hybrid tempo x1.24.",
    "special": "Circles arrive in a strict three beat waltz on the 3D beatmap, strong beat, weak, weak, and sliders curve like gear teeth between them. Hitting the strong beat dead centre winds the clock and widens the next timing window, while rushing the weak beats unwinds it. The snake head is the cursor and its coiled body is the mainspring. Count one two three out loud, strike the strong beat first and let the weak beats come to you.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011081-snake-rhythm-circles-clockwork-waltz",
    "🕰️ Snake Rhythm Circles Clockwork Waltz",
    "Clockwork waltz rhythm circles: hit circles on a three beat waltz, sliders turn like gears.",
    62,
    2,
    16,
    3,
    1,
    2,
    50,
    14,
    0
  ]
};
