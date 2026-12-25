// Jan's audit: modes must differ in gameplay, not only description/one number.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { HANDCRAFTED_PACKS, HANDCRAFTED_MODES } from '../modes-handcrafted.js';
import { deriveDNA, dimensionList, rulesSummary, obstacleCells, HAZARD_BEHAVIOUR } from '../mode-dna.js';

test('every handcrafted mode differs from classic in at least 6 gameplay dimensions', () => {
  for (const [id, c] of Object.entries(HANDCRAFTED_MODES)) {
    const dims = dimensionList(id, c);
    assert.ok(dims.length >= 6, `${id}: only ${dims.length} dimensions (${dims})`);
    // coupled systems are always present, not a single changed number
    for (const sys of ['speed-ramp', 'combo', 'power-ups', 'seeded-layout', 'apple-distance'])
      assert.ok(dims.includes(sys), `${id}: missing ${sys}`);
  }
});

test('duplicate authored signatures still play on different boards', () => {
  const bySig = new Map();
  for (const r of HANDCRAFTED_PACKS.flat()) {
    const sig = r.slice(3).join('|');
    bySig.set(sig, [...(bySig.get(sig) || []), r[0]]);
  }
  const dup = [...bySig.values()].filter(g => g.length > 1 && HANDCRAFTED_MODES[g[0]].obstacles > 0);
  assert.ok(dup.length > 100, 'audit premise: duplicate signatures exist');
  for (const g of dup.slice(0, 120)) {
    const boards = g.map(id => obstacleCells(id, HANDCRAFTED_MODES[id], 21, [{ x: 5, z: 10 }])
      .map(c => c.x + ',' + c.z).sort().join(' '));
    assert.equal(new Set(boards).size, boards.length, `identical boards for ${g}`);
    // and the board is stable for the same mode across runs
    assert.deepEqual(obstacleCells(g[0], HANDCRAFTED_MODES[g[0]], 21, [{ x: 5, z: 10 }]),
      obstacleCells(g[0], HANDCRAFTED_MODES[g[0]], 21, [{ x: 5, z: 10 }]));
  }
});

test('no authored field is silently ignored', () => {
  // target without timer used to vanish in expandHandcrafted
  const rows = HANDCRAFTED_PACKS.flat().filter(r => r[10] && !r[9]);
  assert.ok(rows.length > 0);
  for (const r of rows) assert.equal(HANDCRAFTED_MODES[r[0]].target, r[10], r[0]);
  // every hazard kind maps to a distinct engine behaviour
  const kinds = new Set(Object.values(HANDCRAFTED_MODES).map(c => deriveDNA('x', c).hazard).filter(Boolean));
  assert.deepEqual([...kinds].sort(), Object.keys(HAZARD_BEHAVIOUR).sort());
});

test('rules summary lists the real coupled rules and engine wires DNA in', () => {
  const [id, c] = Object.entries(HANDCRAFTED_MODES).find(([, v]) => v.hazard && v.golden);
  const s = rulesSummary(id, c);
  for (const word of ['speeding up', 'combo', 'power-up', 'golden bone', 'hazard'])
    assert.ok(s.includes(word), `${word} in: ${s}`);
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  for (const needle of ['./mode-dna.js', 'd.comboCap', 'd.speedRamp', 'obstacleCells(mode',
    'hazardLethal', 'rulesSummary(mode', "hzType==='laser'", "hzType==='fire'", 'd.gustEvery', 'd.vortexEvery'])
    assert.ok(html.includes(needle), `index.html missing ${needle}`);
});
