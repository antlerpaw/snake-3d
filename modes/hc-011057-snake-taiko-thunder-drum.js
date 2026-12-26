// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011057-snake-taiko-thunder-drum",
  "label": "🥁 Snake Taiko Thunder Drum",
  "family": "taiko",
  "desc": "Taiko thunder drum in 3D: don in the centre, kat on the rim, storm hits punish late strikes.",
  "tempo": 1.22,
  "rules": {
    "objective": "Reach 10 apples while playing the taiko layer on its true 3D map. Notes ride the drum lane toward the great thunder drum. Strike centre notes with the head for don, rim notes with a body pass for kat, and hold long notes by coiling beside the drum. Missed storm notes shake obstacles onto the arena, perfect streaks clear them.",
    "win": "Eat 10 apples within 75 seconds with the taiko layer still alive. Aim the head early for don, let the body do kat, and never cross the lane during a storm roll.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D taiko map geometry in the three.js scene, 4 obstacles, tick 86 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8, hybrid tempo x1.22.",
    "special": "Notes ride the drum lane toward the great thunder drum. Strike centre notes with the head for don, rim notes with a body pass for kat, and hold long notes by coiling beside the drum. Missed storm notes shake obstacles onto the arena, perfect streaks clear them. Aim the head early for don, let the body do kat, and never cross the lane during a storm roll.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011057-snake-taiko-thunder-drum",
    "🥁 Snake Taiko Thunder Drum",
    "Taiko thunder drum in 3D: don in the centre, kat on the rim, storm hits punish late strikes.",
    86,
    4,
    0,
    2,
    2,
    8,
    75,
    10,
    1
  ]
};
