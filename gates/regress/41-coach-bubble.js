// regress/41-coach-bubble.js  THE COACH BUBBLE IS GONE, AND THE BOARD IS UNOBSTRUCTED.
// CONTROL-RECORD: 6fef595 2026-11-13 total=82 red=4 scope=trial:9c7713635681 how=#550 gate-41 analysis-mode line given a hit test: c1 paints an overlay over the board's top third only while anaMode is on - the analysis-mode nine-point square hit test red at kunal761, kunal730, se, kunal730 pool1, the ply-31 test green; the name-only version (a7f55b2) on the same bundle is 74/0; on t0 fb3bb7b31754 82/0
// CONTROL-RECORD: d76455f2 2026-12-03 total=82 red=24 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - the PRECONDITION sentence, 'on screen', 'in the grade sheet' and the q19 whole-sentence walk red at kunal761, kunal730 and se; the re-key 82/0 on 47c224e35e5c
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions do NOT depend on that branch: it asserts the board is unobstructed on the review screen; no grade or eval value enters its assertions.
//
// #394 (kunal-review-floating-bubble-remove). This gate used to assert the bubble's geometry against the
// mockup Kunal approved on 2026-09-13 ("Build it, over the board, dismiss on tap"). He has now reversed that
// with the cost measured off his own screenshot: the bubble was 379.2 x 110.8pt on a 405.2pt board - 2.19
// ranks, 27% of board height, 26% of board AREA - and it hid ranks 1 to 3 including the black king on g8.
// It was also pure duplication: its body text was `_annoWhy`, the SAME variable rev-why-txt renders under
// the board, so it cost a quarter of the board to say nothing new.
//
// THE GATE IS NOT DELETED, IT IS INVERTED, and that matters. "The bubble is gone" is an ABSENCE claim, and
// CLAUDE.md is explicit that absence is the hardest thing to measure: it must name the screens and states
// actually checked. The trap is a gate that passes because it never reached a state where the bubble COULD
// have appeared - which is exactly how #385's anaMode assertion went 38 of 38 green against a bundle with
// its guard deleted. So every absence assertion here is paired with a POSITIVE precondition proving the old
// render condition (`inReview && !anaMode && ply>0 && _annoWhy`) was satisfied at the moment of the check.
//
// WHAT THIS GATE CANNOT CARRY ANY MORE, said plainly rather than quietly dropped:
//   - the #385 SCALE check (the coach chip printed every evaluation divided by a hundred) is gone, because
//     the chip was the only element rendering curAnno.evalAfter. That defect class cannot recur in an
//     element that no longer exists. `evPawnsTxt` is still used by rev-cmp, which gate 20 covers.
//   - the #387 TRUNCATION work does NOT disappear: it MOVES here, onto rev-why-txt, which is now the only
//     place the sentence is readable. That box is clamped, not clipped, so an ellipsis is drawn - which is
//     the property #387 established must hold ("assert WHICH THING DID THE CUTTING").
// ── CONTROL RE-VERIFIED 2026-09-16 at #402. ─────────────────────────────────────────────────────────────────
// Same exercise as gate 22's: #401 proved this gate's control EXISTS (in RUN-LOG) and not that it still
// discriminates after the gate grew 34 -> 36. Both controls are shipped releases, so no trial bundle is needed.
//   vs the shipped #393 (79083a8, app.js md5 22eee57d90bb): 14 FAIL / 22 PASS  (RUN-LOG #394 recorded 12 of 34)
//   vs the shipped #396 (37c54e5, app.js md5 d28e3d07a010):  2 FAIL / 34 PASS  (RUN-LOG #397 recorded 2 red - exact)
// The #396 figure reproducing to the line is the more useful of the two: that control was written for ONE
// assertion (the container may be no taller than the lines its clamp allows) and it still fires on exactly that
// one and nothing else, which is what a targeted control is supposed to do two builds later.
'use strict';
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const R=require('../drive/review');

