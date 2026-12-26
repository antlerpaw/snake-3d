// Snake Rhythm Circles mechanics, ported from the osu! ruleset numbers:
// osu! wiki judgement / approach rate / ScoreV1 / file format pages and the
// ppy/osu FOSS source (MIT licence, see docs/osu-mechanics.md). Formulas are
// factual mechanics; no code, assets, beatmaps, skins or music are copied.
// The snake head is the cursor on a true 3D stage: tap judges timing when
// the head is on a circle, the body follows sliders, coiling spins spinners.
// Imported beatmaps and skins are user files, played locally, never uploaded
// or redistributed by the game.

export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const lerp=(a,b,t)=>a+(b-a)*t;

// ---- core osu! formulas -------------------------------------------------
// Hit windows (half width, ms): 300 = 80-6*OD, 100 = 140-8*OD, 50 = 200-10*OD
export function hitWindows(od){return{great:80-6*od,ok:140-8*od,meh:200-10*od}}
export function judgeCircle(errorMs,od){
  const w=hitWindows(od),e=Math.abs(errorMs);
  if(e<=w.great)return{great:300,label:'300'};
  if(e<=w.ok)return{great:100,label:'100'};
  if(e<=w.meh)return{great:50,label:'50'};
  return{great:0,label:'MISS'};
}
// osu!taiko windows: GREAT 50-3*OD, OK and MISS piecewise
export function taikoWindows(od){
  return{great:50-3*od,ok:od<=5?120-8*od:110-6*od,miss:od<=5?135-8*od:120-5*od};
}
export function judgeTaiko(errorMs,od){
  const w=taikoWindows(od),e=Math.abs(errorMs);
  if(e<=w.great)return{great:300,label:'GREAT'};
  if(e<=w.ok)return{great:150,label:'OK'};
  return{great:0,label:'MISS'};
}
// Approach rate: preempt (approach circle lifetime) and fade-in time.
// Full opacity is reached at 2/3 of preempt; approach shrinks 3x to 1x.
export function preemptMs(ar){return ar<5?1200+120*(5-ar):1200-150*(ar-5)}
export function fadeInMs(ar){return preemptMs(ar)*2/3}
export function arFromPreempt(ms){return ms>1200?5-(ms-1200)/120:5+(1200-ms)/150}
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
export function accuracy(counts){
  const total=counts.n300+counts.n100+counts.n50+counts.nMiss;
  if(!total)return 100;
  return (counts.n300*300+counts.n100*100+counts.n50*50)/(total*300)*100;
}
export function gradeFor(counts){
  const acc=accuracy(counts),total=counts.n300+counts.n100+counts.n50+counts.nMiss;
  if(!total)return'D';
  if(acc===100)return'SS';
  if(counts.nMiss===0&&counts.n300/total>=.9&&counts.n50/total<=.01)return'S';
  if((counts.n300/total>=.8&&counts.nMiss===0)||counts.n300/total>=.9)return'A';
  if((counts.n300/total>=.7&&counts.nMiss===0)||counts.n300/total>=.8)return'B';
  if(counts.n300/total>=.6)return'C';
  return'D';
}
// ScoreV1: hit value scaled by combo and difficulty multiplier, tick 10,
// repeat and tail 30, spinner spin 100 and 1100 after completion.
export function difficultyMultiplier({hp,cs,od,objectCount,drainSeconds}){
  const density=clamp(objectCount/Math.max(1,drainSeconds)*8,0,16);
  return Math.round((hp+cs+od+density)/38*5);
}
export function scoreV1Hit(hitValue,comboBefore,diffMult,modMult=1){
  return Math.round(hitValue*(1+(Math.max(0,comboBefore-1)*diffMult*modMult)/25));
}

