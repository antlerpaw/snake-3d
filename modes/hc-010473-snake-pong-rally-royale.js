// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010473-snake-pong-rally-royale",
  "label": "🏓 Snake Pong Rally Royale",
  "family": "pong",
  "desc": "The snake body is the right paddle on a raised 3D court, rally points bank only while apples keep the tail long enough to cover the goal.",
  "tempo": 1.18,
  "rules": {
    "objective": "Reach 16 apples while playing the pong layer on its true 3D map. Rally Royale is faster than the pilot court and the deer helper guards the far goal. Your body length is paddle width, so greedy apple lines that shorten your safe coverage lose points even when they score. Bank rallies, then eat, then cover again.",
    "win": "Eat 16 apples within 120 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pong map geometry in the three.js scene, 8 obstacles, tick 118 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.18.",
    "special": "Rally Royale is faster than the pilot court and the deer helper guards the far goal. Your body length is paddle width, so greedy apple lines that shorten your safe coverage lose points even when they score. Bank rallies, then eat, then cover again.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010473-snake-pong-rally-royale",
    "🏓 Snake Pong Rally Royale",
    "The snake body is the right paddle on a raised 3D court, rally points bank only while apples keep the tail long enough to cover the goal.",
    118,
    8,
    64,
    2,
    2,
    0,
    120,
    16,
    0
  ]
};
