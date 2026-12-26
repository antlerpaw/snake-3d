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
import M_010533 from './modes/hc-010533-snake-pong-rally-royale.js';
import M_010534 from './modes/hc-010534-snake-maze-ghost-bell.js';
import M_010535 from './modes/hc-010535-snake-falling-blocks-atelier.js';
import M_010536 from './modes/hc-010536-snake-chess-grandmaster.js';
import M_010537 from './modes/hc-010537-snake-dice-race-derby.js';
import M_010538 from './modes/hc-010538-snake-taiko-festival.js';
import M_010539 from './modes/hc-010539-snake-breakout-paddle-queen.js';
import M_010540 from './modes/hc-010540-snake-sokoban-warehouse.js';
import M_010541 from './modes/hc-010541-snake-minesweeper-garden.js';
import M_010542 from './modes/hc-010542-snake-pinball-jackpot.js';
import M_010543 from './modes/hc-010543-snake-tower-defense-vault.js';
import M_010544 from './modes/hc-010544-snake-chess-blitz.js';
import M_011052 from './modes/hc-011052-snake-pong-lighthouse.js';
import M_011053 from './modes/hc-011053-snake-maze-tide-gates.js';
import M_011054 from './modes/hc-011054-snake-falling-blocks-greenhouse.js';
import M_011055 from './modes/hc-011055-snake-chess-royal-escort.js';
import M_011056 from './modes/hc-011056-snake-dice-race-night-market.js';
import M_011057 from './modes/hc-011057-snake-taiko-thunder-drum.js';
import M_011058 from './modes/hc-011058-snake-breakout-ice-palace.js';
import M_011059 from './modes/hc-011059-snake-sokoban-night-depot.js';
import M_011060 from './modes/hc-011060-snake-minesweeper-orchard.js';
import M_011061 from './modes/hc-011061-snake-pinball-comet-table.js';
import M_011062 from './modes/hc-011062-snake-tower-defense-harbor.js';
import M_011063 from './modes/hc-011063-snake-chess-pawn-storm.js';
export const PERFILE_MODES=[M_009681, M_009682, M_009683, M_009684, M_009685, M_009686, M_009687, M_009688, M_009689, M_009690, M_009691, M_009692, M_010533, M_010534, M_010535, M_010536, M_010537, M_010538, M_010539, M_010540, M_010541, M_010542, M_010543, M_010544, M_011052, M_011053, M_011054, M_011055, M_011056, M_011057, M_011058, M_011059, M_011060, M_011061, M_011062, M_011063];
export const PERFILE_TUPLES=PERFILE_MODES.map(m=>m.tuple);
// Temporary separate category so players can tell the new era apart from old
// pack modes while the per-mode file migration runs (Jan, 2026-12-26).
export const NEW_ERA_LABEL='New era handcrafted';
export const NEW_ERA_IDS=PERFILE_MODES.map(m=>m.id);
export const NEW_ERA_SET=new Set(NEW_ERA_IDS);
export const isNewEraMode=id=>NEW_ERA_SET.has(id);
