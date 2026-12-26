// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011098-snake-forced-perspective",
  "label": "👁️ Snake Forced Perspective",
  "family": "perspective",
  "desc": "Apples grow and shrink with your viewpoint.",
  "tempo": 0.92,
  "rules": {
    "objective": "Reach 10 apples while playing the perspective layer on its true 3D map. Apples here obey perspective, not physics: an apple lined up with the far tower looks huge and is worth triple, the same apple from the side is a crumb. Steer to align your head, the apple and a landmark so the forced perspective makes it giant, then eat before the alignment drifts. Deer block sight lines on purpose, standing exactly where your view needs to be.",
    "win": "Eat 10 apples, at least four of them giant by alignment. Line up head, apple and landmark, then commit.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the camera with a body, tail is the tripod.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D perspective map geometry in the three.js scene, 5 obstacles, tick 88 ms, flags 2 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.92.",
    "special": "Apples here obey perspective, not physics: an apple lined up with the far tower looks huge and is worth triple, the same apple from the side is a crumb. Steer to align your head, the apple and a landmark so the forced perspective makes it giant, then eat before the alignment drifts. Deer block sight lines on purpose, standing exactly where your view needs to be. Eat 10 apples, at least four of them giant by alignment. Line up head, apple and landmark, then commit.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011098-snake-forced-perspective",
    "👁️ Snake Forced Perspective",
    "Apples grow and shrink with your viewpoint.",
    88,
    5,
    2,
    1,
    1,
    0,
    72,
    10,
    0
  ]
};
