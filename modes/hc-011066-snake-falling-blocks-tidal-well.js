// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011066-snake-falling-blocks-tidal-well",
  "label": "🌊 Snake Falling Blocks Tidal Well",
  "family": "falling-blocks",
  "desc": "Tidal well: falling blocks float, sink and stack with the tide cycle.",
  "tempo": 1.15,
  "rules": {
    "objective": "Reach 12 apples while playing the falling-blocks layer on its true 3D map. The well floods and drains on a slow tide. Blocks dropped at high tide float into bridges, blocks dropped at low tide lock into towers. Your snake surfs the surface line and dives through gaps before the water takes the route away.",
    "win": "Eat 12 apples within 60 seconds with the falling-blocks layer still alive. Time clears to the tide. Build bridges while the water is high and escape through the well mouth before it drains.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D falling-blocks map geometry in the three.js scene, 6 obstacles, tick 72 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 2, hybrid tempo x1.15.",
    "special": "The well floods and drains on a slow tide. Blocks dropped at high tide float into bridges, blocks dropped at low tide lock into towers. Your snake surfs the surface line and dives through gaps before the water takes the route away. Time clears to the tide. Build bridges while the water is high and escape through the well mouth before it drains.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011066-snake-falling-blocks-tidal-well",
    "🌊 Snake Falling Blocks Tidal Well",
    "Tidal well: falling blocks float, sink and stack with the tide cycle.",
    72,
    6,
    0,
    3,
    2,
    2,
    60,
    12,
    1
  ]
};
