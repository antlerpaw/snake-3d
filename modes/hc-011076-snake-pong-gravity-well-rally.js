// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011076-snake-pong-gravity-well-rally",
  "label": "🪐 Snake Pong Gravity Well Rally",
  "family": "pong",
  "desc": "Gravity well pong: the ball bends around wells and your paddle body must slingshot it home.",
  "tempo": 1.16,
  "rules": {
    "objective": "Reach 11 apples while playing the pong layer on its true 3D map. Two gravity wells drift across the 3D court and bend every pong return into a curve. A straight paddle block sends the ball into orbit, so you angle your body to slingshot it past the rival paddle and back onto the apple lane. Wells pull apples too, and a harvested apple briefly weakens the nearer well.",
    "win": "Eat 11 apples within 60 seconds with the pong layer still alive. Keep returns shallow, use the far well as a free curve, and never chase an apple sitting inside a well orbit.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. Your body is the paddle and the slingshot rail, the head aims the return angle on the 3D court.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pong map geometry in the three.js scene, 5 obstacles, tick 72 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x1.16.",
    "special": "Two gravity wells drift across the 3D court and bend every pong return into a curve. A straight paddle block sends the ball into orbit, so you angle your body to slingshot it past the rival paddle and back onto the apple lane. Wells pull apples too, and a harvested apple briefly weakens the nearer well. Keep returns shallow, use the far well as a free curve, and never chase an apple sitting inside a well orbit.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011076-snake-pong-gravity-well-rally",
    "🪐 Snake Pong Gravity Well Rally",
    "Gravity well pong: the ball bends around wells and your paddle body must slingshot it home.",
    72,
    5,
    1,
    2,
    1,
    6,
    60,
    11,
    1
  ]
};
