// Pilot loader for per-mode rules files (DAO 2026-12-26).
// Each mode lives in its own long file under modes/, almost a separate game.
import M_009681 from './modes/hc-009681-snake-pong-paddle-rally.js';
import M_009682 from './modes/hc-009682-snake-maze-ghost-deer.js';
import M_009683 from './modes/hc-009683-snake-falling-blocks-well.js';
import M_009684 from './modes/hc-009684-snake-chess-knight-tour.js';
import M_009685 from './modes/hc-009685-snake-dice-race-board.js';
import M_009686 from './modes/hc-009686-snake-rhythm-circles.js';
import M_009687 from './modes/hc-009687-snake-taiko-drum-lane.js';
import M_009688 from './modes/hc-009688-snake-breakout-brick-wall.js';
import M_009689 from './modes/hc-009689-snake-sokoban-crate-push.js';
import M_009690 from './modes/hc-009690-snake-minesweeper-field.js';
import M_009691 from './modes/hc-009691-snake-pinball-bumper-arena.js';
import M_009692 from './modes/hc-009692-snake-tower-defense-lane.js';
export const PERFILE_MODES=[M_009681, M_009682, M_009683, M_009684, M_009685, M_009686, M_009687, M_009688, M_009689, M_009690, M_009691, M_009692];
export const PERFILE_TUPLES=PERFILE_MODES.map(m=>m.tuple);
// Temporary separate category so players can tell the new era apart from old
// pack modes while the per-mode file migration runs (Jan, 2026-12-26).
export const NEW_ERA_LABEL='New era handcrafted';
export const NEW_ERA_IDS=PERFILE_MODES.map(m=>m.id);
export const NEW_ERA_SET=new Set(NEW_ERA_IDS);
export const isNewEraMode=id=>NEW_ERA_SET.has(id);
