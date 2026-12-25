// gates/drive/let-games.js - A MADE-UP PLAYER WHO LETS THINGS THROUGH ON PURPOSE (batch 18 DR21, B39; gate 625, and whoever counts what he let through).
//
// Nobody's games: opening moves made up here, played by sam_rivers against Opponent_1, Opponent_2 and so on, each with numbers and lines of the engine's made up so that one thing happens in it. Nothing in them is
// left out on purpose: every kind of move that counts is there, and beside it the ones that look like it and do not count.
//   KIND        the table: the moves, his color, his result, the engine's numbers from White's side at the half-moves where they change, the best answers with what comes after them, how many such games
//   COUNT       what the card must say of them, counted by hand from the table
//   SLIPS       by hand, for each kind: [half-move, which sort] of each move of his that counts
//   review(E,name,o)   {key, entry}: that game's stored review (ct_evalcache); o.old: from before a review's lines were kept
//   asker(E,name,o)    the same numbers as an engine would give them, for letRead: ask(fen,i,deep), with a list of what it was asked in ask.log; o.light: other numbers for the light search
//   player(E)   {me, games: as the store holds them, rows, X: what the app keeps of each (letRead over those reviews), key(g), of(name): the games of one kind, store(o): a store with every review in it and nothing read yet,
//               read(o): the same with everything read}
'use strict';
const ME='sam_rivers';
const KIND={
 // what counts
 piece: ['e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Ng5 Qxg5 d4 Qxg2 Rf1 Bh3','w','loss',{9:-350},{9:'d8g5 d2d4 g5g2'},2],                                  // 5.Ng5: nothing guards the knight
 pieceB:['e4 e5 Nf3 d6 h3 Bg4 hxg4 Nf6 g5 Nxe4 d3 Nc5','b','loss',{6:330},{6:'h3g4 g8f6 g4g5'},1],                                          // 3...Bg4: nor the bishop
 missed:['e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Ng5 Nf6 Nf3 Be7 O-O O-O','w','win',{9:-350,10:40},{9:'d8g5 d2d4 g5g2'},2],                            // the same, and the other side did not see it
 mate:  ['f3 e5 g4 Qh4#','w','loss',{3:-99900,4:-99950},{3:'d8h4'},1],                                                                       // 2.g4: mate at once
 three: ['f4 e5 fxe5 d6 exd6 Bxd6 Nc3 Qh4+ g3 Qxg3+ hxg3 Bxg3#','w','loss',{7:-99700,9:-99800,11:-99900,12:-99950},{7:'d8h4 g2g3 h4g3',9:'h4g3 h2g3 d6g3',11:'d6g3'},1],   // 4.Nc3: mate in three, and it is one
 fork:  ['e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 g6 Nxf7 Qe7 Nxh8 Bg7','b','loss',{8:320},{8:'g5f7 d8e7 f7h8'},1],                                       // 4...g6: queen and rook
 forkD: ['e4 e5 Nf3 Nf6 Nxe5 Nxe4 Qe2 Nf6 Nc6+ Be7 Nxd8 Kxd8','b','draw',{8:900},{8:'e5c6 f8e7 c6d8'},1],                                   // 4...Nf6: the knight goes with check and hits the queen
 pin:   ['e4 e5 d4 exd4 Qxd4 Nc6 Qc3 Bb4 Qxb4 Nxb4','w','loss',{7:-600},{7:'f8b4 c3b4 c6b4'},1],                                            // 4.Qc3: the queen can only take the bishop that pins it
 two:   ['e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Ng5 Qxg5 d4 Qxg2 Nc3 Qxh1+','w','loss',{9:-350,13:-900},{9:'d8g5 d2d4 g5g2',13:'g2h1 e1e2 h1d1'},1],   // two in one game: it counts once
 // what does not
 trade: ['e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4','w','win',{7:-130},{7:'d7c6 e1g1 c8g4'},1],                                               // 4.Bxc6 took a knight first
 guard: ['e4 d5 Nc3 d4 Nd5 c6 Nf3 cxd5 exd5 Nf6','w','loss',{7:-170},{7:'c6d5 e4d5 g8f6'},1],                                               // 4.Nf3: the pawn on e4 guards the knight that is taken
 four:  ['e4 e5 Nf3 Nc6 Bc4 Bc5 Ke2 Nf6 d3 d6','w','loss',{7:-99600,8:20},{7:'g8f6 d2d3 d7d6'},1],                                          // 4.Ke2: mate, in four
 nine:  ['e4 e5 Nf3 Nc6 Bb5 a6 Ba4 d6 Ng5 Qxg5 d3 Qxg2','w','loss',{8:0,9:-110},{9:'d8g5 d2d3 g5g2'},1],                                    // the knight again, and by the numbers it cost 9.99 of 100
 theirs:['e4 e5 Nf3 d6 h3 Bg4 hxg4 Nf6 g5 Nxe4 d3 Nc5','w','win',{6:330},{6:'h3g4 g8f6 g4g5'},1],                                           // it was the other side that let it through
 quiet: ['d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6','w','win',{},{},3]};
