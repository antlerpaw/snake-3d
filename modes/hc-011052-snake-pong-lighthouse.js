// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011052-snake-pong-lighthouse",
  "label": "🏓 Snake Pong Lighthouse",
  "family": "pong",
  "desc": "Pong on a 3D lighthouse court: the rally beam sweeps the net and only lit returns score.",
  "tempo": 1.08,
  "rules": {
    "objective": "Reach 10 apples while playing the pong layer on its true 3D map. The lighthouse beam crosses the court every rally. Return the ball while your half is lit to bank the apple, return it in darkness and the rally resets. Your body is the paddle, so a long snake covers more court and turns slower. Park the tail across the beam line, then swing the head through the light.",
    "win": "Eat 10 apples within 90 seconds with the pong layer still alive. Keep the whole body on the lit side before the beam flips, never chase a dark ball across the net.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pong map geometry in the three.js scene, 4 obstacles, tick 96 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.08.",
    "special": "The lighthouse beam crosses the court every rally. Return the ball while your half is lit to bank the apple, return it in darkness and the rally resets. Your body is the paddle, so a long snake covers more court and turns slower. Park the tail across the beam line, then swing the head through the light. Keep the whole body on the lit side before the beam flips, never chase a dark ball across the net.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011052-snake-pong-lighthouse",
    "🏓 Snake Pong Lighthouse",
    "Pong on a 3D lighthouse court: the rally beam sweeps the net and only lit returns score.",
    96,
    4,
    16,
    2,
    2,
    3,
    90,
    10,
    1
  ]
};
