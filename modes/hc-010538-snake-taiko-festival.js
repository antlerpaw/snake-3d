// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010538-snake-taiko-festival",
  "label": "🥁 Snake Taiko Festival",
  "family": "taiko",
  "desc": "Don and kat notes scroll down a 3D drum lane, the snake head strikes the drum face and apples land on the festival beat.",
  "tempo": 1.15,
  "rules": {
    "objective": "Reach 20 apples while playing the taiko layer on its true 3D map. Festival tempo is brighter than the pilot lane and golden apples reward clean phrases. Hit red notes head on, blue notes from the side, and keep the tail out of the lane so a good phrase is not ended by your own body.",
    "win": "Eat 20 apples within 105 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D taiko map geometry in the three.js scene, 8 obstacles, tick 112 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.15.",
    "special": "Festival tempo is brighter than the pilot lane and golden apples reward clean phrases. Hit red notes head on, blue notes from the side, and keep the tail out of the lane so a good phrase is not ended by your own body.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010538-snake-taiko-festival",
    "🥁 Snake Taiko Festival",
    "Don and kat notes scroll down a 3D drum lane, the snake head strikes the drum face and apples land on the festival beat.",
    112,
    8,
    16,
    2,
    2,
    0,
    105,
    20,
    0
  ]
};
