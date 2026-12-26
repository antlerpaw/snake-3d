// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with breakout mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009688-snake-breakout-brick-wall",
  label: "\ud83e\uddf1 Snake Breakout Brick Wall",
  family: "breakout",
  desc: "A brick wall caps the arena and your snake acts as the ball, chipping bricks with every apple eaten. Clear the wall before the paddle deer drops you.",
  rules: {
    objective: "Reach 14 apples within 0 seconds while playing the breakout layer described above.",
    win: "Eat 14 apples to finish the run before the 0 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the breakout layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The breakout layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "16 obstacles, tick 125 ms, flags 8 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 3.",
    special: "A brick wall caps the arena and your snake acts as the ball, chipping bricks with every apple eaten. Clear the wall before the paddle deer drops you.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009688-snake-breakout-brick-wall", "\ud83e\uddf1 Snake Breakout Brick Wall", "A brick wall caps the arena and your snake acts as the ball, chipping bricks with every apple eaten. Clear the wall before the paddle deer drops you.", 125, 16, 8, 2, 1, 3, 0, 14, 0],
};
