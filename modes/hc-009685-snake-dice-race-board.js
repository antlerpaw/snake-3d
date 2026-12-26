// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with dice race mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009685-snake-dice-race-board",
  label: "\ud83c\udfb2 Snake Dice Race Board",
  family: "dice race",
  desc: "A dice roll every ten seconds moves a rival token around a race track loop and changes your speed to match. Reach the finish apple first in the ludo-style race.",
  rules: {
    objective: "Reach 15 apples within 80 seconds while playing the dice race layer described above.",
    win: "Eat 15 apples to finish the run before the 80 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the dice race layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The dice race layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "8 obstacles, tick 110 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0.",
    special: "A dice roll every ten seconds moves a rival token around a race track loop and changes your speed to match. Reach the finish apple first in the ludo-style race.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009685-snake-dice-race-board", "\ud83c\udfb2 Snake Dice Race Board", "A dice roll every ten seconds moves a rival token around a race track loop and changes your speed to match. Reach the finish apple first in the ludo-style race.", 110, 8, 17, 2, 1, 0, 80, 15, 1],
};
