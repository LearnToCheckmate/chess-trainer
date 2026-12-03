// regress/37-strip-sync.js  TC-RL-039, the move strip must follow the board. THE ONLY GUARD ON THIS FIX (#380).
//
// THE DEFECT. The strip scrolls itself to the current ply with a ref on the CURRENT CHIP:
//     const isCur = ply===i+1;   ... <span ref={isCur?(el=>{ ...closest('[data-mstrip]').scrollTo(...) }):undefined}>
// i starts at 0, so isCur is true for ply 1..N and NEVER for ply 0. There is no chip for the start position, so at
// ply 0 nothing pulled the strip back and it kept whatever scrollLeft it already had. Step to the end and tap ⏮ and
// the board says "Start position 0/N" while the strip still shows the last moves of the game - the two halves of the
// same screen disagreeing about where you are. Every other jump re-synced correctly, which is what made this a bug
// and not a design.
//
// MEASURED BEFORE THE FIX, in a clean browser: scrollLeft 1691 at 375x730, 1676 at 390x844, 1776 at 320x568 - in
// each case exactly scrollWidth-clientWidth, i.e. pinned to the far end. After: 0 at all three.
//
// THE FIX gives the container its own conditional ref for the one ply the chips cannot cover, in the same idiom.
//
// WHAT THIS GATE PROVES
//   1. The fixture is real: with the game fully stepped through, the strip IS overflowing and IS scrolled away
//      from the start. A gate that asserts scrollLeft===0 on a strip that never scrolls proves nothing, and that
//      is the shape of green this suite has been fooled by twice.
//   2. ⏮ from the end puts the strip back to 0 while the board reads 0/N.
//   3. So does stepping back from ply 1 with "‹ Prev" - a SECOND, independent path into ply 0. The re-sync must
//      follow the state, not the button that was pressed.
//   4. The chip ref still works: ⏭ from ply 0 scrolls the strip back to the far end. The fix must not pin it at 0.
//   5. The board does not move across any of it. A strip scroll is not a layout event.
//
// BRANCHES COVERED. `revCompact` is a stored user preference (localStorage ct_revCompact, default ON) and it
// changes this very row - it decides whether the strip is flanked by chevron arrows and how much padding it
// carries, so it changes both clientWidth and scrollWidth. Per CLAUDE.md, a gate covers EVERY branch the device or
// the user can select, so this runs compact AND classic at his real phone, plus 320x568 where the strip overflows
// hardest and the row is tightest.
//
// SEEDING CLASSIC IS NOT JUST ct_revCompact=0. A #339 one-time migration overwrites the stored preference on first
// load unless ct_revmig339 is already '1', so a run seeded with ct_revCompact=0 alone silently comes up COMPACT -
// which is what the first version of this gate did, reporting a classic branch it never entered. Both keys are
// seeded, and the branch is then ASSERTED from the painted screen rather than assumed from the seed.
//
// NEGATIVE CONTROL: proved RED against the #379 bundle, the build immediately before the fix, on all three runs -
// the ⏮ assertion fails there with scrollLeft still at the far end (537 of 537 at 375, 622 of 622 at 320).
// Note honestly which assertions do NOT discriminate: the step-forward-then-back path reads 0 on the broken build
// too, because stepping to ply 1 makes chip 1 current and its own ref scrolls the strip to the left edge. It is
// kept as a guard that the fix did not break the path that already worked, not as evidence of the defect.
// See claude/agents/REGRESSION-LOG.md.
//
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [jobs/four-gates-force-a-three-worker-pool-and-never-
// test-the-fallback-2026-09-27, doneWhen route 2 - the same route gates 51 and 66 took]. The single launch below (line 100) passes store:{ct_pool:'3'} alongside
// ct_revmig339 and ct_revCompact, so this gate runs the POOLED Stockfish path only.
//
// THIS IS THE BEST OF THE FOUR AND THE NOTE SAYS WHY, so the record is not flattened. This gate
// already sweeps BOTH ct_revCompact branches, asserts its fixture is real before asserting against
// it, asserts the state was reached, and pins the board per geometry AND per branch - which is the
// discipline the other three are being asked for. The engine branch is the one axis it does not
// sweep, and the reason is not a preference: it is unreachable from the harness, as below.
//
// WHICH BRANCH IS NOT COVERED, AND WHY IT CANNOT BE FROM HERE. Read off origin/main 7353e67 on
// 2026-10-07 by process-build lane 2, re-derived rather than copied: every line number the job and
// gate 51's header quote for these sites has MOVED, so a reader who trusts them lands in the wrong
// function.
//   chess.jsx:4080   const useSF=sfReadyRef.current?await ensureAna():false;
//   chess.jsx:4082   if(useSF){                 ... and its matching close is
//   chess.jsx:4245   }else{                     <- the minimax fallback, found by brace-matching from
//                                                  4082, not by eye.
//   chess.jsx:4007   poolWanted(), whose only override is ct_pool and whose test at 4009 is
//                    `if(_f>=1&&_f<=6)return _f` - so ct_pool SIZES the pool and selects nothing.
//                    ct_pool=1 is a ONE-WORKER STOCKFISH review, never the fallback engine.
//   chess.jsx:3586   the single assignment `sfReadyRef.current=true`, on the worker's own 'readyok'.
//                    Nothing a store value can reach sets it.
//   And there is no other switch: all 47 distinct ct_* keys in chess.jsx were enumerated and none
//   disables Stockfish. So no value this harness can put in localStorage selects the fallback, and
//   the gap is RECORDED here instead of being left as a silent default.
//
// WHAT WOULD CLOSE IT, AND IT IS NOT A CHANGE TO THIS FILE: one harness route that makes the worker
// fail so the app takes its own fallback - a chess.jsx change, outside the process-build allow-list,
// owned by test-authoring as jobs/no-harness-route-to-the-drill-capture-producer-2026-09-30 and as
// the wider ask on this job's own soTheAskIsNowWiderThanFourGates. One piece of harness would give
// gates 34, 35, 36, 37, 51 and 66 somewhere to point a second column; five gate edits would not.
'use strict';
const L=require('../lib');const R=require('../drive/review');   // #550 a21: R.navTap reaches First/Last in the streamlined review's more sheet
// ── PAGELOCK [#549 item (7); jobs/two-assertions-pin-docscrolly-which-is-zero-by-design-2026-09-28]. This gate used to
// assert `docScroll===0` on its own, and that number is 0 BY CONSTRUCTION here: index.html sets html,body{overflow:hidden}
// and body{position:fixed;inset:0}, so documentElement has no scrollable content whatever the app renders (gate 15's
// #416 antagonist injected 3000px into #root and docScroll stayed 0). A pin that cannot move pins nothing. What it was
// standing in for is the DESIGN - "#root scrolls, the page never does" - so the design's MECHANISM is asserted instead:
// four computed styles, each of which a CSS change can flip on its own. docScroll is printed beside them, never credited.
// Gate 15's PAGEFIX is the reference shape.
const PAGELOCK=(b)=>b.page.evaluate(()=>{const r=document.getElementById('root');
  const h=getComputedStyle(document.documentElement),bd=getComputedStyle(document.body);
  return {bodyPos:bd.position,htmlOvY:h.overflowY,bodyOvY:bd.overflowY,rootOvY:r?getComputedStyle(r).overflowY:null,
    docScroll:Math.round(document.documentElement.scrollHeight-document.documentElement.clientHeight)};});
const PAGELOCK_OK=(p)=>!!p&&p.bodyPos==='fixed'&&p.htmlOvY==='hidden'&&p.bodyOvY==='hidden'&&/^(auto|scroll)$/.test(String(p.rootOvY));
// CONTROL-RECORD: 3bb86e8 2026-11-06 total=46 red=3 scope=trial:541b28b94918 how=chess.jsx sets document.body.style.position=static at load, one change - the PAGELOCK pin red at kunal730/compact1, kunal730/compact0 and se/compact1 while docScroll still reads 0, so the docScroll===0 it replaced stays green on this bundle [#549 item (7)]
// CONTROL-RECORD: d76455f2 2026-12-03 total=49 red=12 scope=trial:7411c9123d8d how=#554 B2 q19 C, rev-compact's data-ply removed (f4cfdbf8's chess.jsx, trial #990) - the counter DENOMINATOR, the BOARD-at-start and the step lines red at kunal730 (both rows) and se/compact1; the re-key 49/0 on 47c224e35e5c
// CONTROL-RECORD: d76455f2 2026-12-03 total=49 red=3 scope=trial:f2eb76cc238c how=#554 B2 q19 C, the move strip's ply-0 scroll ref removed (chess.jsx [data-mstrip] ref, trial #990), the gate's own subject - 'the STRIP is back at the start too' red at kunal730 (both rows) and se/compact1 while every counter line stays green, so the counter is independent of the strip

// 16 plies of the Opera Game. Long enough that the strip overflows every geometry under test by a wide margin
// (measured: scrollWidth-clientWidth is over 600px at 375), short enough that three analyses fit the gate budget.
const PGN='[White "Morphy"] [Black "Duke"] 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 *';

const strip=(b)=>b.page.evaluate(()=>{
  const c=document.querySelector('[data-mstrip]');
  if(!c)return null;
  return {left:Math.round(c.scrollLeft),max:Math.round(c.scrollWidth-c.clientWidth),w:Math.round(c.clientWidth)};
});
// "<ply>/<total>" lives in the nav row next to ⏮/⏭. Read it so every strip claim is anchored to what the BOARD
// says the position is - the whole defect is the two disagreeing, so measuring one without the other is half a
// measurement.
/* #554 q19 C (65bdd101): on an upright phone the "<ply>/<total>" span is inside the grade row (rev-move-line), which q19 C draws only in the
   grade sheet, so the old reader found nothing and read null at every ply. The ply is read instead from rev-compact's data-ply/data-plies
   (chess.jsx, rev-compact: 'the band says where it is for a reader that does not open it') - the app's own ply state, on the band, with no
   sheet opened. NOT from the strip's current chip, deliberately: the strip is the thing under test here, and a counter read off it would make
   the check and the thing checked the same object. The painted "<n>/<n>" span is still read first wherever it is drawn (off q19). */
const counter=(b)=>b.page.evaluate(()=>{
  for(const e of document.querySelectorAll('span')){
    if(e.children.length)continue;
    const t=(e.textContent||'').trim(); const m=/^(\d+)\/(\d+)$/.exec(t);
    if(!m)continue;
    const r=e.getBoundingClientRect(); if(r.width<2||r.height<2)continue;
    return {ply:+m[1],total:+m[2],src:'span'};
  }
  const c=document.querySelector('[data-ct="rev-compact"][data-ply]');
  if(c&&/^\d+$/.test(c.getAttribute('data-ply')||''))return {ply:+c.getAttribute('data-ply'),total:+(c.getAttribute('data-plies')||0),src:'rev-compact'};
  return null;
});

// One ply forward or back. COMPACT review flanks the strip with chevron arrows (aria-label "Previous move" /
// "Next move"); CLASSIC review has a separate nav row reading "‹ Prev" and "Next ›" and no arrows at all. Both are
// reachable by the same user, so the helper uses whichever this branch actually paints and SAYS which - a gate that
// silently skipped the step on one branch would report a pass it never measured.
const step=async(b,dir)=>{
  const l=b.page.locator('[aria-label="'+(dir>0?'Next move':'Previous move')+'"]');
  if(await l.count()&&await l.first().isVisible().catch(()=>false)){await l.first().click();await b.settle(700);return 'strip arrow';}
  await b.tapText(dir>0?/^Next ›$/:/^‹ Prev$/,{wait:600});await b.settle(700);return dir>0?'"Next ›"':'"‹ Prev"';
};

async function reviewed(b){
  await b.tile('Review');
  await b.page.locator('textarea').first().fill(PGN);
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});
  await b.settle(500);
  await b.tapText(/^Start review/,{wait:900}).catch(()=>{});
  await b.settle(600);
}

