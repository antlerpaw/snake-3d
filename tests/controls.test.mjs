import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('touch turn buttons cannot be stolen by browser gestures (bug #304)', () => {
  assert.match(html, /#touch\{[^}]*touch-action:none/);
  assert.match(html, /#touch button\{[^}]*touch-action:none/);
  assert.match(html, /aria-label="Turn up"/);
});

test('turn buttons listen on pointer, touch and click with dedupe (bug #304)', () => {
  assert.match(html, /addEventListener\('pointerdown',press\)/);
  assert.match(html, /addEventListener\('touchstart',press,\{passive:false\}\)/);
  assert.match(html, /addEventListener\('click',press\)/);
  assert.match(html, /now-lastTap<350/);
});

test('quick double turns queue instead of being rejected as reverse (bug #304)', () => {
  assert.match(html, /dirQueue=\[\]/);
  assert.match(html, /const base=dirQueue\[dirQueue\.length-1\]\|\|nextDir/);
  assert.match(html, /dir=dirQueue\.shift\(\)\|\|nextDir/);
});

test('swipe handler ignores touches that start on buttons (bug #304)', () => {
  assert.match(html, /e\.target\.closest\('#touch,button,input,select,summary,#overlay,#pause'\)/);
  assert.match(html, /swipeStep\(ptr\.anchor,point\)/);
});

test('typing in form fields is not eaten by game keys (bug #402)', () => {
  assert.match(html, /const typingTarget=e=>\{const t=e\.target;/);
  assert.match(html, /t\.tagName==='INPUT'\|\|t\.tagName==='TEXTAREA'\|\|t\.tagName==='SELECT'\|\|t\.isContentEditable/);
  assert.match(html, /addEventListener\('keydown',e=>\{\n  if\(typingTarget\(e\)\)return;/);
});
