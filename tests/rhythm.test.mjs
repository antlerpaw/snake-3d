import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {hitWindows,judgeCircle,taikoWindows,judgeTaiko,preemptMs,circleRadius,
  sliderVelocity,spinnerRequired,spinnerJudge,accuracy,parseOsu,builtinMap,
  createRhythmState,rhythmTap,rhythmMove,rhythmUpdate,beatmapsetId,parseSkinIni,
  applyMods,sliderCurvePoints,sliderPointAt,stackOffset,gradeFor,songTimeMs,
  leadInMs,isBreak,hpMissLoss,sliderBallAt} from '../rhythm-osu.js';

test('osu hit windows and judgements are the wiki formulas',()=>{
  assert.deepEqual(hitWindows(6),{great:44,ok:92,meh:140});
  assert.deepEqual(hitWindows(10),{great:20,ok:60,meh:100});
  assert.equal(judgeCircle(44,6).great,300);
  assert.equal(judgeCircle(45,6).great,100);
  assert.equal(judgeCircle(140,6).great,50);
  assert.equal(judgeCircle(141,6).great,0);
  assert.deepEqual(taikoWindows(5),{great:35,ok:80,miss:95});
  assert.equal(judgeTaiko(35,5).great,300);
  assert.equal(judgeTaiko(80,5).great,150);
});
test('approach rate, circle size, slider velocity, spinner numbers',()=>{
  assert.equal(preemptMs(0),1800);assert.equal(preemptMs(5),1200);
  assert.equal(preemptMs(8),750);assert.equal(preemptMs(10),450);
  assert.ok(Math.abs(circleRadius(4)-36.48)<1e-9);
  assert.equal(sliderVelocity(1.4,1,500),0.28);
  assert.equal(spinnerRequired(6,3000),3*2.75+0.5);
  assert.equal(spinnerJudge(9,8.75),300);
  assert.equal(spinnerJudge(8,8.75),100);
  assert.equal(accuracy({n300:1,n100:1,n50:1,nMiss:1}),37.5);
});
test('builtin map has numbered combos, slider ticks and spinner',()=>{
  const map=builtinMap();
  assert.equal(map.objects.filter(o=>o.kind==='circle').length,23);
  const slider=map.objects.find(o=>o.kind==='slider');
  assert.ok(slider.ticks.length>=2&&slider.repeats.length===1);
  assert.ok(map.objects.some(o=>o.kind==='spinner'&&o.requiredSpins>5));
  assert.deepEqual(map.objects.slice(0,3).map(o=>o.number),[1,2,3]);
});
test('snake head tap judges timing and position, miss breaks combo',()=>{
  const st=createRhythmState(builtinMap());
  const first=st.objects[0];
  assert.equal(rhythmTap(st,first.time,first.x,first.y),'300');
  assert.equal(st.combo,1);
  rhythmUpdate(st,st.objects[1].time+1000);
  assert.ok(st.counts.nMiss>=1);
});
test('osu parser reads difficulty, timing, slider and spinner',()=>{
  const map=parseOsu(`osu file format v14
[General]
AudioFilename: song.mp3
Mode: 0
[Metadata]
Artist: Test Artist
Title: Test Song
Version: Hard
[Difficulty]
HPDrainRate:6
CircleSize:4
OverallDifficulty:8
ApproachRate:9
SliderMultiplier:1.6
SliderTickRate:2
[TimingPoints]
0,400,4,1,0,100,1,0
4000,-50,4,1,0,100,0,0
[HitObjects]
256,192,1000,5,0,0:0:0:0:
100,100,2000,6,0,B|200:100|300:200,2,300
256,192,5000,12,0,8000
`);
  assert.equal(map.title,'Test Artist - Test Song');
  assert.equal(map.difficulty.od,8);
  assert.equal(map.objects.length,3);
  const slider=map.objects[1];
  assert.equal(slider.kind,'slider');assert.ok(slider.endTime>slider.time);
  assert.ok(slider.ticks.length>0);
  assert.equal(map.objects[2].kind,'spinner');
});
test('beatmapset id, skin ini, import ui guards',()=>{
  assert.equal(beatmapsetId('https://osu.ppy.sh/beatmapsets/123456#osu/789'),'123456');
  assert.equal(beatmapsetId('42'),'42');
  assert.equal(beatmapsetId('nope'),null);
  const skin=parseSkinIni('[General]\nName: My Skin\n[Colours]\nCombo1: 255,0,128\n');
  assert.equal(skin.name,'My Skin');assert.deepEqual(skin.comboColors,['#ff0080']);
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.match(html,/beatmapbox/);
  assert.match(html,/osu\.ppy\.sh\/beatmapsets\//);
  assert.match(html,/never bypass/);
  assert.match(html,/headOsu/);
  const docs=fs.readFileSync(new URL('../docs/osu-mechanics.md',import.meta.url),'utf8');
  assert.match(docs,/80-6\*OD/);assert.match(docs,/Honest gaps/);
});

test('slider curves: bezier, perfect arc, catmull and arc length',()=>{
  const bez=sliderCurvePoints([{x:0,y:0},{x:100,y:0},{x:100,y:100}],'B',200);
  const mid=bez.at(100);
  assert.ok(mid.x>40&&mid.x<90&&mid.y>10&&mid.y<60,'bezier bends, not polyline');
  const arc=sliderCurvePoints([{x:0,y:100},{x:100,y:0},{x:200,y:100}],'P',314);
  const top=arc.at(157);
  assert.ok(Math.abs(top.x-100)<6&&top.y<12,'perfect arc passes the top point');
  const cat=sliderCurvePoints([{x:0,y:0},{x:100,y:80},{x:200,y:0},{x:300,y:80}],'C',340);
  assert.ok(cat.points.length>40);
  const lin=sliderCurvePoints([{x:0,y:0},{x:300,y:0}],'L',300);
  assert.deepEqual(lin.at(150),{x:150,y:0});
  // declared length trims the path
  const trimmed=sliderCurvePoints([{x:0,y:0},{x:300,y:0}],'L',120);
  assert.equal(trimmed.at(120).x,120);
});
test('stacking offsets earlier objects up-left',()=>{
  const map=parseOsu(`osu file format v14
[Difficulty]
HPDrainRate:5
CircleSize:4
OverallDifficulty:5
ApproachRate:8
[TimingPoints]
0,500,4,1,0,100,1,0
[HitObjects]
256,192,1000,5,0
256,192,1250,1,0
256,192,1500,1,0
100,100,3000,1,0
`);
  assert.equal(map.objects[2].stackHeight,0);
  assert.equal(map.objects[1].stackHeight,1);
  assert.equal(map.objects[0].stackHeight,2);
  assert.ok(map.objects[0].x<256&&map.objects[0].y<192);
  assert.ok(Math.abs(stackOffset(4)+3.2*1.14)<1e-9);
});
test('mods change difficulty, speed and score like osu',()=>{
  const base={hp:5,cs:4,od:6,ar:8,sliderMultiplier:1.4,sliderTickRate:1};
  const dt=applyMods(base,['DT']);
  assert.equal(dt.speed,1.5);assert.ok(dt.ar>9.5&&dt.od>8);
  assert.ok(Math.abs(dt.scoreMultiplier-1.12)<1e-9);
  const hr=applyMods(base,['HR']);
  assert.ok(Math.abs(hr.cs-5.2)<1e-9&&Math.abs(hr.ar-10)<1e-9);
  const ez=applyMods(base,['EZ','NF']);
  assert.equal(ez.cs,2);assert.equal(ez.noFail,true);
  const ht=applyMods(base,['HT']);
  assert.equal(ht.speed,.75);assert.ok(ht.ar<8);
  const st=createRhythmState(builtinMap(),{mods:['HR']});
  assert.equal(st.objects[0].y,384-110,'HR flips the playfield');
  const ezState=createRhythmState(builtinMap(),{mods:['EZ']});
  assert.equal(ezState.lives,2);
});
test('parser reads breaks, colours, lead-in and inherited timing',()=>{
  const map=parseOsu(`osu file format v14
[General]
AudioFilename: song.mp3
AudioLeadIn: 1200
StackLeniency: 0.7
Countdown: 1
[Metadata]
Artist: A
Title: T
Version: Hard
[Difficulty]
HPDrainRate:6
CircleSize:4
OverallDifficulty:8
ApproachRate:9
SliderMultiplier:1.6
SliderTickRate:2
[Colours]
Combo1: 255,0,128
Combo2: 0,255,128
[Events]
2,5000,8000
[TimingPoints]
0,400,4,1,0,100,1,1
4000,-50,4,1,0,100,0,0
[HitObjects]
256,192,1000,5,0
100,100,2000,6,0,P|200:40|300:100,1,300
256,192,9000,12,0,12000
`);
  assert.equal(map.audioLeadIn,1200);
  assert.deepEqual(map.comboColors,['#ff0080','#00ff80']);
  assert.equal(map.objects[0].color,'#ff0080');
  assert.ok(isBreak(map,6000)&&!isBreak(map,4000));
  assert.ok(leadInMs(map)>=1200);
  assert.equal(map.timing[0].kiai,true);
  assert.equal(map.timing[1].uninherited,false);
  const slider=map.objects[1];
  assert.equal(slider.curveType,'P');
  assert.ok(sliderPointAt(slider,.5).y<100,'arc slider bows upward');
});
test('hp, fail, grade and audio clock',()=>{
  assert.equal(hpMissLoss(5),12.5);
  assert.equal(gradeFor({n300:10,n100:0,n50:0,nMiss:0}),'SS');
  assert.equal(songTimeMs({audioTime:2.5}),2500);
  assert.equal(songTimeMs({performanceNow:3000,startAt:1000}),2000);
  const st=createRhythmState(builtinMap());
  st.hp=5;
  rhythmUpdate(st,st.objects[0].time+10000);
  assert.ok(st.counts.nMiss>0);
  const nf=createRhythmState(builtinMap(),{mods:['NF']});
  nf.hp=1;rhythmUpdate(nf,nf.objects[0].time+10000);
  assert.equal(nf.failed,false);
});
test('held head clicks circles and follows sliders, notelock holds',()=>{
  const st=createRhythmState(builtinMap());
  const first=st.objects[0];
  // tapping the second circle first does nothing, notelock
  assert.equal(rhythmTap(st,first.time,st.objects[1].x,st.objects[1].y),'');
  rhythmMove(st,first.time,first.x,first.y,true);
  assert.equal(st.counts.n300,1);
  const slider=st.objects.find(o=>o.kind==='slider');
  rhythmUpdate(st,slider.time-200);st.hp=100;st.failed=false; // earlier objects miss out
  rhythmTap(st,slider.time,slider.x,slider.y);
  assert.equal(slider.state,'sliding');
  for(let t=slider.time;t<=slider.endTime;t+=50){
    const ball=sliderBallAt(slider,t);
    rhythmMove(st,t,ball.x,ball.y,true);
    rhythmUpdate(st,t);
  }
  assert.ok(slider.state==='done');
});
