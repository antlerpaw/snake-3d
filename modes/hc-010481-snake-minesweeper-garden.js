// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010481-snake-minesweeper-garden",
  "label": "💣 Snake Minesweeper Garden",
  "family": "mines",
  "desc": "Number tiles rise in 3D over hidden mines, the snake flags by circling and apples only count on tiles it has proven safe.",
  "tempo": 1.0,
  "rules": {
    "objective": "Reach 14 apples while playing the mines layer on its true 3D map. Garden fog hides the far numbers and meteors shake the field. Deduce from neighbours, flag the certain mines, and never spend a long tail crossing an unmarked three.",
    "win": "Eat 14 apples to finish the run. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D mines map geometry in the three.js scene, 20 obstacles, tick 126 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 7, hybrid tempo x1.0.",
    "special": "Garden fog hides the far numbers and meteors shake the field. Deduce from neighbours, flag the certain mines, and never spend a long tail crossing an unmarked three.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010481-snake-minesweeper-garden",
    "💣 Snake Minesweeper Garden",
    "Number tiles rise in 3D over hidden mines, the snake flags by circling and apples only count on tiles it has proven safe.",
    126,
    20,
    2,
    1,
    1,
    7,
    0,
    14,
    0
  ]
};
