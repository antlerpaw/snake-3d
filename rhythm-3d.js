// True 3D beatmap stage for Snake Rhythm Circles.
// The osu! 512x384 playfield is ported onto a rectangular 3D stage in the
// existing three.js scene (not a square, so circles stay circles): raised
// slab with perspective, hit circles as 3D rings and discs with light
// pillars, approach rings shrinking 3x to 1x while descending, sliders as
// tubes along the real bezier/catmull/perfect-arc path with tick orbs,
// repeat arrows and a follow ball, follow points between objects, spinner
// as a rotating vortex, and the 3D snake body walks the plane with its head
// as the cursor. Mechanics live in rhythm-osu.js (osu! wiki formulas,
// ppy/osu FOSS MIT layout studied, see docs/osu-mechanics.md). No copied
// code, assets, beatmaps, skins, music or branding.
import{preemptMs,fadeInMs,circleRadius,sliderBallAt,sliderPointAt,
  followPointsBetween,timingAt,clamp}from'./rhythm-osu.js';

// osu! playfield 512x384 maps onto a rectangle: width = arena cells,
// depth = arena * 384/512, so one osu!pixel is the same size on both axes.
export function stageDepth(arena=21){return arena*384/512}
export function osuToWorld(x,y,arena=21){
  return{x:(x/512-.5)*arena,z:(y/384-.5)*stageDepth(arena)};
}
export function worldToOsu(wx,wz,arena=21){
  return{x:(wx/arena+.5)*512,y:(wz/stageDepth(arena)+.5)*384};
}
// Snake mesh cells are floats: mesh position = cell - HALF.
export function osuToCell(x,y,arena=21){
  const half=(arena-1)/2,w=osuToWorld(x,y,arena);
  return{x:w.x+half,z:w.z+half};
}
export function worldRadius(cs,arena=21){return circleRadius(cs)*(arena/512)}
export function approachScale(nowMs,hitMs,preempt){
  const k=clamp(1-(hitMs-nowMs)/preempt,0,1);
  return 3-2*k; // approach ring shrinks 3x to 1x, same as osu!
}
export function objectAlpha(nowMs,hitMs,preempt,fade,hidden=false){
  const a=clamp((nowMs-(hitMs-preempt))/fade,0,1);
  if(!hidden)return a;
  // Hidden: fade in, then fade out before the hit time
  const out=clamp((hitMs-nowMs)/(preempt*.35),0,1);
  return Math.min(a,out);
}

function numberSprite(THREE,number,color){
  const cv=document.createElement('canvas');cv.width=cv.height=128;
  const c=cv.getContext('2d');
  c.fillStyle=color;c.beginPath();c.arc(64,64,58,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(20,18,24,.92)';c.beginPath();c.arc(64,64,47,0,Math.PI*2);c.fill();
  c.fillStyle='#fff';c.font='800 56px system-ui,sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillText(String(number),64,68);
  const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
  return new THREE.Sprite(new THREE.SpriteMaterial(
    {map:tex,transparent:true,depthWrite:false}));
}
function stageTexture(THREE){
  const cv=document.createElement('canvas');cv.width=512;cv.height=384;
  const c=cv.getContext('2d');
  const grad=c.createRadialGradient(256,192,40,256,192,340);
  grad.addColorStop(0,'#2b2438');grad.addColorStop(1,'#17141f');
  c.fillStyle=grad;c.fillRect(0,0,512,384);
  for(let i=0;i<=16;i++){
    c.strokeStyle=i%4===0?'rgba(208,188,255,.35)':'rgba(208,188,255,.12)';
    c.lineWidth=i%4===0?2:1;
    c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,384);c.stroke();
  }
  for(let i=0;i<=12;i++){
    c.strokeStyle=i%4===0?'rgba(208,188,255,.35)':'rgba(208,188,255,.12)';
    c.lineWidth=i%4===0?2:1;
    c.beginPath();c.moveTo(0,i*32);c.lineTo(512,i*32);c.stroke();
  }
  const tex=new THREE.CanvasTexture(cv);tex.anisotropy=8;return tex;
}

