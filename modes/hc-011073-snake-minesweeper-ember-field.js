// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011073-snake-minesweeper-ember-field",
  "label": "💣 Snake Minesweeper Ember Field",
  "family": "minesweeper",
  "desc": "Ember field minesweeper: numbers smoulder and flags are your tail segments.",
  "tempo": 1.12,
  "rules": {
    "objective": "Reach 11 apples while playing the minesweeper layer on its true 3D map. Ember mines warm the numbered tiles around them and the numbers brighten as your head approaches. Flagging costs a tail segment planted as a marker, so certainty literally shortens you. Clear the field by reading heat, not by bravery.",
    "win": "Eat 11 apples within 62 seconds with the minesweeper layer still alive. Plant flags only on proven embers, grow back on safe apples, and treat every bright number as a warning bell.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D minesweeper map geometry in the three.js scene, 5 obstacles, tick 76 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8, hybrid tempo x1.12.",
    "special": "Ember mines warm the numbered tiles around them and the numbers brighten as your head approaches. Flagging costs a tail segment planted as a marker, so certainty literally shortens you. Clear the field by reading heat, not by bravery. Plant flags only on proven embers, grow back on safe apples, and treat every bright number as a warning bell.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011073-snake-minesweeper-ember-field",
    "💣 Snake Minesweeper Ember Field",
    "Ember field minesweeper: numbers smoulder and flags are your tail segments.",
    76,
    5,
    8,
    3,
    2,
    8,
    62,
    11,
    1
  ]
};
