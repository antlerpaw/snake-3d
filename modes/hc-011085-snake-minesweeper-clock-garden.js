// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011085-snake-minesweeper-clock-garden",
  "label": "⏳ Snake Minesweeper Clock Garden",
  "family": "mines",
  "desc": "Clock garden minesweeper: number tiles count down, flag mines before their clocks run out.",
  "tempo": 1.04,
  "rules": {
    "objective": "Reach 11 apples while playing the mines layer on its true 3D map. Number tiles in the 3D clock garden count down from their clue value, and when a clock reaches zero its neighbouring mines arm themselves. Flagging a mine with your tail stops every clock touching it, so early flags buy thinking time across the whole garden. Apples bloom on tiles you have proven safe, never on a guess.",
    "win": "Eat 11 apples within 66 seconds with the mines layer still alive. Flag certain mines first to freeze their clocks, open corners last, and never guess beside a clock at one.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your head probes tiles on the 3D field and your tail plants flags, body marking the safe path home.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D mines map geometry in the three.js scene, 6 obstacles, tick 80 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8, hybrid tempo x1.04.",
    "special": "Number tiles in the 3D clock garden count down from their clue value, and when a clock reaches zero its neighbouring mines arm themselves. Flagging a mine with your tail stops every clock touching it, so early flags buy thinking time across the whole garden. Apples bloom on tiles you have proven safe, never on a guess. Flag certain mines first to freeze their clocks, open corners last, and never guess beside a clock at one.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011085-snake-minesweeper-clock-garden",
    "⏳ Snake Minesweeper Clock Garden",
    "Clock garden minesweeper: number tiles count down, flag mines before their clocks run out.",
    80,
    6,
    2,
    2,
    1,
    8,
    66,
    11,
    1
  ]
};
