// True 3D hybrid maps for the New era modes (2026-12-26).
// Jan example: chess is a 3D chessboard map and you steer the snake to
// move the pieces. Every hybrid map here is geometry in the existing
// three.js scene under a perspective camera, never a flat 2D overlay.
// The 3D snake is the controller: its head selects, pushes, strikes and
// aims, its body is the paddle, trail and drag rope, and apples, growth
// and tail collision stay live in the main game underneath.
// All pieces, courts, crates, drums and tables are original procedural
// geometry drawn in code. No copied assets, names or branding.
export const HYBRID_KINDS={
  'hc-009681':'pong','hc-009682':'maze','hc-009683':'falling',
  'hc-009684':'chess','hc-009685':'dice','hc-009687':'taiko',
  'hc-009688':'breakout','hc-009689':'sokoban','hc-009690':'mines',
  'hc-009691':'pinball','hc-009692':'tower',
  'hc-010533':'pong', 'hc-010534':'maze', 'hc-010535':'falling', 'hc-010536':'chess', 'hc-010537':'dice', 'hc-010538':'taiko', 'hc-010539':'breakout', 'hc-010540':'sokoban', 'hc-010541':'mines', 'hc-010542':'pinball', 'hc-010543':'tower', 'hc-010544':'chess', 'hc-011052':'pong', 'hc-011053':'maze', 'hc-011054':'falling', 'hc-011055':'chess', 'hc-011056':'dice', 'hc-011057':'taiko', 'hc-011058':'breakout', 'hc-011059':'sokoban', 'hc-011060':'mines', 'hc-011061':'pinball', 'hc-011062':'tower', 'hc-011063':'chess', 'hc-011064':'pong', 'hc-011065':'maze', 'hc-011066':'falling', 'hc-011067':'chess', 'hc-011068':'dice', 'hc-011070':'taiko', 'hc-011071':'breakout', 'hc-011072':'sokoban', 'hc-011073':'mines', 'hc-011074':'pinball', 'hc-011075':'tower', 'hc-011076':'pong', 'hc-011077':'maze', 'hc-011078':'falling', 'hc-011079':'chess', 'hc-011080':'dice', 'hc-011082':'taiko', 'hc-011083':'breakout', 'hc-011084':'sokoban', 'hc-011085':'mines', 'hc-011086':'pinball', 'hc-011087':'tower',
  'hc-011088':'timeloop', 'hc-011089':'pocket', 'hc-011090':'joker', 'hc-011091':'possess', 'hc-011092':'bomb', 'hc-011093':'stretch', 'hc-011094':'audio', 'hc-011095':'deck', 'hc-011096':'bullet', 'hc-011097':'portalboss', 'hc-011098':'perspective', 'hc-011099':'impossible', 'hc-011100':'mathkey',
};
export const HYBRID_TEMPO={'hc-010533':1.18,'hc-010534':1.05,'hc-010535':1.22,'hc-010536':0.92,'hc-010537':1.25,'hc-010538':1.15,'hc-010539':1.12,'hc-010540':0.95,'hc-010541':1.0,'hc-010542':1.28,'hc-010543':1.1,'hc-010544':1.35, 'hc-011052':1.08, 'hc-011053':1.0, 'hc-011054':1.14, 'hc-011055':0.9, 'hc-011056':1.2, 'hc-011057':1.22, 'hc-011058':1.1, 'hc-011059':0.94, 'hc-011060':1.02, 'hc-011061':1.3, 'hc-011062':1.06, 'hc-011063':1.18, 'hc-011064':1.22, 'hc-011065':1.05, 'hc-011066':1.15, 'hc-011067':1.18, 'hc-011068':1.08, 'hc-011070':1.26, 'hc-011071':1.2, 'hc-011072':1.02, 'hc-011073':1.12, 'hc-011074':1.28, 'hc-011075':1.1, 'hc-011076':1.16, 'hc-011077':0.98, 'hc-011078':1.08, 'hc-011079':0.94, 'hc-011080':1.14, 'hc-011082':1.32, 'hc-011083':1.18, 'hc-011084':0.9, 'hc-011085':1.04, 'hc-011086':1.36, 'hc-011087':1.02, 'hc-011088':0.96, 'hc-011089':1.04, 'hc-011090':1.0, 'hc-011091':1.08, 'hc-011092':1.16, 'hc-011093':0.94, 'hc-011094':0.98, 'hc-011095':1.02, 'hc-011096':1.12, 'hc-011097':1.2, 'hc-011098':0.92, 'hc-011099':1.06, 'hc-011100':0.95};
export const tempoOf=mode=>HYBRID_TEMPO[String(mode||'').slice(0,9)]||1;
export const kindOf=mode=>HYBRID_KINDS[String(mode||'').slice(0,9)]||null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// Nowa Era Matematyka z Kluczem: deterministic question deck, answers are
// the true result plus two near misses, correct pad rotates so position
// alone never solves it. Wrong answer costs a layer point, never locks.
export const MATH_QUESTIONS=[
  {text:'7 + 5 = ?',answer:12},{text:'9 - 4 = ?',answer:5},
  {text:'6 x 3 = ?',answer:18},{text:'15 / 3 = ?',answer:5},
  {text:'8 + 9 = ?',answer:17},{text:'4 x 4 = ?',answer:16},
  {text:'20 - 7 = ?',answer:13},{text:'36 / 6 = ?',answer:6},
  {text:'11 + 8 = ?',answer:19},{text:'7 x 3 = ?',answer:21}];
export function makeMathQuestion(i){
  const q=MATH_QUESTIONS[((i%MATH_QUESTIONS.length)+MATH_QUESTIONS.length)%MATH_QUESTIONS.length];
  const wrong=[q.answer+1,q.answer-2];
  const options=[...wrong];options.splice(i%3,0,q.answer);
  return{text:q.text,answer:q.answer,options,correct:i%3}}
