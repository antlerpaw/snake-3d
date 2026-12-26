import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {normalizePortSettings,addLocalScore,exportOsu,taikoNotes,scoreKey} from '../osu-webport.js';
import {parseOsu,builtinMap} from '../rhythm-osu.js';
test('port settings clamp and cursor',()=>{const s=normalizePortSettings({offsetMs:999,volume:2,cursor:'pure'});assert.equal(s.offsetMs,500);assert.equal(s.volume,1);assert.equal(s.cursor,'pure')});
test('local scores sorted',()=>{assert.deepEqual(addLocalScore([{score:1}],{score:9}).map(x=>x.score),[9,1])});
test('editor export parses',()=>{const text=exportOsu({objects:[{kind:'circle',x:128,y:96,time:1000},{kind:'slider',x:128,y:192,time:1500},{kind:'spinner',x:256,y:192,time:2500,endTime:4500}]});const m=parseOsu(text);assert.equal(m.objects.length,3);assert.equal(m.objects[1].kind,'slider')});
test('taiko notes and score key',()=>{assert.equal(taikoNotes(builtinMap())[2].kat,true);assert.ok(scoreKey(builtinMap(),['DT']).includes('DT'))});
test('standalone route has required screens',()=>{const h=readFileSync(new URL('../osu/index.html',import.meta.url),'utf8');for(const s of ['Song select','Local scores','Editor basics','Settings','Taiko','Pure osu cursor','Export .osu'])assert.ok(h.includes(s),s);assert.ok(!h.includes('—'))});
