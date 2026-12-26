import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {hitWindows,judgeCircle,taikoWindows,judgeTaiko,preemptMs,circleRadius,
  sliderVelocity,spinnerRequired,spinnerJudge,accuracy,parseOsu,builtinMap,
  createRhythmState,rhythmTap,rhythmUpdate,beatmapsetId,parseSkinIni} from '../rhythm-osu.js';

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
  assert.equal(map.objects.filter(o=>o.kind==='circle').length,20);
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
