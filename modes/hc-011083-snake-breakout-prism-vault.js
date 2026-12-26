// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011083-snake-breakout-prism-vault",
  "label": "💎 Snake Breakout Prism Vault",
  "family": "breakout",
  "desc": "Prism vault breakout: prism bricks split the ball into coloured rays that break matching bricks.",
  "tempo": 1.18,
  "rules": {
    "objective": "Reach 12 apples while playing the breakout layer on its true 3D map. Prism bricks in the 3D vault wall split the breakout ball into three coloured rays, and each ray only breaks bricks of its own colour. Your paddle body decides the split angle, so a careless bounce paints the wall with rays that bounce harmlessly off everything. Clearing a full colour row drops an apple through the vault floor.",
    "win": "Eat 12 apples within 56 seconds with the breakout layer still alive. Aim splits at the colour you still need, keep the paddle body flat under the vault, and catch apples between rays.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your body is the paddle under the 3D brick wall, the head aims the split angle of every prism ray.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D breakout map geometry in the three.js scene, 5 obstacles, tick 66 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 9, hybrid tempo x1.18.",
    "special": "Prism bricks in the 3D vault wall split the breakout ball into three coloured rays, and each ray only breaks bricks of its own colour. Your paddle body decides the split angle, so a careless bounce paints the wall with rays that bounce harmlessly off everything. Clearing a full colour row drops an apple through the vault floor. Aim splits at the colour you still need, keep the paddle body flat under the vault, and catch apples between rays.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011083-snake-breakout-prism-vault",
    "💎 Snake Breakout Prism Vault",
    "Prism vault breakout: prism bricks split the ball into coloured rays that break matching bricks.",
    66,
    5,
    16,
    2,
    2,
    9,
    56,
    12,
    1
  ]
};
