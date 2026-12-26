import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../m3-expressive.css', import.meta.url), 'utf8');
const js = readFileSync(new URL('../m3-expressive.js', import.meta.url), 'utf8');
const doc = readFileSync(new URL('../docs/material-3-expressive.md', import.meta.url), 'utf8');

test('true M3 Expressive layer is loaded, not only color roles', () => {
  assert.match(html, /m3-expressive\.css/);
  assert.match(html, /m3-expressive\.js/);
  assert.match(css, /--m3e-spring:cubic-bezier\(\.34,1\.56,\.64,1\)/);
  assert.match(css, /@keyframes m3e-morph/);
  assert.match(css, /\.m3e-shape/);
  assert.match(css, /\.m3e-split/);
  assert.match(css, /\.m3e-group/);
  assert.match(css, /\.m3e-chip\[aria-pressed="true"\]/);
  assert.match(css, /#controls\{[^}]*border-radius:28px/);
});

test('expressive structure: hero shape, search bar, chips, split PLAY', () => {
  assert.match(js, /m3e-hero/);
  assert.match(js, /m3e-search/);
  assert.match(js, /m3e-chips/);
  assert.match(js, /m3e-split-toggle/);
  assert.match(js, /Hand drawn|hand drawn/);
});

test('emphasis, containment, touch and motion rules', () => {
  assert.match(css, /#start\{[^}]*min-height:76px/);
  assert.match(css, /\.modes\{[^}]*gap:2px/);
  assert.match(css, /\.modes button\.sel\{[^}]*border-radius:28px/);
  assert.match(css, /min-height:48px/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /#bugbtn\{[^}]*width:64px/);
  assert.match(css, /#mascotSkin\{[^}]*min-height:56px/);
});

test('audit doc is honest about fake M3E gaps', () => {
  assert.match(doc, /Fake M3E audit/);
  assert.match(doc, /m3\.material\.io/);
  assert.ok(!doc.includes('\u2014'), 'no em dashes');
  assert.ok(!css.includes('\u2014'), 'no em dashes in css');
  assert.ok(!js.includes('\u2014'), 'no em dashes in js');
});
