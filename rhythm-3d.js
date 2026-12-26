// True 3D beatmap stage for Snake Rhythm Circles (2026-12-26).
// The map is geometry in the existing three.js scene, not a 2D overlay:
// a raised stage with perspective, hit circles as 3D rings and discs with
// light pillars, approach rings shrinking in 3D, sliders as 3D tubes with
// a follow ball, spinner as a rotating 3D vortex, and the 3D snake body
// walks the plane. Mechanics numbers live in rhythm-osu.js (osu! wiki
// formulas, ppy/osu FOSS MIT layout studied, see docs/osu-mechanics.md).
// No copied code, assets, beatmaps, skins, music or branding. Imported
// .osz/.osu maps are user files played locally on this same 3D stage.
import {preemptMs,fadeInMs,circleRadius,sliderBallAt,clamp} from './rhythm-osu.js';

// osu! playfield 512x384 maps onto the square snake arena. Snake cell
// centres sit at world cell-HALF and osu coords (cell+.5)/N*512, so this
// inverse keeps the snake head exactly over the object it clicks.
export function osuToWorld(x,y,arena=21){
  const half=(arena-1)/2;
  return{x:x*(arena/512)-half-.5,z:y*(arena/384)-half-.5};
}
export function worldRadius(cs,arena=21){return circleRadius(cs)*(arena/512)}
export function approachScale(nowMs,hitMs,preempt){
  const k=clamp(1-(hitMs-nowMs)/preempt,0,1);
  return 3-2*k; // approach ring shrinks 3x to 1x, same as osu!
}
export function objectAlpha(nowMs,hitMs,preempt,fade){
  return clamp((nowMs-(hitMs-preempt))/fade,0,1);
}

function numberSprite(THREE,number,color){
  const cv=document.createElement('canvas');cv.width=cv.height=128;
  const c=cv.getContext('2d');
  c.fillStyle=color;c.beginPath();c.arc(64,64,58,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(20,18,24,.92)';c.beginPath();c.arc(64,64,47,0,Math.PI*2);c.fill();
  c.fillStyle='#fff';c.font='800 56px system-ui,sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillText(String(number),64,68);
  const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));
  return sp;
}
function stageTexture(THREE){
  const cv=document.createElement('canvas');cv.width=cv.height=512;
  const c=cv.getContext('2d');
  c.fillStyle='#1d1a26';c.fillRect(0,0,512,512);
  for(let i=0;i<=16;i++){
    c.strokeStyle=i%4===0?'rgba(208,188,255,.4)':'rgba(208,188,255,.14)';
    c.lineWidth=i%4===0?2:1;
    c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,512);c.stroke();
    c.beginPath();c.moveTo(0,i*32);c.lineTo(512,i*32);c.stroke();
  }
  const grad=c.createRadialGradient(256,256,40,256,256,360);
  grad.addColorStop(0,'rgba(103,80,164,.5)');grad.addColorStop(1,'rgba(103,80,164,0)');
  c.fillStyle=grad;c.fillRect(0,0,512,512);
  const tex=new THREE.CanvasTexture(cv);tex.anisotropy=8;return tex;
}

