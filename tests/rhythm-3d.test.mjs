import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {osuToWorld,worldToOsu,osuToCell,stageDepth,worldRadius,approachScale,objectAlpha} from '../rhythm-3d.js';

test('osu playfield maps onto the 3D arena, head over object',()=>{
  // snake cell 10 centre: osu (10.5/21*512, 10.5/21*384) = (256,192), world (0,0)
  assert.deepEqual(osuToWorld(256,192,21),{x:0,z:0});
  const corner=osuToWorld(0,0,21);
  assert.equal(corner.x,-10.5);assert.equal(corner.z,-stageDepth(21)/2);
  const far=osuToWorld(512,384,21);
  assert.equal(far.x,10.5);assert.equal(far.z,stageDepth(21)/2);
  // one osu pixel is the same world size on both axes, circles stay circles
  assert.ok(Math.abs(stageDepth(21)/384-21/512)<1e-9);
  assert.deepEqual(worldToOsu(0,0,21),{x:256,y:192});
  assert.deepEqual(osuToCell(256,192,21),{x:10,z:10});
  assert.ok(worldRadius(4,21)>1.4&&worldRadius(4,21)<1.6);
});
test('approach ring shrinks 3x to 1x in 3D, fade follows AR',()=>{
  assert.equal(approachScale(0,750,750),3);
  assert.equal(approachScale(750,750,750),1);
  assert.equal(objectAlpha(0,750,750,500),0);
  assert.equal(objectAlpha(750,750,750,500),1);
});
test('rhythm map is 3D geometry, not a 2D overlay playfield',()=>{
  const src=fs.readFileSync(new URL('../rhythm-3d.js',import.meta.url),'utf8');
  for(const geo of ['BoxGeometry','TorusGeometry','CylinderGeometry',
      'TubeGeometry','CurvePath','ConeGeometry','SphereGeometry'])
    assert.ok(src.includes(geo),geo+' used for the 3D stage');
  assert.ok(src.includes('castShadow'),'shadows give depth');
  const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(index.includes('createRhythm3D(THREE,scene,N)'),'stage lives in the three.js scene');
  assert.ok(index.includes('rhythm3d.update(rhythmState'),'stage updates from rhythm state');
  const overlay=fs.readFileSync(new URL('../hybrid-overlay.js',import.meta.url),'utf8');
  assert.ok(overlay.includes('HUD')&&overlay.includes('No 2D playfield'),
    'canvas is HUD only for rhythm');
});
