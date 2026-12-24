'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31) and 320x568. What is read is a grade, its words and the bar's number, which no width changes; and, for a review he
//   already has, the title's line and the summary's one line, which are held to one line, the screen's width and whole words at both sizes.
// INPUT SPACE. VISITS: Hamppe v Meitner and one of his games cut at every move, as a game in progress stands (gates/fixtures/445-a-forced-reply-and-a-big-slip.json, the numbers of a
//   review at Quick, Deep and Deeper); a game that ended in mate and one in stalemate; the first of them reviewed from nothing by the engine on his phone; his own game as a
//   review stored before the second look existed (its first numbers alone, no entry.ag), in his list of games with a saved card of another game, opened, left and opened again.
//   NEVER VISITS: the developer switch's games in progress (their review is this one, run again as moves arrive; a stored one is not looked at behind), Deepest, a set-up position,
//   a stored review at a deeper level, a phone held sideways (the summary's line there is not measured), an account he has not said is his (its cards wait for his answer).
// THE ENGINE BRANCH: ct_pool 3 for the live review; the numbers it stores are the fixture's, whichever path searched them (gate 33).
// gates/regress/534-the-last-move-gets-the-second-look.js - RV73. TC-RV73a..TC-RV73q, story US-R347.
//
// WHY [batch 18, jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23, its first half; the final read of the batch, findings RW3]. RV52 looks past a forced
// reply and looks again at a doubtful score before a move is called a slip. Both need the move after it, and the last move of a game has none - which is where a game in progress opens:
// 14...b6+ as the last move of Hamppe v Meitner read Inaccuracy ("You are losing") beside a bar at 0.0, and Great one move later. Now
//   1 a last position with one legal move is read past that move: one search more, at the review's own depth (entry.ag.e, revEndLook);
//   2 a last score that says 1.5 pawns or more less than the winning one before it is searched again deeper, as a doubtful one inside the game is.
//  a node  PRECONDITION: cut at 14...b6+ White has one legal move, and on the numbers without the look the last move is a slip at Quick and at Deep.
//  b node  with it, 14...b6+ as the last move is Good or better and the best move, at Quick, Deep and Deeper, and no other move's grade changes.
//  c node  WHAT IS ASKED over every cut of the two games: exactly the cuts that leave one legal move, once, at the review's own depth, read past the only moves; nothing where the game is over.
//  d node  his 42...Qg3+ as the last move so far: asked again deeper, no slip on the stored answer; a slip as before when the answer stands or never came.
//  e node  a last slip by a side that was not ahead is not asked, nor is a last move that ended the game.
//  f node  THE SERVER'S REVIEW (functions/review-run.js) with a stand-in engine that answers from the same numbers: the same searches, the same grade.
//  g       LIVE, his phone: the game cut at 14...b6+ reviewed from nothing; the last move reads Good or better, no sentence names a better move, and its score is the bar's.
//  h       320x568: that review stored and opened again: the same grade, nothing searched.
// ITS SECOND HALF [his answer A to question 290, Wed 23 Dec 2026: look again when he opens an old review, the grade, the counts and the drill card follow, and one line says what
// changed]. A review he already has never got the second look: his 42...Qg3+ stayed a Mistake in his stored review, Excellent in a fresh one, and its drill card stayed.
//  i node  WHAT A STORED REVIEW OWES on its own numbers: his game three searches, the game cut at 14...b6+ one, the Opera game's and a mate none.
//  j node  THE LINE: his own move first (the other side's when only theirs changed), two moves by name at the most, the rest counted ("..., and 2 more."); one by name or none
//          where the screen asks for it; nothing where nothing changed.
//  k node  HIS CARDS: the card of a move that is no slip any more leaves, one that is still a Mistake takes the new grade and words and keeps its own record, no other card changes.
//  l node  ONLY A MILDER GRADE: the look past a last only move is kept on such a review where the last move reads better for it, and not where it would read worse.
//  m       his phone and 320x568, PRECONDITION: the stored review comes up at once as it was (from the store, 42...Qg3+ a Mistake, no line), and the title then says Checking
//          mistakes again on one line inside the screen, with the summary under it where it stands without that line.
//  n       his phone and 320x568: then the open review takes the new grades in one step - 42...Qg3+ is no slip, no move reads worse than before, only slips beside a doubtful score
//          moved - and the summary's one line says exactly what changed, whole and inside the screen.
//  o       his phone: the counts on the summary and the stored tally follow; his saved card of that move has left the drill and the card of another game is still there.
//  p       his phone: the answers are kept with the review and the time the look took is printed (PRECONDITION: the recorder saw its searches); left and opened again, nothing
//          is asked of the review's engines, the title says nothing, no line comes and the grades stand.
//  q       his phone and 320x568, THE LINE IS NEVER MORE THAN THREE LINES TALL (the lead's rule of 23 Dec, on the picture of his own game: three lines at his size): a made-up
//          stored review - White a queen up, two scores the first search "saw" too low - pasted and looked at by the real engine changes three grades or more (PRECONDITION);
//          the line names as many as fit in three lines, two at the most, counts the rest, and no word of it is cut. His own game's line is held to the same three lines by n.
// CONTROL-RECORD: 79bafb5e 2026-12-23 total=10 red=4 scope=env:CT_G534_GEOS=node how=RV73 (#557, seat B6) from the breaks of its pairs file, the node half: the-last-position-is-not-read-past-its-only-move reddens b at Quick and Deep (Inaccuracy), c (118 of 121) and f; a-last-slip-is-not-asked-again two (d); the-server-stops-at-the-last-position one (f)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=18 red=8 scope=trial:feff076b753c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23.json, break the-last-position-is-not-read-past-its-only-move: nothing is searched past the end: 14...b6+ as the last move is an Inaccuracy again, beside a bar at 0.0 - red: TC-RV73b, TC-RV73c, TC-RV73g, TC-RV73h; the real code (bundle 898b9067870c) 18 of 18 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=18 red=2 scope=trial:1a9faa9ac13c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23.json, break a-last-slip-is-not-asked-again: the last score is never doubted: his 42...Qg3+ stays a Mistake while it is the last move - red: TC-RV73d; the real code (bundle 898b9067870c) 18 of 18 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=18 red=1 scope=trial:de4b78074d26 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23.json, break the-server-stops-at-the-last-position: the server's review leaves the look past the end out, so a review made there grades the last move differently from the phone - red: TC-RV73f; the real code (bundle 898b9067870c) 18 of 18 in the same run
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=1 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: a-stored-review-owes-nothing (CT_SRC, chess.jsx alone) - red: TC-RV73i
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=1 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: his-card-stays-after-the-look (CT_SRC) - red: TC-RV73k, the card that should leave
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=2 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: a-worse-grade-is-kept (CT_SRC) - red: both lines of TC-RV73l
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=2 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: the-line-names-one-move (CT_SRC) - red: both lines of TC-RV73j
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=3 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: the-last-position-is-not-read-past-its-only-move (git apply) - red: TC-RV73b at Quick and Deep, TC-RV73c
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=2 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: a-last-slip-is-not-asked-again (git apply) - red: both of TC-RV73d that read the deeper answer
// CONTROL-RECORD: 8e3cc159 2026-12-24 total=18 red=1 scope=env:CT_G534_GEOS=node how=RV73 part 2 (#557, seat B6), the node half (18 lines) on this tree with one break of its pairs file applied: the-server-stops-at-the-last-position (git apply) - red: TC-RV73f
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8'));
const GEOS=(process.env.CT_G534_GEOS||'node,kunal761,se,old,oldse,many,manyse').split(',');   // old, oldse: the review he already has, on his phone and at 320x568 (its second half); many, manyse: the made-up one whose look changes three grades or more
const GOOD=['Good','Excellent','Best','Great','Brilliant'],SLIP=['Inaccuracy','Miss','Mistake','Blunder'];
const B6=27,HISM=83,HIS=FX.his;   // 14...b6+ is half move 28 of the one game, 42...Qg3+ half move 84 of the other
const play=(pgn)=>E.loadSANs(E.parsePGN(pgn));const A=play(FX.audit.pgn),H=play(HIS.pgn);
// a game as it stood after n half moves, and the numbers a review of it would hold
const cut=(res,n)=>({ok:true,plies:res.plies.slice(0,n),positions:res.positions.slice(0,n+1)});
const nums=(l,n)=>({evW:l.evW.slice(0,n+1),ev2W:l.ev2W.slice(0,n+1),bU:l.bU.slice(0,n),aU:l.aU.slice(0,n)});
const num=(v)=>typeof v==='number';
const label=(g)=>g&&g.cls?g.cls.label:null;
const grades=(r,n,ag)=>{const X=E.revPairs(r,n,ag||null);return {X,g:r.plies.map((p,i)=>num(n.evW[i])&&num(n.evW[i+1])?E.revGradePly(r,X,i,false,null):null)};};
// an engine's answer for a score, in the form a review reads (the side is White's)
const said=(cp,pv)=>({ok:true,mate:Math.abs(cp)>=90000?(cp>0?1:-1)*Math.max(1,Math.round((100000-Math.abs(cp))/100)):null,cp:Math.abs(cp)>=90000?null:cp,cp2:null,mate2:null,alt:null,bestmove:(pv||[])[0]||null,pv:pv||[]});
// both steps over a game cut at its last move: `past` answers the look past the only move, `deep` the deeper one
const steps=async(r,n,past,deep)=>{const asked=[],run=async(ps,slips,own)=>{const o={};for(const p of ps){const q=E.revAt(r,p);asked.push({p,own:!!own,past:q.mv.map(m=>E._moveU(m)),fen:q.fen});const v=own?past:deep;if(num(v))o[p]=said(v,['a2a3']);}return o;};
  const X0=E.revPairs(r,n,null),z=await E.revEndLook(r,X0,run),ag0=z?{i:[],p:{},e:z}:null,X1=E.revPairs(r,n,ag0),k=await E.revLookAgain(r,X1,(i)=>E.revGradePly(r,X1,i,false,null),null,run,16);return {asked,ag:k.ag,z};};
