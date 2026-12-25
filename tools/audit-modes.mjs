// Audit: do handcrafted modes actually differ in gameplay, or only in
// description / one number? Run: node tools/audit-modes.mjs
import { HANDCRAFTED_PACKS, HANDCRAFTED_MODES } from '../modes-handcrafted.js';
import { deriveDNA, dimensionList, obstacleCells } from '../mode-dna.js';

const rows = HANDCRAFTED_PACKS.flat();
const sig = r => r.slice(3).join('|');
const bySig = new Map();
for (const r of rows) bySig.set(sig(r), [...(bySig.get(sig(r)) || []), r[0]]);
const dupGroups = [...bySig.values()].filter(g => g.length > 1);
console.log(`handcrafted pack modes: ${rows.length}`);
console.log(`unique authored mechanic signatures: ${bySig.size}`);
console.log(`modes sharing a signature with another mode: ${dupGroups.reduce((a, g) => a + g.length, 0)} in ${dupGroups.length} groups (max ${Math.max(...dupGroups.map(g => g.length))})`);
console.log('  -> those now still differ by seeded layout, apple sequence and hazard spawns (mode-dna.js)');

let minDims = 99, dimHist = new Map(), layouts = new Map(), hazards = new Map();
for (const [id, c] of Object.entries(HANDCRAFTED_MODES)) {
  const dna = deriveDNA(id, c);
  const dims = dimensionList(id, c, dna).length;
  minDims = Math.min(minDims, dims);
  dimHist.set(dims, (dimHist.get(dims) || 0) + 1);
  layouts.set(dna.layout, (layouts.get(dna.layout) || 0) + 1);
  if (dna.hazard) hazards.set(dna.hazard, (hazards.get(dna.hazard) || 0) + 1);
}
console.log(`gameplay dimensions vs classic: min ${minDims}, distribution ${[...dimHist].sort((a, b) => a[0] - b[0]).map(([k, v]) => k + ':' + v).join(' ')}`);
console.log(`layouts: ${[...layouts].map(([k, v]) => k + ':' + v).join(' ')}`);
console.log(`hazard kinds (engine behaviour): ${[...hazards].map(([k, v]) => k + ':' + v).join(' ')}`);
console.log(`target without timer (was ignored, now honoured): ${rows.filter(r => r[10] && !r[9]).length}`);

// Duplicate-signature modes must still get different boards.
let sameBoard = 0, checked = 0;
for (const g of dupGroups.slice(0, 200)) {
  const boards = g.map(id => obstacleCells(id, HANDCRAFTED_MODES[id], 21, [{ x: 5, z: 10 }]).map(c => c.x + ',' + c.z).sort().join(' '));
  checked += g.length;
  if (new Set(boards).size < boards.length && (HANDCRAFTED_MODES[g[0]].obstacles || 0) > 0) sameBoard++;
}
console.log(`duplicate-signature groups sampled: ${Math.min(200, dupGroups.length)}, identical boards among them: ${sameBoard}`);
if (minDims < 6) { console.error('FAIL: a mode differs from classic in fewer than 6 gameplay dimensions'); process.exit(1); }
console.log('OK: every handcrafted mode differs from classic in at least 6 gameplay dimensions');
