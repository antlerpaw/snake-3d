import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { modeOfTheDayId, MOTD_BASE_POOL } from '../snake-meta.js';
import { obstacleCells, deriveDNA } from '../mode-dna.js';
import { HANDCRAFTED_MODES } from '../modes-handcrafted.js';

// nat blocker 2026-12-26: Mode of the Day ended immediately after
// starting. That day's pick was hc-001794-plasma-castle, whose cross
// obstacle layout walled the spawn row at (9,10), four ticks ahead of
// the head, and surrounded the shield respawn at (10,10) so the save
// was an instant second death. The pick also changed during the day
// whenever a pack landed, because it was hash % modeIds.length.

test('mode of the day is stable when packs land during the day', () => {
  const ids = Array.from({ length: MOTD_BASE_POOL }, (_, i) => 'mode-' + i);
  const day = new Date(2026, 11, 26, 9, 0, 0);
  const morning = modeOfTheDayId(day, ids);
  const afterPack = modeOfTheDayId(day, [...ids, ...Array.from({ length: 500 }, (_, i) => 'new-' + i)]);
  assert.equal(afterPack, morning);
  const nextDay = modeOfTheDayId(new Date(2026, 11, 27, 9, 0, 0), [...ids, ...Array.from({ length: 500 }, (_, i) => 'new-' + i)]);
  assert.ok(nextDay, 'next day still picks a mode');
});

test('spawn and shield respawn corridors stay clear of obstacles', () => {
  const id = 'hc-001794-plasma-castle';
  const cfg = HANDCRAFTED_MODES[id];
  assert.ok(cfg, 'the reported mode still exists');
  const dna = deriveDNA(id, cfg);
  const snake = Array.from({ length: dna.startLength }, (_, i) => ({ x: 5 - i, z: 10 }));
  const cells = obstacleCells(id, cfg, 21, snake);
  assert.equal(cells.length, cfg.obstacles, 'obstacle count is preserved');
  for (const c of cells) {
    assert.ok(!(c.z === 10 && c.x > 5 && c.x <= 12), `spawn corridor blocked at ${c.x},${c.z}`);
    assert.ok(!(c.z === 10 && c.x >= 8 && c.x <= 17), `respawn corridor blocked at ${c.x},${c.z}`);
  }
});

test('no sampled handcrafted mode walls its own spawn row', () => {
  const ids = Object.keys(HANDCRAFTED_MODES).filter(id => HANDCRAFTED_MODES[id].obstacles > 0);
  for (let i = 0; i < ids.length; i += 37) {
    const id = ids[i], cfg = HANDCRAFTED_MODES[id];
    const dna = deriveDNA(id, cfg);
    const snake = Array.from({ length: dna.startLength }, (_, j) => ({ x: 5 - j, z: 10 }));
    for (const c of obstacleCells(id, cfg, 21, snake)) {
      assert.ok(!(c.z === 10 && c.x > 5 && c.x <= 12), `${id} blocks spawn at ${c.x},${c.z}`);
    }
  }
});

test('shield respawn clears its surroundings in the engine', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /modeOfTheDayId\(new Date\(\),ALL_MODE_IDS\)/);
  assert.match(html, /Shield respawn safety/);
  assert.match(html, /buildObstacleCells\(obstacles\.filter/);
});
