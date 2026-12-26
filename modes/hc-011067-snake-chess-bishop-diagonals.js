// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011067-snake-chess-bishop-diagonals",
  "label": "♟️ Snake Chess Bishop Diagonals",
  "family": "chess",
  "desc": "Bishop diagonals chess: bishops own every diagonal and apples hide on their colour.",
  "tempo": 1.18,
  "rules": {
    "objective": "Reach 11 apples while playing the chess layer on its true 3D map. Only bishops and kings remain, and every bishop owns its full diagonal on the 3D board. Apples spawn on one colour only, so the harvest route is a diagonal dance between sliding hunters. Your tail can block a diagonal, which saves you once and traps you twice.",
    "win": "Eat 11 apples within 58 seconds with the chess layer still alive. Stay on the safe colour, let your tail plug one diagonal at a time, and never cross a bishop line lengthwise.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D chess map geometry in the three.js scene, 5 obstacles, tick 74 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 7, hybrid tempo x1.18.",
    "special": "Only bishops and kings remain, and every bishop owns its full diagonal on the 3D board. Apples spawn on one colour only, so the harvest route is a diagonal dance between sliding hunters. Your tail can block a diagonal, which saves you once and traps you twice. Stay on the safe colour, let your tail plug one diagonal at a time, and never cross a bishop line lengthwise.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011067-snake-chess-bishop-diagonals",
    "♟️ Snake Chess Bishop Diagonals",
    "Bishop diagonals chess: bishops own every diagonal and apples hide on their colour.",
    74,
    5,
    0,
    2,
    2,
    7,
    58,
    11,
    1
  ]
};