const SLIPS={piece:[[8,'free']],pieceB:[[5,'free']],missed:[[8,'free']],mate:[[2,'mate']],three:[[6,'mate']],fork:[[7,'fork']],forkD:[[7,'fork']],pin:[[6,'pin']],two:[[8,'free'],[12,'free']],trade:[],guard:[],four:[],nine:[],theirs:[],quiet:[]};
/* by hand: 2 + 1 + 1 + 1 + 1 + 1 + 1 lost, 2 won, 1 drawn. A piece in 2 + 1 + 2 + 1 of those games, a mate in 2, one of the shapes in 3 */
const COUNT={games:19,n:11,w:2,d:1,l:8,free:6,mate:2,shape:3};
/* the longest sentences a look at such a move can say (letBad in chess.jsx), 88 to 96 letters: which of them, a position he is to move in, his move, the best answer and what comes after it. They are in none of the games */
const LONG=[['skewer','3q2k1/1b3ppp/8/8/4n3/8/5P1P/4R1KB b - -','d8d5','h1e4 d5e6 e4b7'],['pin','6k1/5ppp/5n2/8/1b6/2N2P2/3N2PP/4K3 w - -','c3e4','f6e4 f3e4 b4d2'],
 ['fork','6k1/5ppp/5n2/8/8/2BP2B1/3N1PPP/6K1 w - -','d2e4','f6e4 h2h3 e4g3'],['discovered','6k1/5pbp/5np1/8/8/2NP4/1B3PPP/6K1 w - -','c3e4','f6e4 d3e4 g7b2']];
const T0=Date.UTC(2026,9,20),HOUR=3600000;   // after the games of gates/drive/whole-games.js, whose player is this one: a page can hold both
const sans=(name)=>KIND[name][0].split(' ');
const uci=(E,m)=>E._mvUci(m),played={};
const play=(E,name)=>{if(!played[name]){const R=E.loadSANs(sans(name));if(!R.ok||R.plies.length!==sans(name).length)throw new Error('let-games: '+name+' does not read');played[name]=R;}return played[name];};
const cps=(name)=>{const at=KIND[name][3],n=sans(name).length,a=[];let v=20;for(let i=0;i<=n;i++){if(at[i]!==undefined)v=at[i];a.push(v);}return a;};
// what the engine says of a position: the made-up best answer and what follows it, else the first legal move
const best=(E,name,i)=>{const l=KIND[name][4][i];if(l)return l.split(' ');const m=E.getLegal(play(E,name).positions[i])[0];return m?[uci(E,m)]:[];};
function review(E,name,o){const R=play(E,name),N=R.plies.length,cp=cps(name),L=R.positions.map((g,i)=>best(E,name,i));
  return {key:E.evalCacheKeyOf(R.plies,''),entry:{evW:cp,ev2W:cp.slice(),bU:L.slice(0,N).map(l=>l[0]||null),aU:Array(N).fill(null),...(o&&o.old?null:{pvU:L.map(l=>l.length?l:null),thU:{}}),det:1,at:T0}};}
