// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011075-snake-tower-defense-glacier-pass",
  "label": "🏰 Snake Tower Defense Glacier Pass",
  "family": "tower-defense",
  "desc": "Glacier pass defense: meltwater channels slow the waves, apples build towers.",
  "tempo": 1.1,
  "rules": {
    "objective": "Reach 12 apples while playing the tower-defense layer on its true 3D map. Waves of deer sled down the glacier pass and meltwater channels you carve with your body slow them to a crawl. Apples fund ice towers on the pass shoulders. A channel carved too deep floods your own nest, so defense is plumbing with teeth.",
    "win": "Eat 12 apples within 68 seconds with the tower-defense layer still alive. Carve shallow channels early, tower the shoulders, and never flood the nest for one extra slow.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D tower-defense map geometry in the three.js scene, 7 obstacles, tick 78 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x1.1.",
    "special": "Waves of deer sled down the glacier pass and meltwater channels you carve with your body slow them to a crawl. Apples fund ice towers on the pass shoulders. A channel carved too deep floods your own nest, so defense is plumbing with teeth. Carve shallow channels early, tower the shoulders, and never flood the nest for one extra slow.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011075-snake-tower-defense-glacier-pass",
    "🏰 Snake Tower Defense Glacier Pass",
    "Glacier pass defense: meltwater channels slow the waves, apples build towers.",
    78,
    7,
    32,
    2,
    2,
    6,
    68,
    12,
    2
  ]
};
