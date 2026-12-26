// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011062-snake-tower-defense-harbor",
  "label": "⚓ Snake Tower Defense Harbor",
  "family": "tower",
  "desc": "Tower defense in a 3D harbor: deer boats sail the lane, your coils are the breakwater.",
  "tempo": 1.06,
  "rules": {
    "objective": "Reach 10 apples while playing the tower layer on its true 3D map. Deer boats sail the harbor lane toward the bone vault. Towers fire only while the snake holds the matching breakwater zone, apples buy tower upgrades between waves, and a boat that docks steals score instead of ending the run. Boss boats need two zones held at once, which means a long body stretched thin.",
    "win": "Eat 10 apples within 60 seconds with the tower layer still alive. Hold the zone your towers need, not the zone the boats are in, and upgrade range before damage.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D tower map geometry in the three.js scene, 4 obstacles, tick 76 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6, hybrid tempo x1.06.",
    "special": "Deer boats sail the harbor lane toward the bone vault. Towers fire only while the snake holds the matching breakwater zone, apples buy tower upgrades between waves, and a boat that docks steals score instead of ending the run. Boss boats need two zones held at once, which means a long body stretched thin. Hold the zone your towers need, not the zone the boats are in, and upgrade range before damage.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011062-snake-tower-defense-harbor",
    "⚓ Snake Tower Defense Harbor",
    "Tower defense in a 3D harbor: deer boats sail the lane, your coils are the breakwater.",
    76,
    4,
    32,
    2,
    2,
    6,
    60,
    10,
    1
  ]
};
