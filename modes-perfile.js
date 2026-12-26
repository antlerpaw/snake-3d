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
import M_010473 from './modes/hc-010473-snake-pong-rally-royale.js';
import M_010474 from './modes/hc-010474-snake-maze-ghost-bell.js';
import M_010475 from './modes/hc-010475-snake-falling-blocks-atelier.js';
import M_010476 from './modes/hc-010476-snake-chess-grandmaster.js';
import M_010477 from './modes/hc-010477-snake-dice-race-derby.js';
import M_010478 from './modes/hc-010478-snake-taiko-festival.js';
import M_010479 from './modes/hc-010479-snake-breakout-paddle-queen.js';
import M_010480 from './modes/hc-010480-snake-sokoban-warehouse.js';
import M_010481 from './modes/hc-010481-snake-minesweeper-garden.js';
import M_010482 from './modes/hc-010482-snake-pinball-jackpot.js';
import M_010483 from './modes/hc-010483-snake-tower-defense-vault.js';
import M_010484 from './modes/hc-010484-snake-chess-blitz.js';
export const PERFILE_MODES=[M_009681, M_009682, M_009683, M_009684, M_009685, M_009686, M_009687, M_009688, M_009689, M_009690, M_009691, M_009692, M_010473, M_010474, M_010475, M_010476, M_010477, M_010478, M_010479, M_010480, M_010481, M_010482, M_010483, M_010484];
export const PERFILE_TUPLES=PERFILE_MODES.map(m=>m.tuple);
// Temporary separate category so players can tell the new era apart from old
// pack modes while the per-mode file migration runs (Jan, 2026-12-26).
export const NEW_ERA_LABEL='New era handcrafted';
export const NEW_ERA_IDS=PERFILE_MODES.map(m=>m.id);
export const NEW_ERA_SET=new Set(NEW_ERA_IDS);
export const isNewEraMode=id=>NEW_ERA_SET.has(id);