const SEEN=(labels)=>{const o={};const row=document.querySelector('[data-ct="rev-move-line"]');o.line=row?(row.innerText||'').replace(/\s+/g,' ').trim():null;
  if(row){for(const s of row.querySelectorAll('span')){const t=(s.textContent||'').replace(/\s+/g,'').trim();for(const l of labels)if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l)){o.label=l;break;}if(o.label)break;}
    if(!o.label)for(const s of row.querySelectorAll('span[aria-label]')){const a=s.getAttribute('aria-label');if(labels.indexOf(a)>=0&&s.getAttribute('title')===a){o.label=a;break;}}}
  const w=document.querySelector('[data-ct="rev-grade-sheet"] [data-ct="rev-why-txt"]')||document.querySelector('[data-ct="rev-why-txt"]');o.words=w?(w.textContent||'').replace(/\s+/g,' ').trim():null;const s=document.querySelector('[data-ct="rev-grade-sheet"]');o.sheet=s?(s.innerText||'').replace(/\s+/g,' ').trim():null;
  const n=document.querySelector('[data-ct="eval-bar-num"]');o.bar=n?(n.innerText||'').trim():null;return o;};
const stored=(b)=>b.page.evaluate(()=>{const v=window.__ctReview;let e=null;try{const E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const k=Object.keys(E).sort((x,y)=>(E[y].at||0)-(E[x].at||0))[0];e=k?{k,e:E[k]}:null;}catch(x){}
  const a=v&&v.analysis[v.analysis.length-1];return v?{path:v.engine&&v.engine.path,again:v.engine&&v.engine.again||null,plies:v.plies.length,after:a&&a.evalAfter,k:e&&e.k,e:e&&e.e}:null;});

// ── ITS SECOND HALF: a review he already has ──
// his game as his phone holds it from before the second look - its first numbers alone, no entry.ag - in his list of games, with one saved card of another game
const OLD=(()=>{const pgn=HIS.pgn.replace('[Black "Kunal"]','[Black "Kunal2023"]'),res=play(pgn),N=res.plies.length,k=E.evalCacheKeyOf(res.plies,''),acct='kunal2023',id='cc:'+acct;
  const g={src:'cc',acct,white:'Opponent',black:'Kunal2023',wr:'win',tc:'blitz',date:1789754176000,pgn},gk=g.src+':'+g.date+':'+g.white+':'+g.black;
  const entry={evW:HIS.evW,ev2W:HIS.ev2W,bU:HIS.bU,aU:HIS.aU,pvU:new Array(N+1).fill(null),thU:{},det:1,at:1766400000000};
  const other={fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:1,last:null,practisedAt:2,wc:{g:'Mistake',drop:15,v:1},hint:'There was a better move than the one you chose.'};
  return {pgn,res,N,k,gk,other,cardKey:E.toFEN(res.positions[HISM])+'|Qg3+',store:{ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{[id]:1},ct_accts:[id],ct_acctgames:{[id]:[g]},ct_evalcache:{[k]:entry},ct_mymistakes:[other]}};})();
