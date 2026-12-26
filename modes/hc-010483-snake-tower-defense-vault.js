// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010483-snake-tower-defense-vault",
  "label": "🏰 Snake Tower Defense Vault",
  "family": "tower",
  "desc": "Deer waves march a raised 3D lane to the bone vault, antler towers fire faster near the snake and apples fund the defence.",
  "tempo": 1.1,
  "rules": {
    "objective": "Reach 16 apples while playing the tower layer on its true 3D map. Vault waves are denser and the deer helper patrols the lane. Towers near your head fire faster, so your body is both a wall and a targeting system. Leave the lane to eat and the vault pays for it.",
    "win": "Eat 16 apples within 150 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D tower map geometry in the three.js scene, 10 obstacles, tick 120 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x1.1.",
    "special": "Vault waves are denser and the deer helper patrols the lane. Towers near your head fire faster, so your body is both a wall and a targeting system. Leave the lane to eat and the vault pays for it.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010483-snake-tower-defense-vault",
    "🏰 Snake Tower Defense Vault",
    "Deer waves march a raised 3D lane to the bone vault, antler towers fire faster near the snake and apples fund the defence.",
    120,
    10,
    64,
    2,
    2,
    0,
    150,
    16,
    0
  ]
};