// ---- mods ---------------------------------------------------------------
export const MODS={
  EZ:{name:'Easy',score:.5},NF:{name:'No Fail',score:.5},
  HT:{name:'Half Time',score:.3,speed:.75},HR:{name:'Hard Rock',score:1.06},
  DT:{name:'Double Time',score:1.12,speed:1.5},HD:{name:'Hidden',score:1.06},
};
// Effective difficulty after mods, the way osu! applies them: HR/EZ scale
// the difficulty values first, then DT/HT scale time, which moves AR and OD
// through the preempt and hit-window formulas.
export function applyMods(difficulty,mods=[]){
  const set=new Set(mods);
  let{hp,cs,od,ar}=difficulty;
  if(set.has('HR')){cs=Math.min(10,cs*1.3);ar=Math.min(10,ar*1.4);
    od=Math.min(10,od*1.4);hp=Math.min(10,hp*1.4)}
  if(set.has('EZ')){cs/=2;ar/=2;od/=2;hp/=2}
  const speed=set.has('DT')?1.5:set.has('HT')?.75:1;
  if(speed!==1){
    ar=clamp(arFromPreempt(preemptMs(ar)/speed),0,11);
    od=clamp((80-hitWindows(od).great/speed)/6,0,11);
  }
  let scoreMultiplier=1;
  for(const m of set)if(MODS[m])scoreMultiplier*=MODS[m].score;
  return{...difficulty,hp,cs,od,ar,speed,scoreMultiplier,
    mods:[...set],noFail:set.has('NF'),hidden:set.has('HD')};
}

