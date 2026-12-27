import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('three.js is vendored locally, no CDN blank page', () => {
  assert.ok(!html.includes('unpkg.com'), 'CDN three.js must not return');
  assert.match(html, /\.\/vendor\/three\.module\.js/);
  assert.ok(existsSync(new URL('../vendor/three.module.js', import.meta.url)));
});

test('boot guard shows a visible fallback instead of silent blank', () => {
  assert.match(html, /__bootError/);
  assert.match(html, /Game could not start/);
  assert.match(html, /__gameBooted=true|__gameBooted = true/);
  assert.match(html, /webglcontextlost/);
});

test('mobile renderer stays light', () => {
  assert.match(html, /IS_MOBILE/);
  assert.match(html, /antialias:\s*!IS_MOBILE|antialias:!IS_MOBILE/);
});

test('rewind buffer does not shadow window.history (bug #222)', () => {
  assert.doesNotMatch(html, /\blet history\b/);
  assert.doesNotMatch(html, /(?<!window\.)\bhistory\.replaceState/);
  assert.match(html, /let rewindHistory=\[\]/);
  assert.equal((html.match(/window\.history\.replaceState/g) || []).length, 2);
});

test('webgl context loss pauses blind stepping and reloads on restore (autopilot blank bug)', () => {
  assert.match(html, /webglcontextrestored/);
  assert.match(html, /if\(contextLost\)return/);
  const bug = readFileSync(new URL('../bug-report.js', import.meta.url), 'utf8');
  assert.match(bug, /webglcontextlost/);
});

test('portal boss loop frac scope and no swipe arrow flash (Jan 2026-12-27)', () => {
  assert.match(html, /let frac=1; \/\/ portal boss/);
  assert.doesNotMatch(html, /const frac=Math\.min\(1,acc\/effTick\)/);
  assert.match(html, /no arrows flashing on swipe/);
  assert.doesNotMatch(html, /a\.style\.opacity='1'/);
});