const rect=(b,sel)=>b.page.evaluate((s)=>{
  const e=document.querySelector(s); if(!e)return null;
  const r=e.getBoundingClientRect();
  return {x:+r.left.toFixed(2),y:+r.top.toFixed(2),w:+r.width.toFixed(2),h:+r.height.toFixed(2),
    right:+r.right.toFixed(2),bottom:+r.bottom.toFixed(2),
    text:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,120)};
},sel);
const seen=(b,sel)=>b.page.locator(sel).last().isVisible().catch(()=>false);

// The review board's width per geometry, measured not assumed: 349 is Kunal's phone, 264 the same board at
// 320 minus the same eval bar. PINNED, so this gate cannot go green against a board that was wrong already.
//
// 2026-10-10, process lane 2, alsoFromTheSameAudit ITEM 4 of
// jobs/gate40-headline-assertion-has-a-zero-denominator-at-kunals-geometry-2026-09-28. THIS GATE PINNED THE
// BOARD AT 2 OF THE 7 GEOMETRIES AND NEITHER OF THEM WAS THE ONE THE RULE NAMES. prompts/common R19 has said
// since 2026-10-03 "USE 375 x 761", and a sweep of all 55 files in gates/regress at 11abfaa found only THREE
// that ever visit kunal761 (26-invariants, 45-play-setup, 72-drill-prev) against 37 at kunal730. This file was
// one of the 37.
//
// kunal761 IS ADDED AND NOTHING IS REPLACED, AND THAT IS DELIBERATE RATHER THAN TIMID.
// contradictions/r19-height-settled-against-the-phone-card-still-asking-2026-10-04 is OPEN with eight sides:
// R19 says 761, gates/lib.js then named kunal730 as the device and the default for new gates (fixed #548, #549), and
// claude/stories/USER-STORIES.md names 375x730 in both canonical geometry sets. R45 reserves resolving a
// contradiction to someone other than whoever reports it, so this gate does not pick a side, does not touch
// gates/lib.js (which is outside the process lane's allow-list in any case) and DELETES NO COLUMN - deleting
// the 730 column is the migration hazard owned by
// jobs/the-geometry-token-is-a-control-flow-discriminator-so-the-761-migration-stays-green-while-deleting-coverage-2026-10-08.
// Adding the column is the same shape process lane 1's gate-21 payload took, which that contradiction's own
// fifth side records as side A behaviour.
//
// THE 349 FOR kunal761 IS MEASURED ON THIS BUNDLE AND IS NOT COPIED FROM THE 730 COLUMN [R18]. Measured
// 2026-10-10 in real Chromium against origin/main 165b7b8's own app.js (md5 read by gates.sh at run time), in
// a throwaway copy of gates/ outside the repository: at GEOS.kunal761 (375x761 viewport, ct_safe 51,31) on the
// Review screen with the Opera Game analysed, the review board renders 349.03125px wide - BYTE-IDENTICAL to
// what this gate already reads at kunal730, and 0.01px from the boardPx 349.04 in Kunal's own 2026-09-14
// diagnostics report that R19 quotes. SHOWN BOTH WAYS, because a pin that was never seen to fire is not a pin:
// with the cell pinned at -1 the assertion FAILS and prints 349.03125 as the actual (17 pass / 1 fail); with it
// pinned at 349 the same run reads 18 pass / 0 fail. That the two 375-wide columns agree is a RESULT, not an
// assumption - it also falsifies gates/lib.js:24-26's 2026-09-12 prediction that ct_safe at 761 would make the
// board 293, by 56px, which process lane 1 measured independently on 2026-10-04 at a different bundle.
// #550 a21 (the streamlined review, his Option B): the eval bar moved ABOVE an edge-to-edge board, so at kunal761 the board is the
// screen's width, 375.03 (was 349), and at kunal730 the height binds it at 354 (was 349); se keeps 264. Measured on trial t55 by this gate (375.03125 and 354).
const WANT={kunal761:{board:375.03},kunal730:{board:375.03},se:{board:320}}; // batch 13 (job 104 with 12, e7a59c2f, his FB-07 'full width'): Review's rows give way before the board narrows, so kunal730 354 -> 375.03 and se 264 -> 320, measured in the #552 suite (552-all.log: 375.03125 and 320)
const WORKERS={};
// THE NINE-POINT HIT TEST, as a function so the analysis-mode check below runs the SAME test [#550, the gate-41 item of
// jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29]. Returns the points that did NOT land on a square.
const coverTop=(b,bd)=>b.page.evaluate((bd)=>{
      const grids=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
      let grid=null; for(const e of grids){const r=e.getBoundingClientRect(); if(r.width<40)continue; if(!grid||r.width>grid.getBoundingClientRect().width)grid=e;}
      if(!grid)return [{err:'no board grid found'}];
      /* AND IT MUST BE A SQUARE, NOT MERELY "INSIDE THE BOARD". The first version of this asked whether the
         hit element was contained by the grid - and it PASSED against the #393 control with the bubble fully
         up, because the bubble was rendered as a child of the grid itself, a sibling of the 64 squares. An
         assertion that the element under your finger is somewhere inside the board is satisfied by the very
         overlay it was written to detect. The squares are the grid's first 64 children (gates/lib.js reads
         kids[56] and kids[63] for the coordinate labels), so the test is: the hit element must BE one of
         those 64, or sit inside one - a piece, a badge, a rank label all count. Anything else covering the
         square, bubble included, fails. */
      const squares=[...grid.children].slice(0,64);
      const onSquare=(el)=>squares.some(sq=>sq===el||sq.contains(el));
      const out=[];
      for(let i=0;i<3;i++)for(let j=0;j<3;j++){
        const x=Math.round(bd.x+bd.w*(0.17+0.33*j)), y=Math.round(bd.y+bd.w*(0.06+0.13*i));
        const el=document.elementFromPoint(x,y); if(!el){out.push({x,y,tag:'(nothing)'});continue;}
        if(!onSquare(el))out.push({x,y,tag:el.tagName,ct:el.getAttribute&&el.getAttribute('data-ct'),txt:(el.innerText||'').replace(/\s+/g,' ').trim().slice(0,40)});
      }
      return out;
},bd);

