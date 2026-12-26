// New era handcrafted per-mode rules file (Jan correction 2026-12-26).
// One long separate file per Snake mode, almost a separate game.
// No new old-style pack modes are authored any more. This mode owns its
// name, description, balance, rules, hybrid family and tempo, and its
// map is true 3D geometry with the snake as the hero object.
export default {
  "id": "hc-011082-snake-taiko-lantern-procession",
  "label": "🏮 Snake Taiko Lantern Procession",
  "family": "taiko",
  "desc": "Lantern procession taiko: don and kat notes light lanterns that speed the procession.",
  "tempo": 1.32,
  "rules": {
    "objective": "Reach 15 apples while playing the taiko layer on its true 3D map. Red don and blue kat notes march down the 3D drum lane as a lantern procession, and every clean hit lights one lantern. Lit lanterns make the procession walk faster but also reveal the next notes sooner, so accuracy literally buys reading time. Missing a note blows out the nearest lantern and the lane goes dark at the worst moment.",
    "win": "Eat 15 apples within 48 seconds with the taiko layer still alive. Protect the lantern chain over combo greed, strike don in the centre and kat on the rim, and breathe on the rests.",
    "lose": "Hit a wall, your own tail, a hazard, or fail the hybrid layer condition. Tail collision stays live in every new era mode, the snake is the hero object, never a cursor pasted over another game.",
    "controls": "Steer with WASD, arrow keys, swipe, D-pad, joystick or tap zones. You are the drum striker hero, head hitting don and kat on the 3D lane while your body carries the lanterns.",
    "scoring": "Apples are worth 3 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged, and hybrid events can bank bonus points.",
    "arena": "True 3D taiko map geometry in the three.js scene, 3 obstacles, tick 60 ms, flags 0 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 4, hybrid tempo x1.32.",
    "special": "Red don and blue kat notes march down the 3D drum lane as a lantern procession, and every clean hit lights one lantern. Lit lanterns make the procession walk faster but also reveal the next notes sooner, so accuracy literally buys reading time. Missing a note blows out the nearest lantern and the lane goes dark at the worst moment. Protect the lantern chain over combo greed, strike don in the centre and kat on the rim, and breathe on the rests.",
    "study": "Mechanics studied from public game rules and, for rhythm families, the osu wiki timing model. Original code, names and assets only, no copied branding, beatmaps, skins, music or assets."
  },
  "tuple": [
    "hc-011082-snake-taiko-lantern-procession",
    "🏮 Snake Taiko Lantern Procession",
    "Lantern procession taiko: don and kat notes light lanterns that speed the procession.",
    60,
    3,
    0,
    3,
    2,
    4,
    48,
    15,
    1
  ]
};
