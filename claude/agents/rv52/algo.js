'use strict';
// RV52 algo.js - THE TWO STEPS AS A DRAFT, over the app's own grader, before anything is written into the app. Used by again.js (which searches) and
// table.js (which only reads what was searched).
//   carry   STEP 1. A position with ONE legal move is the position after it, one move earlier: it takes the score found after the reply (a mate one move further
//           off when the side to move is the one mating). And a CHECK that leaves one legal reply is a line the mover can force: when the score after it is better
//           for the mover than the search before it knew, the position takes that score and the move played is its best move.
//   slips   STEP 2's question: which moves are graded Inaccuracy or worse with a swing of `line` centipawns or more
const M=(v)=>Math.abs(v)>=90000;
module.exports=(E)=>{
  const one=(pos)=>{try{return E.getLegal(pos).length===1;}catch(e){return false;}};
  const forcedOf=(res)=>res.plies.map((p,i)=>one(res.positions[i]));
  const back=(v,side)=>{if(!M(v))return v;const s=v>0?1:-1;if(Math.abs(v)===99950)return s*99900;return ((s>0)===(side==='w'))?v-s*100:v;};   // the mating side to move: one move more
  const uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
  /* n {evW,ev2W,bU,aU} is changed in place; returns the plies it touched */
  function carry(res,n,forced,opt){const N=res.plies.length,hit=[];const o=opt||{};
    for(let i=N-1;i>=0;i--){const pos=res.positions[i],me=pos.turn,mv=res.plies[i].move;
      if(forced[i]){const v=back(n.evW[i+1],me);if(v!==n.evW[i]){n.evW[i]=v;hit.push(i);}n.bU[i]=uci(mv);continue;}
      if(o.checks===false||!(i+1<N)||!forced[i+1]||!E.isInCheck(res.positions[i+1].board,res.positions[i+1].turn))continue;
      const v=back(n.evW[i+1],me),gain=me==='w'?v-n.evW[i]:n.evW[i]-v;if(gain<(o.min==null?50:o.min))continue;
      if(n.bU[i]!==uci(mv)){n.ev2W[i]=n.evW[i];n.aU[i]=n.bU[i];}n.evW[i]=v;n.bU[i]=uci(mv);hit.push(i);}
    return hit;}
  const grade=(res,n,q)=>res.plies.map((p,i)=>E.sfGradePly(res.positions[i],p.move,n.evW[i],n.evW[i+1],n.ev2W[i],n.bU[i],n.aU[i],null,undefined,true,E.gradeHist(res,n.evW,n.bU,i,q||null)));
  const SLIP=/^(Inaccuracy|Mistake|Miss|Blunder)$/;
  const slips=(rows,line)=>rows.map((a,i)=>SLIP.test(a.cls.label)&&(a.loss||0)>=line?i:-1).filter(i=>i>=0);
  const copy=(n)=>({evW:n.evW.slice(),ev2W:n.ev2W.slice(),bU:n.bU.slice(),aU:n.aU.slice()});
  /* the whole of it: carry, grade, search the slips' two positions deeper, keep the deeper answer, carry and grade again, until no such slip rests on a shallow
     score. deep(p) resolves {w1,w2,b,alt} of position p from the deeper search, or null. */
  async function second(res,n0,deep,opt){const o=Object.assign({line:150,rounds:8},opt||{});const N=res.plies.length,n=copy(n0),forced=forcedOf(res),done=new Set();let rows=null,rounds=0,asked=0;
    const mated=(p)=>{try{const s=E.getStatus(res.positions[p]);return s==='checkmate'||s==='stalemate';}catch(e){return false;}};
    const root=(p)=>{while(p<N&&forced[p])p++;return p;};   // a forced position's score is the one after the reply: search that one
    if(o.carry!==false)carry(res,n,forced,o);rows=grade(res,n,o.q);
    for(;rounds<o.rounds;rounds++){const want=new Set();for(const i of slips(rows,o.line))for(const p of [i,i+1]){const r=root(p);if(!done.has(r)&&!mated(r))want.add(r);}if(!want.size)break;
      for(const p of [...want].sort((a,b)=>a-b)){done.add(p);asked++;const r=await deep(p);if(!r)continue;n.evW[p]=r.w1;n.ev2W[p]=r.w2;if(p<N){n.bU[p]=r.b;n.aU[p]=r.alt;}}
      if(o.carry!==false)carry(res,n,forced,o);rows=grade(res,n,o.q);}
    return {n,rows,rounds,asked,done:[...done],forced};}
  return {forcedOf,carry,grade,slips,copy,second,uci,back,SLIP};};
