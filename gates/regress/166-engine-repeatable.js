'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's engine (the same line every time under test), which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it asserts the engine plays the same line every time.
// gates/regress/166-engine-repeatable.js - UNDER TEST THE ENGINE PLAYS THE SAME LINE EVERY TIME; ON A REAL DEVICE IT IS UNCHANGED.
// TC-R228a..f / US-R158. #551 batch 12, jobs/the-engine-plays-the-same-line-every-time-under-test-2026-11-15.
//
// WHY. On one build the engine's line differed between runs: on 15 Nov 2026 gate 21 read 14.Bxe7 Kxe7 15.Bxd7 at the Opera Game's
// ply 25, a legal line its list did not have, and the archived logs show the king recapture nine times. The app's line searches were
// cut by a wall clock ('go movetime 700'), so a busy machine searched less deeply than a quiet one and chose differently. Under test
// (localStorage ct_engdet = '1', which gates/lib.js now seeds on every launch) a timed search is a node-count search on a cleared
// table (chess.jsx, search engDetSearch). This gate proves the two halves of the job's close condition:
//   TC-R228a  real play keeps its normal settings: launched as a device runs it (L.launch engDet:false), the analysis worker is sent
//              'go movetime' and never 'go nodes', and ct_engdet is not set.
//   TC-R228b  under test the same review sends 'go nodes' (never 'go movetime') and clears the table before each line search.
//   TC-R228c  the same position searched in FIVE fresh browsers on a quiet machine gives the same principal variation every time,
//   TC-R228d  and in FIVE more with the machine kept busy beside it (one node process spinning per core, so the search is slowed
//              far more than the one busy core of the overnight runs): the same line again, equal to the quiet one.
//   TC-R228e  and what the player reads is the same: the ply-25 sentence on the review is byte-identical in all ten runs.
// The position is the Opera Game's 13.Rxd7 (ply 25), the ply whose refutation line varied, reached by the review drive. Every timed
// search the worker answered is recorded through a wrapper on window.Worker (installed before the app loads), keyed by FEN, so the
// assertions read the engine's own answers and not the sentence alone.
// CT_G166_RUNS=<n> changes the five (for a quick look); the suite runs five.
// CONTROL-RECORD: 84e3dc8a 2026-12-01 total=20 red=5 scope=trial:73ac47277f42 how=#554 n44, CT_G166_RUNS=2: the review pool searching by the clock ('go movetime 60' for its 'go depth') - both TC-R228g comparison lines red (quiet 81.1/81.8 against 80.5/80.1 and 81.3/83.2 busy; the quiet pair differs too), its precondition green (33/33 pool, none abandoned); TC-R228b, d and e red as well. The fix 20/0 at the same RUNS (trial 3a7aae7925a6)
// CONTROL-RECORD: d76455f2 2026-12-03 total=22 red=4 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990), CT_G166_RUNS=2 - TC-R228a/b reached-ply and TC-R228d/e red (head and why empty in the sheet); the re-key 22/0 on 47c224e35e5c at five runs
const L=require('../lib');const RV=require('../drive/review');const cp=require('child_process');const os=require('os');
const RUNS=Math.max(2,parseInt(process.env.CT_G166_RUNS||'5',10));
const REC=()=>{const W=window.Worker;if(!W||window.__engRec)return;const all=window.__engRec=[];
  window.Worker=function(u,o){const w=new W(u,o);const rec={url:String(u),searches:[],cur:null,cleared:false,fen:null};all.push(rec);const pm=w.postMessage.bind(w);
    w.postMessage=function(m){try{const s=String(m);if(s==='stop'){if(rec.cur)rec.cur.stopped=true;}else if(s==='ucinewgame')rec.cleared=true;else if(s.indexOf('position fen ')===0)rec.fen=s.slice(13);
      else if(s.indexOf('go ')===0){rec.cur={go:s,fen:rec.fen,cleared:rec.cleared,pv:null,best:null,stopped:false};rec.cleared=false;}}catch(e){}return pm(m);};
    w.addEventListener('message',e=>{try{const s=String(e.data);const c=rec.cur;if(!c)return;
      if(/ pv /.test(s)&&!/ multipv [2-9]/.test(s))c.pv=s.split(' pv ')[1];
      else if(s.indexOf('bestmove')===0){c.best=s.split(' ')[1];rec.searches.push(c);rec.cur=null;}}catch(e){}});
    return w;};window.Worker.prototype=W.prototype;};
