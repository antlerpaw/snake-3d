// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011059-snake-sokoban-night-depot",
  "label": "📦 Snake Sokoban Night Depot",
  "family": "sokoban",
  "desc": "Sokoban in a 3D night depot: push bone crates onto lit pads before the last tram leaves.",
  "tempo": 0.94,
  "rules": {
    "objective": "Reach 12 apples while playing the sokoban layer on its true 3D map. Crates only move when the snake head pushes them, and a crate against a wall is stuck until the depot crane resets one crate per apple. Lit pads show the delivery order, the tram timer is the apple timer, and deer sleep between the shelves until a crate scrapes.",
    "win": "Eat 12 apples within 69 seconds with the sokoban layer still alive. Push in delivery order, leave a turning loop behind every crate, and spend the crane reset on corners only.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D sokoban map geometry in the three.js scene, 6 obstacles, tick 82 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x0.94.",
    "special": "Crates only move when the snake head pushes them, and a crate against a wall is stuck until the depot crane resets one crate per apple. Lit pads show the delivery order, the tram timer is the apple timer, and deer sleep between the shelves until a crate scrapes. Push in delivery order, leave a turning loop behind every crate, and spend the crane reset on corners only.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011059-snake-sokoban-night-depot",
    "📦 Snake Sokoban Night Depot",
    "Sokoban in a 3D night depot: push bone crates onto lit pads before the last tram leaves.",
    82,
    6,
    32,
    2,
    2,
    3,
    69,
    12,
    1
  ]
};
