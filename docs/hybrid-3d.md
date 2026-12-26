# Hybrid modes are true 3D maps

Jan example, 2026-12-26: chess must be a 3D chessboard map and you steer
the snake to move the pieces. The old flat canvas playfields are gone.
Every New era hybrid map is geometry in the existing three.js scene
under a perspective camera. The canvas overlay is Material 3 Expressive
HUD only: title, live status, score containment and judgement bursts.

## Snake Chess, hc-009684

- 3D chessboard slab with raised light and dark squares, coordinate
  labels, glowing frame and corner posts.
- 32 original procedural 3D pieces drawn in code: pawn, rook with
  crenellations, knight with muzzle, ears, eyes and mane, bishop mitre,
  queen crown, king cross. No copied assets.
- Steer the snake head onto a white piece to pick it up. The piece rides
  the head and the body is the drag rope. Legal target squares glow
  green, captures glow red, last move is highlighted, check pulses red
  under the king, and the turn banner lights the side to move.
- Full legal move engine: pawn double step, captures, en passant,
  castling with attacked-square rules, auto-queen promotion, king safety
  filtering, check, checkmate and stalemate detection.
- Black replies with a greedy engine move: captures, promotion, mate,
  centre control and not hanging pieces for free.
- Captured pieces stand on 3D trays at both board edges and are listed
  in the HUD status. Tap puts a carried piece back down.
- Apples, growth and tail collision stay live underneath, so dragging a
  queen across the board while long is genuinely dangerous.

## The other hybrid maps

- Pong: 3D court, net, centre ring, ball physics, the snake head and
  body are the right paddle, deer AI paddle, first to 7.
- Maze: raised 3D walls, glowing pellets the head eats, four ghost deer
  chasing the head.
- Falling Blocks: 3D well with side rails, stacked cubes, line clears.
  Snake head aims the falling piece, tap rotates.
- Dice Race: circular 3D track of 28 numbered tiles, big rolling die
  with pips, snake and deer tokens. Tap rolls.
- Taiko: 3D drum with red DON centre and blue KAT rim, note lane with
  scrolling don and kat discs, hit ring and soul gauge bar.
- Breakout: 3D brick wall, ball physics, snake head steers the paddle.
- Sokoban: 3D warehouse walls, crates the head pushes onto red bone
  pads, stuck-crate feedback.
- Minesweeper: raised 3D tile field, head reveals with flood fill,
  number sprites, tap flags the tile under the head, mines explode.
- Pinball: 3D table, flashing bumpers worth 100, lane lights, plunger
  lane, left and right flippers on tap, drain and ball lives.
- Tower Defense: raised path tiles, four towers with range rings, deer
  waves walking the lane, projectiles, bone vault castle. The snake
  head near a tower makes it fire faster.
- Rhythm Circles keeps its true 3D beatmap stage from rhythm-3d.js.

Generic DNA obstacles, hazards, deer and power-ups are suppressed in
New era modes so the hybrid map itself is the game. Mobile controls are
the researched hybrid scheme: swipe anywhere with turn chaining plus
D-pad by default, joystick and tap zones in Settings.
