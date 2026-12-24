// gates/drive/audit-games.js - THE APP AUDIT'S GAMES, REVIEWED FROM RECORDED ENGINE NUMBERS (batch 18, B4: gates 442, 443 and 476).
//
// The app audit of 22 Dec 2026 read its review findings (area A8) off nine pasted games, and these six hold every sentence that changed: g1-legal (Legal's mate, 7 moves), g2-reti (Reti v
// Tartakower, 11), g3-club-a (38), g4-club-b (25), g5-long-endgame (79) and g7-stalemate (10). gates/fixtures/audit-2026-12-22 holds them as pasted, and reviews-quick.json holds the app's own Quick review of each (gates/record-audit-reviews.js: the server's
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
// SEEDED AS A REVIEW THAT HAS HAD ITS SECOND LOOK [batch 18 RV73 part 2]: the audit's reviews were made on 22 Dec, before that look, and two of them ask one (g5-long-endgame one
// search, g7-stalemate seven). Since RV73 part 2 a stored review with no look kept is looked at behind the open review, with the engine, and may change a grade; these gates stand on
// reviews that open from the store with no search and read as the audit read them, so each is seeded with a look that kept no answer (an entry's own ag would win).
const cache=(list)=>{const o={};for(const id of list||ids())o[fx().games[id].key]=Object.assign({ag:{i:[],p:{}}},fx().games[id].entry,{at:1766400000000});return o;};
const prevOf=(E,rv,i)=>typeof E.revPrev==='function'?E.revPrev(rv,i):(i>0?{move:rv.plies[i-1].move,pos:rv.positions[i-1],chain:E.revChain(rv,i-1)}:null);   // a control source from before RV49 has no revPrev: the literal its two callers wrote
// build(E,G,id): any stored review as the app builds it - G {pgn, entry}, the entry as the app keeps it in ct_evalcache (batch 18 RV84: gates/drive/takes.js reads other people's games through it).
function build(E,G,id){const e=G.entry,st=E.pgnStart?E.pgnStart(G.pgn):{plyBase:0},R=E.loadSANs(E.parsePGN(G.pgn),st.game),N=R.plies.length;if(G.plies!=null&&N!==G.plies)throw new Error(id+': '+N+' plies read, '+G.plies+' recorded');
  const evW=e.evW.slice();for(let i=0;i<=N;i++)if(E.getStatus(R.positions[i])==='checkmate')evW[i]=R.positions[i].turn==='w'?-99950:99950;   // the patch importGame applies on read (#371)
  // RV52 (batch 18): a move is graded on its own two scores (revPairs: a forced reply carries its score back; a second look, e.ag, where the review took one) and its sheet reads the lines
  // of those two, as importGame does. A source from before RV52 has no revPairs: the two stored scores and lines, as it graded.
  const X=typeof E.revPairs==='function'?E.revPairs(R,{evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU},e.ag||null):null,D2=e.d2U||{};
  const post=(i)=>{const x=X.P[i];return x.pv1!==undefined?x.pv1:E.revLineAt(R,X,e.pvU,i+1);},pre=(i)=>{const x=X.P[i];return x.pv!==undefined?x.pv:x.held?[x.b].concat(post(i)||[]):E.revLineAt(R,X,e.pvU,i);};
  const A=[];for(let i=0;i<N;i++)A.push(X?E.revGradePly(R,X,i,true,null):E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,true,E.gradeHist(R,evW,e.bU,i)));
  for(let i=0;i<N;i++){const x=X&&X.P[i],p=X?pre(i):e.pvU[i],q=X?post(i):e.pvU[i+1];if(!p||!q)continue;const t=(e.thU||[])[i],two=x&&x.da?((e.pvU[i]&&e.pvU[i][0]===p[0])?e.pvU[i]:false):(D2[i]||null);
    const F=E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:p,cpW:x?x.bf:evW[i]},post:{pv:q,cpW:x?x.af:evW[i+1]},rep:t?t.rep:null,thr:t||null,pre2:two});if(F)A[i].fx=F;}
  let bk=0;try{bk=E.bookSound(E.openingBookPlies(R.plies.map(p=>p.san),R.positions,[]),(i)=>A[i].cls.label)||0;}catch(x){bk=0;}
  /* rec, for a test's own reading (gates/drive/his-games.js has the same): the recorded scores from White's side, the engine's line and mate at every position, what the reply to a slip threatens */
  const mt=(v)=>Math.abs(v)>=90000?{side:v>0?'w':'b',n:Math.max(1,Math.round((100000-Math.abs(v))/100))}:null,rec={cp:evW,eng:R.positions.map((p,i)=>({pv:(e.pvU||[])[i]||[],cp:evW[i],mate:mt(evW[i])})),thr:{}};
  for(const k of Object.keys(e.thU||{})){const t=e.thU[k];if(t)rec.thr[k]={pv:t.pv||[],cp:t.cpW,mate:mt(t.cpW)};}
  return {id,analysis:A,plies:R.plies,positions:R.positions,plyBase:st.plyBase||0,summary:{book:bk},headers:{},rec};}
const review=(E,id)=>build(E,fx().games[id],id);
const label=(E,rv,i)=>E.effLabel(rv.analysis[i].cls,i,rv.summary.book);
function text(E,rv,i,uc,maxw){const pos=rv.positions[i];return E.reviewText(rv.analysis[i],{mover:pos.turn==='w'?'White':'Black',label:label(E,rv,i),moveNo:E.revNo(rv,i),opening:null,userColor:uc||null,pos,ply:rv.plies[i],prev:prevOf(E,rv,i),
  next:rv.analysis[i+1],nextPly:rv.plies[i+1],nextPos:rv.positions[i+1],refute:null,refuteDue:false,maxw:maxw||150})||{line:'',more:'',rung:''};}
const line=(E,rv,i,uc,maxw)=>text(E,rv,i,uc,maxw).line||'';
const name=(E,rv,i)=>E.revNo(rv,i)+(rv.positions[i].turn==='w'?'.':'...')+rv.plies[i].san;
const ply=(E,rv,nm)=>rv.plies.findIndex((p,i)=>name(E,rv,i)===nm);
// row(E,rv,i): the ply as gates/explain-truth.js judges it - the sentence with no voice, the two positions, and the recorded engine numbers before and after it in the side to move's
// frame ({mate:n} above 0 when that side mates in n, else {cp}); no threat was searched for them, so a slip's 'threatening' is not judged from here (gate 318 does)
const rawOf=(v,stm)=>{const x=stm==='w'?v:-v;return Math.abs(x)>=90000?{mate:Math.sign(x)*Math.max(1,Math.round((100000-Math.abs(x))/100))}:{cp:x};};
function row(E,rv,i,uc){const e=fx().games[rv.id].entry,pos=rv.positions[i],post=rv.positions[i+1],lb=label(E,rv,i),t=text(E,rv,i,uc||null);
  return {id:rv.id,i,mv:name(E,rv,i),label:lb,slip:/^(Blunder|Mistake|Inaccuracy|Miss)$/.test(lb),line:t.line||'',more:t.more||'',rung:t.rung||'',coach:'',pos,move:rv.plies[i].move,post,san:rv.plies[i].san,a:rv.analysis[i],
    eng:{raw:{pre:rawOf(e.evW[i],pos.turn),post:rawOf(e.evW[i+1],post.turn),thr:null},rep:null}};}
module.exports={ids,pgn,cache,build,review,label,text,line,name,ply,prevOf,row,FILE};
