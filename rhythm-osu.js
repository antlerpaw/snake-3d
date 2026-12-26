// Snake Rhythm Circles mechanics, numbers verified against the osu! wiki
// judgement, approach rate, ScoreV1 and file format pages, and the ppy/osu
// FOSS source layout (osu.Game.Rulesets.Osu / Taiko, MIT licence, see
// docs/osu-mechanics.md). No code, assets, beatmaps, skins or music copied:
// formulas are factual mechanics, art and the built-in map are our own.
// Imported beatmaps and skins are user files, played locally, never uploaded
// or redistributed by the game.

export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

// osu! hit windows: GREAT 80-6*OD, OK 140-8*OD, MEH 200-10*OD (ms, half width)
export function hitWindows(od){return{great:80-6*od,ok:140-8*od,meh:200-10*od}}
export function judgeCircle(errorMs,od){
  const w=hitWindows(od),e=Math.abs(errorMs);
  if(e<=w.great)return{great:300,label:'300'};
  if(e<=w.ok)return{great:100,label:'100'};
  if(e<=w.meh)return{great:50,label:'50'};
  return{great:0,label:'MISS'};
}
// osu!taiko windows: GREAT 50-3*OD, OK piecewise, MISS piecewise
export function taikoWindows(od){
  return{great:50-3*od,
    ok:od<=5?120-8*od:110-6*od,
    miss:od<=5?135-8*od:120-5*od};
}
export function judgeTaiko(errorMs,od){
  const w=taikoWindows(od),e=Math.abs(errorMs);
  if(e<=w.great)return{great:300,label:'GREAT'};
  if(e<=w.ok)return{great:150,label:'OK'};
  return{great:0,label:'MISS'};
}
// Approach rate preempt and fade-in (full opacity at 2/3 of preempt)
export function preemptMs(ar){return ar<5?1200+120*(5-ar):1200-150*(ar-5)}
export function fadeInMs(ar){return preemptMs(ar)*2/3}
// Circle size radius in osu!pixels on the 512x384 playfield
export function circleRadius(cs){return 54.4-4.48*cs}
// Slider velocity: scoringDistance = 100 * SliderMultiplier * SV multiplier,
// velocity = scoringDistance / beatLength (osu!pixels per ms)
export function sliderVelocity(sliderMultiplier,svMultiplier,beatLength){
  return 100*sliderMultiplier*svMultiplier/beatLength;
}
export function sliderSpanMs(length,velocity){return length/velocity}
// Spinner: minimum spins per second by OD, required = seconds*sps + 0.5
export function spinnerSpinsPerSecond(od){return od<5?1.5+0.2*od:1.25+0.25*od}
export function spinnerRequired(od,durationMs){
  return durationMs/1000*spinnerSpinsPerSecond(od)+0.5;
}
export function spinnerJudge(spins,required){
  if(spins>=required)return 300;
  if(spins>=required-1)return 100;
  if(spins>=required*0.25)return 50;
  return 0;
}
// Accuracy: weighted hit values over maximum, slider/spinner count as objects
export function accuracy(counts){
  const total=counts.n300+counts.n100+counts.n50+counts.nMiss;
  if(!total)return 100;
  return (counts.n300*300+counts.n100*100+counts.n50*50)/(total*300)*100;
}
// ScoreV1: hit value scaled by combo and difficulty multiplier, tick 10,
// repeat and tail 30, spinner spin 100 and 1100 after completion.
export function difficultyMultiplier({hp,cs,od,objectCount,drainSeconds}){
  const density=clamp(objectCount/Math.max(1,drainSeconds)*8,0,16);
  return Math.round((hp+cs+od+density)/38*5);
}
export function scoreV1Hit(hitValue,comboBefore,diffMult){
  return Math.round(hitValue*(1+(comboBefore*diffMult)/25));
}

const COMBO_COLORS=['#EADDFF','#FFD8E4','#D7F0D0','#FFF3C4','#CFE4FF','#FFE0C2'];