// ---- slider curve geometry ----------------------------------------------
// Real osu! slider paths: B bezier (duplicate anchor = red anchor splitting
// segments), C catmull-rom, P perfect circle arc through 3 points, L linear.
// The path is sampled and arc-length parameterised, then trimmed or extended
// to the declared pixel length, exactly like the game does.
function bezierPoint(pts,t){
  const p=pts.map(q=>({...q}));
  for(let n=p.length-1;n>0;n--)
    for(let i=0;i<n;i++){p[i].x=lerp(p[i].x,p[i+1].x,t);p[i].y=lerp(p[i].y,p[i+1].y,t)}
  return p[0];
}
function catmullPoint(p0,p1,p2,p3,t){
  const t2=t*t,t3=t2*t;
  const f=(a,b,c,d)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3);
  return{x:f(p0.x,p1.x,p2.x,p3.x),y:f(p0.y,p1.y,p2.y,p3.y)};
}
function perfectArcPoints(pts){
  if(pts.length!==3)return null;
  const[a,b,c]=pts;
  const d=2*(a.x*(b.y-c.y)+b.x*(c.y-a.y)+c.x*(a.y-b.y));
  if(Math.abs(d)<1e-6)return null;
  const ux=((a.x*a.x+a.y*a.y)*(b.y-c.y)+(b.x*b.x+b.y*b.y)*(c.y-a.y)
    +(c.x*c.x+c.y*c.y)*(a.y-b.y))/d;
  const uy=((a.x*a.x+a.y*a.y)*(c.x-b.x)+(b.x*b.x+b.y*b.y)*(a.x-c.x)
    +(c.x*c.x+c.y*c.y)*(b.x-a.x))/d;
  const r=Math.hypot(a.x-ux,a.y-uy);
  let a0=Math.atan2(a.y-uy,a.x-ux),a1=Math.atan2(b.y-uy,b.x-ux),
      a2=Math.atan2(c.y-uy,c.x-ux);
  // walk from a through b to c in whichever direction passes b
  const norm=x=>((x%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
  let sweep=norm(a2-a0),mid=norm(a1-a0);
  if(mid>sweep){sweep=-(2*Math.PI-sweep)}
  const steps=Math.max(16,Math.ceil(Math.abs(sweep)*r/4)),out=[];
  for(let i=0;i<=steps;i++){const ang=a0+sweep*i/steps;
    out.push({x:ux+Math.cos(ang)*r,y:uy+Math.sin(ang)*r})}
  return out;
}
export function sliderCurvePoints(points,curveType,length){
  let raw=[];
  if(curveType==='P')raw=perfectArcPoints(points)||[];
  if(!raw.length&&curveType==='B'){
    // split into bezier segments at duplicate (red) anchors
    const segments=[[]];
    for(const p of points){
      const seg=segments[segments.length-1];
      if(seg.length&&seg[seg.length-1].x===p.x&&seg[seg.length-1].y===p.y){
        segments.push([{...p}]);continue;
      }
      seg.push(p);
    }
    for(const seg of segments){
      if(seg.length<2){raw.push({...seg[0]});continue}
      const steps=Math.max(16,seg.length*16);
      for(let i=raw.length?1:0;i<=steps;i++)raw.push(bezierPoint(seg,i/steps));
    }
  }else if(!raw.length&&curveType==='C'){
    const pts=[points[0],...points,points[points.length-1]];
    for(let i=1;i<pts.length-2;i++)
      for(let j=i===1?0:1;j<=24;j++)
        raw.push(catmullPoint(pts[i-1],pts[i],pts[i+1],pts[i+2],j/24));
  }else if(!raw.length){
    raw=points.map(p=>({...p}));
  }
  if(raw.length<2)raw=[{...points[0]},{...points[0]}];
  // arc-length table, trimmed/extended to the declared length
  const cum=[0];
  for(let i=1;i<raw.length;i++)
    cum.push(cum[i-1]+Math.hypot(raw[i].x-raw[i-1].x,raw[i].y-raw[i-1].y));
  const total=cum[cum.length-1];
  const target=length>0?length:total;
  const at=dist=>{
    if(dist<=0)return{...raw[0]};
    if(dist>=total){
      const a=raw[raw.length-2],b=raw[raw.length-1];
      const seg=Math.max(1e-6,Math.hypot(b.x-a.x,b.y-a.y));
      const extra=dist-total;
      return{x:b.x+(b.x-a.x)/seg*extra,y:b.y+(b.y-a.y)/seg*extra};
    }
    let lo=0,hi=cum.length-1;
    while(lo<hi){const mid=(lo+hi)>>1;if(cum[mid]<dist)lo=mid+1;else hi=mid}
    const i=Math.max(1,lo),seg=Math.max(1e-6,cum[i]-cum[i-1]);
    const t=(dist-cum[i-1])/seg;
    return{x:lerp(raw[i-1].x,raw[i].x,t),y:lerp(raw[i-1].y,raw[i].y,t)};
  };
  const samples=[],step=4;
  for(let d=0;d<target;d+=step)samples.push(at(d));
  samples.push(at(target));
  return{points:samples,length:target,rawLength:total,at};
}
export function sliderPointAt(o,frac){
  const curve=o.curve||(o.curve=sliderCurvePoints(o.points,o.curveType,o.length));
  return curve.at(clamp(frac,0,1)*curve.length);
}
export function sliderBallAt(o,time){
  const span=clamp((time-o.time)/o.spanMs,0,o.slides);
  const idx=Math.min(o.slides-1,Math.floor(span));
  let frac=span-idx;if(idx%2===1)frac=1-frac;
  const p=sliderPointAt(o,frac);
  return{x:p.x,y:p.y,frac,span:idx};
}
// Follow points between two objects, spaced like osu! (every 32px of travel,
// fading in over the gap). Used by the 3D stage as small chevron dots.
export function followPointsBetween(a,b){
  const from=a.kind==='slider'?sliderPointAt(a,a.slides%2?1:0):a;
  const dist=Math.hypot(b.x-from.x,b.y-from.y);
  const count=Math.floor(dist/32);
  const out=[];
  for(let i=1;i<=count;i++){
    const t=i/(count+1);
    out.push({x:lerp(from.x,b.x,t),y:lerp(from.y,b.y,t),
      time:lerp(a.endTime,b.time,t)});
  }
  return out;
}

const COMBO_COLORS=['#FF5D8F','#4FC3F7','#69F0AE','#FFD23F','#B388FF','#FF8A65'];
export{COMBO_COLORS};

// ---- .osu parser ---------------------------------------------------------
export function parseOsu(text){
  const map={meta:{},difficulty:{hp:5,cs:4,od:5,ar:null,sliderMultiplier:1.4,sliderTickRate:1},
    timing:[],objects:[],breaks:[],comboColors:[],audioFile:'',mode:0,
    audioLeadIn:0,previewTime:-1,stackLeniency:.7,countdown:1};
  let section='';
  for(const raw of String(text).split(/\r?\n/)){
    const line=raw.trim();
    if(!line||line.startsWith('//'))continue;
    if(line.startsWith('[')){section=line.slice(1,-1);continue}
    if(section==='General'||section==='Metadata'||section==='Editor'){
      const i=line.indexOf(':');if(i<0)continue;
      const k=line.slice(0,i).trim(),v=line.slice(i+1).trim();
      map.meta[k]=v;
      if(k==='AudioFilename')map.audioFile=v;
      if(k==='Mode')map.mode=+v||0;
      if(k==='AudioLeadIn')map.audioLeadIn=+v||0;
      if(k==='PreviewTime')map.previewTime=+v;
      if(k==='StackLeniency')map.stackLeniency=parseFloat(v);
      if(k==='Countdown')map.countdown=+v;
    }else if(section==='Difficulty'){
      const i=line.indexOf(':');if(i<0)continue;
      const k=line.slice(0,i).trim(),v=parseFloat(line.slice(i+1));
      if(k==='HPDrainRate')map.difficulty.hp=v;
      if(k==='CircleSize')map.difficulty.cs=v;
      if(k==='OverallDifficulty')map.difficulty.od=v;
      if(k==='ApproachRate')map.difficulty.ar=v;
      if(k==='SliderMultiplier')map.difficulty.sliderMultiplier=v;
      if(k==='SliderTickRate')map.difficulty.sliderTickRate=v;
    }else if(section==='Colours'){
      const m=line.match(/^Combo(\d+)\s*:\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
      if(m)map.comboColors[+m[1]-1]='#'+[m[2],m[3],m[4]]
        .map(n=>clamp(+n,0,255).toString(16).padStart(2,'0')).join('');
    }else if(section==='Events'){
      const p=line.split(',');
      if(p[0]==='2'&&p.length>=3)map.breaks.push({start:+p[1],end:+p[2]});
    }else if(section==='TimingPoints'){
      const p=line.split(',').map(Number);
      if(p.length>=2&&isFinite(p[0]))map.timing.push({time:p[0],beatLength:p[1],
        meter:p[2]||4,sampleSet:p[3]||0,sampleIndex:p[4]||0,volume:p[5]||100,
        uninherited:p.length>6?p[6]===1:p[1]>0,kiai:!!(p[7]&1)});
    }else if(section==='HitObjects'){
      const p=line.split(',');
      if(p.length<5)continue;
      const[x,y,time,type]=[+p[0],+p[1],+p[2],+p[3]];
      const obj={x,y,time,type,newCombo:!!(type&4),comboSkip:(type>>4)&7,
        hitSound:+p[4]||0,
        kind:(type&2)?'slider':(type&8)?'spinner':'circle'};
      if(obj.kind==='slider'){
        const curve=(p[5]||'L').split('|');
        obj.curveType=curve[0];
        obj.points=[{x,y},...curve.slice(1).map(s=>{const[a,b]=s.split(':');
          return{x:+a,y:+b}})];
        obj.slides=Math.max(1,+p[6]||1);
        obj.length=+p[7]||0;
        obj.edgeSounds=(p[8]||'').split('|').map(Number);
      }
      if(obj.kind==='spinner')obj.endTime=+p[5]||time+1000;
      map.objects.push(obj);
    }
  }
  if(map.difficulty.ar===null||!isFinite(map.difficulty.ar))
    map.difficulty.ar=map.difficulty.od; // old maps: AR defaults to OD
  map.comboColors=map.comboColors.filter(Boolean);
  map.objects.sort((a,b)=>a.time-b.time);
  map.timing.sort((a,b)=>a.time-b.time);
  finalizeMap(map);
  return map;
}

export function timingAt(map,time){
  let beatLength=500,sv=1,kiai=false;
  for(const tp of map.timing){
    if(tp.time>time)break;
    if(tp.uninherited&&tp.beatLength>0){beatLength=tp.beatLength;sv=1}
    else if(tp.beatLength<0)sv=100/-tp.beatLength;
    kiai=tp.kiai;
  }
  return{beatLength,sv,kiai};
}
export function isBreak(map,time){
  return map.breaks.some(b=>time>=b.start&&time<=b.end);
}
// Lead-in before song time 0: AudioLeadIn, and enough room for the
// countdown (3 beats, scaled by the Countdown setting) before object one.
export function leadInMs(map){
  if(!map.objects.length)return 1000;
  const first=map.objects[0].time;
  const beat=timingAt(map,first).beatLength;
  const countdownBeats=map.countdown===0?0:map.countdown===2?8:map.countdown===3?2:4;
  return Math.max(map.audioLeadIn||0,Math.max(0,countdownBeats*beat-first),600);
}

// Stacking: objects landing on (nearly) the same spot within one preempt
// window offset up-left by stackHeight * 6.4 * scale, scale from CS.
export function stackOffset(cs){return-3.2*(1-.7*(cs-5)/5)} // -6.4 * scale, scale=(1-.7*(CS-5)/5)/2
export function applyStacking(map){
  const pre=preemptMs(map.difficulty.ar)*(map.stackLeniency??.7);
  const off=stackOffset(map.difficulty.cs);
  const objs=map.objects;
  for(const o of objs){o.stackHeight=0;o.baseX=o.x;o.baseY=o.y}
  for(let i=objs.length-1;i>=0;i--){
    const o=objs[i];
    if(o.kind==='spinner')continue;
    for(let j=i+1;j<objs.length;j++){
      const n=objs[j];
      if(n.time-o.endTime>pre)break;
      if(n.kind==='spinner')continue;
      const end=o.kind==='slider'?sliderPointAt(o,o.slides%2?1:0):o;
      if(Math.hypot(n.baseX-end.x,n.baseY-end.y)<3){
        o.stackHeight=n.stackHeight+1;break;
      }
    }
  }
  for(const o of objs){
    if(!o.stackHeight)continue;
    const dx=off*o.stackHeight,dy=off*o.stackHeight;
    o.x+=dx;o.y+=dy;
    if(o.points)o.points=o.points.map(p=>({x:p.x+dx,y:p.y+dy}));
    delete o.curve;
  }
}

export function finalizeMap(map){
  const d=map.difficulty;
  const colors=map.comboColors&&map.comboColors.length?map.comboColors:COMBO_COLORS;
  let combo=0,color=-1;
  for(const o of map.objects){
    if(o.newCombo||combo===0){combo=1;color=(color+1+(o.comboSkip||0))%colors.length}
    else combo++;
    o.number=combo;
    o.comboColorIndex=color;
    o.color=colors[color];
    if(o.kind==='slider'){
      const{beatLength,sv}=timingAt(map,o.time);
      o.velocity=sliderVelocity(d.sliderMultiplier,sv,beatLength);
      o.spanMs=sliderSpanMs(o.length,o.velocity);
      o.endTime=o.time+o.spanMs*o.slides;
      o.curve=sliderCurvePoints(o.points,o.curveType,o.length);
      o.ticks=[];
      const tickMs=beatLength/d.sliderTickRate;
      for(let s=0;s<o.slides;s++)
        for(let t=tickMs;t<o.spanMs-36;t+=tickMs){
          const frac=t/o.spanMs;
          o.ticks.push({time:o.time+s*o.spanMs+t,span:s,frac,
            pos:sliderPointAt(o,s%2?1-frac:frac)});
        }
      o.repeats=[];for(let s=1;s<o.slides;s++)o.repeats.push(o.time+s*o.spanMs);
      o.endPos=sliderPointAt(o,o.slides%2?1:0);
    }
    if(o.kind==='spinner')o.requiredSpins=spinnerRequired(d.od,o.endTime-o.time);
    if(!o.endTime)o.endTime=o.time;
  }
  // combo index per object (for skin colours), counted in order
  let ci=-1;
  for(const o of map.objects){if(o.number===1)ci++;o.comboIndex=ci}
  applyStacking(map);
  map.durationMs=map.objects.length?Math.max(...map.objects.map(o=>o.endTime))+1000:0;
  map.title=[map.meta.Artist,map.meta.Title].filter(Boolean).join(' - ')||'Imported beatmap';
  map.version=map.meta.Version||'';
  return map;
}

// Our own built-in test map: 120 BPM, AR8 OD6 CS4, numbered combos, a stack,
// a bezier slider with ticks and a repeat, a perfect-arc slider, a spinner,
// and a short break. Original pattern and music.
export function builtinMap(version='Normal'){
  const objects=[];let t=1000;
  const easy=version==='Easy',hard=version==='Hard';
  const spots=[[128,110],[256,80],[384,110],[384,240],[256,300],[128,240],
    [110,150],[200,110],[312,110],[402,150],[402,270],[312,320],[200,320],[110,270]];
  spots.forEach(([x,y],i)=>{
    if(easy&&i%2===1)return;
    objects.push({x,y,time:t,type:i%7===0?5:1,kind:'circle',newCombo:i%7===0});
    t+=easy?750:hard?400:500;
    if(hard&&i<spots.length-1){const[nx,ny]=spots[i+1];
      objects.push({x:(x+nx)/2,y:(y+ny)/2,time:t,type:1,kind:'circle',newCombo:false});t+=400}
  });
  // a stack of three on one spot, like real maps love to do
  for(let i=0;i<3;i++){objects.push({x:256,y:192,time:t,type:i===0?5:1,
    kind:'circle',newCombo:i===0});t+=250}
  t+=250;
  objects.push({x:110,y:270,time:t,type:6,kind:'slider',newCombo:true,curveType:'B',
    points:[{x:110,y:270},{x:200,y:150},{x:312,y:150},{x:402,y:270}],slides:2,length:420});
  t+=3200;
  objects.push({x:110,y:120,time:t,type:6,kind:'slider',newCombo:true,curveType:'P',
    points:[{x:110,y:120},{x:256,y:60},{x:402,y:120}],slides:1,length:340});
  t+=1500;
  [[402,120],[256,90],[110,120],[110,260],[256,310],[402,260]].forEach(([x,y],i)=>{
    objects.push({x,y,time:t,type:i===0?5:1,kind:'circle',newCombo:i===0});t+=500;
  });
  objects.push({x:256,y:192,time:t+500,type:12,kind:'spinner',newCombo:true,endTime:t+3500});
  const map={meta:{Artist:'Antler & Paw Labs',Title:'Snake Rhythm Circles (original)',Version:version,Creator:'Antler & Paw Labs'},
    difficulty:easy?{hp:3,cs:3,od:3,ar:5,sliderMultiplier:1.2,sliderTickRate:1}
      :hard?{hp:6,cs:4.5,od:7,ar:9,sliderMultiplier:1.6,sliderTickRate:1}
      :{hp:5,cs:4,od:6,ar:8,sliderMultiplier:1.4,sliderTickRate:1},
    timing:[{time:0,beatLength:500,uninherited:true}],objects,breaks:[],
    comboColors:[],audioFile:'',mode:0,audioLeadIn:0,stackLeniency:.7,countdown:1};
  return finalizeMap(map);
}

// ---- play state ----------------------------------------------------------
// HP model (0-100 scale): passive drain while objects are active, gains on
// hits, big loss on miss, no drain in breaks or countdown, fail at zero
// unless No Fail. Rates scale with the map HP difficulty value.
export function hpDrainPerSecond(hp){return .8+hp*.55}
export function hpGain(value){return value===300?3:value===100?1.1:.2}
export function hpMissLoss(hp){
  return hp<=5?3+1.9*hp:12.5+1.5*(hp-5);
}
export function hpTickMissLoss(hp){
  return hp<=5?2+1.1*hp:7.5+1.3*(hp-5);
}

export function createRhythmState(map,options={}){
  const difficulty=applyMods(map.difficulty,options.mods||[]);
  const objects=map.objects.map(o=>{
    const c={...o,state:'pending',partsHit:0,tickIdx:0,spins:0,lastAngle:null,
      following:false,headHit:false,repeatIdx:0};
    if(o.points)c.points=o.points.map(p=>({...p}));
    if(o.ticks)c.ticks=o.ticks.map(t=>({...t}));
    if(o.repeats)c.repeats=[...o.repeats];
    if(o.kind==='slider'){
      c.curve=sliderCurvePoints(c.points,c.curveType,c.length);
      c.partsTotal=2+(c.ticks?c.ticks.length:0)+(c.repeats?c.repeats.length:0);
      c.endPos=sliderPointAt(c,c.slides%2?1:0);
    }else c.partsTotal=1;
    if(o.kind==='spinner')
      c.requiredSpins=spinnerRequired(difficulty.od,o.endTime-o.time);
    return c;
  });
  if(difficulty.mods.includes('HR')){ // Hard Rock flips the playfield vertically
    for(const o of objects){
      o.y=384-o.y;
      if(o.points)o.points=o.points.map(q=>({x:q.x,y:384-q.y}));
      if(o.ticks)for(const t of o.ticks)if(t.pos)t.pos={x:t.pos.x,y:384-t.pos.y};
      if(o.kind==='slider'){o.curve=sliderCurvePoints(o.points,o.curveType,o.length);
        o.endPos=sliderPointAt(o,o.slides%2?1:0)}
    }
  }
  if(options.skinColors&&options.skinColors.length)
    for(const o of objects)
      o.color=options.skinColors[o.comboIndex%options.skinColors.length];
  return{map,objects,difficulty,mods:difficulty.mods,
    speed:difficulty.speed,scoreMultiplier:difficulty.scoreMultiplier,
    combo:0,maxCombo:0,score:0,counts:{n300:0,n100:0,n50:0,nMiss:0},
    hp:100,failed:false,lives:difficulty.mods.includes('EZ')?2:0,judge:'',judgeAt:-9999,bursts:[],cursor:{x:256,y:192},
    held:false,finished:false,lastTime:null,startedAt:null,
    leadIn:leadInMs(map),
    diffMult:difficultyMultiplier({hp:difficulty.hp,cs:difficulty.cs,
      od:difficulty.od,objectCount:map.objects.length,
      drainSeconds:map.durationMs/1000})};
}
function addScore(st,points){st.score+=points} // ticks/repeats/spins are flat in ScoreV1
function award(st,value,time){
  if(value===300)st.counts.n300++;else if(value===100)st.counts.n100++;
  else if(value===50)st.counts.n50++;else st.counts.nMiss++;
  if(value>0){
    st.score+=scoreV1Hit(value,st.combo,st.diffMult,st.scoreMultiplier);
    st.combo++;st.maxCombo=Math.max(st.maxCombo,st.combo);
    st.hp=clamp(st.hp+hpGain(value),0,100);
  }else{
    st.combo=0;
    st.hp=clamp(st.hp-hpMissLoss(st.difficulty.hp),0,100);
  }
  st.judge=value?String(value):'MISS';st.judgeAt=time;
  st.bursts.push({label:st.judge,at:time});
  checkFail(st);
}
export function checkFail(st){
  if(st.hp>0||st.difficulty.noFail)return;
  if(st.lives>0){st.lives--;st.hp=80;st.judge='LIFE';return}
  st.failed=true;
}
function comboUp(st){st.combo++;st.maxCombo=Math.max(st.maxCombo,st.combo)}

// The earliest object that can still be judged: osu! notelock means you
// cannot hit a later circle before the earlier one is resolved.
export function nextObject(st){
  return st.objects.find(o=>o.state==='pending'||o.state==='sliding')||null;
}
// Tap in osu! playfield coordinates (the snake head position). Judges only
// the earliest pending circle or slider head, only inside its hit window,
// only when the head is inside the circle.
export function rhythmTap(st,time,x,y){
  st.cursor={x,y};
  if(st.failed||st.finished)return'';
  const d=st.difficulty,r=circleRadius(d.cs),w=hitWindows(d.od);
  const o=st.objects.find(q=>q.state==='pending');
  if(!o)return'';
  if(o.kind==='spinner')
    return time>=o.time&&time<=o.endTime?'SPIN':'';
  if(time<o.time-w.meh||time>o.time+w.meh)return'';
  if(Math.hypot(x-o.x,y-o.y)>r)return'';
  const j=judgeCircle(time-o.time,d.od);
  if(o.kind==='circle'){o.state='done';award(st,j.great,time);return j.label}
  o.state='sliding';o.headHit=j.great>0;
  if(o.headHit){o.partsHit++;comboUp(st);
    st.hp=clamp(st.hp+1.5,0,100)}
  else st.combo=0;
  st.judge=j.label;st.judgeAt=time;
  st.bursts.push({label:j.label,at:time});
  return j.label;
}
// Held input (pointer down, Z/X held, touch drag): the head arriving on a
// circle while held clicks it, which is how a snake cursor plays osu!.
// Slider following and spinner coiling also read the held state here.
export function rhythmMove(st,time,x,y,held){
  st.cursor={x,y};st.held=!!held;
  if(st.failed)return;
  const d=st.difficulty,r=circleRadius(d.cs);
  if(held){
    const o=st.objects.find(q=>q.state==='pending');
    if(o&&(o.kind==='circle'||o.kind==='slider')
      &&time>=o.time-hitWindows(d.od).great&&time<=o.time+hitWindows(d.od).meh
      &&Math.hypot(x-o.x,y-o.y)<=r){
      rhythmTap(st,time,x,y);
    }
  }
  for(const o of st.objects){
    if(o.state==='sliding'){
      const ball=sliderBallAt(o,time);
      // follow circle is 2.4x the hit circle radius while held
      o.following=!!held&&Math.hypot(x-ball.x,y-ball.y)<=r*2.4;
    }
    if(o.kind==='spinner'&&o.state==='pending'
      &&time>=o.time&&time<=o.endTime&&held){
      const ang=Math.atan2(y-192,x-256);
      if(o.lastAngle!==null){
        let delta=ang-o.lastAngle;
        while(delta>Math.PI)delta-=2*Math.PI;
        while(delta<-Math.PI)delta+=2*Math.PI;
        const before=Math.floor(o.spins);
        o.spins+=Math.abs(delta)/(2*Math.PI);
        if(Math.floor(o.spins)>before)
          addScore(st,o.spins>=o.requiredSpins?1100:100);
      }
      o.lastAngle=ang;
    }
  }
}
export function rhythmUpdate(st,time){
  const d=st.difficulty,w=hitWindows(d.od);
  // passive HP drain, capped step so a stalled frame cannot insta-fail
  if(st.lastTime!==null&&!st.failed&&!st.finished){
    const dt=clamp(time-st.lastTime,0,100);
    const active=st.objects.some(o=>o.state!=='done'&&time>=o.time-preemptMs(d.ar));
    if(active&&!isBreak(st.map,time)&&time>=0)
      st.hp=clamp(st.hp-hpDrainPerSecond(d.hp)*dt/1000,0,100);
    if(active)checkFail(st);
  }
  st.lastTime=time;
  for(const o of st.objects){
    if(o.state==='pending'&&o.kind==='circle'&&time>o.time+w.meh){
      o.state='done';award(st,0,time);
    }
    if(o.state==='pending'&&o.kind==='slider'&&time>o.time+w.meh){
      o.state='sliding';o.headHit=false;st.combo=0;
      st.judge='MISS';st.judgeAt=time;
    }
    if(o.state==='sliding'){
      while(o.tickIdx<(o.ticks||[]).length&&time>=o.ticks[o.tickIdx].time){
        if(o.following){o.partsHit++;addScore(st,10);comboUp(st);
          st.hp=clamp(st.hp+1.5,0,100)}
        else{st.combo=0;st.hp=clamp(st.hp-hpTickMissLoss(d.hp),0,100)}
        o.tickIdx++;
      }
      while(o.repeatIdx<(o.repeats||[]).length&&time>=o.repeats[o.repeatIdx]){
        if(o.following){o.partsHit++;addScore(st,30);comboUp(st);
          st.hp=clamp(st.hp+2,0,100)}
        else{st.combo=0;st.hp=clamp(st.hp-hpTickMissLoss(d.hp),0,100)}
        o.repeatIdx++;
      }
      if(time>=o.endTime){
        if(o.following){o.partsHit++;addScore(st,30);comboUp(st)}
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
// Song clock: imported audio is the source of truth when it is playing
// (its currentTime already includes playbackRate for DT/HT), otherwise a
// performance clock offset by the lead-in. offsetMs is the user offset.
export function songTimeMs({audioTime=null,performanceNow=0,startAt=0,offsetMs=0}={}){
  if(audioTime!==null&&isFinite(audioTime))return audioTime*1000+offsetMs;
  return performanceNow-startAt+offsetMs;
}
export function rhythmPhase(st,time){
  if(st.failed)return'failed';
  if(st.finished)return'finished';
  if(time<0)return'countdown';
  if(isBreak(st.map,time))return'break';
  return'playing';
}

// ---- .osz / .osk zip import (user files only, local) ---------------------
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
  const skin={name:'Imported skin',comboColors:[],cursorColor:null,
    sliderBorder:null,sliderTrackOverride:null};
  const rgb=v=>{
    const[r,g,b]=v.split(',').map(Number);
    return[r,g,b].every(isFinite)
      ?'#'+[r,g,b].map(n=>clamp(n,0,255).toString(16).padStart(2,'0')).join('')
      :null;
  };
  for(const raw of String(text).split(/\r?\n/)){
    const line=raw.trim(),i=line.indexOf(':');
    if(i<0)continue;
    const k=line.slice(0,i).trim(),v=line.slice(i+1).trim();
    if(k==='Name')skin.name=v;
    if(/^Combo\d+$/.test(k)){const c=rgb(v);if(c)skin.comboColors.push(c)}
    if(k==='SliderBorder')skin.sliderBorder=rgb(v);
    if(k==='SliderTrackOverride')skin.sliderTrackOverride=rgb(v);
  }
  return skin;
}
export function beatmapsetId(input){
  const s=String(input||'').trim();
  const m=s.match(/beatmapsets\/(\d+)/)||s.match(/^(\d+)$/);
  return m?m[1]:null;
}
