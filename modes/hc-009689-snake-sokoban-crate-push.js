// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with sokoban mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009689-snake-sokoban-crate-push",
  label: "\ud83d\udce6 Snake Sokoban Crate Push",
  family: "sokoban",
  desc: "Push crates onto bone pads by steering into them, but crates cannot be pulled and corners are deadly. Solve the warehouse layout apple by apple.",
  rules: {
    objective: "Reach 8 apples within 120 seconds while playing the sokoban layer described above.",
    win: "Eat 8 apples to finish the run before the 120 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the sokoban layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The sokoban layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 1 points and add 0 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "14 obstacles, tick 160 ms, flags 32 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0.",
    special: "Push crates onto bone pads by steering into them, but crates cannot be pulled and corners are deadly. Solve the warehouse layout apple by apple.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009689-snake-sokoban-crate-push", "\ud83d\udce6 Snake Sokoban Crate Push", "Push crates onto bone pads by steering into them, but crates cannot be pulled and corners are deadly. Solve the warehouse layout apple by apple.", 160, 14, 32, 1, 0, 0, 120, 8, 0],
};
