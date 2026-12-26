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
    'SPIN!','TAIKO','BREAKOUT','SOKOBAN','MINESWEEPER',
    'SNAKE PINBALL','TOWER DEFENSE'];
  for(const n of named)assert.ok(overlay.includes(n),n);
  for(const id of NEW_ERA_IDS)assert.ok(overlay.includes(id.slice(0,9)),id);
  for(const obj of ['approach circle','SPIN','DON','KAT','SOUL GAUGE','PLUNGER','DRAIN','BONE VAULT','🚩','💣'])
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
test('material 3 expressive color roles, light and dark, no random green yellow pink menu',()=>{
  const bug=fs.readFileSync(new URL('../bug-report.js',import.meta.url),'utf8');
  const live=fs.readFileSync(new URL('../live2d.js',import.meta.url),'utf8');
  for(const role of ['primary','on-primary','primary-container','on-primary-container',
    'secondary-container','tertiary-container','error','surface','surface-container-low',
    'surface-container-highest','on-surface','on-surface-variant','outline-variant','inverse-surface'])
    assert.ok(html.includes('--md-sys-color-'+role),role);
  assert.match(html,/seed #6750A4/);
  assert.match(html,/prefers-color-scheme:dark/);
  assert.match(html,/data-theme="dark"/);
  assert.match(html,/#start,#pause \.primary\{background:var\(--md-sys-color-primary\)/);
  assert.match(html,/#modesearch\{background:var\(--md-sys-color-surface-container-highest\)/);
  // old fake M3 tokens and menu hexes must not drive the card or PLAY again
  assert.ok(!html.includes('--m3-primary:#7ee787'));
  assert.ok(!/\.card\{background:#12351f/.test(html.split('Material 3 Expressive color system')[1]));
  // ladybug FAB and SKIN tonal button
  assert.match(bug,/#bugbtn\{[^}]*width:56px;height:56px/);
  assert.match(bug,/primary-container/);
  assert.match(bug,/data-label/);
  assert.match(bug,/viewBox="0 0 48 48"/);
  assert.ok(!bug.includes("btn.textContent = '🐞'"));
  assert.match(live,/#mascotSkin\{[^}]*min-height:48px/);
  assert.match(live,/tertiary-container/);
  assert.ok(!live.includes('background:#ff9ecb'));
});
