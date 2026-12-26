// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010482-snake-pinball-jackpot",
  "label": "🎰 Snake Pinball Jackpot",
  "family": "pinball",
  "desc": "Bumpers bounce the snake across a 3D pinball table, flippers guard the drain and jackpot apples sit on the ramp line.",
  "tempo": 1.28,
  "rules": {
    "objective": "Reach 18 apples while playing the pinball layer on its true 3D map. Jackpot table is faster, shielded once, and the vortex hazard bends ramp shots. Ride bumpers on purpose, guard the drain with body length, and take the jackpot only when the flipper line is covered.",
    "win": "Eat 18 apples within 90 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D pinball map geometry in the three.js scene, 12 obstacles, tick 92 ms, flags 48 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x1.28.",
    "special": "Jackpot table is faster, shielded once, and the vortex hazard bends ramp shots. Ride bumpers on purpose, guard the drain with body length, and take the jackpot only when the flipper line is covered.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010482-snake-pinball-jackpot",
    "🎰 Snake Pinball Jackpot",
    "Bumpers bounce the snake across a 3D pinball table, flippers guard the drain and jackpot apples sit on the ramp line.",
    92,
    12,
    48,
    3,
    2,
    6,
    90,
    18,
    1
  ]
};
