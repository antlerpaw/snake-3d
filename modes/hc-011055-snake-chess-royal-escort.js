// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011055-snake-chess-royal-escort",
  "label": "👑 Snake Chess Royal Escort",
  "family": "chess",
  "desc": "Chess escort on the 3D board: walk the white king across while black pieces hunt the snake.",
  "tempo": 0.9,
  "rules": {
    "objective": "Reach 13 apples while playing the chess layer on its true 3D map. The white king must reach the far rank. You move pieces by steering the snake head onto them, black replies after every legal move, and captures feed the apple count. The king is slow, the board is honest, and your own tail can block the escape square you needed.",
    "win": "Eat 13 apples within 81 seconds with the chess layer still alive. Clear the king file first, keep one rook behind him, and sacrifice pawns instead of tail length.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D chess map geometry in the three.js scene, 7 obstacles, tick 90 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x0.9.",
    "special": "The white king must reach the far rank. You move pieces by steering the snake head onto them, black replies after every legal move, and captures feed the apple count. The king is slow, the board is honest, and your own tail can block the escape square you needed. Clear the king file first, keep one rook behind him, and sacrifice pawns instead of tail length.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011055-snake-chess-royal-escort",
    "👑 Snake Chess Royal Escort",
    "Chess escort on the 3D board: walk the white king across while black pieces hunt the snake.",
    90,
    7,
    0,
    2,
    2,
    6,
    81,
    13,
    1
  ]
};