const whyFull=async(x)=>{try{return await x.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-why-txt"]')||document.querySelector('[data-ct="rev-why"]');if(!e)return '';
  const t=(e.innerText||'').replace(/\s+/g,' ').trim(),m=(e.getAttribute('data-more')||'').trim();return (t&&t!==' '?t:'')+(m?(' '+m):'');});}catch(e){return '';}};
async function oneRun(name,opts){
  const b=await L.launch(L.geoOpts(Object.assign({geo:'kunal761',name,store:{ct_pool:'3'}},opts||{})));await b.ctx.addInitScript(REC);await b.open();
  let ok=true;try{await RV.ensureReview(b,'opera');await RV.startReview(b);await RV.goPly(b,25);await b.settle(2500);}catch(e){ok=false;}
  /* #554 q19 C (65bdd101): on an upright phone the move's grade row (rev-move-line) and its explanation (rev-why-txt / rev-why) are drawn only
     inside the grade sheet the 'why' chip opens (chess.jsx _q19). Opened here, once, after the ply has landed and settled, so the searches the
     run records are the ones the landing made; gradeSheet is called directly rather than keepGradeOpen, so no later step changes state.
     sheet = {q19, up}: a q19 screen whose sheet did not open is a red of its own below, not an empty head. */
  let sheet={q19:false,up:false};
  if(ok){try{sheet.q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));sheet.up=!!(await RV.gradeSheet(b,true));}catch(e){sheet.up=false;}}
  const head=ok?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-move-line"]');return e?(e.innerText||'').split('\n')[0]:'';}):'';
  const why=ok?await whyFull(b):'';
  const eng=await b.page.evaluate(()=>(window.__engRec||[]).map(r=>({url:r.url,searches:r.searches})));
  const det=await b.page.evaluate(()=>{try{return localStorage.getItem('ct_engdet');}catch(e){return 'unreadable';}});
  // #554 TC-R228g: the review itself - every ply's grade and loss, both sides' accuracy, and how the engine computed it (window.__ctReview)
  const rv=await b.page.evaluate(()=>{const r=window.__ctReview;if(!r||!r.analysis)return null;const S=r.summary||{};
    return {n:r.analysis.length,plies:(r.plies||[]).length,grades:r.analysis.map(a=>(a&&a.cls&&a.cls.label)||'-').join(' '),loss:r.analysis.map(a=>a&&a.loss!=null?Math.round(a.loss*1000)/1000:'-').join(','),
      accW:S.w&&S.w.accuracy,accB:S.b&&S.b.accuracy,eng:r.engine?{path:r.engine.path,retried:r.engine.retried,abandoned:r.engine.abandoned,cached:r.engine.cached,depth:r.engine.depth}:null};});
  await b.close();return {ok,head,why,eng,det,rv,sheet};
}
const timed=r=>{const out=[];for(const w of r.eng)for(const s of w.searches)if(!/^go depth /.test(s.go)||/movetime/.test(s.go))out.push(s);return out;};
/* #555 B2z: A SEARCH THE APP STOPPED IS NOT AN ANSWER. The best-lines engine (chess.jsx makeBestLines, 'go nodes' for BEST_LINES_MS) is
   asked for the start position when Review opens at ply 0, and goPly(25) asks it again moments later (startReview settles 600 ms) - its ask() posts 'stop' to the
   running search and its onMsg DISCARDS that search's bestmove (S.next set: start the newer question). On a loaded machine the 1.2M-node
   start-position search had not finished by then, so its cut-short line (d2d4 alone, or e2e4 e7e6) was compared as though it were the
   engine's answer: the #555 final suite's 'rnbqkbnr/... w KQkq - 0 1 differs' red, reproduced on the bundle before b4c65796 as well
   (0512391370cd). A node count makes a search that RUNS TO ITS END repeatable; one stopped by a newer question ends where the clock
   left it, by design. So the comparisons below read only searches with no 'stop' posted while they ran; the stopped ones are counted
   in a note, and TC-R228c's precondition still needs the ply-25 refutation answered in full in every run. */
