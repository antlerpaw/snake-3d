// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010537-snake-dice-race-derby",
  "label": "🎲 Snake Dice Race Derby",
  "family": "dice",
  "desc": "A rival deer token races the 3D loop on dice rolls while the snake cuts across the infield eating apples to move its own token.",
  "tempo": 1.25,
  "rules": {
    "objective": "Reach 17 apples while playing the dice layer on its true 3D map. Derby rolls are quicker and rain hazards slick the infield. Wrap edges are shortcuts, not safety, because the rival token keeps moving while you detour for golden apples.",
    "win": "Eat 17 apples within 100 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 3 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D dice map geometry in the three.js scene, 10 obstacles, tick 96 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.25.",
    "special": "Derby rolls are quicker and rain hazards slick the infield. Wrap edges are shortcuts, not safety, because the rival token keeps moving while you detour for golden apples.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010537-snake-dice-race-derby",
    "🎲 Snake Dice Race Derby",
    "A rival deer token races the 3D loop on dice rolls while the snake cuts across the infield eating apples to move its own token.",
    96,
    10,
    17,
    2,
    3,
    5,
    100,
    17,
    1
  ]
};
