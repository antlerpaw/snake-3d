// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010539-snake-breakout-paddle-queen",
  "label": "🧱 Snake Breakout Paddle Queen",
  "family": "breakout",
  "desc": "The snake is the paddle under a 3D brick wall, every apple chips bricks and the paddle deer drops anything the tail does not cover.",
  "tempo": 1.12,
  "rules": {
    "objective": "Reach 16 apples while playing the breakout layer on its true 3D map. Paddle Queen starts with lava under the wall and ghost passage through the tail. Coverage is length, length is apples, and apples are placed where leaving the paddle line hurts. That tension is the whole game.",
    "win": "Eat 16 apples to finish the run. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D breakout map geometry in the three.js scene, 16 obstacles, tick 104 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3, hybrid tempo x1.12.",
    "special": "Paddle Queen starts with lava under the wall and ghost passage through the tail. Coverage is length, length is apples, and apples are placed where leaving the paddle line hurts. That tension is the whole game.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010539-snake-breakout-paddle-queen",
    "🧱 Snake Breakout Paddle Queen",
    "The snake is the paddle under a 3D brick wall, every apple chips bricks and the paddle deer drops anything the tail does not cover.",
    104,
    16,
    8,
    2,
    1,
    3,
    0,
    16,
    0
  ]
};
