// Snake 3D meta layer: leaderboards, daily challenge, achievements, sharing.
// Pure helpers (storage injectable) so they can be unit-tested in Node.

export const ACHIEVEMENTS = [
  {id:'first-apple', icon:'🍎', name:'First Bite', desc:'Eat your first apple'},
  {id:'score-10', icon:'🔟', name:'Double Digits', desc:'Score 10 in one run'},
  {id:'score-25', icon:'🦌', name:'Deer Hunter', desc:'Score 25 in one run'},
  {id:'score-50', icon:'👑', name:'Snake Royalty', desc:'Score 50 in one run'},
  {id:'length-20', icon:'🐍', name:'Long Boi', desc:'Reach length 20'},
  {id:'combo-x3', icon:'🔥', name:'Combo Master', desc:'Hit a x3 combo'},
  {id:'golden', icon:'🦴', name:'Bone Collector', desc:'Eat a golden bone'},
  {id:'boss-win', icon:'🏆', name:'Boss Slayer', desc:'Defeat the boss deer'},
  {id:'daily', icon:'📅', name:'Daily Driver', desc:'Play a daily challenge'},
  {id:'explorer-5', icon:'🧭', name:'Mode Explorer', desc:'Play 5 different modes'},
  {id:'explorer-25', icon:'🗺️', name:'Mode Cartographer', desc:'Play 25 different modes'},
  {id:'new-best', icon:'⭐', name:'New Personal Best', desc:'Beat your own high score'},
];

export function hashSeed(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function mulberry32(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
export function dailyChallenge(dateStr, modeIds){
  const seed = hashSeed('snake3d-daily:' + dateStr);
  const rng = mulberry32(seed);
  const modeId = modeIds[Math.floor(rng() * modeIds.length)];
  return {date: dateStr, seed, modeId};
}
export function todayUTC(now = new Date()){
  return now.toISOString().slice(0,10);
}

const SCORES_KEY = 'snake3d.scores.v1';
const ACH_KEY = 'snake3d.achievements.v1';
const PLAYED_KEY = 'snake3d.playedModes.v1';

function readJSON(storage, key, fallback){
  try{ const v = storage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch(e){ return fallback; }
}
function writeJSON(storage, key, value){
  try{ storage.setItem(key, JSON.stringify(value)); }catch(e){}
}

export function getScores(storage, board){
  const all = readJSON(storage, SCORES_KEY, {});
  return Array.isArray(all[board]) ? all[board] : [];
}
export function bestScore(storage, board){
  const s = getScores(storage, board);
  return s.length ? s[0].score : 0;
}
// Records a run, returns {rank (1-based, 0 = off board), isBest, scores}
export function recordScore(storage, board, entry, limit = 5){
  const all = readJSON(storage, SCORES_KEY, {});
  const prevBest = (all[board] && all[board][0]) ? all[board][0].score : 0;
  const list = [...(all[board] || []), entry]
    .sort((a,b) => b.score - a.score || b.length - a.length)
    .slice(0, limit);
  all[board] = list;
  writeJSON(storage, SCORES_KEY, all);
  const rank = list.indexOf(entry) + 1;
  return {rank, isBest: entry.score > prevBest && prevBest > 0, scores: list};
}

export function getUnlocked(storage){
  return readJSON(storage, ACH_KEY, {});
}
export function unlock(storage, id, when = new Date().toISOString()){
  const all = getUnlocked(storage);
  if(all[id]) return false;
  all[id] = when;
  writeJSON(storage, ACH_KEY, all);
  return true;
}
export function markModePlayed(storage, modeId){
  const played = readJSON(storage, PLAYED_KEY, []);
  if(!played.includes(modeId)){ played.push(modeId); writeJSON(storage, PLAYED_KEY, played); }
  return played.length;
}

export function shareText({score, length, modeLabel, daily, url}){
  const what = daily ? `the ${daily} daily challenge (${modeLabel})` : modeLabel;
  return `🐍 I scored ${score} (length ${length}) in ${what} on Snake 3D by Antler & Paw Labs! Beat that: ${url}`;
}
