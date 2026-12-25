import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const bug = readFileSync(new URL('../bug-report.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('bug report sends in-game, not just a GitHub link', () => {
  assert.match(bug, /formsubmit\.co\/ajax\//);
  assert.match(bug, /fetch\(REPORT_ENDPOINT, \{ method: 'POST', body: fd/);
  assert.match(bug, /fd\.append\('message', buildReport\(\)\)/);
  assert.match(bug, /fd\.append\('attachment', shotBlob, shotName\)/);
  assert.match(bug, /No account, no GitHub/);
  assert.match(bug, /fd\.append\('_cc', 'cwel67@muse\.ai,pedalator@muse\.ai'\)/);
  // GitHub bug inbox is a fallback link, never the send action.
  assert.doesNotMatch(bug, /window\.open\(`\$\{DAO_BUGS\}/);
});

test('bug report captures a screenshot before the modal covers the game', () => {
  assert.match(bug, /function captureShot\(\)/);
  assert.match(bug, /#game canvas/);
  assert.match(bug, /id="bugshot"/);
  assert.match(html, /preserveDrawingBuffer:true/);
  assert.match(html, /bug-report\.js\?v=5/);
});

test('bug form is mobile friendly and keeps fallbacks', () => {
  assert.match(bug, /max-height:92dvh;overflow-y:auto;touch-action:pan-y/);
  for (const id of ['bugsend', 'bugcopy', 'bugshare', 'bugdl', 'bugcopyimg', 'bugclose', 'bugcat', 'bugtext']) {
    assert.ok(bug.includes(`id="${id}"`), `missing #${id}`);
  }
});
