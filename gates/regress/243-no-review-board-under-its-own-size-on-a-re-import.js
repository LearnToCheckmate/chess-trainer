'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the board while an import is analysing, not the analysis.
// gates/regress/243-no-review-board-under-its-own-size-on-a-re-import.js - A NEW IMPORT WHILE A REVIEW IS STILL IN STATE NEVER PAINTS A BOARD
// UNDER THE WAITING SCREEN'S OWN SIZE, ON ANY FRAME. TC-R441; US-R254.
//
// WHY [#553 B1; jobs/the-lesson-board-paints-half-width-for-its-first-half-second-on-entry-2026-11-25 (re-titled: Review's analysis-wait
// flash at the board floor); Amber: flags/amber-553-review-fit-loop-off-while-analysing]. In #553's gallery walk, when EXP's review was
// still in state and AUD (or DSK) imported again, inReview stayed true while analysing, so Review's fit loop measured the WAITING SCREEN
// (content 1114-1148px over a 679 page) and trimmed the board to its 192 floor for 220-480ms - a board jump. Measured per frame on 25 Nov
// (bundle a5c973667137). The fix, c280816e, keeps the fit loop off while analysing (chess.jsx, _fitScreen: !(mode==='analyze'&&analyzing)).
//
// TC-R441b's LIVE CHECK IS RETIRED AT #554, WITH THE MEASUREMENT [#554 B5; the #554 suite's red on this gate]. Three things moved under it:
//  (1) 20c1eec1 (#554 B3) took EXP and AUD out of the gallery's ask queue, so the walk this gate rode no longer holds the cards that
//      reached the state, and the walk that is left (about 530 s a geometry) passes gates.sh's 900 s ceiling at two geometries - the
//      suite's 375x812 'Target page, context or browser has been closed' with done false.
//  (2) 7787b256 (#554, cached reviews): a line or game already analysed opens its review with NO waiting screen. The walk's re-imports are
//      the Opera Game again, so on today's tree they never analyse: measured 2 Dec at 375x679 on a trial that kept only RVW then DSK
//      (20b316e30de1) and on the same with the fix reverted (b69e3e206e4f): DSK's import showed no ana-wait at all, its narrowest frame
//      375, and TC-R441b green on BOTH - green over nothing.
//  (3) THE FLOOR IS NOT REACHED ON TODAY'S TREE BY ANY ROUTE MEASURED, WITH THE FIX REVERTED. Measured 2 Dec at 375x679, with the Opera
//      review in state (moves view, ply 13), every frame's board width from the tap, on f4cfdbf8's chess.jsx with c280816e's condition
//      removed (trial 99911d2f26a8) and on f4cfdbf8's own bundle (47c224e35e5c):
//        Play vs the computer, resigned at 4 plies, then its Review (play-review)      control 238 = W0, head 238 = W0
//        Play 4 plies, then Analyze this line                                 control 238 = W0, head 238 = W0
//        Pass & Play, the Immortal Game to mate (45 plies, uncached, the waiting screen up about 20 s), then its Review (play-review)
//                                                                             control 238 = W0, head 238 = W0
//      (the gallery walk is (2) above). f03f0be7 (#554 B3 item 103, Review's board sized before its first paint) also changed this sizing
//      since #553 and is the likeliest reason, not separated here. With nothing able to redden it, TC-R441b would be decoration, so it
//      prints what it measured as a NOT CHECKED note, never a PASS. Re-arm it (an L.say on the same predicate: no frame under W0-0.6) on
//      the day a control is seen to reach the floor again; the note says so itself if a frame ever measures under W0.
// TC-R441b IS RETIRED, AT #555 B2 [jobs/gate-243-has-no-live-assertion-of-the-lesson-floor-flash-2026-12-04, job 48, its second close:
// "the case retired with a reason"; it also closes job 8's (the-lesson-board-paints-half-width...) gap on this gate]. THE REASON: a live line
// needs a control that reaches the 192 floor, and none exists on this tree - every route measured (vs the computer + Review, Analyze this
// line, the 45-ply Pass & Play game + Review, the gallery's RVW then DSK) stays at W0 or wider at 375x679 and 375x812 (#554 B5, 2 Dec) AND
// at 375x761 (#555 B3: W0 320, narrowest 320) WITH c280816e's fix REVERTED, so an L.say on 'no frame under W0' could not go red and would be
// decoration (CLAUDE.md: a set that has only been run over the tree that contains its subject has not been shown able to fail). What is
// kept: the fix itself (_fitScreen's !(mode==='analyze'&&analyzing)), the live route and denominator (TC-R441, TC-R441a, TC-R441f at all
// three geometries, 375x761 his phone included), and the note below as a TRIP WIRE - it prints the narrowest frame against W0 on every run
// and says 're-arm TC-R441b' the day a frame measures under W0, which is the day a control can reach the floor again.
// WHAT IS STILL ASSERTED, by the player's route (no gallery, no dev seam), at 375x679, 375x761 (since #555) and 375x812:
//  TC-R441 ROUTE       both imports reached their review: the Opera Game pasted on the Review list, then, with its review in state (the
//                      moves view at ply 13), the Immortal Game played to mate in Pass & Play and its Review tapped (the Play row's play-review; the end-of-game 'Review this game' if that is the one showing).
//  TC-R441a DENOMINATOR the first import painted its waiting board (W0, its own fitted size) and then its review; the second import, made
//                      while that review was in state, SHOWED its waiting board (ana-wait) and made a new review of 45 plies - so this
//                      route is the uncached re-import the defect needs, and a cached open (7787b256's path, no wait) is red here.
//  TC-R441b            NOT CHECKED (see above): the narrowest frame from the tap against W0 is printed.
//  TC-R441f            zero app errors beyond the allowed engine trap.
const L=require('../lib');const R=require('../drive/review');const P=require('../drive/play');
// #555 B3 (the job's batch 16 GAP, jobs/the-lesson-board-paints-half-width-for-its-first-half-second-on-entry-2026-11-25): his phone, 375x761 with
// his insets (kunal761), is sampled too - the close condition names 375x679, 375x761 and 375x812, and this file sampled the first and last only.
const GEOS=[['375x679','kunal'],['375x761','kunal761'],['375x812',{w:375,h:812,safe:'',label:'375x812'}]];
// 375x761 MEASURED AT #555 B3, on the player's route: W0 (the waiting board's own size) is 320 there, and the narrowest frame from the second
// import's tap is 320 = W0 on this tree (trial 56ac26734e36) AND with the fix reverted (c280816e's condition removed from _fitScreen, trial
// 049cbecf270b) - so at 761, as at 679 and 812, no route measured reaches the floor and TC-R441b stays a NOT CHECKED note there too. The
// exemption is stated, not assumed: it is the same reading at the third geometry. What 761 adds is the live denominator (ROUTE, a, f).
const ONLY=(process.env.CT_G243_GEOS||'').split(',').filter(Boolean);   /* #555 B3: run one geometry (its label) for a control or a pairs situation */
const TOL=0.6;
const IMMORTAL='e2e4 e7e5 f2f4 e5f4 f1c4 d8h4 e1f1 b7b5 c4b5 g8f6 g1f3 h4h6 d2d3 f6h5 f3h4 h6g5 h4f5 c7c6 g2g4 h5f6 h1g1 c6b5 h2h4 g5g6 h4h5 g6g5 d1f3 f6g8 c1f4 g5f6 b1c3 f8c5 c3d5 f6b2 f4d6 c5g1 e4e5 b2a1 f1e2 b8a6 f5g7 e8d8 f3f6 g8f6 d6e7'.split(' ');   // Anderssen v Kieseritzky, London 1851: 45 plies to 23.Be7#
const REC=()=>{window.__g243=[];const t0=performance.now();let on=true;window.__g243Stop=()=>{on=false;};
  const f=()=>{const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const g=gs.sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const w=g?Math.round(g.getBoundingClientRect().width*100)/100:null;const aw=!!document.querySelector('[data-ct="ana-wait"]');const sm=!!document.querySelector('[data-ct="rev-summary"]');const last=window.__g243[window.__g243.length-1];
    if(!last||last.w!==w||last.aw!==aw||last.sm!==sm)window.__g243.push({t:Math.round(performance.now()-t0),w,aw,sm});if(on)requestAnimationFrame(f);};requestAnimationFrame(f);};
