// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011065-snake-maze-mirror-orchard",
  "label": "🌳 Snake Maze Mirror Orchard",
  "family": "maze",
  "desc": "Mirror orchard maze: every gate has a reflected twin and only one of them is real.",
  "tempo": 1.05,
  "rules": {
    "objective": "Reach 10 apples while playing the maze layer on its true 3D map. Orchard rows grow in mirrored pairs and the true gate swaps sides each time you eat. The false gate is solid hedge with a polite painted door. Reading the apple shadows tells you which reflection is real before your head commits.",
    "win": "Eat 10 apples within 65 seconds with the maze layer still alive. Watch the shadow, not the door. Eat, re-read the orchard, then move, because yesterday's gate is today's hedge.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D maze map geometry in the three.js scene, 7 obstacles, tick 78 ms, flags 4 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.05.",
    "special": "Orchard rows grow in mirrored pairs and the true gate swaps sides each time you eat. The false gate is solid hedge with a polite painted door. Reading the apple shadows tells you which reflection is real before your head commits. Watch the shadow, not the door. Eat, re-read the orchard, then move, because yesterday's gate is today's hedge.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011065-snake-maze-mirror-orchard",
    "🌳 Snake Maze Mirror Orchard",
    "Mirror orchard maze: every gate has a reflected twin and only one of them is real.",
    78,
    7,
    4,
    2,
    1,
    5,
    65,
    10,
    1
  ]
};