// a made-up stored review for the line with three changes or more: White is a queen up from move 3 and every position reads 9 pawns for White, but for two the first search "saw"
// at 3 (after 6.d3 and after 9.h3). Each makes two Mistakes, the move into it and the move out of it; the engine's deeper look at a queen for nothing says about 9 again.
const MANY=(()=>{const pgn='[White "Queen Up"]\n[Black "Queen Down"]\n\n1. e4 e5 2. Nf3 Qh4 3. Nxh4 Nc6 4. Nf3 Nf6 5. Nc3 Bc5 6. d3 d6 7. Be2 O-O 8. O-O Bd7 9. h3 h6 10. a3 a6 11. Be3 Bxe3 12. fxe3 Rae8 *',res=play(pgn),N=res.plies.length;
  const evW=res.positions.map((q,i)=>i<4?30:900);evW[11]=300;evW[17]=300;const n={evW,ev2W:evW.map(v=>v-10),bU:res.plies.map((q,i)=>E._moveU(E.getLegal(res.positions[i])[0])),aU:new Array(N).fill(null)};
  return {pgn,res,N,n,k:E.evalCacheKeyOf(res.plies,''),store:{ct_pool:'3',ct_bril_reset_v1:'1',ct_evalcache:{[E.evalCacheKeyOf(res.plies,'')]:{...n,pvU:new Array(N+1).fill(null),thU:{},det:1,at:1766400000000}}}};})();
// in the page, from before its own scripts: every review the app puts up, what the title's line said while one was looked at, every write of his cards, his tallies and his stored
// reviews, and every position sent to an engine with how many lines that engine gives (three: the line cards' own, which reads the board; gate 448 says why)
function watchOld(){const W=window;W.__rv=[];W.__run=[];W.__wr=[];W.__ask=[];let cur;const now=()=>Math.round(performance.now());
  try{Object.defineProperty(W,'__ctReview',{configurable:true,get(){return cur;},set(v){cur=v;try{W.__rv.push({at:now(),path:v&&v.engine?v.engine.path:null,again:v&&v.again?JSON.parse(JSON.stringify(v.again)):null,labels:v&&v.analysis?v.analysis.map(a=>(a&&a.cls&&a.cls.label)||null):[],counts:v&&v.summary?JSON.parse(JSON.stringify({w:v.summary.w.counts,b:v.summary.b.counts})):null});}catch(e){}}});}catch(e){}
  const si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,val){try{if(k==='ct_mymistakes'||k==='ct_gamestats')W.__wr.push({at:now(),k,v:String(val)});}catch(e){}return si.apply(this,arguments);};
  const RW=W.Worker;if(RW){let n=0;const K=function(u,o){const w=new RW(u,o);if(!/stockfish/i.test(String(u)))return w;const id=++n;let lines=0;const pm=w.postMessage.bind(w);
      w.postMessage=function(m){try{const t=String(m),v=/^setoption name MultiPV value (\d+)/.exec(t);if(v)lines=+v[1];if(/^position fen /.test(t))W.__ask.push({at:now(),w:id,lines});}catch(e){}return pm.apply(null,arguments);};return w;};K.prototype=RW.prototype;W.Worker=K;}
  setInterval(()=>{try{const e=document.querySelector('[data-ct="rev-again-run"]');if(!e||!(e.getBoundingClientRect().width>0))return;const g=document.createRange();g.selectNodeContents(e);const q=[...g.getClientRects()].filter(x=>x.width>0),c=document.querySelector('[data-ct="sum-coach"]'),t=document.querySelector('[data-ct="rev-summary-top"]');
    W.__run.push({at:now(),t:(e.textContent||'').trim(),lines:new Set(q.map(x=>Math.round(x.top))).size,left:Math.min(...q.map(x=>x.left)),right:Math.max(...q.map(x=>x.right)),w:innerWidth,font:parseFloat(getComputedStyle(e).fontSize),coach:c?Math.round(c.getBoundingClientRect().top*10)/10:null,top:t?Math.round(t.getBoundingClientRect().height*10)/10:null});}catch(e){}},50);}
const readOld=(b)=>b.page.evaluate((O)=>{const T=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null,J=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};
  const box=(e)=>{if(!e)return null;const r=e.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const q=[...g.getClientRects()].filter(x=>x.width>0);
    return {l:r.left,r:r.right,b:r.bottom,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,lines:new Set(q.map(x=>Math.round(x.top))).size,inkL:Math.min(...q.map(x=>x.left)),inkR:Math.max(...q.map(x=>x.right)),inkB:Math.max(...q.map(x=>x.bottom)),font:parseFloat(getComputedStyle(e).fontSize),sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight};};
  const line=document.querySelector('[data-ct="rev-again"]'),co=document.querySelector('[data-ct="sum-coach"]'),tp=document.querySelector('[data-ct="rev-summary-top"]'),cells={};
  for(const r of document.querySelectorAll('[data-ct="grade-row"]')){const d=r.querySelector('[data-ct="sum-dot"]');if(d)cells[d.getAttribute('data-grade')]=[...r.querySelectorAll('button')].map(x=>+T(x)||0);}
  const E=J('ct_evalcache')||{},M=J('ct_mymistakes')||[],G=J('ct_gamestats')||{},wr=(k)=>(window.__wr||[]).filter(x=>x.k===k).map(x=>{try{return JSON.parse(x.v);}catch(e){return null;}}).filter(Boolean);
  return {rv:window.__rv||[],run:window.__run||[],ask:window.__ask||[],line:T(line),lineBox:box(line),names:line?+line.getAttribute('data-names'):null,w:innerWidth,coach:co?Math.round(co.getBoundingClientRect().top*10)/10:null,top:tp?Math.round(tp.getBoundingClientRect().height*10)/10:null,
    head:[...document.querySelectorAll('[data-ct="grade-head"] span')].map(T).filter(Boolean),cells,ag:(E[O.k]&&E[O.k].ag)||null,cards:M.map(c=>c.fen+'|'+(c.played||'')+'|'+c.label),tally:G[O.gk]||null,
    cardWrites:wr('ct_mymistakes').map(a=>Array.isArray(a)&&a.some(c=>c&&c.fen+'|'+(c.played||'')===O.cardKey)),tallyWrites:wr('ct_gamestats').map(a=>a[O.gk]).filter(t=>t&&t.src==='review').map(t=>t.mist)};},{k:OLD.k,gk:OLD.gk,cardKey:OLD.cardKey});

