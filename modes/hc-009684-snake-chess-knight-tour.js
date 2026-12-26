// Per-mode rules file (DAO format 2026-12-26): one long file per handcrafted mode.
// This mode is almost a separate game: it mixes Snake with chess mechanics,
// with its own win condition, lose condition, controls and special systems.
// Own name, own description, own balance. No copied assets or branding.
export default {
  id: "hc-009684-snake-chess-knight-tour",
  label: "\u265e Snake Chess Knight Tour",
  family: "chess",
  desc: "True 3D chessboard map. Steer the snake head onto a white piece to pick it up, drag it with your body to a glowing legal square, capture, castle, promote and checkmate the black deer king while apples and tail collision stay live.",
  rules: {
    objective: "Checkmate the black king on the 3D board, or reach 10 apples while dragging pieces with the snake.",
    win: "Checkmate black, or eat 10 apples to finish the run.",
    lose: "Get checkmated by black, hit a wall or bite your own tail while carrying a piece.",
    controls: "Steer with WASD, arrow keys, swipe chaining or D-pad. Head on a white piece picks it up, drag to a green legal square to move, tap puts it back down.",
    scoring: "Apples are worth 3 points and add 1 segment(s). Combo, golden apples and mode DNA systems apply as flagged.",
    arena: "12 obstacles, tick 150 ms, flags 64 (wrap=1 fog=2 mirror=4 ghost=8 golden=16 shield=32 deer=64 intern=128 shrink=256), hazard 9.",
    special: "The map is a raised 3D chessboard in the three.js scene with 32 procedural 3D pieces. The snake head selects a piece, the body drags it, legal moves glow green, captures red, check pulses under the king, captured pieces stand on trays, and black replies with a greedy engine move. Full legal rules: pawn double step, en passant, castling, promotion, check, checkmate and stalemate.",
    study: "Mechanics studied from public game rules and, for rhythm modes, the osu wiki timing model. Beatmap and skin import (.osu, .osz, .osk) is a separate DAO study item; this file ships original mechanics only, no imported beatmaps, skins, music or assets.",
  },
  tuple: ["hc-009684-snake-chess-knight-tour", "\u265e Snake Chess Knight Tour", "Chess pieces slide across the board on their own movement rules, knights jumping in L shapes over your tail. Capture the king apple while avoiding check from rooks and bishops.", 150, 12, 64, 3, 1, 9, 0, 10, 1],
};
