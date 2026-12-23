'use strict';
// RV52 first.js - THE FIRST MEASURE, before anything is built. jobs/a-forced-reply-carries-its-score-back-before-a-move-is-called-a-slip-2026-12-23, batch 18,
// seat B6. Report-only. Over his 42 reviewed games on the numbers a Quick review holds (BR11's search, ../brilliant/br11/out/app16.jsonl), graded by the app's
// own function (../brilliant/br8/lib8.js):
//   A  FORCED REPLIES: the positions with one legal move. The score before it and the score after it are the score of one and the same position, so any
//      difference is the search disagreeing with itself. How often, how big, and how many grades move when the score after the reply is given to the position before it.
//   B  SLIPS: the moves graded Inaccuracy, Mistake, Miss or Blunder, both sides, and how many of them swing by more than 1.5 pawns (and 1.0, 2.0) - the ones
//      the second step would search again - with the positions that search would cost, a game.
// usage: BR11_DATA=<folder with pgns/ and reviews.json> node first.js
const fs=require('fs'),path=require('path');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null);const G=B.games42(E).games;
const SLIP=/^(Inaccuracy|Mistake|Miss|Blunder)$/;const M=(v)=>Math.abs(v)>=90000;const pn=(v)=>M(v)?(v>0?'mate for White':'mate for Black'):(v>=0?'+':'')+(v/100).toFixed(1);
console.log('# RV52 first.js | chess.jsx '+E.SOURCE_MD5+' (GRADE_VER '+E.GRADE_VER+') | numbers '+B.md5f(B.APP16)+' | '+G.length+' games');
const grade=(g,evW,bU)=>g.res.plies.map((p,i)=>{const h=E.gradeHist(g.res,evW,bU,i,null);return E.sfGradePly(g.res.positions[i],p.move,evW[i],evW[i+1],g.ev2W[i],bU[i],g.aU[i],null,undefined,false,h);});
let plies=0,forced=0,moved=0,gch=0;const J={50:0,100:0,150:0,300:0};const jumps=[],changed=[],per=[];const by={Inaccuracy:[0,0,0,0],Mistake:[0,0,0,0],Miss:[0,0,0,0],Blunder:[0,0,0,0]};const his=[0,0],cost=[];
for(const g of G){const N=g.res.plies.length;plies+=N;const rows=grade(g,g.evW,g.bU);
  // A
  const ev=g.evW.slice(),bu=g.bU.slice();for(let i=N-1;i>=0;i--){const L=E.getLegal(g.res.positions[i]);if(L.length!==1)continue;forced++;const d=Math.abs(g.evW[i]-g.evW[i+1]);if(!(M(g.evW[i])&&M(g.evW[i+1])))for(const k of Object.keys(J))if(d>=+k)J[k]++;
    if(d>=50&&!(M(g.evW[i])&&M(g.evW[i+1])))jumps.push({g,i,d});if(ev[i]!==ev[i+1]){ev[i]=ev[i+1];moved++;}bu[i]=B.uciOf(E,g.res.plies[i].move);}
  const r2=grade(g,ev,bu);rows.forEach((a,i)=>{if(a.cls.label!==r2[i].cls.label){gch++;changed.push(g.gid+' '+B.no(i,g.res.positions[i].turn)+g.sans[i]+' '+a.cls.label+' to '+r2[i].cls.label+' (chess.com '+g.cc[i]+')');}});
  // B
  let s=0,s15=0;const need=new Set();rows.forEach((a,i)=>{const L=a.cls.label;if(!SLIP.test(L))return;s++;by[L][0]++;if(a.loss>=100)by[L][1]++;if(a.loss>=150){by[L][2]++;s15++;need.add(i);need.add(i+1);if(g.res.positions[i].turn===g.uc)his[0]++;else his[1]++;}if(a.loss>=200)by[L][3]++;});per.push({g,N,s,s15,need:need.size});cost.push(need.size);}
console.log('\n## A. FORCED REPLIES: '+forced+' of '+plies+' positions have one legal move. The score before and after it differs by half a pawn or more at '+J[50]+', a pawn '+J[100]+', 1.5 pawns '+J[150]+', 3 pawns '+J[300]);
jumps.sort((a,b)=>b.d-a.d);for(const x of jumps.slice(0,25))console.log('  '+x.g.gid+' '+B.no(x.i,x.g.res.positions[x.i].turn)+x.g.sans[x.i]+' (the only move): '+pn(x.g.evW[x.i])+' before it, '+pn(x.g.evW[x.i+1])+' after');
console.log('  giving each such position the score found after the reply: '+moved+' scores move, '+gch+' grades change'+(changed.length?':':''));for(const c of changed)console.log('    '+c);
const T=(k)=>Object.values(by).reduce((s,x)=>s+x[k],0);
console.log('\n## B. SLIPS: '+T(0)+' of '+plies+' moves graded Inaccuracy or worse | swing of 1 pawn or more '+T(1)+' | 1.5 pawns or more '+T(2)+' (his '+his[0]+', his opponents\' '+his[1]+') | 2 pawns or more '+T(3));
for(const [L,x] of Object.entries(by))console.log('  '+L+': '+x[0]+' | '+x[1]+' | '+x[2]+' | '+x[3]);
cost.sort((a,b)=>a-b);const med=cost[Math.floor(cost.length/2)];console.log('  a game: '+(T(2)/G.length).toFixed(1)+' such moves on average, '+(cost.reduce((a,b)=>a+b,0)/G.length).toFixed(1)+' positions to search again (median '+med+', most '+cost[cost.length-1]+') against '+(plies/G.length+1).toFixed(0)+' positions searched now');
for(const p of per.sort((a,b)=>b.need-a.need).slice(0,6))console.log('    '+p.g.gid+' ('+p.N+' moves): '+p.s15+' of its '+p.s+' slips, '+p.need+' positions');
console.log('FIRST-DONE');