const answered=r=>timed(r).filter(s=>!s.stopped);
const gos=r=>{const out=[];for(const w of r.eng)for(const s of w.searches)out.push(s.go);return out;};
L.run(async()=>{
  // ── TC-R228f: THE ONE PLACE A TIMED SEARCH IS WRITTEN, ON chess.jsx ITSELF (gates/engine-extract.js; control CT_SRC) ─────────
  {const E=require('../engine-extract');L.note('    chess.jsx read by engine-extract: md5 '+E.SOURCE_MD5);
   const had=Object.prototype.hasOwnProperty.call(globalThis,'localStorage'),prev=globalThis.localStorage;
   try{delete globalThis.localStorage;}catch(e){}const off=E.engDetSearch(700);
   globalThis.localStorage={getItem:k=>k==='ct_engdet'?'0':null};const zero=E.engDetSearch(700);
   globalThis.localStorage={getItem:k=>k==='ct_engdet'?'1':null};const on=E.engDetSearch(700),on300=E.engDetSearch(300),det=E.engDet();
   if(had)globalThis.localStorage=prev;else delete globalThis.localStorage;
   L.say(off==='go movetime 700'&&zero==='go movetime 700','TC-R228f with no ct_engdet (or any value but 1) a timed search is the clock it always was: '+JSON.stringify([off,zero]),{off,zero});
   L.say(det===true&&on==='go nodes '+(700*E.ENGDET_NODES_PER_MS)&&on300==='go nodes '+(300*E.ENGDET_NODES_PER_MS),'TC-R228f with ct_engdet = 1 the same search is a node count, '+E.ENGDET_NODES_PER_MS+' a millisecond: '+JSON.stringify([on,on300]),{on,on300});}
  // ── TC-R228a: REAL PLAY, UNCHANGED ──────────────────────────────────────────────────────────────────────────────────────
  const real=await oneRun('engine-real',{engDet:false});
  const rg=gos(real);const rMt=rg.filter(g=>/^go movetime \d+$/.test(g)).length,rNd=rg.filter(g=>/^go nodes /.test(g)).length;
  L.say(real.ok&&(!real.sheet.q19||real.sheet.up),'TC-R228a PRECONDITION the grade sheet holding the move line and its explanation is open (q19 C, 65bdd101: on an upright phone they are drawn only there; q19 '+real.sheet.q19+')',real.sheet);
  L.say(real.ok&&/Rxd7/.test(real.head),'TC-R228a PRECONDITION the real-device run reached the Opera Game ply 25, 13.Rxd7',{head:real.head});
  L.say(real.det===null,'TC-R228a a real device has no ct_engdet: it reads '+JSON.stringify(real.det),real.det);
  L.say(rMt>0&&rNd===0,'TC-R228a real play keeps its normal settings: the engine was sent '+rMt+" 'go movetime' searches and "+rNd+" 'go nodes' (it must be at least one and zero)",{gos:rg.slice(0,12)});
  // ── TC-R228b..05: UNDER TEST ────────────────────────────────────────────────────────────────────────────────────────────
  const runs=[];for(let k=0;k<RUNS;k++)runs.push(Object.assign({arm:'quiet',k:k+1},await oneRun('engine-quiet-'+(k+1))));
  const ncpu=Math.max(1,os.cpus().length);const spin=[];for(let i=0;i<ncpu;i++)spin.push(cp.spawn(process.execPath,['-e','for(;;){}'],{stdio:'ignore'}));
  L.note('    busy arm: '+ncpu+' spinning node processes beside the browser (one per core)');
  try{for(let k=0;k<RUNS;k++)runs.push(Object.assign({arm:'busy',k:k+1},await oneRun('engine-busy-'+(k+1))));}finally{spin.forEach(p=>{try{p.kill('SIGKILL');}catch(e){}});}
  L.say(runs.every(r=>r.ok&&(!r.sheet.q19||r.sheet.up)),'TC-R228b PRECONDITION in every test run the grade sheet is open where q19 C draws the move line there ('+runs.filter(r=>r.sheet.up).length+' of '+runs.length+' open)',{sheets:runs.map(r=>r.sheet)});
  const reached=runs.filter(r=>r.ok&&/Rxd7/.test(r.head));
  L.say(reached.length===runs.length,'TC-R228b PRECONDITION every test run ('+runs.length+') reached ply 25, 13.Rxd7: '+reached.length,{heads:runs.map(r=>r.head)});
  const tNd=runs.map(r=>gos(r).filter(g=>/^go nodes \d+$/.test(g)).length),tMt=runs.map(r=>gos(r).filter(g=>/movetime/.test(g)).length);
  L.say(tNd.every(n=>n>0)&&tMt.every(n=>n===0),"TC-R228b under test every run sent 'go nodes' searches ("+tNd.join(',')+") and no search with a clock ("+tMt.join(',')+')',{nodes:tNd,movetime:tMt});
  // the analysis worker is the one that answers 'go nodes' line searches; each of them must have had the table cleared before it
  const unclear=runs.map(r=>timed(r).filter(s=>/^go nodes /.test(s.go)&&!s.cleared).length);
  L.say(unclear.every(n=>n===0),'TC-R228b and every node-count search had its table cleared first (searches without a ucinewgame before them, per run: '+unclear.join(',')+')',{unclear});
  // the ply-25 refutation search: the FEN searched with 'go nodes' whose answered line starts with the bishop taking on e7 (g5e7)
  // every timed search, whatever its command: under test they are all 'go nodes' (TC-R228b), and on a copy that keeps the clock the
  // same comparison is what shows the lines drifting, rather than finding nothing to compare
  L.note('    searches stopped by a newer question and so not compared, per run: '+runs.map(r=>timed(r).filter(s=>s.stopped).map(s=>s.fen.split(' ')[0]===('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR')?'start':s.fen.slice(0,12)).join('+')||'0').join(', '));
  const byFen=runs.map(r=>{const m={};for(const s of answered(r))if(s.fen){(m[s.fen]=m[s.fen]||[]).push((s.pv||s.best||'').trim());}return m;});
  const common=Object.keys(byFen[0]||{}).filter(f=>byFen.every(m=>m[f]));
  const target=common.find(f=>byFen[0][f].some(pv=>/^g5e7\b/.test(pv)));
  L.say(!!target,'TC-R228c PRECONDITION the refutation search of ply 25 (a timed search answered with g5e7, Bxe7) was found in all '+runs.length+' runs; '+common.length+' positions were searched in every run',{target,common:common.length});
  const quiet=runs.filter(r=>r.arm==='quiet'),busy=runs.filter(r=>r.arm==='busy');
  const lineOf=(r)=>{const m=byFen[runs.indexOf(r)];return target&&m[target]?m[target][m[target].length-1]:null;};
  const ql=quiet.map(lineOf),bl=busy.map(lineOf);
  L.say(!!target&&ql.every(x=>x&&x===ql[0]),'TC-R228c quiet machine: the same position searched in '+quiet.length+' fresh browsers gives the same line every time ('+(ql[0]||'').split(' ').slice(0,6).join(' ')+' ...; '+new Set(ql).size+' distinct)',{lines:ql.map(x=>(x||'').split(' ').slice(0,8).join(' '))});
  L.say(!!target&&bl.every(x=>x&&x===ql[0]),'TC-R228d busy machine ('+ncpu+' cores spinning): the same line again in all '+busy.length+', equal to the quiet one ('+new Set(bl).size+' distinct; equal to quiet: '+bl.filter(x=>x===ql[0]).length+')',{lines:bl.map(x=>(x||'').split(' ').slice(0,8).join(' '))});
  // every position searched in every run, not only ply 25: the whole set of answers is one function of the position
  const diverge=common.filter(f=>new Set(byFen.map(m=>m[f][m[f].length-1])).size>1);
  L.say(common.length>0&&diverge.length===0,'TC-R228d and every one of the '+common.length+' positions given a timed search in all '+runs.length+' runs got one answer ('+diverge.length+' differ)',{diverge:diverge.slice(0,3)});
  const whys=runs.map(r=>r.why);
  L.say(/If \.\.\.Nxd7, 14\.Bxe7/.test(whys[0]||''),'TC-R228e PRECONDITION the ply-25 sentence carries its refutation: '+JSON.stringify((whys[0]||'').slice(0,90)),{why:whys[0]});
  L.say(whys.every(w=>w===whys[0]),'TC-R228e what the player reads is the same: the ply-25 sentence is byte-identical in all '+runs.length+' runs ('+new Set(whys).size+' distinct)',{distinct:[...new Set(whys)].map(w=>w.slice(0,120))});
  L.say(runs.every(r=>r.det==='1'),'TC-R228b every test run had ct_engdet = 1 seeded by the harness',runs.map(r=>r.det));
  // ── TC-R228g [#554, jobs/under-concurrent-load-a-review-table-group-is-abandoned-and-three-plies-and-an-accuracy-differ-2026-11-07]:
  // THE REVIEW ITSELF IS THE SAME UNDER LOAD. #549's run notes measured a table group abandoned under concurrent load and three plies
  // plus White's accuracy (67.3 v 67.9) differing. #550 made an abandoned group stop the review instead (gate 110); what no gate in the
  // ordinary suite asserted is that two reviews of one game, quiet and busy, are EQUAL. Every run above is a full fresh review of the
  // Opera Game, so this compares them whole: each ply's grade and loss, and both accuracies, with no search abandoned in any run.
  const rvs=runs.map(r=>r.rv);
  L.say(rvs.every(v=>v&&v.eng&&v.eng.path==='pool'&&v.eng.cached===false&&v.n===v.plies&&v.n===33),'TC-R228g PRECONDITION every run ('+runs.length+') computed a fresh review on the worker pool with every one of the Opera Game\'s 33 plies graded: '+rvs.map(v=>v&&v.eng?v.eng.path+(v.eng.cached?'/cached':'')+' '+v.n+'/'+v.plies:'none').join(','),{eng:rvs.map(v=>v&&v.eng)});
  L.say(rvs.every(v=>v&&v.eng&&v.eng.abandoned===0),'TC-R228g no search was abandoned in any run, quiet or busy (abandoned per run: '+rvs.map(v=>v&&v.eng?v.eng.abandoned:'?').join(',')+'; retried: '+rvs.map(v=>v&&v.eng?v.eng.retried:'?').join(',')+')',{eng:rvs.map(v=>v&&v.eng)});
  const r0=rvs[0]||{};const same=(v)=>!!v&&v.grades===r0.grades&&v.loss===r0.loss&&v.accW===r0.accW&&v.accB===r0.accB;
  L.say(!!r0.grades&&rvs.filter((v,i)=>runs[i].arm==='quiet').every(same),'TC-R228g quiet machine: all '+quiet.length+' reviews are the same review - every grade and loss, White '+r0.accW+' and Black '+r0.accB,{quiet:rvs.filter((v,i)=>runs[i].arm==='quiet').map(v=>v&&[v.accW,v.accB,v.grades])});
  L.say(!!r0.grades&&rvs.filter((v,i)=>runs[i].arm==='busy').every(same),'TC-R228g busy machine ('+ncpu+' cores spinning): all '+busy.length+' reviews equal the quiet one - accuracies '+rvs.filter((v,i)=>runs[i].arm==='busy').map(v=>v?v.accW+'/'+v.accB:'?').join(' ')+', '+rvs.filter((v,i)=>runs[i].arm==='busy'&&!same(v)).length+' differ',{busy:rvs.filter((v,i)=>runs[i].arm==='busy').map(v=>v&&[v.accW,v.accB,v.grades,v.loss])});
},'166-engine-repeatable');