L.run(async()=>{
  const runs=[
    {geo:'kunal730',compact:'1',what:'375x730 column, compact review (the stored default)'},
    {geo:'kunal730',compact:'0',what:'375x730 column, a profile that STORED ct_revCompact=0. #548 item (103) retired the Classic layout (Kunal, questions/B8-LAYOUT pick (3)), so this run now asserts it comes up COMPACT and the strip still syncs there'},
    {geo:'se',       compact:'1',what:'320x568, where the strip overflows hardest'},
  ];
  for(const r of runs){
    const tag=r.geo+'/compact'+r.compact;
    L.note('--- '+tag+': '+r.what);
    const b=await L.launch(L.geoOpts({geo:r.geo,name:'strip-'+r.geo+'-c'+r.compact,store:{ct_pool:'3',ct_revmig339:'1',ct_revCompact:r.compact}}));
    await b.open();
    await reviewed(b);

    // The branch, measured. Compact paints the chevron arrows beside the strip; classic paints none and carries a
    // "‹ Prev" / "Next ›" nav row instead. Asserting it here is what stops this gate from running the same branch
    // three times and calling it coverage.
    const arrows=await b.page.locator('[aria-label="Next move"]').count();
    L.say(arrows>0,tag+': the run is genuinely in COMPACT review'+(r.compact==='0'?' even though the profile stored ct_revCompact=0 - the retired Classic layout is unreachable':'')+' - strip chevrons present: '+arrows,{arrows});

    const s0=await strip(b),c0=await counter(b);
    L.say(!!c0&&Number.isInteger(c0.ply)&&c0.total>0,tag+': DENOMINATOR the position counter reads a number on the review screen (ply '+(c0&&c0.ply)+' from '+(c0&&c0.src)+') - a counter that reads nothing is red here by name, not a null below',c0);
    L.say(!!s0,tag+': the move strip is on the review screen',s0);
    const m0=await b.metrics();

    // --- to the end of the game. This is what leaves the strip scrolled away.
    await R.navTap(b,'Last move');await b.settle(900);
    await b.settle(900);
    const sEnd=await strip(b),cEnd=await counter(b);
    L.say(!!sEnd&&sEnd.max>200,tag+': THE FIXTURE IS REAL - the strip overflows its box by '+(sEnd&&sEnd.max)+'px, so "scrolled to 0" is a claim that can fail',sEnd);
    L.say(!!sEnd&&sEnd.left>sEnd.max*0.5,tag+': at the last ply the strip really is scrolled away from the start (left '+(sEnd&&sEnd.left)+' of '+(sEnd&&sEnd.max)+')',{strip:sEnd,counter:cEnd});

    // --- 2. ⏮ : the reported path into ply 0
    await R.navTap(b,'First move');await b.settle(900);
    await b.settle(1200);
    const sTop=await strip(b),cTop=await counter(b);
    L.say(!!cTop&&cTop.ply===0,tag+': ⏮ put the BOARD at the start position',cTop);
    L.say(!!sTop&&sTop.left===0,tag+': and the STRIP is back at the start too (scrollLeft '+(sTop&&sTop.left)+', was '+(sEnd&&sEnd.left)+' before the tap). This is the defect: ply 0 has no chip, so nothing used to pull the strip back.',{strip:sTop,counter:cTop});
    const mTop=await b.metrics();
    // #384 (derived test-lane item 6): the board-movement assertion nearby compares two MEASURED values and
    // nothing else, so it is true of a board that has been the wrong size since before the first sample. That is
    // exactly what left 10-gameover passing 12 of 12 on a board 16px wrong. Pinned for the same reason; measured on #383.
    const WANTW={'kunal730/compact1':375,'kunal730/compact0':375/* #548 (103): was 336 on the retired Classic layout; a stored '0' now renders compact. #550 a21: 349 -> 354, the eval bar went above the board and 375x730 binds by height. batch 13 (job 104 with 12, e7a59c2f, his FB-07 'full width'): Review's rows give way before the board narrows, so 354 -> 375 and se 264 -> 320, measured in the #552 suite (552-all.log) */,'se/compact1':320};
    if(WANTW[tag]!=null)L.say(!!mTop.board&&Math.abs(mTop.board.w-WANTW[tag])<0.6,tag+': the review board is '+WANTW[tag]+' wide - the measured size for this geometry AND this branch, so a board wrong from the start cannot pass here',{measured:mTop.board&&mTop.board.w,want:WANTW[tag]});
    L.say(!!m0.board&&!!mTop.board&&Math.abs(m0.board.w-mTop.board.w)<0.6&&Math.abs(m0.board.top-mTop.board.top)<0.6,
          tag+': the board did not move across the end-and-back trip (w '+(m0.board&&m0.board.w)+' -> '+(mTop.board&&mTop.board.w)+', top '+(m0.board&&m0.board.top)+' -> '+(mTop.board&&mTop.board.top)+')');

    // --- 4. the chip ref still works: forward again must scroll the strip back to the far end
    await R.navTap(b,'Last move');await b.settle(900);
    await b.settle(1200);
    const sBack=await strip(b);
    L.say(!!sBack&&sBack.left>sBack.max*0.5,tag+': ⏭ scrolls the strip forward again - the container ref fires only at ply 0 and does not pin the strip there',sBack);

    // --- 3. the SECOND path into ply 0: step back one ply at a time. The re-sync must track the STATE.
    await R.navTap(b,'First move');await b.settle(600);await b.settle(700);
    const via=await step(b,1);
    const c1=await counter(b);
    await b.settle(500);
    await step(b,-1);await b.settle(1200);
    const sPrev=await strip(b),cPrev=await counter(b);
    L.note(tag+': the second path stepped with '+via);
    L.say(!!c1&&c1.ply===1,tag+': one step forward from the start really did reach ply 1, so the step back below is measured and not skipped',c1);
    L.say(!!cPrev&&cPrev.ply===0,tag+': stepping back one ply from ply 1 reaches the start position again',cPrev);
    L.say(!!sPrev&&sPrev.left===0,tag+': reached that way the strip is at 0 as well - the re-sync follows the POSITION, not the ⏮ button',{strip:sPrev,counter:cPrev});

    const mEnd=await b.metrics();
    // What this gate owns is that a strip scroll stays INSIDE the strip: the document itself must never gain a
    // scroll from it. `over` is asserted only on the compact screen, which is the one-screen layout and is meant to
    // fit. The CLASSIC screen is the pre-#337 long layout and measures over=393 at 375x730 on the #379 bundle, i.e.
    // before this change and unrelated to it - noted with its number rather than asserted, because a gate that
    // fails on a pre-existing condition it did not cause blocks every later build. Filed as a finding instead.
    const pl=await PAGELOCK(b);
    L.say(PAGELOCK_OK(pl),tag+': the document itself cannot scroll - body position '+(pl&&pl.bodyPos)+', html/body overflow-y '+(pl&&pl.htmlOvY)+'/'+(pl&&pl.bodyOvY)+', #root overflow-y '+(pl&&pl.rootOvY)+' (docScroll '+(pl&&pl.docScroll)+', printed, 0 by construction) - so a strip scroll stays inside its own box [#549 item (7): was docScroll===0 alone, which could not fail]',pl);
    // #548 (103): every run is compact now (the Classic layout is retired), so the fit is asserted on all three.
    L.say(mEnd.over.over<=0,tag+': the compact review screen still fits its viewport after all of that',mEnd.over);
    await b.shot('strip-'+r.geo+'-c'+r.compact+'-ply0');
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
    L.say(bad.length===0,tag+': no app error beyond the allowed engine trap',bad.slice(0,2));
    await b.close();
  }
},'STRIP-SYNC');
