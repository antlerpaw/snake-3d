// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011054-snake-falling-blocks-greenhouse",
  "label": "🌱 Snake Falling Blocks Greenhouse",
  "family": "falling",
  "desc": "Falling blocks in a 3D greenhouse well: plant rows, water them with apples, harvest before shade.",
  "tempo": 1.14,
  "rules": {
    "objective": "Reach 12 apples while playing the falling layer on its true 3D map. Blocks are seed trays. Complete a row to plant it, then eat an apple to water the row before the shade timer ends. Watered rows clear and grow the snake, dry rows stay as walls. The well is glass, so every tray is visible and every mistake is public.",
    "win": "Eat 12 apples within 84 seconds with the falling layer still alive. Plant low, water immediately, and never stack a second row over an unwatered first row.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D falling map geometry in the three.js scene, 6 obstacles, tick 92 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.14.",
    "special": "Blocks are seed trays. Complete a row to plant it, then eat an apple to water the row before the shade timer ends. Watered rows clear and grow the snake, dry rows stay as walls. The well is glass, so every tray is visible and every mistake is public. Plant low, water immediately, and never stack a second row over an unwatered first row.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011054-snake-falling-blocks-greenhouse",
    "🌱 Snake Falling Blocks Greenhouse",
    "Falling blocks in a 3D greenhouse well: plant rows, water them with apples, harvest before shade.",
    92,
    6,
    64,
    2,
    2,
    5,
    84,
    12,
    1
  ]
};
