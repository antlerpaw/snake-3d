import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {HANDCRAFTED_PACKS,HANDCRAFTED_MODES,HANDCRAFTED_PACK_COUNT,HANDCRAFTED_TARGET} from '../modes-handcrafted.js';
import {PERFILE_TUPLES} from '../modes-perfile.js';
test('handcrafted packs are explicit, unique and progress toward 100k',()=>{
  assert.equal(HANDCRAFTED_TARGET,100000);
  assert.ok(HANDCRAFTED_PACK_COUNT>=5120);
  const rows=[...HANDCRAFTED_PACKS.flat(),...PERFILE_TUPLES];
  assert.equal(rows.length,HANDCRAFTED_PACK_COUNT);
  assert.equal(new Set(rows.map(r=>r[0])).size,rows.length,'unique ids');
  assert.equal(new Set(rows.map(r=>r[1])).size,rows.length,'unique labels');
  assert.equal(new Set(rows.map(r=>r[2])).size,rows.length,'unique descriptions');
  for(const r of rows){assert.match(r[0],/^hc-\d{6}-[a-z0-9-]+$/);assert.ok(r[2].length>=40)}
  for(let i=1;i<=HANDCRAFTED_PACKS.length;i++){
    const f=`packs/handcrafted-${String(i).padStart(3,'0')}.js`;
    assert.ok(fs.existsSync(new URL('../'+f,import.meta.url)),f);
  }
  assert.ok(Object.keys(HANDCRAFTED_MODES).every(id=>!id.startsWith('inf-')));
});
