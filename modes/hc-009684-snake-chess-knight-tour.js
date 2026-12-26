// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with chess mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009684-snake-chess-knight-tour",
  label: "\u265e Snake Chess Knight Tour",
  family: "chess",
  desc: "Chess pieces slide across the board on their own movement rules, knights jumping in L shapes over your tail. Capture the king apple while avoiding check from rooks and bishops.",
  rules: {
    objective: "Reach 10 apples within 0 seconds while playing the chess layer described above.",
    win: "Eat 10 apples to finish the run before the 0 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the chess layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The chess layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "12 obstacles, tick 150 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 9.",
    special: "Chess pieces slide across the board on their own movement rules, knights jumping in L shapes over your tail. Capture the king apple while avoiding check from rooks and bishops.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009684-snake-chess-knight-tour", "\u265e Snake Chess Knight Tour", "Chess pieces slide across the board on their own movement rules, knights jumping in L shapes over your tail. Capture the king apple while avoiding check from rooks and bishops.", 150, 12, 64, 3, 1, 9, 0, 10, 1],
};
