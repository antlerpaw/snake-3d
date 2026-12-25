// Snake 3D mode-catalog quality tests (Antler & Paw Labs).
// Run: npm test   (node --test tests/)
// Guards the catalog against duplicate IDs, broken aliases, invalid
// parameters and README drift — every mode we ship is explained, always.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { WEATHER_MODES } from '../modes-weather.js';
import { ARENA_MODES } from '../modes-arena.js';
import { CHAOS_MODES } from '../modes-chaos.js';
import { SWARM_MODES } from '../modes-swarm.js';
import { BATCH_A_MODES } from '../modes-batch-a.js';
import { BATCH_B_MODES } from '../modes-batch-b.js';
import { BATCH_C_MODES } from '../modes-batch-c.js';
import { BATCH_D_MODES } from '../modes-batch-d.js';
import { BATCH_E_MODES } from '../modes-batch-e.js';
import { MODE_ALIASES, resolveMode } from '../modes-aliases.js';
import { HANDCRAFTED_MODES } from '../modes-handcrafted.js';
import {
  MODES_ROUND_FOUR,
  MODES_ROUND_FIVE,
  MODES_SWARM,
} from '../snake-modes.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const collections = {
  WEATHER_MODES,
  ARENA_MODES,
  CHAOS_MODES,
  SWARM_MODES,
  BATCH_A_MODES,
  BATCH_B_MODES,
  BATCH_C_MODES,
  BATCH_D_MODES,
  BATCH_E_MODES,
  HANDCRAFTED_MODES,
};
const extra = Object.assign({}, ...Object.values(collections));
const debilModes = [...MODES_ROUND_FOUR, ...MODES_ROUND_FIVE, ...MODES_SWARM];

// Core modes live in index.html (buttons) and tools/gen-catalog.mjs (catalog).
// Extract both lists so the test fails if they ever drift apart.
function coreIdsFromIndex() {
  const html = read('index.html');
  const block = html.match(/<div class="modes" id="modes">([\s\S]*?)<\/div>/);
  assert.ok(block, 'index.html has a #modes button block');
  return [...block[1].matchAll(/data-mode="([^"]+)"/g)].map((m) => m[1]);
}
function coreIdsFromGenerator() {
  const gen = read('tools/gen-catalog.mjs');
  const block = gen.match(/const core=\{([\s\S]*?)\};\nconst extra/);
  assert.ok(block, 'tools/gen-catalog.mjs has a core table');
  return [...block[1].matchAll(/(?:^|,)(?:'([^']+)'|([a-z][a-z-]*)):\[/g)].map(
    (m) => m[1] || m[2],
  );
}
const coreIds = coreIdsFromIndex();
const allIds = [...coreIds, ...Object.keys(extra), ...debilModes.map((d) => d.id)];

test('core mode lists in index.html and the catalog generator agree', () => {
  assert.deepEqual([...coreIdsFromGenerator()].sort(), [...coreIds].sort());
});

test('mode IDs are unique across every collection', () => {
  const seen = new Map();
  const dupes = [];
  const note = (id, where) => {
    if (seen.has(id)) dupes.push(`${id} (${seen.get(id)} + ${where})`);
    else seen.set(id, where);
  };
  coreIds.forEach((id) => note(id, 'core'));
  for (const [name, coll] of Object.entries(collections))
    Object.keys(coll).forEach((id) => note(id, name));
  debilModes.forEach((d) => note(d.id, 'snake-modes.js'));
  assert.deepEqual(dupes, [], `duplicate mode IDs: ${dupes.join(', ')}`);
});

test('mode IDs are English slugs', () => {
  for (const id of allIds)
    assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `bad mode ID: ${id}`);
});

test('every alias resolves to a real mode and shadows nothing', () => {
  const real = new Set(allIds);
  for (const [oldId, newId] of Object.entries(MODE_ALIASES)) {
    assert.ok(real.has(newId), `alias ${oldId} -> ${newId}: target missing`);
    assert.ok(!real.has(oldId), `alias ${oldId} shadows a real mode`);
    assert.equal(resolveMode(oldId), newId);
  }
  for (const id of allIds) assert.equal(resolveMode(id), id);
});

