// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011093-snake-stretch-rooms",
  "label": "📏 Snake Stretch Rooms",
  "family": "stretch",
  "desc": "Pull the walls and the room itself gets longer.",
  "tempo": 0.94,
  "rules": {
    "objective": "Reach 11 apples while playing the stretch layer on its true 3D map. The arena walls are elastic. Hook a wall ring with your head and pull: the room stretches, apples slide downhill toward the slack side and deer lose their footing on the slope. Stretch too far and the wall snaps back, flinging everything, including you, to the opposite side. Short pulls are tools, long pulls are weather.",
    "win": "Eat 11 apples and snap a wall at least once without dying. Pull, eat on the slope, let go before the snap.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the room tailor, body measures the elastic.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D stretch map geometry in the three.js scene, 6 obstacles, tick 90 ms, flags 1 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0, hybrid tempo x0.94.",
    "special": "The arena walls are elastic. Hook a wall ring with your head and pull: the room stretches, apples slide downhill toward the slack side and deer lose their footing on the slope. Stretch too far and the wall snaps back, flinging everything, including you, to the opposite side. Short pulls are tools, long pulls are weather. Eat 11 apples and snap a wall at least once without dying. Pull, eat on the slope, let go before the snap.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011093-snake-stretch-rooms",
    "📏 Snake Stretch Rooms",
    "Pull the walls and the room itself gets longer.",
    90,
    6,
    1,
    1,
    1,
    0,
    76,
    11,
    0
  ]
};
