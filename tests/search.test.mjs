import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildSearchIndex,searchModes} from '../snake-search.js';
import {HANDCRAFTED_MODES} from '../modes-handcrafted.js';

const modes={classic:'🌿 Classic','hc-005001-midnight-sleigh-route':'🎄 Midnight Sleigh Route',
  'sleigh-bells':'🔔 Sleigh Bells','foggy':'🌫️ Foggy Forest'};
const desc={classic:'Eat apples.','hc-005001-midnight-sleigh-route':'Deliver before dawn.',
  'sleigh-bells':'Ring them.','foggy':'A sleigh passed here once.'};
const index=buildSearchIndex(modes,desc);

test('search ranks exact id, then prefix, then label, then description',()=>{
  assert.equal(searchModes(index,'classic')[0].id,'classic');
  const hits=searchModes(index,'sleigh').map(h=>h.id);
  assert.ok(hits.indexOf('sleigh-bells')<hits.indexOf('hc-005001-midnight-sleigh-route'),hits.join(','));
  assert.ok(hits.indexOf('hc-005001-midnight-sleigh-route')<hits.indexOf('foggy'),hits.join(','));
});

test('search ignores one-letter queries and respects the limit',()=>{
  assert.deepEqual(searchModes(index,'s'),[]);
  assert.deepEqual(searchModes(index,'  '),[]);
  assert.equal(searchModes(index,'sleigh',2).length,2);
});

test('search covers the whole handcrafted catalog fast enough for typing',()=>{
  const big=buildSearchIndex(Object.fromEntries(
    Object.entries(HANDCRAFTED_MODES).map(([id,c])=>[id,c.label])),
    Object.fromEntries(Object.entries(HANDCRAFTED_MODES).map(([id,c])=>[id,c.desc])));
  assert.ok(big.length>=5120);
  const t0=performance.now();
  const hits=searchModes(big,'midnight sleigh');
  assert.ok(hits.some(h=>h.id==='hc-005001-midnight-sleigh-route'));
  assert.ok(performance.now()-t0<250,'search over full catalog stays snappy');
});

test('index.html uses the search index instead of rescanning descriptions',()=>{
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(html.includes("./snake-search.js"));
  assert.ok(html.includes('buildSearchIndex(MODES,LOCAL_DESC)'));
  assert.ok(html.includes('searchModes(SEARCH_INDEX,browseQuery,100000)'));
});
