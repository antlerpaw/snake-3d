// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011078-snake-falling-blocks-bell-foundry",
  "label": "🔔 Snake Falling Blocks Bell Foundry",
  "family": "falling",
  "desc": "Bell foundry falling blocks: clear lines to ring bells, heavy bells sink through gaps.",
  "tempo": 1.08,
  "rules": {
    "objective": "Reach 12 apples while playing the falling layer on its true 3D map. Tetromino castings drop into the 3D foundry well and every cleared line rings a bell that shakes loose one apple. Bell-shaped pieces are heavy and sink one extra row through any gap under them, which can save a bad stack or bury the well. Your snake nudges falling pieces sideways by brushing them with its head.",
    "win": "Eat 12 apples within 65 seconds with the falling layer still alive. Build flat, let heavy bells plug holes on purpose, and ring two bells in one clear for the apple shower.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head is the foundry crane cursor that nudges pieces, your body is the safety rail at the well rim.",
    "scoring": "Apples are worth 2 points and add 3 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D falling map geometry in the three.js scene, 4 obstacles, tick 76 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.08.",
    "special": "Tetromino castings drop into the 3D foundry well and every cleared line rings a bell that shakes loose one apple. Bell-shaped pieces are heavy and sink one extra row through any gap under them, which can save a bad stack or bury the well. Your snake nudges falling pieces sideways by brushing them with its head. Build flat, let heavy bells plug holes on purpose, and ring two bells in one clear for the apple shower.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011078-snake-falling-blocks-bell-foundry",
    "🔔 Snake Falling Blocks Bell Foundry",
    "Bell foundry falling blocks: clear lines to ring bells, heavy bells sink through gaps.",
    76,
    4,
    0,
    2,
    3,
    3,
    65,
    12,
    1
  ]
};
