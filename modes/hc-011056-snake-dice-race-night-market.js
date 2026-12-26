// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011056-snake-dice-race-night-market",
  "label": "🎲 Snake Dice Race Night Market",
  "family": "dice",
  "desc": "Dice race through a 3D night market: buy shortcuts with apples, stalls move after every roll.",
  "tempo": 1.2,
  "rules": {
    "objective": "Reach 14 apples while playing the dice layer on its true 3D map. Every roll moves the race token and shuffles one market stall. Landing on a stall lets you spend apples on a shortcut, a shield or a reroll. Greedy shortcuts cross the deer lane, safe stalls cost more, and the market closes when the timer lanterns go out.",
    "win": "Eat 14 apples within 78 seconds with the dice layer still alive. Buy the reroll before the shortcut, because one bad roll in the deer lane costs more than apples.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D dice map geometry in the three.js scene, 8 obstacles, tick 88 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 7, hybrid tempo x1.2.",
    "special": "Every roll moves the race token and shuffles one market stall. Landing on a stall lets you spend apples on a shortcut, a shield or a reroll. Greedy shortcuts cross the deer lane, safe stalls cost more, and the market closes when the timer lanterns go out. Buy the reroll before the shortcut, because one bad roll in the deer lane costs more than apples.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011056-snake-dice-race-night-market",
    "🎲 Snake Dice Race Night Market",
    "Dice race through a 3D night market: buy shortcuts with apples, stalls move after every roll.",
    88,
    8,
    16,
    2,
    2,
    7,
    78,
    14,
    1
  ]
};