export function createRhythm3D(THREE,scene,arena=21){
  const group=new THREE.Group();group.visible=false;scene.add(group);
  const depth=stageDepth(arena),hw=arena/2,hd=depth/2;
  const slab=new THREE.Mesh(new THREE.BoxGeometry(arena+1.6,.34,arena+1.6),
    new THREE.MeshStandardMaterial({color:0x17141f,roughness:.7,metalness:.05}));
  slab.position.y=-.04;slab.receiveShadow=true;group.add(slab);
  const top=new THREE.Mesh(new THREE.PlaneGeometry(arena,depth),
    new THREE.MeshStandardMaterial({map:stageTexture(THREE),roughness:.55,metalness:.1}));
  top.rotation.x=-Math.PI/2;top.position.y=.14;top.receiveShadow=true;group.add(top);
  const edgeMat=new THREE.MeshStandardMaterial({color:0x6750a4,
    emissive:0x4f378b,emissiveIntensity:.9,roughness:.4});
  for(const[px,pz,w,d]of[[0,-hd-.45,arena+1.2,.3],[0,hd+.45,arena+1.2,.3],
      [-hw-.45,0,.3,depth+1.2],[hw+.45,0,.3,depth+1.2]]){
    const e=new THREE.Mesh(new THREE.BoxGeometry(w,.5,d),edgeMat);
    e.position.set(px,.12,pz);e.castShadow=true;group.add(e);
  }
  const postMat=new THREE.MeshStandardMaterial({color:0xeaddff,
    emissive:0x6750a4,emissiveIntensity:.55,roughness:.35});
  for(const sx of[-1,1])for(const sz of[-1,1]){
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,2.6,10),postMat);
    post.position.set(sx*(hw+.45),1.3,sz*(hd+.45));post.castShadow=true;group.add(post);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),
      new THREE.MeshStandardMaterial({color:0xffd8e4,emissive:0xb5838d,
        emissiveIntensity:.8,roughness:.3}));
    orb.position.set(sx*(hw+.45),2.85,sz*(hd+.45));orb.castShadow=true;group.add(orb);
  }
  const objectsGroup=new THREE.Group();group.add(objectsGroup);
  const followGroup=new THREE.Group();group.add(followGroup);
  const cache=new Map();
  let currentMap=null,followDots=[];

  function mat(color,opacity=1,emissive=0){
    return new THREE.MeshStandardMaterial({color,roughness:.35,metalness:.08,
      transparent:true,opacity,emissive:color,emissiveIntensity:emissive});
  }
  function buildFollowPoints(state){
    for(const d of followDots){followGroup.remove(d.mesh);
      d.mesh.geometry.dispose();d.mesh.material.dispose()}
    followDots=[];
    const geo=new THREE.SphereGeometry(.09,8,6);
    for(let i=0;i<state.objects.length-1;i++){
      const a=state.objects[i],b=state.objects[i+1];
      if(b.kind==='spinner'||a.kind==='spinner')continue;
      if(b.time-a.endTime>2000)continue;
      for(const fp of followPointsBetween(a,b)){
        const w=osuToWorld(fp.x,fp.y,arena);
        const mesh=new THREE.Mesh(geo,mat(0xeaddff,.0,.7));
        mesh.position.set(w.x,.5,w.z);mesh.visible=false;
        followGroup.add(mesh);
        followDots.push({mesh,time:fp.time,from:a.endTime,to:b.time});
      }
    }
  }
  function buildObject(o,cs,skin){
    const g=new THREE.Group();
    const r=worldRadius(cs,arena);
    const color=new THREE.Color(o.color||'#EADDFF');
    const mats=[];
    const track=m=>{m.userData.baseOpacity=m.opacity;mats.push(m);return m};
    if(o.kind==='slider'){
      const sampled=o.curve.points.filter((_,i)=>i%2===0||i===o.curve.points.length-1);
      const pts=sampled.map(p=>{const w=osuToWorld(p.x,p.y,arena);
        return new THREE.Vector3(w.x,.34,w.z)});
      const path=new THREE.CurvePath();
      for(let i=0;i<pts.length-1;i++)
        path.add(new THREE.LineCurve3(pts[i],pts[i+1]));
      const borderCol=skin&&skin.sliderBorder
        ?new THREE.Color(skin.sliderBorder).getHex():color.getHex();
      const tube=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(24,pts.length*2),r*.66,12,false),
        track(mat(borderCol,.92,.35)));
      tube.castShadow=true;tube.receiveShadow=true;g.add(tube);
      const trackCol=skin&&skin.sliderTrackOverride
        ?new THREE.Color(skin.sliderTrackOverride).getHex():0x141218;
      const core=new THREE.Mesh(new THREE.TubeGeometry(path,Math.max(24,pts.length*2),r*.48,12,false),
        track(mat(trackCol,.95,0)));
      core.position.y=.1;g.add(core);
      for(const tick of o.ticks||[]){
        const w=osuToWorld(tick.pos.x,tick.pos.y,arena);
        const s=new THREE.Mesh(new THREE.SphereGeometry(r*.2,10,8),
          track(mat(0xffffff,1,.4)));
        s.position.set(w.x,.85,w.z);g.add(s);
      }
      if(o.slides>1){
        for(const endFrac of[0,1]){
          const p=sliderPointAt(o,endFrac),w=osuToWorld(p.x,p.y,arena);
          const cone=new THREE.Mesh(new THREE.ConeGeometry(r*.5,r*1.1,14),
            track(mat(0xffffff,1,.5)));
          cone.position.set(w.x,1.2,w.z);cone.rotation.x=Math.PI;
          cone.castShadow=true;g.add(cone);
        }
      }
      const tailP=sliderPointAt(o,o.slides%2?1:0),tw=osuToWorld(tailP.x,tailP.y,arena);
      const tail=new THREE.Mesh(new THREE.TorusGeometry(r*.8,.09,10,36),
        track(mat(color.getHex(),.95,.6)));
      tail.rotation.x=Math.PI/2;tail.position.set(tw.x,.55,tw.z);g.add(tail);
      const ball=new THREE.Mesh(new THREE.SphereGeometry(r*.72,20,16),
        track(mat(0xffffff,1,.55)));
      ball.castShadow=true;ball.visible=false;g.add(ball);
      const ballRing=new THREE.Mesh(new THREE.TorusGeometry(r*2.4,.07,10,48),
        track(mat(0x69f0ae,.8,.7)));
      ballRing.rotation.x=Math.PI/2;ballRing.visible=false;g.add(ballRing);
      g.userData.ball=ball;g.userData.ballRing=ballRing;
    }
    if(o.kind==='spinner'){
      const w=osuToWorld(256,192,arena);
      const rings=[],cols=[0xeaddff,0xffd8e4,0x69f0ae];
      for(let i=0;i<3;i++){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4-i*.85,.14,12,64),
          track(mat(cols[i],.95,.65)));
        ring.rotation.x=Math.PI/2;ring.position.set(w.x,.55+i*.55,w.z);
        ring.castShadow=true;g.add(ring);rings.push(ring);
      }
      const vortex=new THREE.Mesh(new THREE.ConeGeometry(2.5,3.4,28,1,true),
        track(new THREE.MeshStandardMaterial({color:0x6750a4,transparent:true,
          opacity:.32,emissive:0x4f378b,emissiveIntensity:.8,
          side:THREE.DoubleSide,roughness:.4})));
      vortex.position.set(w.x,1.9,w.z);vortex.rotation.x=Math.PI;g.add(vortex);
      const disc=new THREE.Mesh(new THREE.CylinderGeometry(3.7,3.7,.22,48),
        track(mat(0x2b2438,.9,.25)));
      disc.position.set(w.x,.26,w.z);disc.receiveShadow=true;g.add(disc);
      const clear=new THREE.Mesh(new THREE.TorusGeometry(3.9,.12,10,64),
        track(mat(0x69f0ae,0,.9)));
      clear.rotation.x=Math.PI/2;clear.position.set(w.x,.4,w.z);g.add(clear);
      g.userData.rings=rings;g.userData.vortex=vortex;g.userData.clear=clear;
      g.userData.center=w;
      return{g,mats};
    }
    const w=osuToWorld(o.x,o.y,arena);
    const disc=new THREE.Mesh(new THREE.CylinderGeometry(r*.94,r,.34,40),
      track(mat(color.getHex(),.96,.4)));
    disc.position.set(w.x,.32,w.z);disc.castShadow=true;
    disc.receiveShadow=true;g.add(disc);
    const inner=new THREE.Mesh(new THREE.CylinderGeometry(r*.74,r*.78,.42,36),
      track(mat(0x141218,.97,0)));
    inner.position.set(w.x,.36,w.z);g.add(inner);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.13,12,48),
      track(mat(0xffffff,1,.55)));
    ring.rotation.x=Math.PI/2;ring.position.set(w.x,.55,w.z);
    ring.castShadow=true;g.add(ring);
    const pillar=new THREE.Mesh(
      new THREE.CylinderGeometry(r*.9,r*.9,2.6,28,1,true),
      track(new THREE.MeshStandardMaterial({color:color.getHex(),
        transparent:true,opacity:.16,emissive:color.getHex(),
        emissiveIntensity:.7,side:THREE.DoubleSide,depthWrite:false})));
    pillar.position.set(w.x,1.75,w.z);g.add(pillar);
    const approach=new THREE.Mesh(new THREE.TorusGeometry(r,.08,10,56),
      track(mat(color.getHex(),.95,.8)));
    approach.rotation.x=Math.PI/2;approach.position.set(w.x,.62,w.z);g.add(approach);
    const num=numberSprite(THREE,o.number,o.color||'#EADDFF');
    num.material.userData.baseOpacity=1;mats.push(num.material);
    num.scale.set(r*1.55,r*1.55,1);num.position.set(w.x,1.55,w.z);g.add(num);
    g.userData.approach=approach;g.userData.num=num;g.userData.center=w;
    return{g,mats};
  }
  function disposeEntry(entry){
    entry.g.traverse(n=>{
      if(n.geometry)n.geometry.dispose();
      if(n.material){if(n.material.map)n.material.map.dispose();n.material.dispose()}
    });
    objectsGroup.remove(entry.g);
  }
  function clearObjects(){
    for(const entry of cache.values())disposeEntry(entry);
    cache.clear();currentMap=null;
    for(const d of followDots){followGroup.remove(d.mesh);
      d.mesh.material.dispose()}
    followDots=[];
  }
  return{
    group,
    setVisible(v){group.visible=!!v;if(!v)clearObjects()},
    update(state,nowMs,skin=null){
      if(!state){group.visible=false;return}
      group.visible=true;
      if(currentMap!==state.map){clearObjects();currentMap=state.map;
        buildFollowPoints(state)}
      const d=state.difficulty||state.map.difficulty;
      const pre=preemptMs(d.ar),fade=fadeInMs(d.ar);
      const kiai=timingAt(state.map,Math.max(0,nowMs)).kiai;
      edgeMat.emissiveIntensity=kiai?1.6+Math.sin(nowMs/90)*.5:.9;
      for(const dot of followDots){
        const on=nowMs>=dot.from&&nowMs<=dot.to;
        dot.mesh.visible=on;
        if(on)dot.mesh.material.opacity=
          .85*clamp((nowMs-dot.from)/Math.max(1,dot.to-dot.from)*2,0,1);
      }
      const wanted=new Set();
      state.objects.forEach((o,i)=>{
        const visible=o.state!=='done'&&nowMs>=o.time-pre&&nowMs<=o.endTime+250;
        if(!visible)return;
        wanted.add(i);
        let entry=cache.get(i);
        if(!entry){entry=buildObject(o,d.cs,skin);cache.set(i,entry);
          objectsGroup.add(entry.g)}
        const alpha=objectAlpha(nowMs,o.time,pre,fade,d.hidden);
        for(const m of entry.mats)
          m.opacity=(m.userData.baseOpacity??1)*alpha;
        const u=entry.g.userData;
        if(u.approach){
          const s=approachScale(nowMs,o.time,pre);
          u.approach.scale.set(s,s,1);
          u.approach.visible=nowMs<o.time&&!d.hidden;
          u.approach.position.y=.62+(s-1)*.55;
        }
        if(u.num)u.num.position.y=1.55+Math.sin(nowMs/300+i)*.08;
        if(o.kind==='slider'&&u.ball){
          const active=nowMs>=o.time&&nowMs<=o.endTime;
          u.ball.visible=active;u.ballRing.visible=active;
          if(active){
            const b=sliderBallAt(o,nowMs),w=osuToWorld(b.x,b.y,arena);
            u.ball.position.set(w.x,.85,w.z);
            u.ballRing.position.set(w.x,.5,w.z);
            const col=o.following?0x69f0ae:0xffffff;
            u.ballRing.material.color.set(col);
            u.ballRing.material.emissive.set(col);
          }
        }
        if(o.kind==='spinner'&&u.rings){
          const prog=clamp(o.spins/Math.max(.01,o.requiredSpins),0,1);
          u.rings.forEach((ring,k)=>{
            ring.rotation.z=nowMs/(180+k*70)*(k%2?-1:1);
            const s=.75+prog*.45;ring.scale.set(s,s,1);
            ring.position.y=.55+k*.55+Math.sin(nowMs/240+k)*.12;
          });
          if(u.vortex){u.vortex.rotation.y=nowMs/160;
            u.vortex.scale.setScalar(.8+prog*.5)}
          if(u.clear)u.clear.material.opacity=prog>=1?.95:prog*.5;
        }
      });
      for(const[i,entry]of[...cache])
        if(!wanted.has(i)){disposeEntry(entry);cache.delete(i)}
    },
    objectCount(){return cache.size},
  };
}
