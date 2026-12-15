'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's review cache and engine search, which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it asserts that a hole in a cached review is searched again.
// gates/regress/268-a-cached-review-with-a-hole-is-searched-again.js - A CACHED REVIEW MISSING AN EVALUATION IS SEARCHED AGAIN, NEVER GRADED
// AS A LEVEL POSITION. TC-R465a..c.
//
// WHY [#554; jobs/sfgradeply-reads-a-missing-stored-evaluation-as-zero-so-a-ply-is-graded-level-2026-11-24]. sfGradePly does arithmetic on
// the stored evaluations, so a missing one read as 0: Opera ply 12, graded Inaccuracy ('White is clearly better.'), read "Black's good move",
// Excellent, with that one evaluation removed from the cache. The cache is now taken only when every evaluation is a finite number
// (evCacheWhole; a checkmate position may be missing, the #371 patch fills it), and the regrade preview declines a cache with a hole.
// WHAT IT ASSERTS:
//  a  (node, chess.jsx through gates/engine-extract.js) evCacheWhole is true for a whole cache, false with one evaluation null, true when
//     the only missing one is a checkmate position; regradeGame returns null for a cache with a hole instead of grading on it;
//  b  (browser, kunal761) the Opera Game reviewed fresh, then its cached ct_evalcache entry given a hole at evW[12] and the review opened
//     again: the second review does NOT come from the cache (review.engine.cached false) - DENOMINATOR: the first review's own re-open with
//     the cache whole DOES come from the cache;
//  c  and every ply's grade in the second review equals the fresh review's (ply 12 among them) - no ply graded on a missing evaluation.
// CONTROL-RECORD: ef84055b 2026-12-01 total=9 red=5 scope=trial:865ab182e00f how=#554 n105: the tree before - CT_SRC the parent's chess.jsx (no evCacheWhole: the three TC-R465a lines red, regradeGame threw on the hole) and its bundle: with evW[12] missing the review came from the cache and ply 12 read Excellent where the fresh review reads Inaccuracy (TC-R465b and TC-R465c red), the job's own measurement; the precondition, the whole-cache denominator and zero errors green
const L=require('../lib');const R=require('../drive/review');
L.run(async()=>{
  // ── a: node ──
  {const E=require('../engine-extract');const res=E.parsePGN?null:null;void res;
    const N=4;const whole={evW:[20,30,-10,40,50]},hole={evW:[20,30,null,40,50]};
    const posMate=[null,null,null,null,{}];
    let a1=null,a2=null,a3=null,a4=null;try{a1=E.evCacheWhole(whole,N,null);a2=E.evCacheWhole(hole,N,null);a4=E.evCacheWhole({evW:[20,30,40]},N,null);}catch(e){L.note('evCacheWhole: '+e.message);}
    // a checkmate position: Fool's mate after 2...Qh4#
    try{const g0=E.initGame();let g=g0;const P=[g];for(const san of ['f3','e5','g4','Qh4#']){const mv=E.getLegal(g).find(m=>E.toSAN(g,m,E.applyMove(g.board,m)).replace(/[+#]/g,'')===san.replace(/[+#]/g,''));g=E.makeMove(g,mv);P.push(g);}
      a3=E.evCacheWhole({evW:[20,-30,-40,-90,null]},4,P);}catch(e){L.note('mate arm: '+e.message);}
    L.say(a1===true&&a2===false&&a4===false,'TC-R465a evCacheWhole: whole '+a1+', one evaluation null '+a2+', the wrong length '+a4,{a1,a2,a4});
    L.say(a3===true,'TC-R465a ... and a cache whose only missing evaluation is a checkmate position is whole (the #371 patch fills it): '+a3,{a3});
    let rg=undefined;try{const res={plies:[{move:{}},{move:{}},{move:{}},{move:{}}],positions:[E.initGame(),E.initGame(),E.initGame(),E.initGame(),E.initGame()]};rg=E.regradeGame(res,hole,'w',3,30);}catch(e){rg='threw '+e.message;}
    L.say(rg===null,'TC-R465a regradeGame declines a cache with a hole (null) instead of grading on it: '+JSON.stringify(rg),{rg});}
  // ── b, c: browser ──
  const b=await L.launch({geo:'kunal761',name:'268',store:{ct_pool:'3'}});let ok=true;
  const grades=()=>b.page.evaluate(()=>{const r=window.__ctReview;return r?{g:r.analysis.map(a=>a&&a.cls&&a.cls.label),cached:!!(r.engine&&r.engine.cached),path:r.engine&&r.engine.path}:null;});
  const reopen=async()=>{await b.page.reload();await b.page.waitForTimeout(1500);await R.ensureReview(b,'opera');await b.settle(1200);};
  let g0=null,g1=null,g2=null,holed=false;
  try{await b.open();await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');localStorage.removeItem('ct_anapart');}catch(e){}});await R.ensureReview(b,'opera');await b.settle(1200);g0=await grades();
    await reopen();g1=await grades();
    holed=await b.page.evaluate(()=>{try{const all=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const ks=Object.keys(all);if(!ks.length)return false;let n=0;for(const k of ks){const c=all[k];if(c&&c.evW&&c.evW.length>13){c.evW[12]=null;n++;}}localStorage.setItem('ct_evalcache',JSON.stringify(all));return n>0;}catch(e){return false;}});
    await reopen();g2=await grades();}catch(e){ok=false;L.note('drive: '+String(e).slice(0,160));}
  L.say(ok&&!!g0&&g0.g.length===33&&!g0.cached,'kunal761: TC-R465 PRECONDITION the Opera Game was reviewed fresh ('+(g0&&g0.path)+', '+(g0&&g0.g.length)+' plies)',g0&&{path:g0.path,cached:g0.cached});
  L.say(!!g1&&g1.cached===true,'kunal761: TC-R465b DENOMINATOR re-opened with its cache whole, the review comes from the cache ('+(g1&&g1.path)+')',g1&&{path:g1.path});
  L.say(holed&&!!g2&&g2.cached===false,'kunal761: TC-R465b with evW[12] missing from the cache, the review is searched again, not read from it ('+(g2&&g2.path)+', cached '+(g2&&g2.cached)+')',g2&&{path:g2.path,cached:g2.cached,holed});
  const diff=(g0&&g2)?g0.g.map((x,i)=>x===g2.g[i]?null:(i+1)+':'+x+'->'+g2.g[i]).filter(Boolean):['no reading'];
  L.say(!!g0&&!!g2&&diff.length===0,'kunal761: TC-R465c every ply\'s grade equals the fresh review\'s (ply 12 '+(g0&&g0.g[11])+' / '+(g2&&g2.g[11])+'; '+diff.length+' differ)',{diff});
  L.say(b.errs.length===0,'kunal761: TC-R465 zero app errors',b.errs.slice(0,3));
  await b.browser.close();
});
