// New era handcrafted per-mode rules file, modern mechanics batch (DAO 2026-12-26).
// Jan rule: no thirty variants of one family, only new modern mechanics,
// consulted on #gadka before the batch. One long separate file per mode,
// almost a separate game, true 3D map, snake is the hero object.
export default {
  "id": "hc-011095-snake-deckbuilder-draft",
  "label": "🎴 Snake Deckbuilder Draft",
  "family": "deck",
  "desc": "Draft one of three rule cards after every wave.",
  "tempo": 1.02,
  "rules": {
    "objective": "Reach 14 apples while playing the deck layer on its true 3D map. After every third apple the arena offers a draft of three rule cards: wrap walls, ghost tail, golden rain, deer nap, double growth, slow clock. Pick by steering your head onto the card, and the rule joins your deck for the rest of the run, stacking with earlier picks. Bad drafts are forever, so a run is a build you argue with, and the final apples test whether your deck was a plan or a pile.",
    "win": "Eat 14 apples with at least four drafted rules active. Draft for the endgame, not the next apple.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the deck pilot, body is the discard pile made visible.",
    "scoring": "Apples are worth 1 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D deck map geometry in the three.js scene, 6 obstacles, tick 84 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 2, hybrid tempo x1.02.",
    "special": "After every third apple the arena offers a draft of three rule cards: wrap walls, ghost tail, golden rain, deer nap, double growth, slow clock. Pick by steering your head onto the card, and the rule joins your deck for the rest of the run, stacking with earlier picks. Bad drafts are forever, so a run is a build you argue with, and the final apples test whether your deck was a plan or a pile. Eat 14 apples with at least four drafted rules active. Draft for the endgame, not the next apple.",
    "study": "Modern mechanic from DAO consultation 2026-12-26, Jan rule: no thirty variants of one family, only new mechanics, inspiration researched online. Original code, names and assets only."
  },
  "tuple": [
    "hc-011095-snake-deckbuilder-draft",
    "🎴 Snake Deckbuilder Draft",
    "Draft one of three rule cards after every wave.",
    84,
    6,
    16,
    1,
    1,
    2,
    78,
    14,
    0
  ]
};
