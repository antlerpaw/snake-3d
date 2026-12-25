// Mode search index (Antler & Paw Labs).
// The catalog holds thousands of handcrafted modes; lowercasing every label,
// id and description on each keystroke was the menu's hot path. Build the
// lowercase index once, then rank hits: exact id, id/label prefix, label
// substring, description substring. Pure functions, unit-tested.
export function buildSearchIndex(modes, descriptions = {}) {
  return Object.entries(modes).map(([id, label]) => ({
    id,
    label,
    idLower: id.toLowerCase(),
    labelLower: String(label).toLowerCase(),
    descLower: String(descriptions[id] || '').toLowerCase(),
  }));
}

function rankOf(entry, q) {
  if (entry.idLower === q) return 0;
  if (entry.idLower.startsWith(q) || entry.labelLower.startsWith(q)) return 1;
  if (entry.labelLower.includes(q) || entry.idLower.includes(q)) return 2;
  if (entry.descLower.includes(q)) return 3;
  return -1;
}

export function searchModes(index, query, limit = 96) {
  const q = String(query || '').toLowerCase().trim();
  if (q.length < 2) return [];
  const hits = [];
  for (const entry of index) {
    const rank = rankOf(entry, q);
    if (rank >= 0) hits.push([rank, entry]);
  }
  hits.sort((a, b) => a[0] - b[0]);
  return hits.slice(0, limit).map(([, entry]) => entry);
}
