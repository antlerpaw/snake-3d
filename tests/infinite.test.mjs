// Snake 3D Infinite Engine tests (Antler & Paw Labs).
// The virtual catalog must stay huge, deterministic, playable and searchable.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  INFINITE_AXES, INFINITE_COUNT, infiniteId, parseInfiniteId, isInfiniteId,
  infiniteMode, infiniteModeById, randomInfiniteId, searchInfinite,
} from '../modes-infinite.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

test('infinite catalog exceeds the 100,000 mode target', () => {
  assert.equal(INFINITE_COUNT, 3686400);
  assert.ok(INFINITE_COUNT + 507 >= 100000);
  const product =
    INFINITE_AXES.hazard.length * INFINITE_AXES.speed.length *
    INFINITE_AXES.obstacles.length * INFINITE_AXES.appleValue.length *
    INFINITE_AXES.growth.length * INFINITE_AXES.goal.length *
    INFINITE_AXES.rival.length * INFINITE_AXES.chaos.length *
    (1 << INFINITE_AXES.flags.length);
  assert.equal(INFINITE_COUNT, product);
});

test('IDs round-trip canonically and reject junk', () => {
  for (const i of [0, 1, 42, 12345, 100000, 424242, INFINITE_COUNT - 1]) {
    assert.equal(parseInfiniteId(infiniteId(i)), i);
    assert.ok(isInfiniteId(infiniteId(i)));
  }
  for (const bad of ['inf-', 'inf-00', 'inf-zzzzzz', 'classic', '', null, 42, 'inf-1x!'])
    assert.equal(parseInfiniteId(bad), null, `should reject ${bad}`);
  assert.equal(parseInfiniteId(infiniteId(INFINITE_COUNT)), null);
});

test('decoding is deterministic and tuples are distinct', () => {
  assert.deepEqual(infiniteMode(424242), infiniteMode(424242));
  const seen = new Set();
  for (let i = 0; i < INFINITE_COUNT; i += 9973) { // strided sweep of the space
    const c = infiniteMode(i);
    const key = JSON.stringify([c.hazard, c.tick, c.obstacles, c.appleValue,
      c.growth, c.timer, c.target, c.ai, c.deer, c.boss, c.intern, c.shrink,
      ...INFINITE_AXES.flags.map((f) => !!c[f])]);
    assert.ok(!seen.has(key), `duplicate tuple at ${i}`);
    seen.add(key);
  }
  assert.ok(seen.size > 300);
});

test('every sampled generated mode is a valid playable config', () => {
  for (let i = 0; i < INFINITE_COUNT; i += 7919) {
    const c = infiniteMode(i);
    assert.ok(c.label.includes(`#${i}`));
    assert.ok(c.desc.length >= 30 && c.hud.length > 0);
    assert.ok(c.tick >= 90 && c.tick <= 220, `tick ${c.tick} @${i}`);
    assert.ok([0, 5, 10, 16].includes(c.obstacles));
    assert.ok([1, 2, 3].includes(c.appleValue));
    assert.ok([0, 1].includes(c.growth));
    if (c.hazard) {
      assert.ok(c.spawnEvery >= 3 && c.maxHazards >= 4 && c.hazardLife > 0);
    }
    if (c.target) assert.ok(c.timer >= 90);
    // Balance guardrail: reversed controls + intern never at ludicrous tick.
    if (c.mirror && c.intern) assert.ok(c.tick >= 128, `unfair combo @${i}`);
    // Boss and deer-chase are rival alternatives, never stacked.
    assert.ok(!(c.boss && c.deer));
  }
  assert.equal(infiniteMode(-1), null);
  assert.equal(infiniteMode(INFINITE_COUNT), null);
  assert.equal(infiniteModeById('nope'), null);
});

test('search finds virtual modes by mechanics, number and ID', () => {
  const hits = searchInfinite('ludicrous laser boss mirror', 10);
  assert.ok(hits.length > 0);
  for (const h of hits) {
    assert.ok(isInfiniteId(h.id));
    assert.equal(h.hazard, 'laser');
    assert.equal(h.boss, true);
    assert.equal(h.mirror, true);
    assert.ok(h.tick <= 128);
  }
  assert.equal(searchInfinite('424242')[0].infinite, 424242);
  assert.equal(searchInfinite(infiniteId(777))[0].infinite, 777);
  assert.ok(searchInfinite('fog golden', 5).every((h) => h.fog && h.golden));
  assert.deepEqual(searchInfinite('zzzqqq'), []);
  assert.deepEqual(searchInfinite(''), []);
  assert.ok(searchInfinite('inf').length >= 8);
});

test('random rolls always land inside the catalog', () => {
  for (const r of [0, 0.5, 0.999999]) assert.ok(isInfiniteId(randomInfiniteId(() => r)));
});

test('game and README wire in the Infinite Engine', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes("./modes-infinite.js"));
  assert.ok(html.includes('randomInfiniteId'));
  assert.ok(html.includes('searchInfinite'));
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.ok(readme.includes('3,686,907'));
  assert.ok(readme.includes('Infinite Engine'));
});
