// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with minesweeper mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009690-snake-minesweeper-field",
  label: "\ud83d\udca3 Snake Minesweeper Field",
  family: "minesweeper",
  desc: "Number tiles hint at hidden mines around the arena and golden apples mark safe ground. Flag mines by circling them and never step on an unmarked number three.",
  rules: {
    objective: "Reach 12 apples within 0 seconds while playing the minesweeper layer described above.",
    win: "Eat 12 apples to finish the run before the 0 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the minesweeper layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The minesweeper layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "12 obstacles, tick 145 ms, flags 258 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8.",
    special: "Number tiles hint at hidden mines around the arena and golden apples mark safe ground. Flag mines by circling them and never step on an unmarked number three.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009690-snake-minesweeper-field", "\ud83d\udca3 Snake Minesweeper Field", "Number tiles hint at hidden mines around the arena and golden apples mark safe ground. Flag mines by circling them and never step on an unmarked number three.", 145, 12, 258, 2, 1, 8, 0, 12, 0],
};
