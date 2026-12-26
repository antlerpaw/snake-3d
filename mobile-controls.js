// Mobile control helpers for Snake 3D.
// Research summary in docs/mobile-controls.md. Grid snake turns are
// 90 degree steps, so every scheme resolves to one cardinal direction
// and feeds the same direction queue in index.html.
export const TOUCH_MODES = ['hybrid', 'swipe', 'dpad', 'joystick', 'tap'];
export const SWIPE_THRESHOLD = 24;

export function cardinal(dx, dy, threshold = SWIPE_THRESHOLD) {
  if (Math.hypot(dx, dy) < threshold) return null;
  if (Math.abs(dx) > Math.abs(dy)) return { x: Math.sign(dx), z: 0 };
  return { x: 0, z: Math.sign(dy) };
}

// One continuous drag can chain several turns. Returns the direction
// plus the new anchor point, moved by exactly one threshold step so
// leftover finger travel still counts toward the next turn.
export function swipeStep(anchor, point, threshold = SWIPE_THRESHOLD) {
  const dx = point.x - anchor.x;
  const dy = point.y - anchor.y;
  const dir = cardinal(dx, dy, threshold);
  if (!dir) return { dir: null, anchor };
  return {
    dir,
    anchor: {
      x: anchor.x + dir.x * threshold,
      y: anchor.y + (dir.z || 0) * threshold,
    },
  };
}

// Tap zones: tap the side of the screen you want to turn toward.
// A centre dead zone avoids accidental turns from rhythm taps.
export function tapZone(point, width, height) {
  const dx = point.x - width / 2;
  const dy = point.y - height / 2;
  const dead = Math.min(width, height) * 0.14;
  return cardinal(dx, dy, dead);
}

// Floating joystick: lean past the dead zone, dominant axis wins.
export function joystickDirection(dx, dy, deadZone = 18) {
  return cardinal(dx, dy, deadZone);
}

export function showsDpad(mode, hideDpad = false) {
  if (hideDpad) return false;
  return mode === 'hybrid' || mode === 'dpad';
}
export function usesSwipe(mode) {
  return mode === 'hybrid' || mode === 'swipe';
}
