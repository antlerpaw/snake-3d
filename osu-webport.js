// Standalone rhythm web port helpers. Layout and mechanics numbers studied
// from ppy/osu FOSS (MIT) and osu wiki. Original code and assets only.
export const PORT_SETTINGS_KEY='snake-osu-port-settings';
export const PORT_SCORES_KEY='snake-osu-port-scores';
export function defaultPortSettings(){return{offsetMs:0,volume:.8,cursor:'snake',key1:'KeyZ',key2:'KeyX',donKey:'KeyF',katKey:'KeyJ',backgroundDim:.7}}
export function normalizePortSettings(raw={}){const d=defaultPortSettings();return{...d,...raw,
 offsetMs:Math.max(-500,Math.min(500,Number(raw.offsetMs??d.offsetMs)||0)),
 volume:Math.max(0,Math.min(1,Number(raw.volume??d.volume))),
 backgroundDim:Math.max(0,Math.min(1,Number(raw.backgroundDim??d.backgroundDim))),
 cursor:raw.cursor==='pure'?'pure':'snake'}}
export function scoreKey(map,mods=[]){return [map?.title||'map',map?.version||'Normal',[...mods].sort().join('')].join('|')}
export function addLocalScore(list,entry,limit=10){return [...(list||[]),entry].sort((a,b)=>b.score-a.score).slice(0,limit)}
export function editorObject(kind,x,y,time,endTime){return{kind,x:Math.round(x),y:Math.round(y),time:Math.round(time),endTime:endTime?Math.round(endTime):undefined}}
export function exportOsu({title='Snake Port Edit',artist='Antler and Paw Labs',creator='cwel',version='Normal',bpm=120,objects=[]}={}){
 const beat=Math.round(60000/bpm);const lines=['osu file format v14','','[General]','AudioFilename: ','Mode: 0','','[Metadata]',
 `Title:${title}`,`Artist:${artist}`,`Creator:${creator}`,`Version:${version}`,'','[Difficulty]','HPDrainRate:5','CircleSize:4','OverallDifficulty:6','ApproachRate:8','SliderMultiplier:1.4','SliderTickRate:1','','[TimingPoints]',`0,${beat},4,1,0,80,1,0`,'','[HitObjects]'];
 for(const o of [...objects].sort((a,b)=>a.time-b.time)){
  if(o.kind==='slider')lines.push(`${o.x},${o.y},${o.time},2,0,L|${Math.min(512,o.x+120)}:${o.y},1,120`);
  else if(o.kind==='spinner')lines.push(`256,192,${o.time},8,0,${o.endTime||o.time+2000}`);
  else lines.push(`${o.x},${o.y},${o.time},1,0`);
 }
 return lines.join('\n')+'\n';
}
export function taikoNotes(map){return (map.objects||[]).map((o,i)=>({time:o.time,kat:i%3===2,hit:false,missed:false}))}
