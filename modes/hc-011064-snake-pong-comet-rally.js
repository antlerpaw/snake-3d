// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011064-snake-pong-comet-rally",
  "label": "🏓 Snake Pong Comet Rally",
  "family": "pong",
  "desc": "Comet pong on a 3D court: the ball leaves a burning trail your tail must not cross.",
  "tempo": 1.22,
  "rules": {
    "objective": "Reach 12 apples while playing the pong layer on its true 3D map. The comet ball scorches a trail across the court and the trail stays hot for three rallies. Your body is the paddle, so every return bends the comet and paints a new danger line behind it. Rally long enough and the court becomes your own handwriting, which is exactly the problem.",
    "win": "Eat 12 apples within 55 seconds with the pong layer still alive. Keep rallies short and diagonal, never park the paddle body across the comet trail, and harvest apples only on the cool side of the court.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pong map geometry in the three.js scene, 4 obstacles, tick 68 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.22.",
    "special": "The comet ball scorches a trail across the court and the trail stays hot for three rallies. Your body is the paddle, so every return bends the comet and paints a new danger line behind it. Rally long enough and the court becomes your own handwriting, which is exactly the problem. Keep rallies short and diagonal, never park the paddle body across the comet trail, and harvest apples only on the cool side of the court.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011064-snake-pong-comet-rally",
    "🏓 Snake Pong Comet Rally",
    "Comet pong on a 3D court: the ball leaves a burning trail your tail must not cross.",
    68,
    4,
    16,
    2,
    2,
    3,
    55,
    12,
    1
  ]
};