const GLYPH={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
export const PIECE_VALUE={p:1,n:3,b:3,r:5,q:9,k:100};

// ---------- chess engine: legal moves, check, mate, stalemate ----------
// Board index = rank*8+file. Rank 0 is White home rank (near camera),
// rank 7 is Black home rank. File 0 is a-file on the left.
export function initialChess(){
  const back=['r','n','b','q','k','b','n','r'],board=new Array(64).fill(null);
  back.forEach((t,f)=>{board[f]={t,c:'w'};board[56+f]={t,c:'b'};
    board[8+f]={t:'p',c:'w'};board[48+f]={t:'p',c:'b'}});
  return{board,turn:'w',castling:{wK:true,wQ:true,bK:true,bQ:true},
    ep:null,halfmove:0,fullmove:1,captured:{w:[],b:[]},
    selected:null,lastMove:null,status:'White to move',over:false,aiAt:0};
}
const fileOf=i=>i%8,rankOf=i=>Math.floor(i/8);
const inside=(f,r)=>f>=0&&f<8&&r>=0&&r<8;
const idx=(f,r)=>r*8+f;
export const squareName=i=>'abcdefgh'[fileOf(i)]+(rankOf(i)+1);
// Snake head cell on the arena -> chess square under the head.
export function squareFromHead(head,arena=21){
  const f=clamp(Math.floor((head.x+.5)/arena*8),0,7);
  const r=7-clamp(Math.floor((head.z+.5)/arena*8),0,7);
  return idx(f,r);
}
function pseudoMoves(st,i){
  const p=st.board[i];if(!p)return[];
  const f=fileOf(i),r=rankOf(i),out=[];
  const foe=p.c==='w'?'b':'w';
  const add=(tf,tr,extra={})=>{if(!inside(tf,tr))return false;
    const to=idx(tf,tr),q=st.board[to];
    if(q&&q.c===p.c)return false;
    out.push({from:i,to,capture:q?q.t:(extra.ep?'p':null),...extra});
    return!q};
  if(p.t==='p'){
    const dir=p.c==='w'?1:-1,start=p.c==='w'?1:6,last=p.c==='w'?7:0;
    const promo=tr=>tr===last?{promotion:'q'}:{};
    if(inside(f,r+dir)&&!st.board[idx(f,r+dir)]){
      add(f,r+dir,promo(r+dir));
      if(r===start&&!st.board[idx(f,r+2*dir)])
        add(f,r+2*dir,{double:true});
    }
    for(const df of[-1,1]){
      const tf=f+df,tr=r+dir;if(!inside(tf,tr))continue;
      const q=st.board[idx(tf,tr)];
      if(q&&q.c===foe)add(tf,tr,promo(tr));
      else if(st.ep===idx(tf,tr))add(tf,tr,{ep:true});
    }
  }else if(p.t==='n'){
    for(const[df,dr]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])
      add(f+df,r+dr);
  }else if(p.t==='k'){
    for(let df=-1;df<=1;df++)for(let dr=-1;dr<=1;dr++)
      if(df||dr)add(f+df,r+dr);
    const home=p.c==='w'?0:7;
    if(r===home&&f===4){
      const rights=p.c==='w'?['wK','wQ']:['bK','bQ'];
      const safe=sqs=>sqs.every(s=>!isAttacked(st,s,foe));
      if(st.castling[rights[0]]&&!st.board[idx(5,home)]&&!st.board[idx(6,home)]
        &&st.board[idx(7,home)]?.t==='r'&&safe([i,idx(5,home),idx(6,home)]))
        out.push({from:i,to:idx(6,home),castle:'K'});
      if(st.castling[rights[1]]&&!st.board[idx(3,home)]&&!st.board[idx(2,home)]
        &&!st.board[idx(1,home)]&&st.board[idx(0,home)]?.t==='r'
        &&safe([i,idx(3,home),idx(2,home)]))
        out.push({from:i,to:idx(2,home),castle:'Q'});
    }
  }else{
    const dirs=p.t==='r'?[[1,0],[-1,0],[0,1],[0,-1]]
      :p.t==='b'?[[1,1],[1,-1],[-1,1],[-1,-1]]
      :[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    for(const[df,dr]of dirs){let tf=f+df,tr=r+dr;
      while(add(tf,tr)){tf+=df;tr+=dr}}
  }
  return out;
}
export function isAttacked(st,sq,by){
  const f=fileOf(sq),r=rankOf(sq);
  const pawnRank=by==='w'?r-1:r+1;
  for(const df of[-1,1])if(inside(f+df,pawnRank)){
    const q=st.board[idx(f+df,pawnRank)];
    if(q&&q.c===by&&q.t==='p')return true}
  for(const[df,dr]of[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]])
    if(inside(f+df,r+dr)){const q=st.board[idx(f+df,r+dr)];
      if(q&&q.c===by&&q.t==='n')return true}
  for(let df=-1;df<=1;df++)for(let dr=-1;dr<=1;dr++){
    if(!df&&!dr)continue;
    if(inside(f+df,r+dr)){const q=st.board[idx(f+df,r+dr)];
      if(q&&q.c===by&&q.t==='k')return true}}
  const rays=[[[1,0],[-1,0],[0,1],[0,-1],'rq'],
    [[1,1],[1,-1],[-1,1],[-1,-1],'bq']];
  for(const group of rays){const types=group[4];
    for(let k=0;k<4;k++){const[df,dr]=group[k];let tf=f+df,tr=r+dr;
      while(inside(tf,tr)){const q=st.board[idx(tf,tr)];
        if(q){if(q.c===by&&types.includes(q.t))return true;break}
        tf+=df;tr+=dr}}}
  return false;
}
function kingSquare(st,color){
  return st.board.findIndex(p=>p&&p.t==='k'&&p.c===color);
}
function cloneChess(st){
  return{...st,board:st.board.map(p=>p?{...p}:null),
    castling:{...st.castling},
    captured:{w:[...st.captured.w],b:[...st.captured.b]}};
}
function applyRaw(st,m){
  const p=st.board[m.from],foe=p.c==='w'?'b':'w';
  let captured=st.board[m.to];
  if(m.ep){const capSq=idx(fileOf(m.to),rankOf(m.from));
    captured=st.board[capSq];st.board[capSq]=null}
  st.board[m.to]=m.promotion?{t:m.promotion,c:p.c}:p;
  st.board[m.from]=null;
  if(m.castle){const home=p.c==='w'?0:7;
    if(m.castle==='K'){st.board[idx(5,home)]=st.board[idx(7,home)];
      st.board[idx(7,home)]=null}
    else{st.board[idx(3,home)]=st.board[idx(0,home)];
      st.board[idx(0,home)]=null}}
  if(p.t==='k'){if(p.c==='w'){st.castling.wK=st.castling.wQ=false}
    else{st.castling.bK=st.castling.bQ=false}}
  const rookHome={0:'wQ',7:'wK',56:'bQ',63:'bK'};
  if(rookHome[m.from])st.castling[rookHome[m.from]]=false;
  if(rookHome[m.to])st.castling[rookHome[m.to]]=false;
  st.ep=m.double?idx(fileOf(m.from),(rankOf(m.from)+rankOf(m.to))/2):null;
  st.halfmove=(p.t==='p'||captured)?0:st.halfmove+1;
  if(p.c==='b')st.fullmove++;
  st.turn=foe;st.lastMove=m;
  return captured;
}
export function legalMoves(st,color=st.turn){
  const out=[];
  st.board.forEach((p,i)=>{
    if(!p||p.c!==color)return;
    for(const m of pseudoMoves(st,i)){
      const next=cloneChess(st);applyRaw(next,m);
      if(!isAttacked(next,kingSquare(next,color),color==='w'?'b':'w'))
        out.push(m);
    }});
  return out;
}
export function chessStatus(st){
  const moves=legalMoves(st,st.turn);
  const check=isAttacked(st,kingSquare(st,st.turn),st.turn==='w'?'b':'w');
  if(!moves.length)return check
    ?{over:true,check:true,mate:true,winner:st.turn==='w'?'b':'w',
      text:(st.turn==='w'?'Black':'White')+' wins by checkmate'}
    :{over:true,check:false,mate:false,winner:null,text:'Stalemate, draw'};
  if(st.halfmove>=100)
    return{over:true,check,mate:false,winner:null,text:'Draw, fifty moves'};
  return{over:false,check,mate:false,winner:null,
    text:(st.turn==='w'?'White':'Black')+' to move'+(check?', check!':'')};
}
export function applyChessMove(st,m){
  const piece=st.board[m.from];
  const captured=applyRaw(st,m);
  if(captured)st.captured[piece.c].push(captured.t);
  st.selected=null;
  const s=chessStatus(st);st.over=s.over;st.status=s.text;
  return{captured:captured?captured.t:null,status:s,piece:piece.t};
}
export function bestChessMove(st,color='b'){
  const moves=legalMoves(st,color);if(!moves.length)return null;
  let best=null,bestScore=-Infinity;
  for(const m of moves){
    const next=cloneChess(st);const cap=applyRaw(next,m);
    let score=(cap?PIECE_VALUE[cap.t]*10:0)
      +(m.promotion?90:0)+(m.castle?4:0);
    const f=fileOf(m.to),r=rankOf(m.to);
    score+=3-Math.abs(3.5-f)*.4-Math.abs(3.5-r)*.25;
    const reply=legalMoves(next,next.turn);
    if(!reply.length&&isAttacked(next,kingSquare(next,next.turn),color))
      score+=10000;
    // do not hang the moved piece for free
    if(isAttacked(next,m.to,next.turn))
      score-=PIECE_VALUE[next.board[m.to].t]*6;
    score+=((m.from*31+m.to*17)%7)*.01; // deterministic tie break
    if(score>bestScore){bestScore=score;best=m}
  }
  return best;
}

