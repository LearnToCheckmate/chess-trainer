// regress/48-lesson-flow.js   THE LESSON SCREEN AS A FLOW: the note box, the demo transport, the practice
// control row, the hint, and the fixed footer that sits over all of them. Authored 2026-09-15 by the test
// authoring lane (claude/stories/LESSON-LANE-2026-09-15.md, US-LS-01 … US-LS-10 / TC-LS-001 … TC-LS-034). [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
//
// Every number below was MEASURED on the running build - the committed bundle #397 - 2026-09-14 22:56 ET,
// served by gates/lib.js's default path, and then re-measured identical on a local build of chess.jsx at
// commit 0f4b728 (stamp #900). Nothing here is inferred from source; where a line cites chess.jsx it is citing
// the REASON for a number, never the evidence for it.
//
// WHY A SECOND LESSON GATE. 11-lesson.js guards ONE property and guards it well: the board's SIZE and the
// note box's 75px height across five geometries, plus the footer glyph sizes from #394. It drives the screen
// through the PREVIEW GALLERY (cards 3 and 4), so it never opens a lesson the way Kunal does, never reaches
// practice past the first move, never touches the hint, the ⋯ sheet, the note sheet or the transport, and has
// no assertion that fails if any of them breaks. This file is that guard. It drives the screen the long way -
// Home → Discover → Openings → the Italian Game row - through gates/drive/lesson.js.
//
// NUMBERING: 46 is the highest number in gates/regress on 0f4b728, so 47 LOOKS free and is NOT. The Menu and
// settings lane published gates/regress/47-menu.js on 2026-09-15 01:50 ET (docs/menu-lane in the tracker
// artifact) and it has not been pasted yet, so it does not appear in the clone. This file is 48 so that both
// can land without either being renumbered - the mistake 46-play.js records having had to fix after the fact.
// gates.sh runs gates/regress/*.js in NAME order, so the number is ordering only.
//
// WHAT IT GUARDS
//   US-LS-01  the demo board is a PINNED size per geometry and its top is 92 at every geometry
//   US-LS-02  nothing scrolls on either axis, in demo or practice
//   US-LS-03  the note box is EXACTLY 75 tall on every ply, whatever the note says (#366), and its width is
//             min(100vw, board+44) on an upright phone (98vw until #550 cg6 FMT-A-08)
//   US-LS-04  a note too long for three lines gets the "more ▾" badge, and only then; tapping it opens a sheet
//             in which the whole note fits UNCLIPPED; closing it leaves the board where it was
//   US-LS-05  the demo transport: ▶ paused, ⏸ playing, ↻ at the end; Back at ply 0 is a no-op; ten Forwards
//             walk the Italian Game line exactly
//   US-LS-06  the fixed footer is 61 tall, pinned to the bottom, and carries five buttons in demo and TWO in
//             practice - and NO laid-out control is hidden underneath it
//   US-LS-07  the practice control row is ⟳ 💡 ↻Try-again ⋯, 44 tall, the board's own width, and fits inside
//             a 320 screen with the short label (#384)
//   US-LS-08  hints are on by default and paint EXACTLY the two squares of the book move; 💡 turns them off
//             and on again, and the board does not move either way
//   US-LS-09  a wrong move changes nothing on the board and does not advance the progress bar; ↻ Try again
//             puts the lesson back to move 0; a correct move advances it one step and moves the hint on
//   US-LS-10  the ⋯ sheet's prev/next row names the neighbouring lessons and disables the end it is at
//
// PINNED, NOT SELF-COMPARED - the #381 rule that 10-gameover.js and 46-play.js were both fixed for. A board
// compared only against itself is true of a board that has been the wrong size since before its first sample.
// If a deliberate change moves one of these, move it HERE with the change; never re-pin it to whatever the
// build now happens to produce. The three 320x568 numbers agree with 11-lesson.js by measurement, not by
// import: if the two ever disagree one of them has been re-pinned and that is the finding.
//
// THE FIVE MEASUREMENT RULES, AND WHERE EACH ONE BITES HERE
//  1. #root carries overflow-y:auto by design, so document.scrollingElement NEVER scrolls in this app. Reach
//     is measured with L.over() and hit-testability with elementFromPoint; nothing here reads docScrollY to
//     conclude anything is unreachable. NOTE the note box has its OWN scroller (chess.jsx:5058, className
//     "scroll"): scrollHeight > clientHeight there means the note is long, NOT that it is unreachable - it
//     scrolls, and the sheet is the other way to it. TC-LS-010 measures the affordance, not a false P0.
//  2. getBoundingClientRect() includes CSS transforms and every piece sits in scale(1.06) (measured in the DOM
//     above: <div style="transform: scale(1.06)"> wrapping each <img>). NOTHING here measures a piece box. The
//     board is the CSS grid (L.board()) and the position is read as a per-square PIECE IDENTITY signature, so
//     "the board did not change" is a fact about pieces rather than about pixels.
//  3. locator.click() auto-scrolls its target into view, so a control a thumb cannot reach passes for the
//     harness. Every control-row rect in TC-LS-018…021 is taken BEFORE anything on that row is tapped.
//  4. L.over() is blind to position:fixed children of #root - and the lesson footer IS one (chess.jsx:6311,
//     zIndex 471). So over() <= 0 proves NOTHING about the footer, and a gate that stopped there would be
//     measuring the screen behind the overlay. TC-LS-016 measures the footer separately and asserts no
//     laid-out control's bottom passes its top.
//  5. The bundle stamp is printed by lib.js on every launch and read back by b.stamp() - if a run's output
//     does not say what it measured, it is not evidence.
//
// NEGATIVE CONTROLS - NINE, ALL RUN, because a green that has never been disproved is worth nothing and two
// gates in this repo were caught passing their own breakage. Each is a one-line edit to a SCRATCH copy of
// chess.jsx, built to a trial bundle OUTSIDE the repo and served through CT_APP; chess.jsx was restored after
// every build and the repo is untouched. Baseline both ways: 189 pass / 0 fail on the committed #397 AND on a
// #900 built from chess.jsx at 0f4b728.
//   NC1  note box  height:75 -> height:95
//        -> 27 red. The note assertions go first, then the BOARD: top 92 -> 112 and, at 320, w 270.9 -> 222.9.
//           This is the #381 lesson again - 20px added to a box silently resizes the board, and only a pinned
//           number sees it.
//   NC2  {noteOver&&<span data-ct="lesson-note-more" -> {false&&...
//        -> 3 red, one per geometry, and ONLY 'the "more ▾" badge appears'. The long note still overflows and
//           the sheet still opens; what is lost is the only thing that tells Kunal there is more to read.
//   NC3  the ↻ label threshold  vp.w<=340 -> vp.w<=300
//        -> 1 red, and only at 320: the label reads "↻ Try again". THE ROW-FITS ASSERTION STAYS GREEN, which
//           is a fact about the app worth writing down: minWidth:0 alone is enough to keep the row on a 320
//           screen. See NC9.
//   NC4  hintMove  return findMoveBySAN(game,learnLine[openStep]) -> return null
//        -> 12 red, all four hint assertions at all three geometries, and nothing else.
//   NC5  Back a move  setDemoPly(p=>Math.max(0,p-1)) -> setDemoPly(p=>p-1)
//        -> 12 red. The ply-0 boundary goes red as intended, but so do the line walk, the ↻ label and the
//           "Other lines (3)" button, because drive/lesson.js rewinds with Back and the demo ends up at ply
//           -40. Recorded as an OVER-BROAD control: it proves those four assertions are live, it is not a
//           clean single-property disproof of the boundary one.
//   NC6  the footer's own padding  '8px 12px calc(8px + …)' -> '2px 12px calc(2px + …)'
//        -> 9 red, exactly the three footer-geometry assertions at three geometries.
//   NC7  the ↻ button  flex:1,minWidth:0 -> flex:1   (the #384 defect, half of it)
//        -> 0 red. 189 pass. THE DEFECT DOES NOT REPRODUCE from this edit alone, because the label has
//           already shortened to "↻ Again" by then and its min-content fits. Written down rather than
//           quietly dropped: #384 shipped two fixes and EITHER ONE alone holds the row on a 320 screen.
//   NC8  the footer's bottom padding  calc(8px + …) -> calc(120px + …)   (the footer grows to 173 tall)
//        -> 16 red, and this is the one that disproves the rule-4 assertions. L.over() still reads over<=0 at
//           every geometry - the column still ends at the viewport - while four demo controls sit UNDER the
//           footer and none of them is hit-testable. A gate that had stopped at over()<=0 would have been
//           green on a screen whose "✋ Now I'll try it" cannot be tapped.
//   NC9  NC3 AND NC7 together (long label at 320 AND no minWidth:0)
//        -> 3 red at 320, and the row's right edge measures 323.1 on a 320 screen. That is #384's own number,
//           3.1px off, reproduced exactly. This is the control that disproves 'the whole row is inside the
//           viewport'; NC3 and NC7 each alone do not, and that is a property of the app, not of the gate.
// ── PASTED AND CONTROLLED BY THE BUILD SESSION, 2026-09-16 at #403. ─────────────────────────────────────────
// Recovered from claude/stories/LESSON-LANE-2026-09-15.md (staged in the tracker's docs collection as [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
// `lesson-lane`), which had been published as run since 2026-09-15 and executed nowhere -
// standing-a-c2-gates-claimed-not-in-git. The paste is faithful: it returned the lane document's own baseline
// of 189 PASS / 0 fail on first run, against the #400 bundle rather than the #397 one it was measured on.
//
// THEN IT ABORTED TWICE UNDER ITS OWN STRONGEST CONTROL, AND THAT CHANGES A NUMBER IN THE LANE DOCUMENT.
// D.tapBtn throws when no button matches and L.run catches at the top level, so one absent control ended the
// whole run. Two sites did it: the /^Hints$/ taps (TC-LS-024..026) and /^Try again$/ (TC-LS-030/031). Both are
// now guarded the way CLAUDE.md requires - a separate assertion that the control is tappable at all, then the
// dependent assertions failing closed rather than the file stopping. #393 lost ninety assertions to exactly
// this and the rule was written down then; it did not travel into a gate authored two weeks later.
//
// WHAT THE ABORTS WERE HIDING, measured on the same NC8 bundle three times as the guards went in:
//     as pasted      16 FAIL / 32 PASS   -  48 of 189 assertions ran, aborted at /^Hints$/
//     one guard in   23 FAIL / 34 PASS   -  57 ran, aborted at /^Try again$/
//     both guarded   38 FAIL / 157 PASS  - 195 ran, no throw
// So the lane document's "NC8 -> 16 red" is 16 of the 48 that RAN, not of 189, and 141 assertions were never
// exercised by the control it calls its most important one. The true figure is 38 of 195. The document does not
// mention the abort, which is the #402 class candidate exactly: a control result recorded without the caveat
// that the run stopped early. Its CONCLUSION survives intact and is the reason this gate is worth having - see
// below - but the number did not.
//
// NC8 REPRODUCED, and it is the control that justifies the whole file. Footer bottom padding
// calc(8px + inset) -> calc(120px + inset) at chess.jsx:6378, trial bundle md5 b910273b8584:
//   -> the footer measures 173 tall, and FOUR demo controls sit at y 417.9 underneath it, none hit-testable.
//   -> AND `nothing scrolls vertically in the demo` STAYS GREEN THROUGHOUT:
//      {"bottom":568,"vh":568,"over":0,"scrollY":0,"docScroll":0}
//      A gate that had stopped at L.over() <= 0 would have reported green on a screen whose
//      "✋ Now I'll try it" cannot be tapped. That is the lane document's central claim and it is exact.
// chess.jsx restored and md5-verified to 688815d19019 after every trial build; app.js never written.
//
// NOT RE-RUN HERE, said plainly rather than implied: NC1..NC7 and NC9 rest on the lane document's recorded
// evidence. NC9 is the one worth doing next - it is the only control that disproves `the whole row is inside
// the viewport`, and the document notes that neither NC3 nor NC7 alone does.

'use strict';
const L=require('../lib');
// ── TWO BLOCKS AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 546 s: some forty browsers one
// after another, nearly all of it fixed settles with the machine idle. Its blocks go on gates/drive/stage.js now, two wide, each through the same steps and settles as
// before; a block that walks its sizes itself still does. The one line that reads the three big sizes together (TC-LS-017, the sizes where the note sheet was driven)
// waits for them. Two sizes are driven at once, so each has its own skip reason (sayWith, under `say` below) where the file had one for all: a size that leaves its
// practice row to the lesson bar never silences the size beside it. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one block at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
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
// CONTROL-RECORD: 2184ab23 2026-12-23 total=328 red=5 scope=trial:6b461e92060a how=batch 18 B3 QA33, THE LESSON THREE's phone member moved to kunal761 and its two pins re-measured there (board top 225.9, note box 132.4): a CSS rule injected into chess.jsx that paints ONLY at height 740-780 and width <= 380 (375x761, not 375x730): the lesson note pushed 24px, Start game 60px, the drill verdict's pz-top divs clipped to 14px (trial 6b461e92060a over the #557 head 5a9859a1's chess.jsx) - at kunal761 the demo board top, the demo and practice no-move lines, the long-note board line and the practice board top red (board at 236.4); se and 390 green; the head (trial a298cc24cc66) 328/0
// CONTROL-RECORD: 4b6f9ddf 2026-12-01 total=282 red=47 scope=trial:fcb228ea9ec7 how=#554 item 116 (Q28), THE TREE BEFORE THE CHANGE (aec6e635's chess.jsx, src cd337accb349): the re-pinned lines red - board top 48 and the foot 55 / 102 at se, kunal730 and 390, the foot row's order in the demo and practice, the row under the board present, the foot row's 8px-gutter width, [demo-m0] no Flip in the foot row, TC-R78c, TC-LS-039, TC-LS-040 and TC-LS-042's played-move count; the rest green; the fix 294/0 (trial ec85a531474c)
// CONTROL-RECORD: ad06ff3 2026-11-11 total=480 red=3 scope=trial:762fd238c730 how=#550 item (130): the tree before the Flip row shrinks to 12px (the row at 14px under rowNarrow) - at 375x520 [endgame-demo-end] the Flip branch is 4.05px past its own row (the containment line), the row's tracks need 227.23px against the 196 pin, and the residual is the band - exactly those three red; the (130) trial 4fe71d55db29 reads 480 pass, 0 fail (the run's tail overlapped an edit to lessons.js at 15:58Z that removed four MORE lessons this gate does not open; its totals equal the earlier full run on the same bundle, 477 pass / 3 fail)
// CONTROL-RECORD: 48d695d 2026-11-11 total=474 red=18 scope=trial:d3c0e83a78c9 how=#550 item (47): the lesson footer's More actions button given marginRight:-60 (pushed 60px past the edge) - TC-INV-05c's practice-m0 sweep red at 320x568, 375x730 and 390x844, plus the row-containment, row-width, hit-test, label-budget and viewport lines of the practice and wide-and-short loops that the same push moves; demo-end and every other line green
// CONTROL-RECORD: 3bb86e8 2026-11-06 total=420 red=5 scope=trial:541b28b94918 how=chess.jsx sets document.body.style.position=static at load, one change - the PAGELOCK pin red at short375, 390x568, 375x520, 320x520 and 320x540 while docScroll still reads 0, so the docScroll===0 it replaced stays green on this bundle [#549 item (7)]
// CONTROL-RECORD: 73e599c 2026-11-06 total=462 red=76 scope=trial:a6430f9419d6 how=chess.jsx with the rail-more chip never rendered (false&&railMore) and the demo action row given marginTop 400 in portrait - TC-R78b red at 956x440 and 568x320 (silent step, every below-fold control missed), TC-R78c red at kunal761, kunal730, kunal and se [#549 item (43)]
// CONTROL-RECORD: a539615 2026-11-06 total=441 red=20 scope=trial:7ae631c1fa7b how=chess.jsx demo row gap 6->16 plus +40 board trim in learn mode, one bundle - the DEMO_NEEDED and FLIP_NEEDED term pins red at all five wide-and-short geometries (TC-INV-05d) and both latch detectors (DEMO_SETTLED, _legalBoard) red at 320x520 where the board moved 231.19 to 223.19 (TC-INV-05h); green bundle c44ba782cebd 441 pass 0 red
// CONTROL-RECORD: e4a169a 2026-11-12 total=480 red=3 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: 375x520 [endgame-demo-end]: the Flip branch is CONTAINED in its own ro
// CONTROL-RECORD: 1eea4384 2026-12-02 total=285 red=3 scope=trial:f3705861f6b6 how=#554 seat B4 AUD-L13 re-key (the long-note box is 75 plus whole lines; badge and sheet where it still overflows, whole where it fits): the fix's chess.jsx with the grown box 6px off a whole line - the box line red at se, kunal730 and 390 (100.1, 138.4, 119.3); the fix 285/0 (trial 96af7bbac735)
// CONTROL-RECORD: cc278cb4 2026-12-08 total=285 red=10 scope=trial:1a9202de1281 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the gate's last change (c186c214's chess.jsx, before his q17 top row) - red: ; run against the trial bundle with CT_SRC that tree's chess.jsx
// CONTROL-RECORD: 2822c87e 2026-12-14 total=320 red=21 scope=trial:2ba9e50e7438 how=batch 17 B4 QA5, TC-LS-DEMOLATCH: the #556 tree with a latch forced in the lesson DEMO only (SQ's _trim = boardTrim + 40 while mode is learn and learnPhase is demo, built with CT_OUT) - TC-LS-DEMOLATCH red at both states of short375, 390x568, 375x520, 320x520, 320x540 and 320x568 (12: 318.88/287.19/300.39 against 342.88/295.19/303.19/320, 'SMALLER: the board latched'); green at 375x761, where the board is width-bound and the trim leaves it 375.03; the other 9 red are gate 48's se demo and practice pins (board 318.9 at top 125, note box 75) seeing the same shrink
// CONTROL-RECORD: 0b7517de 2026-12-16 total=320 red=10 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) the demo foot row (pick A) red at se, kunal730 and 390, the practice foot row at the same three, 'the practice row is exactly' and 'the row is the foot row ... Flip at the right end' at kunal730 and 390 (both lines do not run at 320). Trial 35612533357e 320/0
// CONTROL-RECORD: 9a293efc 2026-12-23 total=328 red=4 scope=trial:e5a69f41f769 how=batch 18 B8 LY21's audit gap, the foot row's count row held by name and in order (Previous lesson, Lesson 1 of N, Next lesson): the run head with the lesson's count box a plain box again (gates/pairs/breaks/557-430-lesson-count-a-plain-box-again.diff) - the demo's and the practice's foot-row lines red at kunal761 and 390 (two names, not three), every other line green; the real tree (trial 66c5a5c67ca8) 328/0
// CONTROL-RECORD: 62886522 2026-12-23 total=4 red=1 scope=env:CT_G48_ONLY=node how=#557 LS17 B9, the node half alone (TC-LS-038) with CT_LESSONS a copy in which King & Rook Mate starts with the lone king on the 8th rank - the 'starts OFF the edge' line red; this tree 4/0. The re-keyed line TC-LS-043 (King & Pawn in place of King & Queen) has NOT been run against a control: CT_G48_ONLY=043 on a bundle whose lessonMovePos counts the other side's moves is the one to run
// CONTROL-RECORD: 0b642105 2026-12-26 total=318 red=1 scope=trial:559ca26b63d3 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--48.json, break the-lesson-bubble-cannot-be-scrolled: the lesson bubble's text is cut where it should scroll (overflow hidden): a script can still move it, a finger cannot - red: "se: and in the sheet the whole note is laid out UNCLIPPED (the bubble: 119 of..."; each of them passes on the code as it stands (318 of 318 in the checks' own run, 557-subset-all.log)
// CONTROL-RECORD: 0b642105 2026-12-26 total=318 red=1 scope=trial:8373e5ab56f1 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--48.json, break the-lesson-bubble-drops-the-notes-end: the bubble holds the first 210 characters of the note and nothing says that there is more - red: "se: the sheet carries at least as much text as the box: every letter of the..."; each of them passes on the code as it stands (318 of 318 in the checks' own run, 557-subset-all.log)
const D=require('../drive/lesson');
/* #550 re-keyed (formatting audit FMT-A-05, Kunal's pick 12 Nov; run-answers a42): on a SHORT upright phone (vh<700) the lesson's rows under the board fold into the lesson bar - Now I'll try it
   is a bar button, Other lines is in the ⋯ sheet, the practice row (Flip, Hints, Try again) sits in the bar - so the assertions about those
   rows UNDER the board have no subject there. They are NOTED as not run, never credited; gate 139 (TC-R215f/g) asserts the bar. */
let SKIP=null;const say=(ok,msg,d)=>SKIP?L.note('NOT RUN ('+SKIP+'): '+msg):L.say(ok,msg,d);
const sayWith=(why,ok,msg,d)=>{const was=SKIP;SKIP=why;const r=say(ok,msg,d);SKIP=was;return r;};   // [batch 18 QA50] the same line for a block that keeps its own skip reason (say() runs to its end at once, so nothing beside it sees the switch)
const SHORT=(vh)=>vh<700;

// ── local helpers ────────────────────────────────────────────────────────────────────────────────────────
// The fixed lesson footer. It has no data-ct (chess.jsx:6311); zIndex 471 is its only unique mark, so that is
// what identifies it. Deliberately NOT matched on its height, which is one of the things under test.
// batch 18 LS14 RE-KEY (jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20, his C2):
// at 700 tall and up the foot is IN THE COLUMN under the board (data-flow 1: 8 of gap, the icon row, 6, the Lesson N of M row = 102), not a bar
// fixed at the screen's foot; flow says which, and bb is the board's bottom it must start at.
const footer=(b)=>b.page.evaluate(()=>{const f=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='471')||document.querySelector('[data-ct="lesson-footer"][data-flow="1"]');
  if(!f)return null;const r=f.getBoundingClientRect();const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return {top:+r.top.toFixed(1),h:+r.height.toFixed(1),bottom:+r.bottom.toFixed(1),vh:innerHeight,flow:f.getAttribute('data-flow')==='1',bb:g?+g.getBoundingClientRect().bottom.toFixed(1):null,
          btns:[...f.querySelectorAll('button')].map(x=>x.getAttribute('aria-label'))};});
// Every LAID-OUT (non-fixed) button, with its rect, whether it is under the fixed footer, and whether a tap at
// its centre would actually reach it. Rule 1's second half: reachability is elementFromPoint, never scrollY.
const laidOut=(b)=>b.page.evaluate(()=>{
  const f=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='471');
  const ft=f?f.getBoundingClientRect().top:1e9;
  return [...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;
      let p=x;while(p&&p!==document.body){if(getComputedStyle(p).position==='fixed')return false;p=p.parentElement;}return true;})
    .map(x=>{const r=x.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      return {t:((x.innerText||'').replace(/\s+/g,' ').trim()||x.getAttribute('aria-label')||'').slice(0,26),
              bottom:+r.bottom.toFixed(1),underFoot:r.bottom>ft+0.5,own:!!(hit&&(hit===x||x.contains(hit)))};});});
// The practice control row, matched on its aria-labels (chess.jsx:5995-6006) so the ⋯ sheet's rows and the
// demo's own buttons cannot be picked up by mistake. DOM order is the painted order.
const row=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')]
  .filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&/^(Flip board|Hints|Try again|More actions)$/.test(x.getAttribute('aria-label')||'');})
  .map(x=>{const r=x.getBoundingClientRect();return {a:x.getAttribute('aria-label'),t:(x.innerText||'').trim(),
    x:+r.left.toFixed(1),y:+r.top.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),right:+r.right.toFixed(1),bottom:+r.bottom.toFixed(1)};}));
