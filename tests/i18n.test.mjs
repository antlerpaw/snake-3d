import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../i18n.js', import.meta.url), 'utf8');
const sandbox = { console };
sandbox.globalThis = sandbox;
vm.runInNewContext(src, sandbox);
const PawI18n = sandbox.PawI18n;
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('i18n.js exposes PawI18n with a real dictionary', () => {
  assert.ok(PawI18n, 'window.PawI18n missing');
  assert.ok(Object.keys(PawI18n.dict).length >= 50, 'dictionary too small');
  assert.ok(PawI18n.patterns.length >= 10, 'pattern rules missing');
  for (const [en, v] of Object.entries(PawI18n.dict)) {
    assert.ok(v.pl && v.sz, 'missing pl/sz for ' + en);
    assert.ok(!v.sz.includes('\u2014'), 'em dash in SZ for ' + en);
  }
});

test('translate covers exact UI strings and number patterns', () => {
  assert.notEqual(PawI18n.translate('▶ PLAY', 'pl'), '▶ PLAY');
  assert.equal(PawI18n.translate('▶ PLAY', 'en'), '▶ PLAY');
  assert.match(PawI18n.translate('Page 2 of 9 · 406 modes', 'pl'), /2/);
  assert.match(PawI18n.translate('Page 2 of 9 · 406 modes', 'sz'), /406/);
  assert.ok(!/[A-Za-z]{3,}/.test(PawI18n.translate('▶ PLAY', 'sz').replace(/Shift|Space|Ctrl/g, '')));
});

test('game page loads the toggle, sz.html only redirects, no string dump', () => {
  assert.match(html, /<script src="i18n\.js" defer><\/script>/);
  assert.ok(!html.includes('href="sz.html"'), 'old sz.html dump link must go');
  const sz = readFileSync(new URL('../sz.html', import.meta.url), 'utf8');
  assert.match(sz, /\.\/\?lang=sz/);
  assert.ok(sz.length < 600, 'sz.html must be a tiny redirect, not a dump');
  assert.equal(existsSync(new URL('../sz.txt', import.meta.url)), false);
});
