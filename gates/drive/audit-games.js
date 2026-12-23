// gates/drive/audit-games.js - THE APP AUDIT'S GAMES, REVIEWED FROM RECORDED ENGINE NUMBERS (batch 18, B4: gates 442 and 443).
//
// The app audit of 22 Dec 2026 read its review findings (A8-01, A8-02, A8-03 and A8-05) off four pasted games: g3-club-a (38 moves), g4-club-b (25), g5-long-endgame (79) and
// g7-stalemate (10). gates/fixtures/audit-2026-12-22 holds them as pasted, and reviews-quick.json holds the app's own Quick review of each (gates/record-audit-reviews.js: the server's
// review, which gate 356 holds equal to the app's, number for number). Two ways to read them, both with the SOURCE OR BUNDLE UNDER TEST doing the grading and the words:
//   in node     review(E,id) builds the review the app builds from that cache entry - positions, sfGradePly with gradeHist, factSheet with the kept lines, threats and second lines -
//               with the functions of the chess.jsx that engine-extract read (since RV52 a move's own two scores, revPairs); line(E,rv,i,uc) is the sentence of ply i as the move screen asks for it.
//   on screen   cache(ids) is the ct_evalcache to seed before the page opens; pasting pgn(id) then opens the review from the cache with no search (rv.engine.path 'cache').
// Plies are 0-based; ply(rv,'18.Qd5') finds one by its number and SAN ('26...Nh6' for Black).
'use strict';
const fs=require('fs'),path=require('path');
const FILE=path.join(__dirname,'..','fixtures','audit-2026-12-22','reviews-quick.json');
let FX=null;const fx=()=>FX||(FX=JSON.parse(fs.readFileSync(FILE,'utf8')));
const ids=()=>Object.keys(fx().games).sort();
const pgn=(id)=>fx().games[id].pgn;
const cache=(list)=>{const o={};for(const id of list||ids())o[fx().games[id].key]=Object.assign({},fx().games[id].entry,{at:1766400000000});return o;};
const prevOf=(E,rv,i)=>typeof E.revPrev==='function'?E.revPrev(rv,i):(i>0?{move:rv.plies[i-1].move,pos:rv.positions[i-1],chain:E.revChain(rv,i-1)}:null);   // a control source from before RV49 has no revPrev: the literal its two callers wrote
function review(E,id){const G=fx().games[id],e=G.entry,R=E.loadSANs(E.parsePGN(G.pgn)),N=R.plies.length;if(N!==G.plies)throw new Error(id+': '+N+' plies read, '+G.plies+' recorded');
  const evW=e.evW.slice();for(let i=0;i<=N;i++)if(E.getStatus(R.positions[i])==='checkmate')evW[i]=R.positions[i].turn==='w'?-99950:99950;   // the patch importGame applies on read (#371)
  // RV52 (batch 18): a move is graded on its own two scores (revPairs: a forced reply carries its score back; a second look, e.ag, where the review took one) and its sheet reads the lines
  // of those two, as importGame does. A source from before RV52 has no revPairs: the two stored scores and lines, as it graded.
  const X=typeof E.revPairs==='function'?E.revPairs(R,{evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU},e.ag||null):null,D2=e.d2U||{};
  const post=(i)=>{const x=X.P[i];return x.deep?x.pv1:E.revLineAt(R,X,e.pvU,i+1);},pre=(i)=>{const x=X.P[i];return x.deep?x.pv:x.held?[x.b].concat(post(i)||[]):E.revLineAt(R,X,e.pvU,i);};
  const A=[];for(let i=0;i<N;i++)A.push(X?E.revGradePly(R,X,i,true,null):E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,E.gradeHist(R,evW,e.bU,i)));
  for(let i=0;i<N;i++){const x=X&&X.P[i],p=X?pre(i):e.pvU[i],q=X?post(i):e.pvU[i+1];if(!p||!q)continue;const t=e.thU[i],two=x&&x.deep?((e.pvU[i]&&e.pvU[i][0]===p[0])?e.pvU[i]:null):(D2[i]||null);
    const F=E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:p,cpW:x?x.bf:evW[i]},post:{pv:q,cpW:x?x.af:evW[i+1]},rep:t?t.rep:null,thr:t||null,pre2:two});if(F)A[i].fx=F;}
  let bk=0;try{bk=E.bookSound(E.openingBookPlies(R.plies.map(p=>p.san),R.positions,[]),(i)=>A[i].cls.label)||0;}catch(x){bk=0;}
  return {id,analysis:A,plies:R.plies,positions:R.positions,plyBase:0,summary:{book:bk},headers:{}};}
const label=(E,rv,i)=>E.effLabel(rv.analysis[i].cls,i,rv.summary.book);
function text(E,rv,i,uc,maxw){const pos=rv.positions[i];return E.reviewText(rv.analysis[i],{mover:pos.turn==='w'?'White':'Black',label:label(E,rv,i),moveNo:E.revNo(rv,i),opening:null,userColor:uc||null,pos,ply:rv.plies[i],prev:prevOf(E,rv,i),
  next:rv.analysis[i+1],nextPly:rv.plies[i+1],nextPos:rv.positions[i+1],refute:null,refuteDue:false,maxw:maxw||150})||{line:'',more:'',rung:''};}
const line=(E,rv,i,uc,maxw)=>text(E,rv,i,uc,maxw).line||'';
const name=(E,rv,i)=>E.revNo(rv,i)+(rv.positions[i].turn==='w'?'.':'...')+rv.plies[i].san;
const ply=(E,rv,nm)=>rv.plies.findIndex((p,i)=>name(E,rv,i)===nm);
module.exports={ids,pgn,cache,review,label,text,line,name,ply,prevOf,FILE};