L.run(async()=>{
  const cutPgn='[White "Hamppe"]\n[Black "Meitner"]\n\n'+A.plies.slice(0,B6+1).map((p,i)=>(i%2?'':(i/2+1)+'. ')+p.san).join(' ')+' *';
  if(GEOS.includes('node')){
    const r=cut(A,B6+1),one=E.getLegal(r.positions[B6+1]);
    const lv=FX.audit.levels.map(l=>({l,n:nums(l,B6+1)})),was=lv.map(x=>label(grades(r,x.n,null).g[B6]));
    L.say(A.plies[B6].san==='b6+'&&one.length===1&&E._moveU(one[0])==='c5b5'&&lv.length>=3&&SLIP.includes(was[0])&&SLIP.includes(was[1]),'TC-RV73a node PRECONDITION cut at 14...b6+ White has one legal move, 15.Kb5, and without the look the last move reads '+lv.map((x,i)=>x.l.name+' "'+was[i]+'"').join(', '));
    // ── b. every depth ──
    for(const {l,n} of lv){const a=await steps(r,n,l.evW[B6+2],null),q=grades(r,n,a.ag),o=grades(r,n,null),g=q.g[B6],moved=q.g.map((x,i)=>label(x)===label(o.g[i])?null:i).filter(i=>i!==null&&i!==B6);
      L.say(GOOD.includes(label(g))&&!g.bestSan&&q.X.P[B6].b==='b7b6'&&moved.length===0,'TC-RV73b node '+l.name+': as the last move 14...b6+ is "'+label(g)+'" and the best move, on the score past 15.Kb5 ('+(l.evW[B6+2]/100).toFixed(2)+'; '+(l.evW[B6+1]/100).toFixed(2)+' without the look), and no other grade changes',{asked:a.asked.map(x=>[x.p,x.own,x.past]),moved});}
    // ── c. what is asked, over every cut of the two games at Quick ──
    {let cuts=0,forced=0,right=0;const bad=[];for(const [res,l] of [[A,FX.audit.levels[0]],[H,HIS]])for(let n=1;n<=res.plies.length;n++){const x=cut(res,n);if(E.revOver(x.positions[n]))continue;cuts++;const lone=E.getLegal(x.positions[n]).length===1,a=await steps(x,nums(l,n),0,null),own=a.asked.filter(q=>q.own);
        let past=null;if(lone){let g=x.positions[n];past=[];for(let k=0;k<8;k++){const m=E.getLegal(g);if(m.length!==1)break;const y=E.makeMove(g,m[0]);if(E.revOver(y))break;past.push(E._moveU(m[0]));g=y;}}
        if(lone&&past.length)forced++;const ok=lone&&past.length?own.length===1&&own[0].p===n&&own[0].past.join()===past.join()&&!!a.ag.e:own.length===0&&!a.ag.e;if(ok)right++;else if(bad.length<5)bad.push({n,lone,own});}
      L.say(cuts>100&&forced>=3&&right===cuts,'TC-RV73c node over the '+cuts+' points of the two games the look past the end is asked at the '+forced+' that leave one legal move, once each, and at no other ('+right+' right)',bad);}
    // ── d. his 42...Qg3+ as the last move so far ──
    {const x=cut(H,HISM+1),n=nums(HIS,HISM+1),ans=HIS.ag.p[HISM+1],o=label(grades(x,n,null).g[HISM]);const back=await steps(x,n,null,ans&&ans[0]),stay=await steps(x,n,null,n.evW[HISM+1]),none=await steps(x,n,null,null);const of=(a)=>label(grades(x,n,a.ag).g[HISM]);
      L.say(H.plies[HISM].san==='Qg3+'&&o==='Mistake'&&back.asked.filter(q=>!q.own).some(q=>q.p===HISM+1)&&back.asked.filter(q=>q.p===HISM+1).length===1,'TC-RV73d node PRECONDITION his 42...Qg3+ as the last move so far is a "'+o+'" on the first numbers, and the score after it is asked again, once',back.asked.map(q=>[q.p,q.own]));
      L.say(GOOD.includes(of(back))&&back.ag.i.includes(HISM),'TC-RV73d node on the deeper answer his own review stored it is "'+of(back)+'"',back.ag.i);
      L.say(of(stay)==='Mistake'&&of(none)==='Mistake','TC-RV73d node and it stays a Mistake where the deeper score stands ("'+of(stay)+'") or the search did not finish ("'+of(none)+'")');}
    // ── e. what is not ──
    {let slips=0,askd=0;for(const [res,l] of [[A,FX.audit.levels[0]],[H,HIS]])for(let n=2;n<=res.plies.length;n++){const x=cut(res,n),m=nums(l,n),X=E.revPairs(x,m,null),g=E.revGradePly(x,X,n-1,false,null),s=x.positions[n-1].turn==='w'?1:-1;if(X.over||!SLIP.includes(label(g))||(g.loss||0)<150||X.F[n-1]||s*X.ev[n-1]>=150)continue;slips++;if(E.revAgainAsk(x,X,(i)=>E.revGradePly(x,X,i,false,null)).p.includes(n))askd++;}
      const mate=play('1. f3 e5 2. g4 Qh4# 0-1'),loyd=play('1. e3 a5 2. Qh5 Ra6 3. Qxa5 h5 4. h4 Rah6 5. Qxc7 f6 6. Qxd7+ Kf7 7. Qxb7 Qd3 8. Qxb8 Qh7 9. Qxc8 Kg6 10. Qe6 1/2-1/2');
      const m1=await steps(mate,{evW:[0,-60,-50,-99900,-99950],ev2W:[0,0,0,0,0],bU:['e2e4','e7e5','e2e4','d8h4'],aU:[null,null,null,null]},0,0),N=loyd.plies.length,m2=await steps(loyd,{evW:new Array(N).fill(900).concat([0]),ev2W:new Array(N+1).fill(880),bU:new Array(N).fill('a2a3'),aU:new Array(N).fill(null)},0,0);
      L.say(slips>5&&askd===0&&mate.ok&&loyd.ok&&N===19&&E.revOver(loyd.positions[N])&&m1.asked.length===0&&m2.asked.length===0,'TC-RV73e node none of these is asked: the '+slips+' cuts of the two games that end on a big slip by a side that was not ahead ('+askd+' asked), a game that ended in mate, a queen up and stalemate',{mate:m1.asked,stalemate:m2.asked});}
    // ── f. the server's review of the cut game, by a stand-in engine that knows these numbers ──
    {const RUN=require('../../functions/review-run.js'),C=require('../../functions/review-core.gen.js');
      for(const l of FX.audit.levels.filter(q=>q.evW.slice(0,B6+3).every(num))){const at={};for(let i=0;i<=B6+2;i++)at[C.toFEN(A.positions[i])]={cp:l.evW[i],pv:(l.pvU&&l.pvU[i])||[l.bU[i]||'a2a3']};const log=[];let fn=null,cur=null;
        const eng={onLine:(f)=>{fn=f;},send:(c)=>{if(/^isready/.test(c))setTimeout(()=>fn('readyok'),0);else if(/^position fen /.test(c))cur=c.slice(13);else if(/^go /.test(c)){const f=cur,k=at[f],dp=+/depth (\d+)/.exec(c)[1];log.push([f,dp,/nodes/.test(c)]);setTimeout(()=>{const s=f.split(' ')[1]==='w'?1:-1,v=k?s*k.cp:0;fn('info depth '+dp+' multipv 1 score '+(Math.abs(v)>=90000?'mate '+(v>0?1:-1)*Math.max(1,Math.round((100000-Math.abs(v))/100)):'cp '+v)+' nodes 10 pv '+(k?k.pv:['0000']).join(' '));fn('bestmove '+(k?k.pv[0]:'0000'));},0);}},quit(){}};
        const o=await RUN.runReview(eng,cutPgn,l.lv),past=C.toFEN(A.positions[B6+2]),n=log.filter(x=>x[0].split(' ').slice(0,4).join(' ')===past.split(' ').slice(0,4).join(' '));
        L.say(GOOD.includes(o.grades[B6])&&!!o.entry.ag&&Array.isArray(o.entry.ag.e)&&n.length===1&&n[0][1]===16+[0,2,4,6][l.lv]&&!n[0][2],'TC-RV73f node '+l.name+': the server\'s review of the cut game searches past 15.Kb5 once, at depth '+(n[0]&&n[0][1])+', and grades 14...b6+ "'+o.grades[B6]+'"',{e:o.entry.ag&&o.entry.ag.e,searches:log.length});}}
    // ── i. what a review he already has owes, on its own numbers ──
    {const of=(r,n,ag)=>{const X=E.revPairs(r,n,ag||null);return E.revOwes(r,X,(i)=>E.revGradePly(r,X,i,false,null));},c=cut(A,B6+1),q=FX.audit.levels[0],his=of(OLD.res,nums(HIS,OLD.N)),end=of(c,nums(q,B6+1)),kept=of(c,nums(q,B6+1),{i:[],p:{},e:[q.evW[B6+2],['c5b5']]});
      const oc=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')).ct_evalcache,oe=oc[Object.keys(oc)[0]],O=play(R.PGN_OPERA),op=of(O,{evW:oe.evW,ev2W:oe.ev2W,bU:oe.bU,aU:oe.aU});
      L.say(his===3&&end===1&&kept===0&&op===0&&oe.evW.length===O.plies.length+1&&E.revOver(O.positions[O.plies.length]),'TC-RV73i node on its own numbers a stored review of his game owes '+his+' searches (its three doubtful scores), the game cut at 14...b6+ owes '+end+' (past 15.Kb5; '+kept+' once that is kept), and the Opera game\'s, which ends in mate, '+op,{his,end,kept,op});}
    // ── j. the line ──
    {const lab=(ag)=>{const X=E.revPairs(OLD.res,nums(HIS,OLD.N),ag);return OLD.res.plies.map((p,i)=>label(E.revGradePly(OLD.res,X,i,true,null)));},was=lab(null),now=lab(HIS.ag),mB=E.revMoved(OLD.res,was,now,0,'b'),mW=E.revMoved(OLD.res,was,now,0,'w'),m0=E.revMoved(OLD.res,was,now,0,null),t=E.revAgainTxt(mB);
      L.say(mB.length===2&&t==='42...Qg3+ is Excellent, not a Mistake, and 43.Qg2 is a Mistake, not a Blunder.'&&mW[0].san==='Qg2'&&mW[1].san==='Qg3+'&&m0[0].san==='Qg3+','TC-RV73j node on the answers his own review stored, the line reads "Looked again: '+t+'": his move first (43.Qg2 first had he been White), both by name',{mB,first:[mW[0].san,m0[0].san]});
      const more=mB.concat([{i:90,no:46,san:'Kf2',side:'w',from:'Mistake',to:'Inaccuracy'},{i:91,no:46,san:'Rd1',side:'b',from:'Inaccuracy',to:'Good'}]),A='42...Qg3+ is Excellent, not a Mistake',B='43.Qg2 is a Mistake, not a Blunder';
      L.say(E.revAgainTxt(mB.slice(0,1))===A+'.'&&E.revAgainTxt(more.slice(0,3))===A+', '+B+', and 1 more.'&&E.revAgainTxt(more)===A+', '+B+', and 2 more.'&&E.revAgainTxt(more,9)===E.revAgainTxt(more)&&E.revAgainTxt([{i:1,no:9,san:'Nd4',side:'w',from:'Mistake',to:'Inaccuracy'}])==='9.Nd4 is an Inaccuracy, not a Mistake.'&&E.revAgainTxt([])===''&&E.revMoved(OLD.res,was,was,0,'b').length===0,'TC-RV73j node one move is one sentence ("'+E.revAgainTxt(mB.slice(0,1))+'"), never more than two are named and the rest are counted ("'+E.revAgainTxt(more)+'"), and where no grade changed there is no line',E.revAgainTxt(more.slice(0,3)));
      L.say(E.revAgainTxt(mB,1)===A+', and 1 more.'&&E.revAgainTxt(more,1)===A+', and 3 more.'&&E.revAgainTxt(mB.slice(0,1),1)===A+'.'&&E.revAgainTxt(more,0)==='4 moves read better.'&&E.revAgainTxt(mB.slice(0,1),0)==='1 move reads better.','TC-RV73j node where two names do not fit it names one and counts the others ("'+E.revAgainTxt(more,1)+'"), and where one does not fit, none ("'+E.revAgainTxt(more,0)+'")',[E.revAgainTxt(mB,1),E.revAgainTxt(mB.slice(0,1),0)]);
      const theirs=E.revMoved(OLD.res,was,was.map((v,i)=>i===HISM+1?now[i]:v),0,'b');
      L.say(theirs.length===1&&theirs[0].side==='w'&&E.revAgainTxt(theirs)===B+'.','TC-RV73j node and when only the other side\'s grade changed, the line names theirs ("Looked again: '+E.revAgainTxt(theirs)+'")',theirs);}
    // ── k. his saved cards ──
    {const fen=E.toFEN(OLD.res.positions[HISM]),mine={fen,uci:'g1h1',label:'Mistake',played:'Qg3+',ts:5,last:null,practisedAt:7,again:{at:9,day:3,due:8},why:'old words'},oth=OLD.other,blun={fen:'8/8/8/8/8/5k2/8/5K2 w - - 0 1',uci:'f1e1',label:'Blunder',played:'Kg1',ts:6,last:{fr:1,fc:1,tr:2,tc:2},again:{at:1,day:2,due:6},why:'was a blunder'};
      const list=[mine,oth,blun],bk=blun.fen+'|Kg1',a=E.mistakesFollow(list,[fen+'|Qg3+'],{}),b=E.mistakesFollow(list,[],{[bk]:{fen:blun.fen,uci:'f1g1',label:'Mistake',played:'Kg1',ts:99,last:null,why:'new words',wc:{g:'Mistake',drop:12,v:1,src:'review'}}});
      L.say(a.length===2&&a[0]===oth&&a[1]===blun,'TC-RV73k node the card of a move that is no slip any more leaves the drill, and the two others are the cards they were ('+a.length+' of '+list.length+' left)',a.map(c=>c.played));
      L.say(b.length===3&&b[0]===mine&&b[1]===oth&&b[2].label==='Mistake'&&b[2].uci==='f1g1'&&b[2].why==='new words'&&!!b[2].wc&&b[2].ts===6&&JSON.stringify(b[2].again)===JSON.stringify(blun.again)&&JSON.stringify(b[2].last)===JSON.stringify(blun.last),'TC-RV73k node a card whose move is still a Mistake takes the new grade, better move and words ("'+b[2].label+'", '+b[2].uci+', "'+b[2].why+'") and keeps when it was saved and its wait',b[2]);
      L.say(E.mistakesFollow(list,['nobody|Qg3+',fen+'|Qg2'],{[bk]:{...blun}})===list&&E.mistakesFollow(list,[],{})===list,'TC-RV73k node and where the look changed none of his cards the list is the list it was (the same square\'s other move is another card)');}
    // ── l. only a milder grade ──
    {const r=cut(A,B6+1),q=FX.audit.levels[0],n=nums(q,B6+1),A0=E.revPairs(r,n,null),was=r.plies.map((p,i)=>label(E.revGradePly(r,A0,i,true,null)));
      const past=(v)=>{const B=E.revPairs(r,n,{i:[],p:{},e:[v,['c5b5']]});return {keep:E.revEndKeeps(A0,B,was,(j)=>E.revGradePly(r,B,j,true,null)),now:label(E.revGradePly(r,B,B6,true,null))};},good=past(q.evW[B6+2]),bad=past(q.evW[B6]+900),same=past(q.evW[B6+1]);
      L.say(SLIP.includes(was[B6])&&good.keep&&GOOD.includes(good.now)&&!bad.keep&&E.revWorse(was[B6],bad.now)&&same.keep&&same.now===was[B6],'TC-RV73l node on a review he already has the look past 15.Kb5 is kept where 14...b6+ reads better for it ("'+was[B6]+'" to "'+good.now+'"), and not where it would read worse ("'+bad.now+'")',{good,bad,same});
      const lad=[['Good','Inaccuracy',true],['Inaccuracy','Good',false],['Mistake','Blunder',true],['Blunder','Mistake',false],['Mistake','Mistake',false],['Best','Excellent',true],['Miss','Mistake',true],['Forced','Blunder',false],['Great','Brilliant',false]];
      L.say(lad.every(([a,b,w])=>E.revWorse(a,b)===w),'TC-RV73l node worse means lower on the grades\' own ladder, and a forced move is neither ('+lad.filter(x=>x[2]).map(x=>x[0]+' to '+x[1]).join(', ')+')',lad.filter(([a,b,w])=>E.revWorse(a,b)!==w));}
  }
  const errs=[];let keep=null;
  const read=async(b,geo,id,what,v)=>{await R.startReview(b);await R.goPly(b,B6+1);await R.gradeSheet(b,true);await b.settle(700);const o=await b.page.evaluate(SEEN,[...L.GRADES,'Forced']);if(process.env.CT_SHOTS)await b.shot('557-rv73-last-move-'+geo).catch(()=>{});await R.gradeSheet(b,false).catch(()=>{});await b.settle(1500);const bar=await b.page.evaluate(()=>{const n=document.querySelector('[data-ct="eval-bar-num"]');return n?(n.innerText||'').trim():null;});
    L.say(!!o.line&&/b6/.test(o.line)&&GOOD.includes(o.label)&&!/bxc6|[Yy]ou are losing|slip/.test((o.words||'')+' '+(o.sheet||'')),'TC-RV73'+id+' '+geo+' '+what+' the last move, 14...b6+, reads "'+o.label+'" and nothing calls it a slip or names a better move ("'+o.words+'")',o);
    L.say(bar!=null&&v&&num(v.after)&&Math.abs(parseFloat(bar.replace('+',''))-v.after)<=0.35,'TC-RV73'+id+' '+geo+' and the score it was graded on ('+(v&&v.after)+') is the bar\'s ('+bar+')',{bar,after:v&&v.after});};
  if(GEOS.includes('kunal761')||GEOS.includes('se')){const geo='kunal761',b=await L.launch({geo,name:'g534-live',store:{ct_pool:'3'}});await b.open();
    try{await R.importPgn(b,cutPgn);const v=await stored(b);keep=v;const q=FX.audit.levels[0];
      L.say(!!v&&v.path!=='cache'&&v.path!=='builtin'&&v.plies===B6+1&&!!v.e&&Array.isArray(v.e.ag&&v.e.ag.e)&&v.e.ag.e[1][0]==='c5b5','TC-RV73g '+geo+' PRECONDITION the game so far was reviewed from nothing (path '+(v&&v.path)+') and its last position read past 15.Kb5 ('+JSON.stringify(v&&v.e&&v.e.ag&&v.e.ag.e&&[v.e.ag.e[0],v.e.ag.e[1].slice(0,4)])+'; the search of that position itself says '+(v&&v.e&&v.e.evW[B6+1])+')',{want:q.evW[B6+1],again:v&&v.again});
      if(GEOS.includes('kunal761'))await read(b,geo,'g','reviewed from nothing',v);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
    }finally{await b.close();}}
  if(GEOS.includes('se')){const geo='320x568';const b=await L.launch({geo:'se',name:'g534-stored',store:{ct_pool:'3',...(keep&&keep.k?{ct_evalcache:{[keep.k]:keep.e}}:{})}});await b.open();
    try{await R.importPgn(b,cutPgn);const v=await stored(b);L.say(!!v&&v.path==='cache','TC-RV73h '+geo+' PRECONDITION that review opens again from what it stored (path '+(v&&v.path)+')',v&&v.again);await read(b,geo,'h','opened again',v);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
    }finally{await b.close();}}
  // ── m..q. a review he already has, opened from his list of games ──
  const oldStory=async(geoKey,geo,whole)=>{const b=await L.launch({geo:geoKey,name:'g534-old-'+geoKey,store:OLD.store});await b.page.addInitScript(watchOld);await b.open();
    try{const X0=E.revPairs(OLD.res,nums(HIS,OLD.N),null),asked=E.revAgainAsk(OLD.res,X0,(i)=>E.revGradePly(OLD.res,X0,i,false,null));
      const openIt=async()=>{await b.page.locator('[data-ct="game-row"] [data-ct="game-opp"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:60000});};
      await b.tile('Review');await b.settle(900);const t0=Date.now();await openIt();const up=Date.now()-t0;
      if(process.env.CT_SHOTS)await b.page.waitForFunction(()=>(window.__run||[]).length>0,null,{timeout:20000}).then(()=>b.shot('557-rv73-checking-again-'+geoKey)).catch(()=>{});
      await b.page.waitForFunction(()=>(window.__rv||[]).some(x=>x.again),null,{timeout:240000}).catch(()=>{});await b.settle(1200);
      const o=await readOld(b),first=o.rv[0]||null,last=o.rv.length>1?o.rv[o.rv.length-1]:null,run=o.run,L0=first?first.labels:[],L1=last?last.labels:[];if(process.env.CT_SHOTS)await b.shot('557-rv73-looked-again-'+geoKey).catch(()=>{});
      const chg=L0.map((v,i)=>v===L1[i]?null:i).filter(i=>i!==null),nm=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.')+OLD.res.plies[i].san;
      // m. PRECONDITION: as it was, at once; then the title says what goes on behind it
      L.say(!!first&&first.path==='cache'&&!first.again&&L0.length===OLD.N&&L0[HISM]==='Mistake'&&asked.i.includes(HISM),'TC-RV73m '+geo+' PRECONDITION the review he already has comes up as it was, from the store (path '+(first&&first.path)+') in '+up+' ms: 42...Qg3+ is a "'+L0[HISM]+'" and no line says otherwise',first&&{path:first.path,again:first.again});
      L.say(run.length>0&&run.every(x=>x.t==='Checking mistakes again'&&x.lines===1&&x.left>=0&&x.right<=x.w&&x.font>=12),'TC-RV73m '+geo+' and behind it the title says "'+(run[0]?run[0].t:'nothing')+'" on one line inside the screen ('+run.length+' readings, '+(run[0]?run[0].font:'-')+' points, '+(run[0]?Math.round(run[0].left)+' to '+Math.round(run[0].right):'-')+' of '+o.w+')',run.slice(0,2));
      L.say(run.length>0&&run.every(x=>x.coach===o.coach&&x.top===o.top)&&o.top===46,'TC-RV73m '+geo+' with the summary under it where it stands without that line (the title row '+o.top+' tall, the coach\'s take at '+o.coach+')',{coach:[...new Set(run.map(x=>x.coach))],top:[...new Set(run.map(x=>x.top))]});
      // n. the grades and the one line
      L.say(!!last&&!!last.again&&last.path==='cache'&&GOOD.includes(L1[HISM])&&chg.includes(HISM),'TC-RV73n '+geo+' then the open review takes the new grades: 42...Qg3+ is "'+L1[HISM]+'" ('+chg.map(i=>nm(i)+' '+L0[i]+' to '+L1[i]).join('; ')+')',last&&last.again);
      L.say(chg.length>0&&chg.every(i=>asked.i.includes(i)&&!E.revWorse(L0[i],L1[i])),'TC-RV73n '+geo+' no move reads worse than before, and only slips beside a doubtful score moved ('+chg.length+' of the '+asked.i.length+' such slips)',{moved:chg,beside:asked.i});
      const want=last?E.revMoved(OLD.res,L0,L1,0,'b'):[],txt='Looked again: '+E.revAgainTxt(want,o.names),B=o.lineBox;
      L.say(!!last&&!!last.again&&JSON.stringify((last.again.moved||[]).map(m=>[m.i,m.from,m.to]))===JSON.stringify(want.map(m=>[m.i,m.from,m.to]))&&want.length>0&&o.names>=1&&(geoKey!=='kunal761'||o.names===Math.min(2,want.length))&&o.line===txt&&/^Looked again: 42\.\.\.Qg3\+ is \w+, not a Mistake/.test(o.line||''),'TC-RV73n '+geo+' and the summary\'s one line says what changed, his own move first, '+o.names+' of '+want.length+' by name: "'+o.line+'"',{want:txt,names:o.names});
      L.say(!!B&&B.l>=0&&B.r<=o.w&&B.inkL>=B.l&&B.inkR<=B.r+.5&&B.inkB<=B.b+.5&&B.font>=12&&B.sw<=B.cw+1&&B.sh<=B.ch+1&&B.lines>=1&&B.lines<=3,'TC-RV73n '+geo+' the line is whole, inside the screen and three lines at the most ('+(B?B.lines+' lines of '+B.font+' points in a box '+B.w+' by '+B.h+', '+Math.round(B.l)+' to '+Math.round(B.r)+' of '+o.w:'no line')+')',B);
      if(whole){
        // o. the counts, the stored tally, his cards
        const G=['Brilliant','Great','Best','Excellent','Good','Inaccuracy','Miss','Mistake','Blunder'],side=(i)=>(i%2?'b':'w'),by=(Lb,sd,g)=>Lb.filter((v,i)=>side(i)===sd&&v===g).length,C0=first&&first.counts,C1=last&&last.counts;
        const follow=!!C0&&!!C1&&['w','b'].every(sd=>G.every(g=>(C1[sd][g]||0)-(C0[sd][g]||0)===by(L1,sd,g)-by(L0,sd,g))),bi=o.head.indexOf('Black'),wi=o.head.indexOf('White'),to=L1[HISM];
        L.say(follow&&C1.b.Mistake===C0.b.Mistake-1&&bi>=0&&wi>=0&&G.every(g=>!o.cells[g]||(o.cells[g][bi]===(C1.b[g]||0)&&o.cells[g][wi]===(C1.w[g]||0)))&&!!o.cells.Mistake&&!!o.cells[to],'TC-RV73o '+geo+' the counts follow, in the review and as the summary paints them: his Mistakes '+(C0&&C0.b.Mistake)+' to '+(C1&&C1.b.Mistake)+', his '+to+' '+(C0&&C0.b[to])+' to '+(C1&&C1.b[to]),{painted:o.cells,head:o.head});
        const tw=o.tallyWrites;L.say(tw.length>=2&&tw[tw.length-1]===tw[0]-1&&!!o.tally&&o.tally.src==='review'&&o.tally.mist===tw[0]-1,'TC-RV73o '+geo+' the stored tally of the game follows (his mistakes '+tw[0]+', then '+tw[tw.length-1]+')',{writes:tw,tally:o.tally});
        L.say(o.cardWrites.some(x=>x===true)&&!o.cards.some(c=>c.indexOf(OLD.cardKey+'|')===0)&&o.cards.some(c=>c.indexOf(OLD.other.fen+'|')===0),'TC-RV73o '+geo+' his saved card of 42...Qg3+ was in the drill after the first opening and has left it; the card of another game is still there ('+o.cards.length+' cards)',{writes:o.cardWrites,cards:o.cards.map(c=>c.split('|').slice(1).join(' '))});
        // p. kept, timed, and never asked again
        const look=o.ask.filter(x=>x.lines!==3),A1=last&&last.again;
        L.say(!!o.ag&&Array.isArray(o.ag.i)&&o.ag.i.includes(HISM)&&asked.p.every(q=>Array.isArray(o.ag.p[q]))&&!!A1&&A1.asked===asked.p.length&&A1.searched===asked.p.length&&A1.ms>0,'TC-RV73p '+geo+' the answers are kept with the review ('+(o.ag?Object.keys(o.ag.p).length:0)+' positions), and the look took '+(A1?(A1.ms/1000).toFixed(1):'-')+' s for '+(A1?A1.searched:'-')+' searches behind a review that was up after '+up+' ms',A1&&{asked:A1.asked,searched:A1.searched,ms:A1.ms});
        L.say(look.length>=asked.p.length,'TC-RV73p '+geo+' PRECONDITION the recorder saw the look ask the review\'s engines ('+look.length+' positions; it owed '+asked.p.length+')',look.length);
        const n0={rv:o.rv.length,run:o.run.length,ask:o.ask.length};await b.tapCt('rev-summary-back');await b.page.locator('[data-ct="game-row"]').first().waitFor({state:'visible',timeout:20000});await b.settle(700);await openIt();
        await b.page.waitForFunction((n)=>(window.__ask||[]).slice(n).some(x=>x.lines===3),n0.ask,{timeout:20000}).catch(()=>{});await b.settle(4000);const o2=await readOld(b),r2=o2.rv.length>n0.rv?o2.rv[o2.rv.length-1]:null,a2=o2.ask.slice(n0.ask);
        L.say(!!r2&&r2.path==='cache'&&!r2.again&&o2.rv.length===n0.rv+1&&r2.labels.join()===L1.join()&&a2.every(x=>x.lines===3)&&o2.run.length===n0.run&&o2.line===null,'TC-RV73p '+geo+' left and opened again: nothing is asked of the review\'s engines ('+a2.filter(x=>x.lines!==3).length+' positions; the line cards\' own read '+a2.filter(x=>x.lines===3).length+'), the title says nothing, no line comes and every grade stands (42...Qg3+ "'+(r2&&r2.labels[HISM])+'")',{reviews:o2.rv.length-n0.rv,title:o2.run.length-n0.run,line:o2.line});}
    }finally{errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));await b.close();}};
  if(GEOS.includes('old'))await oldStory('kunal761','kunal761',true);
  if(GEOS.includes('oldse'))await oldStory('se','320x568',false);
  // ── q. three changes or more: the line is still three lines at the most ──
  const manyStory=async(geoKey,geo)=>{const b=await L.launch({geo:geoKey,name:'g534-many-'+geoKey,store:MANY.store});await b.page.addInitScript(watchOld);await b.open();
    try{await R.importPgn(b,MANY.pgn);await b.page.waitForFunction(()=>(window.__rv||[]).some(x=>x.again),null,{timeout:240000}).catch(()=>{});await b.settle(1200);
      const o=await readOld(b),first=o.rv[0]||null,last=o.rv.length>1?o.rv[o.rv.length-1]:null,L0=first?first.labels:[],L1=last?last.labels:[],want=last?E.revMoved(MANY.res,L0,L1,0,null):[],B=o.lineBox;if(process.env.CT_SHOTS)await b.shot('557-rv73-looked-again-many-'+geoKey).catch(()=>{});
      L.say(!!first&&first.path==='cache'&&!first.again&&!!last&&!!last.again&&want.length>=3&&want.every(m=>!E.revWorse(m.from,m.to)),'TC-RV73q '+geo+' PRECONDITION the made-up review comes up from the store and its look changes '+want.length+' grades, none for the worse ('+want.map(m=>m.no+(m.side==='w'?'.':'...')+m.san+' '+m.from+' to '+m.to).join('; ')+')',last&&last.again&&{asked:last.again.asked,searched:last.again.searched,ms:last.again.ms});
      L.say(want.length>=3&&o.names>=0&&o.names<=2&&o.line==='Looked again: '+E.revAgainTxt(want,o.names)&&(o.names===2?/, and \d+ more\.$/.test(o.line):o.names===1?/, and \d+ more\.$/.test(o.line):/moves read better\.$/.test(o.line)),'TC-RV73q '+geo+' the line names '+o.names+' of the '+want.length+' and counts the rest: "'+o.line+'"',{names:o.names,want:'Looked again: '+E.revAgainTxt(want,2)});
      L.say(!!B&&B.lines>=1&&B.lines<=3&&B.l>=0&&B.r<=o.w&&B.inkL>=B.l&&B.inkR<=B.r+.5&&B.inkB<=B.b+.5&&B.font>=12&&B.sw<=B.cw+1&&B.sh<=B.ch+1,'TC-RV73q '+geo+' and it is three lines at the most, no word cut ('+(B?B.lines+' lines of '+B.font+' points in a box '+B.w+' by '+B.h+', '+Math.round(B.l)+' to '+Math.round(B.r)+' of '+o.w:'no line')+')',B);
    }finally{errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));await b.close();}};
  if(GEOS.includes('many'))await manyStory('kunal761','kunal761');
  if(GEOS.includes('manyse'))await manyStory('se','320x568');
  if(['kunal761','se','old','oldse','many','manyse'].some(g=>GEOS.includes(g)))L.say(errs.length===0,'TC-RV73 zero app errors ('+errs.length+')',errs.slice(0,4));
},'534-the-last-move-gets-the-second-look');
