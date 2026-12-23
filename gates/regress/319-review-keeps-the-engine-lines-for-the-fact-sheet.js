'use strict';
// gates/regress/319-review-keeps-the-engine-lines-for-the-fact-sheet.js - THE REVIEW KEEPS THE ENGINE'S LINES, SO THE FACT SHEET IS THE
// APP'S OWN. US-R129 / TC-R575a..f.
//
// WHY [#555 seat B2: jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04, step (2) in the app]. Gate 318
// holds the sentences to the engine facts with the facts recorded in node. This gate holds THE APP to producing those facts itself: a fresh
// review of one of his games (183973696270, the 17.Nd4 / 18.Kd2 game of gate 318) keeps every position's best line (pvU, from the same
// search that gives the evaluation, no extra search), searches the null-move threat after each slip's reply once (thU), caches both with
// the evaluations, and puts the sheet on each graded row (a.fx, factSheet) - so the Review line says the engine's mate and the engine's
// threat on his phone, not only in node.
//  TC-R575a the review's cache entry holds pvU (one line per position, N+1) and thU (each with the reply, a line and a score).
//  TC-R575b every graded row whose two positions have a line carries a fact sheet (a.fx) whose best move is the review's best move.
//  TC-R575c every slip with a threat search has it relative to the reply the review names (thU.rep is bU[i+1] or the reply played).
//  TC-R575d at 18.Kd2 (ply 35) the Review line says the mate the engine's score holds ('mate in N', N from evW[35]).
//  TC-R575e at 17.Nd4 (ply 33) the Review line names the engine's threat: 'threatening mate' when thU's score is a mate.
//  TC-R575f no Review line over the game names a threat that is not thU's first move (read off the screen at every slip).
//  TC-R575g..i (step 6) the same review cached as an OLDER build left it (no pvU, no thU) and opened again: the cache path re-checks it - the
//           lines around every slip and the threats are searched and cached - every slip carries a sheet, and 18.Kd2 says the engine's mate.
// Runs at the geometry CT_G319_GEO names (default kunal761); the pairs file runs it at kunal761 and w320h568. Takes about 2 minutes (one
// fresh review at pool 3, the analysis share off so nothing is seeded).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #555 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it reads the engine lines the pooled review stored, and whether the sfEval1 or built-in path keeps them for the fact sheet is not measured anywhere.
// CONTROL-RECORD: bc118ac9 2026-12-08 total=22 red=18 scope=trial:ce361ad79a26 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04--555-part2.json, run at base 77fac3c0; the real tree bundle acac6ddf1e5f passed every checked line): break pool-drops-the-line, the pool worker's message no longer carries the principal variation, so the review keeps no lines and no row gets a sheet - red: TC-R575a, TC-R575b, TC-R575c, TC-R575d, TC-R575e, TC-R575f
// CONTROL-RECORD: bc118ac9 2026-12-08 total=22 red=8 scope=trial:6b78336dc623 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04--555-part2.json, run at base 77fac3c0; the real tree bundle acac6ddf1e5f passed every checked line): break no-threat-search, the null-move threat search after each slip is skipped, so the sheet has no threat and 17.Nd4 names none - red: TC-R575a, TC-R575c, TC-R575e, TC-R575f
// CONTROL-RECORD: bc118ac9 2026-12-08 total=22 red=12 scope=trial:c123cd209e68 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04--555-part2.json, run at base 77fac3c0; the real tree bundle acac6ddf1e5f passed every checked line): break no-sheet-on-rows, the lines are kept but the sheet is never put on the graded rows, so the ladder falls back to the board rungs (18.Kd2's mate in three goes unsaid) - red: TC-R575b, TC-R575d, TC-R575e, TC-R575f, TC-R575h, TC-R575i
// CONTROL-RECORD: bc118ac9 2026-12-08 total=22 red=6 scope=trial:a7c47b1e3865 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04--555-part2.json, run at base 77fac3c0; the real tree bundle acac6ddf1e5f passed every checked line): break old-cache-not-rechecked, step 6 undone: a review cached by an older build (no engine lines) is opened as it was, so its rows carry no sheet and 18.Kd2's mate in three goes unsaid - red: TC-R575g, TC-R575h, TC-R575i
// CONTROL-RECORD: 1fae874f 2026-12-08 total=23 red=6 scope=trial:73152115d8c8 how=#555 B1 (jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21) second column, engineFail 'pool': a trial bundle of the #555 tree (src 4e4bc881fed2 plus one line) whose single-worker fallback drops the engine lines (pvU nulled after the analysis-worker block) - red: the fallback column's TC-R575a, TC-R575b, TC-R575c, TC-R575d, TC-R575e, TC-R575f; the pooled column, the ROUTE lines and the cache re-check (g..i, which re-searches the lines) green. The unmutated tree reads 23/0 (base bundle b27a22462f41)
const L=require('../lib');const RV=require('../drive/review');const E=require('../engine-extract');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const GAMES=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const PGN=GAMES.find(g=>/183973696270/.test(g));
const GEO=process.env.CT_G319_GEO||'kunal761';
const uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
L.run(async()=>{
 // TWO COLUMNS [#555 B1; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]:
 // the pooled review (FAIL null) and the single-worker fallback, engineFail 'pool' (the pool has no live worker, so the review is sfEval1 on the
 // analysis worker). Each column asserts its own route was taken: pooled engine path 'pool', fallback path not 'pool' with failed>0.
 for(const FAIL of [null,'pool']){
  RV.shareAnalysis(false);RV.keepGradeOpen(false);
  const b=await L.launch(Object.assign({geo:GEO,store:{ct_pool:'3'}},FAIL?{engineFail:FAIL,name:'keeps-lines-'+FAIL}:{}));await b.open();
  const P=GEO+(FAIL?' /engineFail '+FAIL:'')+' ';
  await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');}catch(e){}});
  await RV.importPgn(b,PGN,300000);
  const got=await b.page.evaluate(()=>{const o=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const k=Object.keys(o);const e=k.length===1?o[k[0]]:null;const rv=window.__ctReview;
    return {keys:k.length,key:k[0],entry:e,path:rv&&rv.engine&&rv.engine.path,plies:rv&&rv.plies?rv.plies.length:-1,
      rows:rv&&rv.analysis?rv.analysis.map(a=>({L:a.cls&&a.cls.label,bm:a.bestMove?a.bestMove:null,fx:a.fx?{best:a.fx.best.u,threat:a.fx.threat?{rep:a.fx.threat.rep,u:a.fx.threat.u}:null}:null})):[]};});
  const e=got.entry,N=got.plies;
  L.say(!!e&&N>0&&got.path!=='cache','TC-R575 PRECONDITION a fresh review of 183973696270 ran ('+N+' plies, engine path '+got.path+', '+got.keys+' cache keys)');
  const ef0=FAIL?await b.engineFail():null;
  if(FAIL)L.say(!!ef0&&ef0.failed>0&&got.path==='one',P+'TC-R575 ROUTE the single-worker fallback was taken, not the pool: '+(ef0&&ef0.failed)+' of '+(ef0&&ef0.created)+' stockfish workers failed, engine path '+got.path,ef0);
  else L.say(got.path==='pool',P+'TC-R575 ROUTE the pooled path was taken: engine path '+got.path);
  if(!e){await b.browser.close();continue;}
  const pv=Array.isArray(e.pvU)?e.pvU:null;const lined=pv?pv.filter(x=>Array.isArray(x)&&x.length>0).length:0;const th=e.thU&&typeof e.thU==='object'?e.thU:null;const thK=th?Object.keys(th):[];
  L.say(!!pv&&pv.length===N+1&&lined>=N-1&&thK.length>0&&thK.every(k=>th[k]&&/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(th[k].rep||'')&&Array.isArray(th[k].pv)&&th[k].pv.length>0&&typeof th[k].cpW==='number'),
    P+'TC-R575a the cache entry keeps the engine lines: pvU '+(pv?pv.length:'none')+' of '+(N+1)+' ('+lined+' with a line), thU '+thK.length+' threat searches');
  const R=E.loadSANs(E.parsePGN(PGN));
  // RV52 (batch 18): a slip looked at again is read on the deeper search's two lines (kept in the entry's ag), a position with one legal move by that move, and a check that holds is its own best move
  const X=typeof E.revPairs==='function'?E.revPairs(R,{evW:e.evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU},e.ag||null):null,pr=(i)=>X?X.P[i]:{};
  const bestOf=(i)=>{const x=pr(i);return x.pv!==undefined?(x.pv||[])[0]:(x.held||(X&&X.F[i]))?x.b:pv[i][0];},repOf=(i)=>{const x=pr(i);return x.pv1!==undefined?x.pv1[0]:(X&&X.F[i+1]&&R.plies[i+1])?uci(R.plies[i+1].move):e.bU[i+1];};
  const want=[];for(let i=0;i<N;i++)if(pv&&pv[i]&&pv[i].length&&pv[i+1]&&pv[i+1].length)want.push(i);
  const bad=want.filter(i=>{const r=got.rows[i];return !r||!r.fx||r.fx.best!==bestOf(i);});
  L.say(want.length>0&&bad.length===0,P+'TC-R575b every graded row with two engine lines carries a fact sheet whose best move is the line\'s first move ('+(want.length-bad.length)+' of '+want.length+')',bad.slice(0,5));
  const badRep=thK.filter(k=>{const i=+k;const post=R.positions[i+1];const rp=(repOf(i)&&E.uciToMove(post,repOf(i)))||(R.plies[i+1]&&R.plies[i+1].move);return !rp||uci(rp)!==th[k].rep;});
  L.say(thK.length>0&&badRep.length===0,P+'TC-R575c every threat search is after the reply the review names ('+(thK.length-badRep.length)+' of '+thK.length+')',badRep.slice(0,5));
  RV.keepGradeOpen(true);   // on an upright phone the Review line lives in the grade-and-explanation sheet (gate 169's re-key, #554 q19 C)
  await RV.startReview(b);
  const lineAt=async(n)=>{await RV.goPly(b,n);return await b.page.evaluate(()=>{const t=[...document.querySelectorAll('[data-ct="rev-why-txt"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});
    return t?(t.innerText||'').replace(/\s+/g,' ').trim():'';});};
  const m35=e.evW[35];const n35=Math.abs(m35)>=90000?Math.max(1,Math.round((100000-Math.abs(m35))/100)):0;const t35=await lineAt(35);
  const W=['','one','two','three','four','five','six','seven','eight','nine','ten'];
  L.say(n35>0&&new RegExp('mate in ('+n35+'|'+(W[n35]||'x')+')\\b').test(t35),P+'TC-R575d 18.Kd2 says the mate the engine holds (mate in '+n35+'): "'+t35.slice(0,160)+'"');
  const t33=await lineAt(33);const T32=th&&th['32'];const mate32=T32&&Math.abs(T32.cpW)>=90000&&((T32.cpW>0)===(R.positions[33].turn==='w'));
  L.say(!!T32&&(mate32?/threatening mate\b/.test(t33):true)&&/threatening/.test(t33),P+'TC-R575e 17.Nd4 names the engine\'s threat'+(mate32?' (a mate)':'')+': "'+t33.slice(0,170)+'"',T32);
  const wrong=[];let read=0,named=0;
  for(const k of thK){const i=+k;const t=await lineAt(i+1);read++;const m=/threatening (mate\b|(?:\d+\.+|\.\.\.)?[^\s,.:]+)(?: with check)?(?=[,.:]|$)/.exec(t);if(!m)continue;named++;
    const post=R.positions[i+1];const rp=E.uciToMove(post,th[k].rep);const g3=E.makeMove(post,rp);const gN={...g3,turn:post.turn,ep:null};const tm=E.uciToMove(gN,th[k].pv[0]);
    const ws=tm?E.toSAN(gN,tm,E.applyMove(gN.board,tm)).replace(/[+#]$/,''):'';const mt=Math.abs(th[k].cpW)>=90000&&((th[k].cpW>0)===(post.turn==='w'));   // a mate FOR the side that replied
    if(m[1]==='mate'?!mt:(String(m[1]).replace(/^\d+\.+|^\.\.\./,'')!==ws||mt))wrong.push({ply:i+1,said:m[1],engine:mt?'mate':ws});}
  L.say(read===thK.length&&named>0&&wrong.length===0,P+'TC-R575f no Review line names a threat that is not the engine\'s ('+wrong.length+' of '+named+' named threats wrong, '+read+' slips read)',wrong.slice(0,5));
  await b.browser.close();
  // ── step (6): a review stored by an OLDER build (its cache entry has no pvU/thU) is re-checked when it is opened ──────────────────────
  {const old=Object.assign({},e);delete old.pvU;delete old.thU;const key=got.key;
    const b2=await L.launch(Object.assign({geo:GEO,store:{ct_pool:'3'}},FAIL?{engineFail:FAIL,name:'keeps-lines-b2-'+FAIL}:{}));await b2.open();
    await b2.page.evaluate(([k,v])=>{const o={};o[k]=v;localStorage.setItem('ct_evalcache',JSON.stringify(o));},[key,old]);
    RV.keepGradeOpen(false);await RV.importPgn(b2,PGN,300000);
    const g2=await b2.page.evaluate(()=>{const o=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const k=Object.keys(o);const e=k.length===1?o[k[0]]:null;const rv=window.__ctReview;
      return {entry:e,path:rv&&rv.engine&&rv.engine.path,re:rv&&rv.engine&&rv.engine.rechecked,fx:rv&&rv.analysis?rv.analysis.map(a=>!!a.fx):[],L:rv&&rv.analysis?rv.analysis.map(a=>a.cls&&a.cls.label):[]};});
    const slips=g2.L.map((l,i)=>/^(Inaccuracy|Mistake|Blunder|Miss)$/.test(l||'')?i:-1).filter(i=>i>=0);
    const e2=g2.entry||{};const pv2=Array.isArray(e2.pvU)?e2.pvU:[];
    L.say(g2.path==='cache'&&!old.pvU&&pv2.length===N+1&&slips.length>0&&slips.every(i=>Array.isArray(pv2[i])&&pv2[i].length&&Array.isArray(pv2[i+1])&&pv2[i+1].length)&&e2.thU&&Object.keys(e2.thU).length>0,
      P+'TC-R575g a review cached with no engine lines is re-checked when opened: the cache path ran (engine path '+g2.path+'), the lines around all '+slips.length+' slips were searched and kept ('+pv2.filter(x=>Array.isArray(x)&&x.length).length+' positions with a line), '+Object.keys(e2.thU||{}).length+' threats');
    L.say(slips.length>0&&slips.every(i=>g2.fx[i]),P+'TC-R575h every slip of the re-checked review carries a fact sheet ('+slips.filter(i=>g2.fx[i]).length+' of '+slips.length+')');
    RV.keepGradeOpen(true);await RV.startReview(b2);await RV.goPly(b2,35);
    const t35b=await b2.page.evaluate(()=>{const t=[...document.querySelectorAll('[data-ct="rev-why-txt"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});return t?(t.innerText||'').replace(/\s+/g,' ').trim():'';});
    L.say(n35>0&&new RegExp('mate in ('+n35+'|'+(W[n35]||'x')+')\\b').test(t35b),P+'TC-R575i on the re-checked review 18.Kd2 says the engine\'s mate in '+n35+': "'+t35b.slice(0,160)+'"');
    await b2.browser.close();}
 }
});
