// New era hybrid playfields (2026-12-26): every per-mode file mode draws its
// own named game - court, maze, well, board, track, circles, drums, bricks,
// crates, mine grid, pinball table, defense lane - with hand drawn canvas
// assets. No copied assets, names or branding. The snake underneath still
// steers with WASD / arrows / swipe / D-pad and eats apples for the target.
import {preemptMs,fadeInMs,circleRadius,accuracy,sliderBallAt,clamp} from './rhythm-osu.js';
const TAU=Math.PI*2;
const tri=x=>{x=((x%2)+2)%2;return x<1?x:2-x};
function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function txt(c,s,x,y,size,color,align='center',weight=800){c.fillStyle=color;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)}
function circ(c,x,y,r,fill,stroke,lw=3){c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}

export function hybridPanel(W,H){
  const mobile=W<700;
  const w=Math.min(W-16,760), x=(W-w)/2;
  const y=mobile?196:92, bottom=mobile?H-208:H-28;
  return {x,y,w,h:Math.max(260,bottom-y),mobile};
}

export function rhythmPlayfield(W,H){
  const p=hybridPanel(W,H);
  const bx=p.x+18,by=p.y+62,bw=p.w-36,bh=p.h-104;
  const scale=Math.min(bw/512,bh/384);
  return{x:bx+(bw-512*scale)/2,y:by+(bh-384*scale)/2,scale,bx,by,bw,bh};
}
export function drawHybrid(c,W,H,info){
  const {mode,label,score,target,timeLeft,t,head,N,judge,combo,hitSide}=info;
  const p=hybridPanel(W,H),{x,y,w,h}=p;
  c.clearRect(0,0,W,H);
  // Material 3 Expressive containment: surface-container panel, primary
  // container title bar, on-container text. Playfield art keeps game colors.
  const dark=typeof matchMedia!=='undefined'&&matchMedia('(prefers-color-scheme: dark)').matches
    &&!(typeof document!=='undefined'&&document.documentElement.dataset.theme==='light')
    ||(typeof document!=='undefined'&&document.documentElement.dataset.theme==='dark');
  const m3=dark?{panel:'rgba(33,31,38,.94)',bar:'#4F378B',onBar:'#EADDFF',outline:'#49454F',foot:'#D0BCFF'}
               :{panel:'rgba(247,242,250,.94)',bar:'#EADDFF',onBar:'#21005D',outline:'#CAC4D0',foot:'#6750A4'};
  if(info.rhythm3d&&info.rhythm&&info.rhythm.state){
    // Map is true 3D geometry in the three.js scene. This canvas is HUD
    // only: HP, score, accuracy, combo, judgement bursts. No 2D playfield.
    const st=info.rhythm.state,now=info.rhythm.timeMs;
    const top=148; // below chips and camera buttons, safe area
    rr(c,12,top,Math.min(W*.42,190),34,17);c.fillStyle=m3.bar;c.fill();
    rr(c,18,top+11,Math.min(W*.42,190)-12,12,6);c.fillStyle='rgba(255,255,255,.35)';c.fill();
    rr(c,18,top+11,(Math.min(W*.42,190)-12)*st.hp/100,12,6);
    c.fillStyle=st.hp>30?'#2e7d32':'#ba1a1a';c.fill();
    txt(c,'HP',26,top+17,10,'#fff','left');
    rr(c,W-172,top,160,52,20);c.fillStyle=m3.bar;c.fill();
    txt(c,String(st.score).padStart(8,'0'),W-24,top+17,19,m3.onBar,'right');
    txt(c,accuracy(st.counts).toFixed(2)+'%',W-24,top+39,13,m3.onBar,'right');
    txt(c,st.combo+'x',18,H-118,30,'#fff','left');
    for(const b of st.bursts){
      const age=(now-b.at)/700;c.globalAlpha=Math.max(0,1-age);
      txt(c,b.label,W/2,H*.3-age*40,44,b.label==='300'?'#6ee7ff':b.label==='100'?'#69f0ae':b.label==='50'?'#ffb35c':'#ff5d73');
      c.globalAlpha=1;
    }
    if(st.finished)txt(c,'CLEAR! '+accuracy(st.counts).toFixed(2)+'%  max combo '+st.maxCombo,W/2,H*.42,24,'#fff');
    if(judge&&!st.bursts.length)txt(c,judge,W/2,H*.3,40,'#fff');
    return;
  }
  rr(c,x,y,w,h,32);c.fillStyle=m3.panel;c.fill();
  c.strokeStyle=m3.outline;c.lineWidth=1;c.stroke();
  rr(c,x+8,y+8,w-16,44,22);c.fillStyle=m3.bar;c.fill();
  txt(c,label.replace(/^\S+\s/,''),x+w/2,y+30,Math.min(21,w/18),m3.onBar);
  const bx=x+18,by=y+62,bw=w-36,bh=h-104;
  c.save();rr(c,bx,by,bw,bh,24);c.clip();
  const cx=bx+bw/2,cy=by+bh/2;
  const hx=bx+bw*((head?head.x:10)+.5)/(N||21), hy=by+bh*((head?head.z:10)+.5)/(N||21);
  const id=mode.slice(0,9);
  if(id==='hc-009681'){ // PONG court, paddles, ball
    c.fillStyle='#14532d';c.fillRect(bx,by,bw,bh);
    c.strokeStyle='#eaffea';c.lineWidth=3;c.setLineDash([10,10]);c.beginPath();c.moveTo(cx,by);c.lineTo(cx,by+bh);c.stroke();c.setLineDash([]);
    circ(c,cx,cy,Math.min(bw,bh)*.18,null,'rgba(255,255,255,.7)',3);
    const ballX=bx+30+tri(t*.55)*(bw-60), ballY=cy+Math.sin(t*2.2)*bh*.32;
    const padL=cy+Math.sin(t*2.2-0.6)*bh*.3, padR=hy;
    c.fillStyle='#fff';rr(c,bx+14,padL-42,14,84,7);c.fill();rr(c,bx+bw-28,padR-42,14,84,7);c.fill();
    circ(c,ballX,ballY,13,'#ffd23f','#fff',3);
    txt(c,String(score),cx-52,by+34,36,'#fff');txt(c,String(target||14),cx+52,by+34,36,'rgba(255,255,255,.65)');
    txt(c,'PONG - right paddle follows your snake',cx,by+bh-22,14,'#b7ffc4');
  }else if(id==='hc-009682'){ // MAZE chase, walls, pellets, ghost deer
    c.fillStyle='#101736';c.fillRect(bx,by,bw,bh);
    const cols=13,rows=11,cw=bw/cols,ch=bh/rows;
    c.fillStyle='#3555d6';
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      if(i===0||j===0||i===cols-1||j===rows-1||((i*7+j*11)%5===0&&i%2===0))rr(c,bx+i*cw+2,by+j*ch+2,cw-4,ch-4,6),c.fill();
      else circ(c,bx+(i+.5)*cw,by+(j+.5)*ch,3,'#ffe9b0');
    }
    const ghosts=[['#ff5d73',.2,.3],['#ffb3e2',.8,.3],['#6ee7ff',.2,.75],['#ffb35c',.8,.75]];
    ghosts.forEach(([col,fx,fy],i)=>{const gx=bx+bw*fx+Math.sin(t*1.4+i*1.7)*cw*1.2,gy=by+bh*fy+Math.cos(t*1.1+i)*ch*.8;
      circ(c,gx,gy,17,col);c.fillStyle=col;c.fillRect(gx-17,gy,34,16);
      circ(c,gx-6,gy-3,4,'#fff');circ(c,gx+6,gy-3,4,'#fff');circ(c,gx-6,gy-3,2,'#123');circ(c,gx+6,gy-3,2,'#123');
      txt(c,'🦌',gx,gy-28,16,'#fff')});
    circ(c,hx,hy,15,'#ffd23f');c.beginPath();c.moveTo(hx,hy);c.arc(hx,hy,15,.6,TAU-.6);c.closePath();c.fillStyle='#101736';c.fill();
    txt(c,'MAZE - dodge ghost deer',cx,by+bh-20,14,'#cfe0ff');
  }else if(id==='hc-009683'){ // FALLING BLOCKS well
    c.fillStyle='#16162e';c.fillRect(bx,by,bw,bh);
    const cols=10,rows=14,cell=Math.min(bw*.62/cols,bh/rows),wx=cx-cols*cell/2,wy=by+(bh-rows*cell)/2;
    c.strokeStyle='#8b93ff';c.lineWidth=4;c.strokeRect(wx-4,wy-4,cols*cell+8,rows*cell+8);
    const colors=['#39d3f3','#ffd23f','#b388ff','#69f0ae','#ff8a80','#82b1ff','#ffcc80'];
    const stack=[[0,13],[1,13],[2,13],[3,13],[5,13],[6,13],[7,13],[8,13],[9,13],[0,12],[1,12],[6,12],[7,12],[8,12],[9,12],[0,11],[8,11],[9,11]];
    stack.forEach(([i,j],k)=>{c.fillStyle=colors[k%7];rr(c,wx+i*cell+1,wy+j*cell+1,cell-2,cell-2,4);c.fill()});
    const fall=((t*.7)%1)*(rows-5), piece=[[4,0],[5,0],[6,0],[5,1]];
    piece.forEach(([i,j])=>{c.fillStyle='#b388ff';rr(c,wx+i*cell+1,wy+(j+fall)*cell+1,cell-2,cell-2,4);c.fill()});
    txt(c,'NEXT',bx+bw-58,by+34,14,'#cfe0ff');[[0,0],[1,0],[0,1],[1,1]].forEach(([i,j])=>{c.fillStyle='#ffd23f';rr(c,bx+bw-84+i*26,by+52+j*26,24,24,4);c.fill()});
    txt(c,'LINES '+Math.floor(score/3),bx+58,by+40,18,'#fff');
    txt(c,'FALLING BLOCKS - clear a row',cx,by+bh-20,14,'#cfe0ff');
  }else if(id==='hc-009684'){ // CHESS board and pieces
    const s=Math.min(bw,bh)*.92,ox=cx-s/2,oy=cy-s/2,cell=s/8;
    for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle=(i+j)%2?'#8a5a33':'#f0d9b5';c.fillRect(ox+i*cell,oy+j*cell,cell,cell)}
    const pieces=['♜','♞','♝','♛','♚','♝','♞','♜'];
    pieces.forEach((g,i)=>{txt(c,g,ox+(i+.5)*cell,oy+.55*cell,cell*.78,'#20140a');txt(c,g,ox+(i+.5)*cell,oy+7.55*cell,cell*.78,'#fff8ec')});
    for(let i=0;i<8;i++){txt(c,'♟',ox+(i+.5)*cell,oy+1.55*cell,cell*.66,'#20140a');txt(c,'♟',ox+(i+.5)*cell,oy+6.55*cell,cell*.66,'#fff8ec')}
    const kx=ox+((Math.floor(t)%4)*2+1.5)*cell,ky=oy+(2.5+(Math.floor(t/4)%3))*cell;
    circ(c,kx,ky,cell*.42,'rgba(255,210,63,.9)');txt(c,'♞',kx,ky,cell*.8,'#20140a');
    txt(c,'CHESS - capture the king',cx,by+bh-18,14,'#fff');
  }else if(id==='hc-009685'){ // DICE RACE track
    c.fillStyle='#123524';c.fillRect(bx,by,bw,bh);
    const steps=28;
    for(let i=0;i<steps;i++){const a=i/steps*TAU,px=cx+Math.cos(a)*bw*.38,py=cy+Math.sin(a)*bh*.34;
      c.fillStyle=i%7===0?'#ffd23f':i%2?'#eaffea':'#9be7b0';rr(c,px-17,py-17,34,34,10);c.fill();txt(c,String(i+1),px,py,13,'#123524')}
    const pos=(score*2+Math.floor(t))%steps,a=pos/steps*TAU;
    txt(c,'🐍',cx+Math.cos(a)*bw*.38,cy+Math.sin(a)*bh*.34,30,'#fff');
    const rival=(pos+9)%steps,ra=rival/steps*TAU;txt(c,'🦌',cx+Math.cos(ra)*bw*.38,cy+Math.sin(ra)*bh*.34,28,'#fff');
    const die=1+Math.floor(t/2)%6,ds=74;
    c.fillStyle='#fff';rr(c,cx-ds/2,cy-ds/2,ds,ds,16);c.fill();
    const pips={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[die];
    pips.forEach(([i,j])=>circ(c,cx+i*20,cy+j*20,7,'#d32f2f'));
    txt(c,'DICE RACE - roll '+die+', beat the deer token home',cx,by+bh-20,14,'#b7ffc4');
  }else if(id==='hc-009686'){ // RHYTHM CIRCLES, clean osu style playfield
    // Dimmed playfield, 512x384 osu! coordinates, M3E HUD strip on top.
    const pf=rhythmPlayfield(W,H),S=pf.scale;
    const px=v=>pf.x+v*S, py=v=>pf.y+v*S;
    c.fillStyle='#141218';c.fillRect(bx,by,bw,bh);
    const grad=c.createRadialGradient(cx,cy,40,cx,cy,bw*.75);
    grad.addColorStop(0,'rgba(103,80,164,.35)');grad.addColorStop(1,'rgba(20,18,24,0)');
    c.fillStyle=grad;c.fillRect(bx,by,bw,bh);
    c.strokeStyle='rgba(234,221,255,.18)';c.lineWidth=1;
    c.strokeRect(pf.x,pf.y,512*S,384*S);
    const st=info.rhythm&&info.rhythm.state, now=info.rhythm?info.rhythm.timeMs:t*1000;
    if(st){
      const d=st.map.difficulty,pre=preemptMs(d.ar),fade=fadeInMs(d.ar);
      const R=circleRadius(d.cs)*S;
      // HUD: HP bar, score, accuracy. Combo bottom left, judgement centre.
      rr(c,bx+12,by+10,bw*.34,14,7);c.fillStyle='rgba(255,255,255,.22)';c.fill();
      rr(c,bx+12,by+10,bw*.34*st.hp/100,14,7);
      c.fillStyle=st.hp>30?'#69f0ae':'#ff8a80';c.fill();
      txt(c,'HP',bx+24,by+17,10,'#141218','left');
      txt(c,String(st.score).padStart(8,'0'),bx+bw-12,by+17,19,'#fff','right');
      txt(c,accuracy(st.counts).toFixed(2)+'%',bx+bw-12,by+38,13,'#EADDFF','right');
      txt(c,st.combo+'x',bx+14,by+bh-22,26,'#fff','left');
      // objects, latest first so earliest is on top
      const visible=st.objects.filter(o=>o.state!=='done'&&now>=o.time-pre&&now<=o.endTime+200);
      for(const o of [...visible].reverse()){
        const alpha=clamp((now-(o.time-pre))/fade,0,1);
        c.globalAlpha=alpha;
        if(o.kind==='slider'){
          // body: thick combo-color track, dark core, ticks, repeat arrows
          c.lineCap='round';c.lineJoin='round';
          for(const[w,col]of[[R*2,o.color],[R*1.55,'rgba(20,18,24,.88)']]){
            c.strokeStyle=col;c.lineWidth=w;c.beginPath();
            o.points.forEach((pt,i)=>i?c.lineTo(px(pt.x),py(pt.y)):c.moveTo(px(pt.x),py(pt.y)));
            c.stroke();
          }
          for(const tick of o.ticks||[]){
            const ball=sliderBallAt(o,tick.time);
            circ(c,px(ball.x),py(ball.y),Math.max(3,R*.14),'rgba(255,255,255,.9)');
          }
          if(o.slides>1)txt(c,'⟲',px(o.points[o.points.length-1].x),py(o.points[o.points.length-1].y),R,'#fff');
          if(now>=o.time&&now<=o.endTime){
            const ball=sliderBallAt(o,now);
            circ(c,px(ball.x),py(ball.y),R*1.25,null,o.following?'#69f0ae':'rgba(255,255,255,.65)',3);
            circ(c,px(ball.x),py(ball.y),R*.55,'#fff',o.color,4);
          }
        }
        if(o.kind==='spinner'&&now>=o.time-pre){
          const prog=clamp(o.spins/o.requiredSpins,0,1);
          circ(c,px(256),py(192),150*S,'rgba(234,221,255,.10)','rgba(255,255,255,.5)',3);
          c.beginPath();c.arc(px(256),py(192),150*S,-Math.PI/2,-Math.PI/2+prog*TAU);
          c.strokeStyle=prog>=1?'#69f0ae':'#FFD8E4';c.lineWidth=10*S+4;c.stroke();
          for(let i=0;i<3;i++){c.beginPath();
            c.arc(px(256),py(192),(110-i*26)*S,now/140+i,now/140+i+4.4);
            c.strokeStyle=['#EADDFF','#FFD8E4','#69f0ae'][i];c.lineWidth=6;c.stroke()}
          txt(c,'SPIN!',px(256),py(192)-24*S,26*S+8,'#fff');
          txt(c,Math.floor(o.spins)+' / '+Math.ceil(o.requiredSpins),px(256),py(192)+22*S,18*S+6,'#EADDFF');
        }
        if(o.kind!=='spinner'){
          // hit circle: combo color ring, dark fill, white number
          circ(c,px(o.x),py(o.y),R,o.color);
          circ(c,px(o.x),py(o.y),R*.82,'rgba(20,18,24,.88)');
          txt(c,String(o.number),px(o.x),py(o.y),R*.95,'#fff');
          // approach circle shrinks 3x to 1x over preempt
          if(now<o.time){
            const k=1-(o.time-now)/pre;
            circ(c,px(o.x),py(o.y),R*(3-2*k),null,o.color,Math.max(2,4*S));
          }
        }
        c.globalAlpha=1;
      }
      // hit bursts 300/100/50/MISS
      for(const b of st.bursts){
        const age=(now-b.at)/700;
        c.globalAlpha=1-age;
        txt(c,b.label,cx,cy-30-age*36,40,b.label==='300'?'#6ee7ff':b.label==='100'?'#69f0ae':b.label==='50'?'#ffb35c':'#ff5d73');
        c.globalAlpha=1;
      }
      if(st.finished)txt(c,'CLEAR! '+accuracy(st.counts).toFixed(2)+'%  max combo '+st.maxCombo,cx,cy,26,'#fff');
      // 3D snake body as cursor trail on the playfield
      if(info.snakeTrail&&info.snakeTrail.length>1){
        c.lineCap='round';c.lineJoin='round';
        info.snakeTrail.forEach((pt,i)=>{
          if(!i)return;const prev=info.snakeTrail[i-1];
          c.strokeStyle=i===1?'#69f0ae':'rgba(105,240,174,.75)';
          c.lineWidth=Math.max(4,(R*1.1)*(1-i/(info.snakeTrail.length+4)));
          c.beginPath();c.moveTo(px(prev.x),py(prev.y));c.lineTo(px(pt.x),py(pt.y));c.stroke();
        });
        const head=info.snakeTrail[0];
        circ(c,px(head.x),py(head.y),R*.62,'#69f0ae','#fff',3);
        circ(c,px(head.x)-R*.2,py(head.y)-R*.15,3,'#141218');
        circ(c,px(head.x)+R*.2,py(head.y)-R*.15,3,'#141218');
      }
      // cursor ring
      circ(c,px(st.cursor.x),py(st.cursor.y),16*S+6,null,'#fff',3);
      circ(c,px(st.cursor.x),py(st.cursor.y),3,'#fff');
    }else{
      txt(c,'TAP the circles on the beat',cx,cy,20,'#fff');
    }

  }else if(id==='hc-009687'){ // TAIKO drums, don and kat
    c.fillStyle='#3b1d12';c.fillRect(bx,by,bw,bh);
    // soul gauge
    rr(c,bx+14,by+12,bw-28,18,9);c.fillStyle='rgba(255,255,255,.22)';c.fill();
    rr(c,bx+14,by+12,(bw-28)*Math.min(1,.35+(combo||0)*.06),18,9);c.fillStyle='#ffb300';c.fill();
    txt(c,'SOUL GAUGE',cx,by+21,11,'#3b1d12');
    const laneY=cy+6,laneH=Math.min(120,bh*.34);
    c.fillStyle='#f7e8c9';rr(c,bx+10,laneY-laneH/2,bw-20,laneH,18);c.fill();
    c.strokeStyle='#8d5a2b';c.lineWidth=4;c.stroke();
    const hitX=bx+92;
    circ(c,hitX,laneY,laneH*.42,null,'#8d5a2b',5);
    // drum face: red don centre, blue kat rim
    const dx=bx+52,dy=by+bh-64,dr=Math.min(52,bh*.17);
    circ(c,dx,dy,dr,'#4fc3f7','#263238',5);
    circ(c,dx,dy,dr*.62,'#e53935','#fff',4);
    txt(c,'DON',dx,dy,15,'#fff');txt(c,'KAT',dx,dy-dr+12,11,'#06283d');
    txt(c,'left tap DON - right tap KAT',cx+42,by+bh-24,14,'#ffe0b2');
    // scrolling notes right to left
    for(let i=0;i<9;i++){
      const speed=150,span=bw+160;
      const nx=bx+bw+60-(((t*speed)+i*118)%span);
      if(nx<bx+30)continue;
      const don=i%3!==2,r=don?laneH*.30:laneH*.30;
      circ(c,nx,laneY,r,don?'#e53935':'#29b6f6','#263238',4);
      circ(c,nx,laneY,r*.62,null,'rgba(255,255,255,.85)',3);
      txt(c,don?'ドン':'カッ',nx,laneY,13,'#fff');
    }
    txt(c,(combo||0)+' COMBO',bx+bw-16,by+52,20,'#ffd23f','right');
    if(judge)txt(c,judge,hitX,laneY-laneH/2-26,26,judge==='PERFECT'?'#ffd23f':'#69f0ae');
    txt(c,'TAIKO',bx+16,by+52,17,'#ffe0b2','left');
  }else if(id==='hc-009688'){ // BREAKOUT bricks, paddle, ball
    c.fillStyle='#101a33';c.fillRect(bx,by,bw,bh);
    const cols=8,rows=5,bwid=(bw-36)/cols,bhei=26,cleared=Math.min(cols*rows,score*2);
    const colors=['#ff5d73','#ffb35c','#ffd23f','#69f0ae','#6ee7ff'];
    let k=0;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++,k++){
      if(k<cleared)continue;
      c.fillStyle=colors[j];rr(c,bx+18+i*bwid+2,by+24+j*(bhei+5),bwid-4,bhei,7);c.fill();
      c.fillStyle='rgba(255,255,255,.35)';rr(c,bx+18+i*bwid+6,by+28+j*(bhei+5),bwid-12,6,3);c.fill();
    }
    const ballX=bx+40+tri(t*.8)*(bw-80),ballY=by+bh-70-Math.abs(Math.sin(t*2.4))*(bh*.42);
    circ(c,ballX,ballY,12,'#fff','#ffd23f',3);
    const paddleX=Math.max(bx+60,Math.min(bx+bw-60,hx));
    c.fillStyle='#eaffea';rr(c,paddleX-58,by+bh-42,116,16,8);c.fill();
    txt(c,'🦌',paddleX,by+bh-62,24,'#fff');
    txt(c,'BREAKOUT - bricks left '+(cols*rows-cleared),cx,by+bh-14,14,'#cfe0ff');
  }else if(id==='hc-009689'){ // SOKOBAN warehouse, crates, goals
    c.fillStyle='#2e2418';c.fillRect(bx,by,bw,bh);
    const map=['#########','#..#....#','#.o.o.#.#','#..@..*.#','#.o.#.o.#','#....*..#','#########'];
    const rows=map.length,cols=map[0].length,cell=Math.min(bw/cols,bh/rows),ox=cx-cols*cell/2,oy=cy-rows*cell/2;
    map.forEach((row,j)=>[...row].forEach((g,i)=>{
      const px=ox+i*cell,py=oy+j*cell;
      if(g==='#'){c.fillStyle='#6d4c2f';rr(c,px+1,py+1,cell-2,cell-2,5);c.fill();c.strokeStyle='#3e2a17';c.strokeRect(px+5,py+5,cell-10,cell-10)}
      else{c.fillStyle='#c9a86a';c.fillRect(px,py,cell,cell);
        if(g==='.'||g==='*'){circ(c,px+cell/2,py+cell/2,cell*.22,null,'#d32f2f',4);txt(c,'🦴',px+cell/2,py+cell/2,cell*.4,'#fff')}
        if(g==='o'){c.fillStyle='#a9743a';rr(c,px+4,py+4,cell-8,cell-8,6);c.fill();c.strokeStyle='#5d3a17';c.lineWidth=3;c.strokeRect(px+8,py+8,cell-16,cell-16);c.beginPath();c.moveTo(px+8,py+8);c.lineTo(px+cell-8,py+cell-8);c.moveTo(px+cell-8,py+8);c.lineTo(px+8,py+cell-8);c.stroke()}
        if(g==='@')txt(c,'🐍',px+cell/2,py+cell/2,cell*.72,'#fff');
      }
    }));
    txt(c,'SOKOBAN - push every crate onto a bone pad',cx,by+bh-18,14,'#ffe0b2');
  }else if(id==='hc-009690'){ // MINESWEEPER grid, numbers, flags, mines
    c.fillStyle='#37474f';c.fillRect(bx,by,bw,bh);
    const cols=9,rows=9,cell=Math.min(bw/cols,(bh-64)/rows)*.96,ox=cx-cols*cell/2,oy=by+34+(bh-64-rows*cell)/2;
    const mines=new Set(['2,1','6,2','4,4','7,6','1,7','5,8']);
    const numColor=['','#1976d2','#388e3c','#d32f2f','#7b1fa2','#f57c00','#0097a7','#424242','#616161'];
    const count=(i,j)=>{let n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(mines.has((i+a)+','+(j+b)))n++;return n};
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const px=ox+i*cell,py=oy+j*cell,key=i+','+j,revealed=(i+j)%3!==0||mines.has(key)&&j<3;
      if(!revealed){c.fillStyle='#90a4ae';rr(c,px+1,py+1,cell-2,cell-2,5);c.fill();c.fillStyle='#cfd8dc';rr(c,px+3,py+3,cell-6,7,3);c.fill();
        if(mines.has(key))txt(c,'🚩',px+cell/2,py+cell/2,cell*.55,'#fff');}
      else{c.fillStyle='#eceff1';rr(c,px+1,py+1,cell-2,cell-2,3);c.fill();
        if(mines.has(key)){circ(c,px+cell/2,py+cell/2,cell*.3,'#212121');txt(c,'💣',px+cell/2,py+cell/2,cell*.55,'#fff')}
        else{const n=count(i,j);if(n)txt(c,String(n),px+cell/2,py+cell/2,cell*.58,numColor[n])}}
    }
    txt(c,'💣 '+(mines.size)+'   🚩 flags   🍎 '+score,cx,by+22,17,'#fff');
    txt(c,'MINESWEEPER - numbers = nearby mines',cx,by+bh-16,14,'#eceff1');
  }else if(id==='hc-009691'){ // PINBALL table, ball, flippers, bumpers, lanes, plunger
    const tw=Math.min(bw*.72,380),th=bh-16,tx=cx-tw/2-14,ty=by+8;
    c.fillStyle='#1a237e';c.fillRect(bx,by,bw,bh);
    rr(c,tx,ty,tw,th,tw*.42);c.fillStyle='#283593';c.fill();c.strokeStyle='#ffd23f';c.lineWidth=5;c.stroke();
    // lanes at top
    for(let i=0;i<4;i++){const lx=tx+tw*(.2+i*.2);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;
      c.beginPath();c.moveTo(lx,ty+18);c.lineTo(lx,ty+74);c.stroke();
      circ(c,lx+tw*.1,ty+40,9,Math.floor(t*2+i)%4===0?'#ffd23f':'#5c6bc0','#fff',2)}
    txt(c,'SNAKE PINBALL',tx+tw/2,ty+88,15,'#ffd23f');
    // bumpers
    [[.32,.40,'#ff5d73'],[.68,.40,'#6ee7ff'],[.5,.56,'#ffd23f']].forEach(([fx,fy,col],i)=>{
      const px=tx+tw*fx,py=ty+th*fy,flash=Math.floor(t*3+i)%3===0;
      circ(c,px,py,30,flash?'#fff':col,'#fff',5);circ(c,px,py,17,col,'rgba(0,0,0,.35)',3);
      txt(c,'100',px,py,13,'#fff')});
    // slingshots and ramps
    c.fillStyle='#69f0ae';c.beginPath();c.moveTo(tx+22,ty+th*.68);c.lineTo(tx+74,ty+th*.78);c.lineTo(tx+22,ty+th*.82);c.closePath();c.fill();
    c.beginPath();c.moveTo(tx+tw-22,ty+th*.68);c.lineTo(tx+tw-74,ty+th*.78);c.lineTo(tx+tw-22,ty+th*.82);c.closePath();c.fill();
    c.strokeStyle='rgba(110,231,255,.8)';c.lineWidth=10;c.beginPath();c.arc(tx+tw/2,ty+th*.62,tw*.34,Math.PI*1.08,Math.PI*1.92);c.stroke();
    // ball bouncing around bumpers
    const ballX=tx+tw*(.5+.34*Math.sin(t*2.7)),ballY=ty+th*(.42+.3*Math.abs(Math.sin(t*3.4)));
    circ(c,ballX,ballY,13,'#f5f5f5','#90a4ae',3);circ(c,ballX-4,ballY-4,4,'#fff');
    // flippers, tap left or right half
    c.strokeStyle='#fff';c.lineWidth=13;c.lineCap='round';
    c.beginPath();c.moveTo(tx+tw*.34,ty+th-46);c.lineTo(tx+tw*.34+58,ty+th-46+(hitSide==='left'?-20:16));c.stroke();
    c.beginPath();c.moveTo(tx+tw*.66,ty+th-46);c.lineTo(tx+tw*.66-58,ty+th-46+(hitSide==='right'?-20:16));c.stroke();
    circ(c,tx+tw*.34,ty+th-46,9,'#ffd23f');circ(c,tx+tw*.66,ty+th-46,9,'#ffd23f');
    txt(c,'DRAIN',tx+tw/2,ty+th-16,12,'#ff8a80');
    // plunger lane on the right
    const px=tx+tw+18;c.strokeStyle='#ffd23f';c.lineWidth=4;c.strokeRect(px,ty+30,26,th-60);
    circ(c,px+13,ty+th-90-Math.abs(Math.sin(t*1.6))*70,11,'#f5f5f5','#90a4ae',3);
    c.fillStyle='#ff5d73';rr(c,px+3,ty+th-52,20,34,6);c.fill();
    txt(c,'PLUNGER',px+13,ty+16,10,'#ffd23f');
    txt(c,'SCORE '+(score*1000+700),bx+16,by+24,18,'#fff','left');
    txt(c,'tap left / right = flippers',bx+16,by+50,13,'#cfe0ff','left');
  }else if(id==='hc-009692'){ // TOWER DEFENSE path, towers, enemies, vault
    c.fillStyle='#1b3a24';c.fillRect(bx,by,bw,bh);
    for(let i=0;i<40;i++){c.fillStyle=i%2?'rgba(255,255,255,.045)':'rgba(0,0,0,.08)';c.fillRect(bx+(i%8)*bw/8,by+Math.floor(i/8)*bh/5,bw/8,bh/5)}
    const path=[[bx+10,by+bh*.22],[bx+bw*.62,by+bh*.22],[bx+bw*.62,by+bh*.52],[bx+bw*.3,by+bh*.52],[bx+bw*.3,by+bh*.8],[bx+bw-70,by+bh*.8]];
    c.strokeStyle='#c9a86a';c.lineWidth=34;c.lineJoin='round';c.lineCap='round';
    c.beginPath();path.forEach(([px,py],i)=>i?c.lineTo(px,py):c.moveTo(px,py));c.stroke();
    c.strokeStyle='rgba(90,60,25,.55)';c.lineWidth=3;c.setLineDash([12,12]);c.stroke();c.setLineDash([]);
    const towers=[[.3,.38],[.78,.38],[.46,.66],[.82,.66]];
    towers.forEach(([fx,fy],i)=>{const px=bx+bw*fx,py=by+bh*fy;
      circ(c,px,py,52,null,'rgba(255,210,63,.35)',2);
      c.fillStyle='#8d6e63';rr(c,px-20,py-24,40,48,8);c.fill();
      c.fillStyle='#5d4037';rr(c,px-25,py-34,50,16,6);c.fill();
      txt(c,'🦌',px,py-2,24,'#fff');
      const ex=bx+((t*70+i*90)%(bw-90)),ey=by+bh*.22;
      c.strokeStyle='rgba(255,235,59,.9)';c.lineWidth=3;c.beginPath();c.moveTo(px,py-20);c.lineTo(ex,ey);c.stroke();});
    for(let i=0;i<6;i++){const ex=bx+20+((t*70+i*86)%(bw-110)),ey=by+bh*.22+Math.sin(t*6+i)*4;
      txt(c,'🦌',ex,ey,30,'#fff');
      rr(c,ex-18,ey-30,36,7,3);c.fillStyle='rgba(0,0,0,.5)';c.fill();
      rr(c,ex-18,ey-30,36*(1-(i%4)/5),7,3);c.fillStyle='#69f0ae';c.fill();}
    txt(c,'🏰',bx+bw-42,by+bh*.8,44,'#fff');txt(c,'BONE VAULT',bx+bw-42,by+bh*.8+36,11,'#ffd23f');
    txt(c,'WAVE '+(1+Math.floor(score/4))+'   🍎 '+score+'/'+(target||14),bx+16,by+24,17,'#fff','left');
    txt(c,'TOWER DEFENSE - hold the lane',cx,by+bh-16,14,'#b7ffc4');
  }
  c.restore();
  txt(c,'🍎 '+score+' / '+(target||'-')+(timeLeft?('   ⏱ '+Math.ceil(timeLeft)+'s'):''),x+w/2,y+h-20,16,m3.foot);
}