export function createRhythm3D(THREE,scene,arena=21){
  const group=new THREE.Group();group.visible=false;scene.add(group);
  const half=(arena-1)/2;
  // Raised beatmap stage: slab, glowing edge frame, corner posts. The
  // perspective camera sees its thickness, posts and shadows, so depth
  // reads instantly on a phone portrait screen.
  const slab=new THREE.Mesh(new THREE.BoxGeometry(arena+.6,.34,arena+.6),
    new THREE.MeshStandardMaterial({map:stageTexture(THREE),roughness:.55,metalness:.1}));
  slab.position.y=-.02;slab.receiveShadow=true;group.add(slab);
  const edgeMat=new THREE.MeshStandardMaterial({color:0x6750a4,emissive:0x4f378b,emissiveIntensity:.9,roughness:.4});
  for(const[px,pz,w,d]of[[0,-half-.45,arena+1.2,.3],[0,half+.45,arena+1.2,.3],
      [-half-.45,0,.3,arena+1.2],[half+.45,0,.3,arena+1.2]]){
    const e=new THREE.Mesh(new THREE.BoxGeometry(w,.5,d),edgeMat);
    e.position.set(px,.12,pz);e.castShadow=true;group.add(e);
  }
  const postMat=new THREE.MeshStandardMaterial({color:0xeaddff,emissive:0x6750a4,emissiveIntensity:.55,roughness:.35});
  for(const sx of[-1,1])for(const sz of[-1,1]){
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,2.6,10),postMat);
    post.position.set(sx*(half+.45),1.3,sz*(half+.45));post.castShadow=true;group.add(post);
    const orb=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),
      new THREE.MeshStandardMaterial({color:0xffd8e4,emissive:0xb5838d,emissiveIntensity:.8,roughness:.3}));
    orb.position.set(sx*(half+.45),2.85,sz*(half+.45));orb.castShadow=true;group.add(orb);
  }
  const objectsGroup=new THREE.Group();group.add(objectsGroup);
  const cache=new Map(); // object index -> {group, approach, ball, rings, mats}
  let currentMap=null;

  function mat(color,opacity=1,emissive=0){
    return new THREE.MeshStandardMaterial({color,roughness:.35,metalness:.08,
      transparent:opacity<1,opacity,emissive:color,emissiveIntensity:emissive});
  }
  function buildObject(o,cs){
    const g=new THREE.Group();
    const r=worldRadius(cs,arena);
    const color=new THREE.Color(o.color||'#EADDFF');
    const mats=[];
    const track=m=>{mats.push(m);return m};
    if(o.kind==='slider'){
      const pts=o.points.map(p=>{const w=osuToWorld(p.x,p.y,arena);
        return new THREE.Vector3(w.x,.42,w.z)});
      const curve=new THREE.CatmullRomCurve3(pts,false,'catmullrom',.1);
      const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,48,r*.62,12,false),
        track(mat(color.getHex(),.92,.35)));
      tube.castShadow=true;tube.receiveShadow=true;g.add(tube);
      const core=new THREE.Mesh(new THREE.TubeGeometry(curve,48,r*.4,10,false),
        track(mat(0x141218,.95,0)));
      core.position.y=.06;g.add(core);
      for(const tick of o.ticks||[]){
        const b=sliderBallAt(o,tick.time),w=osuToWorld(b.x,b.y,arena);
        const s=new THREE.Mesh(new THREE.SphereGeometry(r*.2,10,8),track(mat(0xffffff,1,.4)));
        s.position.set(w.x,.85,w.z);g.add(s);
      }
      if(o.slides>1){
        const end=pts[pts.length-1];
        const cone=new THREE.Mesh(new THREE.ConeGeometry(r*.5,r*1.1,14),
          track(mat(0xffffff,1,.5)));
        cone.position.set(end.x,1.15,end.z);cone.rotation.x=Math.PI;cone.castShadow=true;g.add(cone);
      }
      const ball=new THREE.Mesh(new THREE.SphereGeometry(r*.72,20,16),
        track(mat(0xffffff,1,.55)));
      ball.castShadow=true;ball.visible=false;g.add(ball);
      const ballRing=new THREE.Mesh(new THREE.TorusGeometry(r*1.05,.09,10,36),
        track(mat(0x69f0ae,.95,.7)));
      ballRing.rotation.x=Math.PI/2;ballRing.visible=false;g.add(ballRing);
      g.userData.ball=ball;g.userData.ballRing=ballRing;
    }
    if(o.kind==='spinner'){
      const w=osuToWorld(256,192,arena);
      const rings=[];
      const cols=[0xeaddff,0xffd8e4,0x69f0ae];
      for(let i=0;i<3;i++){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4-i*.85,.14,12,64),
          track(mat(cols[i],.95,.65)));
        ring.rotation.x=Math.PI/2;ring.position.set(w.x,.55+i*.55,w.z);
        ring.castShadow=true;g.add(ring);rings.push(ring);
      }
      const vortex=new THREE.Mesh(new THREE.ConeGeometry(2.5,3.4,28,1,true),
        track(new THREE.MeshStandardMaterial({color:0x6750a4,transparent:true,opacity:.32,
          emissive:0x4f378b,emissiveIntensity:.8,side:THREE.DoubleSide,roughness:.4})));
      vortex.position.set(w.x,1.9,w.z);vortex.rotation.x=Math.PI;g.add(vortex);
      const disc=new THREE.Mesh(new THREE.CylinderGeometry(3.7,3.7,.22,48),
        track(mat(0x2b2438,.9,.25)));
      disc.position.set(w.x,.26,w.z);disc.receiveShadow=true;g.add(disc);
      g.userData.rings=rings;g.userData.vortex=vortex;
      g.userData.center=w;
      return{g,mats};
    }
    // Hit circle head (also slider head): 3D ring standing on the stage,
    // raised disc, light pillar for depth, number sprite floating above.
    const w=osuToWorld(o.x,o.y,arena);
    const disc=new THREE.Mesh(new THREE.CylinderGeometry(r*.94,r,0.34,40),
      track(mat(color.getHex(),.96,.4)));
    disc.position.set(w.x,.32,w.z);disc.castShadow=true;disc.receiveShadow=true;g.add(disc);
    const inner=new THREE.Mesh(new THREE.CylinderGeometry(r*.74,r*.78,.42,36),
      track(mat(0x141218,.97,0)));
    inner.position.set(w.x,.36,w.z);g.add(inner);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.13,12,48),
      track(mat(0xffffff,1,.55)));
    ring.rotation.x=Math.PI/2;ring.position.set(w.x,.55,w.z);ring.castShadow=true;g.add(ring);
    const pillar=new THREE.Mesh(new THREE.CylinderGeometry(r*.9,r*.9,2.6,28,1,true),
      track(new THREE.MeshStandardMaterial({color:color.getHex(),transparent:true,opacity:.16,
        emissive:color.getHex(),emissiveIntensity:.7,side:THREE.DoubleSide,depthWrite:false})));
    pillar.position.set(w.x,1.75,w.z);g.add(pillar);
    const approach=new THREE.Mesh(new THREE.TorusGeometry(r,.08,10,56),
      track(mat(color.getHex(),.95,.8)));
    approach.rotation.x=Math.PI/2;approach.position.set(w.x,.62,w.z);g.add(approach);
    const num=numberSprite(THREE,o.number,o.color||'#EADDFF');
    num.scale.set(r*1.55,r*1.55,1);num.position.set(w.x,1.55,w.z);g.add(num);
    mats.push(num.material);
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
  }
  return{
    group,
    setVisible(v){group.visible=!!v;if(!v)clearObjects()},
    // state: rhythm state, nowMs: song time. Builds only the visible
    // window so imported maps with thousands of objects stay cheap.
    update(state,nowMs){
      if(!state){group.visible=false;return}
      group.visible=true;
      if(currentMap!==state.map){clearObjects();currentMap=state.map}
      const d=state.map.difficulty,pre=preemptMs(d.ar),fade=fadeInMs(d.ar);
      const wanted=new Set();
      state.objects.forEach((o,i)=>{
        const visible=o.state!=='done'&&nowMs>=o.time-pre&&nowMs<=o.endTime+250;
        if(!visible)return;
        wanted.add(i);
        let entry=cache.get(i);
        if(!entry){entry=buildObject(o,d.cs);cache.set(i,entry);objectsGroup.add(entry.g)}
        const alpha=objectAlpha(nowMs,o.time,pre,fade);
        for(const m of entry.mats){m.transparent=true;m.opacity=Math.min(m.opacity===undefined?1:1,alpha)*(m===entry.mats[0]?1:1)}
        // keep pillar and vortex translucent, others fade in fully
        entry.g.traverse(n=>{
          if(n.material&&n.geometry&&n.geometry.type==='CylinderGeometry'&&n.material.side===THREE.DoubleSide)
            n.material.opacity=alpha*.16;
          if(n.material&&n.geometry&&n.geometry.type==='ConeGeometry'&&n.material.side===THREE.DoubleSide)
            n.material.opacity=alpha*.32;
        });
        const u=entry.g.userData;
        if(u.approach){
          const s=approachScale(nowMs,o.time,pre);
          u.approach.scale.set(s,s,1);
          u.approach.visible=nowMs<o.time;
          u.approach.position.y=.62+(s-1)*.55; // ring descends as it shrinks
        }
        if(u.num)u.num.position.y=1.55+Math.sin(nowMs/300+i)*.08;
        if(o.kind==='slider'&&u.ball){
          const active=nowMs>=o.time&&nowMs<=o.endTime;
          u.ball.visible=active;u.ballRing.visible=active;
          if(active){
            const b=sliderBallAt(o,nowMs),w=osuToWorld(b.x,b.y,arena);
            u.ball.position.set(w.x,.85,w.z);
            u.ballRing.position.set(w.x,.5,w.z);
            u.ballRing.material.color.set(o.following?0x69f0ae:0xffffff);
            u.ballRing.material.emissive.set(o.following?0x69f0ae:0x888888);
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
        }
      });
      for(const[i,entry]of[...cache])
        if(!wanted.has(i)){disposeEntry(entry);cache.delete(i)}
    },
    objectCount(){return cache.size},
  };
}