const boolKeys = ['wrap', 'ghost', 'mirror', 'shrink', 'golden', 'shield', 'intern', 'boss'];
test('parametric mode definitions are valid', () => {
  for (const [id, c] of Object.entries(extra)) {
    assert.equal(typeof c.label, 'string', `${id}: label`);
    assert.ok(c.label.trim().length > 0, `${id}: empty label`);
    assert.equal(typeof c.desc, 'string', `${id}: desc`);
    assert.ok(c.desc.trim().length >= 10, `${id}: desc too short to explain the mode`);
    if (c.tick !== undefined) {
      assert.equal(typeof c.tick, 'number', `${id}: tick`);
      assert.ok(c.tick >= 30 && c.tick <= 400, `${id}: tick ${c.tick} out of range`);
    }
    if (c.obstacles !== undefined) {
      assert.ok(Number.isInteger(c.obstacles), `${id}: obstacles not an integer`);
      assert.ok(c.obstacles >= 0 && c.obstacles <= 100, `${id}: obstacles ${c.obstacles}`);
    }
    if (c.appleValue !== undefined)
      assert.ok(c.appleValue >= 1 && c.appleValue <= 10, `${id}: appleValue ${c.appleValue}`);
    if (c.growth !== undefined)
      assert.ok(c.growth >= 0 && c.growth <= 5, `${id}: growth ${c.growth}`);
    for (const k of boolKeys)
      if (c[k] !== undefined) assert.equal(typeof c[k], 'boolean', `${id}: ${k} not boolean`);
    if (c.fog !== undefined)
      assert.ok(typeof c.fog === 'boolean' || (typeof c.fog === 'number' && c.fog > 0),
        `${id}: fog`);
    if (c.deer !== undefined)
      assert.ok(typeof c.deer === 'boolean' || (Number.isInteger(c.deer) && c.deer >= 0),
        `${id}: deer`);
    if (c.hazard !== undefined) assert.equal(typeof c.hazard, 'string', `${id}: hazard`);
    for (const k of ['spawnEvery', 'hazardLife', 'maxHazards', 'timer', 'target'])
      if (c[k] !== undefined)
        assert.ok(typeof c[k] === 'number' && c[k] > 0, `${id}: ${k} must be positive`);
    if (c.ai !== undefined)
      assert.ok(typeof c.ai === 'boolean' || (Number.isInteger(c.ai) && c.ai >= 0),
        `${id}: ai must be a boolean or a rival count`);
    if (c.hud !== undefined) assert.equal(typeof c.hud, 'string', `${id}: hud`);
  }
});

test("debil's round/swarm modes are valid", () => {
  for (const d of debilModes) {
    assert.ok(d.id && d.name && d.desc, `debil mode missing fields: ${JSON.stringify(d)}`);
    assert.ok(d.desc.trim().length >= 10, `${d.id}: desc too short`);
    if (d.tickMod !== undefined)
      assert.ok(Number.isInteger(d.tickMod) && d.tickMod > 0, `${d.id}: tickMod`);
    if (d.intensity !== undefined)
      assert.ok(typeof d.intensity === 'number' && d.intensity > 0, `${d.id}: intensity`);
  }
});

test('index.html wires in every mode collection', () => {
  const html = read('index.html');
  for (const file of [
    'modes-weather.js', 'modes-arena.js', 'modes-chaos.js', 'modes-swarm.js',
    'modes-batch-a.js', 'modes-batch-b.js', 'modes-batch-c.js',
    'modes-batch-d.js', 'modes-batch-e.js', 'modes-aliases.js', 'snake-modes.js', 'modes-handcrafted.js',
  ])
    assert.ok(html.includes(`./${file}`), `index.html does not import ${file}`);
});

test('README catalog count is in sync and lists every mode exactly once', () => {
  const readme = read('README.md');
  const heading = readme.match(/## 📖 Mode catalog \((\d+) handcrafted/);
  assert.ok(heading, 'README has a mode catalog heading');
  const catalog = readme.slice(heading.index);
  const rows = [...catalog.matchAll(/^\| (\d+) \| .*? \| `([^`]+)` \|/gm)];
  assert.equal(Number(heading[1]), allIds.length,
    `catalog heading says ${heading[1]}, code has ${allIds.length} modes — run: node tools/gen-catalog.mjs`);
  assert.equal(rows.length, allIds.length, 'catalog row count != mode count');
  const listed = rows.map((r) => r[2]);
  assert.deepEqual([...listed].sort(), [...allIds].sort(),
    'catalog IDs differ from code IDs — run: node tools/gen-catalog.mjs');
  rows.forEach((r, i) => assert.equal(Number(r[1]), i + 1, 'catalog numbering'));
  for (const id of allIds)
    assert.ok(catalog.includes(`?mode=${id})`), `catalog missing play link for ${id}`);
});

test('README header, badge and package counts match the catalog total', () => {
  const readme = read('README.md');
  const total = allIds.length;
  const formatted = total.toLocaleString('en-US');
  const head = readme.slice(0, readme.indexOf('## News'));
  assert.ok(head.includes(`${formatted} / 100,000 handcrafted modes`),
    `README header must say ${formatted} / 100,000`);
  assert.ok(head.includes(`handcrafted_modes-${formatted.replace(',', '%2C')}`),
    'badge count must match catalog total');
  assert.ok(head.includes(`#mode-catalog-${total}-handcrafted`) ||
            head.includes(`#-mode-catalog-${total}-handcrafted`),
    'catalog anchor must match catalog total');
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.description.includes(`${formatted} / 100,000 handcrafted modes`),
    'package.json description count must match catalog total');
});
