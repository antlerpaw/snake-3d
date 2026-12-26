// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011087-snake-tower-defense-orchard-siege",
  "label": "🛡️ Snake Tower Defense Orchard Siege",
  "family": "tower-defense",
  "desc": "Orchard siege defense: deer waves steal apples, hedge towers grow where your body rests.",
  "tempo": 1.02,
  "rules": {
    "objective": "Reach 12 apples while playing the tower-defense layer on its true 3D map. Waves of deer besiege the 3D orchard and steal apples straight off the trees, carrying them back down the lane. Hedge towers grow wherever your body rests for a full wave, so your own length is the building budget and moving house demolishes the old hedge. A stolen apple carried past your tail is gone, but intercepting the thief drops two.",
    "win": "Eat 12 apples within 72 seconds with the tower-defense layer still alive. Rest early to root hedges on both lane bends, intercept thieves instead of chasing fresh waves, and replant after every theft.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the orchard guardian hero, head intercepting thieves and body rooting hedge towers along the 3D lane.",
    "scoring": "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D tower-defense map geometry in the three.js scene, 8 obstacles, tick 82 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 7, hybrid tempo x1.02.",
    "special": "Waves of deer besiege the 3D orchard and steal apples straight off the trees, carrying them back down the lane. Hedge towers grow wherever your body rests for a full wave, so your own length is the building budget and moving house demolishes the old hedge. A stolen apple carried past your tail is gone, but intercepting the thief drops two. Rest early to root hedges on both lane bends, intercept thieves instead of chasing fresh waves, and replant after every theft.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011087-snake-tower-defense-orchard-siege",
    "🛡️ Snake Tower Defense Orchard Siege",
    "Orchard siege defense: deer waves steal apples, hedge towers grow where your body rests.",
    82,
    8,
    64,
    2,
    2,
    7,
    72,
    12,
    2
  ]
};
