// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011072-snake-sokoban-lantern-yard",
  "label": "📦 Snake Sokoban Lantern Yard",
  "family": "sokoban",
  "desc": "Lantern yard sokoban: push crates onto lanterns without darkening your tail.",
  "tempo": 1.02,
  "rules": {
    "objective": "Reach 9 apples while playing the sokoban layer on its true 3D map. Crates must rest on lantern pads to light the yard, but a crate pushed across your own tail snuffs the lantern it passes. The snake is the pusher and the rope, so every push is also a knot you must untie. Light all pads before the yard keeper rings the closing bell.",
    "win": "Eat 9 apples within 75 seconds with the sokoban layer still alive. Push in loops, keep one escape lane dark and empty, and light corner lanterns last.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D sokoban map geometry in the three.js scene, 8 obstacles, tick 84 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 1, hybrid tempo x1.02.",
    "special": "Crates must rest on lantern pads to light the yard, but a crate pushed across your own tail snuffs the lantern it passes. The snake is the pusher and the rope, so every push is also a knot you must untie. Light all pads before the yard keeper rings the closing bell. Push in loops, keep one escape lane dark and empty, and light corner lanterns last.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011072-snake-sokoban-lantern-yard",
    "📦 Snake Sokoban Lantern Yard",
    "Lantern yard sokoban: push crates onto lanterns without darkening your tail.",
    84,
    8,
    0,
    2,
    1,
    1,
    75,
    9,
    1
  ]
};