// ---- .osu parser -------------------------------------------------------
export function parseOsu(text){
  const map={meta:{},difficulty:{hp:5,cs:4,od:5,ar:5,sliderMultiplier:1.4,sliderTickRate:1},
    timing:[],objects:[],audioFile:'',mode:0};
  let section='';
  for(const raw of String(text).split(/\r?\n/)){
    const line=raw.trim();
    if(!line||line.startsWith('//'))continue;
    if(line.startsWith('[')){section=line.slice(1,-1);continue}
    if(section==='General'||section==='Metadata'){
      const i=line.indexOf(':');if(i<0)continue;
      const k=line.slice(0,i).trim(),v=line.slice(i+1).trim();
      map.meta[k]=v;
      if(k==='AudioFilename')map.audioFile=v;
      if(k==='Mode')map.mode=+v||0;
    }else if(section==='Difficulty'){
      const i=line.indexOf(':');if(i<0)continue;
      const k=line.slice(0,i).trim(),v=parseFloat(line.slice(i+1));
      if(k==='HPDrainRate')map.difficulty.hp=v;
      if(k==='CircleSize')map.difficulty.cs=v;
      if(k==='OverallDifficulty')map.difficulty.od=v;
      if(k==='ApproachRate')map.difficulty.ar=v;
      if(k==='SliderMultiplier')map.difficulty.sliderMultiplier=v;
      if(k==='SliderTickRate')map.difficulty.sliderTickRate=v;
    }else if(section==='TimingPoints'){
      const p=line.split(',').map(Number);
      if(p.length>=2&&isFinite(p[0]))map.timing.push({time:p[0],beatLength:p[1],
        uninherited:p.length>6?p[6]===1:p[1]>0});
    }else if(section==='HitObjects'){
      const p=line.split(',');
      if(p.length<5)continue;
      const[x,y,time,type]=[+p[0],+p[1],+p[2],+p[3]];
      const obj={x,y,time,type,newCombo:!!(type&4),comboSkip:(type>>4)&7,
        kind:(type&2)?'slider':(type&8)?'spinner':'circle'};
      if(obj.kind==='slider'){
        const curve=(p[5]||'L').split('|');
        obj.curveType=curve[0];
        obj.points=[{x,y},...curve.slice(1).map(s=>{const[a,b]=s.split(':');return{x:+a,y:+b}})];
        obj.slides=Math.max(1,+p[6]||1);
        obj.length=+p[7]||0;
      }
      if(obj.kind==='spinner')obj.endTime=+p[5]||time+1000;
      map.objects.push(obj);
    }
  }
  map.objects.sort((a,b)=>a.time-b.time);
  finalizeMap(map);
  return map;
}

export function timingAt(map,time){
  let beatLength=500,sv=1;
  for(const tp of map.timing){
    if(tp.time>time)break;
    if(tp.uninherited&&tp.beatLength>0){beatLength=tp.beatLength;sv=1}
    else if(tp.beatLength<0)sv=100/-tp.beatLength;
  }
  return{beatLength,sv};
}

export function finalizeMap(map){
  const d=map.difficulty;
  let combo=0,color=0;
  for(const o of map.objects){
    if(o.newCombo||combo===0){combo=1;color=(color+(o.comboSkip||0)+ (map.objects.indexOf(o)?1:0))%COMBO_COLORS.length}
    else combo++;
    o.number=combo;o.color=COMBO_COLORS[color];
    if(o.kind==='slider'){
      const{beatLength,sv}=timingAt(map,o.time);
      o.velocity=sliderVelocity(d.sliderMultiplier,sv,beatLength);
      o.spanMs=sliderSpanMs(o.length,o.velocity);
      o.endTime=o.time+o.spanMs*o.slides;
      // ticks every beat/tickRate along each span, legacy 36ms tail guard
      o.ticks=[];
      const tickMs=beatLength/d.sliderTickRate;
      for(let s=0;s<o.slides;s++)
        for(let t=tickMs;t<o.spanMs-36;t+=tickMs)
          o.ticks.push({time:o.time+s*o.spanMs+t,span:s,frac:t/o.spanMs});
      o.repeats=[];for(let s=1;s<o.slides;s++)o.repeats.push(o.time+s*o.spanMs);
    }
    if(o.kind==='spinner')o.requiredSpins=spinnerRequired(d.od,o.endTime-o.time);
    if(!o.endTime)o.endTime=o.time;
  }
  map.durationMs=map.objects.length?Math.max(...map.objects.map(o=>o.endTime))+1000:0;
  map.title=[map.meta.Artist,map.meta.Title].filter(Boolean).join(' - ')||'Imported beatmap';
  map.version=map.meta.Version||'';
  return map;
}

