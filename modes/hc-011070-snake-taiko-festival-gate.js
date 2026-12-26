// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011070-snake-taiko-festival-gate",
  "label": "🥁 Snake Taiko Festival Gate",
  "family": "taiko",
  "desc": "Taiko festival gate: don and ka notes open the gate lantern by lantern.",
  "tempo": 1.26,
  "rules": {
    "objective": "Reach 12 apples while playing the taiko layer on its true 3D map. Don notes light the gate lanterns from the left, ka notes from the right, and the festival gate only opens when both rows burn even. The snake strikes the drum lane with its head while its tail keeps the dancers from crowding the stage.",
    "win": "Eat 12 apples within 54 seconds with the taiko layer still alive. Alternate don and ka evenly, even when the chart begs you to spam one side, or the gate stays shut.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D taiko map geometry in the three.js scene, 4 obstacles, tick 66 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.26.",
    "special": "Don notes light the gate lanterns from the left, ka notes from the right, and the festival gate only opens when both rows burn even. The snake strikes the drum lane with its head while its tail keeps the dancers from crowding the stage. Alternate don and ka evenly, even when the chart begs you to spam one side, or the gate stays shut.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011070-snake-taiko-festival-gate",
    "🥁 Snake Taiko Festival Gate",
    "Taiko festival gate: don and ka notes open the gate lantern by lantern.",
    66,
    4,
    16,
    2,
    2,
    3,
    54,
    12,
    1
  ]
};
