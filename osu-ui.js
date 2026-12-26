// Rhythm song select, HUD and results layout helpers.
// Layout structure studied from the ppy/osu FOSS client (MIT licence):
// beatmap information panel, difficulty carousel on the right, mods along
// the bottom, score and accuracy top right, health top left, combo bottom
// left, and a results panel with grade, counts and accuracy. All artwork,
// names and code here are original to Snake 3D. No osu! assets, skins,
// beatmaps, music or branding are copied or redistributed.
export const RHYTHM_MODS=[
  {id:'EZ',label:'Easy'},{id:'NF',label:'No Fail'},
  {id:'HT',label:'Half Time'},{id:'HR',label:'Hard Rock'},
  {id:'DT',label:'Double Time'},{id:'HD',label:'Hidden'},
];
export function formatScore(score){
  return String(Math.max(0,Math.floor(score||0))).padStart(8,'0');
}
export function formatLength(ms){
  const s=Math.max(0,Math.round((ms||0)/1000));
  return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
}
export function difficultyStars(map){
  const d=map.difficulty||{};
  const density=(map.objects?.length||0)/Math.max(1,(map.durationMs||1000)/1000);
  const stars=.8+(d.ar||5)*.22+(d.od||5)*.18+(d.cs||4)*.12+density*.35;
  return Math.round(Math.min(10,Math.max(.5,stars))*100)/100;
}
export function songEntry(map,source='builtin',index=0){
  return {map,source,index,title:map.title||'Imported beatmap',
    version:map.version||'Normal',artist:map.meta?.Artist||'',
    creator:map.meta?.Creator||'Antler & Paw Labs',
    objects:map.objects?.length||0,length:formatLength(map.durationMs),
    stars:difficultyStars(map)};
}
export function filterSongs(entries,query=''){
  const q=String(query).trim().toLowerCase();
  if(!q)return [...entries];
  return entries.filter(e=>[e.title,e.version,e.artist,e.creator]
    .join(' ').toLowerCase().includes(q));
}
export function carouselOffset(index,selected){
  return index-selected;
}
export function resultRows(counts={}){
  return [
    {label:'300',value:counts.n300||0,className:'hit300'},
    {label:'100',value:counts.n100||0,className:'hit100'},
    {label:'50',value:counts.n50||0,className:'hit50'},
    {label:'Miss',value:counts.nMiss||0,className:'hitmiss'},
  ];
}
export function toggleMod(mods,mod){
  const next=new Set(mods);
  if(next.has(mod))next.delete(mod);
  else{
    if(mod==='DT')next.delete('HT');
    if(mod==='HT')next.delete('DT');
    if(mod==='HR')next.delete('EZ');
    if(mod==='EZ')next.delete('HR');
    next.add(mod);
  }
  return next;
}
