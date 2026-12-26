// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011071-snake-breakout-coral-reef",
  "label": "🧱 Snake Breakout Coral Reef",
  "family": "breakout",
  "desc": "Coral reef breakout: bricks regrow, the paddle snake must prune the reef.",
  "tempo": 1.2,
  "rules": {
    "objective": "Reach 11 apples while playing the breakout layer on its true 3D map. Coral bricks regrow from their neighbours, so a cleared patch heals unless you break the pale root bricks first. The paddle is the snake body on a 3D reef wall and the ball is a pearl that ricochets through anemone gaps. Prune roots, then harvest the soft coral behind them.",
    "win": "Eat 11 apples within 56 seconds with the breakout layer still alive. Hunt pale roots before pretty coral, keep the paddle body curved, and never let regrowth seal the pearl inside.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D breakout map geometry in the three.js scene, 6 obstacles, tick 70 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.2.",
    "special": "Coral bricks regrow from their neighbours, so a cleared patch heals unless you break the pale root bricks first. The paddle is the snake body on a 3D reef wall and the ball is a pearl that ricochets through anemone gaps. Prune roots, then harvest the soft coral behind them. Hunt pale roots before pretty coral, keep the paddle body curved, and never let regrowth seal the pearl inside.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011071-snake-breakout-coral-reef",
    "🧱 Snake Breakout Coral Reef",
    "Coral reef breakout: bricks regrow, the paddle snake must prune the reef.",
    70,
    6,
    0,
    2,
    2,
    5,
    56,
    11,
    1
  ]
};
