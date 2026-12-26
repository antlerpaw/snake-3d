# Mobile controls research

Date: 2026-12-26. Jan asked for the best phone controls, checked against
other web snake games in a phone sized devtools view.

Method note, honest: external pages were read as text and their control
docs compared. Headless Chromium in this VM cannot pass the egress proxy
to external sites, so screenshots of other games could not be captured
here. Our own game was screenshot tested locally at phone sizes, which
is the same commit that ships.

## What other web snake games do

- Google Snake style pages: swipe on the board, some add a responsive
  on-screen D-pad below the canvas, input buffering queues rapid turns.
  Source: https://slitherioonline.com/games/google-snake/ and
  https://snakejuegos.com/en/
- Snake Feast: swipe anywhere, one continuous swipe can chain two
  turns, optional joystick and D-pad in Settings, swipe sensitivity,
  left handed layout, haptics on turn, landscape recommended.
  Source: https://snakefeast.com/snake-game-controls
- Neon Snake: swipe turns as soon as the finger moves a short distance,
  never lift the finger, one long drag makes several turns, two quick
  swipes are remembered, floating joystick or large four button pad in
  Settings, hold boost button. Source:
  https://onlineplayzone.com/play/neon-snake.html
- Overtooled Snake: swipe controls turn mid-swipe every 24px of finger
  travel, so one drag steers through several turns, plus on-screen
  d-pad on touch devices. Source: https://www.overtooled.com/snake
- Lynxy Snake: swipe anywhere, short flicks or draw several turns in
  one gesture, D-pad arrows react on touch down not finger lift, field
  never scrolls the page, field and d-pad fit one screen.
  Source: http://lynxy.io/snake/how-to-play
- Slither.io: press and hold toward the direction, optional thumbstick
  in a bottom corner, double tap hold to boost. Free steering suits a
  360 degree arena, not a grid. Source:
  https://slitherio-archive.fandom.com/wiki/Controls
- Touch game guidance: the play area is the controller, thumb rests on
  the play area, full screen surface with touch-action none, one pointer
  path with pointer capture, show what gesture the game understood, and
  grid or snake games use a flick per move. Source:
  https://good.vibes.diy/docs/reference/touch-games

## Comparison

| Scheme | Strength | Weakness | Verdict for grid Snake 3D |
|---|---|---|---|
| Swipe anywhere, mid-swipe chaining | Fastest, no hunting for buttons, chains queued turns, thumb can rest low | Can misturn at panic speed, finger covers arena | Default, with D-pad |
| D-pad, react on touch down | Precise 90 degree turns, predictable on small phones | Covers arena bottom, thumb travel between buttons | Default, with swipe |
| Floating joystick | Familiar from io games, continuous lean | Floaty for grid turns, diagonal ambiguity | Optional setting |
| Tap zones | One tap, no drag, good for rhythm taps | Accidental turns, less discoverable | Optional setting |
| Tilt | Hands free novelty | Imprecise, permission prompts, unusable lying down | Rejected |
| Press and hold direction | Simple in 360 degree arenas | No cardinal precision on a grid | Rejected |

Speed note: at fast tick rates the queue matters more than the widget.
Two or three queued turns, applied one per tick, beat any scheme that
drops inputs between ticks. Our direction queue already holds 3.

## What shipped

Default is hybrid: swipe anywhere on the arena with 24px mid-swipe
chaining into the direction queue, plus a 64px D-pad that reacts on
pointer down. Settings switch to swipe only, D-pad only, floating
joystick, or tap zones. Haptics vibrate 8ms on an accepted turn where
supported and can be turned off. A direction arrow flashes where the
finger is, so the game shows what it understood. A short tutorial hint
shows on the first runs until the first turn. Controls render only
while playing, respect safe areas, and keep 48dp minimum targets.
Rhythm hybrid modes keep tap to hit: a tap with no drag hits, a drag
steers the snake head, so osu style play stays touch friendly.

Hide D-pad: Settings has an explicit Hide D-pad toggle, persisted and applied immediately. Swipe only, joystick and tap zones hide the D-pad by mode, hybrid and D-pad only show it unless Hide D-pad is on.
