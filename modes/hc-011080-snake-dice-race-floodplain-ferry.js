// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011080-snake-dice-race-floodplain-ferry",
  "label": "⛴️ Snake Dice Race Floodplain Ferry",
  "family": "dice",
  "desc": "Floodplain ferry dice race: roll to move the ferry before the river rises over the track.",
  "tempo": 1.14,
  "rules": {
    "objective": "Reach 13 apples while playing the dice layer on its true 3D map. Dice rolls move your ferry token along a 3D floodplain track while the river rises one step after every rival roll. Low squares flood first and become shortcuts for swimmers but traps for the ferry, so a small roll can beat a big one. Apples are cargo, and carrying three makes the ferry slow but immune to flood pushback.",
    "win": "Eat 13 apples within 58 seconds with the dice layer still alive. Load cargo early, aim for high bank squares when the river is rising, and let rivals waste big rolls into flooded bends.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the ferry hero on the 3D track, head rolling the dice and body towing the cargo raft.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D dice map geometry in the three.js scene, 6 obstacles, tick 70 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5, hybrid tempo x1.14.",
    "special": "Dice rolls move your ferry token along a 3D floodplain track while the river rises one step after every rival roll. Low squares flood first and become shortcuts for swimmers but traps for the ferry, so a small roll can beat a big one. Apples are cargo, and carrying three makes the ferry slow but immune to flood pushback. Load cargo early, aim for high bank squares when the river is rising, and let rivals waste big rolls into flooded bends.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011080-snake-dice-race-floodplain-ferry",
    "⛴️ Snake Dice Race Floodplain Ferry",
    "Floodplain ferry dice race: roll to move the ferry before the river rises over the track.",
    70,
    6,
    16,
    2,
    2,
    5,
    58,
    13,
    2
  ]
};
