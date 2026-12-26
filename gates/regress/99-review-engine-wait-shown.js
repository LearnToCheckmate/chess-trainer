'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's engine-wait state and its words, which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// gates/regress/99-review-engine-wait-shown.js - WHILE A REVIEW WAITS FOR STOCKFISH, THE SCREEN SAYS SO. TC-R184a..b, US-R117.
//
// WHY [#550, item (90) of directOpening_2026_11_11_batch10; jobs/a-review-can-wait-up-to-120s-for-stockfish-with-no-visible-waiting-state-
// 2026-11-07; #549 antagonist B's residual B3, accepted then and filed]. #549 item (30) made a review wait up to REVIEW_ENGINE_WAIT (120s at
// rest) for Stockfish instead of falling back to the built-in engine after 5s, so a busy phone no longer hands the game to a different
// grader - and for that whole wait the screen read "0% · checking every move", a progress line that does not move. Now the analysing
// panel says "Loading the Stockfish engine… Ns" with a count that rises, and why it waits, until the engine answers.
//
// HOW: the engine's worker script (stockfish-18-lite-single.js) is HELD by a CONTEXT route (a page route does not see a Worker's fetch) for HOLD_MS before it is served, which is what a
// slow phone does to the load, and the Opera game is imported through drive/review's import path.
// WHAT IT ASSERTS, at kunal761:
//  (a) TC-R184a during the hold, [data-ct=ana-progress] reads "Loading the Stockfish engine" and its seconds count RISES between two
//      readings 2s apart (a frozen line is the defect), and NOT "% · checking every move".
//  (b) TC-R184b once the engine is served, the review still completes: its summary is reached, and the progress line no longer says
//      it is loading (the wait ends when the engine answers).
// DENOMINATOR: the route really held the worker (it was requested, and the hold was observed before it was served).
// CONTROL-RECORD: a894f06 2026-11-11 total=6 red=2 scope=trial:3ab724514641 how=#550 item (90): origin/main's bundle with the worker held 6s - the panel reads '0% · checking every move' at both readings, so both TC-R184a lines are red; the DENOMINATOR, TC-R184b and zero-errors green
// CONTROL-RECORD: aaec56b 2026-11-13 total=6 red=1 scope=trial:9c7713635681 how=#550 #432 sweep round 2 (ana-progress re-keyed by its words): c1, the hook renamed AND 'Loading the Stockfish engine… 3s' painted on the review summary - TC-R184b red; the hook-keyed version (a7f55b2) on the same bundle is 4/2 with TC-R184b GREEN (its fallback read only the percentage wording); on t0 fb3bb7b31754 6/0
// CONTROL-RECORD: 80f6d7f4 2026-11-24 total=5 red=2 scope=trial:fd20e99f961f how=#553 B1 pairs break the-wait-is-not-shown (the panel shows 'Checking every move... 0%' during the hold) - both TC-R184a lines red
// CONTROL-RECORD: 80f6d7f4 2026-11-24 total=5 red=1 scope=trial:3378c98e2744 how=#553 pairs break the-wait-count-is-frozen (the count stays 0s) - TC-R184a 'its seconds count rises' red
// CONTROL-RECORD: 1cc2c4a2 2026-12-08 total=12 red=4 scope=trial:5f1e2dc18ee8 how=#555 B1 (jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21) second column on engineFail 'pool': a trial bundle of the #555 tree (src d813ed9d44cd) that never starts the engine-wait line (setAnaLoadAt not called) - the screen reads 'Analyzing move 1 of 33 - 0%' - red in BOTH columns: the pooled TC-R184a wording and rising-count lines and the engineFail 'pool' column's same two; the denominators, TC-R184b, the ROUTE line and zero-errors green. The wait is set before the pool exists, so no mutant can touch it on the fallback path alone; the control shows the new column can fail. The unmutated tree reads 12/0 (base bundle b27a22462f41)
// CONTROL-RECORD: 0b642105 2026-12-26 total=12 red=4 scope=trial:7b6714829f6e how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/a-review-can-wait-up-to-120s-for-stockfish-with-no-visible-waiting-state-2026-11-07.json, break the-wait-is-not-shown: the panel shows the progress line during the wait again ('Analyzing move 1 of 33 · 0%' since #553's waiting screen; 'Checking every move... 0%' before), which does not move - the job's defect - red: TC-R184a; each of them passes on the code as it stands (12 of 12 in the checks' own run, k1)
// The grading machine on 80f6d7f4: CHECKED, real 4/4 at kunal761 (bundle f74692cb5b8f), both breaks CAUGHT.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #555 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: they read the waiting line while the pool loads; the waiting state of the sfEval1 or built-in path is not measured here.
const L=require('../lib');const R=require('../drive/review');
const HOLD_MS=6000;
L.run(async()=>{
 // TWO COLUMNS [#555 B1; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]:
 // the pooled launch, and engineFail 'pool' (the pool's workers die, the review falls to sfEval1 on the analysis worker, which is the worker whose
 // load is held here). The wait line must be shown, rise and end in the fallback column too; its ROUTE line asserts the fallback was taken.
 for(const FAIL of [null,'pool']){const T=FAIL?'/engineFail '+FAIL+' ':'';
  const b=await L.launch(Object.assign({geo:'kunal761',name:'engine-wait'+(FAIL?'-'+FAIL:''),store:{ct_pool:FAIL?'3':'1'}},FAIL?{engineFail:FAIL}:{}));
  let held=0,served=0;
  await b.ctx.route('**/stockfish-18-lite-single.js*',async(route)=>{held++;await new Promise(r=>setTimeout(r,HOLD_MS));served++;await route.continue();});
  await b.open();
  let started=true;try{await b.tile('Review');await b.page.locator('textarea').first().fill(R.PGN_OPERA);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:1200});}catch(e){started=false;L.note('import: '+String(e).slice(0,120));}
  /* #550 #432 sweep, round 2 (jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29): the progress line is
     found BY WHAT IT SAYS - any painted leaf reading "Starting the chess engine… Ns" or "N% · checking every move" - and the ana-progress
     hook this gate's own build added is a FALLBACK only. Keyed to the hook first, TC-R184b ("the loading line is gone") PASSED on a control
     that renamed the hook and left "Starting the chess engine… 3s" painted on the summary, because the old fallback looked only for the
     percentage wording. The words are what the player reads, so they are what this reads. */
  const read=()=>b.page.evaluate(()=>{const RE=/^(Starting the chess engine\u2026 \d+s|\d+% \u00b7 checking every move|Checking every move\u2026 \d+%)$/;
    const leaf=[...document.querySelectorAll('div,span,p')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&RE.test((x.textContent||'').trim())&&x.getBoundingClientRect().height>0);
    if(leaf)return leaf.textContent.trim();const e=document.querySelector('[data-ct="ana-progress"]');return e?e.textContent:'';});
  const r1=started?await read():'';await b.settle(2000);const r2=started?await read():'';
  L.say(started&&held>=1&&served===0,T+'TC-R184a DENOMINATOR the review started and the engine worker was requested and is still being HELD ('+held+' held, '+served+' served)',{started,held,served});
  const n=(t)=>{const m=String(t||'').match(/engine… (\d+)s/);return m?+m[1]:null;};
  L.say(/Starting the chess engine/.test(r1)&&!/checking every move/i.test(r1),T+'TC-R184a while the engine loads the screen says so: "'+r1+'"',{r1});
  L.say(n(r1)!==null&&n(r2)!==null&&n(r2)>n(r1),T+'TC-R184a and its seconds count rises ('+n(r1)+'s, then '+n(r2)+'s two seconds later)',{r1,r2});
  let done=false;try{await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});done=true;}catch(e){}
  const r3=await read();
  L.say(done&&served>=1&&!/Starting the chess engine/.test(r3||''),T+'TC-R184b once the engine is served the review completes and the loading line is gone',{done,served,r3});
  L.say(b.errs.length===0,T+'TC-R184 zero app errors',b.errs.slice(0,3));
  if(FAIL){const ef=await b.engineFail();const pth=await b.page.evaluate(()=>{const rv=window.__ctReview;return rv&&rv.engine&&rv.engine.path;}).catch(()=>null);
    L.say(!!ef&&ef.failed>0&&pth==='one',T+'TC-R184 ROUTE the single-worker fallback was taken, not the pool: '+(ef&&ef.failed)+' of '+(ef&&ef.created)+' stockfish workers failed, engine path '+pth,ef);}
  await b.close();
 }
},'99-review-engine-wait-shown');
// SELECTOR-OPENED: ana-progress control=aaec56b round 2: the loading line found by its words; c1 renamed the hook and painted it on the summary, TC-R184b red
