'use strict';
// BR11: RV34'S MEASURE ON THE 42 SAVED REVIEWS, AT QUICK ON THE APP'S OWN NUMBERS. RV34's index (gates/measure-grading-convergence.js) is the
// grade distance: per game per side, the sum over the grades of |ours - chess.com's|. It is a browser run over the 32 panel games; this is
// the same distance computed in node over the 42 games whose every move chess.com graded, for each Brilliant rule, with the move-by-move
// agreement beside it. Book is not applied here (the lesson list is not loaded in node), so moves chess.com grades Book are left out of both.
// usage: node index42.js   (after grade-app.js and BR11_SRC=app16 h.js)
const fs=require('fs'),path=require('path');const L=require('./lib11');const F=L.F;
const G=JSON.parse(fs.readFileSync(path.join(F,'out','app16-grades.json'),'utf8'));const S=L.loadSet('APP');
const LET=L.LET;const GR=['Brilliant','Great','Best','Excellent','Good','Inaccuracy','Mistake','Miss','Blunder','Forced'];
const rules=[['A, today (the shipped grader)',null],['P, picked on Desk 250',L.PICKED()],['P + T1',L.PICKED({sacKey:'R1'})],['P + T2',L.PICKED({sacKey:'S1q'})],['P + T1 + T2',L.PICKED({sacKey:'S1qR1'})],['D, the 8.21 line',L.RULES.D]];
const rec={};for(const x of S.R.K['16'])rec[L.key(x)]=x;
console.log('# BR11 index42.js | Quick, APP-42 | chess.jsx '+G.chessJsxMd5+' | '+G.rows.length+' moves, '+G.rows.filter(r=>r.cc!=='k').length+' outside chess.com\'s Book');
console.log('rule | same grade as chess.com (moves outside its Book) | grade distance, all grades | Brilliant distance | Great distance | Brilliant: ours, both | Great: ours, both');
for(const [name,rule] of rules){const lab=(r)=>{if(!rule)return r.label;const x=rec[r.gid+':'+r.i];const b=!!(x&&rule(x,x));if(b)return 'Brilliant';return r.label==='Brilliant'?r.labelNB:r.label;};
  // a move the rule newly calls Brilliant that the shipped grader did not: its other label is simply replaced
  let same=0,n=0;const cnt={};for(const r of G.rows){if(r.cc==='k')continue;n++;const o=lab(r),t=LET[r.cc];if(o===t)same++;const side=r.i%2?'b':'w';const k=r.gid+'|'+side;const c=cnt[k]=cnt[k]||{o:{},t:{}};c.o[o]=(c.o[o]||0)+1;c.t[t]=(c.t[t]||0)+1;}
  let dist=0,db=0,dg=0;for(const k of Object.keys(cnt)){for(const g of GR){const d=Math.abs((cnt[k].o[g]||0)-(cnt[k].t[g]||0));dist+=d;if(g==='Brilliant')db+=d;if(g==='Great')dg+=d;}}
  const ob=G.rows.filter(r=>r.cc!=='k'&&lab(r)==='Brilliant'),og=G.rows.filter(r=>r.cc!=='k'&&lab(r)==='Great');
  console.log(name+' | '+same+' of '+n+' | '+dist+' | '+db+' | '+dg+' | '+ob.length+', '+ob.filter(r=>r.cc==='!').length+' | '+og.length+', '+og.filter(r=>r.cc==='G').length);}
