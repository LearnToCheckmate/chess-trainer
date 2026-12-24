// gates/let-through.js - "What you let through" (batch 18 DR21, jobs/what-you-let-through-opens-look-twice-2026-12-24) over a file of games: the count on the card, by sort, and every move behind it with the
// answer, printed for the second reader. Called by gates/trouble-spots.js:
//
//   node gates/trouble-spots.js <games.pgn> --let [--me <name>[,<name>]] [--reviews <file>]
//
// It runs the app's own functions (letRead, letTally, letList, and lookRead for the sentence Look twice says), read out of chess.jsx. With --reviews the numbers and the best answers are the stored reviews' (the shape of
// gates/fixtures/kunal/kunal-40-evals.json: evW, bU, and pvU where a review has its lines); a review without lines has the position after the best answer looked at by the app's engine, a light search, and only where the
// move cost 10 of 100 or more: about four of them a game. Without --reviews every game is read as the app reads one that has no review: a light search after each move of his, and both positions again, deeper, where the
// answer wins something: one to two seconds a game. Report only: it asserts nothing, writes nothing, and what it prints of somebody's games stays out of the repository.
'use strict';
const E=require('./engine-extract');
const no=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.'),day=(d)=>new Date(d).toISOString().slice(0,10),WORD={free:'a piece for nothing',mate:'a mate',fork:'a fork',double:'a double attack',pin:'a pin',skewer:'a skewer',discovered:'a discovered attack'};
module.exports=async function through(T,rows,reviews,engine){
  const D=reviews?JSON.parse(require('fs').readFileSync(reviews,'utf8')).games:{},by=new Map(Object.values(D).map(x=>['k'+String(x.gi).padStart(3,'0'),x.entry])),X={};let en=null,after=0;const t0=Date.now();
  const eng=async()=>{if(!en){en=engine();await en.start();}return en;};if(!reviews)await eng();
  for(const r of rows){const e=by.get(r.k);if(reviews&&!e)continue;const R=E.loadSANs(T.whole[r.k].sans);if(!R.ok)continue;if(en)en.fresh();
    const x=await E.letRead(R,r.side,e?async(f,i,deep)=>{if(i===null){after++;return (await eng()).ask(f,deep);}const u=e.bU[i]||null,l=e.pvU&&e.pvU[i];return {cp:e.evW[i],best:u,line:l&&l[0]===u?l:null};}:(f,i,deep)=>en.ask(f,deep));
    if(x===null){console.log('   '+r.k+': the engine gave no answer');continue;}X[r.k]=x;}
  const c=E.letTally(rows,X),L=E.letList(rows,X),got=L.map(e=>E.lookRead(E.letLook(e))),in_=(k)=>new Set(L.filter(e=>e.k===k).map(e=>e.gid)).size,one=(f)=>new Set(L.filter(f).map(e=>e.gid)).size;
  console.log('\nWHAT HE LET THROUGH: a move of his that cost '+E.LET_COST+' of 100 winning chances or more, and the best answer wins at once');
  console.log('READ: '+c.read+' of '+c.of+' games, '+(reviews?'from stored reviews'+(after?'; '+after+' positions after a best answer were asked of the engine, because the reviews have no lines':''):'by the app\'s light search, '+en.n+' positions, '+(en.d||0)+' of them deeper')+', '+((Date.now()-t0)/1000).toFixed(0)+' s');
  console.log('THE CARD: '+(E.letCard(c)==='on'?'"'+E.LET_NAME+'" | "'+E.spotCount(c)+'" | "'+E.LET_LINE+'"':'(no numbers: it needs '+E.LET_MIN+' such games)'));
  console.log('IN HOW MANY GAMES: '+['free','mate','fork','double','pin','skewer','discovered'].map(k=>WORD[k]+' '+in_(k)).join(', ')+'; the last five together '+c.shape+'. A game can be in more than one');
  // the sort is the first that holds: a piece, then a mate, then the shapes. A second reader who asks in another order, or for each by itself, finds these
  const all=(f)=>new Set(L.filter(e=>{const g=E.fromFEN(e.fen+' 0 1'),mv=E.uciToMove(g,e.mv),g1=E.makeMove(g,mv);return f(e,g,mv,g1);}).map(e=>e.gid)).size;
  console.log('EACH SORT BY ITSELF, whatever else the answer does: a piece for nothing '+all((e,g,mv,g1)=>E.letFree(g1,E.uciToMove(g1,e.line[0]),E.lookGot(g,mv)))+', a mate '+all(e=>e.mate>0&&e.mate<=E.LET_MATE)+', one of the last five '+all((e,g,mv,g1)=>!!E.letShape(g1,e.line))+(after?' (of a move that is named for its piece or its mate the line was not asked for, so the last is a low count)':''));
  console.log('MOVES: '+L.length+' in all, '+(L.length-c.n)+' of them a second or later one in their game');
  console.log('NEAR THE LINE: with a cost of 12 or more '+one(e=>e.cost>=12)+' games, of 15 or more '+one(e=>e.cost>=15)+'\n\nEVERY ONE, newest game first: his move, what it cost, which sort, the best answer and what comes after it, the sentence of Look twice');
  L.forEach((e,i)=>{const g=E.fromFEN(e.fen+' 0 1'),mv=E.uciToMove(g,e.mv);let h=E.makeMove(g,mv);const S=[];for(const u of e.line){const m=E.uciToMove(h,u);if(!m)break;S.push(E.spotSan(h,m));h=E.makeMove(h,m);}
    console.log('   '+e.gid+' '+day(e.date)+' '+(e.side==='w'?'White':'Black')+' '+e.res+' | '+no(e.ply)+E.spotSan(g,mv)+' cost '+e.cost.toFixed(1)+' | '+WORD[e.k]+(e.mate?' in '+e.mate:'')+' | '+S.join(' ')+' | '+(got[i]?'"'+got[i].say+'"':'no sentence, so no look')+' | '+e.fen);});
  if(!L.length)console.log('   none');console.log('\nLOOK TWICE: '+got.filter(Boolean).length+' of the '+L.length+' can be asked, "Is it safe?"');
  if(en)en.stop();};
