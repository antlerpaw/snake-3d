// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with pinball mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009691-snake-pinball-bumper-arena",
  label: "\ud83c\udfb0 Snake Pinball Bumper Arena",
  family: "pinball",
  desc: "Bumpers bounce your head across a pinball table, flippers guard the drain, and ramps award jackpot apples. Keep the ball alive and light every lane.",
  rules: {
    objective: "Reach 15 apples within 90 seconds while playing the pinball layer described above.",
    win: "Eat 15 apples to finish the run before the 90 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the pinball layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The pinball layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "10 obstacles, tick 95 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 6.",
    special: "Bumpers bounce your head across a pinball table, flippers guard the drain, and ramps award jackpot apples. Keep the ball alive and light every lane.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009691-snake-pinball-bumper-arena", "\ud83c\udfb0 Snake Pinball Bumper Arena", "Bumpers bounce your head across a pinball table, flippers guard the drain, and ramps award jackpot apples. Keep the ball alive and light every lane.", 95, 10, 17, 3, 1, 6, 90, 15, 0],
};
