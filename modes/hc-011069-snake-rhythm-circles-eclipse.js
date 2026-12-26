// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011069-snake-rhythm-circles-eclipse",
  "label": "🌑 Snake Rhythm Circles Eclipse",
  "family": "rhythm",
  "desc": "Eclipse rhythm circles: hit circles as the shadow covers them, in time.",
  "tempo": 1.3,
  "rules": {
    "objective": "Reach 13 apples while playing the rhythm layer on its true 3D map. Circles appear in full light and must be struck exactly as the eclipse shadow swallows them. Early hits are glare, late hits are darkness, both break combo. The snake head is the cursor and its body writes the approach line across the 3D sky.",
    "win": "Eat 13 apples within 52 seconds with the rhythm layer still alive. Ride the shadow edge, not the circle centre, and let combo carry you through the totality chorus.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D rhythm map geometry in the three.js scene, 3 obstacles, tick 64 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x1.3.",
    "special": "Circles appear in full light and must be struck exactly as the eclipse shadow swallows them. Early hits are glare, late hits are darkness, both break combo. The snake head is the cursor and its body writes the approach line across the 3D sky. Ride the shadow edge, not the circle centre, and let combo carry you through the totality chorus.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011069-snake-rhythm-circles-eclipse",
    "🌑 Snake Rhythm Circles Eclipse",
    "Eclipse rhythm circles: hit circles as the shadow covers them, in time.",
    64,
    3,
    2,
    3,
    2,
    6,
    52,
    13,
    1
  ]
};
