import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NEW_ERA_IDS} from '../modes-perfile.js';
import {HANDCRAFTED_MODES} from '../modes-handcrafted.js';
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const overlay=fs.readFileSync(new URL('../hybrid-overlay.js',import.meta.url),'utf8');
test('deep link autostarts a valid mode instead of menu only',()=>{
  assert.match(html,/requested&&\(MODES\[resolved\]\|\|isInfiniteId\(resolved\)\)\)\{selectMode\(requested\);startGame\(\)\}/);
});
test('every new era mode draws its named game',()=>{
  const named=['PONG - right paddle','MAZE - dodge','FALLING BLOCKS','CHESS - capture','DICE RACE',
    'TAP on the beat','TAIKO','BREAKOUT','SOKOBAN','MINESWEEPER',
    'SNAKE PINBALL','TOWER DEFENSE'];
  for(const n of named)assert.ok(overlay.includes(n),n);
  for(const id of NEW_ERA_IDS)assert.ok(overlay.includes(id.slice(0,9)),id);
  for(const obj of ['approach','SPIN','DON','KAT','SOUL GAUGE','PLUNGER','DRAIN','BONE VAULT','🚩','💣'])
    assert.ok(overlay.includes(obj),obj);
});
test('rhythm and taiko have no fog mirror shield generic screen',()=>{
  for(const id of ['hc-009686-snake-rhythm-circles','hc-009687-snake-taiko-drum-lane']){
    const cfg=HANDCRAFTED_MODES[id];
    assert.ok(cfg&&!cfg.fog&&!cfg.mirror&&!cfg.shield,id);
  }
});
test('material 3 expressive mobile ui guards',()=>{
  assert.match(html,/Material 3 Expressive/);
  assert.match(html,/min-height:48px/);
  assert.match(html,/env\(safe-area-inset/);
  assert.match(html,/body:not\(\.playing\) #touch\{display:none/);
  assert.match(html,/body\.playing #mascotWrap\{display:none/);
  assert.match(html,/#toast\{top:/);
});
