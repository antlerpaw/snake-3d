// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010474-snake-maze-ghost-bell",
  "label": "👻 Snake Maze Ghost Bell",
  "family": "maze",
  "desc": "Ghost deer patrol a raised 3D antler maze and a bell periodically turns the snake intangible, but only inside the maze lanes.",
  "tempo": 1.05,
  "rules": {
    "objective": "Reach 15 apples while playing the maze layer on its true 3D map. The ghost bell makes walls and tail briefly forgiving while laser hazards sweep the lanes. Outside the bell you are solid again, so plan crossings around the ring instead of treating ghost mode as a permanent cheat.",
    "win": "Eat 15 apples to finish the run. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D maze map geometry in the three.js scene, 18 obstacles, tick 132 ms, flags 10 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 9, hybrid tempo x1.05.",
    "special": "The ghost bell makes walls and tail briefly forgiving while laser hazards sweep the lanes. Outside the bell you are solid again, so plan crossings around the ring instead of treating ghost mode as a permanent cheat.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010474-snake-maze-ghost-bell",
    "👻 Snake Maze Ghost Bell",
    "Ghost deer patrol a raised 3D antler maze and a bell periodically turns the snake intangible, but only inside the maze lanes.",
    132,
    18,
    10,
    1,
    1,
    9,
    0,
    15,
    1
  ]
};
