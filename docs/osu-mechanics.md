# Rhythm Circles vs osu! mechanics

Snake Rhythm Circles is an original hybrid: the beatmap is a true 3D stage
in the three.js scene (raised slab, 3D rings and discs, slider tubes,
spinner vortex, perspective camera, shadows), the 3D snake head is the
cursor walking that stage, tap or click (or Z/X) judges timing when the head is
on a circle, the body follows sliders, and coiling the head around the centre
spins the spinner. Tail growth, apples and tail collision stay live.

Mechanics numbers were verified against the osu! wiki and the ppy/osu FOSS
project layout (osu.Game.Rulesets.Osu, osu.Game.Rulesets.Taiko, MIT licence).
No osu! code, assets, beatmaps, skins, music or branding are copied or
redistributed. Imported beatmaps and skins are files the player downloaded
themselves from osu.ppy.sh and imported locally; the game never uploads,
scrapes or bypasses osu! login.

Sources:
- Judgement, osu!: https://osu.ppy.sh/wiki/en/Gameplay/Judgement/osu%21
- Judgement, osu!taiko: https://osu.ppy.sh/wiki/en/Gameplay/Judgement/osu%21taiko
- Approach rate: https://osu.ppy.sh/wiki/en/Beatmap/Approach_rate
- ScoreV1, osu!: https://osu.ppy.sh/wiki/en/Gameplay/Score/ScoreV1/osu%21
- .osu file format: https://osu.ppy.sh/wiki/en/Client/File_formats/osu_%28file_format%29
- ppy/osu source (MIT): https://github.com/ppy/osu

## Implemented 1:1 numbers

| Mechanic | osu! formula | Snake Rhythm Circles |
|---|---|---|
| Hit windows | 300: 80-6*OD ms, 100: 140-8*OD, 50: 200-10*OD | same, `hitWindows` |
| Taiko windows | GREAT 50-3*OD, OK 120-8*OD (OD<=5) else 110-6*OD, MISS 135-8*OD else 120-5*OD | same, `taikoWindows`, don left / kat right |
| Approach rate | preempt 1200+120*(5-AR) below AR5, 1200-150*(AR-5) above, full opacity at 2/3 preempt | same, approach circle shrinks 3x to 1x |
| Circle size | radius 54.4-4.48*CS osu!pixels | same |
| Slider velocity | scoring distance 100*SliderMultiplier*SV, velocity = scoring distance / beatLength | same, inherited timing points set SV = 100/-beatLength |
| Slider ticks | tick every beatLength/SliderTickRate, 10 points, repeat and tail 30 | same, 36ms legacy tail guard |
| Slider judgement | 300 at 100% parts, 100 at 50%, 50 with at least one part, else miss | same |
| Spinner | spins/sec 1.5+0.2*OD (OD<5) else 1.25+0.25*OD, required = seconds*sps+0.5, 300/100/50 at 100% / required-1 / 25% | same, spin points 100, 1100 after completion |
| Accuracy | weighted 300/100/50 over maximum | same |
| ScoreV1 | hit value * (1 + combo*difficultyMultiplier/25), difficulty multiplier from HP+CS+OD+density | same |
| Combo numbering | new combo bit, combo skip, numbered circles per combo | same in parser and built-in map |
| .osu parsing | General, Metadata, Difficulty, TimingPoints, HitObjects circle/slider/spinner | same subset |
| .osz / .osk | zip archives with .osu difficulties, audio, skin.ini | local unzip, audio plays, skin combo colors apply |

## Honest gaps

| Gap | State |
|---|---|
| Slider curve geometry | polyline through control points, not full bezier/catmull/perfect-circle arc length solving |
| Stacking, hit object fade curves, follow points | not implemented |
| HP drain model | simplified gain/loss, not the full osu! drain curve |
| Mods (DT, HR, EZ, HD, FL) | not implemented |
| ScoreV2, pp, star rating | not implemented |
| Taiko drum rolls, swells, large notes, kiai | notes and windows only |
| Skin elements | combo colors and name only, no skin image rendering |
| Beatmap audio offset and hitsounds | audio plays from import, no hitsound samples |
| Online scores, leaderboards for imported maps | none, local only by design |

## 3D stage

`rhythm-3d.js` builds the map as geometry: osu! 512x384 coordinates map
onto the square snake arena (`osuToWorld`), hit circles are torus rings
plus raised discs with light pillars and number sprites, approach rings
shrink 3x to 1x while descending, sliders are tubes along a Catmull-Rom
curve through the control points with a follow ball, and the spinner is
a rotating vortex with stacked rings. Only the visible window of objects
is built, so imported maps with thousands of objects stay cheap. The
canvas overlay draws HUD only for this mode.