// Our own built-in test map: 120 BPM, AR8 OD6 CS4, numbered combos, one
// slider with ticks and a repeat, one spinner. Original pattern and music.
export function builtinMap(){
  const objects=[];let t=1000;
  const spots=[[128,110],[256,80],[384,110],[384,240],[256,300],[128,240],
    [110,150],[200,110],[312,110],[402,150],[402,270],[312,320],[200,320],[110,270]];
  spots.forEach(([x,y],i)=>{
    objects.push({x,y,time:t,type:i%7===0?5:1,kind:'circle',newCombo:i%7===0});
    t+=500;
  });
  objects.push({x:110,y:270,time:t,type:6,kind:'slider',newCombo:true,curveType:'B',
    points:[{x:110,y:270},{x:200,y:150},{x:312,y:150},{x:402,y:270}],slides:2,length:420});
  t+=2000;
  [[402,120],[256,90],[110,120],[110,260],[256,310],[402,260]].forEach(([x,y],i)=>{
    objects.push({x,y,time:t,type:i===0?5:1,kind:'circle',newCombo:i===0});t+=500;
  });
  objects.push({x:256,y:192,time:t+500,type:12,kind:'spinner',newCombo:true,endTime:t+3500});
  const map={meta:{Artist:'Antler & Paw Labs',Title:'Snake Rhythm Circles (original)',Version:'Normal'},
    difficulty:{hp:5,cs:4,od:6,ar:8,sliderMultiplier:1.4,sliderTickRate:1},
    timing:[{time:0,beatLength:500,uninherited:true}],objects,audioFile:'',mode:0};
  return finalizeMap(map);
}

// ---- play state ---------------------------------------------------------
export function createRhythmState(map){
  return{map,objects:map.objects.map(o=>({...o,state:'pending',partsHit:0,
      partsTotal:o.kind==='slider'?2+(o.ticks?o.ticks.length:0)+(o.repeats?o.repeats.length:0):1,
      tickIdx:0,spins:0,lastAngle:null})),
    combo:0,maxCombo:0,score:0,counts:{n300:0,n100:0,n50:0,nMiss:0},
    hp:100,judge:'',judgeAt:-9999,bursts:[],cursor:{x:256,y:192},finished:false,
    diffMult:difficultyMultiplier({hp:map.difficulty.hp,cs:map.difficulty.cs,od:map.difficulty.od,
      objectCount:map.objects.length,drainSeconds:map.durationMs/1000})};
}
function award(st,value,time){
  if(value===300)st.counts.n300++;else if(value===100)st.counts.n100++;
  else if(value===50)st.counts.n50++;else st.counts.nMiss++;
  if(value>0){st.score+=scoreV1Hit(value,st.combo,st.diffMult);st.combo++;
    st.maxCombo=Math.max(st.maxCombo,st.combo);
    st.hp=clamp(st.hp+(value===300?2:value===100?1:.5),0,100);}
  else{st.combo=0;st.hp=clamp(st.hp-(2+st.map.difficulty.hp),0,100)}
  st.judge=value?String(value):'MISS';st.judgeAt=time;
  st.bursts.push({label:st.judge,at:time});
}
export function sliderBallAt(o,time){
  const span=clamp((time-o.time)/o.spanMs,0,o.slides);
  const idx=Math.min(o.slides-1,Math.floor(span));
  let frac=span-idx;if(idx%2===1)frac=1-frac;
  const pts=o.points,seg=Math.min(pts.length-2,Math.floor(frac*(pts.length-1)));
  const local=frac*(pts.length-1)-seg;
  return{x:pts[seg].x+(pts[seg+1].x-pts[seg].x)*local,
         y:pts[seg].y+(pts[seg+1].y-pts[seg].y)*local,frac};
}
// Tap in osu! playfield coordinates. Returns judgement label or ''.
export function rhythmTap(st,time,x,y){
  st.cursor={x,y};
  const d=st.map.difficulty,r=circleRadius(d.cs);
  for(const o of st.objects){
    if(o.state!=='pending')continue;
    if(time<o.time-hitWindows(d.od).meh)break;
    if(o.kind==='circle'||o.kind==='slider'){
      if(Math.hypot(x-o.x,y-o.y)<=r*1.15){
        const j=judgeCircle(time-o.time,d.od);
        if(o.kind==='circle'){o.state='done';award(st,j.great,time);return j.label}
        o.state='sliding';o.headHit=j.great>0;
        if(o.headHit){o.partsHit++;st.combo++;st.maxCombo=Math.max(st.maxCombo,st.combo)}
        else st.combo=0;
        st.judge=j.label;st.judgeAt=time;return j.label;
      }
    }
    if(o.kind==='spinner'&&time>=o.time&&time<=o.endTime)return 'SPIN';
  }
  return '';
}
export function rhythmMove(st,time,x,y,held){
  st.cursor={x,y};
  const d=st.map.difficulty,r=circleRadius(d.cs);
  for(const o of st.objects){
    if(o.state==='sliding'&&held){
      const ball=sliderBallAt(o,time);
      o.following=Math.hypot(x-ball.x,y-ball.y)<=r*2.4;
    }
    if(o.kind==='spinner'&&o.state==='pending'&&time>=o.time&&time<=o.endTime&&held){
      const ang=Math.atan2(y-192,x-256);
      if(o.lastAngle!==null){
        let delta=Math.abs(ang-o.lastAngle);
        if(delta>Math.PI)delta=2*Math.PI-delta;
        const before=Math.floor(o.spins);
        o.spins+=delta/(2*Math.PI);
        if(Math.floor(o.spins)>before)
          st.score+=o.spins>=o.requiredSpins?1100:100;
      }
      o.lastAngle=ang;
    }
  }
}
export function rhythmUpdate(st,time){
  const d=st.map.difficulty,w=hitWindows(d.od);
  for(const o of st.objects){
    if(o.state==='pending'&&o.kind==='circle'&&time>o.time+w.meh){
      o.state='done';award(st,0,time);
    }
    if(o.state==='pending'&&o.kind==='slider'&&time>o.time+w.meh){
      o.state='sliding';o.headHit=false;st.combo=0;
    }
    if(o.state==='sliding'){
      while(o.tickIdx<(o.ticks||[]).length&&time>=o.ticks[o.tickIdx].time){
        if(o.following){o.partsHit++;st.score+=10;st.combo++}else st.combo=0;
        o.tickIdx++;
      }
      for(const rt of o.repeats||[])
        if(!o['rep'+rt]&&time>=rt){o['rep'+rt]=1;
          if(o.following){o.partsHit++;st.score+=30;st.combo++}else st.combo=0}
      if(time>=o.endTime){
        if(o.following){o.partsHit++;st.score+=30}
        o.state='done';
        const ratio=o.partsHit/o.partsTotal;
        award(st,ratio>=1?300:ratio>=.5?100:o.partsHit>0?50:0,time);
      }
    }
    if(o.kind==='spinner'&&o.state==='pending'&&time>=o.endTime){
      o.state='done';award(st,spinnerJudge(o.spins,o.requiredSpins),time);
    }
  }
  st.bursts=st.bursts.filter(b=>time-b.at<700);
  st.finished=st.objects.every(o=>o.state==='done');
  return st;
}

