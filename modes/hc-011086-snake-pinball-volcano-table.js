// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011086-snake-pinball-volcano-table",
  "label": "🌋 Snake Pinball Volcano Table",
  "family": "pinball",
  "desc": "Volcano pinball: charge the eruption meter for multiball, lava lanes burn your flippers.",
  "tempo": 1.36,
  "rules": {
    "objective": "Reach 14 apples while playing the pinball layer on its true 3D map. Bumper hits charge the eruption meter on the 3D volcano table, and a full meter erupts into three ball multiball with apples raining on the lanes. Lava lanes glow before they burn, and a ball through a burning lane costs a flipper for five seconds. Your snake body forms both flippers, so growing longer literally widens your defence.",
    "win": "Eat 14 apples within 52 seconds with the pinball layer still alive. Charge the meter on safe bumpers, erupt only with both flippers alive, and let lava lane balls drain on purpose.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your body is both pinball flippers on the 3D table, head nudging the table and tail guarding the drain.",
    "scoring": "Apples are worth 3 points and add 3 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pinball map geometry in the three.js scene, 4 obstacles, tick 58 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.36.",
    "special": "Bumper hits charge the eruption meter on the 3D volcano table, and a full meter erupts into three ball multiball with apples raining on the lanes. Lava lanes glow before they burn, and a ball through a burning lane costs a flipper for five seconds. Your snake body forms both flippers, so growing longer literally widens your defence. Charge the meter on safe bumpers, erupt only with both flippers alive, and let lava lane balls drain on purpose.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011086-snake-pinball-volcano-table",
    "🌋 Snake Pinball Volcano Table",
    "Volcano pinball: charge the eruption meter for multiball, lava lanes burn your flippers.",
    58,
    4,
    32,
    3,
    3,
    3,
    52,
    14,
    2
  ]
};
