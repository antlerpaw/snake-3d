// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011068-snake-dice-race-caravan",
  "label": "🎲 Snake Dice Race Caravan",
  "family": "dice-race",
  "desc": "Caravan dice race: roll, move the caravan, feed the camels apples.",
  "tempo": 1.08,
  "rules": {
    "objective": "Reach 10 apples while playing the dice-race layer on its true 3D map. Each dice roll moves the whole caravan one oasis further and the snake is the lead rope. Bandit deer raid the rear wagon whenever you roll doubles. Apples are camel feed, and a fed caravan rolls with advantage on the next stretch.",
    "win": "Eat 10 apples within 70 seconds with the dice-race layer still alive. Spend apples before doubles can hurt you, keep the caravan line short, and race the rival ropes to the well.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D dice-race map geometry in the three.js scene, 4 obstacles, tick 80 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 4, hybrid tempo x1.08.",
    "special": "Each dice roll moves the whole caravan one oasis further and the snake is the lead rope. Bandit deer raid the rear wagon whenever you roll doubles. Apples are camel feed, and a fed caravan rolls with advantage on the next stretch. Spend apples before doubles can hurt you, keep the caravan line short, and race the rival ropes to the well.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011068-snake-dice-race-caravan",
    "🎲 Snake Dice Race Caravan",
    "Caravan dice race: roll, move the caravan, feed the camels apples.",
    80,
    4,
    32,
    2,
    1,
    4,
    70,
    10,
    2
  ]
};
