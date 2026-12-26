// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011097-snake-portal-boss-phases",
  "label": "🌀 Snake Portal Boss Phases",
  "family": "portalboss",
  "desc": "A boss deer phases through portals on the rhythm.",
  "tempo": 1.2,
  "rules": {
    "objective": "Reach 12 apples while playing the portalboss layer on its true 3D map. Pedał pick from DAO consultation: rhythm, portals and a boss with phases. The crowned boss deer teleports between portal rings exactly on the beat, charging out of whichever ring flashes. Phase one is charges, phase two splits into two half bosses sharing one crown, phase three reverses the beat so safe rings become launch pads. Eat between beats, bait charges through portals, and never trust a quiet ring.",
    "win": "Eat 12 apples and break all three boss phases. Move on the off beat, bait on the flash.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the rhythm duellist, body writes the safe path.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D portalboss map geometry in the three.js scene, 7 obstacles, tick 76 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 4, hybrid tempo x1.2.",
    "special": "Pedał pick from DAO consultation: rhythm, portals and a boss with phases. The crowned boss deer teleports between portal rings exactly on the beat, charging out of whichever ring flashes. Phase one is charges, phase two splits into two half bosses sharing one crown, phase three reverses the beat so safe rings become launch pads. Eat between beats, bait charges through portals, and never trust a quiet ring. Eat 12 apples and break all three boss phases. Move on the off beat, bait on the flash.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011097-snake-portal-boss-phases",
    "🌀 Snake Portal Boss Phases",
    "A boss deer phases through portals on the rhythm.",
    76,
    7,
    1,
    2,
    2,
    4,
    80,
    12,
    1
  ]
};
