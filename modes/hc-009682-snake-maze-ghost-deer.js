// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with maze chase mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009682-snake-maze-ghost-deer",
  label: "\ud83d\udc7b Snake Maze Ghost Deer",
  family: "maze chase",
  desc: "Four ghost deer patrol a maze of antler walls, each with its own chase habit, while golden bones briefly turn the hunters into prey. Clear every bone pellet to win.",
  rules: {
    objective: "Reach 18 apples within 0 seconds while playing the maze chase layer described above.",
    win: "Eat 18 apples to finish the run before the 0 second timer ends.",
    lose: "Hit a wall, your own tail, a hazard, or fail the maze chase layer condition in the description.",
    controls: "Steer with WASD, arrow keys, swipe or touch buttons. The maze chase layer reacts to your head position, tail position and apple pickups.",
    scoring: "Apples are worth 2 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "18 obstacles, tick 130 ms, flags 80 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 0.",
    special: "Four ghost deer patrol a maze of antler walls, each with its own chase habit, while golden bones briefly turn the hunters into prey. Clear every bone pellet to win.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009682-snake-maze-ghost-deer", "\ud83d\udc7b Snake Maze Ghost Deer", "Four ghost deer patrol a maze of antler walls, each with its own chase habit, while golden bones briefly turn the hunters into prey. Clear every bone pellet to win.", 130, 18, 80, 2, 1, 0, 0, 18, 1],
};
