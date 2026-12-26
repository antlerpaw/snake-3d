// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011077-snake-maze-keykeeper-vault",
  "label": "🗝️ Snake Maze Keykeeper Vault",
  "family": "maze",
  "desc": "Keykeeper maze: carry keys through the vault while ghost deer relock doors behind you.",
  "tempo": 0.98,
  "rules": {
    "objective": "Reach 10 apples while playing the maze layer on its true 3D map. Brass keys spawn in side chambers of the 3D vault maze and each key opens exactly one apple door. Ghost deer patrol the corridors and relock any door you leave open behind your tail, so route order matters more than raw speed. Carrying a key makes your body one segment heavier in every tight turn.",
    "win": "Eat 10 apples within 75 seconds with the maze layer still alive. Fetch keys in clockwise order, close loops behind you before the deer relock them, and save the centre vault for last.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the keykeeper hero in the 3D maze, head carrying the key and body blocking corridors.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D maze map geometry in the three.js scene, 8 obstacles, tick 84 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 1, hybrid tempo x0.98.",
    "special": "Brass keys spawn in side chambers of the 3D vault maze and each key opens exactly one apple door. Ghost deer patrol the corridors and relock any door you leave open behind your tail, so route order matters more than raw speed. Carrying a key makes your body one segment heavier in every tight turn. Fetch keys in clockwise order, close loops behind you before the deer relock them, and save the centre vault for last.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011077-snake-maze-keykeeper-vault",
    "🗝️ Snake Maze Keykeeper Vault",
    "Keykeeper maze: carry keys through the vault while ghost deer relock doors behind you.",
    84,
    8,
    2,
    3,
    2,
    1,
    75,
    10,
    1
  ]
};
