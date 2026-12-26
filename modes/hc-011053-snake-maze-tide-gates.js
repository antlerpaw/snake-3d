// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011053-snake-maze-tide-gates",
  "label": "🌊 Snake Maze Tide Gates",
  "family": "maze",
  "desc": "Maze in 3D tide gates: flood channels open and close while the ghost deer patrols dry stone.",
  "tempo": 1.0,
  "rules": {
    "objective": "Reach 11 apples while playing the maze layer on its true 3D map. Tide gates rise and sink in a fixed breathing rhythm. Dry channels are safe, flooded channels push the head sideways, and the ghost deer only hunts on dry stone. Read the gate lamps, cross on the ebb, and let the flood carry you past a corner you cannot turn in.",
    "win": "Eat 11 apples within 87 seconds with the maze layer still alive. Wait one full tide cycle before committing your tail to a channel, because the tail floods after the head.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D maze map geometry in the three.js scene, 5 obstacles, tick 94 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 4, hybrid tempo x1.0.",
    "special": "Tide gates rise and sink in a fixed breathing rhythm. Dry channels are safe, flooded channels push the head sideways, and the ghost deer only hunts on dry stone. Read the gate lamps, cross on the ebb, and let the flood carry you past a corner you cannot turn in. Wait one full tide cycle before committing your tail to a channel, because the tail floods after the head.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011053-snake-maze-tide-gates",
    "🌊 Snake Maze Tide Gates",
    "Maze in 3D tide gates: flood channels open and close while the ghost deer patrols dry stone.",
    94,
    5,
    32,
    2,
    2,
    4,
    87,
    11,
    1
  ]
};
