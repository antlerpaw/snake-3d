// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011061-snake-pinball-comet-table",
  "label": "☄️ Snake Pinball Comet Table",
  "family": "pinball",
  "desc": "Pinball on a 3D comet table: bumpers charge the comet, ramps return it as an apple rain.",
  "tempo": 1.3,
  "rules": {
    "objective": "Reach 14 apples while playing the pinball layer on its true 3D map. Bumpers charge the comet ball, ramps multiply the charge, and a fully charged comet bursts into apples across the table. Your body is both flipper and lane wall. Drain lanes shrink the snake, tilt warnings come from hard tail slams, and multiball starts when two comets charge together.",
    "win": "Eat 14 apples within 63 seconds with the pinball layer still alive. Trap the ball on a coil before aiming a ramp, and release before the tilt warning turns red.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pinball map geometry in the three.js scene, 8 obstacles, tick 78 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.3.",
    "special": "Bumpers charge the comet ball, ramps multiply the charge, and a fully charged comet bursts into apples across the table. Your body is both flipper and lane wall. Drain lanes shrink the snake, tilt warnings come from hard tail slams, and multiball starts when two comets charge together. Trap the ball on a coil before aiming a ramp, and release before the tilt warning turns red.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011061-snake-pinball-comet-table",
    "☄️ Snake Pinball Comet Table",
    "Pinball on a 3D comet table: bumpers charge the comet, ramps return it as an apple rain.",
    78,
    8,
    64,
    2,
    2,
    5,
    63,
    14,
    1
  ]
};
