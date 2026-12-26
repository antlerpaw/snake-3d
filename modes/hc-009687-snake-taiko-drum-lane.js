// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with taiko drums mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009687-snake-taiko-drum-lane",
  label: "\ud83e\udd41 Snake Taiko Drum Lane",
  family: "taiko drums",
  desc: "Don and kat drum notes scroll down a lane toward the drum face while you steer between two drum pads. Hit red notes with the head and blue notes with the tail side.",
  rules: {
    objective: "Reach 16 apples within 75 seconds while playing the taiko drums layer described above.",
    win: "Eat 16 apples to finish the run before the 75 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the taiko drums layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The taiko drums layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "4 obstacles, tick 100 ms, flags 16 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0.",
    special: "Don and kat drum notes scroll down a lane toward the drum face while you steer between two drum pads. Hit red notes with the head and blue notes with the tail side.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009687-snake-taiko-drum-lane", "\ud83e\udd41 Snake Taiko Drum Lane", "Don and kat drum notes scroll down a lane toward the drum face while you steer between two drum pads. Hit red notes with the head and blue notes with the tail side.", 100, 4, 16, 3, 1, 0, 75, 16, 0],
};