// ---- .osz / .osk zip import (user files only, local) -------------------
export async function unzipEntries(buffer){
  const view=new DataView(buffer),bytes=new Uint8Array(buffer);
  let eocd=-1;
  for(let i=bytes.length-22;i>=0;i--)
    if(view.getUint32(i,true)===0x06054b50){eocd=i;break}
  if(eocd<0)throw new Error('Not a zip archive (.osz/.osk)');
  const count=view.getUint16(eocd+10,true);
  let off=view.getUint32(eocd+16,true);
  const entries=[];
  for(let n=0;n<count;n++){
    if(view.getUint32(off,true)!==0x02014b50)break;
    const method=view.getUint16(off+10,true);
    const compSize=view.getUint32(off+20,true);
    const nameLen=view.getUint16(off+28,true);
    const extraLen=view.getUint16(off+30,true);
    const commentLen=view.getUint16(off+32,true);
    const localOff=view.getUint32(off+42,true);
    const name=new TextDecoder().decode(bytes.slice(off+46,off+46+nameLen));
    const lNameLen=view.getUint16(localOff+26,true);
    const lExtraLen=view.getUint16(localOff+28,true);
    const dataStart=localOff+30+lNameLen+lExtraLen;
    const comp=bytes.slice(dataStart,dataStart+compSize);
    entries.push({name,method,comp});
    off+=46+nameLen+extraLen+commentLen;
  }
  for(const e of entries){
    if(e.method===0)e.data=e.comp;
    else if(e.method===8){
      const stream=new Blob([e.comp]).stream()
        .pipeThrough(new DecompressionStream('deflate-raw'));
      e.data=new Uint8Array(await new Response(stream).arrayBuffer());
    }else e.data=new Uint8Array();
    delete e.comp;
  }
  return entries;
}
export function parseSkinIni(text){
  const skin={name:'Imported skin',comboColors:[],cursorColor:null};
  for(const raw of String(text).split(/\r?\n/)){
    const line=raw.trim(),i=line.indexOf(':');
    if(i<0)continue;
    const k=line.slice(0,i).trim(),v=line.slice(i+1).trim();
    if(k==='Name')skin.name=v;
    if(/^Combo\d+$/.test(k)){
      const[r,g,b]=v.split(',').map(Number);
      if([r,g,b].every(isFinite))skin.comboColors.push(
        '#'+[r,g,b].map(n=>clamp(n,0,255).toString(16).padStart(2,'0')).join(''));
    }
  }
  return skin;
}
export function beatmapsetId(input){
  const s=String(input||'').trim();
  const m=s.match(/beatmapsets\/(\d+)/)||s.match(/^(\d+)$/);
  return m?m[1]:null;
}
