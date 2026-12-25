// gates/drive/fast-games.js - A MADE-UP PLAYER WHO LOST GAMES BY MOVING TOO FAST (batch 18, B30; DR20: gate 616).
//
// Nobody's games: short textbook traps that every primer prints (Legal's mate, the Englund, the scholar's mate, the fool's mate, the Caro-Kann's smothered mate, the Blackburne trap, the Petroff trap), given to
// sam_rivers against Opponent_1, Opponent_2 and so on, with clock times made up here. The engine's numbers are made up too, one short line each, so that a second reader can work out by hand what the app must
// say of them; the best move at the move that matters is the real one. What the app keeps of a game is not made up: fastRead of the chess.jsx under test reads it from those numbers.
//   GAMES       the table, the newest first: his side, the half-move that cost most (at) and the best move there, the seconds each half-move took, the numbers from White's side at the half-moves where they
//               change. site 'li': written as Lichess does. extra: a game that must count for nothing on the card
//   WANT        what the card must say of the seven lost ones, worked out by hand
//   pgn(n,o)    a game's text as its site writes it; o changes it: tc, clocks:false, gap (a half-move without its clock), nums (the clock after each half-move, as given)
//   player(E)   {rows, X: what is kept of each lost game (ct_spots, t), key(n), games: as the store holds them, store(o): a store with all of it read}
//   review(E,n) {key, entry}: a stored review with those numbers (ct_evalcache), so that a game opens at once
'use strict';
const ME='sam_rivers',START=300;
const GAMES={
 legal:   {side:'b',at:9, best:'d6e5',sans:'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 h6 Nxe5 Bxd1 Bxf7+ Ke7 Nd5#',took:[1,2.4,2,5,3,37,4,3,7,3.2,2,4,3],cp:{0:30,8:170,10:99800,11:99900}},   // mate in two, then in one; 4...h6 is a good move that took 3 seconds too
 englund: {side:'w',at:10,best:'b1c3',sans:'d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Bc3 Bb4 Qd2 Bxc3 Qxc3 Qc1#',took:[2,1,3,2,20,4,15,3,30,2,5.1,6,8,2,3,4],cp:{0:30,9:150,11:-700,15:-99900}},
 scholar: {side:'b',at:5, best:'g7g6',sans:'e4 e5 Bc4 Nc6 Qh5 Nf6 Qxf7#',took:[1,2,2,3,4,1.8,3],cp:{0:30,6:99900}},
 fool:    {side:'w',at:2, best:'e2e4',sans:'f3 e5 g4 Qh4#',took:[1.8,3,2.6,5],cp:{0:20,1:-60,3:-99900}},
 caro:    {side:'b',at:9, best:'e7e6',sans:'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Nd7 Qe2 Ngf6 Nd6#',took:[1,2,2,6,3,10.5,4,10.1,12,6.3,3],cp:{0:30,10:99900}},
 shilling:{side:'w',at:8, best:'c4f7',site:'li',sans:'e4 e5 Nf3 Nc6 Bc4 Nd4 Nxe5 Qg5 Nxf7 Qxg2 Rf1 Qxe4+ Be2 Nf3#',took:[0,0,5,4,10,6,40,5,7,4,20,3,9,2],cp:{0:30,7:80,9:-300,13:-99900}},   // 7.Be2 lets him mate, from a lost position: 24.9 of 100, and 5.Nxf7 cost 32.4
 petroff: {side:'b',at:7, best:'d8e7',sans:'e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+ Qe7 Nxe7 Bxe7',took:[1,2,3,20,4,30,5,14.2,6,3,1,2],cp:{0:30,5:60,8:900}},   // 14 seconds over it: it cost the game, and was not made too fast
 // what must count for nothing on the card
 won:     {side:'w',extra:'win',at:12,best:'c4f7',sans:'e4 e5 Nf3 Nc6 Bc4 Nd4 O-O Nxf3+ Qxf3 Nf6 d4 d6 h3 exd4 Bg5 Be7 Bxf6 Bxf6 Qxf6 gxf6',took:[1,2,2,3,3,4,5,4,6,8,9,3,2,2,4,5,6,3,4,2],cp:{0:30,11:330,13:40,14:420}},   // he won, and 7.h3 took 2 seconds
 days:    {side:'b',extra:'days',at:9,best:'d6e5',like:'legal',o:{tc:'1/259200'}},
 bare:    {side:'b',extra:'bare',at:9,best:'d6e5',like:'legal',o:{clocks:false}},
 gap:     {side:'b',extra:'gap',at:9,best:'d6e5',like:'legal',o:{gap:4}}};
for(const n of Object.keys(GAMES)){const g=GAMES[n];if(g.like)Object.assign(g,{sans:GAMES[g.like].sans,took:GAMES[g.like].took,cp:GAMES[g.like].cp});g.moves=g.sans.split(' ');if(g.moves.length!==g.took.length)throw new Error('fast-games: '+n+' has '+g.moves.length+' half-moves and '+g.took.length+' times');}
const LOST=Object.keys(GAMES).filter(n=>!GAMES[n].extra);
/* by hand. The seconds of the seven moves, in order of size: 1.8, 2.6, 3.2, 5.1, 6.3, 7, 14.2. The clock before each: 300 less what he had used until then - legal 47.4, englund 70, scholar 5, fool 1.8, caro 28.6,
   shilling 55, petroff 52 - so 252.6, 230, 295, 298.2, 271.4, 245 and 248 */
