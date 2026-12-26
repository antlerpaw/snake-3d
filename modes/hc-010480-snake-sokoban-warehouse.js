// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010480-snake-sokoban-warehouse",
  "label": "📦 Snake Sokoban Warehouse",
  "family": "sokoban",
  "desc": "Crates on a 3D warehouse floor must reach bone pads, the snake head pushes and the body is the wall that makes corners deadly.",
  "tempo": 0.95,
  "rules": {
    "objective": "Reach 13 apples while playing the sokoban layer on its true 3D map. Warehouse crates cannot be pulled and a minefield hazard punishes lazy pushes. Push from open lanes, leave an exit behind every crate, and remember your own tail is a warehouse wall you built yourself.",
    "win": "Eat 13 apples within 140 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 1 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D sokoban map geometry in the three.js scene, 14 obstacles, tick 138 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8, hybrid tempo x0.95.",
    "special": "Warehouse crates cannot be pulled and a minefield hazard punishes lazy pushes. Push from open lanes, leave an exit behind every crate, and remember your own tail is a warehouse wall you built yourself.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010480-snake-sokoban-warehouse",
    "📦 Snake Sokoban Warehouse",
    "Crates on a 3D warehouse floor must reach bone pads, the snake head pushes and the body is the wall that makes corners deadly.",
    138,
    14,
    0,
    1,
    2,
    8,
    140,
    13,
    0
  ]
};
