import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERFILE_MODES,NEW_ERA_IDS,NEW_ERA_LABEL,isNewEraMode} from '../modes-perfile.js';
import {HANDCRAFTED_MODES} from '../modes-handcrafted.js';
test('per-mode rules files are long, explicit and playable',()=>{
  assert.ok(PERFILE_MODES.length>=12);
  for(const m of PERFILE_MODES){
    assert.ok(HANDCRAFTED_MODES[m.id],m.id);
    assert.ok(m.rules.objective.length>20&&m.rules.win.length>10&&m.rules.lose.length>10&&m.rules.controls.length>20&&m.rules.special.length>40,m.id);
    const src=fs.readFileSync(new URL('../modes/'+m.id+'.js',import.meta.url),'utf8');
    assert.ok(src.length>900,m.id+' long file');
    assert.ok(!src.includes('\u2014'),'no em dash');
  }
});

test('new era category lists exactly the per-mode file modes',()=>{
  assert.equal(NEW_ERA_LABEL,'New era handcrafted');
  assert.deepEqual(NEW_ERA_IDS,PERFILE_MODES.map(m=>m.id));
  assert.ok(NEW_ERA_IDS.every(id=>isNewEraMode(id)&&HANDCRAFTED_MODES[id]));
  assert.ok(!isNewEraMode('classic'));
});
