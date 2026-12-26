'use strict';
// gates/regress/609-level-endings-are-counted-from-your-own-games.js - LEVEL ENDINGS ARE COUNTED FROM YOUR OWN GAMES. TC-DR19a..z, US-R426.
//
// WHY [#557 DR19, batch 18, the count and the card B22, the practice B23; jobs/level-endings-are-played-again-2026-12-24; his yes of 12:53pm ET on 24 Dec 2026 to the picture on question 317]: the endings of
// his games that began about level, what became of them, and the ones he lost or drew to play again.
//
// WHAT IT READS. The node lines (a to k) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy of the functions. EVERY GAME AND EVERY NUMBER OF THE ENGINE'S IS
// MADE UP HERE, and what a line expects was worked out by hand from them: his own games are not in this repository and no figure over them is.
//   TC-DR19a DENOMINATOR the made-up games read to their end; the pieces of both sides, counted by hand at five points of one of them.
//   TC-DR19b an ending begins at the first position where no side has more than 13 in pieces and both together 20 or less, whatever the pawns; a game that never comes to it has none.
//   TC-DR19c it is level while the engine has no side 2.0 ahead there: 1.99 is, 2.0 is not, for either side; what comes later does not matter.
//   TC-DR19d his slips after it: the two that cost most of the winning chances, the worst first; none of under 0.7, none made when he was lost already, none that still won, none of the other side's.
//   TC-DR19e an ending he won is counted and keeps no slips.
//   TC-DR19f the counts over made-up games of every kind, and the list the practice plays: the shape, newest first, from his side.
//   TC-DR19g what the engine is asked: the position it begins in once, the rest only where it began level and he did not win.
//   TC-DR19h one reading serves both cards: a win that got away in a level ending is in both.
//   TC-DR19j the card stands from five level endings, and says how many were lost in words that are so.
//   TC-DR19k every number of the card opens its list, and the list holds just the endings the number counts; what it says of one, and the half-move its review opens on.
// THE PRACTICE (B23; the screen and what both share are gate 607's), the node lines l to n and the page lines p to r, over endings made up here:
//   TC-DR19l lost again: three pawns behind, and 2.99 is not; held: a draw by any rule, or within a pawn after thirty more moves of his; won as a win that got away is.
//   TC-DR19m what is dealt: the ones he lost first, then the ones he drew, newest first, all of them and none he won; each comes back once, held at the first try or not.
//   TC-DR19n the words: the question, what is said after an answer, the move that lost it, and at the end the slip of his own game with two arrows and the sentence the app has for it.
//   TC-DR19p the question on the screen: the title, "Ending 1 of 3", the bubble; nothing cut, nothing under 12 points, the board at its full size. Where the other side begins the app moves first.
//   TC-DR19q one held to a draw against the app's own engine: the bubble says so, then the board shows where it slipped in his game, with the two arrows. The board does not move.
//   TC-DR19r (the engine's answers made up here) one lost on purpose and tried again, held by a third repetition; one held by stalemate; one won by mate; one that was not level after all, and says so; Hint in the first second.
//   TC-DR19u the set opens on an ending the other side begins, by the button on Trouble spots, with the app's own engine: the app makes its move, and answers his. It does so too when in the second before
//            that move he taps Hint, opens the menu, or turns the phone. (Until 24 Dec 2026 it never began there: "Black is thinking" stayed for good.)
//   TC-DR19v such an ending done on an earlier visit, looked back at: it says that it is done, and nobody moves in it.
//   TC-DR19w the same where no engine answers: it says so, and offers the ending again (it said "Try that again" on a board that took no move).
//   TC-DR19x zero app errors in the practice.
// The page lines (s to y) drive the app in a browser over the made-up player of gates/drive/whole-games.js, whose counts are worked out by hand there:
//   TC-DR19s the card stands at the foot of Trouble spots, after the last spot, with its name, both colors, the bar divided as the results are, the count and the line; nothing in it cut, nothing under 12
//            points, every button 44 or more, and scrolled to its end the page shows all of it clear of the tab bar.
//   TC-DR19t a tap opens the endings behind it, a button for each number and just its endings under it; one of them opens on the move that cost most.
//   TC-DR19y zero app errors.
// SIZES: his phone (375x761), 320x568, 375x667, a phone held sideways (812x375 with its real insets) and an iPad upright (820x1180); t at his phone. The practice at the same five; its made-up engine at his phone; u and w at his phone and 320x568, v at his phone.
// Alone: CT_G609_ONLY=node or page; CT_G609_PARTS=s,t,p,u,v,w,r (p holds q); CT_G609_GEOS=kunal761,se,w375h667,w812h375,w820h1180.
// THE CONTROLS: the three breaks of the job's proof file, each seen red on 24 Dec 2026; the page's lines and the break of --page.json have not run in a browser.
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=6 red=5 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B22), gates/pairs/breaks/609-pawns-and-kings-count-as-pieces.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR19a, b and c, and then the harness
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=17 red=11 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B22), gates/pairs/breaks/609-level-is-what-it-was-at-the-end.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR19c, d and what follows
// CONTROL-RECORD: 31d4b4c3 2026-12-24 total=25 red=1 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B22), gates/pairs/breaks/609-an-ending-lost-already-goes-on-slipping.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR19d; the real code 25 of 25
// THE PRACTICE'S CONTROLS (B23): the four breaks of --practice.json, with the practice's lines in the test.
// CONTROL-RECORD: f45e56ce 2026-12-24 total=38 red=2 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B23), gates/pairs/breaks/609-one-pawn-behind-is-lost.diff over a copy of chess.jsx (CT_SRC) - red: two of TC-DR19l
// CONTROL-RECORD: f45e56ce 2026-12-24 total=38 red=3 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B23), gates/pairs/breaks/609-the-drawn-ones-come-first.diff over a copy of chess.jsx (CT_SRC) - red: three of TC-DR19m
// CONTROL-RECORD: f45e56ce 2026-12-24 total=38 red=1 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B23), gates/pairs/breaks/609-one-held-never-comes-back.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR19m
// CONTROL-RECORD: f45e56ce 2026-12-24 total=38 red=1 scope=env:CT_G609_ONLY=node how=#557 DR19 (batch 18, B23), gates/pairs/breaks/609-only-his-own-move-has-an-arrow.diff over a copy of chess.jsx (CT_SRC) - red: TC-DR19n; the real code 38 of 38
// THE OTHER SIDE BEGINS (B37): the two breaks of --begins.json, in a browser.
// CONTROL-RECORD: 2dd36c96 2026-12-24 total=7 red=5 scope=trial:92f2188385e5 how=#557 DR19 (batch 18, B37), gates/pairs/breaks/609-the-app-does-not-begin.diff (what was shipped until then), CT_G609_ONLY=page CT_G609_PARTS=u at kunal761 - red: the five of TC-DR19u; the real code 7 of 7 there and at se
// CONTROL-RECORD: 2dd36c96 2026-12-24 total=3 red=1 scope=trial:33b6e7ebf4cd how=#557 DR19 (batch 18, B37), gates/pairs/breaks/609-one-done-is-begun-again.diff (shipped until then too), CT_G609_ONLY=page CT_G609_PARTS=v - red: TC-DR19v; the real code 3 of 3
// CONTROL-RECORD: 557b90d5 2026-12-24 total=6 red=5 scope=env:CT_G609_ONLY=node,trial:c4c593d519d0 how=#557 QA49 (batch 18, B17), a proof run by the grading machine: gates/pairs/jobs/level-endings-are-played-again-2026-12-24.json, break pawns-and-kings-count-as-pieces: pawns and kings count one point each, so an ending begins much later or never - red: TC-DR19a, TC-DR19b, TC-DR19c; each of them passes on the code as it stands (133 of 133 in the checks' own run, k1)
const L=require('../lib');const E=require('../engine-extract.js');const D=require('../drive/whole-games.js'),PA=require('../drive/play-again.js');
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
/* THE PRACTICE'S OWN MADE-UP ENDINGS. BARE: his king takes the last pawn and nobody can give mate. SLIP: 1.Rc5 puts the rook where the other one takes it, 1.Rf5+ keeps it; the engine's words over it were
   recorded from the app's own engine to depth 18. ROOKS: the other side has the move in it. PAT and MATE: 1.Qf7 is stalemate, 1.Rd8 is mate. */
