// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011063-snake-chess-pawn-storm",
  "label": "♟️ Snake Chess Pawn Storm",
  "family": "chess",
  "desc": "Pawn storm chess on the 3D board: only pawns and kings, promotion is the apple harvest.",
  "tempo": 1.18,
  "rules": {
    "objective": "Reach 11 apples while playing the chess layer on its true 3D map. A stripped chess army of pawns and kings storms the board. Every promotion harvests apples and grows the snake, black pawns promote into hunters, and en passant is legal and encouraged. With no heavy pieces, your tail is the strongest piece on the board and the easiest to trap.",
    "win": "Eat 11 apples within 57 seconds with the chess layer still alive. Push passed pawns in pairs, keep the king behind the storm, and promote before black does.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D chess map geometry in the three.js scene, 5 obstacles, tick 74 ms, flags 4 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 7, hybrid tempo x1.18.",
    "special": "A stripped chess army of pawns and kings storms the board. Every promotion harvests apples and grows the snake, black pawns promote into hunters, and en passant is legal and encouraged. With no heavy pieces, your tail is the strongest piece on the board and the easiest to trap. Push passed pawns in pairs, keep the king behind the storm, and promote before black does.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011063-snake-chess-pawn-storm",
    "♟️ Snake Chess Pawn Storm",
    "Pawn storm chess on the 3D board: only pawns and kings, promotion is the apple harvest.",
    74,
    5,
    4,
    2,
    2,
    7,
    57,
    11,
    1
  ]
};
