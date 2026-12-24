// gates/drive/whole-games.js - A MADE-UP PLAYER WHOSE GAMES WERE WON, THROWN AWAY AND DRAWN ON PURPOSE (batch 18, B22; DR15 and DR19: gates 606 and 609; the practice of both, gate 607, can stand on it too).
//
// Nobody's games: two move lists and one short one, made up here, played over and over by sam_rivers against Opponent_1, Opponent_2 and so on, each time with numbers of the engine's made up so that one thing
// happens in it. What the app keeps of each game is not made up: wholeRead of the chess.jsx under test reads it from those numbers, so the page is shown what the app itself would have kept.
//   player(E)   {games: as the store holds them (ct_acctgames), rows, W: what is kept of each (ct_spots, w), key, find(name): the games of one kind, store(o): a store with all of it read, evals(name)}
//   COUNT       what the cards must say of them, counted by hand from the table below
//   review(E,name) {key, entry}: a stored review with that kind's numbers (ct_evalcache), so that a game opens at once
'use strict';
const ME='sam_rivers';
const LINES={
 colle:'d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O dxc5 Bxc5 e4 Qc7 Qe2 Bd6 Re1 Ng4 h3 Nge5 Nxe5 Bxe5 exd5 exd5 Nf3 f6',   // 30 half-moves, no ending in it
 rook:'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nxd4 Qxd4 d6 Nc3 Nf6 Bg5 Be7 Bxf6 Bxf6 Qd3 Bxc3+ Qxc3 Qf6 Qxf6 gxf6 Bb5+ Bd7 Bxd7+ Kxd7 O-O-O Rhg8 g3 Rae8 Rhe1 Rg5 f4 Ra5 Kb1 Kc6 Rd4 Rc5 g4 b5 h4 Kb6 a3 a5 Rd3 Re7',   // two rooks each from half-move 26 on
 short:'d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5'};   // 1.d4 e5 2.dxe5, eight times and seven of them lost: a trouble spot
/* name: [the moves, his colour, his result, the engine's numbers from White's side at the half-moves where they change, how many such games, how it ended] */
const KIND={
 won:   ['colle','w','win', {12:400},5],                                   // three ahead, and won
 wonB:  ['colle','b','win', {13:-400},3],
 slip:  ['colle','w','loss',{12:400,18:380,19:-300},3],                    // 10.Qe2 throws it away, and the other side wins
 slipB: ['colle','b','loss',{13:-400,19:-350,20:200},1],                   // 10...Bd6
 clock: ['colle','w','loss',{12:400,29:520},2,'Opponent won on time'],
 half:  ['colle','w','draw',{12:400,18:380,19:-300},1],
 agreed:['colle','w','draw',{12:400,30:450},1,'Game drawn by agreement'],
 they:  ['colle','w','loss',{12:-400},7],                                  // the other side three ahead, and won
 gave:  ['colle','w','win', {12:-420,17:-420,18:200,22:600},2],            // the other side throws it away with 9...Qc7, and he wins
 quiet: ['colle','b','win', {},4],
 endL:  ['rook','w','loss', {26:20,31:-150,35:-290},3],                    // a level ending, lost
 endD:  ['rook','b','draw', {26:40},1],
 endW:  ['rook','w','win',  {26:0,40:250},2],
 endX:  ['rook','w','loss', {26:-250},1],                                  // an ending that did not begin level
 spot:  ['short','b','loss',{},7],
 spotW: ['short','b','win', {},1]};
/* by hand: his 5 + 3 + 2 won, 1 + 1 drawn, 3 + 1 + 2 lost, two of them on the clock. Theirs: 7 won, 3 more after his slip; not won 2 they gave away and the drawn one where they stood better after his slip.
   Endings: 3 lost, 1 drawn, 2 won, and one that was not level */
const COUNT={games:44,wins:{n:18,w:10,d:2,l:6,clock:2,them:{n:13,w:10}},ends:{n:6,w:2,d:1,l:3,all:7}};
const T0=Date.UTC(2026,9,1),HOUR=3600000;
const evals=(name)=>{const [k,,,at]=KIND[name],a=[];let v=0;for(let i=0;i<=LINES[k].split(' ').length;i++){if(at[i]!==undefined)v=at[i];a.push(v);}return a;};
async function player(E){const games=[],rows=[],W={},of={};let n=0;
  // the kinds take turns, so that the newest games are not all of one kind
  const left=Object.keys(KIND).map(k=>[k,KIND[k][4]]);while(left.some(x=>x[1]>0))for(const x of left){if(x[1]<=0)continue;x[1]--;n++;const [k,side,res,,,end]=KIND[x[0]],op='Opponent_'+n,w=side==='w'?ME:op,b=side==='w'?op:ME,R=res==='draw'?'1/2-1/2':(res==='win')===(side==='w')?'1-0':'0-1',sans=LINES[k].split(' ');
    const g={src:'cc',acct:ME,pgn:'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+R+'"]\n[Termination "'+(end||(res==='draw'?'Game drawn by repetition':(R==='1-0'?w:b)+' won by resignation')).replace('Opponent',op)+'"]\n\n'+sans.map((m,i)=>(i%2?'':(i/2+1)+'. ')+m).join(' ')+' '+R,white:w,black:b,wr:R==='1/2-1/2'?'agreed':R==='1-0'?'win':'resigned',tc:'rapid',date:T0+n*HOUR,kind:x[0]};
    const key='cc:'+g.date+':'+w+':'+b,cp=evals(x[0]),R0=E.loadSANs(sans);games.push(g);(of[x[0]]||(of[x[0]]=[])).push(g);rows.push({k:key,side,res,at:g.date,sans:sans.slice(0,40),op:null});
    W[key]=await E.wholeRead(R0,side,res,E.awayTimed(g.pgn),async(f,i)=>{const L=E.getLegal(R0.positions[i])[0];return {cp:cp[i],best:L?E._mvUci(L):null};});}
  const key=(g)=>'cc:'+g.date+':'+g.white+':'+g.black,G=Object.fromEntries(games.map(g=>[key(g),g.kind.startsWith('spot')?{a:-150,b:-200,m:[]}:{a:0,b:0,m:[]}]));
  return {me:ME,games,rows,W,key,find:(name)=>of[name]||[],store:(o)=>{const s=Object.assign({ct_demodone:'1',ct_acctask_swept:'1',ct_accts:['cc:'+ME],ct_ccuser:ME,ct_acctgames:{['cc:'+ME]:games.map(({kind,...g})=>g)},ct_pool:'3',ct_bril_reset_v1:'1',ct_spots:{v:1,o:1,g:G,w:W}},o||{});for(const k of Object.keys(s))if(s[k]===null)delete s[k];return s;}};}
function review(E,name){const R=E.loadSANs(LINES[KIND[name][0]].split(' ')),cp=evals(name),N=R.plies.length,best=R.positions.slice(0,N).map(g=>E._mvUci(E.getLegal(g)[0]));
  return {key:E.evalCacheKeyOf(R.plies,''),entry:{evW:cp,ev2W:cp.map((v,i)=>i<N?v+(R.positions[i].turn==='w'?-60:60):v),bU:best,aU:best.map((u,i)=>E._mvUci(E.getLegal(R.positions[i])[1])),det:1,at:Date.now()}};}
module.exports={ME,LINES,KIND,COUNT,evals,player,review};
