import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cardinal, swipeStep, tapZone, joystickDirection, showsDpad, usesSwipe, TOUCH_MODES } from '../mobile-controls.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('swipe resolves cardinal direction past 24px only', () => {
  assert.equal(cardinal(10, 2), null);
  assert.deepEqual(cardinal(30, 5), { x: 1, z: 0 });
  assert.deepEqual(cardinal(-5, -40), { x: 0, z: -1 });
});

test('one continuous drag chains turns with leftover travel', () => {
  let anchor = { x: 100, y: 100 };
  let step = swipeStep(anchor, { x: 130, y: 104 });
  assert.deepEqual(step.dir, { x: 1, z: 0 });
  anchor = step.anchor;
  step = swipeStep(anchor, { x: 132, y: 140 });
  assert.deepEqual(step.dir, { x: 0, z: 1 });
});

test('tap zones steer toward tapped side, centre is dead', () => {
  assert.equal(tapZone({ x: 195, y: 422 }, 390, 844), null);
  assert.deepEqual(tapZone({ x: 370, y: 422 }, 390, 844), { x: 1, z: 0 });
  assert.deepEqual(tapZone({ x: 195, y: 60 }, 390, 844), { x: 0, z: -1 });
});

test('joystick dead zone and dominant axis', () => {
  assert.equal(joystickDirection(5, 5), null);
  assert.deepEqual(joystickDirection(-60, 10), { x: -1, z: 0 });
});

test('touch modes cover hybrid swipe dpad joystick tap', () => {
  assert.deepEqual(TOUCH_MODES, ['hybrid', 'swipe', 'dpad', 'joystick', 'tap']);
  assert.ok(showsDpad('hybrid') && usesSwipe('hybrid'));
  assert.ok(showsDpad('dpad'));
  assert.ok(!showsDpad('swipe') && !usesSwipe('dpad'));
  assert.ok(!showsDpad('joystick') && !showsDpad('tap'));
  assert.ok(!showsDpad('hybrid', true) && !showsDpad('dpad', true));
});

test('game wires swipe queue, settings, haptics, hint, safe area', () => {
  assert.match(html, /id="setTouch"/);
  assert.match(html, /id="dpadbtn"/);
  assert.match(html, /Hide D-pad/);
  assert.match(html, /hideDpad/);
  assert.match(html, /data-hide-dpad="true"/);
  assert.match(html, /id="touchhint"/);
  assert.match(html, /id="joy"/);
  assert.match(html, /swipeStep\(ptr\.anchor,point\)/);
  assert.match(html, /navigator\.vibrate\(8\)/);
  assert.match(html, /env\(safe-area-inset-bottom\)/);
  assert.match(html, /grid-template-columns:repeat\(3,64px\)/);
  assert.match(html, /body:not\(\.playing\) #touch\{display:none!important\}/);
});
