import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('browse all modes is paginated at 24 per page', () => {
  assert.match(html, /const PAGE_SIZE=24/);
  for (const id of ['modepager','pageprev','pagenext','pageinfo','pagejump','pagego','browsefilter','motdbtn']) {
    assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
  }
  assert.match(html, /Page \$\{browsePage\+1\} of/);
});

test('browse covers every mode, not just featured', () => {
  assert.match(html, /const ALL_MODE_IDS=Object\.keys\(MODES\)/);
  assert.match(html, /browseFilter==='handcrafted'/);
  assert.match(html, /ids\.slice\(browsePage\*PAGE_SIZE/);
});

test('new era handcrafted is a separate temporary category', () => {
  assert.match(html, /value="new-era"/);
  assert.match(html, /New era handcrafted \(per-mode files\)/);
  assert.match(html, /browseFilter==='new-era'/);
  assert.match(html, /NEW ERA/);
  assert.match(html, /value="all"/);
});
