// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with pong mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009681-snake-pong-paddle-rally",
  label: "\ud83c\udfd3 Snake Pong Paddle Rally",
  family: "pong",
  desc: "A paddle guards the left wall and bounces a rally ball across the arena while you steer the snake to intercept apples between returns. Miss the ball and the rally resets your combo.",
  rules: {
    objective: "Reach 14 apples within 90 seconds while playing the pong layer described above.",
    win: "Eat 14 apples to finish the run before the 90 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the pong layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The pong layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "6 obstacles, tick 120 ms, flags 17 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0.",
    special: "A paddle guards the left wall and bounces a rally ball across the arena while you steer the snake to intercept apples between returns. Miss the ball and the rally resets your combo.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009681-snake-pong-paddle-rally", "\ud83c\udfd3 Snake Pong Paddle Rally", "A paddle guards the left wall and bounces a rally ball across the arena while you steer the snake to intercept apples between returns. Miss the ball and the rally resets your combo.", 120, 6, 17, 2, 1, 0, 90, 14, 0],
};
