// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010476-snake-chess-grandmaster",
  "label": "♟️ Snake Chess Grandmaster",
  "family": "chess",
  "desc": "A full legal 3D chess game where the snake drags white pieces, black replies greedily, and apples are the clock you spend thinking.",
  "tempo": 0.92,
  "rules": {
    "objective": "Reach 14 apples while playing the chess layer on its true 3D map. Grandmaster uses the complete legal move generator: castling, en passant, promotion, check, mate and stalemate. The snake head picks a piece up and the body drags it, legal squares glow green and captures red. Eating apples buys score, not extra thinking time.",
    "win": "Eat 14 apples within 180 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D chess map geometry in the three.js scene, 6 obstacles, tick 145 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.92.",
    "special": "Grandmaster uses the complete legal move generator: castling, en passant, promotion, check, mate and stalemate. The snake head picks a piece up and the body drags it, legal squares glow green and captures red. Eating apples buys score, not extra thinking time.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010476-snake-chess-grandmaster",
    "♟️ Snake Chess Grandmaster",
    "A full legal 3D chess game where the snake drags white pieces, black replies greedily, and apples are the clock you spend thinking.",
    145,
    6,
    64,
    3,
    1,
    0,
    180,
    14,
    0
  ]
};
