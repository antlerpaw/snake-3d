// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011074-snake-pinball-aurora-table",
  "label": "🎰 Snake Pinball Aurora Table",
  "family": "pinball",
  "desc": "Aurora pinball: bumpers bend the ball along ribbons of light.",
  "tempo": 1.28,
  "rules": {
    "objective": "Reach 13 apples while playing the pinball layer on its true 3D map. Aurora ribbons arc over the 3D table and bend the ball flight toward whichever bumper you lit last. The snake body is both flipper and lane guide, so a lazy tail sends the ball into the dark. Light ribbons in colour order for the jackpot harvest.",
    "win": "Eat 13 apples within 50 seconds with the pinball layer still alive. Light ribbons in order, keep flippers moving, and use your tail as a ramp, not a wall.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pinball map geometry in the three.js scene, 4 obstacles, tick 62 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 4, hybrid tempo x1.28.",
    "special": "Aurora ribbons arc over the 3D table and bend the ball flight toward whichever bumper you lit last. The snake body is both flipper and lane guide, so a lazy tail sends the ball into the dark. Light ribbons in colour order for the jackpot harvest. Light ribbons in order, keep flippers moving, and use your tail as a ramp, not a wall.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011074-snake-pinball-aurora-table",
    "🎰 Snake Pinball Aurora Table",
    "Aurora pinball: bumpers bend the ball along ribbons of light.",
    62,
    4,
    16,
    3,
    2,
    4,
    50,
    13,
    1
  ]
};