// ---------- three.js hybrid stage ----------
export function createHybrid3D(THREE,scene,arena=21){
  const group=new THREE.Group();group.visible=false;scene.add(group);
  const HALF=(arena-1)/2,EDGE=arena/2;
  let state=null,builtKind=null;
  const mat=(color,opt={})=>new THREE.MeshStandardMaterial(
    {color,roughness:.5,metalness:.06,...opt});
  function add(mesh,x=0,y=0,z=0,parent=group){
    mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;
    parent.add(mesh);return mesh}
  const box=(w,h,d,color,opt)=>new THREE.Mesh(
    new THREE.BoxGeometry(w,h,d),mat(color,opt));
  const cyl=(rt,rb,h,color,opt,seg=20)=>new THREE.Mesh(
    new THREE.CylinderGeometry(rt,rb,h,seg),mat(color,opt));
  const sph=(r,color,opt)=>new THREE.Mesh(
    new THREE.SphereGeometry(r,20,16),mat(color,opt));
  const cone=(r,h,color,opt,seg=18)=>new THREE.Mesh(
    new THREE.ConeGeometry(r,h,seg),mat(color,opt));
  const torus=(r,t,color,opt)=>new THREE.Mesh(
    new THREE.TorusGeometry(r,t,12,44),mat(color,opt));
  function textSprite(text,color='#ffffff',size=1){
    const cv=document.createElement('canvas');cv.width=cv.height=128;
    const c=cv.getContext('2d');c.fillStyle=color;
    c.textAlign='center';let fs=72;c.font='800 '+fs+'px system-ui,sans-serif';while(c.measureText(text).width>116&&fs>20){fs-=6;c.font='800 '+fs+'px system-ui,sans-serif'}
    c.textBaseline='middle';c.fillText(text,64,68);
    const tex=new THREE.CanvasTexture(cv);tex.anisotropy=4;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial(
      {map:tex,transparent:true,depthWrite:false}));
    sp.scale.set(size,size,1);return sp}
  function slab(color,edge){
    add(box(arena+.7,.36,arena+.7,color,{roughness:.65}),0,.02,0);
    for(const[px,pz,w,d]of[[0,-EDGE-.5,arena+1.3,.32],[0,EDGE+.5,arena+1.3,.32],
        [-EDGE-.5,0,.32,arena+1.3],[EDGE+.5,0,.32,arena+1.3]])
      add(box(w,.55,d,edge,{emissive:edge,emissiveIntensity:.35}),px,.16,pz);
    for(const sx of[-1,1])for(const sz of[-1,1]){
      add(cyl(.15,.22,2.4,edge,{emissive:edge,emissiveIntensity:.4}),
        sx*(EDGE+.5),1.2,sz*(EDGE+.5));
      add(sph(.32,0xffd8e4,{emissive:0xb5838d,emissiveIntensity:.7}),
        sx*(EDGE+.5),2.65,sz*(EDGE+.5))}}
  function clear(){
    group.traverse(n=>{if(n.geometry)n.geometry.dispose();
      if(n.material){if(n.material.map)n.material.map.dispose();
        n.material.dispose()}});
    group.clear();state=null;builtKind=null}
  const headWorld=head=>({x:head.x-HALF,z:head.z-HALF});

  // ----- chess: 3D board, snake head selects, body drags the piece -----
  function makePiece(t,c,scale=1){
    const g=new THREE.Group();
    const body=c==='w'?0xf3e5cf:0x3a2a20;
    const trim=c==='w'?0xb5838d:0xd0bcff;
    const opt={roughness:.38,metalness:.12};
    add(cyl(.78,.92,.28,body,opt,24),0,.14,0,g);
    add(torus(.72,.09,trim,{emissive:trim,emissiveIntensity:.25}),0,.3,0,g)
      .rotation.x=Math.PI/2;
    if(t==='p'){add(cyl(.34,.52,.62,body,opt),0,.58,0,g);
      add(sph(.42,body,opt),0,1.12,0,g)}
    else if(t==='r'){add(cyl(.52,.62,.95,body,opt,18),0,.75,0,g);
      add(cyl(.68,.68,.3,body,opt,18),0,1.36,0,g);
      for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;
        add(box(.34,.34,.34,body,opt),Math.cos(a)*.46,1.66,Math.sin(a)*.46,g)}}
    else if(t==='n'){add(cyl(.42,.6,.7,body,opt),0,.6,0,g);
      const neck=add(box(.52,1.05,.62,body,opt),0,1.18,-.05,g);
      neck.rotation.x=-.42;
      const muzzle=add(box(.42,.42,.95,body,opt),0,1.52,-.48,g);
      muzzle.rotation.x=.5;
      add(cone(.16,.5,trim,opt),-.2,1.95,.18,g);
      add(cone(.16,.5,trim,opt),.2,1.95,.18,g);
      add(sph(.09,0x141218),-.24,1.62,-.42,g);
      add(sph(.09,0x141218),.24,1.62,-.42,g);
      for(let k=0;k<4;k++)add(box(.14,.5,.3,trim,opt),0,1.78-k*.24,.34-k*.1,g)}
    else if(t==='b'){add(cyl(.36,.58,.85,body,opt),0,.68,0,g);
      const mitre=add(cone(.52,1.15,body,opt,20),0,1.62,0,g);
      mitre.scale.z=.72;
      const slit=add(box(.1,.72,.62,trim,{emissive:trim,emissiveIntensity:.4}),
        0,1.62,0,g);slit.rotation.z=.6;
      add(sph(.17,trim,opt),0,2.32,0,g)}
    else if(t==='q'){add(cyl(.4,.66,1.05,body,opt),0,.78,0,g);
      add(cyl(.62,.42,.42,body,opt,20),0,1.5,0,g);
      for(let k=0;k<6;k++){const a=k/6*Math.PI*2;
        add(cone(.13,.52,trim,opt),Math.cos(a)*.48,1.92,Math.sin(a)*.48,g);
        add(sph(.13,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.5}),
          Math.cos(a)*.48,2.24,Math.sin(a)*.48,g)}
      add(sph(.24,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.6}),0,2.05,0,g)}
    else{add(cyl(.44,.68,1.15,body,opt),0,.84,0,g);
      add(cyl(.64,.46,.46,body,opt,20),0,1.62,0,g);
      add(box(.18,.72,.18,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.55}),
        0,2.2,0,g);
      add(box(.52,.18,.18,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.55}),
        0,2.28,0,g)}
    g.scale.setScalar(scale);
    if(c==='b')g.rotation.y=Math.PI;
    return g}
  function buildChess(){
    slab(0x2b2118,0x6750a4);
    const sq=arena/8,light=0xf0d9b5,dark=0x8a5a33;
    const squarePos=i=>({x:(fileOf(i)+.5)*sq-EDGE,
      z:((7-rankOf(i))+.5)*sq-EDGE});
    for(let i=0;i<64;i++){const p=squarePos(i);
      add(box(sq-.06,.34,sq-.06,(fileOf(i)+rankOf(i))%2?light:dark,
        {roughness:.55}),p.x,.2,p.z)}
    for(let f=0;f<8;f++){
      const a=textSprite('abcdefgh'[f],'#eaddff',.85);
      a.position.set((f+.5)*sq-EDGE,.7,EDGE+.55);group.add(a);
      const n=textSprite(String(f+1),'#eaddff',.85);
      n.position.set(-EDGE-.55,.7,((7-f)+.5)*sq-EDGE);group.add(n)}
    const st=initialChess();
    const piecesGroup=new THREE.Group();group.add(piecesGroup);
    const marksGroup=new THREE.Group();group.add(marksGroup);
    const trayGroup=new THREE.Group();group.add(trayGroup);
    let pieceMeshes=new Map(),lastHeadSq=null,dirty=true;
    function syncPieces(){
      piecesGroup.clear();pieceMeshes=new Map();
      st.board.forEach((p,i)=>{if(!p)return;
        const g=makePiece(p.t,p.c,sq/2.9);const pos=squarePos(i);
        g.position.set(pos.x,.37,pos.z);piecesGroup.add(g);
        pieceMeshes.set(i,g)});
      trayGroup.clear();
      st.captured.w.forEach((t,k)=>{
        const g=makePiece(t,'b',.34);
        g.position.set(-EDGE+1+k*1.05,.42,EDGE+1.15);trayGroup.add(g)});
      st.captured.b.forEach((t,k)=>{
        const g=makePiece(t,'w',.34);
        g.position.set(-EDGE+1+k*1.05,.42,-EDGE-1.15);trayGroup.add(g)});
    }
    function syncMarks(){
      marksGroup.clear();
      if(st.lastMove)for(const i of[st.lastMove.from,st.lastMove.to]){
        const p=squarePos(i);
        add(box(sq-.18,.1,sq-.18,0xffd23f,
          {transparent:true,opacity:.45,emissive:0xaa7700,emissiveIntensity:.5}),
          p.x,.42,p.z,marksGroup)}
      if(st.selected!==null){
        const p=squarePos(st.selected);
        const ring=add(torus(sq*.42,.1,0x69f0ae,
          {emissive:0x2e7d32,emissiveIntensity:.9}),p.x,.5,p.z,marksGroup);
        ring.rotation.x=Math.PI/2;
        for(const m of legalMoves(st,'w').filter(m=>m.from===st.selected)){
          const q=squarePos(m.to);
          if(m.capture){const r=add(torus(sq*.44,.11,0xff5d73,
            {emissive:0xba1a1a,emissiveIntensity:.9}),q.x,.52,q.z,marksGroup);
            r.rotation.x=Math.PI/2}
          else add(cyl(.34,.34,.16,0x69f0ae,
            {emissive:0x2e7d32,emissiveIntensity:.8}),q.x,.48,q.z,marksGroup)}}
      const checkSq=isAttacked(st,kingSquare(st,st.turn),
        st.turn==='w'?'b':'w')?kingSquare(st,st.turn):null;
      if(checkSq!==null){const p=squarePos(checkSq);
        const r=add(torus(sq*.48,.13,0xff1744,
          {emissive:0xba1a1a,emissiveIntensity:1.2}),p.x,.55,p.z,marksGroup);
        r.rotation.x=Math.PI/2;r.name='checkRing'}
      // turn banner ring around the board edge
      const turnColor=st.turn==='w'?0xf3e5cf:0x6750a4;
      add(box(arena+.9,.16,.24,turnColor,
        {emissive:turnColor,emissiveIntensity:.7}),
        0,.62,st.turn==='w'?EDGE+.5:-EDGE-.5,marksGroup);
    }
    function refresh(){syncPieces();syncMarks();dirty=false}
    function announce(events,res,mover){
      const m=st.lastMove;
      let msg=(mover==='w'?'White ':'Black ')+GLYPH[res.piece]+' '+
        squareName(m.from)+' to '+squareName(m.to);
      if(res.captured)msg+=' captures '+GLYPH[res.captured];
      if(m.castle)msg+=' castles';
      if(m.promotion)msg+=' promotes to queen';
      events.push({type:'toast',msg});
      if(mover==='w'&&res.captured)
        events.push({type:'points',n:PIECE_VALUE[res.captured],
          msg:'Capture +'+PIECE_VALUE[res.captured]});
      if(res.status.over)events.push({type:res.status.winner==='w'?'win'
        :res.status.winner==='b'?'lose':'toast',
        msg:res.status.text+(res.status.winner==='w'
          ?' - the snake checkmated the deer king!':'')});
      else if(res.status.check)
        events.push({type:'judge',label:'CHECK!'});
    }
    refresh();
    return{kind:'chess',chess:st,
      title:'Snake Chess - 3D board',
      instruction:'Steer the snake head onto a white piece to pick it up, drag it with your body to a green square',
      get status(){
        const capW=st.captured.w.map(t=>GLYPH[t]).join(' ')||'-';
        const capB=st.captured.b.map(t=>GLYPH[t]).join(' ')||'-';
        return st.status+(st.selected!==null
          ?' - carrying '+GLYPH[st.board[st.selected].t]+' from '+
            squareName(st.selected)+', drag to a green square':'')+
          ' - captured '+capW+' / lost '+capB},
      tap(side,head,events){
        if(st.selected!==null&&st.turn==='w'){
          st.selected=null;dirty=true;
          events.push({type:'toast',msg:'Piece put back down'})}},
      update(info,events){
        if(dirty)refresh();
        const ring=marksGroup.getObjectByName('checkRing');
        if(ring){const s=1+Math.sin(info.t*6)*.08;ring.scale.set(s,s,1)}
        // black reply, greedy engine move after a short think
        if(!st.over&&st.turn==='b'&&info.t>=st.aiAt){
          const m=bestChessMove(st,'b');
          if(m){const res=applyChessMove(st,m);announce(events,res,'b');
            dirty=true;refresh()}
        }
        if(st.over||st.turn!=='w')return;
        const sqHead=squareFromHead(info.head,arena);
        // carried piece rides the snake head, body is the drag rope
        if(st.selected!==null){
          const g=pieceMeshes.get(st.selected),hw=headWorld(info.head);
          if(g){g.position.x+=(hw.x-g.position.x)*.35;
            g.position.z+=(hw.z-g.position.z)*.35;
            g.position.y=.37+1.15+Math.sin(info.t*5)*.08;
            g.rotation.y+=.04}
        }
        if(sqHead===lastHeadSq)return;
        lastHeadSq=sqHead;
        const piece=st.board[sqHead];
        if(st.selected===null){
          if(piece&&piece.c==='w'){
            st.selected=sqHead;dirty=true;refresh();
            events.push({type:'judge',label:'PICK UP '+GLYPH[piece.t]});
            events.push({type:'toast',msg:'Carrying '+GLYPH[piece.t]+' from '+
              squareName(sqHead)+' - legal squares glow green'})}
          return}
        if(sqHead===st.selected)return;
        const move=legalMoves(st,'w')
          .find(m=>m.from===st.selected&&m.to===sqHead);
        if(move){
          const res=applyChessMove(st,move);
          st.aiAt=info.t+.8;announce(events,res,'w');
          dirty=true;refresh();return}
        if(piece&&piece.c==='w'){ // swap to another own piece
          st.selected=sqHead;dirty=true;refresh();
          events.push({type:'judge',label:'PICK UP '+GLYPH[piece.t]})}
        // illegal square: keep carrying, snake drags through squares
      }};
  }

  // ----- pong: 3D court, snake body is the right paddle -----
  function buildPong(){
    slab(0x14532d,0x69f0ae);
    add(box(.18,.5,arena,0xeaffea),0,.45,0);
    const ring=add(torus(3.2,.09,0xeaffea),0,.45,0);ring.rotation.x=Math.PI/2;
    const ball=add(sph(.55,0xffd23f,{emissive:0xaa7700,emissiveIntensity:.6}),
      0,.95,0);
    const padR=add(box(.7,1.5,4.6,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:.5}),
      EDGE-1,.95,0);
    const padL=add(box(.7,1.5,4.6,0xffd8e4,{emissive:0xb5838d,emissiveIntensity:.5}),
      -EDGE+1,.95,0);
    const st={ball:{x:0,z:0,vx:9,vz:5},you:0,deer:0,padLz:0};
    return{kind:'pong',title:'Snake Pong - 3D court',
      instruction:'Your snake head and body are the right paddle, block the ball',
      get status(){return 'You '+st.you+' - '+st.deer+' deer, first to 7'},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        padR.position.z=clamp(hw.z,-EDGE+2.4,EDGE-2.4);
        st.padLz+=clamp(st.ball.z-st.padLz,-info.dt*8,info.dt*8);
        padL.position.z=clamp(st.padLz,-EDGE+2.4,EDGE-2.4);
        const b=st.ball;b.x+=b.vx*info.dt;b.z+=b.vz*info.dt;
        if(Math.abs(b.z)>EDGE-.7){b.vz*=-1;b.z=clamp(b.z,-EDGE+.7,EDGE-.7)}
        if(b.x>EDGE-1.8&&b.vx>0&&Math.abs(b.z-padR.position.z)<2.7){
          b.vx=-Math.abs(b.vx)*1.04;b.vz+=(b.z-padR.position.z)*2.2;
          events.push({type:'judge',label:'BLOCK!'})}
        if(b.x<-EDGE+1.8&&b.vx<0&&Math.abs(b.z-padL.position.z)<2.7){
          b.vx=Math.abs(b.vx)*1.02;b.vz+=(b.z-padL.position.z)*2}
        if(b.x>EDGE+.5||b.x<-EDGE-.5){
          if(b.x<-EDGE-.5){st.you++;events.push({type:'points',n:1,msg:'Pong point!'});
            events.push({type:'judge',label:'GOAL!'})}
          else{st.deer++;events.push({type:'judge',label:'DEER GOAL'})}
          if(st.you>=7)events.push({type:'win',msg:'Pong won 7 - '+st.deer+'!'});
          b.x=0;b.z=0;b.vx=(st.you+st.deer)%2?9:-9;b.vz=4}
        ball.position.set(b.x,.95+Math.abs(Math.sin(info.t*7))*.18,b.z);
      }};
  }

  // ----- maze: 3D walls, pellets, ghost deer -----
  function buildMaze(){
    slab(0x101736,0x3555d6);
    const cols=13,rows=11,cw=arena/cols,ch=arena/rows;
    const walls=new Set(),pellets=new Map();
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const wall=i===0||j===0||i===cols-1||j===rows-1||((i*7+j*11)%5===0&&i%2===0);
      const x=(i+.5)*cw-EDGE,z=(j+.5)*ch-EDGE;
      if(wall){walls.add(i+','+j);
        add(box(cw-.12,1.7,ch-.12,0x3555d6,{emissive:0x1a237e,emissiveIntensity:.45}),
          x,1.05,z)}
      else pellets.set(i+','+j,add(sph(.22,0xffe9b0,
        {emissive:0xaa7700,emissiveIntensity:.7}),x,.62,z))}
    const ghostCols=[0xff5d73,0xffb3e2,0x6ee7ff,0xffb35c];
    const ghosts=ghostCols.map((c,k)=>{
      const g=new THREE.Group();
      add(sph(.72,c,{emissive:c,emissiveIntensity:.35}),0,1.05,0,g);
      add(cyl(.72,.8,.8,c,{emissive:c,emissiveIntensity:.3}),0,.55,0,g);
      add(cone(.14,.6,0x8a5a33),-.3,1.95,0,g);
      add(cone(.14,.6,0x8a5a33),.3,1.95,0,g);
      add(sph(.13,0xffffff),-.26,1.2,.62,g);
      add(sph(.13,0xffffff),.26,1.2,.62,g);
      g.position.set((k%2?7:-7),0,k<2?-5:5);group.add(g);
      return{g,x:g.position.x,z:g.position.z,cool:0}});
    const st={eaten:0};
    return{kind:'maze',title:'Snake Maze - 3D walls',
      instruction:'Eat the glowing pellets, dodge the ghost deer',
      get status(){return 'Pellets '+st.eaten+' eaten, '+pellets.size+' left'},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        const ci=clamp(Math.floor((hw.x+EDGE)/cw),0,cols-1);
        const cj=clamp(Math.floor((hw.z+EDGE)/ch),0,rows-1);
        const key=ci+','+cj;
        if(pellets.has(key)){group.remove(pellets.get(key));pellets.delete(key);
          st.eaten++;
          if(st.eaten%8===0)events.push({type:'points',n:1,msg:'Maze pellets +1'});
          if(!pellets.size)events.push({type:'win',msg:'Maze cleared!'})}
        ghosts.forEach((gh,k)=>{
          gh.cool=Math.max(0,gh.cool-info.dt);
          const dx=hw.x-gh.x,dz=hw.z-gh.z,d=Math.hypot(dx,dz)||1;
          const sp=k===0?2.1:1.5;
          gh.x+=dx/d*sp*info.dt+Math.sin(info.t*1.7+k)*info.dt;
          gh.z+=dz/d*sp*info.dt+Math.cos(info.t*1.3+k)*info.dt;
          gh.x=clamp(gh.x,-EDGE+1,EDGE-1);gh.z=clamp(gh.z,-EDGE+1,EDGE-1);
          gh.g.position.set(gh.x,Math.sin(info.t*5+k)*.14,gh.z);
          if(d<1.25&&gh.cool<=0){gh.cool=2.5;
            events.push({type:'judge',label:'GHOST DEER!'});
            events.push({type:'toast',msg:'A ghost deer bonked the snake head'})}});
      }};
  }

  // ----- falling blocks: 3D well, snake head aims the piece -----
  function buildFalling(){
    slab(0x16162e,0x8b93ff);
    const cols=10,rows=14,cell=1.42;
    const ox=-cols*cell/2,oz=2.5;
    for(const sx of[-1,1])add(box(.4,rows*.62,1.2,0x8b93ff,
      {emissive:0x3949ab,emissiveIntensity:.5}),sx*(cols*cell/2+.3),rows*.31,oz);
    add(box(cols*cell+1,.4,1.4,0x8b93ff),0,.2,oz);
    const shapes=[[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[1,1]],
      [[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[2,1]],
      [[1,0],[2,0],[0,1],[1,1]]];
    const colors=[0x39d3f3,0xb388ff,0xffd23f,0xff8a80,0x69f0ae];
    const stack=new Map(); // "c,r" -> mesh, r 0 bottom
    const pieceGroup=new THREE.Group();group.add(pieceGroup);
    const st={shape:0,rot:0,col:3,row:rows-2,timer:0,lines:0};
    const cells=()=>shapes[st.shape].map(([x,y])=>{
      let a=x,b=y;for(let k=0;k<st.rot;k++){const t=a;a=-b;b=t}
      return[st.col+a,st.row+b]});
    const collides=cs=>cs.some(([c,r])=>c<0||c>=cols||r<0||stack.has(c+','+r));
    function drawPiece(){
      pieceGroup.clear();
      for(const[c,r]of cells())
        add(box(cell-.12,cell-.12,cell-.12,colors[st.shape],
          {emissive:colors[st.shape],emissiveIntensity:.35}),
          ox+(c+.5)*cell,.7+r*.62,oz,pieceGroup)}
    function spawn(events){
      st.shape=(st.shape+1)%shapes.length;st.rot=0;st.col=3;st.row=rows-2;
      if(collides(cells())){stack.forEach(m=>group.remove(m));stack.clear();
        events.push({type:'judge',label:'WELL FULL, RESET'})}
      drawPiece()}
    drawPiece();
    return{kind:'falling',title:'Falling Blocks - 3D well',
      instruction:'Snake head left and right aims the piece, tap rotates it',
      get status(){return 'Lines cleared '+st.lines},
      tap(side,head,events){st.rot=(st.rot+1)%4;
        if(collides(cells()))st.rot=(st.rot+3)%4;drawPiece();
        events.push({type:'judge',label:'ROTATE'})},
      update(info,events){
        const hw=headWorld(info.head);
        const want=clamp(Math.floor((hw.x+EDGE)/arena*cols),0,cols-1)-1;
        if(want!==st.col){const old=st.col;st.col=want;
          if(collides(cells()))st.col=old;else drawPiece()}
        st.timer+=info.dt;
        if(st.timer<.55)return;st.timer=0;
        st.row--;
        if(collides(cells())){
          st.row++;
          for(const[c,r]of cells()){
            const m=add(box(cell-.12,cell-.12,cell-.12,colors[st.shape],
              {roughness:.45}),ox+(c+.5)*cell,.7+r*.62,oz);
            stack.set(c+','+r,m)}
          for(let r=0;r<rows;r++){
            let full=true;
            for(let c=0;c<cols;c++)if(!stack.has(c+','+r))full=false;
            if(full){st.lines++;
              for(let c=0;c<cols;c++){group.remove(stack.get(c+','+r));
                stack.delete(c+','+r)}
              const moved=[...stack.entries()]
                .filter(([k])=>+k.split(',')[1]>r);
              for(const[k,m]of moved){stack.delete(k);
                const[c,rr]=k.split(',').map(Number);
                m.position.y-=.62;stack.set(c+','+(rr-1),m)}
              events.push({type:'points',n:2,msg:'Line clear +2'});
              events.push({type:'judge',label:'LINE CLEAR!'});r--}}
          spawn(events)}
        else drawPiece();
      }};
  }

  // ----- dice race: 3D circular track, tap rolls -----
  function buildDice(){
    slab(0x123524,0xffd23f);
    const steps=28,tiles=[];
    for(let i=0;i<steps;i++){const a=i/steps*Math.PI*2;
      const x=Math.cos(a)*8.2,z=Math.sin(a)*8.2;
      tiles.push({x,z});
      add(cyl(1.05,1.15,.34,i%7===0?0xffd23f:i%2?0xeaffea:0x9be7b0),
        x,.38,z);
      const n=textSprite(String(i+1),'#123524',.8);
      n.position.set(x,1.05,z);group.add(n)}
    const token=add(sph(.72,0x69f0ae,{emissive:0x2e7d32,emissiveIntensity:.6}),
      tiles[0].x,1.15,tiles[0].z);
    const deerToken=new THREE.Group();
    add(sph(.62,0x9a6a3b),0,1.05,0,deerToken);
    add(cone(.13,.65,0x6b4423),-.28,1.85,0,deerToken);
    add(cone(.13,.65,0x6b4423),.28,1.85,0,deerToken);
    deerToken.position.set(tiles[7].x,0,tiles[7].z);group.add(deerToken);
    const die=add(box(2.2,2.2,2.2,0xffffff,{roughness:.3}),0,1.7,0);
    const pipGroup=new THREE.Group();group.add(pipGroup);
    const st={pos:0,deer:7,roll:1,rolling:0};
    function pips(n){
      pipGroup.clear();
      const map={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],
        4:[[-1,-1],[1,-1],[-1,1],[1,1]],
        5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],
        6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];
      for(const[i,j]of map)add(sph(.24,0xd32f2f),i*.58,2.86,j*.58,pipGroup)}
    pips(1);
    return{kind:'dice',title:'Dice Race - 3D track',
      instruction:'Tap anywhere to roll the big die, race the deer token home',
      get status(){return 'You on '+(st.pos+1)+', deer on '+(st.deer+1)+
        ', last roll '+st.roll},
      tap(side,head,events){
        if(st.rolling>0)return;st.rolling=.7;
        st.roll=1+Math.floor(Math.random()*6);pips(st.roll);
        st.pos+=st.roll;
        const deerRoll=1+Math.floor(Math.random()*6);
        st.deer+=deerRoll;
        events.push({type:'judge',label:'ROLL '+st.roll});
        events.push({type:'toast',msg:'You rolled '+st.roll+
          ', deer rolled '+deerRoll});
        if(st.pos>=steps){events.push({type:'win',msg:'Dice race won!'});
          st.pos=0;st.deer=7}
        else if(st.deer>=steps){
          events.push({type:'judge',label:'DEER HOME FIRST'});
          st.pos=0;st.deer=7}
        else if(st.roll===6)events.push({type:'points',n:1,msg:'Six! +1'})},
      update(info){
        st.rolling=Math.max(0,st.rolling-info.dt);
        die.rotation.y+=info.dt*(st.rolling>0?9:.6);
        die.rotation.x=st.rolling>0?die.rotation.x+info.dt*7:0;
        die.position.y=1.7+Math.sin(info.t*2.4)*.16+(st.rolling>0?.7:0);
        pipGroup.position.y=die.position.y-1.7;
        const a=tiles[st.pos%steps],b=tiles[st.deer%steps];
        token.position.x+=(a.x-token.position.x)*.12;
        token.position.z+=(a.z-token.position.z)*.12;
        token.position.y=1.15+Math.abs(Math.sin(info.t*6))*.22;
        deerToken.position.x+=(b.x-deerToken.position.x)*.12;
        deerToken.position.z+=(b.z-deerToken.position.z)*.12;
      }};
  }

  // ----- taiko: 3D drum and note lane -----
  function buildTaiko(){
    slab(0x3b1d12,0xffb300);
    const laneZ=1.5;
    add(box(arena-1,.4,3.6,0xf7e8c9),0,.42,laneZ);
    const hitX=-EDGE+3.2;
    const hitRing=add(torus(1.55,.13,0x8d5a2b,
      {emissive:0x8d5a2b,emissiveIntensity:.6}),hitX,1.85,laneZ);
    const drum=new THREE.Group();
    const face=add(cyl(2.5,2.5,.9,0x4fc3f7,{roughness:.4}),0,0,0,drum);
    face.rotation.x=Math.PI/2;
    const centre=add(cyl(1.55,1.55,1,0xe53935,{emissive:0x7f1d1d,emissiveIntensity:.5}),
      0,0,.08,drum);centre.rotation.x=Math.PI/2;
    add(box(.5,2.6,.5,0x6d4c2f),-1.6,-2.4,0,drum);
    add(box(.5,2.6,.5,0x6d4c2f),1.6,-2.4,0,drum);
    drum.position.set(-EDGE+3.2,3.1,-4.6);group.add(drum);
    const donLabel=textSprite('DON','#ffffff',1.5);
    donLabel.position.set(-EDGE+3.2,3.1,-3.4);group.add(donLabel);
    const soulBack=add(box(arena-3,.55,.4,0x5d4037),0,.75,-EDGE+1.4);
    const soul=add(box(1,.62,.46,0xffb300,
      {emissive:0xff8f00,emissiveIntensity:.8}),0,.75,-EDGE+1.4);
    const notes=[];
    for(let i=0;i<10;i++){
      const don=i%3!==2;
      const n=add(cyl(1.25,1.25,.55,don?0xe53935:0x29b6f6,
        {emissive:don?0x7f1d1d:0x01579b,emissiveIntensity:.55}),0,1.85,laneZ);
      n.rotation.x=Math.PI/2;
      const label=textSprite(don?'DON':'KAT','#ffffff',1.05);
      group.add(label);notes.push({n,label,don,beat:i})}
    return{kind:'taiko',title:'Snake Taiko - 3D drum lane',
      instruction:'Left tap is DON on red, right tap is KAT on blue, on the beat',
      get status(){return 'Soul gauge grows with your combo'},
      tap(){},
      update(info){
        const beatMs=500,now=info.t*1000;
        notes.forEach((note,i)=>{
          const cycle=Math.floor(now/beatMs/10)*10;
          let beat=cycle+note.beat;
          if((beat*beatMs-now)<-beatMs)beat+=10;
          const dtMs=beat*beatMs-now;
          const x=hitX+dtMs/beatMs*3.4;
          note.n.visible=x<EDGE+.5;note.label.visible=note.n.visible;
          note.n.position.x=x;note.label.position.set(x,1.85,laneZ+.75);
          const near=Math.abs(dtMs)<120;
          note.n.scale.setScalar(near?1.18:1)});
        const flash=info.hitSide?1.14:1;
        drum.scale.setScalar(flash);
        hitRing.scale.setScalar(1+Math.sin(info.t*12.56)*.05);
        const fill=clamp(.3+(info.combo||0)*.05,0,1);
        soul.scale.x=(arena-3)*fill;
        soul.position.x=-(arena-3)/2+(arena-3)*fill/2;
      }};
  }

  // ----- breakout: 3D brick wall, snake head is the paddle -----
  function buildBreakout(){
    slab(0x101a33,0x6ee7ff);
    const cols=8,rows=5,bw=(arena-3)/cols;
    const colors=[0xff5d73,0xffb35c,0xffd23f,0x69f0ae,0x6ee7ff];
    const bricks=new Map();
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const m=add(box(bw-.18,1.05,1.15,colors[j],
        {emissive:colors[j],emissiveIntensity:.28}),
        -EDGE+1.5+(i+.5)*bw,1.05,-EDGE+2+j*1.55);
      bricks.set(i+','+j,m)}
    const paddle=add(box(4.8,.8,1,0xeaffea,
      {emissive:0x69f0ae,emissiveIntensity:.5}),0,.85,EDGE-2);
    const ball=add(sph(.55,0xffffff,{emissive:0xffd23f,emissiveIntensity:.6}),
      0,1.1,4);
    const st={ball:{x:0,z:4,vx:6,vz:-8},broken:0,lives:3};
    return{kind:'breakout',title:'Breakout - 3D brick wall',
      instruction:'Snake head steers the paddle, smash every brick',
      get status(){return 'Bricks left '+bricks.size+', lives '+st.lives},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        paddle.position.x=clamp(hw.x,-EDGE+2.6,EDGE-2.6);
        const b=st.ball;b.x+=b.vx*info.dt;b.z+=b.vz*info.dt;
        if(Math.abs(b.x)>EDGE-.8){b.vx*=-1;b.x=clamp(b.x,-EDGE+.8,EDGE-.8)}
        if(b.z<-EDGE+.8){b.vz=Math.abs(b.vz)}
        if(b.z>EDGE-3&&b.vz>0&&Math.abs(b.x-paddle.position.x)<2.8){
          b.vz=-Math.abs(b.vz);b.vx+=(b.x-paddle.position.x)*1.8;
          events.push({type:'judge',label:'PADDLE!'})}
        if(b.z>EDGE+.5){st.lives--;b.x=0;b.z=4;b.vx=6;b.vz=-8;
          events.push({type:'judge',label:'BALL LOST'});
          if(st.lives<=0){st.lives=3;
            events.push({type:'toast',msg:'Out of balls, three fresh ones'})}}
        for(const[key,m]of[...bricks]){
          if(Math.abs(b.x-m.position.x)<bw/2&&Math.abs(b.z-m.position.z)<1){
            group.remove(m);bricks.delete(key);st.broken++;b.vz*=-1;
            if(st.broken%6===0)events.push({type:'points',n:1,msg:'Bricks +1'});
            events.push({type:'judge',label:'BRICK!'});
            if(!bricks.size)events.push({type:'win',msg:'Brick wall smashed!'});
            break}}
        ball.position.set(b.x,1.1+Math.abs(Math.sin(info.t*8))*.15,b.z);
      }};
  }

  // ----- sokoban: 3D warehouse, snake pushes crates -----
  function buildSokoban(){
    slab(0x2e2418,0xffb35c);
    const map=['#########','#  #    #','# o o #*#','#     #*#',
      '# o # o*#','#    *  #','#########'];
    const rows=map.length,cols=map[0].length;
    const cw=arena/cols,ch=arena/rows;
    const pos=(i,j)=>({x:(i+.5)*cw-EDGE,z:(j+.5)*ch-EDGE});
    const walls=new Set(),pads=new Set();let crates=[];
    map.forEach((row,j)=>[...row].forEach((g,i)=>{
      const p=pos(i,j);
      if(g==='#'){walls.add(i+','+j);
        add(box(cw-.1,2.1,ch-.1,0x6d4c2f),p.x,1.25,p.z)}
      else{add(box(cw-.08,.3,ch-.08,0xc9a86a),p.x,.35,p.z);
        if(g==='*'){pads.add(i+','+j);
          const r=add(torus(.72,.11,0xd32f2f,
            {emissive:0xba1a1a,emissiveIntensity:.7}),p.x,.58,p.z);
          r.rotation.x=Math.PI/2;
          add(cyl(.1,.1,.85,0xffffff),p.x,.75,p.z).rotation.z=Math.PI/2}
        if(g==='o')crates.push({i,j})}}));
    const crateMeshes=crates.map(()=>{
      const g=new THREE.Group();
      add(box(1.7,1.7,1.7,0xa9743a),0,1.15,0,g);
      add(box(1.86,.28,1.86,0x5d3a17),0,1.95,0,g);
      add(box(1.86,.28,.3,0x5d3a17),0,1.15,.82,g);
      group.add(g);return g});
    let lastCell=null;
    const sync=()=>crates.forEach((c,k)=>{const p=pos(c.i,c.j);
      crateMeshes[k].position.x+=(p.x-crateMeshes[k].position.x)*.3;
      crateMeshes[k].position.z+=(p.z-crateMeshes[k].position.z)*.3});
    crates.forEach((c,k)=>{const p=pos(c.i,c.j);
      crateMeshes[k].position.set(p.x,0,p.z)});
    return{kind:'sokoban',title:'Sokoban - 3D crates',
      instruction:'Push every crate onto a red bone pad with the snake head',
      get status(){const done=crates.filter(c=>pads.has(c.i+','+c.j)).length;
        return 'Crates on pads '+done+' / '+crates.length},
      tap(){},
      update(info,events){
        sync();
        const hw=headWorld(info.head);
        const ci=clamp(Math.floor((hw.x+EDGE)/cw),0,cols-1);
        const cj=clamp(Math.floor((hw.z+EDGE)/ch),0,rows-1);
        const key=ci+','+cj;
        if(key===lastCell)return;
        const prev=lastCell;lastCell=key;
        if(!prev)return;
        const[pi,pj]=prev.split(',').map(Number);
        const di=ci-pi,dj=cj-pj;
        if(Math.abs(di)+Math.abs(dj)!==1)return;
        const crate=crates.find(c=>c.i===ci&&c.j===cj);
        if(!crate)return;
        const ni=ci+di,nj=cj+dj;
        if(walls.has(ni+','+nj)||crates.some(c=>c.i===ni&&c.j===nj)){
          events.push({type:'judge',label:'CRATE STUCK'});return}
        crate.i=ni;crate.j=nj;
        events.push({type:'judge',label:'PUSH!'});
        if(pads.has(ni+','+nj)){
          events.push({type:'points',n:1,msg:'Crate on pad +1'});
          if(crates.every(c=>pads.has(c.i+','+c.j)))
            events.push({type:'win',msg:'All crates on bone pads!'})}
      }};
  }

  // ----- minesweeper: 3D tile field, head reveals, tap flags -----
  function buildMines(){
    slab(0x37474f,0x90a4ae);
    const cols=9,rows=9,cell=arena/cols;
    const mines=new Set(['2,1','6,2','4,4','7,6','1,7','5,8','8,0','0,5']);
    const revealed=new Set(),flags=new Set();
    const tiles=new Map(),labels=new Map();
    const pos=(i,j)=>({x:(i+.5)*cell-EDGE,z:(j+.5)*cell-EDGE});
    const count=(i,j)=>{let n=0;
      for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)
        if(mines.has((i+a)+','+(j+b)))n++;return n};
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const p=pos(i,j);
      tiles.set(i+','+j,add(box(cell-.14,.75,cell-.14,0x90a4ae,
        {roughness:.45}),p.x,.58,p.z))}
    const numColors=['','#1976d2','#388e3c','#d32f2f','#7b1fa2',
      '#f57c00','#0097a7','#424242','#616161'];
    function reveal(i,j,events){
      const key=i+','+j;
      if(revealed.has(key)||flags.has(key))return;
      revealed.add(key);
      const m=tiles.get(key),p=pos(i,j);
      m.scale.y=.32;m.position.y=.42;
      m.material=mat(mines.has(key)?0x212121:0xeceff1);
      if(mines.has(key)){
        add(sph(.62,0x212121,{emissive:0xff1744,emissiveIntensity:.5}),
          p.x,1.05,p.z);
        for(let k=0;k<6;k++){const a=k/6*Math.PI*2;
          add(cyl(.06,.06,.75,0x212121),
            p.x+Math.cos(a)*.55,1.05,p.z+Math.sin(a)*.55)
            .rotation.z=Math.PI/2}
        events.push({type:'judge',label:'BOOM!'});
        events.push({type:'toast',msg:'Mine! The field resets, flags stay honest'});
        setTimeout(()=>{},0);
        revealed.clear();
        tiles.forEach(t=>{t.scale.y=1;t.position.y=.58;
          t.material=mat(0x90a4ae,{roughness:.45})});
        labels.forEach(l=>group.remove(l));labels.clear();
        return}
      const n=count(i,j);
      if(n){const s=textSprite(String(n),numColors[n],1.25);
        s.position.set(p.x,1.25,p.z);group.add(s);labels.set(key,s)}
      else for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){
        const ni=i+a,nj=j+b;
        if(ni>=0&&ni<cols&&nj>=0&&nj<rows)reveal(ni,nj,events)}
      if(revealed.size>=cols*rows-mines.size)
        events.push({type:'win',msg:'Minefield cleared!'});
      else if(revealed.size%12===0)
        events.push({type:'points',n:1,msg:'Safe tiles +1'});
    }
    let lastCell=null;
    const headCell=head=>{
      const hw=headWorld(head);
      return[clamp(Math.floor((hw.x+EDGE)/cell),0,cols-1),
        clamp(Math.floor((hw.z+EDGE)/cell),0,rows-1)]};
    return{kind:'mines',title:'Minesweeper - 3D field',
      instruction:'Snake head reveals tiles, tap flags the tile under the head',
      get status(){return 'Revealed '+revealed.size+', flags '+flags.size+
        ' / '+mines.size+' mines'},
      tap(side,head,events){
        const[i,j]=headCell(head),key=i+','+j,p=pos(i,j);
        if(revealed.has(key))return;
        if(flags.has(key)){flags.delete(key);
          const f=labels.get('flag'+key);
          if(f){group.remove(f);labels.delete('flag'+key)}}
        else{flags.add(key);
          const g=new THREE.Group();
          add(cyl(.05,.05,1.5,0xffffff),0,1.2,0,g);
          add(box(.85,.55,.08,0xd32f2f,{emissive:0xba1a1a,emissiveIntensity:.6}),
            .45,1.72,0,g);
          g.position.set(p.x,0,p.z);group.add(g);
          labels.set('flag'+key,g);
          events.push({type:'judge',label:'FLAG'})}},
      update(info,events){
        const[i,j]=headCell(info.head),key=i+','+j;
        if(key===lastCell)return;lastCell=key;
        reveal(i,j,events)}};
  }

  // ----- pinball: 3D table, bumpers, flippers -----
  function buildPinball(){
    slab(0x1a237e,0xffd23f);
    add(box(arena-4,.5,arena-1,0x283593),-1,.42,0);
    for(const sx of[-1,1])add(box(.45,1.4,arena-1,0xffd23f,
      {emissive:0xaa7700,emissiveIntensity:.4}),-1+sx*(EDGE-2.2),1,0);
    const bumpers=[[-4.5,-4,0xff5d73],[2.5,-4,0x6ee7ff],[-1,.5,0xffd23f]]
      .map(([x,z,c])=>{
        const m=add(cyl(1.45,1.65,1.15,c,
          {emissive:c,emissiveIntensity:.55}),x,1.15,z);
        add(sph(.62,0xffffff),x,1.95,z);
        return{m,x,z,flash:0}});
    for(let i=0;i<4;i++)add(cyl(.42,.42,.8,
      i%2?0xffd23f:0x5c6bc0,{emissive:0x3949ab,emissiveIntensity:.6}),
      -6.5+i*3.6,1,-EDGE+2.2);
    const flipL=new THREE.Group(),flipR=new THREE.Group();
    add(box(3.4,.55,.85,0xffffff),1.55,.85,0,flipL);
    add(box(3.4,.55,.85,0xffffff),-1.55,.85,0,flipR);
    flipL.position.set(-4.6,0,EDGE-2.6);flipR.position.set(2.6,0,EDGE-2.6);
    group.add(flipL,flipR);
    add(cyl(.5,.5,.9,0xffd23f),-4.6,.95,EDGE-2.6);
    add(cyl(.5,.5,.9,0xffd23f),2.6,.95,EDGE-2.6);
    // plunger lane
    add(box(.35,1.2,arena-3,0xffd23f),EDGE-1.1,1,0);
    add(box(1.1,1,2.2,0xff5d73,{emissive:0xba1a1a,emissiveIntensity:.6}),
      EDGE-1.9,.95,EDGE-2.4);
    const ball=add(sph(.58,0xf5f5f5,{metalness:.7,roughness:.2}),-1,1.25,-6);
    const st={ball:{x:-1,z:-6,vx:5,vz:3},score:0,lives:3,flipL:0,flipR:0};
    return{kind:'pinball',title:'Snake Pinball - 3D table',
      instruction:'Tap left or right half for flippers, bumpers score',
      get status(){return 'Pinball score '+st.score+', balls '+st.lives},
      tap(side,head,events){
        if(side==='left')st.flipL=.22;else st.flipR=.22;
        events.push({type:'judge',label:'FLIP!'})},
      update(info,events){
        st.flipL=Math.max(0,st.flipL-info.dt);
        st.flipR=Math.max(0,st.flipR-info.dt);
        flipL.rotation.y=st.flipL>0?-.65:.32;
        flipR.rotation.y=st.flipR>0?.65:-.32;
        const b=st.ball;
        b.vz+=7*info.dt;b.x+=b.vx*info.dt;b.z+=b.vz*info.dt;
        if(b.x<-EDGE+2.6||b.x>EDGE-3.4)b.vx*=-1;
        b.x=clamp(b.x,-EDGE+2.6,EDGE-3.4);
        if(b.z<-EDGE+1.4)b.vz=Math.abs(b.vz);
        for(const bp of bumpers){
          bp.flash=Math.max(0,bp.flash-info.dt);
          bp.m.scale.setScalar(bp.flash>0?1.18:1);
          const dx=b.x-bp.x,dz=b.z-bp.z,d=Math.hypot(dx,dz);
          if(d<2.15&&d>0){b.vx=dx/d*11;b.vz=dz/d*11;bp.flash=.25;
            st.score+=100;
            events.push({type:'judge',label:'BUMPER 100'});
            if(st.score%500===0)
              events.push({type:'points',n:1,msg:'Pinball 500 +1'})}}
        const flipZ=EDGE-2.6;
        if(b.z>flipZ-1&&b.z<flipZ+1.2&&b.vz>0){
          if(st.flipL>0&&b.x>-5.2&&b.x<-1){b.vz=-15;b.vx+=4;
            events.push({type:'judge',label:'LEFT FLIP!'})}
          if(st.flipR>0&&b.x>-1&&b.x<3.2){b.vz=-15;b.vx-=4;
            events.push({type:'judge',label:'RIGHT FLIP!'})}}
        if(b.z>EDGE+.4){st.lives--;b.x=-1;b.z=-6;b.vx=5;b.vz=3;
          events.push({type:'judge',label:'DRAIN'});
          if(st.lives<=0){st.lives=3;st.score=0;
            events.push({type:'toast',msg:'New pinball game, three balls'})}}
        ball.position.set(b.x,1.25,b.z);
      }};
  }

  // ----- tower defense: 3D lane, towers, deer waves, vault -----
  function buildTower(){
    slab(0x1b3a24,0x69f0ae);
    const path=[[-EDGE+1,-5],[4,-5],[4,0],[-3,0],[-3,5],[EDGE-2.5,5]];
    const pathPts=[];
    for(let s=0;s<path.length-1;s++){
      const[a,b]=[path[s],path[s+1]];
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),steps=Math.ceil(len/1.1);
      for(let k=0;k<steps;k++){
        const x=a[0]+(b[0]-a[0])*k/steps,z=a[1]+(b[1]-a[1])*k/steps;
        pathPts.push({x,z});
        add(box(1.5,.42,1.5,0xc9a86a),x,.42,z)}}
    pathPts.push({x:path[path.length-1][0],z:path[path.length-1][1]});
    const towers=[[-4,-2],[7,-2],[0,2.8],[6,2.8]].map(([x,z])=>{
      const g=new THREE.Group();
      add(cyl(1,1.3,2.6,0x8d6e63),0,1.6,0,g);
      add(cone(1.55,1.5,0x5d4037),0,3.6,0,g);
      add(sph(.55,0x9a6a3b),0,3,0,g);
      add(cone(.12,.7,0x6b4423),-.3,3.75,0,g);
      add(cone(.12,.7,0x6b4423),.3,3.75,0,g);
      const range=add(torus(4.6,.06,0xffd23f,
        {transparent:true,opacity:.4,emissive:0xaa7700,emissiveIntensity:.6}),
        0,.55,0,g);range.rotation.x=Math.PI/2;
      g.position.set(x,0,z);group.add(g);
      return{x,z,cool:0,g}});
    // bone vault castle
    const vault=new THREE.Group();
    add(box(3.2,3.4,3.2,0x90a4ae),0,2,0,vault);
    add(cone(2.5,2,0x5d4037),0,4.7,0,vault);
    add(cyl(.14,.14,1.6,0xffffff),0,3.1,1.7,vault).rotation.z=Math.PI/2;
    vault.position.set(EDGE-1.8,0,5);group.add(vault);
    const enemies=[],shots=[];
    const st={wave:1,lives:10,kills:0,spawn:0,toSpawn:6};
    function spawnEnemy(){
      const g=new THREE.Group();
      add(sph(.68,0x9a6a3b),0,1,0,g);
      add(sph(.42,0x9a6a3b),0,1.55,.5,g);
      add(cone(.11,.65,0x6b4423),-.26,2.15,.5,g);
      add(cone(.11,.65,0x6b4423),.26,2.15,.5,g);
      group.add(g);
      enemies.push({g,dist:0,hp:3+st.wave,speed:1.15+st.wave*.12})}
    return{kind:'tower',title:'Tower Defense - 3D lane',
      instruction:'Snake head near a tower makes it fire faster, hold the lane',
      get status(){return 'Wave '+st.wave+', vault lives '+st.lives+
        ', deer stopped '+st.kills},
      tap(){},
      update(info,events){
        const hw=headWorld(info.head);
        st.spawn-=info.dt;
        if(st.toSpawn>0&&st.spawn<=0){spawnEnemy();st.toSpawn--;st.spawn=1.1}
        if(!st.toSpawn&&!enemies.length){st.wave++;st.toSpawn=5+st.wave;
          events.push({type:'points',n:1,msg:'Wave cleared +1'});
          events.push({type:'judge',label:'WAVE '+st.wave})}
        const total=pathPts.length-1;
        for(const e of[...enemies]){
          e.dist+=e.speed*info.dt;
          const i=Math.min(total-1,Math.floor(e.dist));
          const frac=e.dist-i,a=pathPts[i],b=pathPts[i+1]||a;
          e.x=a.x+(b.x-a.x)*frac;e.z=a.z+(b.z-a.z)*frac;
          e.g.position.set(e.x,Math.abs(Math.sin(info.t*8+e.dist))*.16,e.z);
          if(e.dist>=total-1){group.remove(e.g);
            enemies.splice(enemies.indexOf(e),1);st.lives--;
            events.push({type:'judge',label:'VAULT HIT'});
            if(st.lives<=0){st.lives=10;st.wave=1;
              events.push({type:'toast',msg:'Vault rebuilt, wave one again'})}}}
        for(const tw of towers){
          tw.cool-=info.dt*(Math.hypot(hw.x-tw.x,hw.z-tw.z)<4.6?2.2:1);
          const target=enemies.find(e=>
            Math.hypot(e.x-tw.x,e.z-tw.z)<4.8);
          if(target&&tw.cool<=0){tw.cool=.75;
            const shot=add(sph(.24,0xffeb3b,
              {emissive:0xff8f00,emissiveIntensity:1}),tw.x,3.2,tw.z);
            shots.push({m:shot,target})}}
        for(const s of[...shots]){
          if(!enemies.includes(s.target)){group.remove(s.m);
            shots.splice(shots.indexOf(s),1);continue}
          const dx=s.target.x-s.m.position.x,dz=s.target.z-s.m.position.z;
          const d=Math.hypot(dx,dz)||1;
          s.m.position.x+=dx/d*14*info.dt;
          s.m.position.z+=dz/d*14*info.dt;
          s.m.position.y+=(1.2-s.m.position.y)*.2;
          if(d<.7){group.remove(s.m);shots.splice(shots.indexOf(s),1);
            s.target.hp--;
            if(s.target.hp<=0){group.remove(s.target.g);
              enemies.splice(enemies.indexOf(s.target),1);st.kills++;
              events.push({type:'judge',label:'DEER STOPPED'});
              if(st.kills%5===0)
                events.push({type:'points',n:1,msg:'Five deer stopped +1'})}}}
      }};
  }

  // ----- modern mechanics batch (DAO consultation 2026-12-26) -----
  // Jan rule: no thirty variants of one family. Each kind below is a
  // different modern mechanic with its own 3D props and its own rule.
  function modernBase(kind,title,instruction){
    slab(0x241f31,0xffd166);
    const st={kind,title,instruction,score:0,cool:0,phase:0,
      get status(){return title+' - layer score '+st.score},
      tap(){},update(){}};
    return st}
  function ringAt(x,z,r,color){
    const m=add(torus(r,.09,color,{emissive:color,emissiveIntensity:.7}),x,.45,z);
    m.rotation.x=Math.PI/2;return m}
  const near=(hw,x,z,r)=>Math.hypot(hw.x-x,hw.z-z)<r;
  function award(st,events,n,label){
    st.score+=n;events.push({type:'points',n,msg:label+' +'+n});
    events.push({type:'judge',label})}
  function buildTimeloop(){
    const st=modernBase('timeloop','Time Loop Ghost','Park on the plate, your ghost repeats it next loop');
    ringAt(-6,0,2.6,0x69f0ae);ringAt(6,0,2.6,0xffd166);
    add(box(.5,4.5,7,0x6750a4),0,2.25,0);
    const ghost=add(sph(.7,0xb2ebf2,{transparent:true,opacity:.55,emissive:0x4fc3f7,emissiveIntensity:.8}),-6,1,0);
    let parked=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const loop=Math.floor(info.t/18),ph=(info.t%18)/18;
      ghost.position.x=-6+12*Math.min(1,ph*1.4);
      ghost.position.z=Math.sin(ph*Math.PI*4)*3;
      if(near(hw,-6,0,2.6)&&ph<.5)parked=loop;
      if(near(hw,6,0,2.6)&&parked===loop-1&&st.cool<info.t){
        st.cool=info.t+9;award(st,events,2,'GHOST HELD THE PLATE')}};
    return st}
  function buildPocket(){
    const st=modernBase('pocket','Pocket Dimension Orb','Push the orb, dive through its glowing mouth');
    const orb=add(sph(2.2,0xb3e5fc,{transparent:true,opacity:.45,emissive:0x4fc3f7,emissiveIntensity:.5}),0,2.2,-4);
    add(sph(.55,0xef5350),0,2.2,-4);add(cyl(.18,.18,1.6,0x6d4c41),0,3.4,-4);
    ringAt(0,6,2.4,0xffd166);
    let ox=0,oz=-4;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(near(hw,ox,oz,3)){ox+=(hw.x-ox)*.02;oz+=(hw.z-oz)*.02}
      orb.position.set(ox,2.2+Math.sin(info.t*2)*.15,oz);
      if(near(hw,ox,oz,1.4)&&st.cool<info.t){st.cool=info.t+8;
        award(st,events,2,'MINI APPLE INSIDE THE ORB')}};
    return st}
  function buildJoker(){
    const st=modernBase('joker','Joker Order Body','Cross joker pads head-first in scoring order');
    const pads=[[-7,-5,0xef5350,'x2'],[0,-7,0xffd166,'GOLD'],[7,-5,0x69f0ae,'SHIELD'],[0,6,0xba68c8,'SLOW']];
    for(const[x,z,c,t]of pads){ringAt(x,z,2,c);
      const s=textSprite(t,'#ffffff',1.6);s.position.set(x,1.6,z);group.add(s)}
    let chain=[];
    st.update=(info,events)=>{const hw=headWorld(info.head);
      pads.forEach(([x,z],i)=>{if(near(hw,x,z,2)&&chain[chain.length-1]!==i){
        chain.push(i);if(chain.length>=3&&st.cool<info.t){
          st.cool=info.t+10;award(st,events,chain[0]===0?3:1,'JOKER CHAIN FIRED');chain=[]}}})};
    return st}
  function buildPossess(){
    const st=modernBase('possess','Possess the Furniture','Touch an object to possess it, tap to use its trick');
    add(box(2.4,1.8,1.6,0xb0bec5),-7,1,-5);add(box(1.8,.3,.5,0x8d6e63),-7,2.1,-5);
    add(cyl(.3,.3,3.4,0x90a4ae),7,1.7,-5);
    const blades=add(box(3.4,.25,.6,0xe1f5fe),7,3.6,-5);
    add(box(2.2,1.2,2.2,0xffd54f),0,.7,7);
    let held=null;
    st.tap=(side,head,events)=>{if(held&&st.cool<performance.now()/1000){
      st.cool=performance.now()/1000+6;award(st,events,1,'POSSESSED '+held.toUpperCase())}};
    st.update=(info,events)=>{const hw=headWorld(info.head);blades.rotation.y=info.t*7;
      held=near(hw,-7,-5,2.6)?'toaster':near(hw,7,-5,2.6)?'fan':near(hw,0,7,2.6)?'sponge':held};
    return st}
  function buildBomb(){
    const st=modernBase('bomb','Bomb Propulsion','Coil beside a lit bomb and let the blast throw you');
    add(box(arena,.3,3.4,0x141218),0,.15,0);
    for(const x of[-6,6]){add(sph(1,0x263238),x,1,-5);
      add(cyl(.12,.12,1.1,0xffd166,{emissive:0xff8f00,emissiveIntensity:1}),x,2.2,-5);
      ringAt(x,-5,2.8,0xff7043)}
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const fuse=(info.t%7);
      if(fuse>6.4&&[-6,6].some(x=>near(hw,x,-5,3))&&st.cool<info.t){
        st.cool=info.t+7;award(st,events,2,'BLAST LAUNCH OVER THE CHASM')}};
    return st}
  function buildStretch(){
    const st=modernBase('stretch','Stretch Rooms','Hook a wall ring and pull the room longer');
    const wall=add(box(.6,3.6,arena,0x7e57c2),-EDGE+1,1.8,0);
    ringAt(-EDGE+2.6,0,2,0xffd166);ringAt(EDGE-3,0,2.4,0x69f0ae);
    let pull=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(near(hw,-EDGE+2.6,0,2.4))pull=Math.min(1,pull+info.dt*.25);
      else pull=Math.max(0,pull-info.dt*.5);
      wall.position.x=-EDGE+1+pull*4;wall.scale.y=1+pull*.4;
      if(pull>.85&&near(hw,EDGE-3,0,2.6)&&st.cool<info.t){
        st.cool=info.t+9;award(st,events,2,'APPLE SLID DOWN THE SLOPE')}};
    return st}
  function buildAudio(){
    const st=modernBase('audio','Audio Plants','Touch the singing plants in the hummed order');
    const notes=[[-8,-6,0xef5350],[-4,4,0xff9800],[0,-8,0xffd166],[4,4,0x69f0ae],[8,-6,0x42a5f5]];
    const heads=notes.map(([x,z,c])=>{add(cyl(.16,.22,2.2,0x33691e),x,1.1,z);
      return add(sph(.75,c,{emissive:c,emissiveIntensity:.4}),x,2.7,z)});
    const order=[2,0,4,1,3];let step=0,last=-1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      heads.forEach((h,i)=>{h.scale.setScalar(order[step]===i?1.25+Math.sin(info.t*6)*.15:1)});
      notes.forEach(([x,z],i)=>{if(near(hw,x,z,1.9)&&last!==i){last=i;
        if(i===order[step]){step++;if(step===5){step=0;
          award(st,events,3,'MELODY BLOOMED')}}else step=0}})};
    return st}
  function buildDeck(){
    const st=modernBase('deck','Deckbuilder Draft','Steer onto one of three rule cards to draft it');
    const cards=[[-7,-6,0x4fc3f7,'WRAP'],[0,-8,0xffd166,'GOLD'],[7,-6,0xba68c8,'GHOST']];
    for(const[x,z,c,t]of cards){add(box(3,4.4,.3,c),x,2.4,z);
      const s=textSprite(t,'#141218',1.8);s.position.set(x,2.6,z+.4);group.add(s)}
    let drafted=0;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      if(st.cool<info.t)for(const[x,z]of cards)if(near(hw,x,z,2.2)){
        st.cool=info.t+12;drafted++;
        award(st,events,1,'RULE DRAFTED '+drafted);break}};
    return st}
  function buildBullet(){
    const st=modernBase('bullet','Bullet Heaven Orchard','You only steer, the orchard weapons fire themselves');
    const cores=[0,1,2].map(i=>add(sph(.5,0xffd166,{emissive:0xff8f00,emissiveIntensity:.9}),0,1.4,0));
    ringAt(0,0,5,0xef5350);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      cores.forEach((c,i)=>{const a=info.t*2.4+i*Math.PI*2/3;
        c.position.set(hw.x+Math.cos(a)*3.4,1.4,hw.z+Math.sin(a)*3.4)});
      if(Math.hypot(hw.x,hw.z)<5&&st.cool<info.t){st.cool=info.t+6;
        award(st,events,1,'ORBIT CORES CLEARED THE SURGE')}};
    return st}
  function buildPortalBoss(){
    const st=modernBase('portalboss','Portal Boss Phases','Bait the boss charge out of the flashing ring, on the beat');
    const rings=[[-7,-7],[7,-7],[-7,7],[7,7]].map(([x,z])=>{
      const m=add(torus(1.9,.18,0xba68c8,{emissive:0x7e57c2,emissiveIntensity:.9}),x,2.2,z);
      return{x,z,m}});
    const boss=add(sph(1.3,0x9a6a3b),0,1.6,0);
    add(cone(.2,1.2,0xffd700),-.6,3,0);add(cone(.2,1.2,0xffd700),.6,3,0);
    let phase=1;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const beat=Math.floor(info.t*1.4),active=rings[beat%4];
      rings.forEach(r=>r.m.material.emissiveIntensity=r===active?2:.5);
      boss.position.x+=(active.x-boss.position.x)*.04;
      boss.position.z+=(active.z-boss.position.z)*.04;
      if(near(hw,active.x,active.z,2.4)&&st.cool<info.t){
        st.cool=info.t+8;phase=Math.min(3,phase+1);
        award(st,events,2,'BOSS PHASE '+phase+' BROKEN')}};
    return st}
  function buildPerspective(){
    const st=modernBase('perspective','Forced Perspective','Align head, apple and tower to make it giant');
    add(cyl(1.2,1.8,9,0x8d6e63),0,4.5,-EDGE+2);
    add(cone(2.2,2.6,0x5d4037),0,10.2,-EDGE+2);
    const apple=add(sph(.8,0xef5350,{emissive:0xb71c1c,emissiveIntensity:.6}),0,1.4,-2);
    ringAt(0,7,2.2,0xffd166);
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const aligned=Math.abs(hw.x)<1.6&&hw.z>3;
      apple.scale.setScalar(aligned?2.6:1);
      if(aligned&&near(hw,0,7,2.4)&&st.cool<info.t){st.cool=info.t+9;
        award(st,events,3,'GIANT BY PERSPECTIVE')}};
    return st}
  function buildImpossible(){
    const st=modernBase('impossible','Impossible Geometry','Enter an arch at an angle, exit somewhere impossible');
    const arch=(x,z,ry,c)=>{const g=new THREE.Group();
      add(box(.6,5,.6,c),-2,2.5,0,g);add(box(.6,5,.6,c),2,2.5,0,g);
      add(box(4.6,.6,.6,c),0,5,0,g);g.position.set(x,0,z);g.rotation.y=ry;group.add(g)};
    arch(0,-8,0,0x42a5f5);arch(0,8,0,0xef5350);
    arch(-8,0,Math.PI/2,0xffd166);arch(8,0,Math.PI/2,0x69f0ae);
    let last=null;
    st.update=(info,events)=>{const hw=headWorld(info.head);
      const doors=[[0,-8],[0,8],[-8,0],[8,0]];
      doors.forEach(([x,z],i)=>{if(near(hw,x,z,2)&&last!==i){
        if(last!==null&&st.cool<info.t){st.cool=info.t+7;
          award(st,events,2,'IMPOSSIBLE EXIT FOUND')}last=i}})};
    return st}

  function buildMathKey(){
    const st=modernBase('mathkey','Nowa Era Matematyka z Kluczem','Rozwiaz zadanie, zdobadz klucz, otworz brame');
    // gate: two posts, lintel, five bars that lift only with the key
    add(box(.7,5.4,.7,0x6750a4),-3.2,2.7,-7);add(box(.7,5.4,.7,0x6750a4),3.2,2.7,-7);
    add(box(7.6,.7,.7,0xffd166,{emissive:0xff8f00,emissiveIntensity:.5}),0,5.6,-7);
    const bars=new THREE.Group();group.add(bars);
    for(let i=-2;i<=2;i++)add(cyl(.14,.14,5,0xb0bec5,{metalness:.6,roughness:.3}),i*1.3,2.5,-7,bars);
    ringAt(0,-9,1.9,0x69f0ae);
    // golden key prop: torus bow, stem, two teeth, hidden until earned
    const key=new THREE.Group();group.add(key);
    const bow=add(torus(.75,.2,0xffd700,{emissive:0xff8f00,emissiveIntensity:.8,metalness:.7}),0,0,0,key);
    add(cyl(.16,.16,2.2,0xffd700,{emissive:0xff8f00,emissiveIntensity:.6,metalness:.7}),1.7,0,0,key).rotation.z=Math.PI/2;
    add(box(.25,.8,.25,0xffd700),2.5,-.45,0,key);add(box(.25,.55,.25,0xffd700),1.95,-.32,0,key);
    key.position.set(0,2.6,-4.6);key.visible=false;
    const padX=[-6,0,6],padC=[0x42a5f5,0xffd166,0xba68c8];
    padX.forEach((x,i)=>ringAt(x,4,2.1,padC[i]));
    let qi=0,q=makeMathQuestion(0),hasKey=false,lastPad=-1,sprites=[];
    function drawQuestion(){
      for(const sp of sprites)group.remove(sp);sprites=[];
      const eq=textSprite(q.text,'#ffffff',2.6);eq.scale.set(5.2,2.6,1);
      eq.position.set(0,7.2,-7);group.add(eq);sprites.push(eq);
      q.options.forEach((n,i)=>{const sp=textSprite(String(n),'#ffffff',1.9);
        sp.position.set(padX[i],1.7,4);group.add(sp);sprites.push(sp)})}
    drawQuestion();
    st.update=(info,events)=>{const hw=headWorld(info.head);
      key.visible=hasKey;
      if(hasKey){key.rotation.y=info.t*2.4;key.position.y=2.6+Math.sin(info.t*3)*.25}
      bars.position.y+=(((hasKey)?4.6:0)-bars.position.y)*Math.min(1,info.dt*3);
      let onPad=-1;
      padX.forEach((x,i)=>{if(near(hw,x,4,2.1))onPad=i});
      if(!hasKey&&onPad>=0&&onPad!==lastPad){
        if(onPad===q.correct){hasKey=true;
          award(st,events,2,'DOBRA ODPOWIEDZ - KLUCZ ZDOBYTY')}
        else{st.score-=1;
          events.push({type:'judge',label:'ZLA ODPOWIEDZ -1, SPROBUJ INNEJ'});
          events.push({type:'toast',msg:'Klucz nie pasuje: -1, zadanie zostaje, zero softlocka'})}}
      lastPad=onPad;
      if(hasKey&&near(hw,0,-9,2)&&st.cool<info.t){
        st.cool=info.t+2;hasKey=false;qi++;q=makeMathQuestion(qi);
        drawQuestion();award(st,events,3,'BRAMA OTWARTA - NOWE ZADANIE')}};
    return st}

  const builders={chess:buildChess,pong:buildPong,maze:buildMaze,
    falling:buildFalling,dice:buildDice,taiko:buildTaiko,
    breakout:buildBreakout,sokoban:buildSokoban,mines:buildMines,
    pinball:buildPinball,tower:buildTower,timeloop:buildTimeloop,pocket:buildPocket,joker:buildJoker,possess:buildPossess,bomb:buildBomb,stretch:buildStretch,audio:buildAudio,deck:buildDeck,bullet:buildBullet,portalboss:buildPortalBoss,perspective:buildPerspective,impossible:buildImpossible,mathkey:buildMathKey};
  return{
    group,
    get state(){return state},
    start(mode){
      const kind=kindOf(mode);
      clear();
      if(!kind||!builders[kind]){group.visible=false;return null}
      builtKind=kind;state=builders[kind]();state.tempo=tempoOf(mode);group.visible=true;
      return state},
    stop(){clear();group.visible=false},
    setVisible(v){group.visible=!!v&&!!state},
    tap(side,head){
      const events=[];
      if(state&&state.tap)state.tap(side,head,events);
      return events},
    update(info){
      const events=[];
      if(!state)return events;
      group.visible=true;
      state.update({...info,dt:clamp((info.dt||0)*(state.tempo||1),0,.07)},events);
      return events},
  };
}
