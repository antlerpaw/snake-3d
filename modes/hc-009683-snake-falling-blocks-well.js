// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with falling blocks mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009683-snake-falling-blocks-well",
  label: "\ud83e\uddf1 Snake Falling Blocks Well",
  family: "falling blocks",
  desc: "Tetromino-like blocks rain into a well and stack into new obstacles every few seconds. Eat apples to clear the bottom row before the stack seals the arena.",
  rules: {
    objective: "Reach 12 apples within 100 seconds while playing the falling blocks layer described above.",
    win: "Eat 12 apples to finish the run before the 100 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the falling blocks layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The falling blocks layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 1 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "10 obstacles, tick 140 ms, flags 34 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 8.",
    special: "Tetromino-like blocks rain into a well and stack into new obstacles every few seconds. Eat apples to clear the bottom row before the stack seals the arena.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009683-snake-falling-blocks-well", "\ud83e\uddf1 Snake Falling Blocks Well", "Tetromino-like blocks rain into a well and stack into new obstacles every few seconds. Eat apples to clear the bottom row before the stack seals the arena.", 140, 10, 34, 1, 2, 8, 100, 12, 0],
};