L.run(async()=>{
  // kunal761 FIRST: R19 says "Test at 375 first, then the six width bands in the UAT pipeline", and of the
  // three columns this is the one the rule names. 730 and se follow unchanged, so no coverage is lost.
  // EVERY WORKER BRANCH, NOT ONLY THE ONE THE FIX WAS WRITTEN FOR [#545, item (50); jobs/two-gate-39-streak-assertions-are-
  // shapes-not-values-and-gate-41-forces-the-worker-pool-2026-10-03]. Every launch here used to seed ct_pool:'3', so the
  // single-worker path the device chooses on a low hardwareConcurrency never ran - the #375 trap CLAUDE.md records,
  // where the gate guarding that fix forced a 3-worker pool and exercised the fixed path twice. The pool-1 column runs
  // the whole body again at kunal730, labelled 'pool1', so its assertions are counted separately.
  for(const [geo,pool] of [['kunal761','3'],['kunal730','3'],['se','3'],['kunal730','1']]){
    const G=geo+(pool==='1'?' pool1':'');
    const b=await L.launch(L.geoOpts({geo,name:'coach-'+geo+(pool==='1'?'-pool1':''),store:{ct_pool:pool}}));
    const W=WANT[geo];
    // Count the Workers the page constructs, so the pool-1 column is PROVED to be a different configuration and not a
    // relabelled copy of the pool-3 one (#385: assert the state was actually reached).
    await b.page.addInitScript(()=>{const Wk=window.Worker;let n=0;window.__ctWorkers=()=>n;
      window.Worker=function(...a){n++;return new Wk(...a);};window.Worker.prototype=Wk.prototype;});
    await b.open();

    // ply 31 is 16.Qb8+, a move with a verdict and therefore a sentence - the exact state the bubble used
    // to render in. Everything below is checked HERE, where the old element would have been present.
    await R.states['moves-ply31'](b);
    await b.settle(400);
    /* #554 q19 C (65bdd101): on an upright phone the sentence (rev-why-txt) is drawn only in the grade sheet (chess.jsx _q19), whole and
       unclamped. The sheet is opened here and stays up for the walk; what the band-only lines below claimed is re-read as q19 C has it. */
    const gs41=await gsOpen(R,b);const q41=gs41!=='n/a';
    L.say(gs41!==false,G+': PRECONDITION the grade sheet holding the sentence is open where q19 C draws it there ('+gs41+')',{gs41});
    const nW=await b.page.evaluate(()=>window.__ctWorkers?window.__ctWorkers():null);WORKERS[G]=nW;
    if(pool==='1')L.say(nW!=null&&WORKERS['kunal730']!=null&&nW<WORKERS['kunal730'],G+': PRECONDITION - the single-worker review really ran: this column constructed fewer Workers than kunal730 at ct_pool 3',{pool1:nW,pool3:WORKERS['kunal730']});
    else L.note(G+': '+nW+' Workers constructed by ply 31 at ct_pool '+pool);

    const bd0=await b.board();
    L.say(!!bd0&&Math.abs(bd0.w-W.board)<0.6,G+': the review board is '+W.board+' wide - pinned, so this gate cannot go green against a board that was wrong from the start',bd0&&bd0.w);

    // ── THE PRECONDITION. Without this the absence assertions below are worthless. ───────────────────
    const why=await rect(b,'[data-ct="rev-why-txt"]');
    L.say(!!why&&why.text.length>20,G+': PRECONDITION - ply 31 has a coach sentence, so the removed bubble would have had something to say here',why&&why.text.slice(0,50));
    const st=await b.page.evaluate(()=>({ana:[...document.querySelectorAll('*')].some(e=>/Exit analysis/.test(e.textContent||'')&&(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0))}));
    L.say(!st.ana,G+': PRECONDITION - not in analysis mode, the one state the bubble was always hidden in anyway',st);

    // ── THE REMOVAL ITSELF ──────────────────────────────────────────────────────────────────────────
    // NAME TRIPWIRES, NOT THE COVERAGE [#546, item (84); jobs/gate-41-five-coach-overlay-absence-assertions-cannot-fail-2026-10-13].
    // The next five lines ask for four data-ct names that occur 0 times in app.js (measured on 049b41dfb6f1: coach-bubble,
    // coach-say, coach-eval and coach-verdict; in chess.jsx coach-bubble and coach-eval appear once each, inside comments).
    // So against any bundle built from main they CANNOT FAIL - they only fire if someone reinstates those exact names. They
    // are kept as cheap tripwires and labelled so nobody counts them as 'nothing covers the board'. THE COVERAGE is the
    // nine-point square hit-test below: name-independent, scoped to the board, and requiring the hit element to BE one of the
    // 64 squares - that is what reddens on a reinstated overlay under ANY name.
    L.say(!(await seen(b,'[data-ct="coach-bubble"]')),G+': NAME TRIPWIRE - the coach bubble is GONE at a ply that has a verdict and a sentence');
    L.say((await rect(b,'[data-ct="coach-bubble"]'))===null,G+': NAME TRIPWIRE - and it is absent from the DOM, not merely invisible - an element still laid out over the board would still eat taps');
    L.say((await rect(b,'[data-ct="coach-say"]'))===null,G+': NAME TRIPWIRE - its sentence element is gone with it');
    L.say((await rect(b,'[data-ct="coach-eval"]'))===null,G+': NAME TRIPWIRE - its eval chip is gone with it');
    L.say((await rect(b,'[data-ct="coach-verdict"]'))===null,G+': NAME TRIPWIRE - its verdict pill is gone with it');

    // ── WHAT HE ACTUALLY ASKED FOR: THE BOARD BACK. ────────────────────────────────────────────────
    // Not "the bubble is gone" but "nothing covers the board". Asserted by hit-testing the squares the
    // bubble used to cover - the top three ranks - rather than by naming the element, so anything ELSE
    // that lands there later fails this too. Nine points across the top third of the board.
    /* THE SELECTOR HERE WAS WRONG IN ITS FIRST VERSION AND THE GATE WENT RED ON A HEALTHY BUNDLE.
       It asked whether the hit element had an ancestor matching [data-ct="rev-grid"] or [data-ct="board"].
       NEITHER EXISTS: the board carries no data-ct at all, and gates/lib.js finds it the only way there is,
       by looking for the widest div whose gridTemplateColumns is a repeat(8,...). So all nine points
       "failed" against an ancestor that could never match - a bad selector reporting a defect that is not
       there, which CLAUDE.md lists as one of the two readings that produced false P0s in a single day.
       Identified the same way lib.js does, and asserted with contains() so a square, a piece, a badge or a
       coordinate label all count as the board. */
    const cover=await coverTop(b,bd0);
    L.say(cover.length===0,G+': every one of nine points across the TOP THIRD of the board hit-tests to a SQUARE of the board - the ranks the bubble covered are the user\'s again. Asserted by hit test against the 64 squares rather than by element name, so anything else that lands there fails this too',cover);

    // ── THE SENTENCE SURVIVED, AND IS STILL READABLE SOMEWHERE ─────────────────────────────────────
    L.say(!!why&&why.h>10,G+': the sentence is still on screen under the board, which is the box he told us to keep',why&&{h:why.h,y:why.y});
    if(q41)L.say(!!why&&(await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-grade-sheet"]'),w=document.querySelector('[data-ct="rev-why-txt"]');return !!(s&&w&&s.contains(w));})),G+': and it is in the grade sheet his q19 C put it in (the top-third hit test above is what keeps the board clear)',{whyY:why&&why.y});
    else L.say(!!why&&!!bd0&&why.y>=bd0.y+bd0.w-1,G+': and it is BELOW the board, not over it',{whyY:why&&why.y,boardBottom:bd0&&(bd0.y+bd0.w)});

    // ── #387'S WORK, MOVED HERE: WHICH THING DOES THE CUTTING. ─────────────────────────────────────
    // rev-why-txt is clamped to 3 lines (phone) at a fixed height. A clamp draws an ellipsis; a box with
    // overflow:hidden does not. So the box must never be the shorter of the two, or text is cut silently.
    // Walking plies because sentence length varies per move, and settling past the debounce because on a
    // Brilliant or Great ply _annoWhy GROWS ~450ms after arrival (sacRun) - #387's flakiness lesson.
    const cut=[];
    for(const ply of [9,14,19,21,24,28,31]){
      await R.goPly(b,ply); await b.settle(900);
      const m=await b.page.evaluate(()=>{
        const e=document.querySelector('[data-ct="rev-why-txt"]'); if(!e)return null;
        const cs=getComputedStyle(e);
        return {sh:e.scrollHeight,ch:e.clientHeight,clamp:parseInt(cs.webkitLineClamp||cs.getPropertyValue('-webkit-line-clamp')||'0',10),
                lh:parseFloat(cs.lineHeight),ov:cs.overflow,len:(e.textContent||'').trim().length};
      });
      if(m)cut.push({ply,...m,over:m.sh>m.ch+1});
    }
    L.say(cut.length>=6,G+': the truncation walk actually measured the box at six or more plies',cut.length);
    if(q41){L.say(cut.length>=6&&cut.every(c=>!c.over),G+': q19 C - in the grade sheet the sentence is drawn whole at every ply walked (no box shorter than its text)',cut);
      L.note(G+': q19 C - the band clamp and its slack (#387, #397) are NOT CHECKED here: on an upright phone the sentence has no band box; they still hold where the band draws it');}
    else L.say(cut.every(c=>c.clamp&&c.clamp!=='none'),G+': the box CLAMPS rather than merely hiding overflow, so when the sentence does not fit an ellipsis is drawn and the user can see there is more. #387: a box with overflow:hidden and no clamp cuts silently',cut.map(c=>c.clamp)[0]);

    /* #397 (uat394-rev-why-clips-fourth-line-320): AND THE CLAMP BEING SET IS NOT ENOUGH, which is the
       assertion above being too weak and the headless UAT lane proving it with a pixel scan the same night.
       A clamp counts LINE BOXES; overflow:hidden decides where the CONTAINER ends. They are different boxes.
       The old box was 58 tall for a 3-line clamp at line-height 16.9, so three lines took 50.7 and left 7.3px
       of slack - and the fourth line painted into that slack and was cut at the box edge, under an ellipsis
       that had already ended the sentence. Measured at 320 on ply 19: FOUR ink bands, the fourth only 5 rows
       tall where a full line is 13. So assert the geometry that makes it impossible rather than the property
       that merely suggests it. */
    const slack=cut.map(c=>({ply:c.ply,ch:c.ch,need:+( (c.clamp&&c.lh)?(c.clamp*c.lh):0 ).toFixed(2),slack:+(c.ch-((c.clamp&&c.lh)?c.clamp*c.lh:c.ch)).toFixed(2)}));
    if(!q41)L.say(slack.length>0&&slack.every(x=>x.need>0&&x.slack<1.0),G+': THE CONTAINER IS NO TALLER THAN THE LINES ITS CLAMP ALLOWS - less than 1px of slack, so there is nowhere for a fourth line to paint. 7.3px of slack is what let one paint and be cut at #394, and asserting only that a clamp was set could not see it',slack);
    // NOT an assertion that nothing is ever truncated - on a phone some sentences genuinely will not fit,
    // and CLAUDE.md says so. This RECORDS how often, because removing the bubble took the roomier of the
    // two readouts away and the honest thing is to publish that number rather than estimate it.
    L.note(G+': sentence overflows the 3-line box at '+cut.filter(c=>c.over).length+' of '+cut.length+' plies walked (RESIDUAL of removing the bubble, recorded not asserted): '+JSON.stringify(cut.map(c=>({p:c.ply,len:c.len,over:c.over}))));

    // ── ANALYSIS MODE: still no bubble, and now trivially so. Kept because entering analysis is the one
    // state transition that used to be able to resurrect it, and a removed element must stay removed.
    await R.goPly(b,32);
    await b.settle(400);
    const preAna=await rect(b,'[data-ct="rev-why-txt"]');
    L.say(!!preAna&&preAna.text.length>10,G+': PRECONDITION - ply 32 has a sentence before analysis is entered');
    await b.tapCt('rev-fab',700);
    await b.settle(400);
    const inAna=(await b.texts()).some(x=>/Exit analysis/.test(x));
    L.say(inAna,G+': PRECONDITION - analysis mode was actually entered from ply 32. An assertion about a state never reached is not an assertion (#385)');
    // NOT A NAME TRIPWIRE ANY MORE [#550; jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29]. This line
    // read only `[data-ct="coach-bubble"]`, a name that occurs 0 times in app.js, so it could not fail - and unlike the five tripwires
    // above it carried no label saying so and had no hit test behind it in this state. Analysis mode is the one transition named as able to
    // resurrect an overlay, so it now gets the SAME nine-point square hit test as ply 31, on the board as it stands in analysis mode;
    // the name check is kept as a labelled tripwire beside it. Control: an overlay painted over the board's top third only while
    // anaMode is on reddens this line and nothing at ply 31.
    const bdA=await b.board();
    L.say(!!bdA&&bdA.w>100,G+': PRECONDITION - the board is on screen in analysis mode, so the hit test below has a board to test',bdA&&bdA.w);
    const coverA=bdA?await coverTop(b,bdA):[{err:'no board in analysis mode'}];
    L.say(coverA.length===0,G+': in analysis mode too, every one of nine points across the TOP THIRD of the board hit-tests to a SQUARE - nothing covers it under any name',coverA);
    L.say(!(await seen(b,'[data-ct="coach-bubble"]')),G+': NAME TRIPWIRE - still no bubble in analysis mode');
    await R.states['analysis-exit'](b);

    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
    L.say(bad.length===0,G+': zero app errors beyond the allowed engine trap',bad.slice(0,3));
    await b.close();
  }
},'COACH-BUBBLE-REMOVED');
// SELECTOR-OPENED: coach-bubble control=6fef595 round 2: the analysis-mode line got the nine-point square hit test; c1 painted an overlay only in analysis mode, red; the name lines are labelled tripwires
// SELECTOR-OPENED: coach-say reading=tripwire round 4: a labelled NAME TRIPWIRE; the coverage is the nine-point square hit test beside it
// SELECTOR-OPENED: coach-eval reading=tripwire round 4: a labelled NAME TRIPWIRE; the coverage is the nine-point square hit test beside it
// SELECTOR-OPENED: rev-grade-sheet reading=presence B6 batch 17: the q41 line needs the sentence inside the sheet read through this hook
