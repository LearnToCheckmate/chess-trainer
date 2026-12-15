'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: it measures the live engine line on the analysis board.
// gates/regress/269-analysis-engine-line-inside-its-box.js - ON THE ANALYSIS BOARD THE ENGINE LINE'S DRAWN ROWS ARE NEVER CUT BY THE
// EXPLANATION BOX: EVERY ROW IS INSIDE rev-compact'S VISIBLE BOX. TC-R466a..b.
//
// WHY [#554; jobs/review-analyze-engine-line-is-cut-through-its-glyphs-by-rev-compact-on-kunals-phone-since-553-2026-11-27]. Found by #553's
// auditor: Opera Game, ply 19 (10.Nxb5), Analyze. At 375x761 rev-compact is 589-699 and scrolls (sh 125, ch 110); the engine line wraps to two
// rows under its caption and the last crossed the box's bottom edge at 699 ('13. Bxb5+' as half-height glyphs above Undo/Exit); at 320x568
// the first row lost 3.4px and the rest were hidden. New in #553. The fix takes the close condition's third way: when the line is switched on
// or changes, the box scrolls just far enough that the line's last row is inside it.
// WHAT IT ASSERTS, at kunal761 and se, the Opera Game reviewed, ply 19, Analyze tapped, the engine line shown:
//  a  DENOMINATOR the engine line is drawn (rev-engline with a move in it, at least one line box) inside an open rev-compact;
//  b  every line box of rev-engline (Range client rects) lies inside rev-compact's visible box, within 0.5px - no row straddles its edge.
//     RE-KEYED [#555 B2, his q19 answer B, docs/run-answers build__1796689671409-q19-answer]: where the analysis board draws the engine's line
//     in the room above the board (its own scroller rev-engline-top, inside rev-graph-top: his phone and taller), the box is that scroller;
//     elsewhere (320x568, where no room above the board is given) it is rev-compact, as before.
// CONTROL: main's #553 bundle must red it (the job's own control).
// CONTROL-RECORD: 939d00d3 2026-12-01 total=6 red=2 scope=trial:d8dd567c060b how=#554 n104: main's #553 bundle (939d00d3, the job's own control) - TC-R466b red at both phones: at kunal761 2 of 6 rows outside 589-699 (673.4-708.5, 692-707: the auditor's numbers), at se 6 of 6 outside 452-515; the denominators green. The fix 6/0 (trial 84df79cad4db)
// CONTROL-RECORD: a47d3a9d 2026-12-08 total=7 red=2 scope=trial:03218a41ed30 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-analyze-engine-line-is-cut-through-its-glyphs-by-rev-compact-on-kunals-phone-since-553-2026-11-27--554.json, CHECKED at base 52c47fe5; the real tree bundle 547aed912203): break the-line-is-not-scrolled-into-the-box, the switched-on line is not scrolled into the explanation box, so its last row straddles the edge - the gate's one run over every situation
// CONTROL-RECORD: 300c6084 2026-12-10 total=7 red=1 scope=trial:d33c05bc4ec0 how=#555 B2, the q19 re-key: 22d28add's chess.jsx with the room's engine-line scroller (rev-engline-top) held to maxHeight 16 - TC-R466b red at kunal761 (10 of 10 rows outside 69.8-85.8); 22d28add's tree (7fd83a177582) 7/0
// SELECTOR-OPENED: rev-engline-top reading=fallback B6 batch 17: the engine line's box is this hook or, without it, rev-compact
// CONTROL-RECORD: 969e0486 2026-12-15 total=7 red=1 scope=trial:cd4c208b2b30 how=QA17 (batch 17, B6), a fresh control on the gate as it stands (the 300c6084 record cites a sha not in this history): 969e0486's chess.jsx with the room's engine-line scroller (rev-engline-top) held to maxHeight 16 - TC-R466b red at kunal761 (10 of 10 rows outside 69.8-85.8); the real tree 7/0 (trial d837557114f2)
const L=require('../lib');const R=require('../drive/review');
L.run(async()=>{
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'269-'+geo,store:{ct_pool:'3'}}));let ok=true;
    try{await b.open();await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,19);await b.settle(800);await b.page.locator('[data-ct="rev-fab"]').first().click({timeout:5000});
      const t0=Date.now();while(Date.now()-t0<15000){if(await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-engline"]');return !!e&&/\d+\.\.\.|\d+\.\s/.test(e.innerText||'');}))break;await b.page.waitForTimeout(250);}
      await b.settle(1500);}catch(e){ok=false;L.note(T+String(e).slice(0,160));}
    const r=ok?await b.page.evaluate(()=>{const el=document.querySelector('[data-ct="rev-engline"]');const top=el&&el.closest('[data-ct="rev-engline-top"]');const c=top||document.querySelector('[data-ct="rev-compact"]');if(!c||!el)return {c:!!c,el:!!el};
      const cb=c.getBoundingClientRect();const rg=document.createRange();rg.selectNodeContents(el);const rs=[...rg.getClientRects()].filter(x=>x.height>0&&x.width>0);
      const out=rs.filter(x=>x.top<cb.top-0.5||x.bottom>cb.bottom+0.5).map(x=>Math.round(x.top*10)/10+'-'+Math.round(x.bottom*10)/10);
      return {c:true,el:true,where:top?'the room above the board':'rev-compact',box:Math.round(cb.top*10)/10+'-'+Math.round(cb.bottom*10)/10,n:rs.length,out,txt:(el.innerText||'').replace(/\s+/g,' ').slice(0,80)};}):null;
    L.say(!!r&&r.el&&r.n>0&&/\d+\.\.\.|\d+\.\s/.test(r.txt||''),T+'TC-R466a DENOMINATOR the engine line is drawn in the box on the analysis board at ply 19 ('+(r&&r.n)+' line boxes: "'+(r&&r.txt)+'")',r);
    L.say(!!r&&r.n>0&&r.out.length===0,T+'TC-R466b every engine-line row lies inside its box\'s visible area - '+(r&&r.where)+' '+(r&&r.box)+' ('+(r&&r.out?r.out.length:'?')+' of '+(r&&r.n)+' outside'+(r&&r.out&&r.out.length?': '+r.out.join(', '):'')+')',r);
    L.say(b.errs.length===0,T+'TC-R466 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
