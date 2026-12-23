'use strict';
// BR11: the gate's own inputs for every move the picked rule calls Brilliant in the 42 saved reviews, chess.com's Brilliants first, then the
// extras - one line a move a level. usage: node feat.js [H|B4|APP] [rule name: A|E+K1-5] [all]
const L=require('./lib11');const S=L.loadSet(process.argv[2]||'H');const RN=process.argv[3]||'E+K1-5';const rule=L.RULES[RN];const ALL=process.argv[4]==='all';
const f=(x)=>x.miss?'no numbers':('ev '+L.sg(x.evB)+'>'+L.sg(x.evA)+' next '+L.sg(x.evN)+' gap '+L.r2(x.gapWin)+' | gaveUp '+L.r2(x.lossWin)+'% '+x.loss+'cp'+(x.wasBest?' BEST':' (best '+x.best+')')+' | sac '+x.sac+' given '+x.given+' '+x.arm+' '+(x.gT||'-')+'@'+(x.gSq||'-')+(x.capT?' x'+x.capT:'')+' pre '+x.originPre+(x.escape==null?'':' esc '+x.escape)+(x.take?' take!':'')+(x.inChk?' inChk':'')+(x.chk?' +':'')+' mat '+x.matDiff+(x.L?' | line net '+x.L.net+' min '+x.L.min+(x.L.mate?' mate':'')+(x.L.shows?' SHOWS':x.L.any?' any':' none'):'')+' | reply '+(x.pvAfter||[]).slice(0,4).join(' '));
const seen=new Set();const rows=[];
for(const D of S.depths)for(const x of L.fires(S,rule,D).filter(L.saved))if(!seen.has(L.key(x))){seen.add(L.key(x));rows.push(x);}
rows.sort((a,b)=>(L.cc(a)==='!'?0:1)-(L.cc(b)==='!'?0:1)||a.gid.localeCompare(b.gid)||a.i-b.i);
console.log('# set '+S.name+' | rule '+RN+' | moves it calls Brilliant at any level in the 42 saved reviews: '+rows.length+' | chess.jsx '+S.R.chessJsxMd5);
for(const x of rows){console.log('\n'+(L.cc(x)==='!'?'CC-BRILLIANT ':'EXTRA ['+L.LET[L.cc(x)]+'] ')+L.full(x)+(L.byKunal(x)?' (his)':' (opponent\'s)')+' | elo '+x.eW+'/'+x.eB+' | '+x.fen);
  for(const D of S.depths){const y=S.R.K[D].find(z=>L.key(z)===L.key(x));console.log('   '+L.LEVEL[D].padEnd(7)+(rule(y,S.Q16[L.key(x)])?' Y ':' n ')+f(y));if(!ALL&&L.cc(x)==='!'&&D==='16')break;}}
