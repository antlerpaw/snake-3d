import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {initialChess,legalMoves,applyChessMove,bestChessMove,
  squareFromHead,squareName,kindOf,HYBRID_KINDS,makeMathQuestion,MATH_QUESTIONS} from '../hybrid-3d.js';

const sq=s=>'abcdefgh'.indexOf(s[0])+(+s[1]-1)*8;
function play(st,a,b){
  const m=legalMoves(st).find(x=>x.from===sq(a)&&x.to===sq(b));
  assert.ok(m,a+' to '+b+' is legal');
  return applyChessMove(st,m);
}

test('chess starts with 20 legal white moves',()=>{
  const st=initialChess();
  assert.equal(legalMoves(st,'w').length,20);
  assert.equal(st.board.filter(Boolean).length,32);
});

test('snake head cell maps to the chess square under it',()=>{
  // near camera bottom left is a1, far top right is h8
  assert.equal(squareName(squareFromHead({x:0,z:20},21)),'a1');
  assert.equal(squareName(squareFromHead({x:20,z:0},21)),'h8');
  assert.equal(squareName(squareFromHead({x:10,z:10},21)),'e4');
});

test('pawn double step, capture and knight moves are legal',()=>{
  const st=initialChess();
  play(st,'e2','e4');play(st,'d7','d5');
  const res=play(st,'e4','d5');
  assert.equal(res.captured,'p');
  assert.deepEqual(st.captured.w,['p']);
  play(st,'g8','f6');
  assert.equal(st.turn,'w');
});

test('illegal moves are not generated and king safety is enforced',()=>{
  const st=initialChess();
  assert.ok(!legalMoves(st,'w').some(m=>m.from===sq('e2')&&m.to===sq('e5')));
  assert.ok(!legalMoves(st,'w').some(m=>m.from===sq('e1')));
  play(st,'f2','f3');play(st,'e7','e5');play(st,'g2','g4');
  const res=play(st,'d8','h4');
  assert.equal(res.status.mate,true);
  assert.equal(res.status.winner,'b');
  assert.equal(legalMoves(st,'w').length,0);
});

test('castling moves king and rook, promotion makes a queen',()=>{
  const st=initialChess();
  play(st,'e2','e4');play(st,'e7','e5');play(st,'g1','f3');
  play(st,'b8','c6');play(st,'f1','c4');play(st,'f8','c5');
  play(st,'e1','g1');
  assert.equal(st.board[sq('g1')].t,'k');
  assert.equal(st.board[sq('f1')].t,'r');
  const st2=initialChess();
  st2.board[sq('a7')]={t:'p',c:'w'};st2.board[sq('a2')]=null;
  st2.board[sq('b8')]=null;st2.board[sq('a8')]=null;
  const res=play(st2,'a7','a8');
  assert.equal(st2.board[sq('a8')].t,'q');
  assert.equal(res.captured,null);
});

test('black engine replies with a legal move',()=>{
  const st=initialChess();
  play(st,'e2','e4');
  const m=bestChessMove(st,'b');
  assert.ok(m&&legalMoves(st,'b').some(x=>x.from===m.from&&x.to===m.to));
});

test('every non-rhythm new era mode has a 3D hybrid map',()=>{
  assert.deepEqual([...new Set(Object.values(HYBRID_KINDS))].sort(),
    ['audio','bomb','breakout','bullet','chess','deck','dice','falling',
     'impossible','joker','mathkey','maze','mines','perspective','pinball','pocket',
     'pong','portalboss','possess','sokoban','stretch','taiko','timeloop','tower']);
  assert.equal(Object.keys(HYBRID_KINDS).length,70);
  assert.equal(kindOf('hc-010539-snake-breakout-paddle-queen'),'breakout');
  assert.equal(kindOf('hc-010544-snake-chess-blitz'),'chess');
  assert.equal(kindOf('hc-009684-snake-chess-knight-tour'),'chess');
  assert.equal(kindOf('hc-009686-snake-rhythm-circles'),null);
  assert.equal(kindOf('hc-011058-snake-breakout-ice-palace'),'breakout');
  assert.equal(kindOf('hc-011063-snake-chess-pawn-storm'),'chess');
  // modern mechanics batch: new families, no old family variants
  assert.equal(kindOf('hc-011088-snake-time-loop-ghost'),'timeloop');
  assert.equal(kindOf('hc-011097-snake-portal-boss-phases'),'portalboss');
  assert.equal(kindOf('hc-011099-snake-impossible-geometry'),'impossible');
  assert.equal(kindOf('hc-011100-nowa-era-matematyka-z-kluczem'),'mathkey');
});

test('hybrid maps are 3D geometry, canvas is HUD only',()=>{
  const src=fs.readFileSync(new URL('../hybrid-3d.js',import.meta.url),'utf8');
  for(const geo of ['BoxGeometry','CylinderGeometry','SphereGeometry',
      'ConeGeometry','TorusGeometry','castShadow','receiveShadow'])
    assert.ok(src.includes(geo),geo);
  for(const named of ['Snake Chess - 3D board','Snake Pong - 3D court',
      'Snake Maze - 3D walls','Falling Blocks - 3D well',
      'Dice Race - 3D track','Snake Taiko - 3D drum lane',
      'Breakout - 3D brick wall','Sokoban - 3D crates',
      'Minesweeper - 3D field','Snake Pinball - 3D table',
      'Tower Defense - 3D lane','carrying','legal squares glow green',
      'captured','CHECK!'])
    assert.ok(src.includes(named),named);
  const overlay=fs.readFileSync(new URL('../hybrid-overlay.js',import.meta.url),'utf8');
  assert.ok(overlay.includes('HUD only'));
  assert.ok(overlay.includes('never'));
  assert.ok(!overlay.includes('CHESS board and pieces'));
  assert.ok(!overlay.includes('hybridPanel(W,H),{x,y,w,h}'));
  const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(index.includes('createHybrid3D(THREE,scene,N)'));
  assert.ok(index.includes('hybrid3d.start(mode)'));
  assert.ok(index.includes('hybrid3d.update({head:snake[0]'));
  assert.ok(index.includes('hybridStatus:hybridState?hybridState.status'));
});

test('matematyka z kluczem: one correct pad, near misses, rotating position',()=>{
  for(let i=0;i<MATH_QUESTIONS.length;i++){
    const q=makeMathQuestion(i);
    assert.equal(q.options.length,3);
    assert.equal(q.options[q.correct],q.answer);
    assert.equal(new Set(q.options).size,3);
    assert.equal(q.correct,i%3);
  }
  assert.deepEqual(makeMathQuestion(0),{text:'7 + 5 = ?',answer:12,options:[12,13,10],correct:0});
});
