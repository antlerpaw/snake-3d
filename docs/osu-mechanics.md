# Rhythm Circles vs osu! mechanics

Snake Rhythm Circles is an original hybrid: an osu! beatmap ported onto a
true 3D stage in the three.js scene, played by a 3D snake. The 512x384
playfield maps onto a rectangular stage (same world size per osu!pixel on
both axes, so circles stay circles), hit circles are 3D rings and discs
with light pillars and combo numbers, approach rings shrink 3x to 1x while
descending, sliders are tubes along the real curve path with tick orbs,
repeat arrows and a follow ball, follow points connect objects, and the
spinner is a rotating vortex. The snake head is the cursor: drag or move
the mouse and the head walks the beatmap, the body is the trail it
travelled, tap, click or Z/X judges timing when the head is on a circle,
holding follows sliders with the body, coiling around the centre spins the
spinner. Apples grow the snake and biting your own tail ends the run.

Mechanics numbers were verified against the osu! wiki and the ppy/osu FOSS
project (MIT licence, studied 2026-12-26). This is the stable ScoreV1
ruleset, not lazer: slider heads need a click in the window, spinner bonus
is 100/1100 flat, mod multipliers are the stable set. No osu! code, assets,
beatmaps, skins, music or branding are copied or redistributed. Imported
beatmaps and skins are files the player downloaded themselves from
osu.ppy.sh and imported locally; the game never uploads, scrapes or
bypasses osu! login.

Sources:
- Judgement, osu!: https://osu.ppy.sh/wiki/en/Gameplay/Judgement/osu%21
- Approach rate: https://osu.ppy.sh/wiki/en/Beatmap/Approach_rate
- Circle size: https://osu.ppy.sh/wiki/en/Beatmap/Circle_size
- Overall difficulty: https://osu.ppy.sh/wiki/en/Beatmap/Overall_difficulty
- HP drain rate: https://osu.ppy.sh/wiki/en/Beatmap/HP_drain_rate
- ScoreV1, osu!: https://osu.ppy.sh/wiki/en/Gameplay/Score/ScoreV1/osu%21
- Game modifiers: https://osu.ppy.sh/wiki/en/Gameplay/Game_modifier/Summary
- .osu file format: https://osu.ppy.sh/wiki/en/Client/File_formats/osu_%28file_format%29
- ppy/osu source (MIT): https://github.com/ppy/osu

## Implemented numbers

| Mechanic | osu! formula | Snake Rhythm Circles |
|---|---|---|
| Hit windows | 300: 80-6*OD ms, 100: 140-8*OD, 50: 200-10*OD | same, `hitWindows`, notelock on earliest object |
| Taiko windows | GREAT 50-3*OD, OK/MISS piecewise | same, `taikoWindows`, don left / kat right |
| Approach rate | preempt 1200+120*(5-AR) below AR5, 1200-150*(AR-5) above, full opacity at 2/3 preempt | same, approach ring shrinks 3x to 1x |
| Circle size | radius 54.4-4.48*CS osu!pixels, follow circle 2.4x radius | same |
| Slider curves | B bezier with red anchors, C catmull, P perfect arc, L linear, arc-length trimmed to declared length | same, `sliderCurvePoints` |
| Slider velocity | scoring distance 100*SliderMultiplier*SV, velocity = scoring distance / beatLength | same, inherited timing points set SV = 100/-beatLength |
| Slider ticks | tick every beatLength/SliderTickRate, 10 points, repeat and tail 30, 36ms tail guard | same |
| Slider judgement | parts = head + ticks + repeats + tail, 300 at 100%, 100 at 50%, 50 with a part | same, missed tick/repeat breaks combo and costs HP |
| Spinner | spins/sec 1.5+0.2*OD (OD<5) else 1.25+0.25*OD, required = seconds*sps+0.5, 300/100/50 at 100% / required-1 / 25% | same, spin points 100, 1100 after completion |
| Stacking | within 3px and preempt*StackLeniency, offset stackHeight * -6.4 * scale, scale from CS | same, `applyStacking` |
| Combo colours | new combo bit, combo skip 0..7, map Colours or skin combo colours by combo | same |
| Breaks, countdown, lead-in | break periods, countdown 4/8/2 beats, AudioLeadIn silence | same, no HP drain in breaks or countdown |
| HP | gain 300 +3%, 100 +1.1%, 50 +0.2%, tick +1.5%, repeat/tail +2%, miss loss piecewise by HP, passive drain, fail at 0 | same gains/losses, drain approximated, see gaps |
| Accuracy and grade | weighted 300/100/50, SS/S/A/B/C/D | same |
| ScoreV1 | hit * (1 + max(0,combo-1)*difficultyMultiplier*modMultiplier/25), ticks/repeats/spins flat | same |
| Mods | EZ, NF, HT, HR (with vertical flip), DT, HD, stable score multipliers | same, chips in the beatmap box, EZ gives 2 lives |
| Audio sync | song clock from audio position, DT/HT playback rate | same, pause shifts the clock |
| .osu parsing | General, Metadata, Difficulty, Colours, Events breaks, TimingPoints with kiai, HitObjects | same subset |
| .osz / .osk | zip with .osu difficulties, audio, skin.ini combo colours, slider border/track | local unzip, audio plays, colours apply |

## Standalone web port route

The standalone route `osu/` is the 1:1 structure port: song select, import,
mods, gameplay, taiko, pause, results, settings, local scores and editor
basics. It shares parser, formulas, settings and local scores with the
Snake 3D rhythm mode. Cursor can be pure, like a mouse, or snake, where the
body trail, apples, growth and tail collision stay live in Snake 3D.

## Honest gaps

| Gap | State |
|---|---|
| HP passive drain | approximated rate by HP value, not the exact bisection solve osu! runs at map load |
| Combo-end HP bonus | not implemented |
| Hitsounds | no samples, own WebAudio beat for the built-in map only |
| Skin elements | combo colours and slider border/track only, no skin image rendering |
| Storyboard, background, video | not rendered, stage is our own |
| Taiko drum rolls, swells, large notes | notes and windows only |
| ScoreV2, pp, star rating | not implemented |
| Online scores for imported maps | none, local only by design |
| Cursor | snake cursor speed is capped, pure cursor option removes that cap |
| Editor | placement, BPM timing and .osu export only, no full timing, AI mod or storyboard editor |
| Taiko | don/kat notes and windows, no drum rolls, swells or large notes |

## Snake integration

The head moves continuously (mouse, touch drag, WASD/arrows velocity,
D-pad and swipe set a target direction), the body follows the travelled
trail at fixed spacing, and length grows with apples eaten on the stage.
Held input (pointer down, Z/X, touch drag) clicks a circle when the head
arrives on it, follows slider balls inside the 2.4x follow ring, and coils
the spinner by head angle around the centre. Tail collision is checked
against the travelled trail with grace during sliders and spinners, where
coiling over your own body is the point.

## User interface layout

The song select, gameplay HUD, pause and results screens copy the layout
structure of the ppy/osu FOSS client (MIT licence, studied 2026-12-26):
search and back controls on top, beatmap information panel on the left,
difficulty carousel on the right, mods along the bottom with a round play
button, health top left, score and accuracy top right, combo bottom left,
and a results panel with grade, judgement counts, accuracy and max combo.
All artwork, names and code are original to Snake 3D. No osu! assets,
skins, beatmaps, music or branding are copied or redistributed.
