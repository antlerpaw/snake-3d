// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with tower defense mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009692-snake-tower-defense-lane",
  label: "\ud83c\udff0 Snake Tower Defense Lane",
  family: "tower defense",
  desc: "Waves of deer march down a lane toward your bone vault while you place antler towers with eaten apples. Hold the vault through every wave to win.",
  rules: {
    objective: "Reach 14 apples within 110 seconds while playing the tower defense layer described above.",
    win: "Eat 14 apples to finish the run before the 110 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the tower defense layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The tower defense layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 2 points and add 2 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "10 obstacles, tick 135 ms, flags 96 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 5.",
    special: "Waves of deer march down a lane toward your bone vault while you place antler towers with eaten apples. Hold the vault through every wave to win.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009692-snake-tower-defense-lane", "\ud83c\udff0 Snake Tower Defense Lane", "Waves of deer march down a lane toward your bone vault while you place antler towers with eaten apples. Hold the vault through every wave to win.", 135, 10, 96, 2, 2, 5, 110, 14, 1],
};
