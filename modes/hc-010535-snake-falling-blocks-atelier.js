// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-010535-snake-falling-blocks-atelier",
  "label": "🧱 Snake Falling Blocks Atelier",
  "family": "falling",
  "desc": "Tetrominoes fall into a 3D well and the snake head aims the drop column while apples clear the rows it is about to seal.",
  "tempo": 1.22,
  "rules": {
    "objective": "Reach 18 apples while playing the falling layer on its true 3D map. The atelier well drops faster and a shield absorbs one bad landing. Aim with the head, keep the body out of the well mouth, and clear rows before the stack turns the arena into a staircase you cannot climb.",
    "win": "Eat 18 apples within 110 seconds. The hybrid layer must still be alive at the finish, so do not trade the map for one greedy apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. The head selects, pushes, strikes and aims on the 3D map, the body is paddle, trail and drag rope.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D falling map geometry in the three.js scene, 12 obstacles, tick 108 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 2, hybrid tempo x1.22.",
    "special": "The atelier well drops faster and a shield absorbs one bad landing. Aim with the head, keep the body out of the well mouth, and clear rows before the stack turns the arena into a staircase you cannot climb.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-010535-snake-falling-blocks-atelier",
    "🧱 Snake Falling Blocks Atelier",
    "Tetrominoes fall into a 3D well and the snake head aims the drop column while apples clear the rows it is about to seal.",
    108,
    12,
    32,
    2,
    2,
    2,
    110,
    18,
    0
  ]
};