const BARE='8/8/8/8/3p4/3K4/8/6k1 w - - 0 1',SLIP='8/8/2p2k2/1R4p1/P5Kp/2r4P/6P1/8 w - - 0 1',ROOKS='8/5pk1/6p1/7p/r6P/4R1P1/5PK1/8 b - - 0 1',PAT='7k/8/6K1/8/8/8/5Q2/8 w - - 0 1',MATE='6k1/5ppp/8/8/8/6P1/1q3P1P/3R2K1 w - - 0 1';
const uv=(s)=>s.split(' '),SLIPF={at:{w:0,best:'b5f5',pv:uv('b5f5 f6e6 g4g5 c3c2 f5f1 c2g2 g5h4 g2a2 f1f4 c6c5')},out:{w:-775,best:'c3c5',pv:uv('c3c5 g4f3 c5a5 g2g3 a5a4 g3h4 a4h4 f3e3 f6e5 e3f3')}};
const D0=Date.UTC(2026,9,20,15),ending=(gid,fen,res,o)=>Object.assign({gid,date:D0,side:'w',ply:70,fen,lead:0,res,slips:[{ply:90,san:'Rc5',best:'b5f5',lead:0,after:-7.8,fen:SLIP}]},o||{}),txt=(y)=>[y.head,y.a,y.b,y.c,y.z].filter(Boolean).join(' ');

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
   const n=await read('rook','w','loss',{26:190,27:0},{26:215}),m=await read('rook','b','loss',{26:-240,27:0},{26:-180}),f=await read('rook','w','loss',{26:60,27:0});
   L.say(n.v.e.length===2&&n.dug.join()==='26'&&m.v.e.length===4&&m.dug.join()==='26'&&f.v.e.length===4&&f.dug.length===0,'TC-DR19c within a pawn of 2.0 the start is looked at again, deeper, and that number decides: 1.9 that is 2.15 is not level, 2.4 for Black that is 1.8 is, and 0.6 is not looked at again',{n:n.v.e,m:m.v.e.slice(0,2)});
   const q=(await read('queens','w','loss',{})).v.e;L.say(q===0,'TC-DR19c a game with no ending has nothing: '+j(q),{});}

  // ── d: the slips, with White: 26 level; 28 0.3 lost; 30 0.2 to -1.2 (1.4); 32 -1.2 to -1.8 (0.6); 34 -1.0 to -2.6 (1.6); 36 -4.0 to -9.0 (lost already); 41 the other side gives 5.0 back; 44 ten pawns
  {const at={26:20,28:20,29:-10,30:20,31:-120,33:-180,34:-100,35:-260,36:-400,37:-900,42:-900},x=(await read('rook','w','loss',at)).v.e.concat([0,0,0,0]).slice(0,4);if(!Array.isArray(x[3]))x[3]=[];while(x[3].length<2)x[3]=x[3].concat([['-','-','-',0,0,'-']]);   // where there are fewer the lines below go red one by one
   L.say(x.length===4&&x[0]===26&&x[1]===20&&x[2]===fen4('rook',26),'TC-DR19d the ending begins at half-move 26 at 0.2, "'+x[2]+'"',{x});
   L.say(j(x[3].map(s=>s.slice(0,1).concat(s.slice(3,5))))==='[[34,-100,-400],[30,20,-120]]','TC-DR19d its two slips, the worst first: '+j(x[3].map(s=>[s[0],s[1],s[3],s[4]]))+' (by hand half-move 34, from 1.0 behind to 4.0, which shows after the answer, and half-move 30, from 0.2 to 1.2 behind; not 28, 0.3, nor 32, 0.6, nor 36, made when he was 4.0 behind)',{slips:x[3]});
   L.say(x[3][0][1]===E.cleanSAN(S.rook[34])&&x[3][0][2]==='c3d3'&&x[3][0][5]===fen4('rook',34),'TC-DR19d each with the move he played ('+x[3][0][1]+'), the engine\'s ('+x[3][0][2]+') and the position before it',{});
   const y=(await read('rook','w','draw',{26:0,28:950,29:600,38:600,39:90,40:90})).v.e[3]||[];
   L.say(j(y.map(s=>s[0]))==='[38]','TC-DR19d a drop from 9.5 to 6.0 still wins and is no slip, one from 6.0 to 0.9 is: half-moves '+j(y.map(s=>s[0])),{});
   const b=(await read('rook','b','loss',{26:-50,31:-50,32:150,40:150,41:400})).v.e[3]||[];
   L.say(j(b.map(s=>[s[0],s[3],s[4]]))==='[[31,50,-150],[39,-150,-400]]'||j(b.map(s=>[s[0],s[3],s[4]]))==='[[39,-150,-400],[31,50,-150]]','TC-DR19d with Black they are his own moves, from his side: '+j(b.map(s=>[s[0],s[1],s[3],s[4]])),{});}

  {const x=await read('rook','w','loss',{26:0,28:20,29:-300,30:-150,34:-150,35:-280,38:-290},{28:-250,29:-260}),q=x.v.e[3]||[];   // the light search blames half-move 28 (0.2 to -3.0); looked at deeper it was -2.5 already
   L.say(j(q.map(s=>[s[0],s[3],s[4]]))==='[[26,0,-250],[34,-150,-280]]'&&[26,27,28,29,30,34,35,36].every(i=>x.dug.includes(i)),'TC-DR19d no slip is named on a light number: looked at deeper, the position before half-move 28 was 2.5 behind already, so it was half-move 26 that did it, and half-move 34 is the other ('+j(q.map(s=>[s[0],s[3],s[4]]))+')',{dug:x.dug});}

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

  // ── j: the card and its words
  {const T=(n,w,d,l)=>({n,w,d,l,all:n+3,of:40,read:40}),say=(n,w,d,l)=>E.endSay(T(n,w,d,l)).replace('They began about level, and ','');
   L.say(E.endCard(T(5,0,0,5))==='on'&&E.endCard(T(4,0,0,4))===''&&E.endCard(null)===''&&E.END_MIN===5,'TC-DR19j five level endings make a card, four do not',{});
   const got=[say(6,2,1,3),say(9,2,1,6),say(6,3,1,2),say(8,2,0,6),say(13,4,1,8),say(5,3,1,1),say(5,3,2,0),say(5,0,0,5)];
   L.say(got.join(' | ')==='half of them were lost. | two of three were lost. | one of three was lost. | three of four were lost. | 8 of the 13 were lost. | 1 of the 5 was lost. | you lost none. | you lost them all.','TC-DR19j the line says how many were lost, in words where they are so: "'+got.join('", "')+'"',{});}

  // ── k: the lists
  {const K=[['e1','w','loss','rook',{26:0,30:20,31:-150,34:-150,35:-290}],['e2','b','win','rook',{26:0}],['e3','w','draw','rook',{26:-120}],['e4','b','loss','rook',{26:190,28:900}],['e5','w','loss','rook',{26:-300}],['e6','w','win','queens',{}]],rows=K.map((x,i)=>({k:x[0],side:x[1],res:x[2],at:i+1})),W={};for(const [k,s,r,g,at] of K)W[k]=(await read(g,s,r,at)).v;
   const t=E.endTally(rows,W),P=E.wholePicks(t),L1=(p)=>rows.filter(r=>E.wholeIs('endings',p,r,W[r.k])).map(r=>r.k),row=(k)=>E.wholeRow('endings','all',rows.find(r=>r.k===k),W[k]);
   L.say(P.map(x=>x[1]+' '+x[2]).join(', ')==='All 4, Won 1, Drawn 1, Lost 2'&&P.every(([k,,n])=>L1(k).length===n)&&L1('lost').join()==='e1,e4','TC-DR19k the numbers that open a list and what is in it: '+P.map(x=>x[1]+' '+x[2]+' ('+L1(x[0]).join(' ')+')').join(', ')+' (e5 began 3.0 behind and e6 has no ending)',{});
   L.say(row('e1').say==='The ending began at move 14, at +0.0. What cost most: 16.Rhe1, then 18.Kb1.'&&row('e1').at===31&&row('e2').say==='The ending began at move 14, at +0.0.'&&row('e2').at===26&&row('e4').say==='The ending began at move 14, at +1.9. What cost most: 14...Rhg8.'&&row('e4').at===28,'TC-DR19k one line an ending, and where its review opens: "'+row('e1').say+'" at half-move '+row('e1').at+', the move that cost most just played; "'+row('e2').say+'" at '+row('e2').at+', where it began',{e4:row('e4')});
   L.say(E.wholeSay('endings',t)==='An ending begins when few pieces are left. 5 of 6 games came to one, and in 4 of those neither side was two pawns ahead there.','TC-DR19k over the list: "'+E.wholeSay('endings',t)+'"',{});}
  // ═══ THE PRACTICE (B23)
  // ── l: lost, held, won
  {const play=(fen,sans)=>{const P=[E.fromFEN(fen)];for(const s of sans){const g=P[P.length-1],m=E.findMoveBySAN(g,s);if(!m)throw new Error('no move '+s+' in '+E.toFEN(g));P.push(E.makeMove(g,m));}return P;},is=(P,S,side)=>{const x=E.tryEnd(P,S||P.map(()=>null),side||'w','endings');return x?x.k+' '+x.by:'-';};
   const one=play(SLIP,['Rc5']),a=[-299,-300,-99900].map(s=>is(one,[0,s]));L.say(a.join()==='-,lost lead,lost lead'&&E.TRY_LOST===300&&E.TRY_LEVEL===100&&E.TRY_HOLD===30,'TC-DR19l 2.99 behind it goes on, 3.0 behind it is lost again: '+a.join(', '),{a});
   const d=[is(play(BARE,['Kxd4'])),is(play(PAT,['Qf7'])),is(play('4k3/8/8/8/8/8/4K3/R7 w - - 0 1',['Ra2','Ke7','Ra1','Ke8','Ra2','Ke7','Ra1','Ke8'])),is(play('4k3/8/8/p1p1p1p1/P1P1P1P1/8/8/4K3 w - - 0 1',['Kd2'])),is(play(MATE,['Rd8#'])),is(play('8/P7/8/8/8/2k5/8/K7 w - - 0 1',['a8=Q']),[0,900]),is(play(MATE,['Rd8#']),null,'b')];
   L.say(d.join()==='held material,held stalemate,held repetition,held dead,won mate,won queen,lost mated','TC-DR19l too few pieces, stalemate, a third repetition and a blocked position hold it; mate and a queen more win it; mated he has lost it: '+d.join(', '),{d});
   // a rook over thirty-five squares from e6 down to f1, one at a time, the king behind his two pawns to and fro: no position comes twice
   const sq=[];for(let r=2,w=1;r<8;r++,w++)for(let k=0;k<6;k++){const c=w%2?5-k:k;if(r>2||c<5)sq.push([r,c]);}const P=[E.fromFEN('7k/6pp/4R3/8/8/8/8/7K w - - 0 1')];for(let k=1;k<=31;k++){let g=P[P.length-1],m=E.getLegal(g).find(x=>g.board[x.fr][x.fc].t==='r'&&x.tr===sq[k][0]&&x.tc===sq[k][1]);if(!m)throw new Error('the rook cannot go to '+sq[k]);g=E.makeMove(g,m);P.push(g);m=E.getLegal(g).find(x=>g.board[x.fr][x.fc].t==='k');P.push(E.makeMove(g,m));}
   const S=(n,s)=>Array(2*n+1).fill(0).map((x,i)=>i===2*n?s:0),at=(n,s)=>is(P.slice(0,2*n+1),S(n,s)),h=[at(29,0),at(30,0),at(30,-100),at(30,-101),at(30,101),is(P.slice(0,62),S(30,0).concat(0))];
   L.say(h.join()==='-,held moves,held moves,-,-,-','TC-DR19l after twenty-nine moves of his it goes on, after the answer to the thirtieth it is held while neither side is more than a pawn ahead: '+h.join(', ')+' (29; 30 at 0.0, 1.0 behind, 1.01 behind, 1.01 ahead; and not before the answer has come)',{h});}

  // ── m: what is dealt, and what comes back
  {const T0=new Date(2026,11,1,12).getTime(),DAY=864e5,A=[...Array(16)].map((_,i)=>({fen:'e'+i+' w - - 0 1',side:'w',res:['drawn','lost','won','lost'][i%4]})),nn=(Q)=>Q.keys.map(k=>+/^e(\d+)/.exec(k)[1]).join(' '),deal=(set,w,now)=>E.tryDeal(A,'endings',set,w,now||T0+9e5),one=deal(null,{}),k=one.keys[0],m=E.tryMark(undefined,k,T0+9,false,'endings'),days=m.again?m.again.due-m.again.day:0,set={made:T0,cards:one.keys};
   L.say(nn(one)==='1 3 5 7 9 11 13 15 0 4 8 12'&&one.k==='new','TC-DR19m sixteen made-up endings, four of them won: the eight he lost come first, then the four he drew, each newest first, all twelve: '+nn(one),{});
   const next=deal(set,{[k]:m}),due=deal(set,{[k]:m},T0+days*DAY),found=E.tryMark(m,k,T0+days*DAY,false,'endings'),after=deal(set,{[k]:found},T0+(days+30)*DAY);
   L.say(days>=3&&days<=7&&next.k==='on'&&next.at===1&&due.k==='due'&&nn(due)==='1'&&!!found.ok&&!found.again&&after.at===1,'TC-DR19m one held at the first try comes back once all the same, alone, '+days+' days later, and held then it is done with',{m,found});
   const late=E.tryDeal(A.concat({fen:'e16 w - - 0 1',side:'w',res:'lost'}),'endings',set,{[k]:m},T0+9e5);L.say(nn(late)==='1 3 5 7 9 11 13 15 16 0 4 8 12'&&late.at===1&&late.made===T0,'TC-DR19m one more he lost, read later, takes its place among the lost ones and what he has done stays done: '+nn(late),{});
   const two=E.tryDeal([{fen:ROOKS,side:'w',res:'lost'},{fen:ROOKS,side:'b',res:'lost'},{fen:ROOKS,side:'w',res:'drawn'}],'endings',null,{},T0);L.say(two.keys.length===2&&two.cards.map(e=>e.side).join('')==='wb','TC-DR19m one position with White and with Black are two endings, with the same color twice one',{keys:two.keys});}

  // ── n: the words
  {const e=ending('n1',BARE,'lost'),q=[txt(E.tryAsk(e,'endings')),txt(E.tryAsk({...e,res:'drawn'},'endings')),txt(E.tryAsk(e,'endings',true)),E.tryGoal(e,'endings',true)],o=(s,was)=>txt(E.tryOn('Kf7','w',s,was,'endings')).replace(/^Black answers Kf7\. | Your move\.$/g,'');
   L.say(q.join(' | ')==='This ending was level, and you lost it. Play it again. A draw is good, a win is better. | This ending was level, and you drew it. Play it again. A draw is good, a win is better. | This ending was level, and you lost it. Play it again. | White to move. A draw is good, a win is better.','TC-DR19n the question, and its form for the smallest phone: "'+q[0]+'" "'+q[2]+'"',{q});
   const a=[o(0,0),o(-120,-100),o(-160,-20),o(-250,-240),o(300,0),o(180,100),o(40,300)];L.say(a.join(' | ')==='It is still level. | It is still level. | Careful: you are behind now. | You are behind. | You are winning now. | You are well ahead now. | Careful: that gave something away.','TC-DR19n how he stands after an answer, by what the engine says of it: '+a.join(' '),{a});
   const g=E.fromFEN(SLIP),mv=E.findMoveBySAN(g,'Rc5'),lost=txt(E.tryLost({k:'lost',by:'lead'},'Rc5',0,E.tryWhy(g,mv,SLIPF.at,SLIPF.out),'endings')),past=E.tryLost({k:'lost',by:'lead'},'Rc5',2,'','endings').head;
   L.say(lost==='\u2717 Rc5 loses it. It hangs the rook (Rxc5).'&&past==='\u2717 Rc5 lost it, 2 moves ago.','TC-DR19n the move that lost it and why: "'+lost+'" "'+past+'"',{});
   const z=(end)=>{const y=E.tryTold(e,'endings',end,SLIPF,'Kxd4',1,3);return {t:txt(y),a:y.arrows.map(x=>x.color+' '+E.rc2sq(x.from[0],x.from[1])+E.rc2sq(x.to[0],x.to[1])).join(', '),f:E.toFEN(y.g)};},H=z({k:'held',by:'material'}),M=z({k:'held',by:'moves'}),V=z({k:'won',by:'mate'}),end=' In your game it slipped here. You played rook to c5. It hangs the rook (Rxc5). Rook to f5 keeps it close. 1 of 3 done so far';
   L.say(H.t==='Held this time: a draw.'+end&&M.t==='Held this time.'+end&&V.t==='Won this time.'+end&&H.f===SLIP&&H.a==='#2fa866 b5f5, #d0393e b5c5','TC-DR19n at the end the place where it slipped, his move in red and the better one in green, the shorter arrow on top: "'+H.t+'" ('+H.a+')',{M:M.t,V:V.t});
   const bare=(end)=>txt(E.tryTold({...e,slips:[]},'endings',end,null,'Kxd4',2,3));L.say(bare({k:'held',by:'material'})==='Held this time: a draw. Too few pieces are left to give mate, and that is a draw. 2 of 3 done so far'&&bare({k:'held',by:'moves'})==='Held this time. Still level after 30 more moves. 2 of 3 done so far'&&bare({k:'won',by:'mate'})==='Won this time. 2 of 3 done so far','TC-DR19n with no slip to show it says what made it a draw: "'+bare({k:'held',by:'material'})+'"',{});
   const Q=(k,n,d,x)=>Object.assign({k,keys:Array(n).fill('x'),done:Array(n).fill(0).map((v,i)=>i<d)},x||{}),w=[E.tryDoor(Q('on',14,3),'endings'),E.tryDoor(Q('due',1,0),'endings'),E.tryDoor(Q('none',0,0,{all:4}),'endings'),E.tryNone({all:0},'endings'),E.tryNone({all:4,wait:4},'endings'),E.drillEndTxt({kind:'endings',n:14,fixed:9,back:9}),E.drillEndTxt({kind:'endings',n:1,fixed:0,back:0}),E.drillEndTxt({kind:'endings',n:14,fixed:9,back:9},true)];
   L.say(w.join(' | ')==='3 of 14 done | 1 due today | All done | There is no level ending to play again yet. | You have played them all again. 4 come back in a few days. | \u{1F389} You held 9 of these 14. 9 of them come back once, in 3 to 7 days. | That was the only one: not this time. | \u{1F389} You held 9 of 14','TC-DR19n beside Play them again, and the card after the last one: "'+w[0]+'" "'+w[5]+'"',{w});}
 }
 // ═══ THE PAGE, in the app
 if(ONLY!=='node'){const PARTS=(process.env.CT_G609_PARTS||'s,t,p,u,v,w,r').split(','),PART=(x)=>PARTS.includes(x),SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w375h667:{geo:'w375h667'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w820h1180:{geo:'w820h1180'}},GEOS=(process.env.CT_G609_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);
  const P=await D.player(E),C=D.COUNT.ends;let b;const fits=(f)=>!f.small.length&&!f.cut.length&&!f.taps.length;
  const launch=async(o,nm,g)=>{b=await L.launch(L.geoOpts(Object.assign({},SIZES[g||'kunal761'],{name:'g609-'+nm+'-'+(g||'kunal761'),store:P.store(o)})));await b.open();await b.tile('Review');await b.settle(500);await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="spots-of"]').waitFor({state:'visible',timeout:30000});await b.settle(500);},done=async(nm)=>{L.say(b.errs.length===0,'TC-DR19y '+nm+': zero app errors',b.errs.slice(0,3));await b.close();b=null;};
  try{
   if(PART('s'))for(const g of GEOS){await launch({},'card',g);const o=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="spots"]'),a=[...document.querySelectorAll('[data-ct="away"],[data-ct="spot"],[data-ct="ends"]')].map(e=>e.getAttribute('data-ct'));if(s)s.scrollTop=s.scrollHeight;return a;});await b.settle(300);
    const m=await b.page.evaluate(D.READ,['[data-ct="ends"]','ends']),z=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="tabbar"]'),q=t&&t.getBoundingClientRect();return {top:q&&!t.getAttribute('data-side')?q.top:innerHeight};});await b.shot('557-dr19-card-'+g);
    L.say(!!m&&m.state==='on'&&o[o.length-1]==='ends'&&o.includes('spot')&&m.name==='Level endings'&&m.side==='Both colors'&&m.n==='6 endings: 2 won, 1 drawn, 3 lost'&&m.line==='They began about level, and half of them were lost.','TC-DR19s '+g+' the card stands after the last spot: "'+(m&&[m.name,m.side,m.n,m.line].join('" "'))+'" (by hand '+C.n+': '+C.w+', '+C.d+' and '+C.l+')',{m:m&&{...m,words:undefined},o});
    const bw=m?m.bar.reduce((a,x)=>a+x[1],0):0,f=m?D.fit(m):null;L.say(!!m&&m.bar.map(x=>x[0]).join('')==='wdl'&&[C.w,C.d,C.l].every((v,i)=>Math.abs(m.bar[i][1]-bw*v/C.n)<=2),'TC-DR19s '+g+' the bar is divided as the results are, 2 to 1 to 3',{bar:m&&m.bar});
    L.say(!!m&&m.words.length>=4&&fits(f)&&m.box.b<=z.top+0.5&&m.box.r<=m.vw+0.5,'TC-DR19s '+g+' nothing in it is cut or under 12 points, its buttons are 44 or more, and at the end of the page all of it stands clear of the tab bar ('+(m?m.box.b.toFixed(0)+' of '+z.top.toFixed(0):'-')+')',f);await done('card '+g);}
   if(PART('t')){const rv=D.review(E,'endL');await launch({ct_evalcache:{[rv.key]:rv.entry}},'list');await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="spots"]');s.scrollTop=s.scrollHeight;});await b.settle(200);await b.tapCt('ends-open',500);const m=await b.page.evaluate(D.READ,['[data-ct="whole-games"]','whole']),a=await b.page.evaluate(D.LIST);await b.shot('557-dr19-list-kunal761');
    L.say(a.picks.map(x=>x[1]).join('|')==='All 6|Won 2|Drawn 1|Lost 3'&&a.rows.map(r=>r.k).join('|')===P.keys(['endL','endD','endW']).join('|'),'TC-DR19t a tap opens the endings behind the card, the newest first: '+a.picks.map(x=>x[1]).join(', '),{n:a.rows.length});
    L.say(!!m&&m.words.length>15&&fits(D.fit(m)),'TC-DR19t nothing in the list is cut or under 12 points and every button is 44 or more ('+(m?m.words.length:0)+' pieces of text)',m&&D.fit(m));
    await b.page.locator('[data-ct="whole-pick"][data-k="lost"]').click();await b.settle(450);const l=(await b.page.evaluate(D.LIST)).rows,g=P.find('endL').slice(-1)[0];
    L.say(l.map(r=>r.k).join('|')===P.keys(['endL']).join('|')&&/The ending began at move 14, at \+0\.2\. What cost most: 16\.Rhe1, then 18\.Kb1\./.test((l[0]||{}).t||''),'TC-DR19t under Lost 3 are the three that were lost, each with what cost most: "'+((l[0]||{}).t||'')+'"',{});
    await b.page.locator('[data-ct="whole-game"][data-k="'+P.key(g)+'"]').click();await b.page.waitForFunction(()=>!!document.querySelector('[data-ct="rev-compact"]'),null,{timeout:60000}).catch(()=>{});await b.settle(700);const r=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-compact"]');return {ply:c&&+c.getAttribute('data-ply'),of:c&&+c.getAttribute('data-plies')};});
    L.say(r.ply===31&&r.of===46,'TC-DR19t it opens on the move that cost most: half-move '+r.ply+' of '+r.of+', 16.Rhe1 as it was just played',r);await done('list');}
   if(['p','u','v','w','r'].some(PART)){const K=PA.kit(L,E,{pre:'g609',kind:'endings'}),{read,at,board,uci,enter}=K,tap=(ct,ms)=>K.b.tapCt(ct,ms),rest=(ms)=>K.b.settle(ms),shot=(n)=>K.b.shot('557-dr19-'+n),bad=(m)=>m.words.filter(w=>w.fs<12||w.out||w.cut),close=async(tag)=>{const c=await K.close();L.say(c.n===0,'TC-DR19x '+tag+': zero app errors',c.e);};
    try{
    if(PART('p'))for(const g of GEOS){const low=g==='se',up=g!=='w812h375',L3=[ending('p1',BARE,'lost'),ending('p2',ROOKS,'lost',{date:D0-864e5}),ending('p3',MATE,'won'),ending('p4',PAT,'drawn')];await K.launch('play',g);const q=await enter(L3),B0=await board(),ask=txt(E.tryAsk(L3[0],'endings',low));await shot('question-'+g);
     L.say(q.title==='Level endings'&&q.count==='Ending 1 of 3'&&q.line==='Level endings'&&q.msg===ask&&q.hid<=1&&q.words.length>=5&&!bad(q).length,'TC-DR19p '+g+' the question: "'+q.title+'", "'+q.count+'", "'+q.msg+'"; '+q.words.length+' pieces of text, none cut, none under 12 points',{title:q.title,count:q.count,line:q.line,msg:q.msg,hid:q.hid,bad:bad(q)});
     const bw=+B0.split(' ')[2],full=up?Math.min(q.vw,820)-8:q.vh*0.8;L.say(g==='w820h1180'?bw>=600:bw>=full,'TC-DR19p '+g+' the board is '+bw+' wide on a screen of '+q.vw+' by '+q.vh,{B0});
     await uci('d3d4');await at(/^Held/);const h=await read(),B1=await board();await at(/slipped here/,20000);await rest(200);const z=await read(),B2=await board();await shot('slipped-'+g);
     L.say(h.msg.startsWith('Held this time: a draw. Too few pieces are left to give mate')&&!h.colors.length,'TC-DR19q '+g+' his king takes the last pawn: "'+h.msg+'"',{msg:h.msg});
     L.say(z.msg==='Held this time: a draw. In your game it slipped here. You played rook to c5. It hangs the rook (Rxc5). Rook to f5 keeps it close. 1 of 3 done so far'&&z.colors.join()==='#2fa866,#d0393e'&&!bad(z).length,'TC-DR19q '+g+' then the board of his own game, with a red and a green arrow: "'+z.msg+'"',{msg:z.msg,colors:z.colors,bad:bad(z)});
     const k=K.kept(z,E.tryKey(BARE));L.say(!!k&&!!k.again,'TC-DR19q '+g+' held at the first try, it is kept to come back once',{k});
     await rest(300);await tap('drill-next',700);const m=await at(/begins with/,20000),f=await read(),B3=await board();await shot('other-side-begins-'+g);
     L.say(/^This ending was level, and you lost it\. Black begins with \S+\. Play it again\./.test(m)&&f.count==='Ending 2 of 3','TC-DR19p '+g+' where the other side had the move the app makes it: "'+m+'"',{m});
     L.say([B1,B2,B3].every(x=>x===B0),'TC-DR19q '+g+' the board does not move: '+[B0,B1,B2,B3].join(' | ')+' (asked, held, the slip, the next one)',{});await close('play '+g);}
    // one more kind of game, the newest of all: the ending of the others with Black, so White has the move where it begins; and he lost it
    const Q=PART('u')||PART('v')?await D.player(E,{begins:['rook','b','loss',{26:-20,32:150,36:290},1]}):null,e=Q&&E.endList(Q.rows,Q.W)[0];
    if(PART('u'))for(const g of GEOS.filter(x=>x==='kunal761'||x==='se')){const door=async()=>{await K.b.page.evaluate(()=>{const s=document.querySelector('[data-ct="spots"]');s.scrollTop=s.scrollHeight;});await rest(250);await tap('ends-play',0);},
      WAIT=/^This ending was level, and you lost it\. White begins with \S+\. Play it again\./,say=(m)=>m?'"'+m+'"':'nothing in twenty seconds';
     await K.launch('begins',g,{player:Q});await K.page();await door();await K.up();const a=await read(),m=await at(WAIT,20000),f=await read();await shot('app-begins-'+g);
     L.say(e.side==='b'&&/ w /.test(e.fen)&&a.title==='Level endings'&&a.count==='Ending 1 of 2'&&!!m&&f.line==='Level endings','TC-DR19u '+g+' the button on Trouble spots opens an ending the other side begins, and the app makes its move: '+say(m),{a:{title:a.title,count:a.count,line:a.line,msg:a.msg},line:f.line,e});
     await uci('a7a6');const n=await at(/^White answers |^\u2717/,20000);L.say(/^White answers \S+/.test(n),'TC-DR19u '+g+' then he moves and is answered: '+say(n),{n});
     // what he may do in the second before that move
     const again=async(name,does,ends)=>{await tap('pz-back',500);await door();await does();const z=await at(ends||WAIT,20000);L.say(!!z,'TC-DR19u '+g+' '+name+': '+say(z),{now:(await read()).msg});};
     await again('Hint tapped before it: it moves, and then the hint comes',()=>tap('drill-hint',0),/\u{1F4A1} \S/u);
     await again('the menu opened before it, and closed again',async()=>{await tap('pz-menu',1300);await K.b.page.keyboard.press('Escape');await rest(300);});
     const vp=K.b.page.viewportSize();await again('the phone turned before it',()=>K.b.page.setViewportSize({width:vp.height,height:vp.width}));await K.b.page.setViewportSize(vp);await close('begins '+g);}
    if(PART('v')){const t0=Date.now()-3*864e5,ks=[E.tryId(e),E.tryKey(BARE)];
      await K.launch('done','kunal761',{store:{ct_spots:{v:1,o:1,g:{},p:{endings:{made:t0,cards:ks,back:[]}}},ct_spotwork:{s:{endings:{at:t0,p:{[ks[0]]:{t:t0+9e5,ok:1}}}},said:{}}}});const q=await enter([{...e,date:D0,slips:[]}/* no slip to show, so the board stays the one it began in */,ending('v2',BARE,'lost',{date:D0-864e5})]);await tap('drill-prev',400);const x=await read(),b0=await K.men();await rest(3500);const y=await read(),b1=await K.men();
      L.say(q.count==='Ending 2 of 2'&&x.count==='Ending 1 of 2'&&/^You have done this one\./.test(x.msg)&&y.msg===x.msg&&!!b0&&b0===b1,'TC-DR19v one done on an earlier visit, looked back at: "'+y.msg+'", and three seconds later every man stands where he stood',{q:q.count,x:x.msg,y:y.msg,b0,b1});await close('done');}
    if(PART('w'))for(const g of GEOS.filter(x=>x==='kunal761'||x==='se')){await K.launch('mute',g,{opts:{engineFail:'all'}});const ask=txt(E.tryAsk({res:'lost'},'endings',g==='se')),SAY='The chess engine did not answer. Try again. If it still does not, close the app and open it once more.',q=await enter([ending('m1',ROOKS,'lost',{slips:[]})]);await at(/did not answer/,30000);const x=await read(),n=(await K.b.engineFail()).failed;await shot('mute-'+g);
     L.say(n>0&&q.msg===ask&&x.msg.replace(/ Try again$/,'')===SAY&&(g==='se'?x.reset.name==='Try again'&&x.reset.h>=43.5:!!x.again&&x.again.h>=43.5&&x.again.whole)&&x.hint.off&&!bad(x).length,'TC-DR19w '+g+' the other side begins and no engine answers ('+n+' failed to start): "'+x.msg+'", with Try again '+(g==='se'?'on the curled arrow':'under it'),{msg:x.msg,again:x.again,reset:x.reset,hid:x.hid,bad:bad(x)});
     await tap(g==='se'?'drill-reset':'away-again',300);const y=await read(),m=await at(/did not answer/,30000);L.say(y.msg===ask&&!!m,'TC-DR19w '+g+' which asks the question again and tries again',{y:y.msg});await close('mute '+g);}
    if(PART('r')){const T=Object.assign(PA.table(E,SLIP,['Rb6','Kf7','Rb5','Kf6','Rb6','Kf7','Rb5','Kf6'],0),PA.table(E,PAT,['Qf8'],900)),bl=E.makeMove(E.fromFEN(SLIP),E.findMoveBySAN(E.fromFEN(SLIP),'Rc5'));T[E.tryKey(E.toFEN(bl))]={cp:775,m:'c3c5'};T[E.tryKey(SLIP)].m='b5f5';Object.assign(T,PA.table(E,ROOKS,['Rb4','Re1','Kf6'],-350));
     await K.launch('lost','kunal761',{table:T});await enter([ending('r1',SLIP,'lost',{slips:[]}),ending('r2',PAT,'drawn',{slips:[]}),ending('r3',MATE,'drawn',{slips:[]}),ending('r4',ROOKS,'drawn',{slips:[]})]);await uci('b5c5');await at(/^\u2717/);const x=await read();await shot('lost-kunal761');
     L.say(x.msg==='\u2717 Rc5 loses it. It hangs the rook (Rxc5). Try again'&&x.count==='Ending 1 of 4'&&!K.kept(x,E.tryKey(SLIP)),'TC-DR19r one lost on purpose: "'+x.msg+'"',{msg:x.msg});await tap('away-again',500);const y=await read();L.say(y.msg==='Here you played Rc5. Find a better move.'&&!y.again,'TC-DR19r and tried again from one move before it: "'+y.msg+'"',{});
     const said=await K.line(['b5b6','b6b5','b5b6','b6b5']),h=await read(),k=K.kept(h,E.tryKey(SLIP));L.say(said.length===4&&said.slice(0,3).every(m=>/^Black answers K\S+ It is still level\./.test(m.replace(/(K\S+)\./,'$1')))&&h.msg.startsWith('Held this time: a draw. '+E.TRY_DRAW.repetition)&&!!k&&!!k.again,'TC-DR19r the same position a third time holds it: "'+h.msg+'"',{said,msg:h.msg,k});
     await rest(2600);await tap('drill-next',700);await uci('f2f7');await at(/^Held/);const s=await read();L.say(s.msg.startsWith('Held this time: a draw. '+E.TRY_DRAW.stalemate)&&s.count==='Ending 2 of 4','TC-DR19r stalemate holds it: "'+s.msg+'"',{msg:s.msg});
     await rest(2600);await tap('drill-next',700);await uci('d1d8');await at(/^Won/);const w=await read();L.say(/^Won this time\./.test(w.msg||'')&&w.count==='Ending 3 of 4','TC-DR19r and a mate wins one: "'+w.msg+'"',{msg:w.msg});
     await rest(2600);await tap('drill-next',700);const n0=await at(/begins with Rb4/,20000);await uci('e3e1');const no=await at(/closer look/,20000);L.say(/Play it again\./.test(n0)&&no==='A closer look finds that this ending was not level after all. Go on to the next one. Try again','TC-DR19r one the engine has 3.5 behind before he has moved: he may play, and is not told that his move lost it: "'+no+'"',{n0,no});await close('lost');}
    if(PART('r')){const T=Object.assign(PA.table(E,BARE,['Kxd4'],0),{'*':{quick:700,deep:9000}});await K.launch('hint','kunal761',{table:T});await enter([ending('h1',BARE,'lost')]);await tap('drill-hint',0);const r=await K.hear(/\u{1F4A1}/u);L.say(/\u{1F4A1} \S/u.test(r.last)&&!r.said.some(m=>/did not answer/.test(m))&&r.ms<4000,'TC-DR19r Hint in the first second, while the engine looks deep at the slip of his game: "'+r.last+'" after '+(r.ms/1000).toFixed(1)+' s',{r});await close('hint');}
    }catch(e){L.say(false,'TC-DR19q the practice: stopped before its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220),{});await K.stop();}}
  }catch(e){L.say(false,'TC-DR19 the page: stopped before its end: '+String(e&&e.message||e).split('\n')[0].slice(0,220),{});if(b)await b.close().catch(()=>{});b=null;}
 }
},'609-level-endings-are-counted-from-your-own-games');
