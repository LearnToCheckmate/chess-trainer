// gates/too-fast.js - "Moves made too fast" (batch 18 DR20, jobs/the-moves-made-too-fast-are-counted-and-practiced-2026-12-24) over a file of games: the times, the count, the card's words, the practice and
// what Review says, printed for the second reader. Called by gates/trouble-spots.js:
//
//   node gates/trouble-spots.js <games.pgn> --fast [--me <name>[,<name>]] [--reviews <file>]
//
// Without --reviews the app's engine reads every lost game that has clock times, as the app does (fastRead: a light search, the named move looked at deeper), 2 to 6 seconds a game. With it the numbers are
// taken from stored reviews (the shape of gates/fixtures/kunal/kunal-40-evals.json), the engine is asked nothing, and every move of his made too fast is listed, in the games he won and drew too, with the
// sentence Review shows for it. Nothing of a file of games goes into this repository: the figures over his own games stay with whoever holds them.
'use strict';
const E=require('./engine-extract');
const no=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.'),day=(d)=>new Date(d).toISOString().slice(0,10),clk=(s)=>E.clkTxt(s);
module.exports=async function fast(T,rows,reviews,engine){
  const D=reviews?JSON.parse(require('fs').readFileSync(reviews,'utf8')).games:{},by=new Map(Object.values(D).map(x=>['k'+String(x.gi).padStart(3,'0'),x.entry])),en=reviews?null:engine(),X={},P={},out={};
  if(en)await en.start();const t0=Date.now(),lost=rows.filter(r=>r.res==='loss');
  const times=(k)=>{if(!P[k]){const R=E.loadSANs(T.whole[k].sans);P[k]={R,T:R.ok?E.clkTimes(T.whole[k].pgn,R.plies.length):null};}return P[k];};
  const why=(p)=>{const m=/\[\s*TimeControl\s+"([^"]*)"/.exec(p);return !m?'no time control':/\//.test(m[1])?'a game over days, or in parts ('+m[1]+')':!E.clkCtl(m[1])?'no clock ('+m[1]+')':p.indexOf('[%clk')<0?'no clock times in the moves':'a move without its clock';};
  for(const r of rows){const x=times(r.k);if(!x.T){const w=why(T.whole[r.k].pgn);(out[w]||(out[w]=[])).push(r.k);}}
  let asked=0;for(const r of lost){const {R,T:t}=times(r.k),e=by.get(r.k);if(!t||(reviews&&!e))continue;const n=en?en.n:0;if(en)en.fresh();
    X[r.k]=await E.fastRead(R,r.side,t,e?async(f,i)=>({cp:e.evW[i],best:e.bU[i]||null}):(f,i,deep)=>en.ask(f,deep));if(X[r.k]===null){console.log('   '+r.k+': the engine gave no answer');delete X[r.k];}if(en)asked+=en.n-n;}
  const c=E.fastTally(rows,X,(r)=>false),L=E.fastList(rows,X),A=E.awayNew(lost).filter(r=>X[r.k]);
  console.log('\nTHE TIMES: '+rows.filter(r=>P[r.k].T).length+' of '+rows.length+' games have them'+(Object.keys(out).length?'; left out: '+Object.entries(out).map(([w,k])=>k.length+' '+w).join(', '):'')+'. '+lost.length+' games were lost, '+lost.filter(r=>P[r.k].T).length+' of them with times'+(en?'; '+asked+' positions asked for, '+((Date.now()-t0)/1000).toFixed(0)+' s':'; the numbers are the stored reviews\''));
  console.log('\nTHE MOVE THAT COST EACH LOST GAME MOST, newest first (cost of 100 winning chances; seconds taken; clock before, clock after; the better move)');
  for(const r of A){const x=X[r.k];console.log('   '+r.k+' '+day(r.at)+' '+(r.side==='w'?'White':'Black')+' '+no(x[0])+x[7]+' cost '+x[1].toFixed(1)+'; '+x[2].toFixed(1)+' s; '+clk(x[3])+', '+clk(x[4])+' of '+clk(x[9])+(x[10]?'+'+x[10]:'')+'; better '+x[5]+(E.fastRow(x)?'  TOO FAST, and Review says "'+E.fastTxt({took:x[2],left:x[3]})+'"':''));}
  if(!A.length){console.log('   none');if(en)en.stop();return;}
  const under=A.filter(r=>X[r.k][2]<E.FAST_UNDER).length,half=A.filter(r=>X[r.k][3]>=120).length;
  console.log('\nIN THE MIDDLE: '+c.took.toFixed(1)+' seconds taken, '+c.left.toFixed(1)+' seconds left before the move ('+clk(c.left)+'). '+under+' of the '+c.read+' took under '+E.FAST_UNDER+' seconds, '+half+' came with two minutes or more left; '+c.fast+' were made too fast (also '+E.FAST_COST+' of 100 or more, and a third of the time left after it)');
  console.log('THE CARD: "'+E.FAST_NAME+'" | "'+E.fastCount(c)+'" | "'+E.fastSay(c)+'"'+(E.fastCard(c)==='on'?'':'  (no card: it needs '+E.FAST_MIN+' lost games with times)'));
  console.log('\nTHE PRACTICE: '+L.length+' positions, newest first, '+E.FAST_SET+' at a time');
  L.forEach((e,i)=>{const q=E.fastPut(e),g=E.fromFEN(E.spotFen(e.fen)),mv=q&&E.uciToMove(g,q.uci);console.log('   '+(i+1)+'. '+e.gid+' '+(e.side==='w'?'White':'Black')+' '+no(e.ply)+' | '+E.fastAsk(e.took,false).text+' | he played '+e.san+', right is '+(q?q.sol[0]:'?')+' ('+(e.cp>=0?'+':'')+(e.cp/100).toFixed(1)+' for White) | "'+(q?E.spotWon({sol:q.sol,idea:E.spotIdea(g,mv,q.last)},q.sol[0],0):'')+'" | '+e.fen);});
  if(!reviews)console.log('\n(what Review says stands beside each of them above; with --reviews every move of his made too fast is listed so, in the games he won and drew too)');
  else{console.log('\nIN REVIEW: every Mistake, Miss or Blunder of his made too fast, with the sentence at the end of its bubble; * the one that cost the game most, whose line stands under Coach\'s take when the take names it');
    let n=0;for(const r of E.awayNew(rows)){const {R,T:t}=times(r.k),e=by.get(r.k);if(!t||!e)continue;const B=[];let top=-1,most=0;R.plies.forEach((p,i)=>{if(R.positions[i].turn!==r.side||E.getLegal(R.positions[i]).length<2||e.bU[i]===E._mvUci(p.move))return;const d=E.winDrop(e.evW[i],e.evW[i+1],r.side);if(d>most){most=d;top=i;}if(E.fastIs(t,i,d))B.push([i,d]);});
      if(!B.length)continue;n+=B.length;console.log('   '+r.k+' '+day(r.at)+' '+(r.res==='win'?'won':r.res==='draw'?'drawn':'lost'));for(const [i,d] of B)console.log('      '+(i===top?'* ':'  ')+no(i)+E.cleanSAN(R.plies[i].san)+' ('+d.toFixed(0)+'): "'+E.fastTxt({took:t.took[i],left:t.left[i]})+'"');}
    console.log('   '+n+' moves in all');}
  if(en)en.stop();};
