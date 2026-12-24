'use strict';
// gates/regress/609-level-endings-are-counted-from-your-own-games.js - LEVEL ENDINGS ARE COUNTED FROM YOUR OWN GAMES. TC-DR19a..z, US-R426.
//
// WHY [#557 DR19, batch 18, the count and the card B22, the practice B23; jobs/level-endings-are-played-again-2026-12-24; his yes of 12:53pm ET on 24 Dec 2026 to the picture on question 317]: the endings of
// his games that began about level, what became of them, and the ones he lost or drew to play again.
//
// WHAT IT READS. The node lines (a to h) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy of the functions. EVERY GAME AND EVERY NUMBER OF THE ENGINE'S IS
// MADE UP HERE, and what a line expects was worked out by hand from them: his own games are not in this repository and no figure over them is.
//   TC-DR19a DENOMINATOR the made-up games read to their end; the pieces of both sides, counted by hand at five points of one of them.
//   TC-DR19b an ending begins at the first position where no side has more than 13 in pieces and both together 20 or less, whatever the pawns; a game that never comes to it has none.
//   TC-DR19c it is level while the engine has no side 2.0 ahead there: 1.99 is, 2.0 is not, for either side; what comes later does not matter.
//   TC-DR19d his slips after it: the two that cost most of the winning chances, the worst first; none of under 0.7, none made when he was lost already, none that still won, none of the other side's.
//   TC-DR19e an ending he won is counted and keeps no slips.
//   TC-DR19f the counts over made-up games of every kind, and the list the practice plays: the shape, newest first, from his side.
//   TC-DR19g what the engine is asked: the position it begins in once, the rest only where it began level and he did not win.
//   TC-DR19h one reading serves both cards: a win that got away in a level ending is in both.
const L=require('../lib');const E=require('../engine-extract.js');
console.log('609-level-endings-are-counted-from-your-own-games: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ONLY=process.env.CT_G609_ONLY||'';
// ── rook: a made-up game that trades down to two rooks each after 13...Kxd7 (half-move 26) and goes on for ten moves; queens: one where the queens stay and no ending comes
const G={
 rook:'1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nxd4 5. Qxd4 d6 6. Nc3 Nf6 7. Bg5 Be7 8. Bxf6 Bxf6 9. Qd3 Bxc3+ 10. Qxc3 Qf6 11. Qxf6 gxf6 12. Bb5+ Bd7 13. Bxd7+ Kxd7 14. O-O-O Rhg8 15. g3 Rae8 16. Rhe1 Rg5 17. f4 Ra5 18. Kb1 Kc6 19. Rd4 Rc5 20. g4 b5 21. h4 Kb6 22. a3 a5 23. Rd3 Re7',
 queens:'1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. dxc5 Bxc5 9. e4 Qc7 10. Qe2 Bd6 11. Re1 Ng4 12. h3 Nge5 13. Nxe5 Bxe5 14. exd5 exd5 15. Nf3 f6',
};
const S={},R={};for(const k of Object.keys(G)){S[k]=E.pgnSans(G[k]);R[k]=E.loadSANs(S[k]);}
const fen4=(k,i)=>E.toFEN(R[k].positions[i]).split(' ').slice(0,4).join(' ');
const line=(k,at)=>{const a=[];let v=0;for(let i=0;i<=R[k].plies.length;i++){if(at[i]!==undefined)v=at[i];a.push(v);}return a;};   // numbers from White's side: the ones named, and between them the last one named
const read=async(k,side,res,at,deeper)=>{const cp=line(k,at),asked=[],dug=[];const v=await E.wholeRead(S[k],side,res,false,async(f,i,deep)=>{(deep?dug:asked).push(i);return {cp:deep&&deeper&&deeper[i]!==undefined?deeper[i]:cp[i],best:i<R[k].plies.length?'c'+(i%8+1)+'d'+(i%8+1):null};});return {v,asked,dug};};   // deeper: what a second look says, by half-move
const j=(x)=>JSON.stringify(x);

L.run(async()=>{
 if(ONLY!=='page'){
  const N=R.rook.plies.length,men=[0,9,21,25,26].map(i=>{const m=E.endMen(R.rook.positions[i]);return m.w+'-'+m.b;});
  L.say(Object.keys(G).every(k=>R[k].ok&&R[k].plies.length===S[k].length)&&N===46,'TC-DR19a DENOMINATOR the made-up games read to their end: '+Object.keys(G).map(k=>k+' '+R[k].plies.length+' half-moves of '+S[k].length).join(', '),{});
  L.say(men.join(' ')==='31-31 28-28 22-13 13-10 10-10','TC-DR19a the pieces of both sides at the start, after 5.Qxd4, 11.Qxf6, 13.Bxd7+ and 13...Kxd7, White\'s first: '+men.join(', ')+' (by hand 31-31, 28-28, 22-13, 13-10, 10-10; queen 9, rook 5, bishop and knight 3)',{men});

  // ── b: where it begins
  {const put=(f)=>E.fromFEN(f+' w - - 0 1'),from=(l)=>E.endFrom(l.map(put));
   L.say(E.endFrom(R.rook.positions)===26&&E.endFrom(R.queens.positions)===-1,'TC-DR19b the ending of the made-up game begins at half-move '+E.endFrom(R.rook.positions)+' (by hand 26: one half-move earlier it is 13 and 10, 23 together), and the other game has none ('+E.endFrom(R.queens.positions)+')',{});
   L.say(from(['r3k3/pppppppp/8/8/8/8/PPPPPPPP/RNR1K3'])===0&&from(['r1b1k3/8/8/8/8/8/8/RNR1K3'])===-1&&from(['4k3/8/8/8/8/8/8/Q1R1K3'])===-1&&from(['3rk3/8/8/8/8/8/8/Q1B1K3'])===0,'TC-DR19b 13 against 5 is an ending with all sixteen pawns on; 13 against 8 is not (21 together), nor 14 against nothing; a queen and a bishop against a rook is one (12 and 5)',{});}

  // ── c: level
  {const lv=async(cp,side)=>{const x=(await read('rook',side||'w','loss',{26:cp,27:-900})).v.e;return x.length;};
   const a=[await lv(199),await lv(-199),await lv(200),await lv(-200),await lv(0,'b')];
   L.say(a.join()==='4,4,2,2,4','TC-DR19c 1.99 for either side is level, 2.0 is not, and what comes after does not matter (what is kept of each: '+a.join(', ')+' parts, 4 where it is level)',{a});
   const n=await read('rook','w','loss',{26:190,27:0},{26:215}),m=await read('rook','b','loss',{26:-240,27:0},{26:-180}),f=await read('rook','w','loss',{26:90,27:0});
   L.say(n.v.e.length===2&&n.dug.join()==='26'&&m.v.e.length===4&&m.dug.join()==='26'&&f.v.e.length===4&&f.dug.length===0,'TC-DR19c within a pawn of 2.0 the start is looked at again, deeper, and that number decides: 1.9 that is 2.15 is not level, 2.4 for Black that is 1.8 is, and 0.9 is not looked at again',{n:n.v.e,m:m.v.e.slice(0,2)});
   const q=(await read('queens','w','loss',{})).v.e;L.say(q===0,'TC-DR19c a game with no ending has nothing: '+j(q),{});}

  // ── d: the slips, with White: 26 level; 28 0.3 lost; 30 0.2 to -1.2 (1.4); 32 -1.2 to -1.8 (0.6); 34 -1.0 to -2.6 (1.6); 36 -4.0 to -9.0 (lost already); 41 the other side gives 5.0 back; 44 ten pawns
  {const at={26:20,28:20,29:-10,30:20,31:-120,33:-180,34:-100,35:-260,36:-400,37:-900,42:-900},x=(await read('rook','w','loss',at)).v.e;
   L.say(x.length===4&&x[0]===26&&x[1]===20&&x[2]===fen4('rook',26),'TC-DR19d the ending begins at half-move 26 at 0.2, "'+x[2]+'"',{x});
   L.say(j(x[3].map(s=>s.slice(0,1).concat(s.slice(3,5))))==='[[34,-100,-400],[30,20,-120]]','TC-DR19d its two slips, the worst first: '+j(x[3].map(s=>[s[0],s[1],s[3],s[4]]))+' (by hand half-move 34, from 1.0 behind to 4.0, which shows after the answer, and half-move 30, from 0.2 to 1.2 behind; not 28, 0.3, nor 32, 0.6, nor 36, made when he was 4.0 behind)',{slips:x[3]});
   L.say(x[3][0][1]===E.cleanSAN(S.rook[34])&&x[3][0][2]==='c3d3'&&x[3][0][5]===fen4('rook',34),'TC-DR19d each with the move he played ('+x[3][0][1]+'), the engine\'s ('+x[3][0][2]+') and the position before it',{});
   const y=(await read('rook','w','draw',{26:0,28:950,29:600,38:600,39:90,40:90})).v.e[3];
   L.say(j(y.map(s=>s[0]))==='[38]','TC-DR19d a drop from 9.5 to 6.0 still wins and is no slip, one from 6.0 to 0.9 is: half-moves '+j(y.map(s=>s[0])),{});
   const b=(await read('rook','b','loss',{26:-50,31:-50,32:150,40:150,41:400})).v.e[3];
   L.say(j(b.map(s=>[s[0],s[3],s[4]]))==='[[31,50,-150],[39,-150,-400]]'||j(b.map(s=>[s[0],s[3],s[4]]))==='[[39,-150,-400],[31,50,-150]]','TC-DR19d with Black they are his own moves, from his side: '+j(b.map(s=>[s[0],s[1],s[3],s[4]])),{});}

  // ── e: won
  {const x=(await read('rook','w','win',{26:0,30:-400,36:900})).v.e;L.say(x.length===4&&x[3].length===0,'TC-DR19e an ending he won keeps its position and no slips: '+j(x),{});}

  // ── f: the counts and the list
  {const lost={26:0,30:0,31:-500},K=[['e1','w','loss','rook',lost],['e2','b','win','rook',lost],['e3','w','draw','rook',{26:-120}],['e4','b','loss','rook',{26:190,27:900}],['e5','w','loss','rook',{26:-300}],['e6','w','win','queens',{}],['e7','w','win','rook',{26:250}]];
   const rows=K.map((x,i)=>({k:x[0],side:x[1],res:x[2],at:1000*(i+1)})),W={};for(const [k,s,r,g,at] of K)W[k]=(await read(g,s,r,at)).v;const t=E.endTally(rows,W),A=E.endList(rows,W);
   L.say(t.n===4&&t.w===1&&t.d===1&&t.l===2&&t.all===6&&t.of===7&&t.read===7,'TC-DR19f seven made-up games, six of them come to an ending and four of those are level: '+t.n+' endings, '+t.w+' won, '+t.d+' drawn, '+t.l+' lost (by hand 4, 1, 1 and 2: e2, e3, e1 and e4; e5 began 3.0 behind, e7 2.5 ahead, e6 kept its queens)',{t});
   L.say(A.map(x=>x.gid+' '+x.res).join()==='e4 lost,e3 drawn,e2 won,e1 lost','TC-DR19f the list, newest first: '+A.map(x=>x.gid+' '+x.res).join(', '),{});
   const x=A[3],e4=A[0];
   L.say(x.date===1000&&x.side==='w'&&x.ply===26&&x.fen===fen4('rook',26)+' 0 1'&&x.lead===0&&x.slips.length===1&&x.slips[0].ply===30&&x.slips[0].san===E.cleanSAN(S.rook[30])&&x.slips[0].best==='c7d7'&&x.slips[0].lead===0&&x.slips[0].after===-5&&x.slips[0].fen===fen4('rook',30)+' 0 1','TC-DR19f one of them, whole: '+j(x),{x});
   L.say(e4.side==='b'&&e4.lead===-1.9,'TC-DR19f with Black what it was worth at the start is written from his side: '+e4.lead,{});}

  // ── g: what the engine is asked
  {const w=await read('rook','w','win',{}),l=await read('rook','w','loss',{26:-300,27:-250}),v=await read('rook','w','loss',{26:-50});const beyond=(a)=>a.filter(i=>i%3&&i!==26).length,once=(a)=>new Set(a).size===a.length;
   L.say(w.asked.includes(26)&&beyond(w.asked)===0&&once(w.asked)&&once(v.asked)&&v.asked.filter(i=>i>=26).length===21,'TC-DR19g of an ending he won the engine is asked for its first position and no more ('+w.asked.length+' positions of 47 for the whole game), of a level one he lost for all 21 from there on ('+v.asked.filter(i=>i>=26).length+'), none twice',{w:w.asked,l:l.asked.length});}

  // ── h: one reading for both
  {const x=(await read('rook','w','loss',{26:0,29:350,34:350,35:-100,36:-600})).v;L.say(x.h.length===8&&x.h[2]===34&&x.e.length===4&&x.e[3].length===1&&x.e[3][0][0]===34&&E.wholeKeep(JSON.parse(j(x)))!==E.SK_BAD,'TC-DR19h he was 3.5 ahead in a level ending and lost it: in both, with the same move ('+j(x.h.slice(0,5))+' and '+j(x.e[3].map(s=>s.slice(0,2)))+')',{x});}
 }
});