// #424: THE DEMO ROW AS A TWO-ELEMENT COMPARISON - the button against ITS OWN ROW, and both children's
// min-content against the row's width. This is the assertion docs/narrow-button-levers-measured-2026-09-19
// asked for in theGateThisNeeds ("NO BUTTON'S RENDERED BOX MAY EXTEND BEYOND THE RIGHT EDGE OF ITS CONTAINING
// ROW"), and the reason it is needed is that the defect survived #404, #405 and #406 with every gate green:
// those three closed the VIEWPORT overhang, and the ROW overhang is a different box. Measured on the #424
// bundle BEFORE this build's fix, at the demo end: 320x568 row 270.88 at 24.56..295.44 with the button at
// 189.73..312.30, so 16.86px past its own row while sitting 7.70px INSIDE the 320 viewport - which is why
// gate 35's containment sweep and this gate's own "inside the viewport" line were both correctly green over it.
// WHY MIN-CONTENT AND NOT JUST THE RECT: the row is `gridTemplateColumns:'1.8fr 1fr'`, and an fr track cannot
// resolve below its item's min-content while the item is `whiteSpace:nowrap`. So the row does not overflow
// because a box is too wide; it overflows because the two min-contents plus the gap exceed the row, and the
// grid then blows out. Reading min-content is reading the CAUSE, and it is what lets the assertion below decide
// from the app's own arithmetic which geometries the row can hold rather than from a geometry list (#410).
const demoRow=(b)=>b.page.evaluate(()=>{
  const el=document.querySelector('[data-ct="lesson-lines"]');if(!el)return null;
  const rowEl=el.parentElement,rr=rowEl.getBoundingClientRect(),er=el.getBoundingClientRect();
  const r2=(n)=>Math.round(n*100)/100;
  // max-content on a detached clone: the element is nowrap, so max-content IS its min-content, and cloning
  // detaches it from the grid track that is currently squeezing or stretching it.
  const minC=(e)=>{const c=e.cloneNode(true);c.style.position='absolute';c.style.left='-9999px';
    c.style.width='max-content';c.style.maxWidth='none';document.body.appendChild(c);
    const w=c.getBoundingClientRect().width;c.remove();return r2(w);};
  const kids=[...rowEl.children].map(k=>({t:(k.innerText||'').replace(/\s+/g,' ').trim(),minC:minC(k),
    w:r2(k.getBoundingClientRect().width)}));
  const cs=getComputedStyle(rowEl);
  const gap=parseFloat(cs.columnGap)||0;
  // #424, ANTAGONIST A: THE DETACHED CLONE IS 2.00px LOW AND THE FIRST VERSION OF THIS HELPER BELIEVED IT.
  // `needed` used to be the sum of the kids' cloned min-content, and at 320x520 that printed 229.55 against a
  // row of 192 - while the SAME log line printed the button 39.55px past that row, and 192 + 39.55 = 231.55.
  // The log contradicted itself by exactly 2.00px and nothing compared the two, which is the cross-check this
  // very assertion exists to make. The browser's own answer is the resolved track list: at that geometry
  // gridTemplateColumns reads "136.781px 88.7656px", summing with the gap to 231.55, which agrees with the rect
  // to the hundredth. The clone reads the lesson-lines button as 86.77 where its own resolved track floor is
  // 88.7656. So TRACKS are the measurement and the clone is kept only as a cross-check that is PRINTED, because
  // a 2.00px systematic understatement against a 0.5px tolerance is four times the tolerance - the assertion
  // could have gone green on a row genuinely blown out by up to 2.5px.
  const tracks=(cs.gridTemplateColumns||'').split(/\s+/).map(parseFloat).filter(x=>!isNaN(x));
  // AND THE FIRST FIX FOR THAT WAS VACUOUS, CAUGHT HERE BEFORE IT SHIPPED. Reading the RESOLVED tracks is the
  // browser's answer to "how wide are these tracks", which is NOT the question. An `fr` track expands to fill the
  // row whenever the content fits, so at 320x568 the resolved tracks sum to 270.86 against a row of 270.88 and
  // "needed <= rowW" becomes -0.02 BY CONSTRUCTION - an assertion that cannot fail wherever the row is fine,
  // which is every geometry it runs at. It is only equal to min-content in the blown-out case, which is why it
  // looked right at h=520 and was worthless at h=568. So ASK THE BROWSER THE ACTUAL QUESTION: set the row to
  // `min-content min-content`, read the resolved tracks back, and restore. That is the browser computing each
  // item's intrinsic minimum in its real context, which is the quantity the grid's automatic minimum size uses
  // and the quantity a detached clone gets 2.00px wrong.
  // THE RESTORE CHECK HAS TO SNAPSHOT THE STRING, and the first version of it did not - a third vacuous
  // assertion caught in this one build. getComputedStyle returns a LIVE object, so comparing
  // cs.gridTemplateColumns after the restore compares the current value with itself and is true whatever
  // happened. The resolved value is copied into a plain string BEFORE the override instead.
  const gtc0=String(cs.gridTemplateColumns||'');
  const prev=rowEl.style.gridTemplateColumns;
  rowEl.style.gridTemplateColumns='min-content min-content';
  const mcTracks=(getComputedStyle(rowEl).gridTemplateColumns||'').split(/\s+/).map(parseFloat).filter(x=>!isNaN(x));
  rowEl.style.gridTemplateColumns=prev;
  const restored=String(getComputedStyle(rowEl).gridTemplateColumns||'')===gtc0&&gtc0!=='';
  const needed=mcTracks.length?r2(mcTracks.reduce((a,b)=>a+b,0)+gap*(mcTracks.length-1)):null;
  const neededClone=r2(kids.reduce((s,k)=>s+k.minC,0)+gap*(kids.length-1));
  return {rowX:r2(rr.left),rowR:r2(rr.right),rowW:r2(rr.width),gap,kids,tracks,
    btnX:r2(er.left),btnR:r2(er.right),btnW:r2(er.width),text:(el.innerText||'').trim(),
    needed,neededClone,mcTracks,restored,cloneShortfall:needed===null?null:r2(needed-neededClone),
    gtc:gtc0,gtcNow:String(cs.gridTemplateColumns||''),isFrGrid:/^(1\.8fr\s+1fr|1fr\s+58px)$/.test((rowEl.style.gridTemplateColumns||'').trim()) /* batch 13: '1fr 58px' since the second cell is one icon RowBtn */,
    fs:getComputedStyle(el).fontSize,ls:getComputedStyle(el).letterSpacing,
    docSW:document.documentElement.scrollWidth,vw:window.innerWidth};
});
// #427: THE SAME MEASUREMENT FOR THE OTHER BRANCH OF THE SAME CELL. demoRow() above selects
// `[data-ct="lesson-lines"]`, which IS NOT IN THE DOM in the Flip branch (measured: `hasLines:false` at all six
// column-states below), so it cannot be reused here and this branch needs its own helper.
//
// I FIRST WROTE HERE THAT demoRow RETURNS null AND ITS ASSERTIONS ARE THEREFORE *SKIPPED* RATHER THAN FAILED.
// THAT WAS WRONG AND IS WITHDRAWN IN PLACE [R18]. Its call sites all read `L.say(!!_dr && ...)`, so a null goes
// RED. MEASURED, because this build's headline claim rested on it: the PRE-#427 copy of this file
// (`git show HEAD:gates/regress/48-lesson-flow.js`) run against a trial bundle with `_demoLinesSlot` forced
// false - so EVERY lesson shows the Flip branch at the demo end - goes 238 PASS / 36 FAIL (bundle md5
// 810e7900f286). The existing gate fails loudly. It was never the selector.
//
// AND A SECOND CLAIM OF MINE IS CORRECTED HERE TOO, BY THIS BUILD'S ANTAGONIST A, BEFORE IT SHIPPED. I wrote
// "no gate had ever ENTERED the Flip branch". FALSE, and measured: this gate's OWN main loop drives demo-m0,
// demo-m1 and demo-m4 at se/kunal730/390, and the Flip button is on screen in all of them - the laid-out
// control set there is exactly ["Now I'll try it","Flip","Analyze","Copy moves"], so two existing assertions
// ("no laid-out control is hidden under the fixed footer", "a tap at the centre of each one reaches that
// control") have been running OVER this button at three geometries since #403.
//
// THE DEFENSIBLE CLAIM, which is still worth the block: no gate had ever measured THE DEMO ROW'S CONTAINMENT
// in its Flip branch. The button was visited and hit-tested; the box it sits in was never compared with the row
// that holds it. That is the same distinction US-INV-05 was written for - the viewport box and the row box are
// different boxes - one level further out: "a control was touched by some assertion" is not "the property you
// care about was measured". grep -rn '⟳ Flip' gates/regress outside 48-* returned 0 hits before this build
// (the exact pattern, published beside the count per #411/#412; note that `Flip board`, the ⋯ sheet's and the
// practice row's control, is a DIFFERENT string and does hit gates 26 and 48).
//
// WHY NO COLUMN MEASURED IT: every lesson-demo state that reaches the containment assertions drives the Italian
// Game, which HAS variations, so at the demo end `_demoLinesSlot` is true and demoRow() measures the OTHER
// branch. Gate 35 is viewport-keyed and runs no column below h=568. The branch was never unreachable - one line
// of an existing drive state gets here - it was simply never MEASURED, on the branch 145 of 170 lessons show at
// the demo end and ALL 170 show at every ply before it (25 of 170 LIB entries have a `vars` array: OPENINGS
// 25/65, ENDGAMES 0/16, MORE 0/89 - re-derived independently by antagonist A from lessons.js, exact).
// A missing COLUMN and a missing SELECTOR look identical from a log - both are silence - and the cheap way to
// tell them apart is the one used here: force the state universally and see whether the old gate screams.
// It screamed.
// The Flip button carries no data-ct, so it is found by its label AND by its sibling being the practice CTA -
// the sheet's "Flip board" is a different string and a different row, and matching it would measure the sheet.
// #427, FROM ANTAGONIST B: the lesson's secondary action row, measured by WHAT A FINGER WOULD HIT rather than
// by any box. Every box on this row is 43px tall, on screen, unclipped and unellipsised - the row passes every
// containment and ink check in this suite - and yet when it wraps, 14 of Analyze's own 43 pixel rows, and 4
// rows of its painted chip (NOT its letters - #428), return "Copy moves" from elementFromPoint. The only instrument that sees it is a
// per-pixel-row hit test down the button's own centre line.
const actionRowHit=(b)=>b.page.evaluate(()=>{
  const r2=n=>Math.round(n*100)/100;
  const find=(re)=>[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim()));
  /* #430: THESE WERE MATCHED ON THE LABEL AND #430 RENAMED IT, so this whole block reported found:false - which
     is CLAUDE.md's "a bad selector is a reading" rule, and gate 53's own header had already written the reason
     down ("never matched on a label, which matters here because Copy RENAMES ITSELF"). The build that wrote that
     sentence shipped this break; #430's antagonist A measured it before the push (hasAnalyze:true, hasCopy:false
     at all five columns) and vetoed. Matched on the data-ct marks now, which are stable across a rename AND
     across the copyMsg flash. */
  const byCt=(id)=>document.querySelector('[data-ct="'+id+'"]');
  const an=byCt('moves-analyze'), cp=byCt('moves-copy');
  if(!an||!cp) return {found:false,hasAnalyze:!!an,hasCopy:!!cp};
  const ar=an.getBoundingClientRect(), cr=cp.getBoundingClientRect();
  const wrapped=cr.top>ar.top+1;
  const cx=ar.left+ar.width/2;
  let hitA=0,hitC=0,hitX=0,total=0;
  for(let y=Math.ceil(ar.top); y<Math.floor(ar.bottom); y++){
    const el=document.elementFromPoint(cx,y); total++;
    if(el===an||an.contains(el))hitA++; else if(el===cp||cp.contains(el))hitC++; else hitX++;
  }
  const g=document.createRange(); g.selectNodeContents(an);
  const ir=[...g.getClientRects()].filter(q=>q.width>0&&q.height>0);
  const inkTop=ir.length?Math.min(...ir.map(q=>q.top)):null, inkBot=ir.length?Math.max(...ir.map(q=>q.bottom)):null;
  let inkLost=0,inkRows=0;
  if(inkTop!=null) for(let y=Math.ceil(inkTop); y<Math.floor(inkBot); y++){
    inkRows++; const el=document.elementFromPoint(cx,y);
    if(!(el===an||an.contains(el))) inkLost++;
  }
  // #428 (patch-lesson-action-row-hit-area EDIT 1): the flip boundary - the first y INSIDE Analyze's own box
  // at which it stops answering for itself. Stepped at 0.125px because Chromium snaps hit rects to LayoutUnits,
  // so an integer scan and a half-pixel scan disagree by one row at this edge. null = the box answers for
  // itself all the way down, which is the target.
  let flipY=null;
  {const cxF=ar.left+ar.width/2;
   for(let y=Math.ceil(ar.top); y<ar.bottom; y+=0.125){
     const e=document.elementFromPoint(cxF,y);
     if(!(e===an||an.contains(e))){flipY=Math.round(y*1000)/1000;break;} }}
  return {found:true,hasAnalyze:true,hasCopy:true,wrapped,flipY,
    anTop:r2(ar.top),anBot:r2(ar.bottom),anH:r2(ar.height),cpTop:r2(cr.top),
    lineAdvance:wrapped?r2(cr.top-ar.top):null,
    overlap:wrapped?r2(ar.bottom-cr.top):null,
    hitA,hitC,hitX,total,inkTop:r2(inkTop),inkBot:r2(inkBot),inkRows,inkLost};
});
// The demo row's min-content + gap in the Flip branch. TWO constants, because the button's horizontal
// padding is 9px/6px under rowNarrow and 9px/15px above it: 2 x 9 = 18.00 = 244.77 - 226.77, measured.
// Module scope so both the narrow loop and the wide block below read the same numbers.
const FLIP_NEEDED=226.77;
// #550 item (130) [jobs/desk-flip-branch-wrap-decision-2026-09-28; Kunal 27 Oct 2026]: where the board is narrower than
// FLIP_NEEDED the row's text drops to 12px (chess.jsx _flipTight), and the two tracks plus gap then need FLIP_NEEDED_TIGHT -
// measured 196 at 375x520 on trial 2e78274c37e8. So the cause pin expects the tight value exactly where the app is tight.
const FLIP_NEEDED_TIGHT=196.0;
/* #468: the DEMO row's equivalent, stated as a constant rather than left in prose. This file says it in three
   places (:196, :791, :891) - the two children's resolved tracks plus the gap come to 231.55px at EVERY geometry
   under rowNarrow, so the demo residual is 231.55 minus the board width. It was a number in a comment and the two
   assertions below pinned its CONSEQUENCE per geometry NAME instead, which is why they were landmines. */
const DEMO_NEEDED=231.55;
const flipRow=(b)=>b.page.evaluate(()=>{
  const r2=(n)=>Math.round(n*100)/100;
  const cand=[...document.querySelectorAll('button')].filter(x=>/^⟳\s*Flip$/.test((x.innerText||'').replace(/\s+/g,' ').trim())||(!(x.innerText||'').trim()&&x.getAttribute('aria-label')==='Flip board'&&!x.closest('[data-ct="lesson-footer"]')&&x.parentElement&&/fr/.test(x.parentElement.style.gridTemplateColumns||'')));   // batch 13: the demo row's Flip is an icon-only RowBtn named 'Flip board'
  let el=null;
  for(const c of cand){const p=c.parentElement;if(!p)continue;
    if([...p.children].some(k=>/Now I'll try it/.test(k.innerText||''))){el=c;break;}}
  if(!el)return {found:false,seen:cand.length,hasLines:!!document.querySelector('[data-ct="lesson-lines"]')};
  const rowEl=el.parentElement,rr=rowEl.getBoundingClientRect(),er=el.getBoundingClientRect();
  const cs=getComputedStyle(rowEl),gap=parseFloat(cs.columnGap)||0;
  // TRACKS, NOT A DETACHED CLONE, and the row set to `min-content min-content` rather than read as resolved -
  // both corrections demoRow() paid for at #424 and neither is re-derived here: a clone reads 2.00px low, and
  // an `fr` track expands to fill whenever the content fits, so reading the RESOLVED tracks gives
  // "needed <= rowW" by construction at every geometry where the row is fine. The restore check snapshots the
  // resolved string BEFORE the override, because getComputedStyle returns a LIVE object and comparing it
  // afterwards compares it with itself.
  const gtc0=String(cs.gridTemplateColumns||'');
  const prev=rowEl.style.gridTemplateColumns;
  rowEl.style.gridTemplateColumns='min-content min-content';
  const mcTracks=(getComputedStyle(rowEl).gridTemplateColumns||'').split(/\s+/).map(parseFloat).filter(x=>!isNaN(x));
  rowEl.style.gridTemplateColumns=prev;
  const restored=String(getComputedStyle(rowEl).gridTemplateColumns||'')===gtc0&&gtc0!=='';
  const needed=mcTracks.length?r2(mcTracks.reduce((a,x)=>a+x,0)+gap*(mcTracks.length-1)):null;
  return {found:true,hasLines:!!document.querySelector('[data-ct="lesson-lines"]'),
    rowR:r2(rr.right),rowW:r2(rr.width),btnR:r2(er.right),btnX:r2(er.left),btnW:r2(er.width),
    past:r2(er.right-rr.right),needed,restored,mcTracks,gap,
    kids:[...rowEl.children].map(k=>({t:(k.innerText||'').replace(/\s+/g,' ').trim(),w:r2(k.getBoundingClientRect().width),fs:getComputedStyle(k).fontSize})),
    fs:getComputedStyle(el).fontSize,vw:innerWidth,docSW:document.documentElement.scrollWidth};
});
// #409: THE INK OF EACH CONTROL ON THAT ROW, AND WHETHER ANY TWO OF THEM OVERLAP. A Range over the button's
// contents, because the defect this was written for is a label painting OUTSIDE its own button and over the next
// one while every box stays inside the viewport - so neither a viewport-containment check (gate 35) nor an
// ink-versus-the-box-that-clips-it check (gate 26, invariant 4) could see it: nothing here clips at all.
const rowInk=(b)=>b.page.evaluate(()=>{
  const bs=[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();
    return r.width>1&&r.height>1&&/^(Flip board|Hints|Try again|More actions)$/.test(x.getAttribute('aria-label')||'');});
  const n=(v)=>Math.round(v*100)/100;
  const out=bs.map(x=>{const r=x.getBoundingClientRect();const g=document.createRange();g.selectNodeContents(x);
    const rects=[...g.getClientRects()].filter(q=>q.width>0&&q.height>0);
    const il=rects.length?Math.min(...rects.map(q=>q.left)):null, ir=rects.length?Math.max(...rects.map(q=>q.right)):null;
    return {a:x.getAttribute('aria-label'),t:(x.innerText||'').trim(),l:n(r.left),r:n(r.right),w:n(r.width),
            inkL:il==null?null:n(il),inkR:ir==null?null:n(ir),
            overL:il==null?null:n(r.left-il),overR:ir==null?null:n(ir-r.right)};});
  let worstOverlap=null;
  for(let i=1;i<out.length;i++){const gap=n(out[i].l-out[i-1].r);
    const inkBleed=(out[i-1].inkR!=null)?n(out[i-1].inkR-out[i].l):null;
    if(worstOverlap===null||(inkBleed!==null&&inkBleed>worstOverlap.inkBleed))worstOverlap={pair:out[i-1].a+' -> '+out[i].a,gap,inkBleed};}
  return {btns:out,worstOverlap,vw:innerWidth};
});
// The note box and its own inner scroller. h is the thing #366 fixed at 75; sh vs ch says whether the note is
// longer than the three lines it gets; `more` is the badge that says so to Kunal.
const note=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-note"]');if(!e)return null;
  const r=e.getBoundingClientRect(),i=e.querySelector('.scroll');
  return {h:+r.height.toFixed(1),w:+r.width.toFixed(1),top:+r.top.toFixed(1),
          sh:i?i.scrollHeight:-1,ch:i?i.clientHeight:-1,len:i?(i.innerText||'').replace(/\s+/g,' ').trim().length:-1,
          more:!!document.querySelector('[data-ct="lesson-note-more"],[data-ct="lesson-bubble-fade"]'),vw:innerWidth};});   /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: upright the note is the bubble (its text is the first .scroll in the room) and the sign of more is its fade */
/* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: the way to the whole note is scrolling the bubble's text to its end (no sheet upright).
   MADE ABLE TO FAIL [batch 18 QA49, the final read's T4]: it compared the text's height with its scroll place plus its box AFTER a script had scrolled it to its end, which is one number twice, on a
   box a finger cannot scroll too. `whole` asks what a reader needs: that a finger can scroll it (overflow-y auto or scroll, or nothing below the fold), and that at its end the note's LAST CHARACTER
   stands inside the text's box, the bubble and the screen; `txt` is the text itself, held to the lesson's own words below. The note sheet, where one is up, is held as before. */
const noteSheet=(b)=>b.page.evaluate(async()=>{const e=document.querySelector('[data-ct="lesson-note-sheet"]');const bt=document.querySelector('[data-ct="lesson-bubble-txt"]');const r1=v=>Math.round(v*10)/10;
  if(!e&&bt){const box=bt.closest('[role=dialog]')||bt,oy=getComputedStyle(bt).overflowY,ch=bt.clientHeight,finger=bt.scrollHeight<=ch+1||/auto|scroll/.test(oy);
    const tw=document.createTreeWalker(bt,NodeFilter.SHOW_TEXT);let n=null,k;while((k=tw.nextNode()))if(/\S/.test(k.data))n=k;
    bt.scrollTop=bt.scrollHeight;await new Promise(r=>setTimeout(r,300));const r=bt.getBoundingClientRect(),c=box.getBoundingClientRect();let last=null;
    if(n){const v=n.data.replace(/\s+$/,''),g=document.createRange();g.setStart(n,v.length-1);g.setEnd(n,v.length);const q=g.getBoundingClientRect();last={t:r1(q.top),b:r1(q.bottom)};}
    const top=Math.max(r.top,c.top,0),foot=Math.min(r.bottom,c.bottom,innerHeight);
    return {bubble:true,sh:bt.scrollHeight,ch,oy,finger,last,see:[r1(top),r1(foot)],whole:finger&&!!last&&last.b>last.t&&last.t>=top-0.5&&last.b<=foot+0.5,txt:(bt.textContent||'').replace(/\s+/g,' ').trim(),w:+r.width.toFixed(1),bottom:+r.bottom.toFixed(1),vh:innerHeight};}
  if(!e)return null;const inner=e.firstElementChild;const r=inner.getBoundingClientRect();
  return {sh:inner.scrollHeight,ch:inner.clientHeight,whole:inner.scrollHeight<=inner.clientHeight,txt:(inner.innerText||'').replace(/\s+/g,' ').trim(),
          w:+r.width.toFixed(1),bottom:+r.bottom.toFixed(1),vh:innerHeight};});
/* the long note as the lesson itself holds it (lessons.js, Back-Rank Mate's first): what the bubble's text is held to, letter for letter - it was held to its own length */
const LONGNOTE=(()=>{try{const w={};new Function('window',require('fs').readFileSync(process.env.CT_LESSONS||require('path').join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS;
  const l=[].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]).find(x=>x&&x.name==='Back-Rank Mate');return l&&l.notes&&l.notes[0]||'';}catch(e){return '';}})();
const letters=(s)=>String(s||'').replace(/[^A-Za-z0-9]+/g,'');
// The squares painted with HL_HINT (chess.jsx:1114 'rgba(255,200,30,.75)', painted at 6190), by ALGEBRAIC NAME
// rather than counted. There is no data-ct on the hint; naming the squares is the only measurement that can
// tell "the hint is on" from "the hint is on the right move".
const hintSquares=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''))
    .sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const kids=[...g.children].slice(0,64);
  const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';
  const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=(i)=>{const c=i%8,rw=Math.floor(i/8);const f=flip?7-c:c,r=flip?rw:7-rw;return String.fromCharCode(97+f)+(r+1);};
  const out=[];kids.forEach((k,i)=>{if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)'))out.push(nm(i));});
  return out.sort();});
// A 64-character signature of WHICH PIECE stands on each square: the piece <img>'s data URI hashed to one
// base36 char, '.' for an empty square. Rule 2: this reads piece IDENTITY, never a piece's box, so scale(1.06)
// cannot make a still position look like a moved one.
const position=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''))
    .sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;
  const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36)[0];};
  return [...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?h(im.getAttribute('src')||''):'.';}).join('');});
const bar=(b)=>b.page.evaluate(()=>{const o=[...document.querySelectorAll('div')].find(d=>d.style.height==='4px'&&d.style.borderRadius==='2px'&&d.style.overflow==='hidden');
  return o&&o.firstElementChild?o.firstElementChild.style.width:null;});
const sheetNav=(b)=>b.page.evaluate(()=>{const n=document.querySelector('[data-ct="lesson-sheet-nav"]');if(!n)return null;
  return [...n.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();
    return {t:(x.innerText||'').replace(/\s+/g,' ').trim(),dis:!!x.disabled,h:+r.height.toFixed(1)};});});
const near=(a,c,tol)=>a!=null&&c!=null&&Math.abs(a-c)<(tol==null?0.6:tol);

// MEASURED, #397 and #900 alike. Demo and practice differ because practice carries the progress bar and the
// control row and demo carries the "✋ Now I'll try it" pair, so the square the height allows is not the same
// one. left is the centring the leftover width buys. top is 92 in EVERY column - that is the invariant.
const DEMO={se:{w:320,left:0}/* RE-PINNED [#555 B2, his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized"]: q14's option B - under 700 tall the Lesson N of M row is the More sheet's first row again (as on main), so at 320x568 the lesson board is 320 again (top 144.1, a four-line box) and in the installed 320x568 320 (top 145, three lines), measured on trial 6542cbe49cf1 (was 310.88 at 4.56) *//* #555 q1: the three-line text box above the board at 320x568 costs it 9 (was 320 at 0) *//* #550 a42: was 270.9 at 24.6 - the rows under the board folded into the bar */,kunal761:{w:375,left:0},'390':{w:390,left:0}};
/* #430 RE-PINNED se, AND THE IDENTITY WAS RE-DERIVED RATHER THAN THE NUMBER SWAPPED - same change as gate
   11's WANT table, same cause. The practice board at 320x568 was 230.9 at left 44.6 because the MOVES row
   WRAPPED there onto two lines. #430 stops it wrapping (the two chips shrink), so the MOVES panel falls from
   98.13px to 74.13px and the board takes those 24px back: 254.9 at left 32.6. MEASURED on both bundles at
   320x568, and the DEMO end is unchanged to the hundredth on each (board 270.9, panel 70.13), which is the
   check that this moved because the chrome shrank rather than because something started stealing width.
   kunal730 (now kunal761, batch 18 QA33) and 390 are width-bound at 375 and 390 and do not move. */
const PRAC={se:{w:320,left:0}/* as DEMO (was 310.88 at 4.56) *//* #555 q1: as DEMO *//* #550 a42: was 270.9 at 24.6 *//* #547 item (124): was 254.9 at 32.6 - the practice-only progress strip (4px + an 8px gap) no longer takes layout, so practice is the demo's own square */,kunal761:{w:375,left:0},'390':{w:390,left:0}};
// RE-PINNED [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, Q28]: on an upright phone
// the lesson is laid out like Game review - the 44 top row (Close and the name) above the board, so the board starts at 48 (2 + 44 + 2) and not
// under the 75 note box (the note is under the moves line now, still 75); the foot is the icon row (6 + 44 + 4 + its 1px border = 55) and, at
// 700 tall or more, the Lesson N of M row under it (3 + 44 more = 102). Close is the top row's, so the foot carries no ✕.
// RE-PINNED [#555, his q17]: the Lesson N of M row left the foot for the top row on every phone, so the foot is the icon row alone, 55, at
// every height (FOOT_H_TALL was 102). Measured on trial b49424381168 at kunal730 and 390.
const BTOP={se:144.1,kunal761:225.9/* MOVED [batch 18 B3, QA33; jobs/registers-canonise-375x730-after-r19-settled-761-2026-10-06]: THE LESSON THREE's middle member is the device R19 settled, 375x761 with insets 51,31 (prompts/common R19), in place of the superseded 375x730 column. RE-MEASURED there, not copied: board top 225.9 and the note box 132.4 on trial a298cc24cc66 (kunal730 was pinned 226.4 and 132.4) */,'390':226.4}, NOTEH={se:94.1,/* se (q14 option B: the Lesson row in the More sheet under 700 tall, so the box keeps four lines and the board is 320 at top 144.1): RE-PINNED [#555 B2, his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized"]: q14's option B - under 700 tall the Lesson N of M row is the More sheet's first row again (as on main), so at 320x568 the lesson board is 320 again (top 144.1, a four-line box) and in the installed 320x568 320 (top 145, three lines), measured on trial 6542cbe49cf1 (was 169 and 75) */kunal761:132.4,'390':132.4}, FOOT_H_SHORT=55, FOOT_H_TALL=55; /* RE-PINNED [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec]: the top row (44), the Lesson N of M row (44) and the text box (six lines where the room allows, 132.4; three at 320x568, 75) sit ABOVE the board now, so the board starts under the box (2 + 44 + 44 + 2 + box + 2): 226.4 at 375x730 and 390x844, 169 at 320x568, where the three-line box leaves the board 310.88 wide (was 320, top 48) */
let SHEET_SEEN=[];   // #554 B4 AUD-L13: the geometries where the long note still overflowed, so the note sheet (TC-LS-017) was driven
const FOOT_H_OF=(vh)=>SHORT(vh)?FOOT_H_SHORT:FOOT_H_TALL;
const FOOT_H_FLOW=8+44+6+44;   // batch 18 LS14: at 700 tall and up, the foot in the column under the board
/* RE-KEYED batch 18 B8, LY21's audit gap (jobs/the-navigation-row-under-the-buttons-on-lessons-tactics-strategy-and-the-drill-2026-12-19, auditGap_2026_12_23): the
   count box between Previous and Next lesson is a BUTTON that opens the lesson list (it was a plain box), so the row under the icon row reads THREE buttons,
   and they are held BY NAME AND IN ORDER, as the foot's last three - where the line used to ask only that two of them were there. */