const WANT={of:7,took:5.1,left:252.6,fast:6,count:'7 lost games of five minutes',say:'The move that cost the game took about 5 seconds, with 4 minutes left.',
 before:{legal:252.6,englund:230,scholar:295,fool:298.2,caro:271.4,shilling:245,petroff:248},right:{legal:'dxe5',englund:'Nc3',scholar:'g6',fool:'e4',caro:'e6',shilling:'Bxf7'},
 line:{legal:'You took 3 seconds, with 4:13 left.',won:'You took 2 seconds, with 4:34 left.'}};
const NO=(n)=>Object.keys(GAMES).indexOf(n)+1,T0=Date.UTC(2026,9,1),HOUR=3600000,date=(n)=>T0+(40-NO(n))*HOUR,opp=(n)=>'Opponent_'+NO(n),white=(n)=>GAMES[n].side==='w'?ME:opp(n),black=(n)=>GAMES[n].side==='w'?opp(n):ME;
const result=(n)=>(GAMES[n].extra==='win')===(GAMES[n].side==='w')?'1-0':'0-1';
const h2=(s)=>String(s).padStart(2,'0');
// a clock as Chess.com writes it (0:04:59.9, and 0:04:53 where there are no tenths) and as Lichess does (0:04:59)
const clock=(s,li)=>{const t=Math.round(s*10),w=Math.floor(t/10),d=t%10;return Math.floor(w/3600)+':'+h2(Math.floor(w/60)%60)+':'+h2(w%60)+(d&&!li?'.'+d:'');};
function pgn(n,o){const g=GAMES[n],li=g.site==='li';o={...(g.o||{}),...(o||{})};const left=[START,START],at=o.nums||g.took.map((t,i)=>left[i%2]=Math.round((left[i%2]-t)*10)/10),tc=o.tc!==undefined?o.tc:li?START+'+0':String(START);
  const tag=(k,v)=>'['+k+' "'+v+'"]\n',say=(i)=>o.clocks===false||o.gap===i?'':li?' { [%clk '+clock(at[i],1)+'] }':' {[%clk '+clock(at[i])+']}';
  return tag('Event',li?'Rated blitz game':'Live Chess')+tag('Site',li?'https://lichess.org/abcdefgh':'Chess.com')+tag('White',white(n))+tag('Black',black(n))+tag('Result',result(n))+(tc?tag('TimeControl',tc):'')+'\n'
    +g.moves.map((m,i)=>(i%2&&o.clocks!==false?(i-1)/2+1+'... ':i%2?'':i/2+1+'. ')+m+say(i)).join(' ')+' '+result(n);}
const evals=(n)=>{const g=GAMES[n],a=[];let v=0;for(let i=0;i<=g.moves.length;i++){if(g.cp[i]!==undefined)v=g.cp[i];a.push(v);}return a;};
const key=(n)=>(GAMES[n].site||'cc')+':'+date(n)+':'+white(n)+':'+black(n);
// the engine's answers for a game: the played move is the best one everywhere but at the move that matters
const answers=(E,n)=>{const g=GAMES[n],R=E.loadSANs(g.moves),cp=evals(n);return {R,ask:async(f,i)=>({cp:cp[i],best:i===g.at?g.best:i<R.plies.length?E._mvUci(R.plies[i].move):null})};};
async function player(E){const names=Object.keys(GAMES),rows=[],X={},games=[];
  for(const n of names){const g=GAMES[n],{R,ask}=answers(E,n),win=result(n)==='1-0';if(!R.ok||R.plies.length!==g.moves.length)throw new Error('fast-games: '+n+' does not play out');
    games.push({src:g.site||'cc',acct:ME,pgn:pgn(n),white:white(n),black:black(n),wr:win?'win':'resigned',tc:g.extra==='days'?'daily':'blitz',date:date(n)});rows.push({k:key(n),side:g.side,res:g.extra==='win'?'win':'loss',at:date(n),sans:g.moves.slice(0,40),op:null});
    if(g.extra!=='win'){const T=E.clkTimes(pgn(n),R.plies.length);X[key(n)]=T?await E.fastRead(R,g.side,T,ask):0;}}
  const W=Object.fromEntries(rows.map(r=>[r.k,{n:1,h:0,o:0,e:0}])),of=(s)=>games.filter(g=>g.src===s);   // read to their end, nothing there: the cards of DR15 and DR19 have gates of their own
  return {me:ME,games,rows,X,W,key,store:(o)=>{const s=Object.assign({ct_demodone:'1',ct_acctask_swept:'1',ct_accts:['cc:'+ME,'li:'+ME],ct_ccuser:ME,ct_acctgames:{['cc:'+ME]:of('cc'),['li:'+ME]:of('li')},ct_pool:'3',ct_bril_reset_v1:'1',ct_spots:{v:1,o:1,g:{},w:W,t:X,l:Object.fromEntries(rows.map(r=>[r.k,0]))/* DR21: read for what was let through too, and nothing was (gate 625 has games of its own) */},ct_evalcache:Object.fromEntries(names.filter(n=>!GAMES[n].like).map(n=>{const r=review(E,n);return [r.key,r.entry];}))},o||{});for(const k of Object.keys(s))if(s[k]===null)delete s[k];return s;}};}
function review(E,n){const g=GAMES[n],R=E.loadSANs(g.moves),cp=evals(n),N=R.plies.length,best=R.plies.map((p,i)=>i===g.at?g.best:E._mvUci(p.move)),other=R.positions.slice(0,N).map((x,i)=>{const m=E.getLegal(x).map(E._mvUci).find(u=>u!==best[i]);return m||null;});
  return {key:E.evalCacheKeyOf(R.plies,''),entry:{evW:cp,ev2W:cp.map((v,i)=>i<N?v+(R.positions[i].turn==='w'?-60:60):v),bU:best,aU:other,det:1,at:Date.now()}};}
module.exports={ME,START,GAMES,LOST,WANT,pgn,clock,evals,answers,key,date,white,black,result,player,review};
