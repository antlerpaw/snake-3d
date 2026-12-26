// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011060-snake-minesweeper-orchard",
  "label": "🍎 Snake Minesweeper Orchard",
  "family": "mines",
  "desc": "Minesweeper in a 3D orchard: numbered apples reveal buried cores, flags are tail coils.",
  "tempo": 1.02,
  "rules": {
    "objective": "Reach 13 apples while playing the mines layer on its true 3D map. Every apple you eat reveals how many buried cores touch its tree. Coil your tail on a suspected core to flag it, eat beside a flag to confirm it, and never bite a core tree. Cleared rows drop golden apples, wrong flags wake the orchard deer.",
    "win": "Eat 13 apples within 66 seconds with the mines layer still alive. Flag from numbers, not vibes, and keep the head outside the ring your tail is marking.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D mines map geometry in the three.js scene, 7 obstacles, tick 80 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 4, hybrid tempo x1.02.",
    "special": "Every apple you eat reveals how many buried cores touch its tree. Coil your tail on a suspected core to flag it, eat beside a flag to confirm it, and never bite a core tree. Cleared rows drop golden apples, wrong flags wake the orchard deer. Flag from numbers, not vibes, and keep the head outside the ring your tail is marking.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011060-snake-minesweeper-orchard",
    "🍎 Snake Minesweeper Orchard",
    "Minesweeper in a 3D orchard: numbered apples reveal buried cores, flags are tail coils.",
    80,
    7,
    16,
    2,
    2,
    4,
    66,
    13,
    1
  ]
};