function asker(E,name,o){o=o||{};const R=play(E,name),cp=cps(name),log=[],num=(v)=>Math.abs(v)>=9e4&&Math.abs(v)<99950?{cp:v>0?99900:-99900,mate:Math.sign(v)*Math.round((1e5-Math.abs(v))/100)}:{cp:v,mate:null};
  const ask=async(f,i,deep)=>{log.push([i,!!deep,f]);if(o.stop!==undefined&&log.length>o.stop)return null;if(i===null||i===undefined){const l=Object.values(KIND[name][4]).map(x=>x.split(' ')).find(l=>{const j=+Object.keys(KIND[name][4]).find(k=>KIND[name][4][k]===l.join(' '));return E.toFEN(E.makeMove(R.positions[j],E.uciToMove(R.positions[j],l[0])))===f;});return l?{cp:0,best:l[1]||null,line:l.slice(1)}:{cp:0,best:null,line:[]};}
    const v=!deep&&o.light&&o.light[i]!==undefined?o.light[i]:cp[i],l=!deep&&o.lines&&o.lines[i]?o.lines[i].split(' '):best(E,name,i);return o.review?{cp:cp[i],best:l[0]||null,line:o.old?null:l}:{...num(v),best:l[0]||null,line:l};};
  ask.log=log;return ask;}
async function player(E){const games=[],rows=[],X={},of={},cache={};let n=0;const left=Object.keys(KIND).map(k=>[k,KIND[k][5]]);
  while(left.some(x=>x[1]>0))for(const x of left){if(x[1]<=0)continue;x[1]--;n++;const [name]=x,[mv,side,res]=KIND[name],op='Opponent_'+n,w=side==='w'?ME:op,b=side==='w'?op:ME,Rs=res==='draw'?'1/2-1/2':(res==='win')===(side==='w')?'1-0':'0-1',mate=/#$/.test(mv);
    const g={src:'cc',acct:ME,pgn:'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+Rs+'"]\n[Termination "'+(res==='draw'?'Game drawn by agreement':(Rs==='1-0'?w:b)+' won by '+(mate?'checkmate':'resignation'))+'"]\n\n'+mv.split(' ').map((m,i)=>(i%2?'':(i/2+1)+'. ')+m).join(' ')+' '+Rs,white:w,black:b,wr:Rs==='1/2-1/2'?'agreed':Rs==='1-0'?'win':mate?'checkmated':'resigned',tc:'rapid',date:T0+n*HOUR,kind:name},key='cc:'+g.date+':'+w+':'+b;
    games.push(g);(of[name]||(of[name]=[])).push(g);rows.push({k:key,side,res,at:g.date,sans:mv.split(' ').slice(0,40),op:null});X[key]=await E.letRead(play(E,name),side,asker(E,name,{review:true}));}
  for(const k of Object.keys(KIND)){const r=review(E,k);cache[r.key]=r.entry;}
  const key=(g)=>'cc:'+g.date+':'+g.white+':'+g.black,stats=Object.fromEntries(games.map(g=>[key(g),{src:'review',gv:E.GRADE_VER,bril:0,best:0,great:0,inacc:0,mist:0,blun:1}]));   // graded by a real review and by today's rules: one from before them is estimated again behind the list, and an estimate is no review, so the page would ask its engine about that game
  const store=(o)=>{const s=Object.assign({ct_demodone:'1',ct_acctask_swept:'1',ct_accts:['cc:'+ME],ct_ccuser:ME,ct_acctgames:{['cc:'+ME]:games.map(({kind,...g})=>g)},ct_gamestats:stats,ct_evalcache:cache,ct_pool:'3',ct_bril_reset_v1:'1',ct_spots:{v:1,o:1}},o||{});for(const k of Object.keys(s))if(s[k]===null)delete s[k];return s;};
  const read=(o,l)=>store({ct_spots:{v:1,o:1,g:Object.fromEntries(rows.map(r=>[r.k,{a:0,b:0,m:[]}])),w:Object.fromEntries(rows.map(r=>[r.k,{n:r.sans.length,h:0,o:0,e:0}])),l:l||X},...(o||{})});
  // long: his newest games let the four of LONG through, and he missed all four in the round before, so they are in the next one
  const long=()=>{const l={...X},back=LONG.map(([k,fen,mv,line],i)=>{const r=rows[rows.length-1-i];l[r.k]=[[10,k,30,mv,line.split(' '),0,fen]];return r.k+'#10';});return read({ct_look:{n:1,ord:[],back,seen:{}}},l);};
  return {me:ME,games,rows,X,key,of:(name)=>of[name]||[],stats,cache,store,read,long};}
module.exports={ME,KIND,SLIPS,COUNT,LONG,sans,play,cps,review,asker,player};
