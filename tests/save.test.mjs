import {test} from 'node:test';
import assert from 'node:assert/strict';
import {validateSave, SKINS, THEMES, SAVE_VERSION} from '../snake-save.js';

const good = {
  game: 'snake3d', version: SAVE_VERSION, mode: 'classic', arena: 21, score: 5,
  snake: [{x: 5, z: 10}, {x: 4, z: 10}], appleCell: {x: 9, z: 9}, dir: {x: 1, z: 0},
  skin: 'puppygirl', theme: 'neon',
  obstacles: [{x: 1, z: 1}, {x: 99, z: 1}],
  hazards: [{x: 2, z: 2, type: 'lava', until: 50}, {x: 3, z: 3}],
};

test('validateSave accepts a real save and filters out-of-bounds junk', () => {
  const s = validateSave(good);
  assert.equal(s.score, 5);
  assert.equal(s.skin, 'puppygirl');
  assert.equal(s.theme, 'neon');
  assert.equal(s.obstacles.length, 1);
  assert.equal(s.hazards.length, 1);
});

test('validateSave rejects foreign, future-version and broken saves', () => {
  assert.equal(validateSave(null), null);
  assert.equal(validateSave({...good, game: 'other'}), null);
  assert.equal(validateSave({...good, version: SAVE_VERSION + 1}), null);
  assert.equal(validateSave({...good, snake: [{x: 99, z: 0}]}), null);
  assert.equal(validateSave({...good, dir: {x: 1, z: 1}}), null);
  assert.equal(validateSave({...good, arena: 22}), null);
});

test('unknown skin/theme fall back to defaults', () => {
  const s = validateSave({...good, skin: 'nope', theme: 'nope'});
  assert.equal(s.skin, 'classic');
  assert.equal(s.theme, 'forest');
});

test('skin and theme catalogs are non-trivial', () => {
  assert.ok(Object.keys(SKINS).length >= 6);
  assert.ok(Object.keys(THEMES).length >= 6);
  for (const s of Object.values(SKINS)) assert.ok(Number.isInteger(s.body) && Number.isInteger(s.head));
  for (const th of Object.values(THEMES)) assert.ok(Number.isInteger(th.sky) && Number.isInteger(th.tileA));
});
