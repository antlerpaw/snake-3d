// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011079-snake-chess-knight-relay",
  "label": "♞ Snake Chess Knight Relay",
  "family": "chess",
  "desc": "Knight relay chess: only knights move, each landing hands the move to the next knight.",
  "tempo": 0.94,
  "rules": {
    "objective": "Reach 9 apples while playing the chess layer on its true 3D map. Four knights share the 3D chessboard and only knights may move, each landing square handing the next move to a different knight in relay order. Apples sit on squares a knight attacks, so harvesting means planning two L-shaped jumps ahead. Your snake drags the active knight across the board, and its tail marks the squares already visited this relay.",
    "win": "Eat 9 apples within 70 seconds with the chess layer still alive. Think in pairs of jumps, keep one knight near the centre, and never spend the relay on a corner apple early.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the piece-mover on the 3D chessboard, head selecting the active knight and body dragging it in an L.",
    "scoring": "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D chess map geometry in the three.js scene, 3 obstacles, tick 88 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8, hybrid tempo x0.94.",
    "special": "Four knights share the 3D chessboard and only knights may move, each landing square handing the next move to a different knight in relay order. Apples sit on squares a knight attacks, so harvesting means planning two L-shaped jumps ahead. Your snake drags the active knight across the board, and its tail marks the squares already visited this relay. Think in pairs of jumps, keep one knight near the centre, and never spend the relay on a corner apple early.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011079-snake-chess-knight-relay",
    "♞ Snake Chess Knight Relay",
    "Knight relay chess: only knights move, each landing hands the move to the next knight.",
    88,
    3,
    32,
    3,
    1,
    8,
    70,
    9,
    1
  ]
};
