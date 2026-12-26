// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011058-snake-breakout-ice-palace",
  "label": "🧊 Snake Breakout Ice Palace",
  "family": "breakout",
  "desc": "Breakout in a 3D ice palace: bricks slide, crack, then shatter only on the second paddle hit.",
  "tempo": 1.1,
  "rules": {
    "objective": "Reach 11 apples while playing the breakout layer on its true 3D map. Ice bricks slide one cell after every bounce and crack on the first hit. Only a second hit on a cracked brick shatters it and drops an apple. Your body is the paddle, so angle comes from which segment meets the ball. Meltwater at the palace floor makes the lowest row slippery.",
    "win": "Eat 11 apples within 72 seconds with the breakout layer still alive. Crack a whole row first, then sweep it, because chasing one brick lets the row slide away.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D breakout map geometry in the three.js scene, 5 obstacles, tick 84 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 9, hybrid tempo x1.1.",
    "special": "Ice bricks slide one cell after every bounce and crack on the first hit. Only a second hit on a cracked brick shatters it and drops an apple. Your body is the paddle, so angle comes from which segment meets the ball. Meltwater at the palace floor makes the lowest row slippery. Crack a whole row first, then sweep it, because chasing one brick lets the row slide away.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011058-snake-breakout-ice-palace",
    "🧊 Snake Breakout Ice Palace",
    "Breakout in a 3D ice palace: bricks slide, crack, then shatter only on the second paddle hit.",
    84,
    5,
    2,
    2,
    2,
    9,
    72,
    11,
    1
  ]
};
