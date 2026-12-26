// New era hybrid HUD (2026-12-26): every per-mode file mode map is true
// 3D geometry in the three.js scene (hybrid-3d.js and rhythm-3d.js):
// 3D chessboard with pieces the snake drags, pong court, maze walls,
// falling blocks well, dice track, taiko drum lane, breakout wall,
// sokoban crates, minesweeper field, pinball table, tower defense lane.
// This canvas is HUD only, Material 3 Expressive containment, no flat
// 2D playfield. The snake steers with WASD, arrows, swipe or D-pad and
// eats apples for the target while its head controls the hybrid game.
import {preemptMs,fadeInMs,circleRadius,accuracy,sliderBallAt,clamp,gradeFor,rhythmPhase} from './rhythm-osu.js';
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
  const {mode,label,score,target,timeLeft,judge,combo}=info;
  c.clearRect(0,0,W,H);
  // Material 3 Expressive HUD only. Every hybrid map is true 3D geometry
  // in the three.js scene (hybrid-3d.js, rhythm-3d.js). This canvas never
  // draws a flat playfield, board, court or lane. No 2D playfield.
  const dark=typeof matchMedia!=='undefined'&&matchMedia('(prefers-color-scheme: dark)').matches
    &&!(typeof document!=='undefined'&&document.documentElement.dataset.theme==='light')
    ||(typeof document!=='undefined'&&document.documentElement.dataset.theme==='dark');
  const m3=dark?{bar:'#4F378B',onBar:'#EADDFF',foot:'#D0BCFF',panel:'rgba(33,31,38,.88)'}
               :{bar:'#EADDFF',onBar:'#21005D',foot:'#6750A4',panel:'rgba(247,242,250,.88)'};
  if(info.rhythm3d&&info.rhythm&&info.rhythm.state){
    // Rhythm map is 3D geometry. HUD: HP, score, accuracy, combo, bursts.
    const st=info.rhythm.state,now=info.rhythm.timeMs;
    const top=H<900?196:148; // below chips and camera buttons, safe area
    rr(c,12,top,Math.min(W*.42,190),34,17);c.fillStyle=m3.bar;c.fill();
    rr(c,18,top+11,Math.min(W*.42,190)-12,12,6);c.fillStyle='rgba(255,255,255,.35)';c.fill();
    rr(c,18,top+11,(Math.min(W*.42,190)-12)*st.hp/100,12,6);
    c.fillStyle=st.hp>30?'#2e7d32':'#ba1a1a';c.fill();
    txt(c,'HP',26,top+17,10,'#fff','left');
    rr(c,W-172,top,160,52,20);c.fillStyle=m3.bar;c.fill();
    txt(c,String(st.score).padStart(8,'0'),W-24,top+17,19,m3.onBar,'right');
    txt(c,accuracy(st.counts).toFixed(2)+'%',W-24,top+39,13,m3.onBar,'right');
    txt(c,st.combo+'x',18,H-118,30,'#fff','left');
    const phase=rhythmPhase(st,now);
    if(phase==='countdown')
      txt(c,String(Math.max(1,Math.ceil(-now/500))),W/2,H*.38,72,'#fff');
    if(phase==='break')txt(c,'BREAK',W/2,H*.38,40,'#fff');
    if(st.mods&&st.mods.length)
      txt(c,st.mods.join(' '),W-24,top+72,14,m3.onBar,'right');
    const prog=clamp(now/Math.max(1,st.map.durationMs),0,1);
    rr(c,12,top+42,W-24,6,3);c.fillStyle='rgba(255,255,255,.25)';c.fill();
    rr(c,12,top+42,(W-24)*prog,6,3);c.fillStyle=m3.foot;c.fill();
    for(const b of st.bursts){
      const age=(now-b.at)/700;c.globalAlpha=Math.max(0,1-age);
      txt(c,b.label,W/2,H*.3-age*40,44,b.label==='300'?'#6ee7ff':b.label==='100'?'#69f0ae':b.label==='50'?'#ffb35c':'#ff5d73');
      c.globalAlpha=1;
    }
    if(st.finished)txt(c,gradeFor(st.counts)+'  CLEAR! '+accuracy(st.counts).toFixed(2)+'%  max combo '+st.maxCombo,W/2,H*.42,24,'#fff');
    if(st.failed)txt(c,'FAILED',W/2,H*.42,44,'#ff5d73');
    if(judge&&!st.bursts.length)txt(c,judge,W/2,H*.3,40,'#fff');
    return;
  }
  // Hybrid 3D HUD: M3E floating toolbar pill with title and live status,
  // score containment at the bottom, judgement burst in the middle.
  const title=(info.hybridTitle||label||mode).replace(/^\S+\s/,'');
  const status=info.hybridStatus||'';
  const pillW=Math.min(W-24,640),pillX=(W-pillW)/2,top=W<700?198:148;
  rr(c,pillX,top,pillW,status?64:44,24);c.fillStyle=m3.panel;c.fill();
  c.strokeStyle=m3.bar;c.lineWidth=2;c.stroke();
  txt(c,title,W/2,top+22,Math.min(20,pillW/20),m3.onBar);
  if(status){
    let line=status;
    c.font='700 13px system-ui,sans-serif';
    while(line.length>8&&c.measureText(line).width>pillW-28)
      line=line.slice(0,-2);
    if(line!==status)line=line.trimEnd()+'...';
    txt(c,line,W/2,top+47,13,m3.foot, 'center',700);
  }
  const foot='🍎 '+score+' / '+(target||'-')+
    (timeLeft?('   ⏱ '+Math.ceil(timeLeft)+'s'):'')+
    (combo?('   🔥 '+combo+' combo'):'');
  const fw=Math.min(W-24,340);
  rr(c,(W-fw)/2,H-(W<700?182:118),fw,40,20);c.fillStyle=m3.panel;c.fill();
  c.strokeStyle=m3.bar;c.lineWidth=2;c.stroke();
  txt(c,foot,W/2,H-(W<700?162:98),16,m3.onBar);
  if(judge)txt(c,judge,W/2,H*.3,42,'#fff');
}