const COUNT_RE=/^(Previous|Next) lesson|^Lesson \d+ of \d+/;
const ICON_ROW=(btns)=>(btns||[]).filter(a=>!COUNT_RE.test(a));   // the icon row's names, the count row's three left out
const COUNT_WANT=[/^Previous lesson\b/,/^Lesson 1 of \d+, Openings: choose a lesson$/,/^Next lesson: \S/];   // this gate's lesson is the first of the Openings (LIB 0)
const COUNT_OK=(btns,vh)=>{const n=(btns||[]).filter(a=>COUNT_RE.test(a)).length;const last=(btns||[]).slice(-3);return SHORT(vh)?n===0:n===3&&last.length===3&&last.every((a,i)=>COUNT_WANT[i].test(a));};
const LINE=['1. e4','1… e5','2. Nf3','2… Nc6','3. Bc4','3… Bc5','4. c3','4… Nf6','5. d3','5… d6']; // LIB 0, the Italian Game
const ROW=['Hints','Try again','Flip board']; // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right   // #550 FMT-A-05: one ⋯ per screen - the row's own ⋯ (More actions) went into the bar's ⋯ sheet
// #550 item (47): TC-INV-05c's sweep, one helper so every state the main loop visits runs it (US-INV-05 bullet 3 names no state, and the
// first version read only demo-end: a control pushing the practice footer's ⋯ 60px past the edge left it green - measured on c47).
async function ctlSweep(b,geo,state){
  const _sw=await b.page.evaluate(()=>{const vw=innerWidth,out=[];let n=0;
      for(const e of document.querySelectorAll('#root button,#root a,#root input,#root select,#root [role="button"]')){
        const st=getComputedStyle(e);if(st.visibility==='hidden'||st.display==='none'||parseFloat(st.opacity)===0)continue;
        const r=e.getBoundingClientRect();if(r.width<=1||r.height<=1)continue;n++;
        if(r.right>vw+0.6||r.left<-0.6)out.push({t:((e.innerText||e.getAttribute('aria-label')||e.tagName)+'').trim().slice(0,30),l:Math.round(r.left*100)/100,r:Math.round(r.right*100)/100});}
      return {n,out,vw,sw:document.documentElement.scrollWidth};});
  L.say(_sw.n>=5,geo+' '+state+': TC-INV-05c DENOMINATOR the control sweep found '+_sw.n+' painted controls on the lesson screen (at least 5)',{n:_sw.n});
  L.say(_sw.n>=5&&_sw.out.length===0,geo+' '+state+': TC-INV-05c no painted control on the lesson screen has any part past the viewport (right <= '+_sw.vw+'), and scrollWidth '+_sw.sw+' says nothing scrolls one back',{over:_sw.out.slice(0,6),sw:_sw.sw});
}
const GEOS=['se','kunal761','390']; // THE LESSON THREE (the device, kunal761, since batch 18 B3, QA33; was kunal730, the column R19 superseded) - claude/stories/USER-STORIES.md, section THE GEOMETRY SETS, NAMED ONCE; gates/audit/geometry-sets.sh G2 holds this list equal to that name [#545 item (13)]

// TC-LS-043's block, on its own so that CT_G48_ONLY=043 can run it alone (batch 18 LS17); the full run calls it in its old place at the end
async function tcLs043(){const LP=require('path').join(__dirname,'..','..','lessons.js');let C=null;try{const w={};new Function('window',require('fs').readFileSync(LP,'utf8'))(w);C=w.CTLESSONS;}catch(e){}
  const mineCount=(op)=>{const first=op.fen?(String(op.fen).split(/\s+/)[1]||'w'):'w';let n=0;for(let i=0;i<op.line.length;i++){const mv=(i%2===0)?first:(first==='w'?'b':'w');if(mv===op.side)n++;}return n;};
  const IT=C&&C.OPENINGS.find(x=>x.name==='Italian Game'),KQ=C&&C.ENDGAMES.find(x=>x.name==='King & Pawn: the 6th Rank');   /* RE-KEYED batch 18 LS17: King & Queen Mate has a king that picks its own replies now and counts 'move 1', so the lesson read here is one that still plays a line */
  if(L.say(!!IT&&!!KQ,'TC-LS-043 PRECONDITION lessons.js loads and the Italian Game and King & Pawn: the 6th Rank are found',{it:!!IT,kp:!!KQ})){
   const M=mineCount(IT);const b=await L.launch({geo:'kunal730',name:'lesson-counter'});await b.open();
   let ok=true;try{await D.states['practice-m0'](b);await b.settle(500);}catch(e){ok=false;}
   const seen=[await D.noteText(b)];for(const [f,t] of [['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3']]){await b.move(f,t,1600);seen.push(await D.noteText(b));}
   const got=seen.map(x=>{const m=/(?:^|·\s*)(\d+)\s+of\s+(\d+)/.exec(x||'');return m?[+m[1],+m[2]]:null;});   /* #553 card 83 pick A: a right move's line starts with its count, the prompt carries it after '·' */
   L.say(ok&&got.every(x=>!!x),'TC-LS-043 PRECONDITION every practice note before the last move carries an "N of M" counter',{seen:seen.map(x=>(x||'').slice(0,50))});
   L.say(got.every((x,i)=>!!x&&x[0]===i+1&&x[1]===M),'TC-LS-043 the counter counts the learner\'s own moves: 1 of '+M+' up to 5 of '+M+' for the Italian Game, M taken from lessons.js',{got,M});
   await b.close();
   const M2=mineCount(KQ);const b2=await L.launch({geo:'kunal730',name:'lesson-counter-fen'});await b2.open();
   let ok2=true;try{await D.openLesson(b2,'Endgames',/^King & Pawn: the 6th Rank$/);await D.startDemoPaused(b2);await D.toEnd(b2);await D.tapBtn(b2,/^(✋ Now I'll try it|Now I'll try it)$/,500);await b2.settle(500);}catch(e){ok2=false;}
   const n0=await D.noteText(b2);const g0=/·\s*(\d+)\s+of\s+(\d+)/.exec(n0||'');
   L.say(ok2&&!!g0&&+g0[1]===1&&+g0[2]===M2,'TC-LS-043 and a lesson that starts from a position counts from it too: King & Pawn: the 6th Rank reads 1 of '+M2+' at its first move',{note:(n0||'').slice(0,60),M2});
   await b2.close();}}
