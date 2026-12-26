// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011084-snake-sokoban-tidepool-crates",
  "label": "🌊 Snake Sokoban Tidepool Crates",
  "family": "sokoban",
  "desc": "Tidepool sokoban: the tide floats crates one cell, push with the water not against it.",
  "tempo": 0.9,
  "rules": {
    "objective": "Reach 8 apples while playing the sokoban layer on its true 3D map. Crates rest in 3D tidepools and the tide rises and falls on a slow cycle, floating every crate one cell toward the sea wall at high water. Pushing against the tide wastes moves and can beach a crate forever, while pushing with it does half the work for free. Apples grow on the dry rocks between pools, reachable only at low tide.",
    "win": "Eat 8 apples within 80 seconds with the sokoban layer still alive. Wait for the tide instead of fighting it, park crates on bone pads before high water, and harvest rocks at low tide.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the crate pusher hero in the 3D tidepool yard, head pushing and body anchoring against the current.",
    "scoring": "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D sokoban map geometry in the three.js scene, 7 obstacles, tick 92 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x0.9.",
    "special": "Crates rest in 3D tidepools and the tide rises and falls on a slow cycle, floating every crate one cell toward the sea wall at high water. Pushing against the tide wastes moves and can beach a crate forever, while pushing with it does half the work for free. Apples grow on the dry rocks between pools, reachable only at low tide. Wait for the tide instead of fighting it, park crates on bone pads before high water, and harvest rocks at low tide.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011084-snake-sokoban-tidepool-crates",
    "🌊 Snake Sokoban Tidepool Crates",
    "Tidepool sokoban: the tide floats crates one cell, push with the water not against it.",
    92,
    7,
    1,
    3,
    1,
    5,
    80,
    8,
    0
  ]
};