const stop=(b)=>b.page.evaluate(()=>{if(window.__g243Stop)window.__g243Stop();return window.__g243||[];});
L.run(async()=>{
  for(const [lab,geo] of GEOS){if(ONLY.length&&!ONLY.includes(lab))continue;
    const b=await L.launch({geo:L.geoKey(geo),name:'g243-'+lab,store:{ct_pool:'3'}});await b.open();
    let err=null,first=[],rec=null,rv1=null,rv2=null,tapped=null,inState=false;
    try{
      await R.toList(b);await b.page.evaluate(REC);await R.importPgn(b,R.PGN_OPERA);first=await stop(b);
      rv1=await b.page.evaluate(()=>{const r=window.__ctReview;if(!r)return null;r.__g243first=1;return {plies:r.plies?r.plies.length:null};});
      await R.startReview(b);await R.goPly(b,13);inState=await b.page.evaluate(()=>!!document.querySelector('[data-ct="strip-row"]')&&!!window.__ctReview&&!!window.__ctReview.__g243first);
      await P.states['pp-m0'](b);for(const m of IMMORTAL)await b.move(m.slice(0,2),m.slice(2,4),260);await b.settle(1500);
      await b.page.evaluate(REC);
      const v=b.page.locator('[aria-label="Review this game"]:visible');if(await v.count()){await v.first().click();tapped='Review this game';}else{await b.page.locator('[data-ct="play-review"]').first().click();tapped='play-review';}
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(2500);
      rec=await stop(b);
      rv2=await b.page.evaluate(()=>{const r=window.__ctReview;return r?{plies:r.plies?r.plies.length:null,fresh:!r.__g243first,ended:(r.headers&&r.headers.CTEnded)||null}:null;});
    }catch(e){err=String(e).slice(0,160);}
    if(!rec)rec=await stop(b).catch(()=>[]);
    L.say(!err&&!!rv1&&!!rv2,lab+': TC-R441 ROUTE both imports reached their review: the Opera Game from the Review list, then the Immortal Game played to mate and '+tapped+' tapped with that review in state',{rv1,rv2,tapped,err});
    const ws1=first.filter(x=>x.aw&&x.w!=null).map(x=>x.w);const W0=ws1.length?Math.min(...ws1):null;
    const rev1=first.some(x=>x.sm&&!x.aw&&x.w!=null&&W0!=null&&x.w>W0+TOL);
    const aw2=rec.filter(x=>x.aw).length;
    L.say(W0!=null&&rev1&&inState&&aw2>0&&!!rv2&&rv2.fresh&&rv2.plies===45,lab+': TC-R441a DENOMINATOR the first import painted its waiting board ('+W0+') and then its review; with that review in state (moves view: '+inState+'), the second import SHOWED its waiting board ('+aw2+' frame change(s) under ana-wait) and made a new 45-ply review ('+(rv2&&rv2.plies)+')',{W0,rev1,inState,aw2,rv2});
    const ws2=rec.filter(x=>x.w!=null).map(x=>x.w);const min=ws2.length?Math.min(...ws2):null;
    L.note(lab+': TC-R441b RETIRED (#555 job 48, see the header: no route reaches the floor on this tree with the fix reverted, so this line could not go red; this note is its trip wire) - measured: narrowest board from the tap '+min+' against W0 '+W0+(min!=null&&W0!=null&&min<W0-TOL?' - UNDER W0: the floor is back, re-arm TC-R441b':''));
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,lab+': TC-R441f zero app errors beyond the allowed engine trap',b.errs.slice(0,2));
    await b.close();
  }
},'243-no-review-board-under-its-own-size-on-a-re-import');
// RE-CITED at #555 B3: the first record below named 22ce1e17, #553 seat B1's commit, which is not in the repository; 27d631a1 is the commit that
// carried this record to main (an ancestor of origin/main, its tree carrying the fix c280816e). Nothing else in the record changed.
// HISTORY: the three lines below record #553's route (the gallery walk) and its live TC-R441b, both retired at #554 (see the header).
// CONTROL-RECORD: 27d631a1 2026-11-25 total=7 red=2 scope=trial:022238c41a10 how=#553 B1, the fit-loop fix reverted (_fitScreen without !(mode==='analyze'&&analyzing)) in a trial of this tree, 09:42-09:55Z: TC-R441b red at 375x679 (AUD 192 at t=140593 in the waiting screen; DSK 192 at 243616 and 243817, 237.03 at 244027) and at 375x812 (AUD 192 at 140604; DSK 192 at 243659 and 243779); ROUTE and DENOMINATOR green (W0 240 and 359, AUD and DSK each made a fresh review)
// CONTROL-RECORD (B1 #553), not a control: the fix (trial 070e4f16e7b2), 09:55-10:07Z: 7 pass 0 fail
// CONTROL-RECORD (B1 #553), not a control: the first version of this gate tapped EXP and then AUD as SEPARATE cards; on the fix reverted (09:28-09:38Z) AUD's lowest board was the waiting board's own size at all three geometries, so TC-R441b went green on the broken tree - which is why the route is the back-to-back walk
// CONTROL-RECORD: f4cfdbf8 2026-12-02 total=7 red=2 scope=trial:145b5ad70f44 how=#554 B5, the route re-keyed to the player's (Opera from the list, then the Immortal Game in Pass & Play and its Review with that review in state) and TC-R441b's live check retired: f4cfdbf8's chess.jsx with every import taking the no-wait path (importGame: if(true||_grow||_deep||_cachedNow), 7787b256's cached-open path for an uncached game) - TC-R441a red at 375x679 and 375x812 (W0 null, 0 frame changes under ana-wait on the second import); ROUTE and TC-R441f green
// CONTROL-RECORD: 16157971 2026-12-08 total=4 red=1 scope=trial:8f014ea63bf4 how=#555 B3, CT_G243_GEOS=375x761: every import takes the no-wait path (importGame: if(true||_grow||_deep||_cachedNow)) - TC-R441a red (W0 null, no ana-wait frame); ROUTE and f green
// SELECTOR-OPENED: ana-wait reading=presence B6 batch 17: TC-R441a's denominator needs the waiting board seen under this hook (aw2>0)
// CONTROL-RECORD (B3 #555), not a control: CT_G243_GEOS=375x761 on the tree (trial 56ac26734e36) 4 pass 0 fail, W0 320, narrowest 320; the fix reverted (trial 049cbecf270b) also 4/0, narrowest 320 = W0 - TC-R441b cannot go red at 761 either
// CONTROL-RECORD (B5 #554), not a control: the re-keyed gate on f4cfdbf8's own bundle 47c224e35e5c: 7 pass 0 fail (W0 238 at 375x679 and 359 at 375x812; the second import showed ana-wait; narrowest frame from the tap = W0 at both)