L.run(async()=>{
 await L.serve();   // two first launches at once would each start the bundle's server
 if(process.env.CT_G48_ONLY==='043'){L.note('CT_G48_ONLY=043: TC-LS-043 alone');await tcLs043();return;}
  // ════════ TC-LS-038 (US-R79), #547 item (117): THE TECHNIQUE ENDGAMES BEGIN BEFORE THEIR GOVERNING IDEA ════════
  // jobs/seven-endgame-lessons-start-after-the-idea-2026-09-28, Kunal's 'all-six' on questions/q-seven-lessons-start-too-late.
  // Unit layer, no browser: lessons.js is loaded in node (CT_LESSONS points it at another copy, which is how the control runs).
  // The five mates must START with the defending king OFF the edge (the job's own predicate: distance 0 means the driving is
  // done before the learner touches a piece); King & Pawn must start with the white king BELOW the 6th rank, because getting
  // there is the decision (the sit lane's widening: the edge test alone would pass that lesson).
  {const LP=process.env.CT_LESSONS||require('path').join(__dirname,'..','..','lessons.js');let C=null;
   try{const ctx={window:{}};new Function('window',require('fs').readFileSync(LP,'utf8'))(ctx.window);C=ctx.window.CTLESSONS;}catch(e){C=null;}
   const ALL=C?(C.ENDGAMES||[]).concat(C.MORE||[]):[];const by=n=>ALL.find(x=>x.name===n);
   const MATES=['King & Queen Mate','King & Rook Mate','Two Bishops Mate','Rook & Knight Mate','Bishop & Knight Mate'],KP='King & Pawn: the 6th Rank';
   const found=MATES.concat([KP]).map(n=>[n,!!by(n)]);
   L.say(!!C&&found.every(x=>x[1]),'TC-LS-038 PRECONDITION lessons.js loads and all six technique lessons are found by name',{file:LP,found});
   const sq=(fen,ch)=>{const rows=String(fen).split(' ')[0].split('/');for(let r=0;r<8;r++){let c=0;for(const x of rows[r]){if(/\d/.test(x))c+=+x;else{if(x===ch)return {r,c};c++;}}}return null;};
   const edge=p=>p?Math.min(p.r,7-p.r,p.c,7-p.c):-1;
   if(C){
     const d=MATES.filter(by).map(n=>{const l=by(n);const loser=(l.side==='w')?'k':'K';return [n,edge(sq(l.fen,loser))];});
     L.say(d.length===5&&d.every(x=>x[1]>=1),'TC-LS-038 each mate lesson starts with the defending king OFF the edge (distance to the nearest edge at least 1)',d);
     const k=by(KP);const wk=k&&sq(k.fen,'K');const rank=wk?8-wk.r:null;
     L.say(!!k&&rank!==null&&rank<6,'TC-LS-038 King & Pawn starts with the white king BELOW the 6th rank, so stepping in front onto it is the learner\'s move (rank '+rank+')',{fen:k&&k.fen,rank});
     const ends=MATES.concat([KP]).filter(by).map(n=>{const l=by(n);const last=l.line[l.line.length-1]||'';return [n,l.line.length,(l.notes||[]).length,last];});
     L.say(ends.length===6&&ends.every(([n,a,b,last])=>a===b&&(n===KP?/=Q/.test(last):/#$/.test(last))),'TC-LS-038 each line ends where the technique ends - mate, or the pawn queening - with one note per ply',ends);
   }else L.note('TC-LS-038 assertions NOT RUN and not counted: lessons.js did not load, which the PRECONDITION reports red');}
  if(process.env.CT_G48_ONLY==='node'){L.note('CT_G48_ONLY=node: the node half alone (TC-LS-038); no browser line was run');return;}


 const sizes=[];
 for(const geo of GEOS)sizes.push(ST.play('A to C '+geo,async()=>{
  let SKIP=null;const say=(ok,msg,d)=>sayWith(SKIP,ok,msg,d);   // [batch 18 QA50] this size's own skip reason: two sizes are driven at once
  const vw=L.GEOS[geo].w, vh=L.GEOS[geo].h, Dm=DEMO[geo], Pr=PRAC[geo];
  const BOARD_TOP=BTOP[geo], NOTE_H=NOTEH[geo];   /* #555 q1: per geometry, see BTOP */

  // ══ A. THE DEMO PHASE ════════════════════════════════════════════════════════════════════════════════
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'lesson-flow-demo-'+geo});await b.open();
    L.note(geo+': bundle stamp in the page = '+(await b.stamp()));
    await D.states['demo-m0'](b);

    // --- TC-LS-001/002: the board is the size measured for THIS geometry, at the top every column shares.
    const m0=await b.metrics();
    L.say(!!m0.board&&near(m0.board.w,Dm.w)&&near(m0.board.left,Dm.left),
      geo+': the demo board is '+Dm.w+' wide at left '+Dm.left+' - the measured size for this geometry, not merely the size it was a moment ago',{measured:m0.board,want:Dm});
    L.say(!!m0.board&&near(m0.board.top,BOARD_TOP,1),
      geo+': the demo board top is '+BOARD_TOP+' - under the top row, the Lesson row and the text box (#555 q1: the same at 375x761, his phone, and 390x844, where the box is six lines; at 320x568 the box is three)',m0.board&&m0.board.top);

    // --- TC-LS-003/004: nothing scrolls. Rule 1: over() is the bottom-most laid-out child of #root, not
    // scrollHeight; docScroll is asserted to be ZERO rather than read for a conclusion.
    L.say(m0.over.over<=0,geo+': nothing scrolls vertically in the demo',m0.over);
    const sw=await b.page.evaluate(()=>document.documentElement.scrollWidth);
    L.say(sw===vw,geo+': nothing scrolls sideways either (scrollWidth '+sw+' = viewport '+vw+')');

    // --- TC-LS-005/006: the note box, #366's contract. Fixed at 75 so the board cannot move under it.
    const n0=await note(b);
    L.say(!!n0&&near(n0.h,NOTE_H),geo+': the note box is exactly '+NOTE_H+' tall at ply 0 (#366: fixed height whatever the note says, so the board sits in the same place on every ply)',n0&&n0.h);
    // #550 cg6 FMT-A-08 re-keyed 98vw -> 100vw: on an upright phone (every geometry here) the note box takes the board's edges, as the row and
    // the moves panel under it do; it sat 3.8 in at 375 while they sat at 0. Sideways (not driven here) it keeps 98vw.
    L.say(!!n0&&near(n0.w,Math.min(vw,Dm.w+44),1),
      geo+': the note box is min(100vw, board+44) = '+(+Math.min(vw,Dm.w+44).toFixed(1))+' wide',{measured:n0&&n0.w,vw:vw,board44:Dm.w+44});
    L.say(!!n0&&n0.more===false&&n0.sh===n0.ch,geo+': a note that fits in its three lines carries NO "more ▾" badge and its inner scroller has nothing to scroll',{more:n0&&n0.more,sh:n0&&n0.sh,ch:n0&&n0.ch});

    // --- TC-LS-007: the footer. Rule 4 - L.over() cannot see it, so it is measured on its own.
    const f0=await footer(b);
    const FOOT_H=SHORT(vh)?FOOT_H_OF(vh):FOOT_H_FLOW;
    L.say(!!f0&&near(f0.h,FOOT_H)&&f0.flow===!SHORT(vh),geo+': the lesson footer is '+FOOT_H+' tall ('+(SHORT(vh)?'the icon row in the bar at the foot; the Lesson N of M row is the More sheet\'s under 700 tall':'8, the icon row, 6 and the Lesson N of M row, in the column under the board - LS14, his C2')+')',f0&&{h:f0.h,flow:f0.flow});
    L.say(!!f0&&(f0.flow?near(f0.top,f0.bb):(near(f0.bottom,vh)&&near(f0.top,vh-FOOT_H))),geo+': and '+(SHORT(vh)?'is pinned to the bottom of the viewport (top '+(f0&&f0.top)+' = '+vh+' - '+FOOT_H+')':'starts at the board\'s bottom (top '+(f0&&f0.top)+', the board ends at '+(f0&&f0.bb)+')'),f0);
    const DEMO_ROW="Back a move,Now I'll try it,Play or pause,"+(vw>=360?'Analyze this line,':'')+'More for this lesson,'+(vw>=360?'Flip board,':'')+'Forward a move';   /* RE-KEYED batch 17 LY20 (pick A) */
    L.say(!!f0&&ICON_ROW(f0.btns).join(',')===DEMO_ROW&&COUNT_OK(f0.btns,vh) /* #555: the triangles were the top row's; batch 18 LS14 (his C2): at 700 tall and up they are the row under the icon row again, and since LY21's gap the count between them is a button too */,
      geo+': in the demo the foot row is pick A\'s (LY20) - Back, Now I\'ll try it, Play, '+(vw>=360?'Analyze, ':'')+'⋯, '+(vw>=360?'Flip, ':'')+'then Forward LAST'+(SHORT(vh)?', and no previous or next lesson in the foot (the More sheet\'s under 700 tall)':', and under it Previous lesson, Lesson 1 of N (choose a lesson) and Next lesson, in that order (LS14, LY21)'),f0&&f0.btns.join(','));

    // --- TC-LS-008: THE ASSERTION L.over() CANNOT MAKE. over() <= 0 above says the column ends at the
    // viewport; it says nothing about the 61px of it the fixed footer covers. Every laid-out control must end
    // ABOVE the footer's top, and a tap at its centre must actually land on it.
    const lo0=await laidOut(b);
    L.say(lo0.length>0&&lo0.every(x=>!x.underFoot),geo+': no laid-out control in the demo is hidden under the fixed footer',lo0.filter(x=>x.underFoot).map(x=>x.t+'@'+x.bottom).join(' ')||'none of '+lo0.length);
    L.say(lo0.length>0&&lo0.every(x=>x.own),geo+': and a tap at the centre of each one reaches that control rather than something layered over it',lo0.filter(x=>!x.own).map(x=>x.t).join(' ')||'all '+lo0.length+' hit-testable');

    // --- TC-LS-009: Back at ply 0 is a no-op. chess.jsx:6312 clamps with Math.max(0,p-1); the boundary is
    // that the note still reads the ply-0 prompt rather than going negative or blanking.
    await D.tapBtn(b,/^Back a move$/,300);
    L.say((await D.demoPly(b))===0&&/Tap the round play button/.test((await D.noteText(b))||''),
      geo+': Back at ply 0 does nothing - the note still reads the ply-0 prompt',{ply:await D.demoPly(b),note:((await D.noteText(b))||'').slice(0,30)});

    // --- TC-LS-010/011: the transport labels, and ten Forwards walking the line EXACTLY. This is a content
    // assertion, not a shape one: a gate that only counts plies passes a demo playing the wrong opening.
    L.say((await D.playBtnLabel(b))==='▶',geo+': paused at ply 0 the play button reads ▶',await D.playBtnLabel(b));
    const sans=[];
    for(let i=0;i<LINE.length;i++){await D.tapBtn(b,/^Forward a move$/,160);sans.push(((await D.noteText(b))||'').split(/ — |: /)[0]);}
    L.say(sans.join('|')===LINE.join('|'),geo+': ten Forwards walk the Italian Game exactly - '+LINE.join(' '),{measured:sans.join(' '),want:LINE.join(' ')});
    L.say((await D.playBtnLabel(b))==='↻',geo+': at the end of the line the play button becomes ↻ (replay), which is how the harness and Kunal both know the demo is over',await D.playBtnLabel(b));

    // --- TC-LS-012: the note box is STILL exactly 75 at the end of the line, with a much longer note in it.
    const nEnd=await note(b);
    L.say(!!nEnd&&near(nEnd.h,NOTE_H),geo+': the note box is still exactly '+NOTE_H+' tall at the end of the line, with a '+(nEnd&&nEnd.len)+'-character note in it',nEnd&&nEnd.h);
    const mEnd=await b.metrics();
    L.say(!!mEnd.board&&near(mEnd.board.w,Dm.w)&&near(mEnd.board.top,BOARD_TOP,1),
      geo+': and the board has not moved across the whole demo (w '+(mEnd.board&&mEnd.board.w)+' top '+(mEnd.board&&mEnd.board.top)+')',mEnd.board);

    // --- TC-LS-013: at the demo end the "other lines" button names how many there are (#371: on phones the
    // lines live behind this button instead of a 100px box that cost the board 103px).
    //
    // #404: THE COUNT IS DELIBERATELY ABSENT ON A NARROW ROW, and this assertion moved with the change rather
    // than being deleted. Kunal answered it on 2026-09-15 02:08 UTC, decision `lesson-lines-320-label`, choice
    // "Other lines": the count drops on a narrow phone, because at 375x730 the button is already flush to the
    // screen edge and his Z-06 condition is that supporting 320 must not cost the larger screens anything.
    // #406: the CONDITION is no longer a viewport width. It is `boardPx<340` - the board is fit to HEIGHT and
    // this row is sized to the board, so at vp.h=568 the board is 270.88px wide at every width from 320 to 390
    // and a viewport-width threshold could not reach it. This gate's three geometries (se, kunal730, 390) all
    // happen to agree with the old rule, so this assertion did NOT go red on the change; gates/regress/
    // 35-width-containment.js carries the `short375` column that does.
    // Before #404 the counted label was 169.19px wide at EVERY viewport and hung 38.9px off a 320 screen with
    // nothing able to scroll to it. THIS GATE IS WHAT CAUGHT THE PIN: the first full #404 suite went RED here,
    // on exactly this line, at `se` - which is the whole point of pinning a label rather than a shape.
    // The narrow branch is asserted as tightly as the wide one: the count must be ABSENT, not merely optional.
    /* #410: THIS EXPECTATION WAS KEYED TO THE GEOMETRY'S NAME - `geo==='se' ? no count : count` - which is
       the third copy of the same fault in four builds: gate 35's was fixed at #406, this file's OTHER one (the
       practice row's Try again label) at #409, and this was the last one the suite had. An expectation chosen
       by the fixture agrees with itself at every fixture in its own list, so it cannot see a change in the rule
       it is supposed to be checking - which is precisely what the comment above this line already admitted
       ("the three geometries happen to agree with the old rule, so this assertion did NOT go red on the
       change").
       It now reads the rule the app implements, the way gate 35 does: the count is present exactly when the
       DEMO BOARD can hold it, measured in the same visit, with 340 being the app's own `rowNarrow` boundary
       (chess.jsx, boardPx<340). Found by sweeping the whole suite for expectations derived from a geometry name
       or the viewport - see the run report for what the sweep actually found, because the list it started from
       was wrong about two of the three gates it named. */
    // RE-KEYED [#554 item 116, Q28]: on an upright phone there is no row under the board at any height - Now I'll try it and Flip are in the
    // foot row and Other lines is a More-sheet row (asserted below, TC-LS-014) - so the demo row's own measurements below do not run; what is
    // asserted instead is that the row is GONE and its controls are where Q28 put them.
    L.say(!(await b.rect('[data-ct="lesson-demo-row"]'))&&!(await b.rect('[data-ct="lesson-lines"]')),geo+': the row under the board is gone on an upright phone (Q28) - no lesson-demo-row and no Other lines button under the board');
    SKIP='upright phone: the demo row folded into the foot row, #554 item 116 (Q28)';
    const lines=await b.rect('[data-ct="lesson-lines"]');
    const lTxt=((lines&&lines.text)||'').trim();
    const dmBoard=(await b.metrics()).board;
    const wantCount=!!dmBoard&&dmBoard.w>=340;
    /* #424 UPDATES THE NARROW BRANCH OF THIS EXPECTATION, because the label itself changed: Kunal's Desk answer
       R2-NARROW-LEVERS (choice `icon-font-ls`, decisions/desk-answers-2026-09-22-1500) drops the PAWN GLYPH as
       well as the count on a narrow board, so the narrow label is "Other lines" and no longer "♟ Other lines".
       BOTH BRANCHES ARE STILL ASSERTED, which is the point: "it no longer hangs off" would also be satisfied by
       the button disappearing, or by the glyph and the count dropping at EVERY width - and the second of those
       breaks his Z-06 condition rather than meeting it. The wide branch pins the glyph AND the count. */
    const lAl=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-lines"]');return e?e.getAttribute('aria-label'):null;});
    /* RE-KEYED [batch 13, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18; Kunal, questions/Q24 'A, icons only']: the button is
       an icon at every board width now - no words, no count painted - and its NAME carries the count ('Other lines (3)'), so the count is never lost. */
    say(!!lines&&!/[A-Za-z0-9]/.test(lTxt)&&lAl==='Other lines (3)',
      geo+': the demo board is '+(dmBoard&&dmBoard.w)+' wide; the button is the lines icon named "'+lAl+'" (it used to read '+(wantCount?'"♟ Other lines (3)" - the Italian Game\'s three variations, WITH the pawn glyph, because the row can hold them':'"Other lines" with NO glyph and NO count, because it cannot')+'. Keyed to the BOARD, which is what decides it, and not to the geometry\'s name.',
      {board:dmBoard&&dmBoard.w,wantCount,label:lTxt});
    /* #550 item (47), jobs/class-clause-instance-case-2026-09-28 (the orchestrator's GAP of 10 Nov): US-INV-05 bullet 3 says NO
       control's box passes the viewport's right edge at THE LESSON THREE, and TC-INV-05c checked one button. Widened to the
       clause: every PAINTED control on the lesson screen in this same demo-end visit (button, a, input, select, [role=button];
       width and height over 1px, visibility not hidden, opacity over 0), right edge at or inside innerWidth+0.6 and left edge
       at or after -0.6, with documentElement.scrollWidth read alongside. The denominator is its own line (a sweep over nothing
       passes loudest). Controls under a transform:scale are measured by their painted box, which is what a finger meets. */
    await ctlSweep(b,geo,'demo-end');
    /* #424: THE TWO ASSERTIONS THE FIVE EARLIER PASSES AT THIS DEFECT DID NOT HAVE. See demoRow's header for why
       the row is the box that matters. Measured before and after on the #424 bundle, at 320x568 and 375x568
       alike (they are identical to the hundredth, because the row is the board and the board is fit to HEIGHT):
       before 189.73..312.30 against a row ending at 295.44 = 16.86px past it; after 200.83..295.42 = 0.02px
       INSIDE it, with the button's min-content 86.77 against a track of 94.59, so 7.82px of slack rather than
       the 2.52px that rung 2 of his ladder alone would have left. That margin matters and is not padding for its
       own sake: the levers doc's theCaveatThatMatters is that these widths come from headless Chromium on Linux,
       where the font stack falls back instead of resolving to the SF Pro on his phone. */
    const dr=await demoRow(b);
    /* #424, ANTAGONIST A: ASSERT WHAT THE PARENT IS. `demoRow` takes el.parentElement as "its own row" and
       never checked it, so wrapping this button in any span or flex shim would turn the headline assertion into
       "the button is inside its own wrapper", which cannot fail - the same containment trap CLAUDE.md lists five
       costumes of (clip-intersection, "the covering element is big", grid.contains(), flex-shrink absorbing the
       overrun, a footer's own total). The row is the two-track 1.8fr/1fr grid the whole analysis is about, so
       that is what gets named. */
    say(!!dr&&dr.restored===true,
      geo+': the min-content probe put the row\'s grid back exactly as it found it, so nothing measured after this line is reading a row this gate mutated',
      dr&&{restored:dr.restored,gtc:dr.gtc});
    say(!!dr&&dr.isFrGrid&&dr.tracks.length===2,
      geo+': the element being called "its own row" IS the demo row - the inline two-track 1.8fr/1fr grid ('+(dr&&dr.gtc)+'), not whatever happens to be this button\'s parent. Without this, wrapping the button in a span would make the next assertion unable to fail.',
      dr&&{inlineGtc:dr.isFrGrid,resolved:dr.gtc,tracks:dr.tracks});
    /* #424, ANTAGONIST A: and print the clone-vs-tracks disagreement every run rather than letting it hide
       inside `needed`. It is 2.00px at every rowNarrow geometry today; if it ever moves, the helper is measuring
       something new and this line says so before any pass/fail does. */
    say(!!dr&&dr.cloneShortfall!==null&&Math.abs(dr.cloneShortfall)<=2.5,
      geo+': the detached-clone min-content and the browser\'s resolved tracks disagree by '+(dr&&dr.cloneShortfall)+'px (tracks '+(dr&&dr.needed)+', clone '+(dr&&dr.neededClone)+'). Printed, not buried: the clone was what the first version of this gate believed, and it is the low one.',
      dr&&{tracks:dr.needed,clone:dr.neededClone,shortfall:dr.cloneShortfall});
    say(!!dr&&dr.btnR<=dr.rowR+0.5,
      geo+': the "Other lines" button is inside ITS OWN ROW, not merely inside the viewport - the row ends at '+(dr&&dr.rowR)+' and the button at '+(dr&&dr.btnR)+'. This is the box that #404, #405 and #406 all left overflowing while every viewport-keyed check stayed green.',
      dr&&{rowR:dr.rowR,btnR:dr.btnR,past:Math.round((dr.btnR-dr.rowR)*100)/100,text:dr.text});
    /* AND THE CAUSE, not only the symptom, so a future change that makes the box fit by truncating the label
       rather than by shrinking it cannot satisfy this: the two children's min-content plus the gap must fit the
       row. #415 built exactly that wrong fix (minWidth:0 plus an ellipsis), measured it squeezing the button to
       26.83px at 320x520, and reverted it. A box-only assertion would have called that a pass. */
    say(!!dr&&dr.needed<=dr.rowW+0.5,
      geo+': and it fits because the row can HOLD it - its two children\'s MIN-CONTENT plus gap comes to '+(dr&&dr.needed)+'px against a row of '+(dr&&dr.rowW)+'px - rather than because anything was truncated to make it fit. Measured by asking the browser for min-content tracks and restoring, because a detached clone reads 2.00px low and the RESOLVED fr tracks are tautological (they expand to the row whenever it fits).',
      dr&&{neededFromTracks:dr.needed,neededFromClone:dr.neededClone,rowW:dr.rowW,tracks:dr.tracks,kids:dr.kids,fs:dr.fs,ls:dr.ls});

    SKIP=null;
    // --- TC-LS-014: the ⋯ sheet's prev/next row. The Italian Game is the FIRST opening, so prev is the
    // boundary: disabled and saying so rather than silently dead.
    await D.tapBtn(b,/^More for this lesson$/,600);
    const nav=await sheetNav(b);
    L.say(!!nav&&nav.length===2,geo+': the ⋯ sheet carries a two-button prev/next row',nav&&nav.map(x=>x.t));
    L.say(!!nav&&nav[0].dis===true&&/^‹ First lesson$/.test(nav[0].t),geo+': on the first lesson of the group the ‹ button is DISABLED and reads "‹ First lesson" - the boundary says what it is instead of being a dead control',nav&&nav[0]);
    L.say(!!nav&&nav[1].dis===false&&/›$/.test(nav[1].t)&&nav[1].t.length>2,geo+': and the › button names the lesson it goes to',nav&&nav[1].t);
    L.say(!!nav&&nav.every(x=>x.h>=44),geo+': both are at least 44 tall',nav&&nav.map(x=>x.h));
    L.say(!!(await b.rect('[data-ct="lesson-sheet-lines"]')),geo+': and the sheet carries the lines box for a lesson that has variations');

    L.say(b.errs.length===0,geo+': zero app errors across the demo',b.errs.slice(0,3));
    await b.shot('lesson-flow-'+geo+'-demo-end');
    await b.close();
  }

  // ══ B. THE LONG NOTE - the overflow boundary and the way out of it ═══════════════════════════════════
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'lesson-flow-longnote-'+geo});await b.open();
    await D.states['longnote'](b);          // Endgames → Back-Rank Mate, ply 1: the longest 1-ply note
    const n=await note(b);
    const before=await b.metrics();
    L.say(!!n&&n.len>=200,geo+': the Back-Rank Mate note is '+(n&&n.len)+' characters - longer than three lines can hold (precondition; without it everything below passes by measuring a short note)',n&&n.len);
    /* RE-KEYED [#554 seat B4, AUD-L13; jobs/a-lesson-note-taller-than-its-box-scrolls-in-a-three-line-window-aud-l13-2026-12-01]: in a demo the note
       box now grows by WHOLE LINES into the moves panel's slack and no further (gate 316), so the box is 75 plus whole lines (94.1 at se,
       132.4 at kunal730, 113.3 at 390), and the board stays at BOARD_TOP. Where the note still overflows (se: one line of slack) the badge and
       the sheet are driven exactly as before; where it now fits, the note is asserted WHOLE and without the badge instead, and the geometry is
       named as one where the sheet was not driven - the sheet line below the loop requires at least one geometry that drove it.
       WAS: the box exactly 75, and the note overflowing it at every geometry. */
    {const _x=n?(n.h-NOTE_H)/19.14:-1;L.say(!!n&&_x>-0.05&&Math.abs(_x-Math.round(_x))*19.14<1&&!!before.board&&near(before.board.top,BOARD_TOP,1),geo+': the box is '+NOTE_H+' plus whole lines ('+(n&&n.h)+') and the board is still at '+BOARD_TOP+' - a long note does not push the board down',{h:n&&n.h,board:before.board});}
    const _over=!!n&&n.sh>n.ch+1;
    if(!_over){L.say(!!n&&n.sh<=n.ch+1&&n.more!==true,geo+': the note is WHOLE in its grown box ('+(n&&n.sh)+' of content in '+(n&&n.ch)+') and no "more" badge is shown - the sheet is not needed here and was not driven',{sh:n&&n.sh,ch:n&&n.ch,more:n&&n.more});}
    else{SHEET_SEEN.push(geo);
    // Rule 1, stated out loud: sh > ch here does NOT mean the text is unreachable. The box has its own
    // scroller. What is asserted is the AFFORDANCE that tells Kunal there is more, which is the defect a
    // silent clip would be.
    L.say(!!n&&n.sh>n.ch,geo+': the note overflows its box ('+(n&&n.sh)+' of content in '+(n&&n.ch)+'). The box scrolls, so this is NOT unreachable text - it is the condition the badge below exists for',{sh:n&&n.sh,ch:n&&n.ch});
    L.say(!!n&&n.more===true,geo+': and exactly then the "more ▾" badge appears',n&&n.more);

    // --- TC-LS-017: the sheet is the other way to the note, and the WHOLE note must fit in it unclipped.
    if(!(await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-bubble"]'))))await b.tapCt('lesson-note',700);   /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: with the bubble up the note is scrolled, not tapped */
    const sh=await noteSheet(b);
    L.say(!!sh,geo+': tapping an overflowing note opens the note sheet',sh);
    L.say(!!sh&&sh.whole===true,geo+': and in the sheet the whole note is laid out UNCLIPPED ('+(sh&&sh.bubble?('the bubble: '+sh.sh+' of text in '+sh.ch+', which a finger '+(sh.finger?'scrolls':'CANNOT scroll')+' (overflow-y '+sh.oy+'); at its end the last character is at '+(sh.last?sh.last.t+'..'+sh.last.b:'nowhere')+' in the '+sh.see.join('..')+' that shows'):('scrollHeight '+(sh&&sh.sh)+' <= clientHeight '+(sh&&sh.ch)))+') - the sheet is the answer to the clip, so a sheet that clips too would be no answer',sh);
    L.say(!!sh&&letters(LONGNOTE).length>=150&&letters(sh.txt).indexOf(letters(LONGNOTE))>=0,geo+': the sheet carries at least as much text as the box: every letter of the lesson\'s own note ('+letters(sh&&sh.txt).length+' letters, of which the note in lessons.js is '+letters(LONGNOTE).length+')',{sheet:sh&&sh.txt,note:LONGNOTE});
    L.say(!!sh&&sh.bottom<=sh.vh+0.6,geo+': and the sheet ends at the bottom of the screen rather than past it',sh);
    }

    await b.page.mouse.click(5,5);await b.settle(400);
    const after=await b.metrics();
    L.say(!!after.board&&!!before.board&&near(after.board.w,before.board.w)&&near(after.board.top,before.board.top),
      geo+': closing the sheet leaves the board exactly where it was (w '+(after.board&&after.board.w)+' top '+(after.board&&after.board.top)+')',{before:before.board,after:after.board});
    L.say(b.errs.length===0,geo+': zero app errors across the long note',b.errs.slice(0,3));
    await b.shot('lesson-flow-'+geo+'-longnote');
    await b.close();
  }

  // ══ C. PRACTICE ═════════════════════════════════════════════════════════════════════════════════════
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'lesson-flow-practice-'+geo});await b.open();
    await D.states['practice-m0'](b);
    await ctlSweep(b,geo,'practice-m0');

    // --- TC-LS-018…021: the control row, measured BEFORE anything on it is tapped. Rule 3: a click would
    // scroll a control into view first and a row a thumb cannot reach would pass.
    SKIP=SHORT(vh)?'short phone: the practice row is in the bar, #550 a42':null;
    const r0=await row(b);
    say(r0.length===3&&r0.map(x=>x.a).join(',')===ROW.join(','),geo+': the practice row is exactly '+ROW.join(' · ')+' (#550 FMT-A-05: its ⋯ went into the bar; LY20 pick A: Flip last)',r0.map(x=>x.a).join(','));
    say(r0.length===3&&r0.every(x=>near(x.h,44)),geo+': every button on it is 44 tall',r0.map(x=>x.a+':'+x.h).join(' '));
    say(r0.length===3&&r0.every(x=>x.x>=-0.6&&x.right<=vw+0.6),
      geo+': and the whole row is inside the viewport BEFORE any tap. #384: the flexible ↻ button defaulted to min-width:auto, refused to shrink, and pushed the ⋯ 3.1px off a 320 screen with no page scroll to recover it',{left:r0[0]&&r0[0].x,right:r0[3]&&r0[2].right,vw});
    // RE-KEYED [#554 item 116, Q28]: the three are the first three of the ONE foot row (then Analyze and More), which runs the screen's width
    // inside the foot's 8px gutters - not the board's width under the board, where the row used to be.
    const fr0=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="lesson-icon-row"]');const q=r&&r.getBoundingClientRect();return q?{l:Math.round(q.left*100)/100,r:Math.round(q.right*100)/100}:null;});
    /* RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): Hints and Try again first, then Analyze and More, and Flip LAST at the row's right end */
    const GUT=SHORT(vh)?8:4;   /* batch 18 LS14: in the column the row takes Puzzles' 4 gutters (pz-row 4 to vw-4) */
    say(r0.length===3&&!!fr0&&near(fr0.l,GUT)&&near(fr0.r,vw-GUT)&&near(r0[0].x,fr0.l)&&r0[1].right<fr0.r-3*44&&r0[2].a==='Flip board'&&near(r0[2].right,fr0.r),
      geo+': the row is the foot row, the screen\'s width less its '+GUT+'px gutters ('+GUT+' to '+(vw-GUT)+'), Hints and Try again first, Analyze and More after them, Flip at the right end (LY20)',{row:fr0,first:r0[0]&&r0[0].x,second:r0[1]&&r0[1].right,flipRight:r0[2]&&r0[2].right});
    /* #384's other half: the label shortens when it does not fit and ONLY then. THIS EXPECTATION USED TO READ
       `vw<=340`, WHICH IS THE VIEWPORT, AND THE VIEWPORT NEVER DECIDED IT - the same fault #406 fixed in the
       app for six sites and in gate 35's own label assertion, sitting here unfixed in the expectation. The row
       is the board's width and the lesson board is fit to HEIGHT, so at 375x568 the viewport is wide, the row
       is 230.88, and the long label painted 8.83px outside its own button and 2.83px over the ⋯ next to it
       while this line happily expected the long one. It now computes the BUDGET the way the row does - the
       row's width less the three 46px buttons and their three 6px gaps - and compares it with the long label's
       measured min-content width of 92.52px, so it follows the rule rather than the geometry table. #409. */
    const budget=Pr.w-(3*46)-(3*6);
    /* #430 MADE THIS ONE-DIRECTIONAL, AND THE REASON IS NOT "IT WENT RED". The rule above is right that the
       BUDGET decides and not the viewport. But it was asserted as an equality in both directions, and #430's
       board gain broke the other direction: at se the board goes 230.9 -> 254.9, so the budget goes 74.9 ->
       98.9 and now EXCEEDS the long label's 92.52px - while the app still shortens, because its own predicate
       is `rowNarrow = boardPx < 340` (chess.jsx:4255), a coarse proxy that no longer agrees with the budget at
       this one column. TWO THINGS FOLLOW. (a) THE DEFECT THIS ASSERTION EXISTS FOR IS ONE-DIRECTIONAL: #384 was
       the LONG label painting 8.83px outside its own button and 2.83px over the ⋯ beside it. A label that is
       shorter than it needs to be cannot produce that; it is suboptimal, not broken, and the ink assertion
       below still catches the real case. So the assertion kept is "never LONG when the budget cannot hold it",
       which is exactly the failure mode, and the other direction is PRINTED. (b) I AM NOT ALLOWED TO FIX THE
       APP SIDE HERE: re-keying rowNarrow from a board threshold to the budget is the narrow-phone font/padding
       route, one of the NINE questions decisions/desk-round-1-2026-09-19 leaves unsettled and bars this lane
       from. An assertion that can only be satisfied by touching a barred decision is not a gate, it is a block
       - so the mismatch is filed and routed rather than silently satisfied either way. [R18, R33] */
    const mustBeShort=budget<92.52;const _ta=r0.find(x=>x.a==='Try again')||{};   /* LY20: Try again is the second button now; read it by its name */
    say(r0.length===3&&!(mustBeShort&&_ta.t==='↻ Try again'),
      geo+': the ↻ button is never the LONG label when the budget cannot hold it - budget '+Math.round(budget*100)/100+
      'px against the long label\'s 92.52px min-content, so short is '+(mustBeShort?'REQUIRED':'not required')+
      ' and it reads "'+_ta.t+'" (#384: the long label painted 8.83px outside its own button and 2.83px '+
      'over the ⋯ next to it, which is the one-directional defect this guards)',
      {label:_ta.t,budget:Math.round(budget*100)/100,longNeeds:92.52,mustBeShort:mustBeShort});
    // TC-LS-035 [#547 item (187)]: THE OTHER DIRECTION, now that the app keys the words to the budget. Where the
    // budget clears the long label with a margin (>= 96px, against its measured 92.52) the label is the LONG one.
    // The window between 92.52 and 96 is left to a note, so the margin is the app's choice and not a pin.
    /* RE-KEYED [batch 13, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18; Kunal, questions/Q24 'A, icons only']:
       the row is icons only, so the third button carries no words at any budget; its name, read by a screen reader and by every finder, is 'Try again'. */
    say(r0.length===3&&!/[A-Za-z]/.test(_ta.t||'')&&_ta.a==='Try again',
      geo+': TC-LS-035 the Try again button (second since LY20) is the reset icon with no words, named "Try again" (it read "↻ Try again" when the budget ('+Math.round(budget*100)/100+'px) held the words; icons only since batch 13)',
      {label:_ta.t,budget:Math.round(budget*100)/100});

    /* #409: AND THE INK, not only the boxes. The defect that produced these two assertions painted the long
       label 8.83px past its own right edge and 2.83px OVER the ⋯ button beside it, at 375x568 and 390x568,
       while every box stayed inside the viewport - so the row-containment assertion above was green, gate 35
       was green (nothing leaves the viewport) and gate 26 was green (nothing clips, so there is nothing to
       clip against). Measured with a Range over each button's own contents. */
    const ri=await rowInk(b);
    const bad=(ri.btns||[]).filter(x=>x.inkR!==null&&(x.overR>0.5||x.overL>0.5));
    say(bad.length===0,geo+': every label on the practice row paints INSIDE its own button - measured as a Range over the button\'s contents, not as its box',bad.map(x=>x.a+' overR '+x.overR+' overL '+x.overL).join(' | ')||'none');
    say(!!ri.worstOverlap&&ri.worstOverlap.inkBleed!==null&&ri.worstOverlap.inkBleed<=0,geo+': and no label\'s ink reaches the next button\'s box (worst pair '+(ri.worstOverlap&&ri.worstOverlap.pair)+')',ri.worstOverlap);
    SKIP=null;
    // --- TC-LS-022/023: the practice board, pinned; and the footer loses the transport.
    const p0=await b.metrics();
    L.say(!!p0.board&&near(p0.board.w,Pr.w)&&near(p0.board.left,Pr.left)&&near(p0.board.top,BOARD_TOP,1),
      geo+': the practice board is '+Pr.w+' wide at left '+Pr.left+', top '+BOARD_TOP+(Pr.w===Dm.w?' - the SAME square as the demo\'s '+Dm.w+' (#547 (124): the progress strip no longer takes layout)':' - a different square from the demo\'s '+Dm.w),{measured:p0.board,want:Pr});
    L.say(p0.over.over<=0,geo+': nothing scrolls in practice either',p0.over);
    const fp=await footer(b);
    L.say(!!fp&&ICON_ROW(fp.btns).join(',')==='Hints,Try again,Analyze this line,More for this lesson,Flip board' /* RE-KEYED batch 17 LY20 (pick A) */&&COUNT_OK(fp.btns,vh) /* batch 18 LS14, and LY21's gap: the same three as in the demo */,
      geo+': in practice the foot row drops the transport and reads Hints, Try again, Analyze, ⋯, Flip (LY20 pick A) - there is no demo to step through'+(SHORT(vh)?'':', and under it Previous lesson, Lesson 1 of N (choose a lesson) and Next lesson, in that order (LY21)'),fp&&fp.btns.join(','));
    const _fh=SHORT(vh)?FOOT_H_OF(vh):FOOT_H_FLOW;   /* batch 18 LS14: the demo's foot is read in another block; the same height and place, pinned to the same numbers */
    L.say(!!fp&&near(fp.h,_fh)&&fp.flow===!SHORT(vh)&&(fp.flow?near(fp.top,fp.bb):near(fp.bottom,vh)),geo+': and it is the same '+_fh+'px '+(SHORT(vh)?'bar pinned to the same place':'foot from the board\'s bottom ('+(fp&&fp.top)+' against '+(fp&&fp.bb)+')')+', so the screen does not jump when the phase changes',fp);
    const lo=await laidOut(b);
    L.say(lo.length>0&&lo.every(x=>!x.underFoot),geo+': no practice control is hidden under the fixed footer',lo.filter(x=>x.underFoot).map(x=>x.t+'@'+x.bottom).join(' ')||'none of '+lo.length);
    L.say(lo.length>0&&lo.every(x=>x.own),geo+': and each one is hit-testable at its centre',lo.filter(x=>!x.own).map(x=>x.t).join(' ')||'all '+lo.length);

    // --- TC-LS-024…026: the hint. Named squares, not a count: counting cannot tell the right hint from a
    // wrong one, and this lesson exists to teach 1.e4.
    // #547 item (90), Kunal's 'warn-first': the lightbulb now STARTS OFF, so the walk is off -> on -> off -> on (it ends ON, as the
    // wrong-move block below expects).
    L.say(JSON.stringify(await hintSquares(b))==='[]',geo+': hints START OFF (Kunal\'s warn-first) - no square is painted until 💡 is tapped',await hintSquares(b));
    // #403: THESE TWO TAPS WERE UNGUARDED AND THEY TOOK THE WHOLE GATE DOWN. D.tapBtn THROWS when no button
    // matches, and L.run catches the throw at the top level - so one absent control ended the run and left 141
    // of 189 assertions UNRUN. That is #393's lesson verbatim ("a gate that halts on the first missing element
    // hides every regression after it"), and it is not hypothetical here: the lane document's own NC8 records
    // "16 red", which is 16 of the 48 that ran rather than of 189, on a run that aborted at this exact line
    // without saying so. Guarded the way CLAUDE.md requires: go red on its own assertion, then carry on.
    const beforeToggle=await b.metrics();
    let hintsTappable=true;
    try{ await D.tapBtn(b,/^Hints$/,500); }catch(e){ hintsTappable=false; }
    L.say(hintsTappable,geo+': the 💡 Hints control is present and tappable at all - asserted separately because the two assertions below are meaningless if it is not, and because a throw here used to end the run',{tappable:hintsTappable});
    if(hintsTappable){
      L.say(JSON.stringify(await hintSquares(b))==='["e2","e4"]',geo+': 💡 turns the hint ON and it paints exactly e2 and e4 - the book move\'s own two squares',await hintSquares(b));
      const afterToggle=await b.metrics();
      L.say(near(afterToggle.board.w,beforeToggle.board.w)&&near(afterToggle.board.top,beforeToggle.board.top),
        geo+': and toggling it does not move the board',{before:beforeToggle.board,after:afterToggle.board});
      let back=true;
      try{ await D.tapBtn(b,/^Hints$/,500); }catch(e){ back=false; }
      L.say(back&&JSON.stringify(await hintSquares(b))==='[]',geo+': and 💡 again turns it off - no square is painted',{back,sq:await hintSquares(b)});
      let again=true;try{ await D.tapBtn(b,/^Hints$/,500); }catch(e){ again=false; }
      L.say(again&&JSON.stringify(await hintSquares(b))==='["e2","e4"]',geo+': and a third 💡 brings the same two squares back, leaving the hint ON for the moves below',{again,sq:await hintSquares(b)});
    } else {
      L.say(false,geo+': 💡 turns the hint ON and it paints exactly e2 and e4  [NOT RUN: the Hints control could not be tapped]',null);
      L.say(false,geo+': and toggling it does not move the board  [NOT RUN: the Hints control could not be tapped]',null);
      L.say(false,geo+': and 💡 again turns it off  [NOT RUN: the Hints control could not be tapped]',null);
      L.say(false,geo+': and a third 💡 brings the same two squares back  [NOT RUN: the Hints control could not be tapped]',null);
    }

    // --- TC-LS-027…029: a WRONG move. Rule 2: the position is compared by piece identity per square, never
    // by a pixel, so scale(1.06) cannot make a still board look like a moved one.
    const pos0=await position(b);
    L.say(await bar(b)==='0%',geo+': the progress bar is at 0% before the first practice move',await bar(b));
    await b.move('d2','d4',900);
    L.say((await position(b))===pos0,geo+': 1.d4 is not the book move, so NOTHING moves on the board - the same piece stands on all 64 squares',{same:(await position(b))===pos0});
    L.say(await bar(b)==='0%',geo+': and the progress bar does not advance for a wrong move',await bar(b));
    L.say(/^✗ /.test((await D.noteText(b))||''),geo+': the note says so, starting with ✗',((await D.noteText(b))||'').slice(0,60));
    const nW=await note(b);
    L.say(!!nW&&near(nW.h,NOTE_H),geo+': and the box is still exactly '+NOTE_H+' tall with the miss message in it - the board must not jump when Kunal gets it wrong',nW&&nW.h);

    // --- TC-LS-030/031: ↻ Try again puts it back to move 0.
    // #403: guarded for the same reason as the Hints taps above. This was the SECOND abort in this file and it
    // only became visible once the first was fixed - guarding one unguarded tap reveals the next, which is why
    // #393's rule is about every tap rather than the one that happened to fail.
    let againTappable=true;
    try{ await D.tapBtn(b,/^Try again$/,800); }catch(e){ againTappable=false; }
    L.say(againTappable,geo+': the ↻ Try again control is present and tappable at all - asserted separately, because the two below cannot mean anything if it is not',{tappable:againTappable});
    if(againTappable){
      L.say(await bar(b)==='0%'&&/^(\u{1F4A1}.*?[.!?]\s*)?Your move/u.test((await D.noteText(b))||'') /* #550 jobs/lesson-practice-hint-words-sit-below-the-note-box-edge-2026-11-13: with hints on, the hint's words lead the note on their own line */,
        geo+': ↻ Try again puts the lesson back to move 0 - bar at 0% and the note back to the prompt',{bar:await bar(b),note:((await D.noteText(b))||'').slice(0,30)});
      L.say(JSON.stringify(await hintSquares(b))==='["e2","e4"]',geo+': with the hint back on the first move',await hintSquares(b));
    } else {
      L.say(false,geo+': ↻ Try again puts the lesson back to move 0  [NOT RUN: the control could not be tapped]',null);
      L.say(false,geo+': with the hint back on the first move  [NOT RUN: the control could not be tapped]',null);
    }

    // --- TC-LS-032…034: the CORRECT move.
    await b.move('e2','e4',1500);
    L.say((await position(b))!==pos0,geo+': 1.e4 IS the book move, so the position changes',{changed:(await position(b))!==pos0});
    L.say(await bar(b)==='20%',geo+': the progress bar advances to 20% - one of the five moves Kunal plays in this ten-ply line',await bar(b));
    L.say(/^(\u{1F4A1}.*?[.!?]\s*)?\d+ of \d+ · ✓ e4/u.test((await D.noteText(b))||''),geo+': and the note confirms it, the count first (#553 card 83 pick A)',((await D.noteText(b))||'').slice(0,40));
    L.say(JSON.stringify(await hintSquares(b))==='["f3","g1"]',geo+': and the hint has MOVED ON to the next book move, Nf3 (g1-f3) - a hint that stayed on e2/e4 would still count two squares and be wrong',await hintSquares(b));
    const pAfter=await b.metrics();
    L.say(!!pAfter.board&&near(pAfter.board.w,Pr.w)&&near(pAfter.board.top,BOARD_TOP,1),
      geo+': and the board has not moved across the whole practice sequence',pAfter.board);
    L.say(b.errs.length===0,geo+': zero app errors across practice',b.errs.slice(0,3));
    await b.shot('lesson-flow-'+geo+'-practice');
    await b.close();
  }
 }
 ));
 ST.play('TC-LS-043',tcLs043);   // [batch 18 QA50] it stood last (its comment is at the foot of this function); it is the longest of the small blocks, so it is driven early and never alone at the end

 // CONTROLLED AGAINST THE SHIPPED #408 RELEASE (b95fa49, md5 ab89460652aa, recovered with git cat-file):
 // 209 pass, 6 FAIL, and the six are exactly these three assertions at each of the two wide-and-short columns -
 // the label ("↻ Try again" where the budget is 74.8px and the label needs 92.52), the ink 8.83px outside its
 // own button, and 2.83px of it bleeding onto the ⋯. Every other assertion in this gate stayed green, including
 // the same three ink checks at 320x568, 375x730 and 390x844, which is what says they fire on the defect rather
 // than on the row. AND "every box is still inside the viewport" STAYED GREEN AT BOTH on that bundle: that is
 // the reason this column exists as ink assertions and not as another containment check.
 // ══ D. THE WIDE-AND-SHORT COLUMN, #409 ════════════════════════════════════════════════════════════════════
 // This gate's three geometries are 320x568, 375x730 and 390x844 - narrow-and-short, and two tall ones. None
 // of them has width >= 360 AND height <= 600, which is #406's two-axis finding, and it is exactly where the
 // practice row breaks: the row is the board's width, the lesson board is fit to HEIGHT, so a WIDE and SHORT
 // viewport gives a wide screen and a 230.88px row. Measured on the shipped #408 bundle at 375x568: the long
 // label's ink ran 167.25..259.77 inside a button of 176.06..250.94 - 8.83px past its own right edge, 8.81px
 // past its left, and 2.83px over the ⋯ button's left edge at 256.94 - with documentElement.scrollWidth equal
 // to the viewport, so nothing scrolls to recover it and no viewport-keyed assertion can see it.
 // ONE ROW, not the whole gate: adding a fourth column to the loop above would mean re-measuring every pinned
 // board width, left and top in DEMO and PRAC for a geometry nothing else asserts about. This block asserts
 // only what the defect was about, and says so.
 // #415 ADDS A THIRD ENTRY, 375x520, AND IT IS THE ONLY ONE THAT REACHES THE DEFECT THIS BLOCK NOW ALSO GUARDS.
 // The practice row's spill was filed as a 375x568 defect and it is not one: measured on the shipped #414
 // bundle, the axis is viewport HEIGHT alone. 320x520, 375x520 and 414x520 are IDENTICAL TO THE HUNDREDTH
 // (row 192, button 36, ink 13.89px past each edge, 7.89px on top of the hint button), spill starts at h<=563
 // and reaches the hint button at h<=545, and 375x568 is clean with 5.55px of clearance. So none of this
 // gate's columns - 320x568, 375x730, 390x844, short375, 390x568 - could see it, and neither could any of
 // gate 26's. The headless UAT lane bisected the threshold and corrected the flag
 // (`uat413-practice-row-spill-is-a-height-threshold-not-375x568`); I re-measured it here before believing it.
 // 520 is not exotic: a phone with a 568 or 667 point screen loses 50 to 150 points to browser toolbars.
 /* #424, ANTAGONIST B: THE RESIDUAL IS A BAND AND THE PIN WAS ONE HEIGHT WIDE - #415's own antagonist lesson
    ("a pin at one point is a frozen denominator") arriving for the third time in this same block. Measured on the
    shipped bundle, the lesson-lines button past its own row, by viewport height at BOTH widths:
      h<=520  39.55     h=540  19.16     h=550  12.52     h=560  0.00 (fits)     h=568  -0.02 (fits)
    so the overflow is a continuous band roughly 521..556 wide, and pinning only h=520 left every height inside it
    able to get worse in silence. 320x540 is added as a second point IN the band. The arithmetic that predicts the
    whole band from one number is worth stating, because it is what makes these pins checkable rather than
    remembered: the two children's resolved tracks plus the gap come to 231.55px at every geometry under rowNarrow
    (both labels are fixed strings there), so the residual at any height is simply 231.55 minus the board width. */
 const together=Promise.all(sizes).then(()=>{SHEET_SEEN.sort((a,c)=>GEOS.indexOf(a)-GEOS.indexOf(c));   // [batch 18 QA50] read when the three sizes have ended, in their old order
 L.say(SHEET_SEEN.length>0,'TC-LS-017 the note sheet was driven at at least one geometry where the long note still overflows its grown box ('+(SHEET_SEEN.join(', ')||'none')+') - its lines above did not all go unrun',SHEET_SEEN);   /* #554 B4 AUD-L13: a missing denominator is reported, never credited */
 });
 /* TC-LS-DEMOLATCH [batch 17 B4, QA5; jobs/the-demo-block-lost-its-latch-detector-and-the-sigpipe-race-is-a-paragraph-not-a-command-2026-10-03,
    its check verdict of 25 Nov: GAP on item 1]. THE DEMO BOARD'S LATCH DETECTOR, OUT OF THE BLOCK THAT NO LONGER RUNS. a539615 put the
    detector (DEMO_SETTLED, below) inside the wide-and-short block, and #550 a42 / #554 item 116 then folded the demo row into the lesson bar on
    every upright phone - '[data-ct="lesson-lines"]' is no longer in chess.jsx at all - so that block is SKIP for good and the detector was
    exercised nowhere (#553's checker: all six lines NOT RUN). The board itself is still drawn by the fit loop (setBoardTrim, ceil(over/8)*8+8
    per pass), which is what latches, so the detector does not need the row: it reads the BOARD (L's board(), the painted 8x8 grid) in this
    gate's own visit, at the demo's first ply and at its end, twice each 1.5 s apart, and pins the width per geometry. A red means the board
    latched (or grew), not that the pin is stale; re-pin only after reading why it moved. Settled widths measured on #556 (292011995a53),
    stable over both samples in both states: short375 and 390x568 342.88 (height-bound, top 125), 375x520 295.19, 320x520 303.19, 320x540 320
    (width-bound), 375x761 (his phone) 375.03, 320x568 320. The old DEMO_SETTLED pins (270.88 / 270.88 / 223.19 / 231.19 / 236.39) are the
    tree before the fold and stay where they are, unrun, with the block they belong to. */
 {const LATCH={'short375':342.88,'w390h568':342.88,'w375h520':295.19,'w320h520':303.19,'w320h540':320,'kunal761':375.03,'se':320};
  for(const geo of String(process.env.CT_G48_LATCH_GEOS||Object.keys(LATCH).join(',')).split(',').filter(Boolean))ST.play('TC-LS-DEMOLATCH '+geo,async()=>{
   const want=LATCH[geo];const b=await L.launch({geo,name:'lesson-flow-latch-'+geo});await b.open();
   for(const st of ['demo-m0','demo-end']){let a=null,c=null,err=null;
     try{await D.states[st](b);await b.settle(800);a=await b.board();await b.page.waitForTimeout(1500);c=await b.board();}catch(e){err=String(e&&e.message||e).slice(0,140);}
     L.say(!err&&!!a&&!!c&&a.kids>=64&&c.kids>=64,geo+' '+st+': TC-LS-DEMOLATCH PRECONDITION the lesson demo is reached with the 8x8 board on screen (64 squares, plus an overlay child at the demo end)'+(err?' ('+err+')':''),{a,c});
     const r2=(n)=>Math.round(n*100)/100;
     L.say(!!a&&!!c&&Math.abs(a.w-want)<=0.6&&Math.abs(c.w-want)<=0.6,geo+' '+st+': TC-LS-DEMOLATCH the demo board is at its settled width and stays there - '+(a?r2(a.w):'-')+' then '+(c?r2(c.w):'-')+' 1.5 s later, against '+want+(a&&a.w<want-0.6?' (SMALLER: the board latched)':(a&&a.w>want+0.6?' (LARGER than settled)':'')),{first:a,second:c,settled:want});
   }
   L.say(b.errs.length===0,geo+': TC-LS-DEMOLATCH zero app errors',b.errs.slice(0,3));
   await b.close();}
  );
  }
 for(const geo of ['short375','390x568','375x520','320x520','320x540']){
  SKIP='every geometry here is a short phone: the demo row this block measures is in the lesson bar, #550 a42';
  /* #555 B2 (jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18, part 2): WHILE SKIP IS SET THIS BLOCK CANNOT ASSERT
     ANYTHING - every line in it goes through say(), which prints NOT RUN under SKIP - yet it launched, drove practice and the demo end and
     measured at all five geometries: about 200 s of the gate's 622 (measured, trial 585361e03d7c) for 140 NOT RUN notes and no PASS or FAIL.
     So with SKIP set the geometry is not driven; it says so in one note. The code below is kept as it was: the day SKIP is lifted for a
     geometry (a short phone's demo row out of the lesson bar), it is driven and asserts again, with nothing else to change. */
  if(SKIP){L.note('NOT RUN ('+SKIP+'): '+geo+': the wide-and-short block (28 lines: the demo row\'s label and flip, the action row, the practice row\'s ink, the page lock) - not driven, since every line of it is NOT RUN while this holds');continue;}
   const g = geo==='390x568' ? {w:390,h:568,safe:'',label:'390x568 = the wide-and-short corner, one step up'}
           : geo==='375x520' ? {w:375,h:520,safe:'',label:'375x520 = short enough that the practice row starves'}
           : geo==='320x520' ? {w:320,h:520,safe:'',label:'320x520 = narrow AND short: the worst case of both rows'}
           : geo==='320x540' ? {w:320,h:540,safe:'',label:'320x540 = inside the overflow band, not at its floor'} : geo;
   const vw = typeof g==='object' ? g.w : L.GEOS[g].w;
   const b=await L.launch({geo:L.geoKey(g),name:'lesson-flow-wideshort-'+geo});await b.open();
   L.note(geo+': bundle stamp in the page = '+(await b.stamp()));
   await D.states['practice-m0'](b);
   /* CONTROLLED, #410, with a one-line trial bundle: chess.jsx:6161's demo label keyed back to `vp.w<NARROW`
      (md5 901531c8998f via CT_OUT, chess.jsx md5-verified restored after). 219 pass, 2 FAIL, and the two are
      the label assertion below at each of the two wide-and-short columns.
      THE DETAIL WORTH READING, because it is the whole argument for this column: THE RE-KEYED EXPECTATION IN
      THE MAIN LOOP STAYED GREEN ON THAT CONTROL. At 320x568, 375x730 and 390x844 a viewport rule and a board
      rule give the same answer, so reading the rule instead of the fixture removed the tautology but caught
      nothing on its own. The re-key and the column are two halves of one fix: the first makes the assertion
      mean something, the second gives it a fixture where the two rules disagree. An assertion keyed to the
      right variable, run only where every variable agrees, is still unable to fail. */
   /* #410: THE DEMO ROW'S COUNTED LABEL, at the two geometries that can tell the two rules apart. This is the
      column the re-keyed expectation above needed: at 320x568 and at 375x730 a viewport rule and a board rule
      AGREE, which is why keying it to `geo==='se'` stayed green through #406's change. Here they disagree - the
      viewport is 375 or 390 and the demo board is 270.88 - so the label must have NO count, and a bundle keyed
      to the viewport shows one. */
   await D.states['demo-end'](b);
   /* #430 ADDED A SETTLE AND A TWO-SAMPLE GUARD HERE ON A DIAGNOSIS THAT TURNED OUT TO BE WRONG, AND BOTH STAY
      BECAUSE THE GUARD IS WHAT PROVED IT WRONG. This block read b.metrics() the instant the state was entered,
      with no settle, since #410 - and in the #430 full suite it reported a demo board of 192.00, the board's
      FLOOR, where 375x568 usually gives 270.88, which reddened the containment assertion below on a build whose
      row measures -0.02px of residual at 270.88. The obvious reading was an unsettled frame, and this gate 40
      lines below already guards exactly that ("the board CAN be read before it settles"), so the guard was
      copied here - CLAUDE.md's #386-to-#390 rule about a lesson not travelling to its neighbour by itself.
      THEN THE GUARD DISPROVED THE DIAGNOSIS: it read 192 THEN 192 in one run and 270.9 then 270.9 in the next.
      Stable within a run, different between runs, about 2 runs in 6. So the board is BISTABLE at this geometry
      and the mechanism is not established - a settle ladder at 0/100/250/500/1000/2000/3000ms and six fresh
      drives all read the settled value, so the trigger is something earlier in THIS GATE's sequence that was
      not isolated. Filed as jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29 rather than buried.
      The settle is harmless and the guard is now the instrument that reports which quantity moves, so both
      stay; the assertion below was re-keyed to the measured board, which is the part that actually removes the
      flake without hiding either state. */
   await b.settle(450);
   const dm0=await b.metrics();
   await b.page.waitForTimeout(500);
   const dm=await b.metrics(), dl=await b.rect('[data-ct="lesson-lines"]');
   say(!!dm0.board&&!!dm.board&&Math.abs((dm0.board.w||0)-(dm.board.w||0))<=0.2,
     geo+': two samples 500ms apart agree on the DEMO board width ('+(dm0.board&&dm0.board.w)+' then '+
     (dm.board&&dm.board.w)+') - AND THIS LINE DISPROVED ITS OWN REASON FOR EXISTING, WHICH IS WHY IT STAYS. '+
     'It was added at #430 believing this block read the board before it settled; the guard then reported 192 '+
     'THEN 192 in one run and 270.9 then 270.9 in the next, so the board is stable within a run and differs '+
     'BETWEEN runs - bistable, not unsettled. The 192 is the board\'s floor against a usual 270.88 at this '+
     'geometry, about 2 runs in 6, mechanism not established: '+
     'jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29. Kept because it is what turns "the gate is '+
     'flaky" into a measured fact about WHICH quantity moves, and it prints the number every run',
     {first:dm0.board&&dm0.board.w,settled:dm.board&&dm.board.w,tol:0.2});
   const dTxt=((dl&&dl.text)||'').trim();
   say(!!dm.board&&dm.board.w<340,geo+': the DEMO board is under 340 here too ('+(dm.board&&dm.board.w)+') while the viewport is '+vw,{board:dm.board&&dm.board.w,vw});
   say(!!dl&&/^(Other lines|)$/.test(dTxt) /* batch 13: icons only - no words at any width */,geo+': so the demo end\'s button reads "Other lines" with NO glyph and NO count - the assertion a viewport-keyed rule gets wrong, because 375 and 390 are above any threshold anyone would set while the row is 270.88 wide. The glyph went at #424 on Kunal\'s Desk answer R2-NARROW-LEVERS; the count went at #404 on his earlier one.',dTxt);
   /* #415 PINS THIS AT 375x520 INSTEAD OF ASSERTING IT, because at that height the button really is off the
      screen and the fix is not this build's to make. MEASURED on the shipped #414 bundle at the demo end:
      320x520 puts it at 229.17..351.73, 31.73px past the right edge of a 320 viewport; 375x520 at
      256.67..379.23, 4.23px past; and documentElement.scrollWidth EQUALS the viewport at both, so nothing
      scrolls to recover it. It is `width320-gate-red-needs-kunal` (closed at #404) arriving at a geometry
      nobody had measured: #404 dropped the count below a VIEWPORT threshold so the label fits at 320 wide,
      #406 re-keyed the row to the BOARD, and at a short viewport the board is 192 rather than 270.88 so the
      two-column grid gives this button a 93px cell for a 122.56px nowrap label.
      THE OBVIOUS FIX WAS BUILT, MEASURED AND REVERTED IN THIS PASS: minWidth:0 plus an ellipsis stops the
      overflow and squeezes the button to 26.83px at 320x520 - the glyph and an ellipsis - and starts
      truncating at 375x568 too, where nothing was wrong. It destroys Kunal's own answer (the words "Other
      lines") at every short geometry to fix one. So it is filed with its options as
      `lesson-lines-off-screen-on-a-short-viewport-2026-09-18` and pinned here to its MEASURED value, the way
      35-width-containment pinned its own 38.9px: red if it is fixed and the pin should come out, red if it
      gets worse. It is NOT excused - the log carries the number every run. */
   /* #415's antagonist pass: THE PIN WAS ONE POINT WIDE AND IT WAS THE BEST CASE. Pinned only at 375x520
      (4.23px), the 320x520 case - 31.73px, SEVEN AND A HALF TIMES WORSE, and named in this build's own commit
      message - sat in no column of any gate and could never go red. That is #395's frozen denominator applied
      to a geometry list: fix 375x520 alone and the suite would go green with the worse case still broken. Each
      pinned geometry now carries its OWN measured value. Off-screen heights the antagonist bisected and that
      are still NOT pinned, said out loud rather than implied: 375x525 (3.00px), 375x530 (1.31) and 375x531
      (1.00), inside from 375x533. */
   /* ══ #424: BOTH PINS ARE GONE, BECAUSE THE DEFECT THEY PINNED IS FIXED - AND THE PIN'S OWN COMMENT SAID THIS
      IS HOW IT ENDS ("red if it is fixed and the pin should come out"). It went red on this build exactly as
      designed, which is what a pin is for.
      WHAT CLOSED IT: Kunal's Desk answer R2-NARROW-LEVERS, choice `icon-font-ls` (decisions/desk-answers-
      2026-09-22-1500), applied at chess.jsx's lesson-lines button under `rowNarrow` - drop the pawn glyph, font
      floor 14->12px, letter-spacing 0.3->0. His rule for the whole class is "shrink beats dropping content",
      which is why #415's minWidth:0-plus-ellipsis is still the wrong answer and is still not what shipped.
      MEASURED BEFORE AND AFTER ON THE #424 BUNDLE, at the demo end, past the RIGHT EDGE OF THE VIEWPORT:
        375x520   +4.23  ->  -51.95   (inside)
        320x520  +31.73  ->  -24.45   (inside)
      CORRECTED AT #424 BEFORE THE PUSH, AND BOTH BLIND ANTAGONISTS FOUND IT INDEPENDENTLY. The first draft of
      this block recorded -29.56 and -2.06. Those are the SUPERSEDED 12:02 ET bundle's numbers, taken when only
      the lesson-lines button had shrunk; the shipped bundle reads -51.95 and -24.45, and the 22.39px gap is
      exactly the FIRST button's own shrink, which landed afterwards. The other numbers in this block were
      re-measured and these two were not, so a reader had no way to tell which lines were current - which is
      CLAUDE.md's "when a rule quotes a source, the next reader will trust the quotation" pointed at a gate file.
      so the one kind of overflow CLAUDE.md calls unrecoverable is closed at every column this gate has, and the
      assertion below is now a real containment check at all four rather than a pin at two of them.
      WHAT IS NOT CLOSED, AND IS PINNED INSTEAD OF BEING DROPPED: at h=520 the board is 192 and the button is
      still 39.55px past ITS OWN ROW (it was 95.73). the ladder applied to the WHOLE row took the two children's
      resolved tracks from 287.73px to 231.55px against a row of 192, so it is still short by 39.55px. Shrinking has
      now been spent on every button in the row and cannot close it: it needs a wrap or a second row, which
      spends board height and is therefore his decision and not this lane's. The row residual
      is pinned per geometry at its OWN measured value - #415's antagonist lesson, that a pin at one point is a
      frozen denominator - and reported every run rather than excused. */
   const _lnOff = dl ? Math.round((dl.x+dl.w-vw)*100)/100 : null;
   say(!!dl&&dl.x>=-0.6&&dl.x+dl.w<=vw+0.6,geo+': the "Other lines" button is inside the viewport - '+_lnOff+'px past its right edge, so at or inside it. This was +4.23 at 375x520 and +31.73 at 320x520 before #424 and was PINNED as a live unrecoverable defect at both; his icon-font-ls ladder closed it.',{l:dl&&dl.x,r:dl&&dl.w!=null?Math.round((dl.x+dl.w)*100)/100:null,vw,was:{'375x520':4.23,'320x520':31.73}[geo]});
   const _dr=await demoRow(b);
   /* #430 RE-PINNED, AND EVERY ONE MOVED IN THE GOOD DIRECTION. These are pins, red in EITHER direction by
      design, so they move with the measurement. #430 stopped the MOVES row wrapping, which shortened the MOVES
      panel and handed the slack to the board (192.00 -> 223.19 at 375x520, 192.00 -> 231.19 at 320x520,
      212.39 -> 236.39 at 320x540) - and this residual is simply the row's min-content (231.55px, unchanged and
      geometry-independent) minus the board. So the #424 residual falls 39.55 -> 8.36 at 375x520, 39.55 -> 0.36
      at 320x520, and 19.16 -> 0 at 320x540, where the row now FITS with 4.84px to spare. Two of the three
      overflows this gate was written to pin are GONE, as a side effect of a hit-area fix, and the arithmetic
      that predicts it was already written down here: the residual is 231.55 minus the board width. */
   /* #468 REPLACED TWO GEOMETRY-NAME-KEYED PINS HERE, ON ANTAGONIST A's VETO (F2), AND THEN HAD TO MERGE THE
      BRANCH THEY LIVED IN - WHICH IS THE PART WORTH READING, BECAUSE THE FIRST ATTEMPT SILENTLY DROPPED TWO
      ASSERTIONS AND THE SUITE'S OWN LOG IS WHAT CAUGHT IT.
      WHAT WAS HERE: `_rowPin={'375x520':8.36,'320x520':0.36,'320x540':0}[geo]` and
      `_causePin={'375x520':8.36,'320x520':0.36,'320x540':-4.84}[geo]`, both asserted, both keyed to the geometry
      NAME - the same fault as the `_fp` map in the flip block below, in the same file and the same loop, and
      #468's first version claimed that map was "the last one still standing" while these two sat 150 lines above
      it. They are landmines by this block's own arithmetic: the residual is DEMO_NEEDED minus the board (:196
      derives it, 192 + 39.55 = 231.55), so at the documented 192.00 floor they read 39.55 against pins of 8.36,
      0.36 and 0, and they would have reddened exactly as `_fp` did.
      HOW I BROKE IT AND HOW IT WAS FOUND [R18]. The original was `if(_rowPin!==undefined){ pinned version } else
      { #430's BOARD-RELATIVE version + a VIEWPORT assertion }` - the same two-branch shape as the flip block, one
      branch pinned and one already repaired. I replaced the `if` branch's body with a board-relative version and
      changed its condition to `if(_dr)`, which is true at every geometry - so the `else` became unreachable and
      THE VIEWPORT ASSERTION IT CARRIED STOPPED RUNNING AT short375 AND 390x568. Nothing failed; the count simply
      went down by two in a build whose whole subject is counting. It was caught by diffing the per-geometry tags
      of 'stays inside the VIEWPORT' between this gate's own logs - 2 demo-block instances in the pre-fix log, 0
      after - and NOT by any assertion, which is the honest version of how it surfaced. The two branches are now
      ONE unconditional block, so every assertion runs at every geometry.
      AND THE BOARD PIN IS GROUNDED IN THE GATE'S OWN MEASUREMENT, NOT IN AN EXTERNAL PROBE. Antagonist B's
      cross-read asked for a latch detector here, warning that the demo and flip blocks are different VISITS and
      can hold different boards, so a shared pin would be calibrated in one and asserted in the other. My first
      attempt to ground it used an external probe after `D.states['practice-m0']` and measured 254.9 / 254.9 /
      207.2 / 207.2 / 236.4 - and I did NOT use those numbers, because 207.2 does not reconcile with the pin it
      was supposed to replace (231.55 - 8.36 = 223.19). The probe was reading a different moment of the visit.
      The gate's OWN log, at the point `demoRow()` is called, gives 270.88 / 270.88 / 223.19 / 231.19 / 236.39,
      and 231.55 - 223.19 = 8.36 reproduces the old pin to the hundredth - so the arithmetic closes and these are
      the right numbers. They happen to equal the flip block's settled widths, but they are kept as a SEPARATE
      constant and measured from `_dr.rowW` in this block's own visit, which is exactly B's point: the agreement
      is an observation about this run, not a property to rely on. */
   const DEMO_SETTLED={'short375':270.88,'390x568':270.88,'375x520':223.19,'320x520':231.19,'320x540':236.39}[geo];
   if(_dr){
     /* (1) THE RESIDUAL, BOARD-RELATIVE. #430 wrote this form for the geometries the pins did not cover and its
        reasoning is unchanged: the row is the board's own width, its two tracks plus gap need `needed` px, so it
        is contained iff the board can hold them and otherwise the overflow is exactly needed - rowW. It cannot be
        satisfied by an ellipsis (truncating the label DROPS `needed`) and it passes at ANY board, which is why it
        is NOT the latch detector - that is (3). */
     const _fits = _dr.needed!==null && _dr.needed <= _dr.rowW + 0.5;
     const _over = Math.round((_dr.btnR-_dr.rowR)*100)/100;
     const _pred = _dr.needed!==null ? Math.round(Math.max(0,_dr.needed-_dr.rowW)*100)/100 : null;
     say(_dr.needed!==null && Math.abs(_over-_pred)<=0.6,
       geo+': the demo row overflows its own row by exactly what the arithmetic predicts and by nothing else - '+
       'the button runs '+_over+'px past a row ending at '+_dr.rowR+', and the row\'s two min-content tracks plus '+
       'gap need '+_dr.needed+'px against a row of '+_dr.rowW+'px (the board\'s own width), so the prediction is '+
       _pred+'px. '+(_fits?'The board HOLDS the row here, so the prediction is 0 and this is a containment '+
       'assertion.':'The board CANNOT hold the row here, so the overflow is the known #424/#427 band (needed '+
       'minus the board) and the assertion is that it is no worse than that.')+
       ' Keyed to the MEASURED row rather than to the geometry NAME, because this board is multistable - at the '+
       '192.00 floor this residual is 39.55 and the two pins this replaced read 8.36/0.36/0 and 8.36/0.36/-4.84.',
       {btnR:_dr.btnR,rowR:_dr.rowR,needed:_dr.needed,rowW:_dr.rowW,overflow:_over,predicted:_pred,boardHoldsIt:_fits});
     /* (2) THE TERM, PINNED TO A CONSTANT. This is what actually catches a regression in this block, and it is the
        assertion (1) cannot make, because `rowW` appears on both sides of (1). Truncate a label or change the
        Flip/Other-lines padding and THIS goes red while (1) stays green. It replaces `_causePin`, which asserted
        `needed - rowW == DEMO_NEEDED - rowW` - algebraically this same claim, reached the long way round. */
     say(_dr.needed!==null && Math.abs(_dr.needed-DEMO_NEEDED)<=0.6,
       geo+': and the TERM is pinned to a constant - the row\'s two resolved tracks plus gap need '+_dr.needed+
       'px against DEMO_NEEDED '+DEMO_NEEDED+'px, geometry-independent under rowNarrow. Nothing was truncated to '+
       'make the box fit: an ellipsis would DROP this number, which is why the term and not its consequence is '+
       'the pinned quantity.',
       {needed:_dr.needed,pinned:DEMO_NEEDED,rowW:_dr.rowW,tracks:_dr.tracks});
     /* (3) THE LATCH DETECTOR, antagonist B's cross-read item 1. Without this the demo block has NO assertion
        that can see the board shrink, because (1) is board-relative and (2) is blind to the board - which is the
        exact trade B vetoed in the flip block and which repairing the two pins re-created here. EXPECTED TO FIRE:
        a red means the board latched, NOT that the pin is stale. Do not re-key it and do not add latch values to
        a legal set - the latch states are an open ladder (chess.jsx:2991-2992 adds ceil(over/8)*8+8 per pass), so
        there is no finite set to enumerate. Mechanism and app fix:
        jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29. */
     if(DEMO_SETTLED!==undefined){
       say(Math.abs(_dr.rowW-DEMO_SETTLED)<=0.6,
         geo+': and the demo BOARD is at its settled width - '+_dr.rowW+'px against '+DEMO_SETTLED+
         '. This is the DEMO block\'s own latch detector, measured in its own visit: the two pins #468 replaced '+
         'here were carrying this bound in disguise, exactly as `_fp` was in the flip block, and repairing them '+
         'board-relative would otherwise have left this block unable to see a 19% smaller board.',
         {rowW:_dr.rowW,settled:DEMO_SETTLED,needed:_dr.needed});
     }
     /* (4) AND THE OVERFLOW IS STILL THE RECOVERABLE KIND, asserted rather than assumed - the half that matters
        to a finger. A row overflow inside the viewport is recoverable; past the viewport it is not, and CLAUDE.md
        names horizontal spill past the viewport as the one unrecoverable bug. THIS IS THE ASSERTION #468's FIRST
        VERSION ORPHANED at short375 and 390x568; it now runs at all five. */
     say(_dr.btnR<=vw+0.6,
       geo+': and it stays inside the VIEWPORT whichever board width this run got - the button ends at '+
       _dr.btnR+' against a viewport of '+vw+', so nothing is stranded off-screen',
       {btnR:_dr.btnR,vw:vw});
   } else {
     say(false, geo+': the DEMO ROW WAS NOT FOUND, which is a failure and not a quiet skip (#385/#393: guard '+
       'anything that measures a thing that might not be there, go red on its own assertion, and carry on)', {});
   }
   /* ══ #427: THE FLIP BRANCH, WHICH NO GATE HAD EVER ENTERED. jobs/flip-branch-overflows-its-row-and-no-gate-
      visits-it-2026-09-27, raised by BOTH of #424's blind antagonists (A's F1 and B's P1-B - one finding, two
      finders). The demo row's second cell holds "Other lines" when the demo has ended AND the lesson has
      variations, and "⟳ Flip" otherwise. Everything above measures the first. NOTHING measured the second's CONTAINMENT
      against its own row - the button itself IS visited and hit-tested by the main loop at three geometries,
      which the first draft of this comment denied and antagonist A measured - and NOT
      for the reason the first draft gave either. It said demoRow() returns null here so its assertions
      are SKIPPED rather than failed; that is WITHDRAWN [R18]. MEASURED: the pre-#427 copy of this file, run
      against a bundle with `_demoLinesSlot` forced false, goes 238 PASS / 36 FAIL - the old gate fails loudly.
      The real reason is that NO COLUMN ENTERS THE STATE: every lesson-demo state here and in gate 26 drives the
      Italian Game, which HAS variations, so the Flip branch never renders; gate 35 runs no column below h=568.
      It was never unreachable - one line of an existing drive state gets here - it was simply never visited.

      MEASURED THIS BUILD on the #427 bundle under test (md5 95fa1c00fcc8), which differs from the shipped #426
      bundle (b2f11ac43e82) ONLY by the three occurrences of the build stamp - antagonist A verified that
      independently by normalising the stamp out of both files and getting one md5, 726f7a5ad919. Two samples 500ms apart identical at
      every column, `needed` from the row's own min-content tracks:

        column            board     past its OWN row    needed    inside the viewport by
        375x568 (short375) 270.88        -0.02          226.77          52.08
        390x568            270.88        -0.02          226.77          59.58
        375x520            192.00        34.77          226.77          56.73
        320x520            192.00        34.77          226.77          29.23
        320x540            212.39        14.38          226.77          39.44

      THE BAND ARITHMETIC, and it is what makes this a band rather than #415's frozen point: `needed` is
      226.77px at EVERY column under rowNarrow, because both labels are fixed strings at 14px with 9px/6px
      padding, and the row is sized to the BOARD. So the residual at any height is simply 226.77 minus the
      board width, and the row overflows itself exactly while boardPx < 226.77. Bisected at 320 wide:
        h=520  34.77   h=530  28.94   h=540  14.38   h=548  9.09   h=550  7.73   h=552  6.45
        h=553   5.81   h=554   5.09   h=555   4.45   h=556  0.00 (board steps 222.31 -> 230.95)  h=568  -0.02
      so the band is every height <= 555 and it is contained from 556 up. Width is NOT an axis: 320x520,
      375x520 and 414x520 are identical to the hundredth, because the lesson board is fit to HEIGHT.
      (Not pinned, and said out loud rather than implied: heights 521-539, 541-547, 549, 551-555 are inside the
      band and have no column here. The formula assertion below is what covers them, which is precisely why it
      is worth having beside the per-geometry pins rather than instead of them.)

      WHY IT IS PINNED AND NOT FIXED. #424 built the fix and ANTAGONIST B VETOED IT, correctly: keying Kunal's
      icon-font-ls ladder to `rowNarrow` alone shrinks this branch's text on 145 of 170 lessons at 320x568,
      where it is ALREADY contained with 0.02px of slack, for no containment gain - so the floor is keyed to the
      SLOT instead. Antagonist A then measured that the floor would have taken h=520 from 34.77 to 4.03px, which
      HELPS AND DOES NOT CLOSE IT. Shrinking is spent; closing it needs a wrap or a second row, which costs
      board height, and board height is Kunal's call and not this lane's (CLAUDE.md: "if a fix costs board
      height, put it in a sheet"). Routed to the orchestrator for the Desk this build. So it is REPORTED every
      run, at its own measured value per column, the way the lesson-lines residual was from #415 to #424 - and
      that pin's own history is the argument for this one: it went red at #424 exactly when the defect was
      fixed, which is what a pin is for.

      AND IT IS NOT THE UNRECOVERABLE KIND, which is asserted rather than assumed: the button sits 29.23px
      INSIDE the viewport at its worst column. A row overflow and an off-screen control are different defects
      with different severities, and #415's "Other lines" was the second kind (31.73px PAST a 320 edge with
      documentElement.scrollWidth equal to the viewport). Saying which one this is, in the log, every run, is
      the difference between a reader acting on it tonight and a reader filing it. */
   const _flipStates = geo==='320x520' ? ['endgame-demo-end','demo-m1'] : ['endgame-demo-end'];
   for(const _fst of _flipStates){
     /* endgame-demo-end is the Flip branch at the DEMO END (Endgames: 0 of 16 entries have `vars`, so this is
        the 145-of-170 case, and it is where a player RESTS). demo-m1 is the same branch mid-demo on the
        ITALIAN GAME - a lesson that DOES have variations - which is the 170-of-170 half of the claim. Measured
        identical to the hundredth at 320x520, so the branch does not depend on how it was reached; it is run
        at one column rather than five because proving that costs one drive, not five. */
     await D.states[_fst](b);
     const _f1=await flipRow(b);
     await b.settle(500);
     const _f=await flipRow(b), _fm=await b.metrics();
     const _tag=geo+' ['+_fst+']';
     /* ASSERT THE STATE WAS REACHED BEFORE ASSERTING ANYTHING ABOUT IT (#385's rule). If the drive lands
        somewhere else, or the label changes, `found:false` must be a FAILURE and not a quiet skip - which is
        exactly the failure mode this whole block exists to remove. `hasLines` false is the other half: it
        proves this is the branch demoRow() cannot see, rather than a second reading of the one it can. */
     say(_f.found===true&&_f.hasLines===false,
       _tag+': the demo row is in its ⟳ Flip branch - the button is there AND [data-ct="lesson-lines"] is NOT in the DOM, which is why demoRow() cannot be reused here. The suite never measured THIS BRANCH\'S CONTAINMENT against its own row - the button is visited and hit-tested by the main loop, but the box it sits in was never compared with the row holding it - and not because that selector fails quietly: it does not, the pre-#427 gate goes 36 RED when forced into this branch. On the branch 145 of 170 lessons show',
       {found:_f.found,seen:_f.seen,hasLines:_f.hasLines,kids:_f.kids});
     say(_f.restored===true,_tag+': and the row\'s gridTemplateColumns was put back after the min-content probe (snapshotted as a string first - a live getComputedStyle compares with itself and passes whatever happened)',{restored:_f.restored});
     /* A FLAKY PIN IS WORSE THAN NO PIN (#387). My own bisect read the board 15px small at 320x551 once and
        monotonic on both re-runs, so the board CAN be read before it settles. Two samples 500ms apart must
        agree, and the SETTLED one is what every assertion below uses. */
     say(_f1.found&&_f.found&&Math.abs(_f1.past-_f.past)<=0.2,
       _tag+': two samples 500ms apart agree on the residual ('+_f1.past+' then '+_f.past+') - the board can be read before it settles, so this is measured twice and the settled sample is what is pinned below',
       {first:_f1.past,settled:_f.past});
     /* THE CAUSE, PINNED. An ellipsis or a minWidth:0 "fix" satisfies a box check by eating the label and
        DROPS this number - which is why the cause is pinned beside the box, exactly as it is for lesson-lines
        above. It is also the term that makes the band arithmetic checkable rather than remembered. */
     const _tight=_f.rowW<FLIP_NEEDED-0.5, _needPin=_tight?FLIP_NEEDED_TIGHT:FLIP_NEEDED;
     /* #550 item (130): AND THE BRANCH IS NOW CONTAINED IN ITS OWN ROW AT EVERY GEOMETRY. #549's log read 4.05px past the row
        at 375x520 (board 223.2 against 226.77 needed); Kunal's answer was 12px text only when it does not fit. Measured on
        trial 2e78274c37e8: -0.02 at 375x520, and the other four columns unchanged at 14px. */
     say(_f.found&&_f.past<=0.5,
       _tag+': the Flip branch is CONTAINED in its own row - '+_f.past+'px past it (#550 item (130): it was 4.05 at 375x520 before the row shrank to 12px where it does not fit)'+(_tight?' - the row is tight here and its text is '+_f.fs:''),
       {past:_f.past,rowW:_f.rowW,needed:_f.needed,tight:_tight,fs:_f.fs});
     say(_f.needed!==null&&Math.abs(_f.needed-_needPin)<=0.6,
       _tag+': the row\'s two min-content tracks plus gap need '+_f.needed+'px (pinned at '+_needPin+(_tight?', the 12px value where the row is tight':'')+'; '+FLIP_NEEDED+' is a ROWNARROW-ONLY constant). THE TERM IS THE FLIP BUTTON\'S HORIZONTAL PADDING, NOT ITS FONT - 9px/6px under rowNarrow against 9px/15px above it, and 2 x 9 = 18.00 = 244.77 - 226.77 to the hundredth. This build first printed "because both labels are fixed strings at 14px" and its OWN negative control disproved it: NC1 changes only that padding and moves needed to 244.77 at all six column-states, while at 375x730 the same strings at the same 14px and the same 0.3px letter-spacing give 244.77. Nothing was truncated to make a box fit either: an ellipsis would drop this number and leave the box one happy.',
       {needed:_f.needed,pinned:FLIP_NEEDED,tracks:_f.mcTracks,gap:_f.gap,fs:_f.fs});
     /* #468 DELETED THE PER-GEOMETRY-NAME PIN AND REPLACED THE BOUND IT WAS SECRETLY CARRYING.
        WHAT WAS HERE: `const _fp={'375x520':3.58,'320x520':0,'320x540':0}[geo]`, three Flip-row residuals keyed
        to the geometry's NAME, each asserted to 0.6. It is one more instance of the fault #409, #410, #430 and
        #432 each fixed elsewhere in this file, and the repair - the board-relative `_fits`/`_fpred` form below -
        was already written by #432 for the geometries this map did not cover.
        WHY IT HAD TO GO: the lesson demo board is multistable. Measured across the committed gatelogs, 320x540
        draws 236.4 (54 observations) and 192.00 (3), so a pin of 0 at that column is arithmetically INCAPABLE of
        being true in a state the suite actually reaches, and #467 gated RED on exactly this assertion over a
        bundle whose chess.jsx was BYTE-IDENTICAL to the one #466 had gated GREEN two hours earlier.

        THREE CLAIMS THE FIRST VERSION OF THIS COMMENT MADE ARE WITHDRAWN HERE, ALL THREE ON ANTAGONIST A's
        VETO AND ALL THREE RE-MEASURED BY THIS BUILD BEFORE ACCEPTING THEM [R18].
        (1) "THE LAST ONE STILL STANDING" IS FALSE. Two more geometry-name-keyed residual maps are live and
            asserted in this same file, in the DEMO block: `_rowPin` and `_causePin`. Both are repaired in this
            build, by this build, rather than merely named - see the comment above each.
        (2) "THE SIXTH INSTANCE IN THIS FILE" WAS AN UNSCOPED COUNT. By this file's own accounting #406's
            instance was in gate 35 and the app, not here, so the in-file predecessors are #409, #410, #430 and
            #432. The ordinal is dropped rather than corrected, because #410 wrote "this was the last one the
            suite had" and #432 wrote "FOR THE THIRD TIME IN THIS FILE" against its own list of four, and a
            running count that three builds have got wrong is not worth keeping. THE HUNT IS NOT CLOSED.
        (3) "THE PIN CONTRADICTED THE TABLE 75 LINES ABOVE" IS FALSE: IT IS SUPERSESSION, NOT CONTRADICTION.
            The table is scoped to the #427 bundle (md5 95fa1c00fcc8) and records 14.38 at 320x540; the pin was
            scoped to the #430 bundle, and the comment this build deleted said in terms "14.38 -> 0 at 320x540"
            after #430's board gain. Two bundles, two readings, the transition named. Calling that a
            contradiction is #454's own error - treating "measured on #NNN" as a cross-bundle reference - and it
            was made while deleting the one line that reconciled the two. Also withdrawn: "observed at THREE
            widths at 320x540" (212.39 is a PRE-#430 width this app can no longer draw; the current app draws
            two), and "roughly 2 of 6 runs", which is #430's figure for short375 transplanted to a different
            column, where the logs give 3 of 57.

        AND HERE IS THE THING THE DELETION COST, WHICH IS WHY THE PIN BELOW EXISTS. Antagonist A's veto, and I
        reproduced its table independently before accepting it: the deleted `_fp` was arithmetically a BOARD-WIDTH
        pin in disguise, because the row is the board's own width, so `_fp['320x520']=0` implies board >= 226.17.
        Deleting it removed THE SUITE'S ONLY NUMERIC CONSTRAINT ON THIS BOARD'S WIDTH - grep for 223.19, 231.19,
        236.39 or 226.77 across gates/regress/ returns nothing outside this file. MEASURED on the #468 bundle,
        forcing the board AND its row together (which is what the multistability does, and which my own first
        control did NOT do - it forced the row only, a state the BAND below catches):

          geo      board   rowW    past  | needed-pin | board-relative | BAND | viewport | the DELETED pin
          320x520  231.19  231.19  0     | PASS       | PASS           | PASS | PASS     | PASS
          320x520  200     200     26.77 | PASS       | PASS           | PASS | PASS     | FAIL
          320x520  192     192     34.77 | PASS       | PASS           | PASS | PASS     | FAIL
          320x520  160     160     66.77 | PASS       | PASS           | PASS | PASS     | FAIL
          320x540  236.39  236.39  0     | PASS       | PASS           | PASS | PASS     | PASS
          320x540  200     200     26.77 | PASS       | PASS           | PASS | PASS     | FAIL
          320x540  192     192     34.77 | PASS       | PASS           | PASS | PASS     | FAIL
          320x540  160     160     66.77 | PASS       | PASS           | PASS | PASS     | FAIL

        A 31% board loss, 66.77px of overflow, and EVERY surviving assertion green. Each fails for its own
        reason and the third is the one that matters: `needed` is label-plus-padding and structurally blind to
        the board; the board-relative form has `rowW` on BOTH sides, which this file already says at the `else`
        branch below ("a change that narrows the row moves both together and this assertion tracks it rather
        than catching it"); and the BAND asserts `board.w == rowW` AND `past == 226.77 - board.w`, so when the
        row tracks the board both sides are computed from the same number and it passes for every value of it.
        That is the same-object trap this file records against four other assertions. The BAND does still catch
        row-DECOUPLING, which is what its own prose claims and what my row-only control exercised; it cannot
        catch the board and the row moving together.

        SO THE BOUND IS RESTORED AS A SET RATHER THAN AS A POINT, which is the distinction #467's two
        antagonists drew about the manifest floor, applied here. The legal widths are measured from the
        committed gatelogs rather than chosen: 375x520 -> 223.2 (56 observations), 320x520 -> 231.2 (84),
        320x540 -> 236.4 (54), short375 -> 270.9 (28), 390x568 -> 270.9 (56), plus the documented floor 192.00
        at every column (#430 and #432 both record the floor at short375 as well, so it is tolerated
        everywhere rather than only where this sample happened to catch it). A width that is neither the
        column's healthy value nor the floor is a RED, which is what a pin is for - #424's pin went red exactly
        when its defect was fixed. ITS LIMIT, NAMED: four of the five columns have only ever been observed at
        ONE width, so for those the set is an observation and not a proof that a second state is impossible;
        if a legitimate board change reddens this, re-measure and widen the set rather than deleting it.
        Controlled in gates/controls/468-flip-residual-board-relative.js: red at 200 and 160, green at the
        healthy value and at 192. */
     const _legalBoard={'375x520':223.2,'320x520':231.2,'320x540':236.4,'short375':270.9,'390x568':270.9}[geo];
     if(_legalBoard!==undefined && _fm.board){
       /* #468, AND THE TWO ANTAGONISTS PULLED THIS IN OPPOSITE DIRECTIONS, SO SAY WHICH WON AND WHY.
          A's veto said: the deleted per-column residual pin was a BOARD-WIDTH pin in disguise, deleting it left
          the suite with no numeric bound on this board at all, and the bound should come back as a SET so it
          tolerates the multistability the point pin could not. I built that, and it passed at 192.
          B's veto said: that is the wrong half of the trade. The three deleted pins were RIGHT in the latch the
          suite actually reaches - B measured past = 3.58 / 0.00 / 0.00 on this very bundle, the pins to the
          hundredth - and their red was THE ONLY DETECTOR IN EXISTENCE of the 192.00 latch, a 44.4px, 19% smaller
          board on the screen whose first rule is that the board is sacred. Making 192 legal keeps the suite green
          over exactly the state a player would notice.
          B WINS, and A's bound is kept: the assertion below pins the SETTLED width ALONE, so the latch is a RED.
          A's objection is satisfied anyway, because a bound that reddens on a 31% loss also reddens on a 19% one;
          what A actually needed was a numeric bound, not a permissive one. The residual assertion above stays
          board-relative, so the two failures are now SEPARABLE, which is what the old pin could never do: a red
          HERE means the board latched, a red THERE means the Flip row's own geometry moved, and a red on the
          needed-vs-FLIP_NEEDED pin means a label or its padding changed.
          THE MECHANISM IS NO LONGER A MYSTERY, which is what makes this a defensible red rather than a nuisance.
          Antagonist B established it at #468 and reproduced the published 212.39 to the hundredth: `over` is
          STRUCTURALLY 0 on this screen (#root has one in-flow child whose height equals the viewport, measured in
          ~45 observations across six geometries and CPU throttling x1..x20), so the fit loop's trim is FROZEN for
          the rest of the visit - shrink needs over>0 and growth needs over<-24, and neither is reachable from 0.
          Inject 16px of transient in-flow content, trigger one dependency change that is not in _geoKey, and
          0.39px of measured overflow spends 24.00px of board - about 60x - because the #364 centring spacers
          swallow the signal while the ceil(over/8)*8+8 hysteresis spends the board. Two more such passes hit the
          SQ>=24 clamp, which is exactly why the third observed value is 192.00 and not an arbitrary number. So
          236.39 / 212.39 / 192.00 are three LATCH STATES OF ONE LOOP, not three builds. At 375x730 - Kunal's own
          phone - width binds and the trim cannot move the board at all, which is why the field reports are
          asymmetric. Full write-up on jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29.
          ** THIS ASSERTION IS EXPECTED TO FIRE, AND FIRING MEANS THE BOARD SHRANK - NOT THAT THE PIN IS STALE. **
          Antagonist A asked for this sentence in those words and the reason is this build's own history: #468
          RE-KEYED `_fp` because it reddened on a healthy-looking build, and `_legalBoard` is now the identically
          shaped target for the next run under time pressure. DO NOT RE-KEY IT. DO NOT ADD THE LATCH VALUES TO A
          LEGAL SET. A measured the latch at roughly 1 run in 5, so a red here is the expected behaviour of a
          working detector, and the only correct responses are to fix the app or to stand down and say the board
          latched. The app fix is on jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29 and is one of:
          exclude the spacers from the shrink input as well as the grow input, make the deadband symmetric so the
          board can recover, or latch the trim once per _geoKey.
          AND A SET WAS NEVER AVAILABLE ANYWAY, which antagonist B established after A proposed one: the loop at
          chess.jsx:2991-2992 adds ceil(over/8)*8+8 per pass against a -24 growth threshold, so EVERY multiple-of-8
          trim from 88 up to the Math.max(24,...) clamp is reachable. The latch states are not a finite set to
          enumerate; 236.39, 212.39 and 192.00 are three members of an open ladder. A tolerance band over them
          would have been unbounded, which is why pinning the settled width is the only form of this assertion
          that means anything.
          ITS LIMIT, NAMED: four of the five columns have only ever been observed at ONE width (375x520 -> 223.2 in
          56 observations, 320x520 -> 231.2 in 84, short375 and 390x568 -> 270.9 in 28 and 56; 320x540 -> 236.4 in
          54 and 192.00 in 3). For those four the value is an observation, not a proof that no second state exists.
          If a LEGITIMATE board change reddens this, re-measure and move the number - do not delete the line. */
       const _bw=_fm.board.w, _settled=Math.abs(_bw-_legalBoard)<=0.6;
       const _latched=Math.abs(_bw-192.0)<=0.6;
       say(_settled,
         _tag+': the demo BOARD is at its settled width - '+_bw+'px against '+_legalBoard+
         (_settled?'':_latched?'. THIS IS THE KNOWN 192.00 LATCH, which is a 19% smaller board and is the state this assertion exists to catch'
                  :(_bw<_legalBoard?'. The board is SMALLER than its settled width and this is not the known 192.00 latch, so it is a new state'
                                   :'. The board is LARGER than its settled width, which no observation has produced'))+
         '. THIS IS THE NUMERIC BOUND THE DELETED PER-COLUMN RESIDUAL PIN WAS CARRYING IN DISGUISE, and it is the '+
         'ONLY detector of the latch in the whole suite: every other assertion in this block is board-relative and '+
         'passes at ANY width - measured, a 31% loss to 160px leaves all four green. Mechanism and the app fix are '+
         'on jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29; do NOT re-key this to make a build pass.',
         {board:_bw,settled:_legalBoard,atSettled:_settled,isKnown192Latch:_latched});
     }
     {
       /* #432 RE-KEYED TO THE MEASURED BOARD, FOR THE THIRD TIME IN THIS FILE AND FOR THE SAME REASON.
          This asserted FLAT CONTAINMENT (past<=0.5) at every geometry without a pinned residual - i.e. it was
          keyed to the GEOMETRY NAME. That is the identical fault #406, #409, #410 and #430 each fixed
          elsewhere in this file, and #430's note on the ROW residual twenty lines above says in terms why:
          "at short375 the demo board measures 270.88 in most runs and 192.00 - its floor - in others, STABLE
          WITHIN A RUN, in roughly 2 of 6 full runs of this gate" (jobs/lesson-demo-board-is-bistable-at-375x568
          -2026-09-29). #430 re-keyed the ROW assertion and left its SIBLING, the Flip branch, keyed to the name.
          MEASURED at #432: short375 drew the 192.00 board and this line went red at past=34.77, btnR 318.27
          against a row ending at 283.5 - which is the gate's OWN published table for the 192 board, to the
          hundredth (375x520 and 320x520 both read 34.77 there). So the assertion was not detecting a
          regression; at board 192 it is arithmetically INCAPABLE of being true, because the row is the board's
          width and two min-content tracks plus gap need FLIP_NEEDED=226.77px. An assertion that cannot be true
          in a state the suite reaches is not a strong assertion, it is a broken one, and it stops any build
          from gating in ~2 of 6 runs.
          SO IT STATES THE PHYSICS, true at BOTH board widths: the overflow is exactly max(0, needed - rowW)
          and nothing else. TWO CLAIMS IN THIS PARAGRAPH WERE WRONG AS FIRST WRITTEN AND ARE WITHDRAWN HERE,
          both caught by antagonist A on the diff [R18]. (1) "STRICTLY STRONGER than flat containment" is
          false: in the _fits branch it is stronger, but in the !_fits branch it is WEAKER - it accepts an
          unbounded overflow provided the overflow equals the prediction - which the next sentence but one
          concedes in its own words. (2) "a row that stops being sized by the board goes red here" is false:
          `rowW` appears on BOTH sides of the comparison (past = btnR - rowR, pred = needed - rowW), so a
          change that narrows the row moves both together and this assertion tracks it rather than catching
          it. What actually protects that is the SEPARATE needed-vs-FLIP_NEEDED pin above, where `needed` is
          pinned to a constant and `rowW` is not. Writing a check's description as though it constrained
          something it computes from is the same-object trap CLAUDE.md names five times, here in the prose
          rather than in the code. Truncating the label DROPS `needed` and goes red at that pin; the board
          taking its floor does not, because that is the known #424/#427 band whose closure costs board height
          and is Kunal's call on desk-flip-branch-wrap-decision-2026-09-28. The band is REPORTED, not excused.
          NOT FIXED BY THIS BUILD, and named rather than absorbed: the bistability itself has no assertion. A
          check that pins WHICH board width appears needs the mechanism #430 could not isolate, and it stays on
          its own job. */
       const _fits=_f.needed!==null&&_f.needed<=_f.rowW+0.5;
       const _fpred=_f.needed!==null?Math.round(Math.max(0,_f.needed-_f.rowW)*100)/100:null;
       say(_f.needed!==null&&Math.abs(_f.past-_fpred)<=0.6,
         _tag+': ⟳ Flip overflows its own row by exactly what the arithmetic predicts and by nothing else - '+
         'the button runs '+_f.past+'px past a row ending at '+_f.rowR+', and the row\'s two min-content tracks '+
         'plus gap need '+_f.needed+'px against a row of '+_f.rowW+'px (the board\'s own width), so the '+
         'prediction is '+_fpred+'px. '+(_fits?'The board HOLDS the row here, so the prediction is 0 and this is '+
         'a containment assertion.':'The board CANNOT hold the row here, so the overflow is the known #424/#427 '+
         'band (needed minus the board) and the assertion is that it is no worse than that.')+
         ' Keyed to the MEASURED board rather than to the geometry name, because at 375x568 this board reads '+
         '270.88 in most runs and 192.00 in some - jobs/lesson-demo-board-is-bistable-at-375x568-2026-09-29',
         {past:_f.past,btnR:_f.btnR,rowR:_f.rowR,needed:_f.needed,rowW:_f.rowW,predicted:_fpred,boardHoldsIt:_fits,board:_fm.board&&_fm.board.w});
       /* AND STILL INSIDE THE VIEWPORT, which is the half a finger cares about: a row overflow inside the
          viewport is recoverable, past it is not, and CLAUDE.md names horizontal spill past the viewport as the
          one unrecoverable bug. The sibling row assertion pairs the same two claims. */
       say(_f.btnR<=vw+0.6,
         _tag+': and ⟳ Flip stays inside the VIEWPORT whichever board width this run drew - the button ends at '+
         _f.btnR+' against a viewport of '+vw+', so nothing is stranded off-screen',
         {btnR:_f.btnR,vw:vw});
     }
     /* THE BAND, not the point. This is the assertion that covers the ~30 heights inside the band that have no
        column of their own. Its content is a fact about the MECHANISM rather than about this geometry list:
        the demo row is exactly the board's width (#406 re-keyed this row to the board), so residual =
        226.77 - boardPx at every height, and the two quantities are measured from different rects - the board
        grid on one side, the row and button on the other. If the board stops sizing this row, this goes red
        while the per-column pins above stay green, and that difference is the diagnosis. */
     // #550 item (130): where the row is tight its text is 12px and the band's constant is FLIP_NEEDED_TIGHT, not FLIP_NEEDED
     const _bandNeed=(_f.rowW<FLIP_NEEDED-0.5)?FLIP_NEEDED_TIGHT:FLIP_NEEDED;
     const _pred=Math.round(Math.max(0,_bandNeed-_fm.board.w)*100)/100;
     const _seen=Math.max(0,_f.past);
     say(!!_fm.board&&Math.abs(_fm.board.w-_f.rowW)<=0.6&&Math.abs(_seen-_pred)<=0.6,
       _tag+': and the residual is the BAND and not this column - the row is the board\'s own width ('+_f.rowW+' against a board of '+_fm.board.w+'), so it is '+_bandNeed+' minus the board at every height, predicting '+_pred+' against a measured '+_seen+'. This is what covers heights 521-555, which have no column of their own; the band runs to h=555 and is contained from 556.',
       {board:_fm.board&&_fm.board.w,rowW:_f.rowW,predicted:_pred,measured:_seen});
     /* WHICH KIND OF OVERFLOW IT IS. Asserted, because the severity is the whole difference between this and
        the defect #424 closed, and a reader of the log should not have to go and find out. */
     say(_f.btnX>=-0.6&&_f.btnR<=_f.vw+0.6&&_f.docSW<=_f.vw+0.6,
       _tag+': and it is a ROW overflow and NOT the unrecoverable kind - the button ends at '+_f.btnR+' inside a '+_f.vw+' viewport ('+Math.round((_f.vw-_f.btnR)*100)/100+'px of clearance) with nothing scrolling. "Other lines" in this same cell was the other kind at #415: 31.73px PAST a 320 edge with documentElement.scrollWidth equal to the viewport.',
       {btnX:_f.btnX,btnR:_f.btnR,vw:_f.vw,docSW:_f.docSW});
     /* ══ #427, ANTAGONIST B'S VETO, AND IT IS A WRONG ACTION RATHER THAN A COSMETIC ONE. Seven pixels below
        the ⟳ Flip button this block was written for, the secondary action row (MOVES · 🔍 Analyze · 📋 Copy
        moves) WRAPS, and when it wraps its two lines sit 29px apart while the buttons are 43px tall - so the
        boxes overlap by exactly 14.00px (43 - 29) and "📋 Copy moves", later in the DOM, wins the hit test.
        A TAP ON THE PAINTED PILL OF "Analyze" FIRES "Copy moves" (#428: the chip, not the letters - the letters are ~1px clear). B confirmed it with a real click at (209.9,
        370.0) raising the "Copied!" toast, against a control click at the button's centre that correctly
        leaves the lesson - two distinguishable actions, and the wrong one fires.

        RE-MEASURED HERE RATHER THAN TAKEN ON TRUST, on the same bundle, and it reproduces:
          column    board    wraps   overlap   rows of Analyze's own box that hit Copy   rows of its INK that do
          375x568   270.88    no       -         0 of 42                                  0
          390x568   270.88    no       -         0 of 42                                  0
          375x520   192.00    yes     14.00     14 of 43                                  4
          320x520   192.00    yes     14.00     14 of 43                                  4
          320x540   212.39    yes     14.00     14 of 42                                  4
        and in PRACTICE it wraps at 320x568 and 375x568 too (board 230.9), which are columns this gate already
        drives - so this is not confined to the short corner.

        AND B'S PROPOSED REMEDY IS CORRECTED HERE, per CLAUDE.md's rule that a flag's fix is a hypothesis and
        not a prescription. B suggested asserting the row's `scrollHeight > clientHeight` (#398's "assert the
        squeeze"). MEASURED: that difference is 10px at EVERY column, wrapped or not, so it cannot tell the two
        apart and an assertion built on it would be green on the broken case and red on the healthy one alike.
        What discriminates is the HIT TEST - 0 rows lost when the row does not wrap, 4 rows of painted ink lost
        when it does - so that is what is asserted.

        THIS IS PRE-EXISTING AND NOT THIS BUILD'S DOING: no application code changed at #427, so it is #426's
        state too. It is PINNED at its measured value rather than asserted to zero, for the same reason the Flip
        residual above is: a pin reports the number every run and goes red in EITHER direction, where an
        assert-zero would put the suite red and block work that is unrelated to it. It is NOT excused - the log
        carries "a tap on the ink fires the wrong button" every run - and it is filed as its own P0 with these
        numbers, jobs/lesson-action-row-wraps-and-analyze-taps-fire-copy-moves-2026-09-28, named as the next
        run's first item. Same family as #395's container-is-not-its-contents pointed a third way: the container
        is fine (43px tall, on screen, nothing clipped, ink unellipsised) and what is silently lost is the HIT
        AREA. */
     if(_fst==='endgame-demo-end'){
       const _ar=await actionRowHit(b);
       say(_ar.found===true,
         geo+': the lesson\'s secondary action row is there with both 🔍 Analyze and 📋 Copy moves, so the hit assertions below are not vacuous',
         {found:_ar.found,analyze:_ar.hasAnalyze,copy:_ar.hasCopy,wrapped:_ar.wrapped,board:_fm.board&&_fm.board.w});
       /* #430 RESTRUCTURED THIS BRANCH, AND THE REASON IS THE SAME ONE AMENDMENT B GAVE FOR GATE 53's W1.
          The block below was split on _wrapPin - three columns where the row WRAPPED got the hit assertions, and
          the rest got a "does not wrap" assertion. #430 stops the row wrapping at ALL of them, so (a) the fixture
          assertion "the action row WRAPS at board N" goes RED ON A CORRECT FIX at three of five columns, which is
          precisely the failure the comment below congratulates itself on avoiding, and (b) the two assertions
          that actually matter - zero lost ink, no flip boundary inside Analyze's own box - would have run at NO
          column at all, because their branch's premise had disappeared. That is the vacuity-plus-false-red pair
          amendment B measured on gate 53 and fixed there; the same fix is owed here and is applied now.
          SO: the hit assertions run at EVERY column, the wrap state is PRINTED rather than asserted, and the
          overlap stays a diagnostic. Nothing is weakened - inkLost===0 and flipY===null are the target-state
          assertions and both can still fail (they redden on the pre-#430 bundle and on the -8px control). */
       L.note(geo+': (fixture) the action row wrapped='+_ar.wrapped+' at board '+(_fm.board&&_fm.board.w)+
         ' - PRINTED, not asserted, since #430: before it the row wrapped at 375x520, 320x520 and 320x540 and the '+
         'hit assertions were confined to those three columns; now it wraps nowhere and they run everywhere.');
       {
         /* #428 AMENDED, AND THE AMENDMENT ITSELF IS AMENDED because the fix landed in the SAME build.
            docs/patch-lesson-action-row-hit-area-2026-09-28 wrote these two edits for a world where the
            amendment landed BEFORE the fix, so they re-pin the defect at its measured value. #428 fixes the
            row (chess.jsx:6602, rowGap:22), so a pin at 14.00px overlap and 4 lost ink rows would be a gate
            asserting the bug is still there - red on a healthy build. The SUBSTANCE of both amendments is
            adopted and only the direction changes:
              (1) antagonist A - the 14.00px overlap is a SYMPTOM and is DEMOTED to a printed diagnostic. A
                  -8px margin moves it to 10.00 with the defect standing (NC2, md5 8ec730fd8697).
              (2) antagonist B - the ink count travels WITH its interval convention, and the flip boundary is
                  asserted SEPARATELY, because a lost-ink count alone goes green on that same -8px bundle
                  while 10 of 43 box rows still fire the wrong button.
            AND THE PATCH'S OWN ABSOLUTE PIN IS NOT USED. It asked for Math.abs(flipY-367.125)<=0.4, and its
            closing note says that number is a 320x520/375x520 number: at 320x540 the same boundary measures
            387.500. This branch runs at all three columns, so that assertion would have been RED at 320x540
            on any bundle. The patch names the better form itself - assert the relation, not the absolute -
            and the fixed state's relation is simply that there is no flip inside the box at all. [R18] */
         L.note(geo+': DIAGNOSTIC overlap='+_ar.overlap+'px (was PINNED at 14px through #427; DEMOTED at #428 - it is a SYMPTOM, and -8px margins take it to 10.00 with the defect still live)  lineAdvance='+_ar.lineAdvance+'  boxes '+_ar.anH+'px  whole-box rows lost '+_ar.hitC+' of '+_ar.total);
         say(_ar.found&&_ar.inkLost===0,
           geo+': FIXED AT #428 - '+_ar.inkLost+' of '+_ar.inkRows+' pixel rows of the PAINTED PILL of "Analyze" (the chip; #428 measured the letters at 354..367 against Copy at 368, so they are ~1px clear and it is the chip\'s bottom band that was lost) hit another control (TARGET 0, reached; it was 4 through #427). Sampled at integer y over the half-open interval [ceil(inkTop), floor(inkBot)) down the button\'s own centre line - an integer scan and a half-pixel-centre scan disagree by one row at this boundary, which is why #427 published 4 and antagonist B published 5, and why the convention travels with the number',
           {inkLost:_ar.inkLost,inkRows:_ar.inkRows,target:0,interval:'[ceil(inkTop), floor(inkBot))',hitC:_ar.hitC,total:_ar.total});
         say(_ar.found&&_ar.flipY===null,
           geo+': and there is NO y inside "Analyze"\'s own box at which it stops answering for itself (stepped at 0.125px from its top; flipY='+_ar.flipY+', target null, box '+_ar.anTop+'..'+_ar.anBot+', Copy\'s top '+_ar.cpTop+'). THIS IS THE ASSERTION THAT CATCHES A PARTIAL FIX: at -8px margins the ink count above reaches 0 and this one stays red, because 10 of 43 box rows still fire the wrong button (NC2, md5 8ec730fd8697) - and at rowGap:20, which clears the ink, it stayed red too because the hit rect snaps 0.875px above the touching edge. That measurement is why the shipped gap is 22 and not 20',
           {flipY:_ar.flipY,target:null,anTop:_ar.anTop,anBot:_ar.anBot,cpTop:_ar.cpTop,step:0.125});
       }
       {
         say(_ar.found&&_ar.inkLost===0,
           geo+': the action row does NOT wrap at board '+(_fm.board&&_fm.board.w)+', so every pixel row of "Analyze" hits Analyze ('+_ar.hitA+' of '+_ar.total+') and none of its ink is lost. This is the healthy side of the boundary, and it is asserted so the pinned columns above are a contrast and not a lone number',
           {wrapped:_ar.wrapped,inkLost:_ar.inkLost,hitA:_ar.hitA,total:_ar.total});
       }
     }
   }
   await b.shot('lesson-flip-branch-'+geo);
   await D.states['practice-m0'](b);
   const r0=await row(b), ri=await rowInk(b), m=await b.metrics();
   say(r0.length===4,geo+': the practice row is there at all (four controls)',r0.map(x=>x.a).join(','));
   say(!!m.board&&m.board.w<340,geo+': and the board really is under 340 wide here ('+(m.board&&m.board.w)+') while the viewport is '+vw+' - which is why a viewport threshold cannot decide this row',{board:m.board&&m.board.w,vw});
   const budget=r0.length===4?Math.round((r0[3].right-r0[0].x-(3*46)-(3*6))*100)/100:null;
   /* #415 RE-KEYS THIS TO THE RULE THE APP NOW IMPLEMENTS, WHICH IS THREE-WAY RATHER THAN TWO-WAY, and the
      expectation is computed from the same arithmetic the app uses rather than from this geometry list -
      #410's rule, an expectation keyed to the fixture agrees with itself at every fixture in its own list.
      The app chooses on boardPx: < 229 the bare glyph, < 340 the short label, otherwise the long one. The row
      hands the flexible button boardPx - 3*46 - 3*6, so boardPx < 229 is budget < 73 and boardPx < 340 is
      budget < 184. The INK widths are what those thresholds are there to clear: 63.78px for "↻ Again" and
      92.52px for "↻ Try again". */
   /* #547 item (187): the WORDS now follow the budget directly - long at a budget of 96px or more - so the middle step is
      budget < 96, not the old board threshold's budget < 184. The glyph-only step (rowTiny, boardPx < 229 = budget < 73)
      is unchanged. */
   const wantLabel = budget===null?null : budget<73 ? '↻' : budget<96 ? '↻ Again' : '↻ Try again';
   say(budget!==null&&r0[2].t===wantLabel,geo+': the ↻ button reads "'+wantLabel+'", computed from the budget the row actually leaves it ('+budget+'px) and the rule the app implements, not from this geometry list. Under 73px there is no room for a word at all - the short label needs 63.78px of ink plus its 4px of padding each side - so it falls back to the bare glyph, which is what chess.jsx:5221 already does for this action in the demo row.',{budget,label:r0.length===4?r0[2].t:null});
   const bad=(ri.btns||[]).filter(x=>x.inkR!==null&&(x.overR>0.5||x.overL>0.5));
   say(bad.length===0,geo+': every label paints INSIDE its own button (this is the assertion the defect crossed: 8.83px past the right edge, 8.81px past the left)',bad.map(x=>x.a+' overR '+x.overR).join(' | ')||'none');
   say(!!ri.worstOverlap&&ri.worstOverlap.inkBleed!==null&&ri.worstOverlap.inkBleed<=0,geo+': and no label\'s ink reaches the next button (it bled 2.83px onto the ⋯ before the fix)',ri.worstOverlap);
   say(r0.length===4&&r0.every(x=>x.x>=-0.6&&x.right<=vw+0.6),geo+': and every box is still inside the viewport - true BEFORE the fix as well, which is why this column needed the ink assertions above rather than another containment check',r0.map(x=>x.a+':'+x.right).join(' '));
   const pl=await PAGELOCK(b);
   say(PAGELOCK_OK(pl),geo+': nothing scrolls the page here - body position '+(pl&&pl.bodyPos)+', html/body overflow-y '+(pl&&pl.htmlOvY)+'/'+(pl&&pl.bodyOvY)+', #root overflow-y '+(pl&&pl.rootOvY)+' (docScroll '+(pl&&pl.docScroll)+', printed, 0 by construction) [#549 item (7): was docScroll===0 alone, which could not fail]',pl);
   await b.shot('lesson-practice-row-'+geo);
   await b.close();
 }
 /* ══ #427, ANTAGONIST A: THE FLIP BRANCH ABOVE THE rowNarrow BOUNDARY, WHICH IS KUNAL'S OWN PHONE AND HAD NO
    ASSERTION OF ANY KIND. Everything in the block above runs inside the wide-and-short loop, so all of it
    measures boards of 192 to 270.88 - i.e. the Flip branch is pinned only where the row is narrow. A named the
    untested half and measured it: at 375x730, 375x679 and 375x761+insets the demo row's Flip branch has
    `needed` = 244.77, NOT the 226.77 the block above pins, because above rowNarrow the button's padding is
    9px/15px rather than 9px/6px (2 x 9 = 18.00 = 244.77 - 226.77). So the band formula would be wrong by 18px
    here, and the constant carries a scope it never stated.
    AND THE REASON IT WANTS A PIN RATHER THAN A FIX: at 375x730 the button's right edge is at EXACTLY 375.00 -
    flush with its row AND with the viewport, documentElement.scrollWidth 375, zero slack - in the state a
    player is in for every ply of every one of 170 lessons before a demo ends. Nothing is wrong today (the ink
    is 42.11px inside the box). One pixel there would be the unrecoverable kind, on the geometry CLAUDE.md
    calls his actual phone, and until this build nothing measured it. demo-m0 is used rather than the demo end
    because at the demo end the Italian Game shows the OTHER branch - which is the whole reason this state was
    never covered. */
 const FLIP_NEEDED_WIDE=244.77;   // the same row above rowNarrow: +18.00 of horizontal padding, measured
 SKIP=null;
 for(const geo of ['kunal730','390'])ST.play('Flip wide '+geo,async()=>{
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-flip-wide-'+geo});await b.open();
   L.note(geo+': bundle stamp in the page = '+(await b.stamp()));
   await D.states['demo-m0'](b);
   await b.settle(400);
   const _wm=await b.metrics();
   /* RE-KEYED [#554 item 116, Q28]: the demo row under the board (Now I'll try it beside Flip) is gone on an upright phone; Flip is one of the foot
      row's icons at 360 wide and up (here 375 and 390). So what is asserted at demo-m0 above rowNarrow is that Flip is in the foot row, 44 wide or
      more, inside the screen, and that no row under the board exists for the old min-content and slack pins to measure. */
   const _ff=await b.page.evaluate(()=>{const f=document.querySelector('[data-ct="lesson-icon-row"] button[aria-label="Flip board"]');const r=f&&f.getBoundingClientRect();
     return {flip:r?{l:Math.round(r.left*100)/100,r:Math.round(r.right*100)/100,w:Math.round(r.width*100)/100}:null,row:!!document.querySelector('[data-ct="lesson-demo-row"]'),vw:innerWidth,docSW:document.documentElement.scrollWidth};});
   L.say(!_ff.row&&!!_ff.flip&&_ff.flip.w>=44&&_ff.flip.l>=0&&_ff.flip.r<=_ff.vw+0.5&&_ff.docSW<=_ff.vw,
     geo+' [demo-m0]: board '+(_wm.board&&_wm.board.w)+': no row under the board, and Flip is in the foot row ('+JSON.stringify(_ff.flip)+'), at least 44 wide and inside the '+_ff.vw+' screen, nothing scrolling sideways (Q28)',_ff);
   await b.shot('lesson-flip-wide-'+geo);
   await b.close();
 }
 );
 // TC-LS-036 [#547 item (82); jobs/build-lesson-next-button]: AT Complete! THE ROW OFFERS THE NEXT LESSON. The finished lesson used
 // to leave a row byte-identical to the row at move 0. Preconditions first, each its own line: the practice line really completed
 // (the Complete! note is on screen), then the slot names a next lesson, is not cut, and the tap opens THAT lesson.
 for(const geo of ['kunal730','se'])ST.play('TC-LS-036 '+geo,async()=>{
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-next-'+geo});await b.open();
   let ok=true;try{await D.states['practice-complete'](b);await b.settle(800);}catch(e){ok=false;}
   const done=await b.page.evaluate(()=>/Complete!/.test(document.body.innerText||''));
   L.say(ok&&done,geo+': TC-LS-036 PRECONDITION the practice line was played to its end and the Complete! note is on screen',{ok,done});
   const nx=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-next"]');if(!e)return null;return {t:(e.innerText||'').trim(),a:e.getAttribute('aria-label')||'',sw:e.scrollWidth,cw:e.clientWidth};});
   L.say(!!nx&&/^Next lesson: .+/.test(nx.a)&&/^(Next: .+ ›|Next lesson ›|Next ›|›|)$/.test(nx.t) /* batch 13: icons only, so '' (the blue triangle) is the current form */,geo+': TC-LS-036 the row offers the NEXT lesson in the slot Try again held ("'+(nx&&nx.t)+'", named in its label: '+(nx&&nx.a)+')',nx);
   L.say(!!nx&&nx.sw<=nx.cw+0.5,geo+': TC-LS-036 and its label is not cut - the name is shown only where the slot measures wide enough for it',nx);
   const want=nx?nx.a.replace(/^Next lesson: /,''):null;
   // [#547 antagonist A] with Next in the slot, practising the same line again must still have a route: the lesson's ⋯ sheet
   /* #555 B2, AUD-L12 (his answer 'card'): at Complete! a finish card now covers the lower panel, the footer's ⋯ under it; its X gives the
      footer back (gate 994 asserts the card, its Practice again and its X). Closed first, so this reads the ⋯ sheet as before. */
   await b.page.locator('[data-ct="lesson-finish-close"]').first().click({timeout:3000}).catch(()=>{});await b.settle(300);
   await b.page.locator('button[aria-label="More for this lesson"]').first().click().catch(()=>{});   /* #550 FMT-A-05: one ⋯ */await b.settle(400);
   const pa=await b.rect('[data-ct="learn-practice-again"]');
   L.say(!!pa,geo+': TC-LS-036 the ⋯ sheet offers "Practise this line again", so Next taking the slot does not remove the replay',pa&&{text:pa.text});
   await b.page.mouse.click(Math.round(b.geo.w/2),20);await b.settle(400);
   if(nx){await b.tapCt('lesson-next',900);}
   // #549 item (100) [jobs/labels-truncate-in-shared-rows-2026-09-24]: on a phone the lesson name left the footer's control row for its
   // own line at the top of the moves panel ([data-ct="lesson-name"]); in landscape it stays in the footer. So the open lesson's name is
   // read from whichever of the two carries it - the assertion is still that the tap OPENED that lesson, which is what it always meant.
   const opened=await b.page.evaluate(()=>{const ln=document.querySelector('[data-ct="lesson-name"]');const c=document.querySelector('[aria-label="Close lesson"]');const row=c&&c.parentElement;
     return ((ln?(ln.innerText||'')+' | ':'')+(row?(row.innerText||''):'')).replace(/\s+/g,' ');});
   L.say(!!want&&opened.indexOf(want)>=0,geo+': TC-LS-036 the tap opens that lesson - its name is on the lesson screen (its own line on a phone, the footer in landscape) ('+want+')',{want,footer:opened.slice(0,80)});
   await b.close();
 }
 );
 // TC-LS-037 [#547 item (90); Kunal's Desk answer 'warn-first', 11 Oct]: THE LESSON LIGHTBULB STARTS OFF, A LINE BEFORE THE FIRST MOVE
 // SAYS WHAT A HINT COSTS, AND A CLEAN FIRST RUN BANKS A DAY. A fresh store (no ct_hintprefs, no ct_learnprog), so the default is
 // what is read. The hint itself is unchanged and is not re-tested here.
 for(const geo of ['kunal730','se'])ST.play('TC-LS-037 '+geo,async()=>{
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-warn-'+geo,store:{}});await b.open();
   let ok=true;try{await D.states['practice-m0'](b);await b.settle(600);}catch(e){ok=false;}
   const st=await b.page.evaluate(()=>{const h=document.querySelector('button[aria-label="Hints"]');const w=document.querySelector('[data-ct="lesson-hint-warn"]');
     let hp=null;try{hp=localStorage.getItem('ct_hintprefs');}catch(e){}
     return {hint:!!h,bg:h?getComputedStyle(h).backgroundColor:null,warn:w?(w.innerText||'').trim():null,prefs:hp};});
   L.say(ok&&st.hint,geo+': TC-LS-037 PRECONDITION practice is at move 0 and the Hints button is on screen',st);
   L.say(st.hint&&st.bg==='rgba(255, 255, 255, 0.08)',geo+': TC-LS-037 with no saved preference the lightbulb starts OFF (its inactive surface, not the lit one)',st);
   L.say(!!st.warn&&/this try does not count/.test(st.warn),geo+': TC-LS-037 before the first move one line says a hinted run will not bank a day ("'+st.warn+'")',st);
   await b.close();
 }
 );
 ST.play('TC-LS-037 the bank',async()=>
 {
   const b=await L.launch({geo:'kunal730',name:'lesson-warn-bank',store:{}});await b.open();
   let ok=true;try{await D.states['practice-complete'](b);await b.settle(800);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{let lp={};try{lp=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');}catch(e){}
     const days=Object.values(lp).reduce((n,v)=>n+((v&&Array.isArray(v.days))?v.days.length:0),0);return {done:/Complete!/.test(document.body.innerText||''),hintsOn:/hints on/i.test(document.body.innerText||''),days};});
   L.say(ok&&r.done,'kunal730: TC-LS-037 PRECONDITION the first practice run, untouched, reached Complete!',r);
   L.say(r.done&&!r.hintsOn&&r.days>=1,'kunal730: TC-LS-037 the clean first run banks a day (a day recorded in ct_learnprog, and no "hints on" in the closing note) - which a lightbulb that started ON could not',r);
   await b.close();
 }
 );
 // TC-LS-044 [#548, item (22); jobs/bench-lesson-hint-does-nothing-2026-09-28, the completion-message defect folded into its warn-first
 // build]: (a) A HINTED RUN ON A LESSON THAT ALREADY HAS A BANKED DAY SAYS WHY IT BANKED NOTHING. The first run is played clean (it banks a
 // day, its own precondition), then the same lesson is practised again with the lightbulb switched on before the first move: the closing
 // note must name the hint. On main the note was the bare 'Complete! That's the Italian Game.' - a congratulation, no day, no reason.
 // (b) SWITCHING THE HINT ON AND OFF AGAIN BEFORE THE FIRST MOVE LEAVES THE RUN CLEAN: on main the mark was a one-way latch, so the run
 // banked nothing although no move was made with the hint on.
 ST.play('TC-LS-044 and 045',async()=>
 {
   const LINE=[['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3'],['d2','d3']];
   const note=(b)=>b.page.evaluate(()=>{const n=document.querySelector('[data-ct="lesson-note"]');return n?(n.innerText||'').replace(/\s+/g,' ').trim():'';});
   const play=async(b)=>{for(const [f,t] of LINE){await b.move(f,t,1100);if(/Complete!/.test(await note(b)))break;}await b.settle(600);};
   const days=(b)=>b.page.evaluate(()=>{let lp={};try{lp=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');}catch(e){}return Object.values(lp).reduce((n,v)=>n+((v&&Array.isArray(v.days))?v.days.length:0),0);});
   const hintBtn=async(b)=>{const h=b.page.locator('button[aria-label="Hints"]').first();await h.click();await b.settle(300);};
   {const b=await L.launch({geo:'kunal730',name:'lesson-hint-reason',store:{}});await b.open();let ok=true;
    try{await D.states['practice-complete'](b);}catch(e){ok=false;}
    const d0=await days(b);
    L.say(ok&&d0>=1,'kunal730: TC-LS-044a PRECONDITION the first, clean run banked a day ('+d0+'), so the lesson has a prior day',{d0});
    let n1='';try{await D.states['practice-m0'](b);await hintBtn(b);await play(b);n1=await note(b);}catch(e){n1='THREW '+e.message;}
    const d1=await days(b);
    L.say(/Complete!/.test(n1)&&d1===d0,'kunal730: TC-LS-044a PRECONDITION the hinted second run completed and banked nothing ('+d0+' -> '+d1+' days)',{n1,d0,d1});
    L.say(/Complete!/.test(n1)&&/[Hh]int/.test(n1)&&/does not count/.test(n1),'kunal730: TC-LS-044a on a lesson WITH a banked day, the hinted run\'s closing note says the hint is why it banked nothing - it is not the bare congratulation ("'+n1+'")',{n1});
    await b.close();}
   {const b=await L.launch({geo:'kunal730',name:'lesson-hint-offon',store:{}});await b.open();let n2='';
    try{await D.states['practice-m0'](b);await hintBtn(b);await hintBtn(b);await play(b);n2=await note(b);}catch(e){n2='THREW '+e.message;}
    const d2=await days(b);
    L.say(/Complete!/.test(n2),'kunal730: TC-LS-044b PRECONDITION the run with the hint switched on and off before the first move completed',{n2});
    L.say(/Complete!/.test(n2)&&d2>=1&&!/[Hh]ints were on|hints on/.test(n2),'kunal730: TC-LS-044b a hint switched ON and OFF again before the first move leaves the run clean - it banks a day ('+d2+') and the note does not blame the hint',{n2,d2});
    // TC-LS-045 [#548, item (37)]: and the counts in that first bank's note are the counts AFTER it - one line learned and one day -
    // not one bank behind. On main the note read 'Lines learned: 0/4. 0 of 10 days toward Mastered.' after banking the first day.
    {const m=n2.match(/Lines learned: (\d+)\/(\d+)\. (\d+) of (\d+) clean runs/);
     L.say(!!m&&+m[1]===1&&+m[3]===1&&d2===1,'kunal730: TC-LS-045 the first bank\'s note counts the bank it just made: 1 line learned and day 1 ("'+(m?m[0]:n2.slice(0,90))+'")',{n2,d2});}
    await b.close();}
 }
 );
 // TC-R77 [#547 item (98); jobs/the-intro-card-cap-is-100vh-so-where-it-binds-the-card-fills-the-inset-bands-2026-10-08]: WHERE THE
 // INTRO CARD'S HEIGHT CAP BINDS, THE CARD STAYS OUT OF THE INSET BANDS. 730x375 with ct_safe 51,31 is where it binds (its content is
 // taller than the screen): the cap was 100vh, so the card ran 0..375 over the status bar and the home indicator.
 ST.play('TC-R77',async()=>
 {
   const g={w:730,h:375,safe:'51,31',label:'730x375 insets 51,31'};
   const b=await L.launch({geo:L.geoKey(g),name:'lesson-intro-cap'});await b.open();
   let ok=true;try{await D.states['intro'](b);await b.settle(700);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{const o=[...document.querySelectorAll('div')].find(d=>getComputedStyle(d).zIndex==='472');if(!o)return null;const p=o.firstElementChild;const q=p.getBoundingClientRect();return {top:q.top,bottom:q.bottom,vh:innerHeight,sh:p.scrollHeight,ch:p.clientHeight};});
   L.say(ok&&!!r&&r.sh>r.ch,'730x375 insets: TC-R77 PRECONDITION the intro card is up and its cap BINDS (content '+(r&&r.sh)+' > box '+(r&&r.ch)+'), so this is the state the job is about',r);
   L.say(!!r&&r.top>=51-0.5&&r.bottom<=r.vh-31+0.5,'730x375 insets: TC-R77 the capped card stays inside the safe area - top '+(r&&Math.round(r.top))+' >= 51, bottom '+(r&&Math.round(r.bottom))+' <= '+(r&&(r.vh-31)),r);
   await b.close();
 }
 );
 // TC-R78 [#547 item (100); jobs/lesson-demo-action-row-is-entirely-below-the-fold-at-956x440-...-2026-10-09]: IN A LANDSCAPE RAIL THAT
 // SCROLLS, THE SCREEN SAYS SO. At the demo's end the action row ('Now I'll try it', Flip, the variations, Analyze, Copy) sat below the
 // rail's fold with no sign the pane moves. Where the try-it control is below the fold: a 'More below' chip is on screen and
 // hit-tests to itself, and tapping it brings the control into view. Where it is not, the chip is not required (stated, not credited).
 // 956x440 only, the job's own geometry. 568x320 was in the first draft and is NOT RUN: the shared lesson drive cannot reach a
 // lesson there - its tap on the 'Openings' group lands on the fixed tab bar's 'Puzzles' (measured on main's #530 bundle and on
 // #547 alike: 'openRow: no lesson row 0'), the #386/#390 tap trap, so the precondition went red on the DRIVE, not the app.
 // #549 item (43): 568x320 IS RUN now - measured on the #549 trial bundle (md5 9fa003788d91) the drive reaches the demo end there
 // and the side column is railed, with the try-it control at 663..707 against 320. And TC-R78b/c widen the one-control check
 // to the job's whole prescription: every control in the action row, at the six portrait geometries and both landscape ones.
 for(const g of [{w:956,h:440,safe:'',label:'956x440'},{w:568,h:320,safe:'',label:'568x320'}])ST.play('TC-R78 '+g.label,async()=>{
   const n=g.w+'x'+g.h;const b=await L.launch({geo:L.geoKey(g),name:'lesson-railmore-'+n});await b.open();
   let ok=true;try{await D.states['demo-end'](b);await b.settle(1500);}catch(e){ok=false;}
   /* RE-KEYED [#557 LS12, batch 18 B6; jobs/sideways-lessons-take-3-...-2026-12-20]: sideways 'Now I'll try it' is the hand in the lesson foot's icon row (his
      take 3), named by its aria-label and drawn with no words, so the control is found by its words OR its name, among the buttons laid out. In the fixed
      foot it is on screen at rest, which takes the note branch below (stated, not credited). */
   const rd=()=>b.page.evaluate(()=>{const t=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>0).find(x=>/try it/i.test(x.innerText||'')||/try it/i.test(x.getAttribute('aria-label')||''));const m=document.querySelector('[data-ct="rail-more"]');const q=t&&t.getBoundingClientRect();const mq=m&&m.getBoundingClientRect();
     const h=m&&document.elementFromPoint(mq.left+mq.width/2,mq.top+mq.height/2);return {tryBot:q?q.bottom:null,vh:innerHeight,more:!!m,moreOn:!!mq&&mq.top>=0&&mq.bottom<=innerHeight,moreSelf:!!(m&&h&&(h===m||m.contains(h)))};});
   const r=await rd();
   L.say(ok&&r.tryBot!=null,n+': TC-R78 PRECONDITION the demo reached its end and the "Now I\'ll try it" control is in the DOM',r);
   if(r.tryBot!=null&&r.tryBot>r.vh+0.5){
     L.say(r.more&&r.moreOn&&r.moreSelf,n+': TC-R78 the try-it control is below the rail\'s fold ('+Math.round(r.tryBot)+' > '+r.vh+'), and a "More below" chip is on screen and hit-tests to itself',r);
     // #549 item (43): at 568x320 one tap (0.8 of the rail's 224px) is not enough - try-it sat at 707 and one tap left it at 528 -
     // so the chip is tapped until the control is on screen or the chip goes; 956x440 still needs exactly one.
     let r2=r,taps=0;while(r2.more&&r2.tryBot!=null&&r2.tryBot>r2.vh+0.5&&taps<8){await b.tapCt('rail-more',900);await b.settle(800);r2=await rd();taps++;}
     L.say(r2.tryBot!=null&&r2.tryBot<=r2.vh+0.5,n+': TC-R78 and tapping the chip brings the try-it control on screen (bottom '+(r2.tryBot&&Math.round(r2.tryBot))+', '+taps+' tap(s))',Object.assign({taps},r2));
   }else L.note(n+': TC-R78 the try-it control is on screen at rest here (bottom '+(r.tryBot&&Math.round(r.tryBot))+'), so no chip is required - not credited as a pass');
   // TC-R78b [#549 item (43)]: EVERY control in the rail that rests below its fold - not only try-it: Flip, the variation chips,
   // Analyze, Copy and the related-lesson chips - comes on screen by tapping the chip, and at EVERY step where the rail still has
   // more below, the chip is on screen and hit-tests to itself. The fold is the rail's own bottom edge (min of it and innerHeight),
   // because the rail clips above the viewport's bottom; "on screen" is inside that clip AND hit-testing to itself at its centre.
   if(r.tryBot!=null){
     await b.page.evaluate(()=>{const h=document.querySelector('.ctside');if(h)h.scrollTop=0;});await b.settle(700);
     const walk=()=>b.page.evaluate(()=>{const h=document.querySelector('.ctside');if(!h)return null;const hq=h.getBoundingClientRect();const fold=Math.min(innerHeight,hq.bottom);
       const m=document.querySelector('[data-ct="rail-more"]');const mq=m&&m.getBoundingClientRect();const mh=m&&document.elementFromPoint(mq.left+mq.width/2,mq.top+mq.height/2);
       // THE CHIP SCROLLS THE RAIL VERTICALLY, so the hit test goes at the vertical centre and at the horizontal centre of the part of
       // the button its horizontally clipping ancestors leave visible: the variation chips sit in an overflow-x row (507px of content
       // in a 320px box at 956x440), and the second chip lies wholly past that row's right edge. Such a button is credited on its
       // vertical band alone and NAMED (hclip), because whether that row says it scrolls sideways is not this case's claim.
       const bs=[...h.querySelectorAll('button')].filter(x=>x!==m).map((x,i)=>{const q=x.getBoundingClientRect();if(q.width<=2||q.height<=2)return null;
         let l=q.left,rr=q.right,a=x.parentElement;while(a&&a!==h){if(getComputedStyle(a).overflowX!=='visible'){const aq=a.getBoundingClientRect();l=Math.max(l,aq.left);rr=Math.min(rr,aq.right);}a=a.parentElement;}
         const k=i+':'+(x.innerText||x.getAttribute('aria-label')||'').trim().slice(0,30),vin=q.top>=hq.top-0.5&&q.bottom<=fold+0.5;
         if(rr-l<2)return {k,bot:q.bottom,on:vin,hclip:true};
         const e=document.elementFromPoint((l+rr)/2,q.top+q.height/2);return {k,bot:q.bottom,on:vin&&!!e&&(e===x||x.contains(e))};}).filter(Boolean);
       return {fold,left:h.scrollHeight-h.clientHeight-h.scrollTop,chipOn:!!(m&&mq.top>=0&&mq.bottom<=innerHeight&&mh&&(mh===m||m.contains(mh))),bs};});
     const w0=await walk();const below=w0?w0.bs.filter(x=>x.bot>w0.fold+0.5).map(x=>x.k):[];const seen=new Set();const silent=[];let steps=0,w=w0;
     L.say(!!w0&&below.length>0,n+': TC-R78b PRECONDITION at rest the rail holds controls below its fold ('+below.length+': '+below.join(', ')+'), so the walk has something to find',w0&&{fold:w0.fold,left:w0.left});
     while(w&&steps<12){w.bs.filter(x=>x.on).forEach(x=>seen.add(x.k));if(w.left>4&&!w.chipOn)silent.push({step:steps,left:Math.round(w.left)});if(w.left<=4||!w.chipOn)break;
       await b.tapCt('rail-more',700);await b.settle(500);w=await walk();steps++;}
     const missed=below.filter(k=>!seen.has(k));const hclip=[...new Set(((w&&w.bs)||[]).filter(x=>x.hclip).map(x=>x.k))];
     if(hclip.length)L.note(n+': TC-R78b credited on the vertical band alone, because they sit wholly outside their sideways-scrolling row: '+hclip.join(', '));
     L.say(below.length>0&&silent.length===0,n+': TC-R78b at every step where the rail still had more below, the "More below" chip was on screen and hit-testing to itself ('+steps+' taps; silent steps: '+JSON.stringify(silent)+')',{steps,silent});
     L.say(below.length>0&&missed.length===0,n+': TC-R78b every one of the '+below.length+' controls resting below the rail\'s fold came on screen and hit-tested to itself by tapping the chip (missed: '+JSON.stringify(missed)+')',{below,missed,steps});
   }
   await b.close();
 }
 );
 // TC-R78c [#549 item (43)]: ON THE SIX PORTRAIT GEOMETRIES THE ACTION ROW IS ON SCREEN AT REST. There is no rail and no chip in
 // portrait, so nothing would say a scroll was needed: each of 'Now I'll try it', the variation control ('Other lines' / Flip),
 // Analyze and Copy must lie inside the viewport and hit-test to itself at its centre (not under the bottom bar). Measured on the
 // #549 trial bundle: lowest is Copy at 566 of 679 (375x679) and 461 of 568 (320x568).
 for(const geo of ['kunal761','kunal730','kunal','se','390','430'])ST.play('TC-R78c '+geo,async()=>{
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-actrow-'+geo});await b.open();
   let ok=true;try{await D.states['demo-end'](b);await b.settle(1200);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{const RES=innerWidth>=360?[/try it/i,/^Flip board$/,/^Analyze this line$/,/^More for this lesson$/]:[/try it/i,/^Back a move$/,/^Forward a move$/,/^More for this lesson$/];   /* RE-KEYED [#554 item 116, Q28]: the action row is the foot row - Now I'll try it, Flip and Analyze (under 360 wide those two are More-sheet rows, so the transport is read there), More; Copy is a More-sheet row */   /* #550 re-keyed (formatting audit FMT-A-05, Kunal's pick 12 Nov; a42): on a short phone Now I'll try it is a bar button and Other lines is behind the bar's ⋯ */const vis=[...document.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>2&&q.height>2;});
     return {vh:innerHeight,c:RES.map(re=>{const x=vis.find(y=>re.test((y.innerText||'').trim())||re.test((y.getAttribute('aria-label')||'').trim().split(' ')[0])||re.test((y.getAttribute('aria-label')||'').trim()));   /* #550 a6: Analyze and Copy are icon-only, named by aria-label */if(!x)return {re:String(re),found:false};const q=x.getBoundingClientRect();const e=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
       return {re:String(re),found:true,top:Math.round(q.top),bot:Math.round(q.bottom),on:q.top>=-0.5&&q.bottom<=innerHeight+0.5&&!!e&&(e===x||x.contains(e))};})};});
   L.say(ok&&r.c.every(x=>x.found),geo+': TC-R78c PRECONDITION the demo reached its end and all four foot-row controls this width carries are in the DOM',r);
   L.say(r.c.length===4&&r.c.every(x=>x.found&&x.on),geo+': TC-R78c every action-row control is on screen at rest and hit-tests to itself ('+r.c.map(x=>x.re+' '+(x.found?x.top+'..'+x.bot+(x.on?'':' OFF'):'absent')).join('; ')+' of '+r.vh+')',r);
   await b.close();
 }
 );
 // TC-LS-039 (US-R83), #547 item (124): 'NOW I'LL TRY IT' MOVES NOTHING. Pre-fix the practice progress strip (4px + the column's 8px
 // gap) existed only in practice: at 375x730 the MOVES head and Analyze dropped 12px; at 320x568 the board shrank 270.9 -> 254.9.
 ST.play('TC-LS-039',async()=>{
 for(const geo of ['kunal730','se']){
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-try-still-'+geo});await b.open();
   const rd=()=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);const g=gs[0]&&gs[0].getBoundingClientRect();
     const head=document.querySelector('[data-ct="lesson-moves-line"]');const an=document.querySelector('[data-ct="lesson-note"]');   // RE-KEYED [#554 item 116, Q28]: the MOVES head and its Analyze chip left the upright lesson; what sits under the board now is the one-line moves row and the explanation, so those are what must not move
     const r=n=>n?Math.round(n.getBoundingClientRect().top*10)/10:null;return {bw:g?Math.round(g.width*10)/10:null,bt:g?Math.round(g.top*10)/10:null,bb:g?g.bottom:null,head:r(head),an:r(an)};});
   let ok=true;try{await D.states['demo-end'](b);await b.settle(900);}catch(e){ok=false;}const a0=await rd();
   try{await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);await b.settle(900);}catch(e){ok=false;}const a1=await rd();
   if(!L.say(ok&&a0.bw&&a0.head!=null&&a0.an!=null&&a1.head!=null,geo+': TC-LS-039 PRECONDITION demo end and practice move 0 were both reached, with the board, the moves line and the explanation found',{a0,a1})){await b.close();continue;}
   L.say(a1.bw===a0.bw&&a1.bt===a0.bt,geo+': TC-LS-039 the board keeps its size and place across "Now I\'ll try it" ('+a0.bw+' at '+a0.bt+' -> '+a1.bw+' at '+a1.bt+')',{a0,a1});
   L.say(a1.head===a0.head&&a1.an===a0.an,geo+': TC-LS-039 and the moves line and the explanation do not move ('+a0.head+'/'+a0.an+' -> '+a1.head+'/'+a1.an+')',{a0,a1});
   const pg=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-progress"]')||[...document.querySelectorAll('div')].find(d=>d.style.height==='4px'&&d.firstElementChild&&/width/.test(d.firstElementChild.getAttribute('style')||''));if(!e)return null;const r=e.getBoundingClientRect();return {top:r.top,h:r.height,w:r.width};});
   L.say(!!pg&&pg.h>=3&&pg.w>100&&pg.top>=a1.bb-0.5,geo+': TC-LS-039 the practice progress strip is still painted, below the board',pg);
   await b.close();
 }
 });
 // TC-LS-040 (US-R84), #547 item (125): FIRING COPY MOVES NOTHING ELSE IN THE ROW. Pre-fix the right-anchored chip became
 // '✓ Copied!', grew 28px leftwards, and slid Analyze from under the finger (375x730: Analyze 261.6..323 -> 233.6..294.9).
 ST.play('TC-LS-040',async()=>{
 for(const geo of ['kunal730','se']){
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-copy-still-'+geo});await b.open();
   /* RE-KEYED [#554 item 116, Q28]: the Copy chip left the upright lesson with the MOVES head; Copy moves is a More-sheet row. What #547's
      fix guarded still stands: firing Copy moves nothing - the sheet stays up with the acknowledgement in the row he tapped, and the foot row
      under it keeps every button's exact x-range. */
   const rd=()=>b.page.evaluate(()=>{const row=[...document.querySelectorAll('[data-ct="lesson-icon-row"] button')].map(x=>{const r=x.getBoundingClientRect();return (x.getAttribute('aria-label')||'')+':'+Math.round(r.left*10)/10+'..'+Math.round(r.right*10)/10;});
     const cp=document.querySelector('[data-ct="lesson-sheet-copy"]');return {row,cp:cp?(()=>{const r=cp.getBoundingClientRect();return [Math.round(r.top*10)/10,Math.round(r.height*10)/10];})():null,said:cp?(cp.innerText||'').replace(/\s+/g,' ').trim():null,vw:innerWidth,vh:innerHeight};});
   let ok=true;try{await D.states['demo-end'](b);await b.settle(800);await D.tapBtn(b,/^More for this lesson$/,600);}catch(e){ok=false;}
   const a0=await rd();
   if(!L.say(ok&&!!a0.cp&&a0.said==='Copy moves'&&a0.row.length>=5,geo+': TC-LS-040 PRECONDITION the More sheet is up at the demo end with its Copy moves row, the foot row under it',a0)){await b.close();continue;}
   await b.page.click('[data-ct="lesson-sheet-copy"]');await b.page.waitForTimeout(250);const a1=await rd();
   L.say(/Copied|Copy failed/.test(a1.said||''),geo+': TC-LS-040 PRECONDITION the tap fired Copy - its acknowledgement is up in the row he tapped ("'+a1.said+'")',a1);
   L.say(JSON.stringify(a1.row)===JSON.stringify(a0.row)&&!!a1.cp&&!!a0.cp&&a1.cp[1]===a0.cp[1],geo+': TC-LS-040 the foot row keeps every button\'s exact x-range and the Copy row its height while the acknowledgement shows - nothing slides under the finger (the row\'s top is not compared: the click scrolls the sheet to it)',{before:a0,after:a1});
   L.say(b.errs.length===0,geo+': TC-LS-040 no console errors',{errs:b.errs.slice(0,2)});
   await b.close();
 }
 });
 // TC-LS-041 (US-R87), #547 item (134): A WRONG MOVE THEN ↻ TRY AGAIN IS NOT A FLAWLESS RUN. Pre-fix startPractice reset the miss
 // flag, so wrong move -> Try again -> finish read 'Flawless · this line is Learned ✓' and stored a learned day in ct_learnprog.
 // The clean run still banking is TC-LS-037's half; this is the other.
 ST.play('TC-LS-041',async()=>{
 for(const geo of ['kunal730']){
   const b=await L.launch({geo:L.geoKey(geo),name:'lesson-tryagain-miss-'+geo});await b.open();
   let ok=true;try{await D.states['practice-wrong'](b);await b.settle(500);}catch(e){ok=false;}
   const w0=await D.noteText(b);
   if(!L.say(ok&&/is not the move in this lesson|Not the book move|The move here is|Try again\./ /* #550 HEX-T-12 */.test(w0||''),geo+': TC-LS-041 PRECONDITION a wrong move was played and the note says so',{note:w0})){await b.close();continue;}
   let t=true;try{await b.page.locator('button[aria-label="Try again"]').first().click();await b.settle(700);}catch(e){t=false;}
   for(const [f,tt] of [['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3'],['d2','d3']]){await b.move(f,tt,1100);if(/Complete!/.test((await D.noteText(b))||''))break;}
   await b.settle(1200);const n1=await D.noteText(b);const lp=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_learnprog')||'{}');}catch(e){return null;}});
   L.say(t&&/Complete!/.test(n1||''),geo+': TC-LS-041 PRECONDITION after ↻ Try again the line was played to Complete!',{note:n1});
   L.say(!/No mistakes/.test(n1||''),geo+': TC-LS-041 the run with a wrong move is NOT called flawless',{note:n1});
   L.say(!!lp&&!(lp['Italian Game']&&(lp['Italian Game'].learned||(lp['Italian Game'].days||[]).length)),geo+': TC-LS-041 and it banks no learned day',{learnprog:lp});
   await b.close();
 }
 });
 // TC-LS-042 (US-R91), #547 item (143): THE INTRO CARD WAITS FOR THE READER, AND SO DOES THE DEMO. Pre-fix the card closed itself at
 // ~4.2s (58 words) and the demo had already played two moves behind it. Opened with NO touch on the card - the hold is what this
 // is about, so the drive's held open is deliberately not used.
 ST.play('TC-LS-042',async()=>
 {const b=await L.launch({geo:'kunal730',name:'lesson-intro-waits'});await b.open();
  let ok=true;try{await D.group(b,'Openings');const rw=await D.rows(b);await b.page.mouse.click(Math.round(b.geo.w/2),rw[0].y+rw[0].h/2);}catch(e){ok=false;}
  const st=()=>b.page.evaluate(()=>({card:!![...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())),ply:(()=>{const ml=document.querySelector('[data-ct="lesson-moves-line"]');return ml?ml.querySelectorAll('[data-lm-state="past"],[data-lm-state="cur"]').length:(document.body.innerText.match(/\b\d+\.\s*[KQRBN]?[a-h]?x?[a-h][1-8]/g)||[]).length;})()}));   /* RE-KEYED [#554 item 116, Q28]: the moves line shows the coming moves too (greyed), so a move PLAYED is one marked past or current */
  await b.page.waitForTimeout(800);const s0=await st();
  if(L.say(ok&&s0.card,'375x730: TC-LS-042 PRECONDITION opening the first lesson raised its intro card',s0)){
    await b.page.waitForTimeout(5200);const s1=await st();
    L.say(s1.card,'375x730: TC-LS-042 six seconds later, untouched, the card is still up - it explains the lesson, so it does not time out',s1);
    L.say(s1.ply===0,'375x730: TC-LS-042 and the demo has NOT played behind it ('+s1.ply+' moves in the list)',s1);
    let t=true;try{await D.tapBtn(b,/^Watch the moves/,400);}catch(e){t=false;}await b.page.waitForTimeout(3500);const s2=await st();
    L.say(t&&!s2.card&&s2.ply>=1,'375x730: TC-LS-042 Watch the moves closes the card and the demo then starts ('+s2.ply+' moves after 3.5s)',s2);}
  await b.close();}
 );
 // TC-LS-043 (US-R92), #547 item (142): A LESSON SAYS WHERE THE LEARNER IS IN IT. Pre-fix nothing on the lesson screen gave a count,
 // a bar or a fraction. N and M are DERIVED FROM lessons.js (the learner's plies from the lesson's start, by its side), not typed.
 // [batch 18 QA50] tcLs043 is put on the stage above, after the three sizes.
 await together;await ST.all();
},'LESSON-FLOW');
// SELECTOR-OPENED: learn-practice-again reading=presence round 4: TC-LS-036 needs the row
// SELECTOR-OPENED: lesson-hint-warn reading=presence round 4: TC-LS-037 reads its words
// SELECTOR-OPENED: lesson-name reading=presence round 4: TC-LS-036 needs the opened lesson's name in it
// SELECTOR-OPENED: lesson-next reading=presence round 4: TC-LS-036 reads its label and words
// SELECTOR-OPENED: lesson-progress reading=fallback round 4: also found as the 4px strip by structure
// SELECTOR-OPENED: rail-more reading=presence round 4: TC-R78 needs the chip on screen and hit-testing to itself
// SELECTOR-OPENED: lesson-finish-close reading=nav B6 batch 17: clicked (errors swallowed) to uncover the footer's More; on absence the finish card stays over it, the More click cannot land and TC-LS-036's practise-again line reads null (red)
// SELECTOR-OPENED: lesson-icon-row reading=presence B6 batch 17: the foot-row lines need this hook's box (fr0) and Flip found inside it (_ff.flip), and TC-LS-040 needs five buttons in it
// SELECTOR-OPENED: lesson-moves-line reading=fallback B6 batch 17: TC-LS-039's precondition needs it present (a0.head); TC-LS-042's move count falls back to the page's words when it is missing
// SELECTOR-OPENED: lesson-sheet-copy reading=presence B6 batch 17: TC-LS-040's precondition compares this row's words (Copy moves) and the tap's acknowledgement
