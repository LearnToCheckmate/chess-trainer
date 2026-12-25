// regress/26-invariants.js   THE INVARIANT GATE - ALL FOUR INVARIANTS: 1 TAP TARGETS (TC-INV-01, asserted since #545), 2 ONE ICON SIZE
//   PER CONTROL ROW (TC-INV-02a..g, #423), 3 THE ICON SIZE SET (TC-INV-03, 03b, 03c, #423) AND 4 NO TEXT CUT BY ITS OWN CLIPPING ANCESTOR (4, 4b).
//   [#554, jobs/widen-the-input-space part (e): this line read 'INVARIANT 4' alone from the gate's first version, and all three visual
//   invariants have run here since #423 and #545. ITS GEOMETRIES: se, kunal730, short375 AND, SINCE #555, HIS kunal761 (ALL_GEOS below).
//   [#555 B2, the same job's part (e): kunal761 joins ALL_GEOS with invariants 1-3 pinned there from its own walk - ROW_PIN and COVERED_PIN
//   'kunal761/<screen>', SMALL_PIN.kunal761, ICON_PIN.kunal761 (the 375 set differs there: 17 in, 16 out - the measured set, not the 730
//   page's). Invariant 4's readability pins stay at READ_PIN_GEOS; at kunal761 TC-INV-04c is reported. The #554 note that adding it waited on
//   jobs/gate-26-runs-at-846-of-its-900-seconds-make-it-finish-well-inside-its-limit-2026-11-25 is answered by the timing in the CONTROL-RECORD
//   below (a kunal761 run timed alone first, then the whole sweep).]
// ── TC-INV CASE IDS ARE EMITTED BY THIS GATE, AND THIS COMMENT IS THE REASON ─────────────────────────
//   [#553, jobs/five-of-ten-423-spec-items-are-not-singular-2026-09-27: four claims that shared an id now carry their own -
//   TC-R406 (02d's exclusions), TC-R407 (02d's pinned coverage), TC-R408 (02b's pinned locations coverage), TC-R409 (03's pinned coverage),
//   TC-R410 (02d's control floor; 02d keeps the row floor)]
//   TC-INV-01, TC-INV-02a, TC-INV-02b, TC-INV-02c, TC-INV-02d and TC-INV-03 of
//   claude/stories/TEST-CASES.md are executed here, and until 2026-10-08 this file named NONE of them.
//   claude/stories/TEST-CASES.md states the consequence at its own TC-INV note and MEASURED it:
//   `grep -oE 'TC-INV-[0-9a-z]+' claude/agents/gatelogs/423-all.log | sort -u` returned NOTHING, so the
//   six `PASS #423` cells on those rows cannot have been copied from the cited log by id - they were
//   transcribed from this gate's narrative output, which the register's own header forbids.
//   THE CORRELATION THE FIX RESTS ON, from that same note: of 47 case rows publishing a result, the 18
//   traceable ones are almost exactly the families whose gate carries the id in the assertion text -
//   gates/regress/20-review.js carries TC-R01..TC-R14 as literal prefixes in 70 places, which is why
//   gates/verify-log.sh --citations arm (2) can support those rows and could not support these.
//   THE CONVENTION IS 20-review.js's AND NOT A NEW ONE [R45]: the id sits immediately after the
//   geometry/state prefix, `g+' '+name+': TC-INV-02a <text>'`, so one grep over an -all.log resolves it.
//   WHAT THIS DOES NOT DO, said here so no reader over-reads a green: it CANNOT make those six rows
//   supported against claude/agents/gatelogs/423-all.log, which is committed and will never contain
//   these strings. It makes every FUTURE -all.log greppable by id, which is the mechanism the register
//   says is missing; the cells must then be RE-MEASURED against a new build's log, never re-typed.
//   NO ASSERTION WAS ADDED, REMOVED OR REWORDED IN SUBSTANCE: ten message strings gained an id prefix
//   and the L.say count, the pass count and every pin are unchanged, which is checkable by diffstat.
//   jobs/tc-inv-case-rows-cite-a-result-that-is-not-in-the-log-2026-09-27, part (a).
//
// Kunal commissioned the invariant gate on 2026-09-15 (~03:20 UTC), decision `invariant-gate`, choice
// "Yes - all four invariants", after asking a question worth repeating: when a session reported that Review's
// icon sizes are inconsistent he asked whether a test had found it. None had, and none could. Flag
// `build-the-invariant-gate`: the suite pins a VALUE on ONE element 1369 times and compares two elements to
// each other zero times, so a PROPERTY that ought to hold everywhere has no home in it.
//
// THIS FILE IS THE HOME FOR ALL FOUR AND TODAY IT IMPLEMENTS ONE. Stated plainly so nobody reads the filename
// as coverage it does not have:
//   1. TAP TARGETS (every visible interactive element >= 44x44 at every width)     REPORTED, NOT ASSERTED
//      (#423 MEASURES, per geometry and printed in this log: 70 at 320x568, 66 at 375x730, 72 at 375x568,
//       against the SIX the commission named by hand. An earlier draft of this header said "90", which is a
//       union across three geometries under a different dedupe key and is a number this gate never emits -
//       #411/#412's "a count with no scope cannot be checked", committed inside the file that was fixing it.
//       A meaningful part of the gap is population rather than defect; see the invariant 1 note at the foot of
//       the geometry loop. jobs/invariant-1-tap-targets owns settling the population and pinning the list.)
//       ASSERTED SINCE #545 (item (41)): the population is settled and population (a) is pinned as TC-INV-01b, at
//       se, kunal730 and short375 - see SMALL_PIN for what is excluded and why. The list is still printed.
//   2. ONE ICON SIZE PER ROW (glyph heights equal within 1px in a control row)     THIS FILE, #423
//   3. A SHORT LIST OF ICON SIZES (report today's count first, then assert it)     THIS FILE, #423 (set pinned)
//   4a. INK INSIDE ITS OWN CLIPPING BOX (text cut by the box that clips it)        THIS FILE, BELOW
//   4b. INK INSIDE ITS OWN BOX (text painted outside itself, onto a sibling)       THIS FILE, #413
// 2 and 3 landed at #423 with their known failures pinned, which is how 4 landed; 1 is reported and not asserted
// for the reason given above. 4 went first because its class was LIVE - filed three times by three sessions
// while the other three were not.
//
// NUMBERED 26 AND NOT 47. Flag `class-ink-clipped-by-own-ancestor-2026-09-15` and `build-the-invariant-gate`
// both name `gates/regress/47-invariants.js`; both were written on 2026-09-15 and 47 was taken by `47-menu.js`
// at #399 the following night (claude/stories/README.md records the three-way 47 collision and its resolution).
// 26 is free, and 10-29 is the BUILD LANE range the register reserves - which is where an invariant gate the
// build session owns belongs anyway.
//
// ── WHY THIS ASSERTION EXISTS, AND WHY 1369 ASSERTIONS CANNOT SEE WHAT IT SEES ────────────────────────────────
// THE CLASS: text clipped by its own container, well inside the viewport, with no ellipsis and no clamp - so
// the screen shows a decapitated word or a sliced number and says nothing about it. It has been closed FOUR
// times, each time by pinning the INSTANCE:
//     #382 ac3084e  uat378-puzzle-header-clipped-320
//     #387 6e19f7e  uat385-coach-say-truncated-320
//     #395 e48d2a8  uat395-lesson-name-eaten-320
//     #397 0f4b728  uat394-rev-why-clips-fourth-line-320
// and it was live again this morning in two more places, 26 hours and five builds after being filed.
//
// EVERY CONTAINMENT GATE IN THIS SUITE MEASURES AGAINST THE VIEWPORT. `35-width-containment.js` walks the very
// same Review screen at 320x568 and is GREEN with both live instances on it, and it is RIGHT to be: its own
// header defines off-the-edge as "its right edge exceeds the viewport AND nothing between it and the root can
// scroll horizontally to reach it". Both of these boxes are clipped by their own PARENT hundreds of pixels
// inside the viewport. The assertion pins the wrong frame - the same shape as the gallery card that stayed
// green while a button hung 38.9px off a 320 screen, because it asserted a POSITION rather than a WIDTH.
//
// ── THE FOUR TRAPS THIS FILE IS BUILT AROUND, EVERY ONE OF WHICH HAS ALREADY COST A BUILD HERE ────────────────
//
// (a) GEOMETRY IS NOT PAINT. #398's own close-out: "THE ENGINE LINE WAS CLIPPED AS GEOMETRY AND NEVER AS PAINT".
//     `rev-engline` ran to 634 inside a parent ending at 632 at every ply and removed NO painted pixel: the row
//     is alignItems:'baseline', the line box sits at the cross-start, and the clipped band was empty in every
//     state. A rect-overflow assertion would have filed that as a defect for three builds - which is exactly
//     what happened. SO THIS GATE MEASURES INK: Range.selectNodeContents(textNode).getClientRects(), the method
//     `gates/regress/11-lesson.js` already uses, so every number here is comparable with the ones already in
//     the flags. A box that overflows its parent while painting nothing into the cut band is NOT a finding here.
//
// (b) A TRANSFORM IS PAINT, NOT LAYOUT, AND getBoundingClientRect INCLUDES IT. Every piece on the board is drawn
//     inside transform:scale(1.06); 46.875 x 1.06 = 49.6875, and that box was filed as a real defect
//     (`puzzle-board-square-1px-375`) before anyone read the source. Range rects include transforms too, so ink
//     and box are in the SAME space and a shared transform cancels - but the clipping ancestor's own content box
//     must not be built from unscaled layout numbers. `clientLeft`/`clientWidth` are LAYOUT px while its rect is
//     PAINT px, so they are scaled by rect.width/offsetWidth before use. A non-axis-aligned matrix (rotation or
//     skew) makes that arithmetic wrong rather than approximate, so such an ancestor is SKIPPED AND COUNTED, and
//     the count is asserted to be zero so a future rotation cannot silently shrink this gate's reach.
//
// (c) "BELOW THE FOLD" IS NOT "UNREACHABLE", AND THE SAME IS TRUE SIDEWAYS. An ancestor with overflow auto or
//     scroll can be scrolled by a finger, so its content is reachable and is NOT cut - `[data-ct="strip-row"]`'s
//     off-screen move tokens are correct behaviour, and this gate excuses them BY MECHANISM rather than by name:
//     the walk stops at the first ancestor that clips OR scrolls on that axis, and only `hidden`/`clip` counts.
//     Pinning it to the mechanism is deliberate: a selector-named exclusion excuses whatever later moves inside
//     it, which is how "the covering element is big" hid the defect it was written for at #393.
//
// (d) IS THE THING I AM TRYING TO DETECT ABSORBED BY THE MECHANISM I AM ASSERTING OVER? (#398's fourth costume.)
//     Here: no. The assertion is per TEXT NODE against the box that clips THAT node, so a sibling absorbing the
//     squeeze cannot excuse it - a squeezed sibling simply cuts its own ink and is reported on its own row. The
//     failure count is over text nodes, not over containers, which is why the control below reads 2 and not 1.
//
// ── NEGATIVE CONTROL. Recorded here, beside the assertions it proves, per #401's rule. ────────────────────────
// See the CONTROL block at the foot of this header - it is filled in from the run, not from an estimate.
//
// WHAT THIS GATE DOES NOT COVER, said out loud because absence is the hardest thing to measure: it sweeps the
// states listed in SCREENS below at THREE geometries (320x568, 375x730 and, since #413, 375x568). Landscape
// is not swept (`uat397-rev-why-clips-landscape` is a separate open flag). 375x679, 375x761, 390x844 and
// 430x932 are not swept by this gate - 35-width-containment carries the width matrix. Text inside <canvas> or an <img> alt is
// not text to a Range and is invisible here. A box that clips an IMAGE rather than text is not covered.
//
// ── NEGATIVE CONTROLS, both run at #404. A green that has never been disproved is worth nothing. ─────────────
//
//   NC-A  THE SHIPPED RELEASE ITSELF, which is the strongest form of control available here and needs no trial
//         bundle at all: `git cat-file -p 3b7a4c2:app.js`, md5 4e59a9f4a4ed, stamp '#400 - 2026-09-15 16:56 ET'.
//         -> RE-RUN AGAINST THE FINAL GATE (the numbers below are the final ones; the pre-veto gate scored
//            61/3 and that figure is superseded - a control number that does not match the gate it is printed
//            beside is the frozen denominator again): 63 pass, 4 FAIL, all at 320x568, to the hundredth:
//              se lesson-demo      "♟ Other lines (" 6.17px, "3" 16.22px, ")" 22.92px  (clipper: the 320-wide
//                                  root box, client 320 scroll 359)
//              se rev-last-engine  "10" 15px in [pbar-taken-b], client 116 scroll 131, ink 248.91..267 vs box
//                                  136..252 - the same number standing checks B and the recurrence job each
//                                  measured independently, 26 hours apart
//              se rev-why-open     "why" 8.37px in [rev-playout], client 47 scroll 66
//              se rev-best-ply30   THE PINNED RESIDUAL ASSERTION GOES RED, and it is supposed to: #400 cuts
//                                  THREE text nodes there ("best" 1.95px, "Qxd7" 44.74px, "›" 55.1px, client 35
//                                  scroll 100) where #404 cuts two. So the pin is not a blanket exclusion - it
//                                  detects the residual MOVING in either direction, which is the whole reason
//                                  35-width-containment pinned its own 38.9px the same way. It also puts a
//                                  number on the improvement: "Qxd7" 44.74 -> 27.74 is 17.00px exactly.
//         -> AND WHAT STAYED GREEN IS THE HALF THAT MATTERS: home, play-captures, play-gameover, puzzles,
//            rev-summary, rev-ply31 and rev-more-sheet at 320, and ALL ELEVEN SCREENS at 375x730, plus all
//            nine fixture cases at both geometries - the fixture is bundle-independent by construction and
//            proving that it does not move with the bundle is part of trusting it.
//            So the gate fires on the states that contain the defects and on no others; it is not simply red
//            everywhere at 320.
//         The same run on the #404 bundle: 67 pass, 0 fail.
//
//   NC-B  chess.jsx:6191, the player-bar name span: textOverflow:'ellipsis' REMOVED, nothing else changed.
//         Trial bundle md5 ecefca169ff0 built with CT_OUT; chess.jsx restored and md5-verified afterwards.
//         WHY THIS ONE AND NOT A SECOND 320 BREAK: every NC-A failure is at 320, so the 375x730 half of this
//         gate was GREEN AND UNDISPROVED - silence, not evidence. This break makes a real cut appear at
//         375x730, and it breaks precisely the mechanism the E1 excuse rests on: 'DukeKarlCountIsouard99'
//         overflows its own span by 30.2px at 375 and 115.23px at 320, and with the ellipsis gone that stops
//         being a SIGNALLED row and becomes a plain CUT.
//         -> 56 pass, 8 FAIL: 4 red at 320x568 ('DukeKarlCountIsouard99' cut 115.23px, client 82 scroll 198)
//            AND 4 RED AT 375x730 (cut 30.2px, ink 120.98..318.52 vs box 120.98..288.31, client 167 scroll 198),
//            on exactly the four screens that show a long imported player name: rev-summary is not among them
//            because its header row is a different element. THE 375 HALF OF THIS GATE IS THEREFORE EVIDENCE AND
//            NOT SILENCE, which is what NC-A on its own could not establish.
//         -> and the excuse assertions stayed green throughout: with the ellipsis gone the row is correctly
//            reclassified from SIGNALLED to CUT rather than being excused on the strength of the inner span.
//
// ── 4b's OWN CONTROLS, all three run at #413. Every number below is from a run, not an estimate. ────────────
//
//   NC-E  THE SHIPPED #407 RELEASE, and it needs no trial bundle: `git cat-file -p 5332a8d:app.js`, md5
//         e719c5842b43, stamp '#407 - 2026-09-17 00:53 ET'. This is 4b's headline control because the defect
//         it was written for is IN that bundle and was fixed at #409 by re-keying the label to the row
//         (`amber-409-try-again-keyed-to-the-row`), so the same gate reads red on one and green on the other.
//         -> 199 pass, 1 FAIL. The one red is 4b at 375x568 on lesson-practice: "↻ Try again" painted
//            167.25..259.77 against its own padding box of 176.06..250.94 - 8.83px past its right edge -
//            and 2.81 x 16px of that landed on the ⋯ button beside it, with the row measured 230.88 =
//            [46, 46, 74.88, 46]. THE SAME 8.83px THE EXTERNAL SUPERVISOR MEASURED BY HAND on that bundle
//            (`class-spilled-ink-and-viewport-keyed-board-rows-2026-09-17`), to the hundredth, from a
//            different instrument - which is the cross-check that makes this control worth more than a
//            number this gate produced and then agreed with.
//         -> Head (#412, md5 b5d8188374fb) on the same gate: 200 pass, 0 fail.
//         -> AND NOTHING ELSE MOVED: 4a stayed exactly as it is at head on that bundle, both pinned rows
//            included, so the gate fires on the one state that holds the defect and on no other.
//
//   NC-F  THE PLAYER-BAR NAME SPAN, `overflow:'hidden'` -> `'visible'` (chess.jsx, the span carrying {name}
//         in the pbar row). Trial bundle md5 75d2c18501ec; chess.jsx restored and md5-verified afterwards.
//         INTENDED to make a 198px name paint across the rating in an 82px box at every geometry, so that
//         4b's 375x730 half stopped being silence. IT DID NOT, AND THE REASON IS THE CONTROL'S WHOLE VALUE:
//         -> 190 pass, 10 FAIL - and all ten are 4a `cut` rows, with ZERO 4b rows. TWO elements, not one:
//            [pbar-rating-b] (the rating: 47.23px at 320x568, 19.73px at 375x568, none at 375x730) and the
//            name div itself (13.53px), which the first write-up of this control did not name. `overflow:hidden` is what lets a flex
//            item shrink below its min-content width: the automatic minimum size of a flex item is zero only
//            when its overflow is NOT visible. So flipping that one word does not make the span spill - it
//            makes the span REFUSE TO SHRINK, grow to its full 198px, and push the rating out of the row,
//            where 4a catches the rating being cut. The break moved to a different element and a different
//            invariant. A control that changes the very mechanism it was meant to stress is not a failed
//            control, it is a measurement of the CSS - but it proves nothing about 4b, so NC-G was built.
//
//   NC-G  THE PRACTICE ROW'S TRAILING ⋯ BUTTON, `width:46,minWidth:46` -> `190,190` (chess.jsx, the button
//         with aria-label "More actions"). Trial bundle md5 0540434ab567; chess.jsx restored and verified.
//         This starves the one flexible child of the row at EVERY geometry instead of only in the
//         wide-and-short corner, which is what the 375x730 half needed.
//         -> 197 pass, 3 FAIL, one per geometry, all of them 4b on lesson-practice:
//              kunal730   "↻ Try again"  8.77px right, onto the ⋯ button by 2.75 x 16, row 375 = [46,46,75,190]
//              se         "↻ Again"     27.89px left,  onto the 💡 button by 21.89 x 16, row 230.88 = [46,46,8,190]
//              short375   "↻ Again"     27.89px left,  onto the 💡 button by 21.89 x 16, row 230.88 = [46,46,8,190]
//         -> SO 4b's GREEN AT 375x730 IS EVIDENCE AND NOT SILENCE, which is the same thing NC-B does for 4a
//            and the reason both are here. Note also that the spill goes LEFT when the box is starved to 8px:
//            the label is centred, so the side it escapes on is an artefact of the budget, and an assertion
//            that only looked right would have missed two of these three.
'use strict';
// CONTROL-RECORD: a407920a 2026-12-22 total=193 red=2 scope=env:CT_INV_GEOS=se,trial:3cc011b0e900 how=batch 18 B2 PZ9's 320 count-row re-pin, THE TREE BEFORE (7377b251's chess.jsx, the bare arrows the 19 box): TC-INV-02b red on se puzzles and pz-solved ([19,19,29.9] against the pinned [26.6,26.6,29.9]); the re-pinned tree (trial 0fd8d4b39e09) 193/0 at se
// CONTROL-RECORD: f9f5b21e 2026-12-22 total=380 red=10 scope=env:CT_INV_GEOS=se,short375,trial:99171a7042f0 how=batch 18 B2 LY24's short-phone re-pin, THE TREE BEFORE (the run head ce2daa92's chess.jsx, the count in the short phone's top row): the four ROW_PIN counts (3 rows, read 2) and TC-INV-02a on se and short375 puzzles and pz-solved red, TC-INV-02c red at both (the retired top-row pin's row present, the count-row pin's short states missing); the re-pinned tree (trial 3cc011b0e900) 380/0 at se,short375 and the whole default sweep 731/8 before the re-pin (the 8 the same lines)
// CONTROL-RECORD: 744e8b1d 2026-12-23 total=191 red=3 scope=env:CT_INV_GEOS=short375,trial:38a29408280e how=batch 18 B2 LY24/PZ9's short375 re-pin (375x568: the row goes into the top row, the count-row pin's 375 states vh:'tall' again), THE TREE BEFORE (the run head 5a9859a1's bundle: the count row under the buttons at 375x568): the ROW_PIN count red on short375 puzzles and pz-solved (3 rows, pinned 2) and TC-INV-02c red (the restored top-row pin missing in both states, the count-row pin appearing at short375 in both), 188/3; the whole default sweep on the merged trial 9c33d2944678 read 737/1 before the pin was split (TC-INV-02c short375, the count-row pin wanted there)
// CONTROL-RECORD: 7afd9e85 2026-12-10 total=159 red=5 scope=env:CT_INV_GEOS=kunal761,trial:b2a84c1bb728 how=#555 B2 job 53 part (e), kunal761 pinned: a tree whose Flip icon box is 25.9 not 23.5 (job 78's first draw, ROW_ICON_K flip 1.08) - TC-INV-02b red on play-captures, lesson-demo, lesson-practice and lesson-complete at his phone and TC-INV-03 (ICON_PIN.kunal761: 23.5 gone, 25.9 doubled) red; the pinned tree 159/0 at kunal761 alone in 156 s, and the whole sweep (w320h540, se, kunal730, short375, kunal761) 681/0 in 605 s alone (trial f27de6be0c4b). Invariant 1's kunal761 pin (SMALL_PIN.kunal761) is NOT shown red by this control
// CONTROL-RECORD: 01af83c7 2026-12-01 total=521 red=33 scope=trial:fcb228ea9ec7 how=#554 item 116 (Q28), THE TREE BEFORE THE CHANGE (aec6e635's chess.jsx, src cd337accb349): TC-INV-12 and TC-INV-12b red (no one-line moves row), the lesson ROW_PIN, TC-INV-02a and TC-INV-02c lines red at se, kunal730 and short375 (the old footer, demo row and MOVES chips), TC-INV-03 red at all three (16 and 23.3 back) and the 4b screen set red at all three; the fix 521/0 (trial 2194791d974f)
// CONTROL-RECORD: 01af83c7 2026-12-01 total=2 red=2 scope=trial:58e37a92671b how=#554 item 116 and n40's gate 26 half, CT_INV_ONLY_12B=1: the moves line allowed to wrap (pairs break 554-q116-moves-line-wraps) - both TC-INV-12b lines red at 320x540 (46px, two rows, as wide as its box); the fix 2/0 (trial 06fd655bfce3)
// CONTROL-RECORD: 5f06797 2026-11-11 total=121 red=3 scope=trial:4b875403fa5a how=#550 antagonist A round 2 P1 (e856800), CT_INV_GEOS=kunal761: the tree before the stroke-aware equalisation (Learn and Review scaled by their stroke-less outline) read through the STROKE-AWARE instrument - TC-INV-02e red on puzzles, pz-solved and pz-rankup, ink Discover 18.15 and Review 18.67 against 16.5; on t52 (28378590a526) all green
// CONTROL-RECORD: 5f06797 2026-11-11 total=171 red=6 scope=trial:455ff0ea4f3f how=#550 AUD-H01 (df7946d), CT_INV_GEOS=kunal730: the tree before the compact Home and before both icon fixes - the re-pinned home row count (1, not 3), TC-INV-03's set (no 16), TC-INV-01b's set (home-look 199.9x30 present) and TC-INV-02e on the three puzzle screens red; on t52 514 of 514 green over the default sweep
// CONTROL-RECORD: 107530f 2026-11-11 total=121 red=3 scope=trial:1aaa8b5f2858 how=#550 answer a5, CT_INV_GEOS=kunal761: the tree before the equalised tab icons (ink 13.93..18.15) - the promoted TC-INV-02e tab-bar line red on the three screens of that geometry the walk reads it on, everything else green; the full gate on the a5 trial b19697cd53cb reads 514 pass, 0 fail
// CONTROL-RECORD: 9a293efc 2026-12-23 total=172 red=1 scope=env:CT_INV_GEOS=kunal761,trial:e5a69f41f769 how=batch 18 B8 LY21's audit gap, the lesson count row's pin (19, 19, 32): the run head with the count box a plain box again (gates/pairs/breaks/557-430-lesson-count-a-plain-box-again.diff) - TC-INV-02c red, the pinned row missing in lesson-demo, lesson-practice and lesson-complete, every other line green; the real tree (trial 66c5a5c67ca8) 738/0 at all four sizes
const L=require('../lib');
// ── TWO SIZES AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 611 s: four sizes walked one
// after another through the same screens, about 150 s each, most of it the app's own holds. Each size goes on gates/drive/stage.js now, two wide, in its own browser, in the
// order they always ran in. The Black player's name the reference game is pasted under at two of the sizes is set on that size's browser (b._ctOperaBlack), not on the process.
// Every review here is still analysed from nothing. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 walks one size at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
const R=require('../drive/review');
const P=require('../drive/play');
const LS=require('../drive/lesson');
const PZ=require('../drive/puzzles');

// ── INVARIANT 2 AND 3's SCANNER: CONTROLS, THE ROWS THEY SIT IN, AND THEIR GLYPH HEIGHTS ──────────────────────
// Invariant 2: "in any container whose direct children include two or more interactive controls laid out as a
// row, every glyph box has the same height within 1px". Invariant 3: "across the whole app there are at most
// N distinct glyph heights" - where the commission is explicit that the N it names (four) is a PLACEHOLDER and
// the first job is to REPORT today's count.
//
// THE GLYPH IS MEASURED THE WAY 11-lesson.js ALREADY MEASURES IT - the SVG box where there is an SVG, else
// Range.selectNodeContents(el).getBoundingClientRect(). The commission says so in terms, and for a reason: the
// numbers already in the flags (a 9.2pt close x, 13.8x18.3 chevrons, pbar-top 28 against 21) come from that
// method, and a second method would make this whole exercise incomparable with the record it is meant to close.
//
// ── WHAT THE CONTROL POPULATION IS, AND THE TWO EXCLUSIONS IT COST ME A PROBE TO FIND ─────────────────────────
// A control is: button, input, select, textarea, [role=button], a[href], [onclick], or an element whose computed
// `cursor` is `pointer`. That last one is a PROXY AND IT IS THE ONLY ONE AVAILABLE: React attaches click
// handlers at the root, so the 354 onClick props in chess.jsx are INVISIBLE in the DOM. A div with onClick and
// no cursor:pointer is therefore NOT covered by invariants 1-3, and that is a stated hole, not an oversight.
//
// AND `cursor` IS INHERITED, WHICH IS THE WHOLE TRAP. Every div, span, <path>, <circle> and <ellipse> inside a
// pointer-cursored button reports cursor:pointer too. Measured on this bundle 2026-09-27, before the exclusions:
// the naive population reported 263 distinct "undersized interactive elements", most of them SVG internals like
// `svg>g>circle 1.6x1.6` and `div>svg>ellipse 1.3x2.1`, and it manufactured FALSE ROWS for invariant 2 - two
// <div>s inside one button ("Daily 3 16 | keep the streak alive 12", spread 4) and two <span>s inside the
// rev-best pill ("best 13 | › 15", spread 2) both read as two-control rows and would have been filed as real
// inconsistencies. This is the project's own "a bad selector is a reading" rule, and it produced numbers that
// looked exactly like measurements. Two exclusions, both COUNTED so they can never shrink the gate's reach in
// silence:
//   - an element in the SVG namespace is never a control (it is paint inside one);
//   - only the OUTERMOST control counts: a control with a control ancestor is nested, not its own row member.
// After both, the same sweep reports 90 undersized controls and SIX spread classes, every one of which survives
// inspection - and both of the failures the commission named by hand are among them.
//
// THE BOARD IS EXCLUDED BY MECHANISM. Its 64 squares take taps and its pieces are drawn inside
// transform:scale(1.06), so they would flood every board screen with eight-control rows of piece glyphs whose
// heights are a paint effect. The board is found the way lib.js finds it - the widest div whose INLINE
// gridTemplateColumns matches /repeat\(8,/ - and the count of what that dropped is returned, never assumed.
//
// ── WHAT INVARIANT 2 IS BLIND TO BY CONSTRUCTION, AND IT IS NOT A SMALL HOLE ───────────────────────────────────
// Because the measured quantity for an SVG is its BOX, a row whose controls are all SVG icons of the same box
// size reports spread 0 however different the strokes inside them are. The #423 antagonist measured the worked
// example on a screen this gate already sweeps: the bottom TAB BAR's five icons are all a 22x22 box, so this
// invariant reports spread 0, while their painted ink runs Review 13.93, Home 15.40, Play 15.49, Discover 16.50,
// Puzzles 18.15 - a 4.22px spread, 30% between largest and smallest, in a five-icon row present on nearly every
// screen in the app. So the rows invariant 2 CAN flag are, structurally, the rows that MIX an SVG box with a
// text line box, which is what three of its five pins are.
// THIS IS THIS FILE'S OWN TRAP (d) ASKED OF A DIFFERENT INVARIANT: is the thing I am trying to detect absorbed
// by the mechanism I am asserting over? For 4a the header asks it and answers no. For invariant 2 nobody asked,
// and the answer is partly yes. The box method is KEPT because the commission mandates it for comparability with
// every number already in the flags, and changing what this invariant measures is a design change with its own
// control work - jobs/invariant-2-measures-the-box-not-the-ink owns it. Meanwhile the ink is measured and
// printed beside every row, so the hole is visible in the log rather than implied by a green.
// [R18, #545 item (77)] "beside every row" WAS FALSE: the ink was printed only beside rows the box method had
// already flagged, so a box-blind row - the tab bar, the case this paragraph names - printed no ink at all. Each
// such row now prints an "INV2 BOX-BLIND" note, which reports and does not assert.
//
// A ROW REQUIRES CONTROLS SIDE BY SIDE, NOT MERELY TWO OF THEM. Two controls are a row when their vertical
// bands overlap by more than half the shorter one AND their horizontal bands do not overlap. A vertical stack
// of buttons is not a row; asserting one glyph size down a column is not what was commissioned, and a predicate
// loose enough to call a column a row is loose enough to go red on a healthy screen.
const ROWS = function(opt){
  const vw=innerWidth, vh=innerHeight;

  let board=null, bw=-1;
  for(const d of document.querySelectorAll('div')){
    if(!/repeat\(8,/.test(d.style.gridTemplateColumns||''))continue;
    const r=d.getBoundingClientRect(); if(r.width<40)continue;
    if(r.width>bw){bw=r.width;board=d;}
  }

  const why=(e)=>{
    const t=e.tagName;
    if(t==='BUTTON')return 'button';
    if(t==='INPUT'||t==='SELECT'||t==='TEXTAREA')return t.toLowerCase();
    if(e.getAttribute&&e.getAttribute('role')==='button')return 'role';
    if(t==='A'&&e.hasAttribute('href'))return 'a';
    if(e.hasAttribute('onclick'))return 'onclick';
    if(getComputedStyle(e).cursor==='pointer')return 'pointer';
    return null;
  };
  const vis=(r)=>r.width>=1&&r.height>=1&&r.bottom>0&&r.top<vh&&r.right>0&&r.left<vw;

  // THE BOX IS THE MANDATED MEASUREMENT AND THE INK IS THE HONEST ONE, SO BOTH ARE RETURNED.
  // The commission requires the 11-lesson.js method - the SVG's own box, else a Range over the contents - in
  // terms, and for a stated reason: every number already in the flags comes from it, and a second method would
  // make this incomparable with the record it exists to close. So `gh` stays the box and is what invariant 2
  // asserts on. But an SVG's box is its viewBox, NOT its strokes, and the #423 antagonist measured the gap:
  // the lesson footer's chevrons are a 27x27 box carrying a 10.8 x 16.2 polyline, and the puzzle arrows a 20x20
  // box carrying 8 x 12. In both rows the arrows are the SMALLEST ink and the box says they are the largest, so
  // the first version of this file's pin prose described both rows backwards and a fixer acting on it would have
  // shrunk the arrows and made the row worse. `ink` is the union of the painted leaf rects, reported in the log
  // beside every pinned row so the number a fixer reads is the number a player sees.
  const inkH=(e)=>{
    const svg=e.querySelector('svg');
    if(!svg)return null;
    let top=Infinity, bot=-Infinity, n=0;
    const _sw=(k)=>{try{const cs=getComputedStyle(k);if(!cs.stroke||cs.stroke==='none')return 0;const w=parseFloat(cs.strokeWidth)||0;if(!(w>0))return 0;const m=k.getScreenCTM();const sc=m?Math.hypot(m.a,m.b):1;return w*sc/2;}catch(e){return 0;}};   // #550 antagonist A round 2 (P1): the painted ink includes half the stroke; the outline alone read stroked icons ~2px short
    for(const k of svg.querySelectorAll('path,line,circle,ellipse,rect,polyline,polygon,text')){const h=_sw(k);
      for(const r of k.getClientRects()){ if(r.height<0.01&&r.width<0.01)continue; top=Math.min(top,r.top-h); bot=Math.max(bot,r.bottom+h); n++; }
    }
    return n? +(bot-top).toFixed(2) : null;
  };
  // batch 17 QA43: the ink's LARGER SIDE (painted width or height, whichever is more) - the app's own sizing rule for icons (RowIcon's
  // ROW_ICON_K: "about 19.5 of ink on its larger side"), so the eye (wide), the three dots (wide and 4.9 tall) and the triangles (tall) compare.
  const inkE=(e)=>{
    const svg=e.querySelector('svg');
    if(!svg)return null;
    let l=Infinity,r=-Infinity,top=Infinity,bot=-Infinity,n=0;
    const _sw=(k)=>{try{const cs=getComputedStyle(k);if(!cs.stroke||cs.stroke==='none')return 0;const w=parseFloat(cs.strokeWidth)||0;if(!(w>0))return 0;const m=k.getScreenCTM();const sc=m?Math.hypot(m.a,m.b):1;return w*sc/2;}catch(e){return 0;}};
    for(const k of svg.querySelectorAll('path,line,circle,ellipse,rect,polyline,polygon,text')){const h=_sw(k);
      for(const q of k.getClientRects()){ if(q.height<0.01&&q.width<0.01)continue; top=Math.min(top,q.top-h); bot=Math.max(bot,q.bottom+h); l=Math.min(l,q.left-h); r=Math.max(r,q.right+h); n++; }
    }
    return n? +Math.max(bot-top,r-l).toFixed(2) : null;
  };
  // #549 run fix (fixr3d): AN SVG GLYPH IS MEASURED BY ITS UNTRANSFORMED LAYOUT BOX, NOT getBoundingClientRect. The rect
  // includes every transform on the svg and its ancestors, so Home's intro PawnGlyph (viewBox 0 0 48 58, 28px tall in
  // .ct-intro) read 33-35 when it was sampled mid-topple - its wrapper rotates from 1.95s on - and TC-INV-03 / TC-INV-03b went
  // red on a slow machine at kunal730 (33.1) and kunal761 (34.9, 35.5) over a height no icon has. The used width and height
  // from getComputedStyle are the layout box before transforms (plus padding and border when box-sizing is content-box), so
  // the glyph STAYS IN the population and is measured at the size it is drawn at rest; a real size change still moves it.
  // Chosen over excluding the decorative intro subtree because an exclusion would also hide a real resize of that pawn.
  // Falls back to the rect where the computed size does not parse (never seen here).
  const untx=(el)=>{
    const r=el.getBoundingClientRect(), cs=getComputedStyle(el);
    let w=parseFloat(cs.width), h=parseFloat(cs.height);
    if(!isFinite(w)||!isFinite(h))return {w:r.width,h:r.height};
    if(cs.boxSizing!=='border-box'){const s=(a,b)=>(parseFloat(cs[a])||0)+(parseFloat(cs[b])||0);
      w+=s('paddingLeft','paddingRight')+s('borderLeftWidth','borderRightWidth'); h+=s('paddingTop','paddingBottom')+s('borderTopWidth','borderBottomWidth');}
    return {w,h};
  };
  // #549 run fix (fixr5a, antagonist A round 5, A6-R5): THE EXCUSE ABOVE IS FOR ROTATION, NOT FOR SCALE. Computed width and
  // height ignore EVERY transform, so an icon shrunk by transform:scale(0.6) read its unscaled size and TC-INV-03/03b could not
  // see it - #395's "the ink is too small" class, excused by a mechanism wider than the one it was written for (the intro
  // pawn's ctTopL/ctTopR keyframes are rotate + translate, no scale). So the untransformed box is multiplied by the SCALE of the
  // accumulated transform from the svg up to the root (the column norms of the composed 2D matrix, which a rotation or a
  // translation leaves at 1): a toppling pawn still reads 28, and a scaled icon reads its painted size, as it did before 1b6b89e.
  const txScale=(el)=>{
    let M=new DOMMatrix();
    for(let n=el;n&&n.nodeType===1;n=n.parentElement){const cs=getComputedStyle(n);
      let m=new DOMMatrix();
      if(cs.transform&&cs.transform!=='none'){try{m=new DOMMatrix(cs.transform);}catch(_){}}
      if(cs.scale&&cs.scale!=='none'){const p=cs.scale.split(/\s+/).map(parseFloat);if(isFinite(p[0]))m=new DOMMatrix().scale(p[0],isFinite(p[1])?p[1]:p[0]).multiply(m);}
      if(cs.rotate&&cs.rotate!=='none'){/* a rotation contributes no scale */}
      M=m.multiply(M);}
    return {sx:Math.hypot(M.a,M.b),sy:Math.hypot(M.c,M.d)};
  };
  const glyph=(e)=>{
    const pic=e.querySelector('img[data-cv]'),inWords=!!pic&&pic.getBoundingClientRect().height<20&&/[A-Za-z0-9]/.test(e.innerText||'');if(pic&&!inWords){const q=pic.getBoundingClientRect();return {gh:+q.height.toFixed(1),gw:+q.width.toFixed(1),via:'picture',ink:+q.height.toFixed(2),inkE:+Math.max(q.width,q.height).toFixed(2)};}   /* batch 18 HM28: one of his carved icons fills its box with ink; a small one in a line of words (the count of a puzzle, with its flame or its rank) is part of the words, as the sign before it was */
    const svg=e.querySelector('svg');
    if(svg){const g0=untx(svg),k=txScale(svg),g={w:g0.w*k.sx,h:g0.h*k.sy};return {gh:+g.h.toFixed(1),gw:+g.w.toFixed(1),via:'svg',ink:inkH(e),inkE:inkE(e)};}
    const rg=document.createRange(); rg.selectNodeContents(e);
    const g=rg.getBoundingClientRect();
    if(g.height<0.5)return null;
    return {gh:+g.height.toFixed(1),gw:+g.width.toFixed(1),via:'range',ink:+g.height.toFixed(2)};
  };
  const label=(e)=>{
    const a=e.getAttribute('aria-label')||e.getAttribute('data-ct')||'';
    if(a)return a.slice(0,34);
    return ((e.innerText||e.textContent||'').trim().replace(/\s+/g,' ')||'<no text>').slice(0,34);
  };
  const path=(e)=>{const b=[];for(let n=e;n&&n!==document.body&&b.length<3;n=n.parentElement){
    b.unshift(n.getAttribute('data-ct')?('['+n.getAttribute('data-ct')+']'):n.tagName.toLowerCase());}return b.join('>');};

  const ctls=[], byWhy={}; let inBoard=0, nested=0, svgKid=0, covered=0; const coveredList=[];
  window.__ctOccl=[];   // TC-INV-13 [#549 item (75)]: every occluded control, kept for REACH below (a JS property, so the DOM is not touched)
  const isCtl=(e)=>!!why(e);
  for(const e of document.querySelectorAll('*')){
    if(!why(e))continue;
    if(board&&board.contains(e)){inBoard++;continue;}
    if(e.namespaceURI&&e.namespaceURI.indexOf('svg')>=0){svgKid++;continue;}
    let anc=false; for(let n=e.parentElement;n;n=n.parentElement){if(isCtl(n)){anc=true;break;}}
    if(anc){nested++;continue;}
    const r=e.getBoundingClientRect(); if(!vis(r))continue;
    // THE THIRD EXCLUSION, AND IT COST A FALSE DEFECT TO FIND. See the header: this app keeps several screens
    // MOUNTED AT ONCE, so laid-out-and-on-screen is not usable. Excluded only when the point at the control's
    // own centre lands on an element that is neither the control, nor inside it, nor an ancestor of it - an
    // ancestor hit means the centre fell on the control's own padding, which is still the control. Excluding
    // shrinks the population, so it can never manufacture a defect; it can only hide one, which is why the
    // count is PINNED per geometry and screen below rather than merely reported.
    // #549 item (74), at kunal761 [the run's finding on dad9bed]: WHEN THE BOX CENTRE IS OFF SCREEN, TC-INV-03b PROBES THE
    // VISIBLE PART. Here a control whose box centre lies OFF the viewport gets elementFromPoint === null, and `hit &&` then
    // counts it as unoccluded. Measured on feedback-home at 375x761 (trial bb925b8d210d): a Home card's 34.85px svg control,
    // box -64..28, sits BEHIND the feedback sheet's 0.62 backdrop with 28px of it on screen; its centre at y=-18 returned
    // null, so it entered TC-INV-03b's set as an added 34. At 375x730 the same card is wholly above the top and vis() drops
    // it, which is why only the inset geometry saw it. The re-probe is OPT-IN (opt.probeVisible, passed by TC-INV-03b only):
    // applied to the main walk it was measured to move the pinned row and occlusion counts on rev-summary at se, kunal730 and
    // short375, rev-more-sheet at se, and TC-INV-03's set at kunal761 - Review header and strip controls partly above the
    // top - which is a population decision for that walk and not this fix.
    let hit=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2);
    if(!hit && opt && opt.probeVisible) hit=document.elementFromPoint((Math.max(0,r.left)+Math.min(vw,r.right))/2, (Math.max(0,r.top)+Math.min(vh,r.bottom))/2);
    if(hit && hit!==e && !e.contains(hit) && !hit.contains(e)){
      covered++;
      if(coveredList.length<12) coveredList.push({lab:label(e),box:+r.width.toFixed(1)+'x'+r.height.toFixed(1),hitWas:(hit.getAttribute('data-ct')||hit.tagName)});
      window.__ctOccl.push({e,hit,lab:label(e)});
      continue;
    }
    byWhy[why(e)]=(byWhy[why(e)]||0)+1;
    ctls.push({e,w:+r.width.toFixed(1),h:+r.height.toFixed(1),x:+r.left.toFixed(1),y:+r.top.toFixed(1),
               bot:+r.bottom.toFixed(1),rt:+r.right.toFixed(1),g:glyph(e),lab:label(e),p:path(e),
               fs:parseFloat(getComputedStyle(e).fontSize)});
  }

  const kids=new Map();
  for(const c of ctls){const par=c.e.parentElement; if(!par)continue;
    if(!kids.has(par))kids.set(par,[]); kids.get(par).push(c);}
  const rows=[];
  for(const [par,cs] of kids){
    if(cs.length<2)continue;
    const wg=cs.filter(c=>c.g); if(wg.length<2)continue;
    const sorted=wg.slice().sort((a,b)=>a.x-b.x);
    let side=0;
    for(let i=1;i<sorted.length;i++){
      const a=sorted[i-1],b=sorted[i];
      const vOv=Math.min(a.bot,b.bot)-Math.max(a.y,b.y);
      if(vOv>Math.min(a.h,b.h)*0.5&&(b.x-a.rt)>-1)side++;
    }
    if(side<1)continue;
    const hs=wg.map(c=>c.g.gh);
    rows.push({par:path(par), n:wg.length,
               spread:+(Math.max(...hs)-Math.min(...hs)).toFixed(1),
               rawSpread:Math.max(...hs)-Math.min(...hs),   // #545 item (42): compared UNROUNDED, see the filter below
               heights:hs.slice().sort((a,b)=>a-b),
               sig:wg.map(c=>c.lab).sort().join('|'),
               kids:wg.map(c=>({lab:c.lab,gh:c.g.gh,ink:c.g.ink,inkE:c.g.inkE,via:c.g.via,box:c.w+'x'+c.h,fs:c.fs}))});
  }

  // INVARIANT 3's POPULATION IS ICONS, NOT EVERY GLYPH, AND THE DIFFERENCE IS THE WHOLE NUMBER. Measured here:
  // over every glyph the distinct-height count is 20 PER GEOMETRY (22 as a union across three, and an earlier
  // draft of this comment published the union with no scope) and includes 155px, 137.5px and 120.3px entries - those are
  // whole Home CARDS measured through a Range over their multi-line contents. Publishing that as "the app has 22
  // icon sizes" would be #395's container-is-not-its-contents trap with the labels swapped. An icon is an SVG
  // box, or a text node that is ONE grapheme - which is this app's own idiom for an icon (the header hamburger,
  // the wave, the chevron, the pawn). Both counts are reported; only the icon one is asserted.
  const iconH={}, allH={};
  for(const c of ctls){ if(!c.g)continue;
    allH[String(c.g.gh)]=1;
    const txt=(c.e.innerText||c.e.textContent||'').trim();
    const one=[...txt].length<=2&&txt.length>0&&!/^[0-9A-Za-z]+$/.test(txt);
    // #549 item (74) [jobs/invariant-2-and-3-sheets-and-unswept-screens, part (3)]: THE SVG BRANCH ADMITTED ANY SVG BOX, so a
    // 112x112 roadmap rank illustration counted as an 'icon' in a number defended on the ground that it excluded 155px whole
    // cards - the one-grapheme rule disciplined the TEXT half only. An svg now counts as an icon only when its box is at most
    // 48 x 48 (the largest any of the thirteen swept screens carries is 28, so their pinned sets do not move). The 40px coach
    // hair chips on the menu sheet are <=48 and still count; that they are pictures rather than icons is a population call
    // left to jobs/invariant-3-icon-size-target-set, not taken here.
    const svgIcon=c.g.via==='svg'&&c.g.gh<=48&&c.g.gw<=48;
    if(svgIcon||one){ if(!iconH[String(c.g.gh)])iconH[String(c.g.gh)]=[];
      if(iconH[String(c.g.gh)].length<3)iconH[String(c.g.gh)].push(c.lab); }
  }

  // INVARIANT 1's LIST. Reported below every run, and since #545 population (a) of it is asserted as TC-INV-01b
  // (see SMALL_PIN). Before #545 it was reported and not asserted; that deferral is what the list measured.
  const small=ctls.filter(c=>c.w<43.95||c.h<43.95).map(c=>({lab:c.lab,box:c.w+'x'+c.h,p:c.p}));

  return {ctls:ctls.length, byWhy, inBoard, nested, svgKid, covered, coveredList, boardFound:!!board,
          withGlyph:ctls.filter(c=>c.g).length,
          rows:rows.sort((a,b)=>b.spread-a.spread), iconH, allH:Object.keys(allH).map(Number), small};
};

// ── TC-INV-13 [#549 item (75); jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30] ──
// The occlusion exclusion above asks ONE point, the control's centre, at the screen's scroll position AT REST. So a control
// a finger brings on screen by scrolling is excluded exactly like one buried for ever, and the COVERED_PIN count cannot
// tell the two apart. #441 found three controls newly excluded: the grade-count cells behind the pinned rev-summary-foot at
// 320x568, and 'Bxb5+!' in the Review move strip at 375x730. REACH gives each a DEFINITE verdict the way
// gates/regress/40-reachability.js does: walk the ancestors, and for each one whose COMPUTED overflow on an axis is auto or
// scroll AND which has a scroll range on it (a finger cannot scroll overflow:hidden, so script scrolling of one proves
// nothing), scroll it so the control's centre sits in the middle of that box, RE-READ the rect and hit-test the new centre.
// Reachable only if that hit is the control itself (or inside it, or its own padding - the rule ROWS uses), and the rect
// must have MOVED, so a scroller that does not carry this control cannot vouch for it. The scroll is put back before the next
// assertion reads the screen. scrollIntoView is NOT used: it scrolls overflow:hidden boxes a finger cannot.
const REACH = async function(spec){
  const raf=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const pick=(window.__ctOccl||[]).filter(o=>(spec.lab?o.lab===spec.lab:true)&&
    (spec.within?!!o.e.closest('[data-ct="'+spec.within+'"]'):true)&&
    (spec.hitWithin?!!(o.hit&&o.hit.closest&&o.hit.closest('[data-ct="'+spec.hitWithin+'"]')):true));
  const out=[];
  for(const o of pick){
    const e=o.e, r0=e.getBoundingClientRect();
    const v={lab:o.lab, hitAtRest:(o.hit.getAttribute&&o.hit.getAttribute('data-ct'))||o.hit.tagName,
             restCentre:[+(r0.left+r0.width/2).toFixed(1),+(r0.top+r0.height/2).toFixed(1)], reachable:false, scrollersTried:0};
    for(let a=e.parentElement;a&&a!==document.documentElement&&!v.reachable;a=a.parentElement){
      const s=getComputedStyle(a);
      for(const ax of ['y','x']){
        const ov=ax==='y'?s.overflowY:s.overflowX;
        if(ov!=='auto'&&ov!=='scroll')continue;
        const range=ax==='y'?a.scrollHeight-a.clientHeight:a.scrollWidth-a.clientWidth;
        if(range<1)continue;
        v.scrollersTried++;
        const save={left:a.scrollLeft,top:a.scrollTop};
        const ar=a.getBoundingClientRect(), er=e.getBoundingClientRect();
        if(ax==='y') a.scrollTo({top:a.scrollTop+(er.top+er.height/2)-(ar.top+a.clientTop+a.clientHeight/2),behavior:'instant'});
        else a.scrollTo({left:a.scrollLeft+(er.left+er.width/2)-(ar.left+a.clientLeft+a.clientWidth/2),behavior:'instant'});
        await raf();
        const r=e.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
        const moved=+Math.hypot(r.left-er.left,r.top-er.top).toFixed(1);
        const inVp=cx>=0&&cy>=0&&cx<innerWidth&&cy<innerHeight;
        const hit=inVp?document.elementFromPoint(cx,cy):null;
        const ok=moved>0.5&&!!hit&&(hit===e||e.contains(hit)||hit.contains(e));
        a.scrollTo({left:save.left,top:save.top,behavior:'instant'}); await raf();
        if(ok){v.reachable=true; v.via=(a.getAttribute('data-ct')||(a.getAttribute('data-mstrip')?'[data-mstrip]':a.tagName.toLowerCase()+'.'+(a.className||''))); v.axis=ax; v.moved=moved; v.scrolledCentre=[+cx.toFixed(1),+cy.toFixed(1)]; break;}
        v['miss_'+ax+v.scrollersTried]={moved, hit:hit?((hit.getAttribute&&hit.getAttribute('data-ct'))||hit.tagName):null};
      }
    }
    out.push(v);
  }
  return out;
};
// WHICH CONTROLS, AND WHY THEY ARE NAMED BY WHAT COVERS THEM RATHER THAN BY LABEL: the summary's grade cells are bare
// numbers ('1', '0', '6', '0'), not unique labels, so they are picked as "the occluded controls INSIDE rev-summary whose
// centre lands inside rev-summary-foot". Measured on trial b7e80a4958a2 at se: that is FOUR grade cells (the #423 pair and
// the two #441 added), all reachable by the summary's own y scroller. The `within` half is load-bearing: without it the
// pick also takes the Home tab bar (Home, Discover, Puzzles, Review, Play) of the screen MOUNTED BEHIND the opaque summary,
// which REACH correctly calls unreachable (no scroller carries it; it is another screen) - 9 picked, 5 unreachable, red.
// `n` is the measured member count, asserted in its own line (an empty pick would make the verdict
// assertion pass over nothing). `want` is the measured verdict. A later build that buries one for good reddens the verdict.
const REACH_PIN={
  /* RETIRED [#554 seat B4 AUD-R09]: 'se/rev-summary' (n:4, the grade cells behind the footer) - with 44 grade rows and 44 chips no grade cell sits under rev-summary-foot at rest at se (picked 0 on trial 464f01db2b8c), so there is nothing for this pin to prove reachable; the screen falls to TC-INV-16 (REACH over every occluded control). WAS:   'se/rev-summary':{spec:{within:'rev-summary',hitWithin:'rev-summary-foot'}, n:4, want:true},/* RE-PINNED [batch 13 red repair; 25e4729a, job 3 Desk q9 (Kunal's answer: the summary bubble points at the count tiles and the toughest moment)]: the footer covers two grade rows' 3 and 0 (picked 3,0,3,0), n:4, WAS n:2; measured on 25e4729a (trial f36f6b62183f) and on the head 6e02e303 (trial 0075dfcc49e3) at se; 25e4729a^1 (trial dfaa54df1ba8) reads the old value * / /* batch 13 (A): the summary's Coach's take names its toughest moment and what it lost (HEX-R-07, coachWorst, c71cd95e) - one more line, 133 to 151px, so the grade table sits 18px lower and different grade rows straddle the pinned footer and the screen's bottom edge; see CONTROL-RECORD (A) * / /* was n:4: the Best row's 3 and 6 (y 547-575, centres in the footer) moved to 565-593, centres below the screen, so only the Great row's 3 and 0 are under the footer now * /   /* #550 helper app A (8c22dcb, the summary's grade counts as 44 tap areas): each grade row is 38 tall at a 44 pitch, so fewer rows sit on the first screen and more are under the 44 footer (trial cffb3c64dfd8) * /   // #550 FMT-B-05/B-07: was n:4; the 44 footer covers two grade chips where the 52 one covered four (trial d2b943f841ec) */
  /* #550 a21: 'kunal730/rev-why-open' retired - nothing on that screen is occluded any more (COVERED_PIN 0), so there is no excluded control to prove reachable */};
// TC-INV-16 [#554 item 30]: how many of the controls occluded at rest are reachable by a finger, on every pinned screen with an
// occluded control that REACH_PIN does not name. A screen absent here is pinned at 0. Measured on trial (see the CONTROL-RECORD).
const INV16_SEEN=new Set();   // every REACH_ALL_PIN key must be exercised (a pin over a screen with nothing occluded would be a silent pass)
const REACH_ALL_PIN={'short375/rev-why-open':2/* PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): with less than 143 of room under the board the bubble's two buttons (rev-playout and rev-ask-open) come after the text, in the part of the bubble that scrolls; here they are out of view at rest and each is brought on screen by that scroller (rev-grade-body/y), where it hit-tests to itself; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red */,'se/rev-why-open':2/* PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): with less than 143 of room under the board the bubble's two buttons (rev-playout and rev-ask-open) come after the text, in the part of the bubble that scrolls; here they are out of view at rest and each is brought on screen by that scroller (rev-grade-body/y), where it hit-tests to itself; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red */,'se/rev-best-ply30':2/* PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): with less than 143 of room under the board the bubble's two buttons (rev-best and rev-ask-open) come after the text, in the part of the bubble that scrolls; here they are out of view at rest and each is brought on screen by that scroller (rev-grade-body/y), where it hit-tests to itself; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red */,'kunal761/rev-why-open':1/* RE-PINNED batch 18, the last round of #557 (B63): the bubble's two buttons stand on the screen at rest, side by side in one row; the engine's line alone is in the part that scrolls *//* PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): on his phone (89 of room under the board) the bubble shows its first line and two lines of text at rest; with the play-out's words over the sentence, the engine's line and the two buttons (rev-playout and rev-ask-open) come after them in the part that scrolls, and each of the three is brought on screen by that scroller (rev-grade-body/y), where it hit-tests to itself; measured with the review driver pressing the bubble's button itself (gradeTap), CT_INV_GEOS=kunal761 on trial db1385b2569f; on c3d44714 with the old press this state stood on the move before (6...Nf6, a slip with a best-move button and nothing played out, 4 reachable) */,'kunal761/rev-last-engine':2/* PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): with less than 143 of room under the board the bubble's two buttons (rev-playout and rev-ask-open) come after the text, in the part of the bubble that scrolls; here they are out of view at rest and each is brought on screen by that scroller (rev-grade-body/y), where it hit-tests to itself; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red */,'kunal761/rev-summary':3 /* #555 B2 part (e), his phone: grade cells 3 and 5 under the summary's footer at rest, each brought on screen by the summary's own y scroller (div.scroll/y), measured on trial f27de6be0c4b */,'kunal761/rev-best-ply30':3/* RE-PINNED +2 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the best move and Ask why, by the bubble's own scroller (rev-grade-body/y); Nxb8 by the strip's, as before; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red */ /* #555 B2 part (e): Nxb8, the strip's last move, half under the why chip at rest, by the strip's own x scroller (kunal730's case) */,'se/rev-ply31':1 /* #554 card 100 (q19 C): the last move of the strip, half under the why chip at rest, by the strip's own x scroller */,/* RETIRED [#555 B2 seat B2, 8285177f's Ask why]: 'kunal730/rev-best-ply30':1 - the taller grade sheet now lies over the strip at 375x730, so Nxb8 is under the sheet's cross and no scroll of the strip brings it out (0 reachable, 11 occluded: COVERED_PIN). WAS: #555 B3 [jobs/the-move-sheet-close-x-goes-on-its-header-line-2026-12-04]: the shorter grade sheet leaves the strip uncovered, and its last move Nxb8 sits half under the why chip at rest, by the strip's own x scroller (se/rev-ply31's case); measured on trial c67a8f403a60  */
  /* #554 card 100 (q19 C): the six band-screen entries (the explanation line by rev-compact's y scroller) went with the line, which is in the grade sheet now */ 'kunal730/rev-summary':3,'short375/rev-summary':3,'se/rev-summary':3/* RE-PINNED batch 18, the last round of #557 (B63): the grade's name in the table of the summary is a button too (what it means), so the row under the fold has three */,'kunal730/rev-why-open':1/* the engine's line in the bubble's text *//* RE-PINNED batch 18 RV44 (#557 B6): with the coach's buttons below the grades two grade cells (rows 3 and 5, or 0 and 3) sit under the footer at rest, each brought on screen by the summary's own y scroller; measured on trial 2c1b72091920 */ /* RE-PINNED [#554 seat B4 AUD-R09]: was 2 - with 44 rows more grade cells sit under the footer at rest, each brought on screen by the summary's own y scroller */ /* grade cells behind the summary's footer, by the summary's own y scroller (the se twin is REACH_PIN's) */};   // measured with card 100's line cards switched off (1b94a61e), trial 0d3eed6ca565. A kunal730/rev-why-open entry (the first line card under the band's fold) went with the cards


// ── INVARIANTS 2 AND 3: THE NEGATIVE CONTROLS, WITH THEIR SCOPE, BECAUSE A COUNT WITH NO SCOPE CANNOT BE CHECKED
// Command for every row: `CT_INV_GEOS=<geo> CT_APP=<bundle> node gates/regress/26-invariants.js`. One geometry
// per run, 13 screens. BASELINES on the shipped #423 bundle at the same scope: kunal730 120/0, se 121/0; all
// three geometries together 364/0.
//   NC-A  rev-back fontSize 25->19 (pbar-top made UNIFORM)   md5 ecf82b971bc0   kunal730 119/1   se 120/1
//         -> the pin-LOCATION assertion only, `missing` half, naming every review screen the pin left. This is
//            a control over the REVERSE direction: a pinned known failure being silently FIXED. Note it does
//            NOT trip the per-screen pin-VALUE check, because a uniform row drops below the spread filter
//            before that check sees it - so the aggregate half is the only thing guarding that direction.
//   NC-B  rev-more fontSize 19->23                           md5 8b71e6249254   kunal730 115/5
//         -> pin-VALUE on 4 review screens (want [21,28] got [26,28]) + invariant 3's set, naming added 26.
//   NC-C  rev-summary-foot clamp 16px->22px                   md5 2dfc051c12aa   kunal730 119/1   se 119/2
//         -> the HEADLINE unpinned-spread assertion at rev-summary. At se it ALSO trips a 4b spill assertion,
//            which is a genuine second consequence of a 22px button at 320 wide and not a false red, so NC-C
//            is single-assertion at 375 and not at 320. Said rather than rounded off.
//   NC-D (rev-more 19->31) is NOT KEPT as a distinct control: it tripped the identical assertion set to NC-B at
//         #423's first pass, so counting it would inflate the number this ledger exists to measure.
// TWO GEOMETRY AXES, which the first pass did not have: the #423 antagonist pointed out that 178 of the then-266
// assertions lived at se and short375 and no control had ever touched them. NC-A and NC-C now run at se too.
// short375 is still uncontrolled and that is a named hole, not a silence. [#545 item (76): CLOSED BY NC-E BELOW.]
//
// TWO ASSERTIONS IN THIS FILE HAVE NO DELIBERATE CONTROL, NAMED HERE RATHER THAN LEFT TO BE DISCOVERED.
// UPDATED 2026-10-03 AT THE PROCESS BURST, because the previous wording stated in the PAST TENSE a behaviour
// that was still present, and jobs/gate26-pin-locations-still-keyed-on-geometry-name-2026-09-27 is the job
// that measured it: the pin LOCATIONS were still keyed on the geometry NAME until this change, so the
// 390x844 firing the old text described as historical was reproducible at four of gates/lib.js's seven
// geometry names (kunal, kunal761, 390, 430) on an unchanged bundle, at origin/main 4793758.
//  (1) the `appearedSomewhereNew` half of the pin-location assertion. No trial bundle makes a pinned spread
//      appear on a NEW screen, so the SCREEN-axis control the assertion exists for is still missing. The
//      GEOMETRY-axis firing that used to be offered as evidence the code path works is NO LONGER REACHABLE
//      and was never that evidence anyway: it fired because wantPins was empty at an unpinned name, which is
//      a false red rather than a control, and the width-keying plus the report-not-assert path now remove it.
//      So this half is MORE uncontrolled after that fix, not less, and saying so is the point of this block.
//      [#549 item (61): CONTROLLED SINCE, by NC-H below - a pure add on the screen axis at all three geometries.]
//  (2) the `gone` direction of invariant 3's set. NC-B and NC-D only ever ADD a height.
// A THIRD HOLE, (3) short375 having no control at all, is still open and is named lower down. All three are
// jobs/invariant-gate-two-uncontrolled-assertions, which this burst did NOT close - a control needs a trial
// bundle and a burst agent holds one gate file and may not touch chess.jsx.
// #545 item (76), NC-E, MEASURED: holes (2) and (3) now have a deliberate control; hole (1) does NOT.
//   NC-E is a CT_OUT trial bundle (md5 8fa360ddedd8, never committed) whose only change is the home avatar's
//   wave span (the 👋 in the "Menu and settings" button) going fontSize 22 -> 19. Run with
//   CT_INV_GEOS=kunal730,short375 it reads 305 pass / 4 fail: TC-INV-03 red at BOTH kunal730 and short375 with
//   payload added [] gone [25] - a PURE removal, so the `gone` direction now fires on its own - and TC-INV-02c
//   red at both with the ["Menu and settings|👋@.../home"] pin missing. So short375 has been shown able to go red.
//   (1) `appearedSomewhereNew` is STILL UNCONTROLLED: NC-E removes a pinned spread, it does not add one on a new
//   screen, and no trial bundle built this run does. Said here so the job is not read as closed.
//   [#549 item (61): HOLE (1) IS NOW CONTROLLED, BY NC-H. All three holes of the job have a measured control.]
// #549 item (61), NC-H, MEASURED: the `appearedSomewhereNew` half fires ON ITS OWN, on the SCREEN axis, at all
//   three swept geometries. NC-H is a CT_OUT trial bundle (md5 b12ad0fc76c0, never committed; diff kept at
//   scratchpad jobs/61/nc-f.diff of build__1793935200785) whose only change is the Review ⋯ sheet's full-screen
//   BACKDROP given pointerEvents:'none' (the sheet itself 'auto', plus a 20x20 click-catcher at the top-left so the
//   driver's closeSheet tap at (8,8) still closes it - without that the walk could not leave the sheet and
//   rev-best-ply30 was unreachable, which put a `missing` entry in the payload and made the control impure). It is
//   a real defect class, a backdrop that stops blocking touches, and it puts pbar-top's pinned `Back|More` spread
//   in reach on rev-more-sheet, the one Review screen its `at` list leaves out because the sheet occludes it.
//   kunal730 160 pass / 3 FAIL; se + short375 318 pass / 7 FAIL. TC-INV-02c red at each geometry with
//   missing [] and appearedSomewhereNew ["Back|More@<geo>/rev-more-sheet"] - a PURE ADD on a new screen. The other
//   reds are rev-more-sheet's row-count and occluded-count pins (the row and the exclusion genuinely changed),
//   plus, once, TC-INV-01b at short375 (tab-bar widths 41 -> 27..36.6) while a second gate run shared the machine -
//   it DID NOT REPEAT: short375 re-run alone read 160 pass / 3 FAIL, the same three as kunal730. Clean bundle
//   (md5 fe4212436de7, same tree): kunal730 163 pass / 0 fail, se + short375 325 pass / 0 fail.
// WHAT THIS BURST DID ADD IS A FOURTH CONTROL WHERE THERE WAS NONE: the screen-walk coverage ledger has a
// deliberate negative control (CT_INV_NC_SKIP / CT_INV_NC_DUP), from jobs/gate26-negative-control. It is the
// first assertion in this file whose control needs no trial bundle, because the thing it guards is a property
// of the GATE's walk and not of the app.
// Also recorded: the `missing` half DID fail for real during this build, on my own change - the occlusion
// exclusion removed pbar-top from behind the ⋯ sheet and the assertion caught the stale `at` list.

// ── INVARIANT 2's PINS. NOTHING RED GOES ON MAIN, AND EVERY KNOWN FAILURE IS PINNED TO ITS MEASURED VALUE ─────
// The commission is explicit: "EXPECT THIS GATE TO GO RED IMMEDIATELY, ON THINGS NOBODY HAS LOOKED AT... Pin
// every known failure to its CURRENT MEASURED VALUE, exactly as 35-width-containment pins lesson-lines at
// over:38.9 with tol:0.6. The suite stays green today, and goes RED THE DAY A PINNED VALUE MOVES IN EITHER
// DIRECTION - including the day someone fixes it, which is correct, because a fix should have to update the pin
// deliberately."
//
// SIX CLASSES, MEASURED 2026-09-27 ON 8cd81ec (#422) AT ALL THREE GEOMETRIES. Two of them are the two the
// commission named by hand a fortnight ago and nothing had measured since; four are new.
//   pbar-top        Back 28 / More 21          spread 7    <- named in the flag: "Review pbar-top, 28 against 21"
//   lesson footer   27 / 22 / 27 / 22 / 22     spread 5    <- named in the flag: "Lesson footer, 27 / 22 / 22"
//   CHESS TRAINER   21.6 svg / 17 hamburger    spread 4.6  (20.7 / 17 at 320x568: the wordmark is font-sized)
//   pz-bottom       20 / 16 / 16 / 16 / 20     spread 4
//   home greeting   22 / 25 wave               spread 3
//   lesson practice 18 / 18 / 16 / 18          spread 2
//
// KEYED BY THE ROW'S MEMBER LABELS, NOT BY ITS DOM PATH. Five of these six rows sit at a path of `div>div>div`,
// so a path key would not tell them apart, and a gate that cannot tell two rows apart cannot pin one of them.
// The sorted label list is stable, unique and diagnostic - the log prints it, so a red says which row moved.
//
// AND THE PIN ASSERTS THE SET OF PLACES THE CLASS OCCURS, not merely that it is excused where it is found. A
// bare exclusion list would let pbar-top's 7px spread APPEAR ON A SIXTH SCREEN in silence, which is the
// frozen-denominator failure (#395) in miniature. `at` is the exact set of (geometry, screen) pairs where the
// class was measured; a new occurrence and a disappeared one both go red, and the log names which.
const PIN_ROWS=[
  // THE `Back|More` PIN WAS HERE AND ITS FIX RETIRED IT [#550, jobs/lesson-footer-icons-consistent]: Back is now the standard corner chevron
  // (ChevIcon 20, TopBack's) and More the dots at 17, so both paint 14px of ink (gate 157 TC-IR-02) and the row is no longer a spread of
  // this invariant at se, kunal730 or short375 - TC-INV-02c read the class `missing` from all twelve pairs on trial 46024d19944f.
  // RE-PINNED [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, Q28]: the lesson's foot row is
  // one row of icons at every height now (Close left it for the top-left corner, Now I'll try it and Flip and Analyze joined it; under 360 wide
  // Flip and Analyze are More-sheet rows), so the two footer pins (tall: Back|Close|Forward|More|Play; short: the same with Now I'll try it) are
  // replaced by one per width. The spread is the same known class - the chevrons' 27 svg box beside ink of 19 - with the ✋ glyph's 21 line box.
  // Measured on trial 2194791d974f at se, kunal730 and short375; the ink is held to one size by gate 157's lessondemo and lessonend rows.
  {sig:"Analyze this line|Back a move|Flip board|Forward a move|More for this lesson|Now I'll try it|Play or pause", h:{375:[21,23.5,25,25.9,27,27,29.3]}, spread:null, /* RE-PINNED batch 17 QA43: More is RowIcon's svg (box 29.3, ink 19.5 on its larger side) where it was the ⋯ text glyph (line box 26) */
   at:['kunal730/lesson-demo','short375/lesson-demo'],
   why:"Lesson foot row (Q28): the two chevrons' 27px svg box beside the ✋ glyph's 21 line box and the RowIcons' 23.5-26 boxes; by ink one size (gate 157)."},
  {sig:"Back a move|Forward a move|More for this lesson|Now I'll try it|Play or pause", h:{320:[21,25.9,27,27,29.3]}, spread:null, /* RE-PINNED batch 17 QA43: More is the svg (29.3 box) */
   at:['se/lesson-demo'],
   why:"Lesson foot row at 320 (Q28; Flip and Analyze are More-sheet rows under 360 wide): the same spread as the pin above."},
  // THE `CHESS TRAINER|☰` PIN WAS HERE AND IT WAS NOT A DEFECT. Removed at #423 after both antagonists
  // measured it independently. It is the header of the TAB SCREEN mounted underneath Home's position:fixed
  // layer: elementFromPoint at each member's centre returns an unrelated div (25 of 25 and 15 of 15 sample
  // points), so a finger cannot reach either. Its 4.6px "spread" was also almost entirely viewBox padding - the
  // "wordmark SVG" is a 21.56 box around a pawn mark painting 17.28, against the hamburger's 17.00, a real
  // difference of 0.28px. Published in this build's first claim set as one of four newly-found inconsistencies;
  // it was three. The occlusion exclusion in ROWS() now removes both members from the population, so the row
  // does not appear at all and needs no pin. This is #393's rule - "in the DOM, laid out, on screen is NOT the
  // user can use it" - which this file's header cites for invariant 4a and which invariant 2 shipped without.
  {sig:'Flip|Hint|Next move|Previous move|Reset|Show move', h:{'*':[21.1,23.5,24,25.9,27,27]}, spread:5.9, /* RE-PINNED batch 17 LY20 (pick A): Flip (23.5) joins the row before the forward arrow; the spread is the arrows' boxes, unchanged */ /* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the row's ends step the puzzle's MOVES now - card 70's solid StepArrow, a 27 box painting 19 of ink - where they were the 26.6 NavTri boxes of Previous and Next puzzle (now in the count row or the short phone's top row); so 26.6, 26.6 become 27, 27 and the spread 5.5 becomes 5.9, the same inversion (the eye's 21.1 box paints the least ink). WAS sig 'Hint|Next puzzle|Previous puzzle|Reset|Show move', h [21.1,24,25.9,26.6,26.6], spread 5.5; measured on trial 1e832df44ad6 at se, kunal730 and short375 */ /* RE-PINNED [batch 13 red repair; 1cc57a16 and 564522bc, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's Q24 'A: icons only']: the puzzle row is RowBtn icons, so its members' names lose the 💡 and ↺ glyphs and the boxes are the icons' svg boxes: the eye (Show move, RowIcon show 0.88) 21.1, the bulb 24, reset 25.9, the two blue NavTri triangles 26.6 - measured on the head 6e02e303 (trial 0075dfcc49e3) at se, kunal730 and short375. WAS sig 'Next puzzle|Previous puzzle|Show move|↺ Reset|💡 Hint', h [16,16,20,20,23], spread 7. EARLIER: RE-KEYED WITH A FIX [batch 13, jobs/wording-check-2026-11-12]: the phone row's Show button gained the accessible name 'Show move' (it still paints '👁 Show'), and this gate labels a control by its name first, so the row's signature reads 'Show move' where it read '👁 Show'. Nothing painted moved: the five glyph heights are the same 16, 16, 20, 20, 23. On the tree before the change the row signs the old way, so this pin goes missing there and the row reads as an unpinned spread (the control). PIN MOVED WITH A FIX [#550, jobs/lesson-footer-icons-consistent]: ↺ is scaled to 1.4em (gate 157), so its LINE BOX reads 23 while its INK is 14, the row's (chevrons 10x14, 💡 10x14, 👁 14x9, ↺ 14x13). The box got worse by this method and the ink got consistent - the inversion this pin's why already names. Measured on trial 46024d19944f. */
   at:['kunal730/puzzles','se/puzzles','short375/puzzles','kunal730/pz-solved','se/pz-solved','short375/pz-solved'],   /* #554 n79 (amber-554-puzzle-row-always-five, jobs/puzzles-the-button-row-is-the-same-every-time-2026-12-01): the solved puzzle keeps the same five buttons (Hint and Show switched off), so the same row and its same spread now stand on pz-solved too - measured on trial a70f058b866b at all three geometries */
   why:'Puzzle bottom row, and the same inversion as the lesson footer: the two arrows are a 20px BOX carrying 8 x 12 of ink, so they are the smallest thing in the row, not the largest, and the 16 is the line box of the whole string "💡 Hint" rather than of the emoji. Both numbers are reported in the log now (box and INK) so a fix is driven off the one a player sees.'},
  /* PIN RETIRED [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec]: the lesson top row is Close and the name
     again and the two lesson triangles are in their own Lesson N of M row, so the row 'Close lesson|Next lesson: ...|Previous lesson ...' (h [26.6,
     26.6,36], spread 9.4, at se, kunal730 and short375 in lesson-demo, lesson-practice and lesson-complete, #555 q17) no longer exists - TC-INV-02c
     read it missing at all nine on trial b0d2c35a2c44. The new Lesson row's two triangles are one 26.6 size, so it needs no pin. */
  {sig:'Back to Journey|Menu and settings|Next puzzle|Previous puzzle|Puzzle 1 of 115', h:{375:[20,20,26.6,26.6,31.1]}, spread:11.1, /* RESTORED FOR 375x568 ONLY batch 18 LY24/PZ9: a 375 phone 568 tall has no room for the count row under the buttons with the board 375 wide, so the triangles and the count go into the top row there (gate 408 TC-LY24s7) - the row and spread this pin had before LY24; measured on trial 56829a66ab0c */
   vh:'short',
   at:['short375/puzzles','short375/pz-solved'],
   why:'Puzzle top row on a short phone with no room for the count row (375x568): the two puzzle triangles beside the standard corners, the count a text control between them; the spread is the 20px corner boxes against the 26.6 triangle boxes.'},
  /* PIN RETIRED batch 18 LY24's short-phone part (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his Desk 227 and Desk 230 A): under 700 tall
     the puzzle triangles and the count are the count row under the buttons now (the pin below), so the short phone's top row is Back and the menu and the row
     'Back to Journey|Menu and settings|Next puzzle|Previous puzzle|Puzzle 1 of 115' (h {375:[20,20,26.6,26.6,31.1],320:[20,20,26.6,26.6,29.9]}, spread 11.1, at
     se and short375 in puzzles and pz-solved) no longer exists - TC-INV-02c read it missing at all four on trial 3cc011b0e900. */
  {sig:'Next puzzle|Previous puzzle|pz-count', h:{375:[19,19,33.2],320:[26.6,26.6,29.9]}, spread:14.2, /* RE-PINNED batch 18 PZ9 (his 230: once the words have gone the arrows are icons): at 320 the words do not fit, so the two triangles are the icon rows' 26.6 box (were the 19 drawn beside a word); measured on trial 0fd8d4b39e09 */ /* RE-PINNED batch 18 LY24's short-phone part: the row is under the buttons under 700 tall too - 320 reads the count's two lines at 29.9 (the 375 short phone reads 33.2, as tall); measured on trial 3cc011b0e900 */ /* RE-PINNED batch 18 PZ10 (jobs/puzzles-navigation-row-under-the-buttons-2026-12-19, his Desk 215 A and A2's row): Previous and Next carry their WORD beside a 19 triangle (19 is in invariant 3's set), so the triangles went 26.6 -> 19 and the spread 6.6 -> 14.2; the 33.2 count is unchanged; measured on trial 195e893b05cf. WAS: h [26.6,26.6,33.2] spread 6.6. NEW PIN batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2 'Novice 10/10 moves to the row under the buttons'): 700 tall and over the count row is under the buttons - Previous and Next puzzle (26.6 boxes, 18.95 of ink) either side of the count, a control whose two text lines ('Puzzle N of M ▾' over the tier and the rating) are a 33.2 line box: the text control beside icons this table already pins in the short phone's top row; measured on trial 8740a5f06918 */
   vh:'tall',
   at:['kunal730/puzzles','kunal730/pz-solved'],   /* batch 18 LY24's short-phone part, the short375 re-pin: pins resolve by WIDTH, so with no vh this entry's kunal730 states were wanted at short375 (375x568) too, where the row goes into the top row (the pin above, gate 408 TC-LY24s7) - TC-INV-02c read them missing there on trial 9c33d2944678. vh:'tall' is back on the 375 states and the 320 short phone, which keeps the row under the buttons, has the entry below. pinRow() finds this entry first, so the heights for both widths stay here. */
   why:'Puzzle count row under the buttons on a tall phone (batch 18 LY24): the two puzzle triangles either side of the two-line count. The spread is the count\'s two text lines (33.2) against the triangles\' 26.6 boxes; in ink the triangles paint 18.95 and the count\'s first line is 16px text, so nothing here is larger than the short phone\'s top-row pin already carried.'},
  {sig:'Next puzzle|Previous puzzle|pz-count', h:{320:[26.6,26.6,29.9]}, spread:14.2, /* the same row on the 320 short phone (se), split from the entry above so that entry's vh:'tall' does not drop it; heights as above */
   vh:'short',
   at:['se/puzzles','se/pz-solved'],
   why:'Puzzle count row under the buttons on the 320 short phone (batch 18 LY24): the same row as the entry above, which carries the reason.'},
  /* NEW PIN batch 18 B8, LY21's audit gap (jobs/the-navigation-row-under-the-buttons-on-lessons-tactics-strategy-and-the-drill-2026-12-19, auditGap_2026_12_23): the count box on
     an upright lesson was a plain box and is a BUTTON that opens the lesson list now, as Puzzles' is, so it joins this row's population between Previous and Next lesson. The same
     known shape as the Puzzles count row above: the arrows are the 19 triangles beside their word, the count is two text lines. WHAT IT MEASURES: the three lesson states this gate
     visits (demo, practice, complete) at the 375 phones 700 tall and over, 19 / 32 / 19 at kunal730 and kunal761 alike (bundle 3a66da2ff9dd). WHAT IT DOES NOT: a 320 phone, where the
     arrows lose their word and are icons - this gate's 320 phones are 540 and 568 tall and keep the whole row in the More sheet; and Tactics and Strategy, which are not among
     this gate's screens. Gate 430 holds the count box itself on lessons and Strategy at every one of those sizes. */
  {sig:'Lesson 1 of 88, Openings: choose a|Next lesson: Ruy López (Spanish)|Previous lesson (this is the first' /* LS42 (#557): ten openings are a line of another now, it was of 98; LS41 made it 98, of 92 */, h:{375:[19,19,32]}, spread:13,
   vh:'tall',
   at:['kunal730/lesson-demo','kunal730/lesson-practice','kunal730/lesson-complete'],
   why:"Lesson count row under the buttons on a tall phone (LY21): the count's two text lines (32) between Previous and Next lesson's 19 triangles; the triangles are the size every arrow beside a word has (invariant 3's set)."},
  /* NEW PIN batch 18 HM26 over HM28 (jobs/a-player-reports-a-problem-2026-12-24): on a short phone the coach's door stands in Home's foot, and since HM28 it has his carved elephant, a picture of 24,
     beside the small board of 16 in Look and feel and the flag of 16 in Report a problem. Read on the joined tree, trial 665a5ca7052c, at se and short375 */
  {sig:"Look and feel: Ocean, Classic|Report a problem|Your coach: today's plan", h:{'*':[16,16,24]}, spread:8, vh:'short',
   at:['se/home','short375/home'],
   why:"Home's foot on a short phone: his carved coach is a picture and drawn larger than the two signs beside it."},
  {sig:'Menu and settings|👋', h:{'*':[22,25]}, spread:3,
   at:['kunal730/home','se/home','short375/home'],
   why:'Home greeting row, and this one IS user-visible and hittable - the 46x46 home-menu button, glyph 22, whose centre elementFromPoint returns itself. The waving hand paints 25 against the menu glyph 22, at font size 13.33 against 20: the same shape as #347, a bare glyph left at a size chosen for something else.'},
  // #423, FOUND BY THE ANTAGONIST ON A SCREEN THE GATE COULD NOT REACH, which makes it the single most useful
  // entry in this table: it is the proof that "six rows, zero unpinned" was a statement about twelve screens and
  // not about the app. Solve the puzzle and pz-bottom re-renders from five controls to two.
  // THE `Next puzzle|Previous puzzle` (pz-solved) PIN WAS HERE AND ITS FIX RETIRED IT [atch 13 red repair; 1cc57a16 and 564522bc, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's Q24 'A: icons only']: the solved row's two controls are
  // now both the blue NavTri triangle at one box, so the row no longer spreads past 1px and TC-INV-02c read the class missing at all three swept
  // geometries on the head 6e02e303 (trial 0075dfcc49e3). It was h [20,38], spread 18 (the 20px chevron box beside the 38px scaled Next ›).
  // THE `Close lesson|More for this lesson` PIN WAS HERE AND #554 item 116 RETIRED IT (Q28): Close is the top-left button and More one of the
  // foot row's icons, so the two no longer share a row; TC-INV-02c read the class missing at all six pairs on trial 2194791d974f.
  {sig:'Hints|Try again', h:{'*':[24,25.9]}, spread:1.9, /* RE-PINNED batch 17 LY20 (pick A): Flip left this group for the row's right end (the pin below) */ /* RE-PINNED [batch 13 red repair; 1cc57a16 and 564522bc, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's Q24 'A: icons only']: the lesson practice row is RowBtn icons (flip 23.5, the bulb 24, reset 25.9 - 564522bc scaled flip and reset to 20 of ink for gate 157), measured on 6e02e303 (trial 0075dfcc49e3) at se, kunal730 and short375; WAS [21,27,31], spread 10. EARLIER: PIN MOVED WITH A FIX [#550 helper lessons, jobs/lesson-footer-icons-still-differ-6-to-8px-while-gate-157-is-green-2026-11-14]: each text glyph of the lesson bars is scaled by its own em to the chevrons' 19px of INK (gate 157 TC-IR-02, tol 1), so their LINE BOXES spread instead - the box-vs-ink inversion this table's whys already name. Measured on trial beeca0a9f010 at se, kunal730 and short375 (was [16,18,18]; the ink is 19/19/18). EARLIER: #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold; the row's ⋯ (More actions) went into the bar's ⋯ */
   at:['kunal730/lesson-practice','se/lesson-practice','short375/lesson-practice'],
   why:'Lesson practice row: "Try again" is 16px where its three neighbours are 18px.'},
  // #547 item (82): at Complete! the same slot offers the NEXT lesson, so the row's signature changes under the same 16-vs-18 spread -
  // measured on the #547 trial at all three geometries, the Next label 16px (font 14) beside 18px glyphs. The SAME known failure
  // as the pin above, moved with the slot, not a new one; the lesson-complete states move here from that pin.
  {sig:'Hints|Next lesson: Ruy López (Spanish)', h:{'*':[24,26.6]}, spread:2.6, /* RE-PINNED batch 17 LY20 (pick A): Flip left this group */ /* RE-PINNED [batch 13 red repair; 1cc57a16 and 564522bc, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's Q24 'A: icons only']: the Next lesson slot is the blue NavTri triangle (26.6) beside flip 23.5 and the bulb 24, the same at every swept geometry now that no label is cut to fit - measured on 6e02e303 (trial 0075dfcc49e3) at se, kunal730 and short375; WAS {320:[21,27,49],375:[21,27,50],short375:[21,27,49]}, spread 29. EARLIER: (kunal730 reads 50 and short375 49: the label is the shorter 'Next lesson' at 375x568, keyed by geometry as the a21 pins are)  PIN MOVED WITH A FIX [#550 helper lessons, jobs/lesson-footer-icons-still-differ-6-to-8px-while-gate-157-is-green-2026-11-14]: each text glyph of the lesson bars is scaled by its own em to the chevrons' 19px of INK (gate 157 TC-IR-02, tol 1), so their LINE BOXES spread instead - the box-vs-ink inversion this table's whys already name. Measured on trial beeca0a9f010 at se, kunal730 and short375 (was [16,18,18]; the › at 3.05em has a 49-50 line box and 11x19 of ink; the words keep their own ellipsis so the button no longer clips it). EARLIER: #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */
   at:['kunal730/lesson-complete','se/lesson-complete','short375/lesson-complete'],
   why:'Lesson practice row at Complete!: the Next-lesson label is 16px where its three neighbours are 18px (the Try again pin, moved with the slot).'},
  {sig:'Analyze this line|Flip board|More for this lesson', h:{'*':[23.5,25,29.3]}, spread:5.8, /* RE-PINNED batch 17 QA43: More is the svg (box 29.3); the BOX spread is the known box-vs-ink inversion - the INK is equal, TC-INV-02g (0.15px) */ /* NEW PIN batch 17 LY20 (his q6 = Desk 202 A, pick A): Flip is the foot row's last button now, beside Analyze and More - the three icons' boxes (flip 23.5, analyze 25, the dots' line box 26), measured on trial a77d63a1363d; equal ink per row is QA43's */
   at:['kunal730/lesson-practice','se/lesson-practice','short375/lesson-practice'],
   why:'Lesson practice foot row since LY20: Analyze, More and Flip side by side; the boxes differ by icon (RowIcon per-icon K and the dots glyph), the known box-vs-ink inversion.'},
  // NEW PINS #557 B5, LS22 (jobs/one-set-of-move-buttons-in-lessons-2026-12-23): once practice is over Back a move and Forward a move stand at the row's two ends, the 27 box the
  // demo row's and Play's step triangles have, and under 360 wide Analyze is a More-sheet row, as in the demo. The three lesson-complete states move here from the pin above; the
  // heights are that pin's own with the two 27s. WRITTEN FROM THE CODE AND THOSE PINS, not from a run of this gate (named so in the hand-back).
  {sig:'Analyze this line|Back a move|Flip board|Forward a move|More for this lesson', h:{375:[23.5,25,27,27,29.3]}, spread:5.8,
   at:['kunal730/lesson-complete','short375/lesson-complete'],
   why:'Finished lesson foot row (LS22): the two step triangles at its ends beside Analyze, More and Flip; the boxes differ by icon, the known box-vs-ink inversion.'},
  {sig:'Back a move|Flip board|Forward a move|More for this lesson', h:{320:[23.5,27,27,29.3]}, spread:5.8,
   at:['se/lesson-complete'],
   why:'The same row at 320 wide, where Analyze is a More-sheet row.'},
  // NEW PINS [batch 13 red repair; 1cc57a16, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's Q24 'A: icons only'].
  // The rows below were words before that commit (one text line box, spread 0) and are icons only now, each the shared RowBtn at one 44-tall
  // box (gate 172 TC-R237c); what spreads is each icon's svg box (RowIcon's per-icon ROW_ICON_K), the box-vs-ink inversion this table already
  // names - the ink reads 17.1..19.7 on the arrows and icons and 4.9 on the three dots, by shape. Measured on the head 6e02e303 (trial
  // 0075dfcc49e3) at se, kunal730 and short375, identical at the three; the CONTROL-RECORD at the foot is the tree before 1cc57a16.
  {sig:'Back|Flip|Forward|Hint|More|Moves', h:{'*':[23.5,24,27,27,29.3,29.3]}, spread:5.8,
   at:['kunal730/play-captures','se/play-captures','short375/play-captures'],
   why:'Play control row mid-game (vs Computer): Moves and More are 29.3 boxes (ROW_ICON_K 1.22), the two white StepArrows 27, the bulb 24 and flip 23.5 - one button size, icon boxes by shape.'},
  {sig:'Back|Forward|More|Moves|Rematch|Review', h:{'*':[24.5,25,27,27,29.3,29.3]}, spread:4.8,
   at:['kunal730/play-gameover','se/play-gameover','short375/play-gameover'],
   why:'Play control row at game over: Review 25 and Rematch 24.5 take the Hint and Flip slots; the rest as the mid-game row.'},
  // THE `Other lines (3)|✋ Now I'll try it` PIN WAS HERE AND #554 item 116 RETIRED IT (Q28): the row under the board went - Now I'll try it is
  // the foot row's hand and Other lines a More-sheet row - and its two heights 16 and 23.3 left ICON_PIN[375] with it.
];
const pinRow=(sig)=>PIN_ROWS.find(p=>p.sig===sig)||null;
// KEYED BY VIEWPORT WIDTH, NOT BY GEOMETRY NAME, and that is a correction the #423 antagonist forced. The first
// version keyed `h` and ICON_PIN on the geometry's NAME, so at any geometry the gate does not sweep by default
// the pin had no entry and the gate went RED ON A HEALTHY BUNDLE: measured `CT_INV_GEOS=kunal` (375x679, the
// shorter-phone column CLAUDE.md orders kept) 85 pass / 3 fail, and `CT_INV_GEOS=390` 84/4. Worse, one of those
// reds was the pin reporting `got [17,21.6]` - EXACTLY the value its own `why` text predicts for a 375-wide
// screen - because 'kunal' is not 'kunal730' though both are 375 wide. Width is the quantity the mechanism
// actually depends on: the text glyphs track fontSize, which this app scales with width (320 -> fs20,
// 375 -> fs20.25, 390 -> fs21.06), while an SVG's box does not scale at all. So a pin keyed on width expresses
// the mechanism, and a pin keyed on a name expressed only where it happened to be measured.
const widthOf=(g)=>L.GEOS[g].w;

// INVARIANT 3's PINNED SETS, one per geometry, measured on #422/8cd81ec by this gate's own first run. They
// differ between geometries only in the wordmark, which is font-sized (21.6 at 375 wide, 20.7 at 320).
const ICON_PIN={320:[16,17,19,20,21,21.1,22,23.5,24,24.3,24.5,25,25.9,26.6,27,29.3]/* RE-PINNED batch 18, the last round of #557 (B63): 28 gone: it was the box of a sign of the emoji font, and his own picture stands there now (HM31) */, /* RE-PINNED batch 18 LY24 (his A2, lessons lose their X): 36 gone - the lesson X's 36 line box is TopBack's 20 chevron now (trial 8740a5f06918) */ /* QA43: 26 gone (the lesson ⋯ glyph is the svg More) */ /* RE-PINNED [#554 card 100, his q19 C]: 24.3 added - the grade sheet's close icon (RowIcon close 18 x 1.35), the sheet open on the review screens; measured on trial 6c1b46a03cf8 */ /* RE-PINNED [#554 item 116, Q28]: 16 gone - the lesson MOVES row's Analyze and Copy chips (16px glyphs) left the upright lesson (Analyze is a foot-row icon, Copy a More-sheet row); measured on trial 2194791d974f */   /* RE-PINNED [#553 B3]: 33 gone - the lesson footer's 33 Play-or-pause glyph became PlayCircle in 2e0f4aad, the navigation-symbols sweep (Amber: flags/amber-553-nav-symbols); measured at se, kunal761, kunal730 and short375 on ceaabdcf088e */   /* RE-PINNED [batch 13 red repair; 1cc57a16 and 564522bc, the icon-only rows, Kunal's Q24]: the Play, puzzle and lesson rows' icons add their svg boxes 21.1 (eye), 23.3 (lines), 23.5 (flip), 24 (bulb), 24.5 (rematch), 25.9 (reset), 26.6 (NavTri), 29.3 (moves, more) - measured on 6e02e303 (trial 0075dfcc49e3) at se, kunal730 and short375; 49 (the cut-to-fit Next lesson label) went with the label. WAS [16,19,20,21,22,25,26,27,28,33,36,49] */ /* PIN MOVED WITH A FIX [#550 helper lessons, jobs/lesson-footer-icons-still-differ-6-to-8px-while-gate-157-is-green-2026-11-14]: each text glyph of the lesson bars is scaled by its own em to the chevrons' 19px of INK (gate 157 TC-IR-02, tol 1), so their LINE BOXES spread instead - the box-vs-ink inversion this table's whys already name. Measured on trial beeca0a9f010 at se, kunal730 and short375: 26 33 36 49 are the lesson glyphs' line boxes (⋯, ↻, ✕, the Next ›), 18 and 24 the unscaled ones they replace */   /* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold; 17 was the 38x30 header ☰ */
               
                375:[16,17,19,20,21,21.1,22,23.5,24,24.3,24.5,25,25.9,26.6,27,29.3]/* RE-PINNED batch 18, the last round of #557 (B63): 28 gone: it was the box of a sign of the emoji font, and his own picture stands there now (HM31) */, /* RE-PINNED batch 18 LY24 (his A2, lessons lose their X): 36 gone - the lesson X's 36 line box is TopBack's 20 chevron now (trial 8740a5f06918) */ /* RE-PINNED batch 17 QA43: 26 gone - the lesson foot row's ⋯ text glyph is RowIcon's svg More now */ /* RE-PINNED [#554 card 100, his q19 C]: 24.3 added - the grade sheet's close icon (RowIcon close 18 x 1.35), the sheet open on the review screens; measured on trial 6c1b46a03cf8 */ /* RE-PINNED [#554 item 116, Q28]: 23.3 gone - the Other lines icon of the tall demo row under the board (its PIN_ROWS entry retired); 16 stays at kunal730, the Home dev row's Preview gallery and Send feedback; measured on trial 2194791d974f */   /* RE-PINNED [#553 B2, Q13's Home fit; Amber: flags/amber-553-home-phone-fit-and-spread]: 17 gone - it was the Home dev row's glyphs (Preview gallery, Send feedback; 552d-all.log:8776); the gate's dev Home (New here card, dev row, stamp) is now scaled to fit at 375x730 and 375x761, so those buttons stay 44pt while their glyph ink follows the scale and reads 16 (measured at kunal730 and kunal761 on trial 70fefd700e62).  RE-PINNED [#553 B3]: 33 gone - the lesson footer's 33 Play-or-pause glyph became PlayCircle in 2e0f4aad, the navigation-symbols sweep (Amber: flags/amber-553-nav-symbols); measured at se, kunal761, kunal730 and short375 on ceaabdcf088e */   /* RE-PINNED [batch 13 red repair; 1cc57a16 and 564522bc, the icon-only rows, Kunal's Q24]: the Play, puzzle and lesson rows' icons add their svg boxes 21.1 (eye), 23.3 (lines), 23.5 (flip), 24 (bulb), 24.5 (rematch), 25.9 (reset), 26.6 (NavTri), 29.3 (moves, more) - measured on 6e02e303 (trial 0075dfcc49e3) at se, kunal730 and short375 (23.3 only where the tall lesson demo shows Other lines). WAS [16,17,19,20,21,22,25,26,27,28,33,36] */ /* PIN MOVED WITH A FIX [#550 helper lessons, jobs/lesson-footer-icons-still-differ-6-to-8px-while-gate-157-is-green-2026-11-14]: each text glyph of the lesson bars is scaled by its own em to the chevrons' 19px of INK (gate 157 TC-IR-02, tol 1), so their LINE BOXES spread instead - the box-vs-ink inversion this table's whys already name. Measured on trial beeca0a9f010 at se, kunal730 and short375 (kunal730) */   // 23 added at #550 a21 (the review header's Back glyph, t74) and gone again with jobs/lesson-footer-icons-consistent: that Back is the 20px chevron now (trial 46024d19944f)
                short375:[16,17,19,20,21,21.1,22,23.5,24,24.3,24.5,25,25.9,26.6,27,29.3]/* RE-PINNED batch 18, the last round of #557 (B63): 28 gone: it was the box of a sign of the emoji font, and his own picture stands there now (HM31) */, /* RE-PINNED batch 18 LY24 (his A2, lessons lose their X): 36 gone - the lesson X's 36 line box is TopBack's 20 chevron now (trial 8740a5f06918) */ /* QA43: 26 gone */ /* RE-PINNED [#554 card 100, his q19 C]: 24.3 added - the grade sheet's close icon (RowIcon close 18 x 1.35), the sheet open on the review screens; measured on trial 6c1b46a03cf8 */ /* RE-PINNED [#554 item 116, Q28]: 16 gone - the lesson MOVES row's Analyze and Copy chips (16px glyphs) left the upright lesson (Analyze is a foot-row icon, Copy a More-sheet row); measured on trial 2194791d974f */   /* RE-PINNED [#553 B3]: 33 gone - the lesson footer's 33 Play-or-pause glyph became PlayCircle in 2e0f4aad, the navigation-symbols sweep (Amber: flags/amber-553-nav-symbols); measured at se, kunal761, kunal730 and short375 on ceaabdcf088e */   /* RE-PINNED [batch 13 red repair; 1cc57a16 and 564522bc, the icon-only rows, Kunal's Q24]: the Play, puzzle and lesson rows' icons add their svg boxes 21.1 (eye), 23.3 (lines), 23.5 (flip), 24 (bulb), 24.5 (rematch), 25.9 (reset), 26.6 (NavTri), 29.3 (moves, more) - measured on 6e02e303 (trial 0075dfcc49e3) at se, kunal730 and short375; 49 went with the label. WAS [16,19,20,21,22,25,26,27,28,33,36,49] */ /* PIN MOVED WITH A FIX [#550 helper lessons, jobs/lesson-footer-icons-still-differ-6-to-8px-while-gate-157-is-green-2026-11-14]: each text glyph of the lesson bars is scaled by its own em to the chevrons' 19px of INK (gate 157 TC-IR-02, tol 1), so their LINE BOXES spread instead - the box-vs-ink inversion this table's whys already name. Measured on trial beeca0a9f010 at se, kunal730 and short375 */   /* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold; 17 was the 38x30 header ☰ */
                  // #550 a21: 375x568 is under the header row's 700px, so no 23 (t76)
                  // 16 added at #550 H01: the compact Home's 44px dev buttons' glyphs, now on the first screen at 375x730 (they were below the fold)
                390:[17,18,19,20,21,22,25,27,28],
                kunal761:[16,17,19,20,21,21.1,22,23.5,24,24.3,24.5,25,25.9,26.6,27,29.3]/* RE-PINNED batch 18, the last round of #557 (B63): the same sixteen sizes at every width now: 13.5, 24.9 and 28 were boxes of signs of the emoji font, and his own pictures stand there (HM31) */ /* RE-PINNED batch 18 HM26 (jobs/a-player-reports-a-problem-2026-12-24): 16 is the flag of Report a problem at Home's foot, at every size; on Home the joined tree (trial 665a5ca7052c) also reads 13.5 and 17 at 320x568 and 375x568 and 17 and 24.9 at 375x730, which stood there before HM26 (36dd898753cb): the pawn of the title, drawn as small as Home is fitted, and his gallery button. Only Home was read for this, not the whole walk */ /* RE-PINNED batch 18 LY24: 36 gone (the lesson X, TopBack's chevron now) */ /* QA43: 26 gone */ /* #555 B2, jobs/widen-the-input-space part (e): HIS PHONE, its own set
                  (keyed by geometry before width): 375's set with 17 in and 16 out - measured on trial f27de6be0c4b (the #554 note's 'gains 17'); the 16 of the
                  compact Home's dev buttons is not on its first screen there. A drift guard, as every row here */};   // 23 dropped at #549 A3-R3: it was the lesson footer's pre-FootBtn glyph, measured gone at 390 on bb925b8d210d
// TC-INV-03b's AND TC-INV-03c's PINNED SETS (ICON_PIN_EXTRA, ICON_PIN_BOTS) moved with their blocks to
// gates/regress/247-invariants-unswept-states-every-ply-and-the-band.js at #553 (B2), where they are read.

// ── THE TWO POPULATION PINS THE ANTAGONIST'S VACUITY PROOF FORCED ──────────────────────────────────────────────
// V1: the headline assertion ("no unpinned row spreads more than 1px") was checked against ZERO rows on Home at
// all three swept geometries, because BOTH of Home's rows were pinned exceptions - so `unpinned` was the empty
// set and the assertion could not fail on the screen this project's own audit ranks #1 by risk. The antagonist
// then proved the predicate is satisfied by an empty set generally, using this file's OWN scanner extracted
// verbatim: break only the side-by-side test and `play-captures` goes from 2 rows to 0 with every assertion
// green. The aggregate floors did not catch it - `ivRows>=30` against 44 measured is 14 rows of slack, and
// play-captures and play-gameover carry 2 rows each and no pins, so 2 of 12 screens could lose their entire
// invariant-2 coverage in silence. This is the trap the header lists five costumes of, in its sixth: the pin
// list excused every row on Home, so THE PIN LIST WAS THE REASON THE ASSERTION COULD NOT FIRE THERE.
// The fix is to pin the POPULATION per screen, not a floor over the sweep: a screen that loses a row goes red
// and names it. A floor is what let this through; an exact count per (geometry, screen) cannot.
/* #430 MOVED TWO OF THESE, AND THE CROSS-CHECK THAT SAYS THE MOVE IS RIGHT IS ALREADY IN THIS TABLE.
   se/lesson-practice and short375/lesson-practice went 2 -> 3. The third row is the MOVES row's two chips:
   until #430 they WRAPPED at those two geometries, so they sat on two lines and the scanner - which groups
   controls that are side by side - saw no row there at all. #430 makes them fit on one line, so they now form
   a row of two, exactly as they always have on Kunal's own phone. THAT IS THE CHECK: kunal730/lesson-practice
   was ALREADY pinned at 3 in this same table, and 375x730 is the geometry where the row never wrapped. So the
   two narrow columns have not acquired a new structure, they have converged on the structure his phone always
   had - which is what a fix that removes a wrap should do, and it would not be true of a fix that merely
   separated the wrapped lines. Both pins name their screens, so a screen going silent still goes red. */
const ROW_PIN={
  /* #555 B2, jobs/widen-the-input-space part (e): HIS PHONE, 375x761 with ct_safe 51,31 (R19), pinned from its own walk (CT_INV_GEOS=kunal761 on trial b2a84c1bb728,
     the counts this gate REPORTED there before it was pinned) - the same structures as kunal730 except rev-summary (7 rows: the taller screen shows one
     more side-by-side grade row) and lesson-complete (3, as kunal730) */
  'kunal761/home':2,'kunal761/play-captures':2,'kunal761/play-gameover':2,'kunal761/lesson-demo':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 */,'kunal761/lesson-practice':4/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 */,'kunal761/lesson-complete':4/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 */,
  'kunal761/puzzles':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over the puzzle's count row is under the buttons again (Previous, the count, Next) and the top row is Back and the menu, one side-by-side row more; measured on trial 8740a5f06918 */,'kunal761/pz-solved':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over the puzzle's count row is under the buttons again (Previous, the count, Next) and the top row is Back and the menu, one side-by-side row more; measured on trial 8740a5f06918 */,'kunal761/rev-summary':9/* RE-PINNED batch 18 RV44 (#557 B6, jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20, his pick D): the coach's take is two lines on top and its buttons moved below the grades, so more grade rows (two counts side by side each) are on the first screen; measured on trial 2c1b72091920 */,'kunal761/rev-ply31':2,'kunal761/rev-last-engine':2,'kunal761/rev-why-open':3/* RE-PINNED batch 18, the last round of #557 (B63): Ask why and Play it out stand side by side under the bubble's text */,
  'kunal761/rev-more-sheet':3/* RE-PINNED +1 batch 18 RV80 (jobs/share-a-move-or-a-review-as-a-picture-2026-12-23): Copy PGN and Share a picture stand side by side in the More sheet, one side-by-side row more (gate 584 reads the row itself) */,'kunal761/rev-best-ply30':2,'kunal761/pz-rankup':0,
  'se/home':2/* RE-PINNED batch 18 HM26 (jobs/a-player-reports-a-problem-2026-12-24): Home's foot is on the first screen here since the coach's door took the coach line's place (PL10, HM13); it is one row, the coach's door, Look and feel and Report a problem. It read 3 before HM26, with the developer's two buttons a row of their own */,'se/play-captures':2,'se/play-gameover':2,'se/lesson-demo':2/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, one side-by-side row fewer (trial 6542cbe49cf1) *//* RE-PINNED [#555, his q17]: the top row (Close, Previous lesson, Lesson N of M, Next lesson) is a side-by-side row on every phone now - under 700 tall the count was the More sheet's (was 1); measured on trial b49424381168 *//* RE-PINNED [#554 item 116, Q28]: one foot row of icons (the row under the board folded into it) (was 2) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,'se/lesson-practice':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, one side-by-side row fewer (trial 6542cbe49cf1) *//* RE-PINNED [#555, his q17]: the top row (Close, Previous lesson, Lesson N of M, Next lesson) is a side-by-side row on every phone now - under 700 tall the count was the More sheet's (was 2); measured on trial b49424381168 *//* RE-PINNED [#554 item 116, Q28]: the foot row (Flip, Hints, Try again or Next, then Analyze and More, read as two side-by-side groups); the row under the board went (was 3) *//* #430: was 2, see above */,
  'se/puzzles':3/* RE-PINNED batch 18 LY24's short-phone part (his Desk 227 and 230 A): under 700 tall the puzzle's count row is under the buttons too and the top row is Back and the menu, one side-by-side row more (2 -> 3); measured on trial 3cc011b0e900 *//* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 3); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #550 re-keyed: formatting audit FMT-A-02/A-06 (Kunal's pick 12 Nov) - the puzzle header is the standard top row, back and menu side by side (trial d2b943f841ec) */,'se/pz-solved':3/* RE-PINNED batch 18 LY24's short-phone part (his Desk 227 and 230 A): under 700 tall the puzzle's count row is under the buttons too and the top row is Back and the menu, one side-by-side row more (2 -> 3); measured on trial 3cc011b0e900 *//* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 3); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #550 re-keyed: formatting audit FMT-A-02/A-06 (Kunal's pick 12 Nov) - the puzzle header is the standard top row, back and menu side by side (trial d2b943f841ec) */,'se/rev-summary':6/* RE-PINNED batch 18 RV44 (#557 B6, jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20, his pick D): the coach's take is two lines on top and its buttons moved below the grades, so more grade rows (two counts side by side each) are on the first screen; measured on trial 2c1b72091920 *//* RE-PINNED [batch 13 red repair; 25e4729a, job 3 Desk q9 (Kunal's answer: the summary bubble points at the count tiles and the toughest moment)]: the bubble's pointer line moves the grade table so its rows straddle the footer and leave the side-by-side scan - 3 rows (Back to games|Menu and settings, Sharpen with puzzles|Train this opening, Start review|Back to games), WAS 5; measured on 25e4729a (trial f36f6b62183f) and on the head 6e02e303 (trial 0075dfcc49e3) at se; 25e4729a^1 (trial dfaa54df1ba8) reads the old value */ /* batch 13 (A): the summary's Coach's take names its toughest moment and what it lost (HEX-R-07, coachWorst, c71cd95e) - one more line, 133 to 151px, so the grade table sits 18px lower and different grade rows straddle the pinned footer and the screen's bottom edge; see CONTROL-RECORD (A) *//* was 4: the Best row (3|6) now has its centre below the 568 screen, so elementFromPoint returns null and the scan counts it as presented - the null-centre rule of #549 item (74), not a row a player sees */ /* #550 helper app A (8c22dcb, the summary's grade counts as 44 tap areas): each grade row is 38 tall at a 44 pitch, so fewer rows sit on the first screen and more are under the 44 footer (trial cffb3c64dfd8) *//* #550 re-keyed again: formatting audit FMT-B-05/B-07 - the footer's buttons are 44 (were 50/52) and the summary's gutter 12, so three grade-chip rows that sat under the footer are now on screen (trial d2b943f841ec) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,'se/rev-ply31':2/* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'se/rev-last-engine':3/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's two buttons, Play it out and Ask why, stand side by side under the sentence and are in view at rest here, a third side-by-side row ('rev-ask-open|rev-playout' in the run's own list); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,
  'se/rev-why-open':2/* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'se/rev-more-sheet':3/* RE-PINNED +1 batch 18 RV80 (jobs/share-a-move-or-a-review-as-a-picture-2026-12-23): Copy PGN and Share a picture stand side by side in the More sheet, one side-by-side row more (gate 584 reads the row itself) *//* #550 a21: the more sheet's First / Play / Last row joins the count chips' row (t74) */,'se/rev-best-ply30':2/* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'se/lesson-complete':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, one side-by-side row fewer (trial 6542cbe49cf1) *//* RE-PINNED [#555, his q17]: the top row (Close, Previous lesson, Lesson N of M, Next lesson) is a side-by-side row on every phone now - under 700 tall the count was the More sheet's (was 2); measured on trial b49424381168 *//* RE-PINNED [#554 item 116, Q28]: the foot row (Flip, Hints, Try again or Next, then Analyze and More, read as two side-by-side groups); the row under the board went (was 3) */,'se/pz-rankup':0/* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 1); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #545 */,
  'kunal730/home':2/* RE-PINNED [#555 B2, job 15's H06 (32f9d4a7): Home has ONE Look and feel button and no Style chip, so the footer's 'Colours & pieces|Style' row is one button and no longer a side-by-side row; 'Preview gallery|Send feedback' and 'Menu and settings|👋' stay (was 3)] */ /* #550 H01: was 1. The compact Home brings its one footer row (Look + Style, and the two dev buttons) onto the first screen at 375x730: rows 'Colours & pieces|Style' and 'Preview gallery|Send feedback' join 'Menu and settings|👋' */,'kunal730/play-captures':2,'kunal730/play-gameover':2,'kunal730/lesson-demo':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#554 item 116, Q28]: one foot row of icons (the row under the board folded into it), and the Lesson N of M row's two triangles (was 3) */,
  'kunal730/lesson-practice':4/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 */,'kunal730/puzzles':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over the puzzle's count row is under the buttons again (Previous, the count, Next) and the top row is Back and the menu, one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2 seat 4, jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04 and part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18]: the count 'Puzzle N of M' is a control now (a tap opens the number box) and it is in the top row on every upright phone: the count row under the step row is gone on a tall phone, so the screen has two side-by-side rows (the top row and the step row); WAS 3 *//* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 4); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the count row under the step row (Previous puzzle | Puzzle N of M | Next puzzle) is a fourth side-by-side row, WAS 3; measured on trial 1e832df44ad6 *//* #550 re-keyed: formatting audit FMT-A-02/A-06 (Kunal's pick 12 Nov) - the puzzle header is the standard top row, back and menu side by side (trial d2b943f841ec) */,'kunal730/pz-solved':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over the puzzle's count row is under the buttons again (Previous, the count, Next) and the top row is Back and the menu, one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2 seat 4, jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04 and part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18]: the count 'Puzzle N of M' is a control now (a tap opens the number box) and it is in the top row on every upright phone: as kunal730/puzzles; WAS 3 *//* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 4); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the count row under the step row (Previous puzzle | Puzzle N of M | Next puzzle) is a fourth side-by-side row, WAS 3; measured on trial 1e832df44ad6 */,'kunal730/rev-summary':9/* RE-PINNED batch 18 RV44 (#557 B6, jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20, his pick D): the coach's take is two lines on top and its buttons moved below the grades, so more grade rows (two counts side by side each) are on the first screen; measured on trial 2c1b72091920 *//* RE-PINNED [#554 seat B4 AUD-R09]: was 7 - the grade rows are 44 (were 38) and the chips 44 (were 28), so one fewer row of counts is on screen at rest (gate 308) *//* batch 13 (A): the summary's Coach's take names its toughest moment and what it lost (HEX-R-07, coachWorst, c71cd95e) - one more line, 133 to 151px, so the grade table sits 18px lower and different grade rows straddle the pinned footer and the screen's bottom edge; see CONTROL-RECORD (A) *//* was 9 */ /* #550 helper app A (8c22dcb, the summary's grade counts as 44 tap areas): each grade row is 38 tall at a 44 pitch, so fewer rows sit on the first screen and more are under the 44 footer (trial cffb3c64dfd8) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,
  'kunal730/rev-ply31':2/* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'kunal730/rev-last-engine':3/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's two buttons, Play it out and Ask why, stand side by side under the sentence and are in view at rest here, a third side-by-side row ('rev-ask-open|rev-playout' in the run's own list); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'kunal730/rev-why-open':3/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's two buttons, Play it out and Ask why, stand side by side under the sentence and are in view at rest here, a third side-by-side row ('rev-ask-open|rev-playout' in the run's own list); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'kunal730/rev-more-sheet':3/* RE-PINNED +1 batch 18 RV80 (jobs/share-a-move-or-a-review-as-a-picture-2026-12-23): Copy PGN and Share a picture stand side by side in the More sheet, one side-by-side row more (gate 584 reads the row itself) *//* #550 a21: the more sheet's First / Play / Last row joins the count chips' row (t74) */,
  'kunal730/rev-best-ply30':3/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's two buttons, the best move and Ask why, stand side by side under the sentence and are in view at rest here, a third side-by-side row ('rev-ask-open|rev-best' in the run's own list); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'kunal730/lesson-complete':4/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 */,'kunal730/pz-rankup':0/* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 1); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #545 */,
  'short375/home':2/* RE-PINNED batch 18 HM26: as at se */,'short375/play-captures':2,'short375/play-gameover':2,'short375/lesson-demo':2/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, one side-by-side row fewer (trial 6542cbe49cf1) *//* RE-PINNED [#555, his q17]: the top row (Close, Previous lesson, Lesson N of M, Next lesson) is a side-by-side row on every phone now - under 700 tall the count was the More sheet's (was 1); measured on trial b49424381168 *//* RE-PINNED [#554 item 116, Q28]: one foot row of icons (the row under the board folded into it) (was 2) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,
  'short375/lesson-practice':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, one side-by-side row fewer (trial 6542cbe49cf1) *//* RE-PINNED [#555, his q17]: the top row (Close, Previous lesson, Lesson N of M, Next lesson) is a side-by-side row on every phone now - under 700 tall the count was the More sheet's (was 2); measured on trial b49424381168 *//* RE-PINNED [#554 item 116, Q28]: the foot row (Flip, Hints, Try again or Next, then Analyze and More, read as two side-by-side groups); the row under the board went (was 3) *//* #430: was 2, see the note on ROW_PIN */,'short375/puzzles':2/* RE-PINNED batch 18 LY24/PZ9: back to 2 - at 375x568 the count row has no room under the buttons with the board 375 wide, so it goes into the top row (gate 408 TC-LY24s7); measured on trial 56829a66ab0c *//* WAS 3: RE-PINNED batch 18 LY24's short-phone part (his Desk 227 and 230 A): under 700 tall the puzzle's count row is under the buttons too and the top row is Back and the menu, one side-by-side row more (2 -> 3); measured on trial 3cc011b0e900 *//* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 3); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #550 re-keyed: formatting audit FMT-A-02/A-06 (Kunal's pick 12 Nov) - the puzzle header is the standard top row, back and menu side by side (trial d2b943f841ec) */,'short375/pz-solved':2/* RE-PINNED batch 18 LY24/PZ9: back to 2, as short375/puzzles *//* WAS 3: RE-PINNED batch 18 LY24's short-phone part (his Desk 227 and 230 A): under 700 tall the puzzle's count row is under the buttons too and the top row is Back and the menu, one side-by-side row more (2 -> 3); measured on trial 3cc011b0e900 *//* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 3); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #550 re-keyed: formatting audit FMT-A-02/A-06 (Kunal's pick 12 Nov) - the puzzle header is the standard top row, back and menu side by side (trial d2b943f841ec) */,'short375/rev-summary':6/* RE-PINNED batch 18 RV44 (#557 B6, jobs/the-upright-review-summary-puts-the-coachs-take-first-2026-12-20, his pick D): the coach's take is two lines on top and its buttons moved below the grades, so more grade rows (two counts side by side each) are on the first screen; measured on trial 2c1b72091920 *//* RE-PINNED [#554 seat B4 AUD-R09]: was 4, for the same reason as kunal730's 7 -> 6 *//* #550 helper app A (8c22dcb, the summary's grade counts as 44 tap areas): each grade row is 38 tall at a 44 pitch, so fewer rows sit on the first screen and more are under the 44 footer (trial cffb3c64dfd8) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,
  'short375/rev-ply31':2/* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'short375/rev-last-engine':3/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's two buttons, Play it out and Ask why, stand side by side under the sentence and are in view at rest here, a third side-by-side row ('rev-ask-open|rev-playout' in the run's own list); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'short375/rev-why-open':2/* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'short375/rev-more-sheet':3/* RE-PINNED +1 batch 18 RV80 (jobs/share-a-move-or-a-review-as-a-picture-2026-12-23): Copy PGN and Share a picture stand side by side in the More sheet, one side-by-side row more (gate 584 reads the row itself) *//* #550 a21: the more sheet's First / Play / Last row joins the count chips' row (t74) */,
  'short375/rev-best-ply30':3/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's two buttons, the best move and Ask why, stand side by side under the sentence and are in view at rest here, a third side-by-side row ('rev-ask-open|rev-best' in the run's own list); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 a21: the streamlined review - one header row (Back|More) and one toolbar (Previous, Key move, Analyze, Next) where #423 had three side-by-side rows; measured on t74 a0832813a26e */,'short375/lesson-complete':3/* RE-PINNED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): the lesson's top row is the back chevron and the menu now (it was the X and a spacer), one side-by-side row more; measured on trial 8740a5f06918 *//* RE-PINNED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, one side-by-side row fewer (trial 6542cbe49cf1) *//* RE-PINNED [#555, his q17]: the top row (Close, Previous lesson, Lesson N of M, Next lesson) is a side-by-side row on every phone now - under 700 tall the count was the More sheet's (was 2); measured on trial b49424381168 *//* RE-PINNED [#554 item 116, Q28]: the foot row (Flip, Hints, Try again or Next, then Analyze and More, read as two side-by-side groups); the row under the board went (was 3) */,'short375/pz-rankup':0/* RE-PINNED [#555 B2, jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04]: the puzzle board draws no tab bar now, so its row of five tabs is gone (was 1); measured on trial 6c20eb607dd4, the tree before (af4fb08dfbf4) reads the old value *//* #545 */};
// ── #492: THE IDENTITY PIN, AND IT IS THE ANSWER TO AN UPHELD VETO ────────────────────────────────────────────
// COVERED_PIN pins a NUMBER. Antagonist A's veto at #492: a pin of 2 admits ANY second occluded control,
// including a future one at 0% hittable, and stays green - so growing the number is a blank cheque, against an
// assertion whose own text says "an exclusion that grows is coverage lost, and this one can only ever hide a
// defect rather than invent one". The veto was upheld. The gate already computes `coveredList`, so the identity
// is free: where COVERED_LABELS carries an entry, the sorted label set must match EXACTLY, and a DIFFERENT
// second exclusion reddens even though the count is unchanged. That is strictly tighter than the count alone.
// POPULATED ONLY WHERE THIS RUN MEASURED IT. The other 38 entries keep the count pin alone, and the log says so
// rather than implying coverage that was never taken - a half-populated table that reads as complete is the
// frozen-denominator failure (#405) in a new costume.
// ── #545, item (27): THE READABILITY PIN [jobs/signalled-truncation-passes-as-green-2026-09-27]. ─────────────────
// 4a EXCUSES a cut when the clipping box draws an ellipsis (`signalled`), because #387's rule is that nothing is cut
// WITHOUT SAYING SO. That is right for text a player skims and wrong for a name a player has to READ to act: the
// #422 log carried 19 SIGNALLED lines under PASS, among them "Italian Game" painted in 18 of its 80px and an
// opponent's name with 58% of it hidden - Kunal's own three label truncations of 23-24 Sep, measured to the
// hundredth and passed. So a signalled cut must also paint at least READ_MIN of its string (clientWidth over
// scrollWidth of the clipping box); below that it is RED unless pinned here, by (geometry, screen) and by the exact
// text, client and scroll, so a pin that moves in EITHER direction is red and a fix has to retire it by hand.
// READ_MIN = 0.5 IS THIS BUILD'S CHOICE, NOT AN AGREED NUMBER: the job's own pass condition says "the agreed
// threshold" and none has been agreed. Half is the line below which the hidden part outweighs the visible one. It
// is named on the job as owed to the orchestrator; changing it is a one-line edit plus a re-pin.
// The pins are what the #545 sweep measured on app.js 049b41dfb6f1, and each is a live defect owned by
// jobs/labels-truncate-in-shared-rows-2026-09-24: the long opponent name in the Review player bar at 320 and at
// 375x568 (82 of 198px, on the five Review screens that show the bars; the summary overlay covers them), and the
// lesson title on the demo at 320 (18 of 80px). SELF-CAUGHT: the first table was read off the SIGNALLED notes by
// position and was one screen out (it pinned rev-summary and doubled rev-more-sheet); this one is the assertion's
// own payload from its first run, which names its screen. Every other signalled cut in the
// sweep paints at least 0.80 of its text (the Home coach line, 193 of 240px) and is reported, not pinned.
const READ_MIN=0.5;
const READ_PIN_GEOS=['se','kunal730','short375'];
const DUKE=['DukeKarlCountIsouard99',82,198];
const OPERA_BLACK_LONG=process.env.CT_INV_OPERA_BLACK!==undefined?process.env.CT_INV_OPERA_BLACK:'Duke Karl of Brunswick / Count Isouard';   /* #553 B2: see TC-INV-04c's member at kunal730, at the walk; CT_INV_OPERA_BLACK='' is its control (the default name) */
/* #554 B5 AUD-R05 (jobs/the-review-top-player-name-is-cut-while-its-bar-has-room-aud-r05-2026-12-01): short375 joins kunal730. The Review
   rating moved to the captured-pieces line, so at 375x568 the default 'DukeKarlCountIsouard99' now prints whole and that geometry had NO
   signalled cut left - TC-INV-04c's non-empty-population check went red there (531/1 on trial 930b0781b021, signalledMeasured 0 on every
   screen). The long pasted name is still cut there (219 of 309, 0.71, readable), so it is the member again. */
const OPERA_BLACK_AT={kunal730:OPERA_BLACK_LONG,short375:OPERA_BLACK_LONG};
const READ_PIN={
  /* 'se/lesson-demo':[['Italian Game',18,80]] RETIRED at #549 item (100) [jobs/labels-truncate-in-shared-rows-2026-09-24; Amber:
     flags/amber-549-lesson-name-own-line]: the lesson name left the footer's control row for its own line at the top of the moves
     panel, where it paints all of itself at every width (gate 11 TC-R152), so the 18-of-80px cut this pin froze no longer exists and
     the pin went red as "missing" - a fix retiring its pin by hand, as the comment above says it must. */
  /* the ten DUKE pins RETIRED at #550 (formatting audit FMT-B-03, Kunal's pick 12 Nov): on a short phone the Review player bar's back and ⋯
     became the standard 44x44 corners and the decorative avatar left that bar, so the name paints 0.55 of itself (82 of 198 visible, was 62) -
     readable by this file's own READ_MIN, and the pins went red as 'missing', a fix retiring its pins by hand. DUKE stays defined for history. */
};
// ── INVARIANT 1, ASSERTED AT LAST [#545, item (41); jobs/invariant-1-tap-targets]. ─────────────────────────────────────
// The commission (flags/build-the-invariant-gate, Kunal, 2026-09-15) asked for four invariants; #423 landed 2 and 3 and left
// 1 REPORTED, because the 90 undersized controls it found were a mixed POPULATION and pinning them blind would freeze the
// population into the suite (#395). THE POPULATION IS NOW SETTLED, DELIBERATELY, AND EACH CLASS IS NAMED:
//   (b) EXCLUDED - move-strip tokens (a <span> inside a <span>, the SAN text in the horizontally scrolling move strip: a
//       44px rule over move text would demand 44px-tall moves), and the summary table's count cells (a label that is a
//       bare number in a 56-wide cell). These are tappable, and they are not buttons in the sense the rule was written for.
//   (c) NONE IN TODAY'S LISTS - the cursor:pointer headers the job names ('CHESS TRAINER', 'Game review') are measured as
//       OCCLUDED by invariant 2's own walk, so they never reach this list. If one ever does, it shows up as an extra and
//       this assertion goes red and names it, which is the moment to decide it.
//   (a) PINNED - everything else, INCLUDING the rev-sheet category rows ('blunders >' 104.8x27): full-width rows a player
//       taps to filter, which is exactly a tap target, so they are pinned as real undersized controls and NOT excused.
// The pin is the exact set of "label WxH" keys per geometry, measured identically on four gate 26 runs at #545 over
// 049b41dfb6f1 (two of them on control bundles that do not touch these controls). A control fixed to >= 44x44 drops out
// of the list and reddens its pin (missing), so a fix must retire it by hand; a NEW undersized control is an extra and
// reddens. Rect precision is the key's own 0.1px rounding, tighter than the job's 0.6px.
// #548 item (160): "1 blunders › 104.8x27" RE-PINNED to "1 blunder › 97.3x27" at se, kunal730 and short375 - the review sheet's count chips
// now agree with their count (jobs/auditor-547-p2-findings-2026-11-03, p2_plurals). Measured on the #548 trial; the control is still undersized and still pinned.
// #548 item (92) RE-PINNED from gate 26's own report on the #548 trial: Home and Menu left the top player bar (34x30) for the top row
// (44x40 - 44 wide, under 44 tall, so still population (a)); at se and short375 the boards are wider, so the play control buttons are too.
// #548 item (114) ADDED, not re-pinned: the Review engine line became a tap target (it opens the plain-words reading of the line),
// and it is 20px tall because its row is a reserved 20px slot inside rev-why's fixed height - growing it costs the board. So it is a NEW
// undersized control, pinned here deliberately and stated in the job's outcome as an open size question for Kunal, not hidden. The
// rev-more-sheet occluded counts below rise by exactly this one control (15->16 se, 17->18 kunal730 and short375): the sheet covers it.
// #549 item (68) RETIRED, not re-pinned: the review transport row's four controls (First move, Auto-play, Last move, Next key moment)
// were 42px tall at se, kunal730 and short375; jobs/transport-row-icon-only raised them to 44x44 (and took the chrome off), so they leave
// population (a). Measured on the #549 trial ec4bcdbf1098, where gate 26 named exactly these 12 keys as missing and nothing as extra.
// #550 cg6 FMT-B-06 RETIRED, not re-pinned: the review sheet's four count chips ('1 blunder ›' 97.3x27, '2 inaccuracies ›' 129.6x27, '3 brilliant ›'
// 96.5x27, '3 great ›' 80.8x27) are 44 tall, so they leave population (a) at se, kunal730 and short375 - measured on trial e5f06132dab0, where gate 26
// named exactly these 12 keys as missing and nothing as extra.
// #550 H01: 'home-look 199.9x30' left kunal730's pin - the compact Home's Look button is 44px tall (it was a 30px pill), so it is no longer an undersized control.
// #555 B2 (landing blocker 2): each geometry's set gains the move strip's two tap bands (de5ab906), 254x3 at se, 309x5 at kunal730, 309x3 at short375 - real
// clickables under 44 that forward a tap to the nearest move, PINNED as class (a) (not excused as (b)), so a change to their size is red. Measured on the head's trial 5448f5457b79.
/* RE-PINNED batch 17 LY20 (his q6 = Desk 202 A, pick A): short375's thin Review row is seven at 44.7x32 with Flip board (was six at 52.5x32) */
const SMALL_PIN={"kunal761":["strip-tapband-bottom 309x5","strip-tapband-top 309x5","Your opponent's blunder. It allows 331x33.8","Engine line - tap for what each mo 331x20","The only good move. It threatens m 331x33.8", "Two-rook ladder: what it means 133.8x21"/* RE-PINNED batch 18, the last round of #557 (B63): the sentence says why the move is the only good one */ /* RE-PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): the explanation and the engine's line stand in the white bubble now, 331 wide where the dark sheet's stood 337. The bubble is as wide as the sheet was, 8 from each edge of the screen (359). The sheet took 1 of border and 10 of padding off each side (359 - 22 = 337); the bubble's text starts 14 in and stops 14 short of the bubble's right edge - 4 of padding and the 10 that the part which scrolls keeps clear at its right - so 359 - 14 - 4 - 10 = 331. Read on the page at kunal761 (probe on trial 4d40ebb7b586): bubble 359, padding 4px 4px 3px 14px, its scroller 341 with padding-right 10px, the text 331; AND THE WORDS, which are RV71's (jobs/pasted-games-keep-everything-he-pastes-and-say-what-they-cannot-2026-12-23: a pasted game that an account's list holds is that account's game): the seeded account holds the Opera Game, so the pasted one is his game as White here and 15...Nxd7 reads 'Your opponent's blunder. It allows...' where it read 'Black's blunder. It allows mate in...'. At kunal730 and short375 the game is pasted under another Black name (OPERA_BLACK_AT), is no account's, and keeps 'Black's'; measured with the review driver pressing the bubble's button itself (gradeTap), CT_INV_GEOS=kunal761 on trial db1385b2569f. Was: "Black’s blunder. It allows mate in 337x33.8", "Engine line - tap for what each mo 337x20", "The only good move. More about thi 337x16.9" *//* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "Play this move out and see what it 53.8x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Play it out, beside Ask why), 44 tall, so it left the undersized population; measured with the review driver pressing the bubble's button itself (gradeTap), CT_INV_GEOS=kunal761 on trial db1385b2569f *//* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "rev-best 98.5x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Best and the move, beside Ask why), 44 tall, so it left the undersized population; measured with the review driver pressing the bubble's button itself (gradeTap), CT_INV_GEOS=kunal761 on trial db1385b2569f */ /* RETIRED [#555 B2 job 34, his q24 A]: "Line 1: knight takes b8, mate in 1 369x27" - on the graph's Full setting (the default) the three line cards share one 44 row at 761, so the first card is no longer under 44 (gate 306 TC-R538a, gate 350-review-line-cards-one-row-on-full TC-R555lc2) */],"se": ["strip-tapband-bottom 254x3", "strip-tapband-top 254x3", "Back 44x30", "Menu and settings 44x30" /* PINNED batch 18 LY24 (q3 answered, his B): the menu beside More in the short phone's top player bar, the same 44x30 box as Back with the same ct-hitdn 44 tap area (trial 4c69376a2ba9) */, "Engine line - tap for what each mo 276x20", "The only good move. It threatens m 276x33.8"/* RE-PINNED batch 18, the last round of #557 (B63): the sentence says why the move is the only good one */ /* RE-PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): the explanation and the engine's line stand in the white bubble now, 276 wide where the dark sheet's stood 282. The bubble is as wide as the sheet was, 8 from each edge of the screen (304). The sheet took 1 of border and 10 of padding off each side (304 - 22 = 282); the bubble's text starts 14 in and stops 14 short of the bubble's right edge - 4 of padding and the 10 that the part which scrolls keeps clear at its right - so 304 - 14 - 4 - 10 = 276. Read on the page at 320x568 (probe on trial 4d40ebb7b586): bubble 304, padding 4px 4px 3px 14px, its scroller 286 with padding-right 10px, the text 276; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf). Was: "Engine line - tap for what each mo 282x20", "The only good move. More about thi 282x16.9" */ /* RE-PINNED [#554 card 100, his q19 C]: the engine line and the explanation are drawn in the grade sheet (left/right 8, padding 10), narrower than the band; at 375 the explanation shows whole in the sheet (two lines, the 33.8 of a longer one); measured on trial 6c1b46a03cf8 */, "More 44x30" /* batch 13: the one-line explanation of a short phone, a tap on it opens the whole text (jobs/short-upright-boards-sized-to-height-2026-11-12) */ /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "Play this move out and see what it 41.8x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Play it out, beside Ask why), 44 tall, so it left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ /* #553 re-pinned with card 87 (his Q14 pick A, 84932825): the why chip lost its play sign, 14.5px narrower; measured on e15a2321 */ /* RE-PINNED [#554 seat B4 AUD-R09]: "Sharpen with puzzles 138.1x28" and "Train this opening 119x28" retired - the coach chips draw 44 now (gate 308) */ /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "rev-best 60.2x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Best and the move, beside Ask why), 44 tall, so it left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ /* RE-PINNED [#554 item 84, his q2 pick A]: the best chip prints its move with the piece icon (1em) in place of the letter, 2px wider; measured on trial 86f07e8832f3 */], "kunal730": ["strip-tapband-bottom 309x5", "strip-tapband-top 309x5", /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "Black’s blunder. It allows mate in 337x33.8" - the two lines of the sentence are 44 tall at 375x730, where the bubble's text is 16 on lines of 22 (they were 33.8 in the dark sheet), so the line left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ "Engine line - tap for what each mo 331x20", "Two-rook ladder: what it means 133.8x21"/* RE-PINNED batch 18, the last round of #557 (B63): the sentence says why the move is the only good one */ /* RE-PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): the explanation and the engine's line stand in the white bubble now, 331 wide where the dark sheet's stood 337. The bubble is as wide as the sheet was, 8 from each edge of the screen (359). The sheet took 1 of border and 10 of padding off each side (359 - 22 = 337); the bubble's text starts 14 in and stops 14 short of the bubble's right edge - 4 of padding and the 10 that the part which scrolls keeps clear at its right - so 359 - 14 - 4 - 10 = 331. Read on the page at kunal761 (probe on trial 4d40ebb7b586): bubble 359, padding 4px 4px 3px 14px, its scroller 341 with padding-right 10px, the text 331; at 375x730 the bubble has 190 or more of room under the board, so its text is 16 on lines of 22: the one line of 'The only good move.' is 22 tall (was 16.9); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf). Was: "Engine line - tap for what each mo 337x20", "The only good move. More about thi 337x16.9" */ /* RE-PINNED [#554 card 100, his q19 C]: the engine line and the explanation are drawn in the grade sheet (left/right 8, padding 10), narrower than the band; at 375 the explanation shows whole in the sheet (two lines, the 33.8 of a longer one); measured on trial 6c1b46a03cf8 */ /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "Play this move out and see what it 53.8x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Play it out, beside Ask why), 44 tall, so it left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ /* #553 re-pinned with card 87 (his Q14 pick A, 84932825): the why chip lost its play sign, 14.5px narrower; measured on e15a2321 */ /* RE-PINNED [#554 seat B4 AUD-R09]: "Sharpen with puzzles 138.1x28" and "Train this opening 119x28" retired - the coach chips draw 44 now (gate 308) */ /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "rev-best 98.5x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Best and the move, beside Ask why), 44 tall, so it left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ /* RE-PINNED [#554 item 84, his q2 pick A]: the best chip prints its move with the piece icon (1em) in place of the letter, 2px wider; measured on trial 86f07e8832f3 */ /* RETIRED [#553 B2, Q13's Home fit; Amber: flags/amber-553-home-phone-fit-and-spread]: "🎓 New to chess? Lock in the endga 351x39" - the coach line is 44pt on a phone at every Home scale now (minHeight 44/scale), so it left the undersized population; under the scale alone it had read 33.3 at se and short375 and 37.2 here */], "short375": ["strip-tapband-bottom 309x3", "strip-tapband-top 309x3", "Analyze this position 44.7x32", "Back 44x30", "Menu and settings 44x30" /* PINNED batch 18 LY24 (q3 answered): the menu beside More in the short phone's top bar, Back's box and tap area */, "Black's blunder. It allows mate in 331x33.8", "Engine line - tap for what each mo 331x20", "The only good move. It threatens m 331x33.8"/* RE-PINNED batch 18, the last round of #557 (B63): the sentence says why the move is the only good one */ /* RE-PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): the explanation and the engine's line stand in the white bubble now, 331 wide where the dark sheet's stood 337. The bubble is as wide as the sheet was, 8 from each edge of the screen (359). The sheet took 1 of border and 10 of padding off each side (359 - 22 = 337); the bubble's text starts 14 in and stops 14 short of the bubble's right edge - 4 of padding and the 10 that the part which scrolls keeps clear at its right - so 359 - 14 - 4 - 10 = 331. Read on the page at kunal761 (probe on trial 4d40ebb7b586): bubble 359, padding 4px 4px 3px 14px, its scroller 341 with padding-right 10px, the text 331; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf). Was: "Black’s blunder. It allows mate in 337x33.8", "Engine line - tap for what each mo 337x20", "The only good move. More about thi 337x16.9" */ /* RE-PINNED [#554 card 100, his q19 C]: the engine line and the explanation are drawn in the grade sheet (left/right 8, padding 10), narrower than the band; at 375 the explanation shows whole in the sheet (two lines, the 33.8 of a longer one); measured on trial 6c1b46a03cf8 */, "First move 44.7x32","Flip board 44.7x32", "Last move 44.7x32", "More 44x30", "Next key moment (11) 44.7x32", "Next move 44.7x32", "Previous move 44.7x32" /* RE-PINNED [#554 item 115, his Q26 and FB-08: SIX buttons on the thin row (First and Last added), each 52.5 wide and 32 tall at 375x568 (they were four, 77.5/88/88/77.5); and the key-moment count in its name reads 11 where the pin had 9 (not bisected: the 64 MB re-grade, item 107, is the likely cause), measured on trial 8ecf5c409eba] */ /* #553 B3, PINNED WITH HIS PICK: Desk card 74, his pick C (run-answers orchestrator-B14-Q2-2026-11-24, "Update the tests that pin the row and the board width in the same commit"), built at 3731c1f9 (Amber: flags/amber-553-review-thin-row-small-phone): on a small phone whose tightest rows leave the board short, the Review button row thins from 44 to 32 as revFit's last step, so at 375x568 its four buttons measure 77.5, 88, 88, 77.5 wide and 32 tall. Measured: 04b0e099 green, 3731c1f9 exactly these four extra. short375 only. */ /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "Play this move out and see what it 53.8x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Play it out, beside Ask why), 44 tall, so it left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ /* RE-PINNED [#554, measured: on main 939d00d3 short375 rev-best-ply30 reads "15… Nxd7 ?? Qxd7 ›", on #554's tree "15… Nxd7 ?? Blunder best Qxd7 ›" in the same 369 line (which commit of this batch gave the line its words was not bisected; its Review fit changes, items 1-2, are the likely one); was 41.8x23 */ /* #553 re-pinned with card 87 (his Q14 pick A, 84932825): the why chip lost its play sign, 14.5px narrower; measured on e15a2321 */ /* RE-PINNED [#554 seat B4 AUD-R09]: "Sharpen with puzzles 138.1x28" and "Train this opening 119x28" retired - the coach chips draw 44 now (gate 308) */ /* RETIRED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274): "rev-best 98.5x23" - the chip stood in the dark sheet's first line, 23 tall; it is one of the white bubble's two buttons now (Best and the move, beside Ask why), 44 tall, so it left the undersized population; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf) */ /* RE-PINNED [#554 item 84, his q2 pick A]: the best chip prints its move with the piece icon (1em) in place of the letter, 2px wider; measured on trial 86f07e8832f3 */ /* RE-PINNED [#554, same cause: the chip reads "best Qxd7 ›" where main reads "Qxd7 ›"; was 58.2x23] */]};   /* #550 re-keyed: formatting audit FMT-A-11/A-08/A-02 (Kunal's pick 12 Nov) - the five tabs are 44 tall (were 43), the puzzle back is the 44x44 corner (was Roadmap 38.1x44 at 320), Home's New to chess line is 351 wide in the 12 gutter (was 339); trial d2b943f841ec */   // #550 a21 + items (17)/(20): re-pinned on t74 a0832813a26e - the toolbar's Analyze, Previous and Next are 44 tall now (gone from the set), the summary chips read 3 brilliant / 3 great, the engine line is wider in the streamlined row   /* #550 short upright (BSA-P-27): Pass and Play's toolbar at 320x568 and 375x568 now spans the full-width board, so its nine sub-44 buttons (Back, Flip, Hint, More, Moves, Review at 39.2-41 wide) are 44 or more and their pins are retired */   /* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold; the corner buttons (Back, Home, Menu, More) left this set: all 44x44 */   /* #550 helper app A, FMT-B-03 follow-up: 'Back 44x30' and 'More 44x30' PINNED at se and short375 - under 640 tall the Review top bar is 32, so its corners draw 30 tall inside it (they were 44 drawn from y-4, with the eval bar painting over their last 5px); their TAP area is 44x44 by a ::after, which this box-based list cannot see and gate 144 TC-R220f asserts by hit-testing at 320x568 (trial 92b13a5b8746) */
const smallExcluded=(k,p)=>/span>span$/.test(p)||/^\d+ \d/.test(k);
const INV15=new Set([]);   /* RETIRED [#554 card 100, his q19 C]: on an upright phone the explanation line is no longer in the band - it is drawn whole in the grade sheet (the why chip, or a tap on the current move), so there is no band line under rev-row1 to identify or reach; the sheet's own reading is gate 306 TC-R538b. WAS the eight (geometry, screen) pairs at se and short375 */ // TC-INV-15, batch 13 #552
const COVERED_LABELS={/* #550 a21: was 'kunal730/rev-why-open':['Bxb5+!','c6'] - nothing there is occluded since the streamlined review */};
const COVERED_PIN={
  /* #555 B2, part (e): his phone, from the same kunal761 walk (occluded at rest; no REACH_PIN entry here, so the count is the occluded count) - rev-summary
     15 (17 occluded at rest, 2 of them grade cells the summary's own y scroller brings on screen: REACH_ALL_PIN), rev-best-ply30 3 (4 at rest, the strip's
     last move Nxb8 half under the why chip, reachable by the strip's x scroller: REACH_ALL_PIN, as kunal730) */
  'kunal761/home':8/* RE-PINNED +1 batch 18 LS45 (jobs/great-games-the-screen-and-six-classics-2026-12-24, his yes to question 311: the door Great games stands beside Read chess notation on Discover): one more control under Home's layer, by that count, not yet read in a run *//* RE-PINNED +1 batch 18 LS31 (jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23, his pick A on question 277: First steps stands beside Read chess notation on Discover): one more control under Home's layer, as HM10's tile was; by that count, not yet read in a run *//* RE-PINNED +1 batch 18 HM10 (jobs/the-coach-shows-its-three-free-looks-2026-12-23, his pick B on Desk question 255: Read chess notation gets its own tile on Discover): Discover is the screen mounted behind Home, so its fifth tile is one more control under Home's layer - the run names the six: the menu, the four tiles there were and 'Read chess notation Squares, piece...'; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red */,'kunal761/play-captures':0,'kunal761/play-gameover':0,'kunal761/lesson-demo':0,'kunal761/lesson-practice':0,'kunal761/lesson-complete':0,
  'kunal761/puzzles':0,'kunal761/pz-solved':0,'kunal761/rev-summary':16/* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay */,'kunal761/rev-ply31':0,'kunal761/rev-last-engine':0,'kunal761/rev-why-open':3,
  'kunal761/rev-more-sheet':22/* RE-PINNED +1 batch 18 LY24 (q3 answered, his B): the menu beside More in the review header is one more control under the More sheet (trial 4c69376a2ba9) *//* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay */,'kunal761/rev-best-ply30':3,'kunal761/pz-rankup':12/* RE-PINNED +1 batch 18 LY26 (jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20): what the app says of the solved puzzle stands in the white bubble on the board's edge, and the bubble's cross (Close, 44x44) is one more control under the RANK UP layer - the run names the twelve; at 320x568 and 375x568 the count stayed 12, the cross in the place of the solve box's own control; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay */,
  'se/home':8/* RE-PINNED +1 batch 18 LS45 (jobs/great-games-the-screen-and-six-classics-2026-12-24, his yes to question 311: the door Great games stands beside Read chess notation on Discover): one more control under Home's layer, by that count, not yet read in a run *//* RE-PINNED +1 batch 18 LS31 (jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23, his pick A on question 277: First steps stands beside Read chess notation on Discover): one more control under Home's layer, as HM10's tile was; by that count, not yet read in a run *//* RE-PINNED +1 batch 18 HM10 (jobs/the-coach-shows-its-three-free-looks-2026-12-23, his pick B on Desk question 255: Read chess notation gets its own tile on Discover): Discover is the screen mounted behind Home, so its fifth tile is one more control under Home's layer - the run names the six: the menu, the four tiles there were and 'Read chess notation Squares, piece...'; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,'se/play-captures':0,'se/play-gameover':0,'se/lesson-demo':0,'se/lesson-practice':0,
  'se/puzzles':0,'se/pz-solved':0,'se/rev-summary':24/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 18; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 115, his Q26 and FB-08: the review row is six icons (First and Last added), so the summary and the more sheet each cover the extra buttons under them; measured on trial 8ecf5c409eba] *//* #553 B3 [jobs/441-...-2026-09-30]: 20 -> 16, the count is now the occluded controls a finger CANNOT reach - the 4 grade cells TC-INV-13 proves reachable come off it (see the COVERED_PIN assertion). WAS 20:  RE-PINNED [batch 13 red repair; 25e4729a, job 3 Desk q9 (Kunal's answer: the summary bubble points at the count tiles and the toughest moment)]: two more grade cells (a 3 and a 0) under the pinned footer, 20, WAS 18; measured on 25e4729a (trial f36f6b62183f) and on the head 6e02e303 (trial 0075dfcc49e3) at se; 25e4729a^1 (trial dfaa54df1ba8) reads the old value */ /* batch 13 (A): the summary's Coach's take names its toughest moment and what it lost (HEX-R-07, coachWorst, c71cd95e) - one more line, 133 to 151px, so the grade table sits 18px lower and different grade rows straddle the pinned footer and the screen's bottom edge; see CONTROL-RECORD (A) *//* was 20: the Best row's two cells left the footer for below the screen */ /* #550 helper app A (8c22dcb, the summary's grade counts as 44 tap areas): each grade row is 38 tall at a 44 pitch, so fewer rows sit on the first screen and more are under the 44 footer (trial cffb3c64dfd8) *//* #550 FMT-B-05/B-07: a 44 footer covers two fewer grade chips (trial d2b943f841ec) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) *//* #550: two fewer behind the summary (its coach chips now 44 tall above the sheet, t74) */,'se/rev-ply31':0/* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'se/rev-last-engine':6/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 1, 1 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 0 */,
  'se/rev-why-open':11/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 1, 1 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 0 */,'se/rev-more-sheet':20/* RE-PINNED +1 batch 18 LY24 (q3 answered): the menu beside More in the top player's bar is one more control under the More sheet *//* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 16; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 115, his Q26 and FB-08: the review row is six icons (First and Last added), so the summary and the more sheet each cover the extra buttons under them; measured on trial 8ecf5c409eba] *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 13 *//* #550 a21: three fewer controls behind the more sheet (the old transport row is gone from the board's foot, t74) */,'se/rev-best-ply30':10/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 1, 1 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 0 *//* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'se/lesson-complete':0,'se/pz-rankup':12/* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED [#555 B2 seat 4, jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04 and part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18]: the count 'Puzzle N of M' is a control now (a tap opens the number box) and it is in the top row on every upright phone: the count is one more control under the RANK UP card; WAS 10 *//* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the RANK UP card covers the two puzzle triangles too (in the top row on a short phone, the count row on a tall one), WAS 8; measured on trial 1e832df44ad6 *//* RE-PINNED [#554 n79, amber-554-puzzle-row-always-five]: was 5; the solved puzzle under the rank-up layer keeps Hint, Show move and Reset in its row (they were dropped when solved), so three more controls sit under the layer - measured on trial a70f058b866b *//* #550 FMT-A-02: the puzzle top row's menu is under the RANK UP card too (trial d2b943f841ec) *//* #550 a42 (lead, after the formatting merge): the fourth exclusion is the solve explanation's overlay (pz-overlay), which the rank-up celebration covers as it covers Roadmap, Previous and Next - read on the merged bundle fb5726af. Before that: #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) *//* #550 HEX-T-05: the solve line is now read from the puzzle (longer), so at 320x568 the verdict box shows its 'Show the rest' chip, and on rank-up the celebration covers it like the other three - measured: hit DIV inside pz-celebrate *//* #545 */,
  'kunal730/home':8/* RE-PINNED +1 batch 18 LS45 (jobs/great-games-the-screen-and-six-classics-2026-12-24, his yes to question 311: the door Great games stands beside Read chess notation on Discover): one more control under Home's layer, by that count, not yet read in a run *//* RE-PINNED +1 batch 18 LS31 (jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23, his pick A on question 277: First steps stands beside Read chess notation on Discover): one more control under Home's layer, as HM10's tile was; by that count, not yet read in a run *//* RE-PINNED +1 batch 18 HM10 (jobs/the-coach-shows-its-three-free-looks-2026-12-23, his pick B on Desk question 255: Read chess notation gets its own tile on Discover): Discover is the screen mounted behind Home, so its fifth tile is one more control under Home's layer - the run names the six: the menu, the four tiles there were and 'Read chess notation Squares, piece...'; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,'kunal730/play-captures':0,'kunal730/play-gameover':0,'kunal730/lesson-demo':0,
  'kunal730/lesson-practice':0,'kunal730/puzzles':0,'kunal730/pz-solved':0,'kunal730/rev-summary':26/* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 19; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 23, 4 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [#554 item 115, his Q26 and FB-08: the review row is six icons (First and Last added), so the summary and the more sheet each cover the extra buttons under them; measured on trial 8ecf5c409eba] *//* batch 13 (A): the summary's Coach's take names its toughest moment and what it lost (HEX-R-07, coachWorst, c71cd95e) - one more line, 133 to 151px, so the grade table sits 18px lower and different grade rows straddle the pinned footer and the screen's bottom edge; see CONTROL-RECORD (A) *//* was 19: the Good row's 1 and 1 (centre 667 against the footer's top at 665) went under the footer */ /* #550 helper app A (8c22dcb, the summary's grade counts as 44 tap areas): each grade row is 38 tall at a 44 pitch, so fewer rows sit on the first screen and more are under the 44 footer (trial cffb3c64dfd8) *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) *//* #550: two fewer behind the summary (its coach chips now 44 tall above the sheet, t74) */,
  'kunal730/rev-ply31':0,'kunal730/rev-last-engine':7/* RE-PINNED batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the bubble's top is one tail under the board and at 375x730 the move strip is the row under the board, so the bubble stands over the whole strip where the dark sheet's top (521) stood under the chips' middles: the strip's last four moves (Nxd7??, Qb8+!!, Nxb8, Rd8#!), its two tap bands and the why chip each hit-test to the bubble now; its cross closes it, and Previous and Next still step under it; WAS 1 (strip-tapband-bottom alone); measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* RE-PINNED [#555 B2 seat B2, the series' kunal730 reds; bisected to 8285177f (job 37, Review's Ask why): the grade sheet gained its 44-tall Ask why button (rev-ask-open, +50 with the gap), and the sheet is fixed to the foot (bottom 64) and sized to what it holds, so at 375x730 - where the tall fit does not take and the strip sits under the board (501-541) - its top rose from 544-571 to 494-521 and it now lies over the move strip, as it does at short375. Every control below hit-tests to an element INSIDE rev-grade-sheet; the line cards are not under the strip (cards 543-587, tap band ends 541). The sheet over what is under it, by design (non-modal, closed by its cross, which sits on the why chip's place). aa127483 (the tree before 8285177f) reads the old value; measured on trials 898779c6f601 (8285177f) and b90b522799a4 (38cd2772)]: WAS 0; the one is strip-tapband-bottom (309x5, under the sheet's move line; the chips' centres at 519 are 2 above the sheet's top at 521) *//* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'kunal730/rev-why-open':12/* RE-PINNED +1 batch 18 RV64 (jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23, his A on question 274: upright, why opens in the white bubble under the board): the twelfth is strip-tapband-top - the bubble's top is over the strip's upper tap band too, which the dark sheet's top stood under; the other eleven are the eleven named below; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* RE-PINNED [#555 B2 seat B2, the series' kunal730 reds; bisected to 8285177f (job 37, Review's Ask why): the grade sheet gained its 44-tall Ask why button (rev-ask-open, +50 with the gap), and the sheet is fixed to the foot (bottom 64) and sized to what it holds, so at 375x730 - where the tall fit does not take and the strip sits under the board (501-541) - its top rose from 544-571 to 494-521 and it now lies over the move strip, as it does at short375. Every control below hit-tests to an element INSIDE rev-grade-sheet; the line cards are not under the strip (cards 543-587, tap band ends 541). The sheet over what is under it, by design (non-modal, closed by its cross, which sits on the why chip's place). aa127483 (the tree before 8285177f) reads the old value; measured on trials 898779c6f601 (8285177f) and b90b522799a4 (38cd2772)]: WAS 3; the eleven are the strip's Bc4, Nf6?!, Qb3!, Qe7, Nc3, c6 and strip-tapband-bottom (under rev-move-line), the why chip 'This move: its grade and why' (under rev-grade-close, the sheet's cross in its place), and the three line cards Line 1/2/3 (under rev-why's text) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'kunal730/rev-more-sheet':22/* RE-PINNED +1 batch 18 LY24 (q3 answered, his B): the menu beside More in the review header is one more control under the More sheet (trial 4c69376a2ba9) *//* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 16; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 115, his Q26 and FB-08: the review row is six icons (First and Last added), so the summary and the more sheet each cover the extra buttons under them; measured on trial 8ecf5c409eba] *//* #550 a21: three fewer controls behind the more sheet (the old transport row is gone from the board's foot, t74) */,
  'kunal730/rev-best-ply30':11/* RE-PINNED [#555 B2 seat B2, the series' kunal730 reds; bisected to 8285177f (job 37, Review's Ask why): the grade sheet gained its 44-tall Ask why button (rev-ask-open, +50 with the gap), and the sheet is fixed to the foot (bottom 64) and sized to what it holds, so at 375x730 - where the tall fit does not take and the strip sits under the board (501-541) - its top rose from 544-571 to 494-521 and it now lies over the move strip, as it does at short375. Every control below hit-tests to an element INSIDE rev-grade-sheet; the line cards are not under the strip (cards 543-587, tap band ends 541). The sheet over what is under it, by design (non-modal, closed by its cross, which sits on the why chip's place). aa127483 (the tree before 8285177f) reads the old value; measured on trials 898779c6f601 (8285177f) and b90b522799a4 (38cd2772)]: WAS 3 (+1 reachable); the eleven are the strip's Qe6, Bxd7+, Nxd7??, Qb8+!!, Nxb8 (Nxb8 under rev-grade-close now, so the strip's x scroller no longer brings it out: TC-INV-16's entry is retired), strip-tapband-top and -bottom, the why chip (under rev-grade-close), and the three line cards Line 1/2/3 (under rev-why-txt) *//* RE-PINNED [#555 B3, jobs/the-move-sheet-close-x-goes-on-its-header-line-2026-12-04, his words 4 Dec]: the grade sheet lost its X's row of its own and is 28-36 shorter, so at 15...Nxd7 it no longer covers the strip: the three left are Nxb8 (half under the why chip at rest, reached by the strip's own x scroller - REACH_ALL_PIN, so not counted here) and the three line cards under the sheet; WAS 9; measured on trial c67a8f403a60 *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'kunal730/lesson-complete':0,'kunal730/pz-rankup':12/* RE-PINNED +1 batch 18 LY26 (jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20): what the app says of the solved puzzle stands in the white bubble on the board's edge, and the bubble's cross (Close, 44x44) is one more control under the RANK UP layer - the run names the twelve; at 320x568 and 375x568 the count stayed 12, the cross in the place of the solve box's own control; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED [#555 B2 seat 4, jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04 and part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18]: the count 'Puzzle N of M' is a control now (a tap opens the number box) and it is in the top row on every upright phone: the count is one more control under the RANK UP card; WAS 9 *//* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the RANK UP card covers the two puzzle triangles too (in the top row on a short phone, the count row on a tall one), WAS 7; measured on trial 1e832df44ad6 *//* RE-PINNED [#554 n79, amber-554-puzzle-row-always-five]: was 4; the solved puzzle under the rank-up layer keeps Hint, Show move and Reset in its row (they were dropped when solved), so three more controls sit under the layer - measured on trial a70f058b866b *//* #550 FMT-A-02: the menu under the RANK UP card *//* #545 */,
  'short375/home':8/* RE-PINNED +1 batch 18 LS45 (jobs/great-games-the-screen-and-six-classics-2026-12-24, his yes to question 311: the door Great games stands beside Read chess notation on Discover): one more control under Home's layer, by that count, not yet read in a run *//* RE-PINNED +1 batch 18 LS31 (jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23, his pick A on question 277: First steps stands beside Read chess notation on Discover): one more control under Home's layer, as HM10's tile was; by that count, not yet read in a run *//* RE-PINNED +1 batch 18 HM10 (jobs/the-coach-shows-its-three-free-looks-2026-12-23, his pick B on Desk question 255: Read chess notation gets its own tile on Discover): Discover is the screen mounted behind Home, so its fifth tile is one more control under Home's layer - the run names the six: the menu, the four tiles there were and 'Read chess notation Squares, piece...'; measured on the tree with RV64, c3d44714 (the lead's round, bundle b9fbddbd7caf), where the pin as it stood was red *//* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) */,'short375/play-captures':0,'short375/play-gameover':0,'short375/lesson-demo':0,
  'short375/lesson-practice':0,'short375/puzzles':0,'short375/pz-solved':0,'short375/rev-summary':26/* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 19; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 21, 2 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [#554 item 115, his Q26 and FB-08: the review row is six icons (First and Last added), so the summary and the more sheet each cover the extra buttons under them; measured on trial 8ecf5c409eba] *//* batch 13 (A): the summary's Coach's take names its toughest moment and what it lost (HEX-R-07, coachWorst, c71cd95e) - one more line, 133 to 151px, so the grade table sits 18px lower and different grade rows straddle the pinned footer and the screen's bottom edge; see CONTROL-RECORD (A) *//* was 21 */ /* #550 re-keyed: formatting audit FMT-A-02/A-05/B-03, Kunal's pick 12 Nov (one top row; X left and one ⋯ in the lesson bar; a42 short-phone fold) *//* #550: two fewer behind the summary (its coach chips now 44 tall above the sheet, t74) */,
  'short375/rev-ply31':0/* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'short375/rev-last-engine':7/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 1, 1 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 0 */,'short375/rev-why-open':12/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 1, 1 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 0 */,'short375/rev-more-sheet':22/* RE-PINNED +1 batch 18 LY24 (q3 answered, his B): the menu beside More in the review header is one more control under the More sheet (trial 4c69376a2ba9) *//* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 17; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 115, his Q26 and FB-08: the review row is six icons (First and Last added), so the summary and the more sheet each cover the extra buttons under them; measured on trial 8ecf5c409eba] *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 15 *//* #550 a21: three fewer controls behind the more sheet (the old transport row is gone from the board's foot, t74) */,
  'short375/rev-best-ply30':11/* RE-PINNED +2 [#555 B2, the run's landing blocker (2)]: the move strip's two tap bands (strip-tapband-top and -bottom, de5ab906, jobs/the-review-move-strip-chips-are-22-points-tall-aud-r03-2026-12-01) are clickables occluded at rest here - exactly those two, named in the run's OCCLUDED lines; the head without de5ab906 reads the old count (532/0) *//* RE-PINNED [#554 card 100, his q19 C; the lead's call, cards on]: the grade-and-explanation sheet opens over the band and the move strip on an upright phone (non-modal, closed by its cross), so the strip's moves under it and the line cards it covers are occluded at rest and no scroll reaches under it; the summary covers the why chip and the cards; WAS 0; measured on trial 6c1b46a03cf8, the cards-off tree reads the old value *//* RE-PINNED [#554 item 30, TC-INV-16; jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30]: the controls a finger can scroll to come off the count on every screen now, not only on REACH_PIN's; WAS 1, 1 reachable (REACH_ALL_PIN), measured on trial 998e9bf8c163 *//* RE-PINNED [batch 13, #552 subset run; the gate 21 fix 4be27005 (f0bb4b3a on landing-b13)]: +1, identity- and reach-checked by TC-INV-15 below: where the engine line or the best line takes the explanation's lines on a short phone, the explanation keeps ONE line and its tap AFTER them (_reasonLast), one finger-scroll below rev-compact's edge (measured at 320x568: line 510-527, box 452-515), so its resting tap point is under rev-row1. On 448a848a it was not rendered in this state at all. Kunal is asked about this placement with pictures *//* WAS 0 *//* #550 a21: the header row and toolbar sit clear of the board and the strip, so nothing on this screen is excluded as occluded (t74) */,'short375/lesson-complete':0,'short375/pz-rankup':12/* RE-PINNED +1 batch 17 LY20 (pick A): the row's new Flip is one more control under the sheet or overlay *//* RE-PINNED [#555 B2 seat 4, jobs/tap-the-puzzle-count-to-type-a-puzzle-number-2026-12-04 and part (c) of jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18]: the count 'Puzzle N of M' is a control now (a tap opens the number box) and it is in the top row on every upright phone: the count is one more control under the RANK UP card; WAS 10 *//* RE-PINNED [#554 item 117, his Q27; jobs/puzzles-icon-buttons-previous-and-next-puzzle-triangles-and-the-solved-banner-glow-and-sound-2026-11-18]: the RANK UP card covers the two puzzle triangles too (in the top row on a short phone, the count row on a tall one), WAS 8; measured on trial 1e832df44ad6 *//* RE-PINNED [#554 n79, amber-554-puzzle-row-always-five]: was 5; the solved puzzle under the rank-up layer keeps Hint, Show move and Reset in its row (they were dropped when solved), so three more controls sit under the layer - measured on trial a70f058b866b *//* #550 FMT-A-02: the menu under the RANK UP card *//* #550 a42: on a short upright phone (568 tall) the solve explanation is a tappable overlay over the board (pz-overlay), and the rank-up celebration covers it as it covers Previous and Next - the fourth exclusion is that overlay, read on t149 *//* #545 */};
// TWO OF THESE NUMBERS ARE THE INTERESTING ONES AND BOTH ARE STATED RATHER THAN LEFT TO BE NOTICED.
// `rev-more-sheet` pinned 0 ROWS at every geometry. THAT SENTENCE IS NO LONGER TRUE AND IS WITHDRAWN HERE
// RATHER THAN QUIETLY EDITED [R18]: since #492 it is 0 at `se` only, and 1 at `kunal730` and `short375`. See
// MOVED PINS note B below for the measurement and for why the change is the screen getting BETTER. The rest of
// this paragraph still stands and is why the number was 0 in the first place: the sheet's own 15
// buttons ARE hittable (elementFromPoint returns each one), they simply do not form a side-by-side row - the five
// action buttons are 345px full-width and stacked, and the five category chips are each wrapped so they are not
// direct siblings. What the occlusion exclusion removed there is the REVIEW SCREEN BEHIND THE SHEET, which is
// correct and is why `covered` is 15-17 on that state. Net: this screen contributes ZERO invariant-2 coverage
// and the sheet's own chip row is invisible to the invariant. Named, not hidden - jobs/invariant-2-sheet-rows.
// `rev-summary` pins 2 / 9 / 4 at 320 / 375x730 / 375x568 because the grade-table cells are pairs of NUMBERS in
// a scroller, so how many are in view is a property of the viewport. They are also vacuous as invariant-2 rows
// by construction: two digits at one font size cannot disagree. They inflate the count and prove nothing, and
// deciding whether to exclude them is a population question rather than a fix - same job.

// ── MOVED PINS, #492, 2026-10-07. SEVEN PINS MOVED AND EVERY ONE IS RE-PINNED TO A MEASUREMENT ────────────────
// WHY THIS BLOCK EXISTS AND WHY IT IS NOT A ONE-LINE DIFF. The pins above go red when a value moves in EITHER
// direction, and the commission above says in terms that a fix "should have to update the pin DELIBERATELY".
// #491 re-landed the #442-#447 win-probability pile with Kunal's lichess-ladder mate rule, reached
// GATES RED #491 at 58 sections / 4218 PASS with this gate the only red (362 pass / 7 fail), and STOOD DOWN on
// the push rather than touch a pin it had not measured. That was the right call and this block is the payment.
// Every number below was measured on bundle 431326911ca7 (chess.jsx d474b2f50e6e), the artefact this build
// pushes. #491 measured the same SOURCE as bundle cc01e3664902; the two differ only by the --define:__BUILD__
// stamp, and #454's rule is to cite the ARTEFACT rather than the number, so this file names the one shipped.
// Antagonist A caught the first draft citing its predecessor's md5 throughout. The three notes are
// separated because they are three different kinds of change, which a single "re-pinned, 7 moved" line hides.
//
// NOTE A - `rev-best-ply30` at `se` and `short375`: COVERED_PIN 2 -> 1 AND the PINNED cut count 2 -> 1.
//   TWO assertions moved per geometry, which is 4 of the 7. Both are the SAME fix showing up twice.
//   COVERED: the occluded list was [Qe6 37.3x22.0 hits BUTTON] alone, where #423 measured two.
//   CUT:     the pinned residual is now ONE text node - the chevron, cut 5.84px of ink, client 45 / scroll 56 -
//            where it was two, because the pile's `{!rowNarrow && best}` drops the decorative word when the row
//            is narrow, so the move text no longer has to fit and is no longer cut. THE PILL'S OWN DEFECT IS
//            THEREFORE HALF FIXED AND THE PIN SAYS SO. The remaining chevron cut is Kunal's to close
//            (flag rev-best-reads-best-Q-at-320, needsKunal, P1, on the Desk) and is NOT claimed fixed here.
//
// NOTE B - `rev-more-sheet` at `kunal730` and `short375`: ROW_PIN 0 -> 1. Two of the 7.
//   The row that appeared is the sheet's own category chips: ["1 blunders |1 brilliant |2 inaccuracies |6 great "].
//   THIS PIN EXISTS BECAUSE A SCREEN CAN GO SILENT - its own assertion text says the headline assertion below
//   "is satisfied by an empty set" - so a screen going from 0 invariant-2 rows to 1 is the pin catching the
//   OPPOSITE of what it was written to fear, and the right response is to re-pin, not to suppress. The paragraph
//   above explains why it was 0: the five chips were each wrapped and so were not direct siblings. The pile's
//   grading change makes the four non-zero counts fit on one line, so they are now a side-by-side row and this
//   screen contributes invariant-2 coverage at 375-wide for the first time. STILL 0 AT `se`, where they wrap -
//   which is the cross-check that this is a width-driven wrap and not a new structure, exactly as #430's
//   lesson-practice note reasons about the same mechanism.
//
// NOTE C - `rev-why-open` at `kunal730`: COVERED_PIN 1 -> 2, PLUS the identity pin above. The SEVENTH, and the
//   only one that needed a measurement rather than a re-reading. #491 refused to re-pin it and handed it over as
//   "a possible reachability loss at Kunal's own geometry, undiagnosed". #492's FIRST attempt at this note was
//   WRONG IN EVERY NUMBER IT PUBLISHED and both blind antagonists vetoed it independently. Both vetoes were
//   upheld. What follows is the third measurement, taken in the right frame, and the withdrawals are explicit
//   because a comment that quietly improves is a comment the next reader cannot audit [R18].
//
//   WHAT IS ACTUALLY TRUE, measured on BOTH bundles at kunal730/rev-why-open, same ply, same probe:
//     The chips live in [data-mstrip], a REAL horizontal scroller - overflowX auto, clientWidth 305,
//     scrollWidth 2005, scrollLeft 838 of a 1700 range - whose clip edge is x 340.02. A chip's RECT routinely
//     extends past that clip box BY DESIGN; the ink does not. Measured per chip as the intersection of the rect
//     with the clip box: INK PAINTED PAST THE VIEWPORT IS 0.00px ON ALL 33 CHIPS ON BOTH BUNDLES, and every
//     chip that has any painted region at all is hittable across ITS WHOLE PAINTED WIDTH - 31 of 31 pixels on
//     main, 23 of 23 on the candidate. So nothing is stranded, nothing is dead-but-visible, and there is no
//     wrong-action hazard on either bundle. 15 chips sit scrolled off the LEFT at painted width 0 and 12 off
//     the RIGHT at painted width 0, which is the symmetry that proves it: a scrolled list, not a defect.
//     THE MATCHED BEFORE/AFTER, which my first note wrongly said did not exist: [data-ct="rev-move-line"] reads
//     "10. Nxb5 !! Brilliant ▶ why 19/33" BYTE-IDENTICALLY on both bundles, so both land on ply 19 and the
//     comparison is exact. `cxb5?` (w 54.16) becomes `cxb5?!` (w 62.58), +8.42px from one grade glyph, and
//     every chip after it shifts right by that 8.42px.
//     WHY THE EXCLUSION FLIPPED, AND IT IS A QUARTER OF A PIXEL: on main `Bxb5+!`'s centre is x 339.75 against
//     a clip edge of 340.02 - INSIDE by 0.27px - so elementFromPoint returns the chip. The 8.42px shift puts
//     that centre at 348.18, 8.16px OUTSIDE the clip, where the chip is not painted, so the point lands on the
//     Next-move button beyond it. The pin moved because a single sample point crossed a clip edge that had
//     0.27px of pre-existing margin. CLAUDE.md records this exact instrument - "does elementFromPoint at this
//     button's centre return this button" - as the cause of three false P0s, and #393 shipped none of its three
//     attempts to ground it. This is the same trap, and #398's rule is the other half: "AN ELEMENT OVERFLOWING
//     ITS CLIPPING PARENT IS NOT PROOF THAT ANY INK WAS LOST."
//     WHAT THE BUILD DOES COST, stated rather than excused: the visible width of that one chip falls from
//     31.56px (50.4% of it) to 23.14px (37.0%). Less of "Bxb5+!" is legible before you scroll. That is real and
//     it is cosmetic - it is not reachability, and the chip is still 100% live across what is painted.
//
//   FIVE CLAIMS FROM #492's FIRST VERSION OF THIS NOTE ARE WITHDRAWN [R18]. Each was published, each was wrong,
//   and the instrument that produced it is named so the next reader does not rebuild it:
//     (a) "strip-row is overflowX:visible with clientWidth == scrollWidth so canScrollX is FALSE and chips that
//         do not fit are not scrollable to." FALSE. strip-row is a three-child flex WRAPPER [prev | scroller |
//         next]; the chips' containing block is its MIDDLE child, which scrolls. I asked the wrong ancestor and
//         never scrolled it, which is CLAUDE.md's reachability rule inverted on the horizontal axis. And
//         gates/regress/37-strip-sync.js already measured that scroller's scrollLeft and range - "ask whether an
//         existing gate already had to fight that control" (#386/#390) - and I did not ask.
//     (b) "main carries a chip Nbd7 spilling 41.77px past the viewport with 0 of 35 points hittable." The 41.77
//         is rect overhang into the clip box with 0.00px of ink past the viewport, and the probe returned
//         sampled: 0, NOT 35 - its grid incremented the denominator only AFTER a viewport guard, so a chip
//         entirely outside the viewport scored 0 of 0 and printed as 0%. A vacuous reading published as a
//         measurement. The "nine times worse on main" built on it is withdrawn whole.
//     (c) "42.9% of the box is hittable, its whole left 38%." A 7-column grid can only return k/7, so 42.9% is
//         3/7 and the resolution is 14.3 percentage points. The painted region is 23.14px of 62.59 = 37.0%, and
//         the boundary is the clip edge at 340.02, not anything at 38%.
//     (d) "most of it stayed free." 37.0% is not most.
//     (e) THE CHIP LISTS DIFFER SO NO MATCHED COMPARISON EXISTS. False, and this is the one that mattered: my
//         own probe's visibility filter required rect.left < viewport width, so it SILENTLY DROPPED `Nbd7` on
//         the candidate - the very chip the 8.42px shift had pushed out - and I then used the resulting
//         list-length difference (6 against 7) as the argument that no matched before/after was possible. The
//         instrument hid the evidence and the missing evidence became the excuse. That is "the check and the
//         thing being checked were the same object", and it is the eleventh costume CLAUDE.md records.
//
//   SO WHY RE-PIN AT ALL, RATHER THAN LEAVE IT RED. Because there is no defect to hold the tree for: no ink is
//   lost, every painted pixel is live, and the app behaves identically to main except that one chip shows 8.42px
//   less of itself. And the re-pin is NOT the bare count the veto objected to - COVERED_LABELS above pins the
//   two members BY NAME, so a different second exclusion reddens at an unchanged count. That is tighter than
//   what #423 left here, not looser.
//   WHAT IS STILL NOT COVERED, and it is the honest residual: this gate's `covered` exclusion asks ONE point,
//   the centre, against the VIEWPORT rather than against the clipping ancestor, so on any scroller it answers a
//   question about geometry instead of about reachability. The assertion that would actually protect a player -
//   every chip's PAINTED region is fully hittable - does not exist in this suite, and this run did not add it
//   because a new assertion with no negative control is what this project forbids. Measured and filed, with the
//   numbers above, at jobs/the-review-move-strip-overflows-with-no-scroller-so-a-move-chip-is-unreachable-on-
//   main-2026-10-07, whose own title is wrong and is corrected on the job.
//   AND THE EXCLUSION IS PINNED TO ONE SCROLL OFFSET, which antagonist A named: the walk reaches why-open by
//   stepping key moments, which leaves scrollLeft at 838 of 1700 as a side effect, and every rect here is read
//   at that one offset. A different offset occludes a different chip. The identity pin makes that visible
//   instead of silent, which is the most this run can honestly do about it.

// ── THE SCANNER ───────────────────────────────────────────────────────────────────────────────────────────────
// Returns one row per TEXT NODE whose painted ink crosses the content box of the nearest ancestor that clips it
// on that axis. `cut` is in PIXELS OF INK, which is the number that distinguishes a real defect from geometry.
const SCAN = function(){
  const out=[], other=[], skipped=[], srSkipped=[];
  let nodes=0, inked=0, clipped=0, scrollable=0;
  const vis=(el)=>{
    for(let e=el;e&&e!==document.documentElement;e=e.parentElement){
      const s=getComputedStyle(e);
      if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse')return false;
      if(parseFloat(s.opacity)===0)return false;
    }
    return true;
  };
  // the nearest ancestor (self included) that CLIPS on this axis. Stops - and returns null - at the first one
  // that SCROLLS on it, because a finger can bring that content back and it is therefore not cut.
  const clipper=(el,axis)=>{
    for(let e=el;e&&e!==document.documentElement;e=e.parentElement){
      const s=getComputedStyle(e);
      // AN INLINE BOX NEVER CLIPS. `overflow` does not apply to a non-replaced inline element, and
      // clientWidth/clientHeight are DEFINED as 0 for one - so treating it as the clipper both invents a
      // clip that does not happen and feeds a degenerate 0-width padding box into the arithmetic below.
      // Found by this gate's own fixture, which reported a row with cs=0 ss=0 and an `overshoot` kind derived
      // from 0<=0.5. A span inside a flex row is NOT inline (it blockifies), which is why the real player-name
      // span still reports 167/198 and is still measured.
      if(s.display==='inline')continue;
      const o=axis==='x'?s.overflowX:s.overflowY;
      if(o==='auto'||o==='scroll'){scrollable++;return null;}
      if(o==='hidden'||o==='clip')return e;
    }
    return null;
  };
  // the ancestor's PADDING box in viewport px. clientLeft/clientWidth are the padding box in LAYOUT px, which
  // is what overflow:hidden actually clips to; they are scaled into paint space by the element's own transform.
  const contentBox=(e)=>{
    const r=e.getBoundingClientRect();
    if(!e.offsetWidth||!e.offsetHeight)return null;
    const m=new DOMMatrixReadOnly(getComputedStyle(e).transform==='none'?'':getComputedStyle(e).transform);
    if(Math.abs(m.b)>1e-6||Math.abs(m.c)>1e-6)return 'rotated';
    const sx=r.width/e.offsetWidth, sy=r.height/e.offsetHeight;
    return {l:r.left+e.clientLeft*sx, t:r.top+e.clientTop*sy, r:r.left+(e.clientLeft+e.clientWidth)*sx, b:r.top+(e.clientTop+e.clientHeight)*sy};
  };
  const path=(el)=>{const p=[];for(let e=el;e&&e!==document.body&&p.length<4;e=e.parentElement){const d=e.getAttribute&&e.getAttribute('data-ct');p.push(d?'['+d+']':e.tagName.toLowerCase());}return p.join('<');};
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  for(let n=w.nextNode();n;n=w.nextNode()){
    const t=(n.nodeValue||'').trim(); if(!t) continue;
    const el=n.parentElement; if(!el) continue;
    nodes++;
    if(!vis(el)) continue;
    // #548 item (92): A SCREEN-READER-ONLY BOX PAINTS NOTHING, so its text is not "cut" - it is not drawn. The Play screen's move log
    // (play-moverow) became one on a phone when the strip under the board was removed: 1x1, overflow hidden, clip-path inset(50%).
    // Skipped by that exact MECHANISM, never by a name, and counted in `srSkipped` - NOT in `skipped`, whose zero is assertion (b) below
    // about ROTATED ancestors and which went red on exactly this (18 skips, the trial's first run) - and printed per geometry, so a new
    // hidden box is visible in the log.
    {let srOnly=null;for(let a=el;a&&a!==document.body;a=a.parentElement){const cs=getComputedStyle(a),br=a.getBoundingClientRect();
       if(br.width<=1.5&&br.height<=1.5&&cs.overflow==='hidden'&&(cs.clipPath==='inset(50%)'||/rect\(0px,? 0px,? 0px,? 0px\)/.test(cs.clip))){srOnly=a;break;}}
     if(srOnly){srSkipped.push({why:'screen-reader-only box (1x1, clipped)',el:path(el)});continue;}}
    const rg=document.createRange(); rg.selectNodeContents(n);
    const rects=[...rg.getClientRects()].filter(r=>r.width>0.2&&r.height>0.2);
    if(!rects.length) continue;
    inked++;
    const ink={l:Math.min(...rects.map(r=>r.left)),t:Math.min(...rects.map(r=>r.top)),r:Math.max(...rects.map(r=>r.right)),b:Math.max(...rects.map(r=>r.bottom))};
    for(const axis of ['x','y']){
      const anc=clipper(el,axis); if(!anc) continue;
      clipped++;
      const cb=contentBox(anc);
      if(cb==='rotated'){skipped.push({why:'rotated ancestor',el:path(el)});continue;}
      if(!cb) continue;
      const cut = axis==='x' ? Math.max(cb.l-ink.l, ink.r-cb.r) : Math.max(cb.t-ink.t, ink.b-cb.b);
      if(cut<=1.0) continue;
      const sA=getComputedStyle(anc);
      // (E1) SIGNALLED. The clipping box itself draws an ellipsis on the inline axis, so the truncation is
      //      visible and #387's rule is satisfied: what must never happen is cutting WITHOUT SAYING SO.
      //      The excuse is pinned to the CLIPPING box and not to the text's own element, because a clamp and a
      //      clip are two different boxes (#396) - an ellipsis on an inner span does not excuse an outer box
      //      that cuts. Range rects report the UNTRUNCATED extent, which is why these appear here at all.
      // (E2) OVERSHOOT. The box had no LAYOUT overflow on this axis (scrollSize == clientSize): the content fit,
      //      and what crosses the edge is the glyph's own ink overshooting its line box - font metrics, not lost
      //      information. The 38x38 avatar holding a 35px chess glyph is the example: 1.5px of the crown's tips
      //      are shaved at every geometry and no word, digit or letter is lost. Counted, never silent.
      // (E3) AVATAR GLYPH OVERSHOOT, a REAL but cosmetic residual, pinned to its MECHANISM and its NUMBER
      //      rather than to a loosened threshold - #395's rule, because a threshold slack enough to pass is
      //      slack enough to hide a real defect appearing beside it. `_avBox` (chess.jsx:6148) is a 38x38
      //      overflow:hidden box holding ONE chess glyph at fontSize 35, lineHeight 1, and that glyph's INK box
      //      is 40px tall in this font, so 1.5px of the crown's tip and 1.5px of its base are shaved. It is
      //      symmetric, identical at every geometry (the box is a fixed 38), and loses no word, digit or
      //      letter. Every condition below must hold or the row is a plain `cut`: the y axis, a 38x38 clipping
      //      box, a SINGLE ♔/♚ glyph, no more than 2px, at most 1.5px of LAYOUT overflow, and over at BOTH
      //      ENDS - which is the condition that actually discriminates, because a truncated run of text is cut
      //      at ONE end (its start inside the box, its tail outside) while ink overshooting a line box it is
      //      centred in bleeds out at both. Flag `inv4-avatar-glyph-overshoot-cosmetic` carries it so it is
      //      named rather than absorbed.
      //      SELF-CAUGHT: the first version of this exception required the two ends to be over within a
      //      quarter-pixel of each other, which is what the earlier log APPEARED to show - because that log's
      //      note line printed the X extents for a Y-axis row. Measured properly the overshoot is 1.5px at the
      //      top and 0.5px at the bottom, so the symmetry condition never fired and the exception did nothing.
      //      A condition read off a mislabelled readout, which is the "shape is not a value" rule in miniature.
      const overT=cb.t-ink.t, overB=ink.b-cb.b;
      const isAvatar = axis==='y' && anc.clientWidth===38 && anc.clientHeight===38 &&
        /^[\u2654\u265a]$/.test(t) && cut<=2.0 && overT>0 && overB>0 && (anc.scrollHeight-anc.clientHeight)<=1.5;
      // (E4) CLAMPED, and this one carries #396's arithmetic rather than #394's mistake. A `-webkit-line-clamp`
      //      draws an ellipsis, so a vertical cut it accounts for IS signalled - but #396's whole finding is that
      //      asserting the clamp EXISTS does not settle which box cuts: the clamp governs how many LINE BOXES are
      //      drawn and `overflow:hidden` governs where the CONTAINER ends, so if the container is TALLER than the
      //      clamped lines the next line paints into the slack and is cut at the box edge - a row of decapitated
      //      glyphs under a sentence that has already ended in an ellipsis. So the excuse requires the container
      //      to be no taller than the lines the clamp allows, which is exactly the assertion #396 shipped:
      //      `rev-why-txt` at 320 is clamp 3 x 16.9px = 50.7 in a clientHeight of 51 -> EXCUSED, and #396's
      //      defect was the same three lines in a 58px box -> NOT excused, still a `cut`.
      //      Range rects report the UNTRUNCATED extent, which is why a healthy clamped box shows up here at all:
      //      measured on the shipped bundle, plies 19 and 25 at 320 give scrollHeight 68 against clientHeight 51,
      //      and a pixel scan of the same box finds three ink bands and an ellipsis, so no ink was lost. Without
      //      this the gate went red on a healthy build one navigation step outside its own state list.
      const clampN = parseFloat(sA.webkitLineClamp);
      const lhN = parseFloat(sA.lineHeight);
      const isClamped = axis==='y' && clampN>0 && lhN>0 && anc.clientHeight <= Math.ceil(clampN*lhN)+1;
      const layoutOver = axis==='x' ? (anc.scrollWidth-anc.clientWidth>0.5) : (anc.scrollHeight-anc.clientHeight>0.5);
      const kind = isAvatar ? 'avatar' : isClamped ? 'clamped' : (axis==='x'&&sA.textOverflow==='ellipsis') ? 'signalled' : (!layoutOver ? 'overshoot' : 'cut');
      const row={kind, axis, cut:Math.round(cut*100)/100, text:t.slice(0,28),
        el:path(el), anc:(anc.getAttribute('data-ct')||anc.tagName.toLowerCase()), ancSame:(anc===el),
        ink:axis==='x'?[Math.round(ink.l*100)/100,Math.round(ink.r*100)/100]:[Math.round(ink.t*100)/100,Math.round(ink.b*100)/100],
        box:axis==='x'?[Math.round(cb.l*100)/100,Math.round(cb.r*100)/100]:[Math.round(cb.t*100)/100,Math.round(cb.b*100)/100],
        cs:axis==='x'?anc.clientWidth:anc.clientHeight, ss:axis==='x'?anc.scrollWidth:anc.scrollHeight,
        clampN:isFinite(clampN)?clampN:null, lhN:isFinite(lhN)?lhN:null,
        cw:anc.clientWidth, ch:anc.clientHeight, sym:[Math.round(overT*100)/100,Math.round(overB*100)/100],
        teAnc:sA.textOverflow, teEl:getComputedStyle(el).textOverflow, ov:axis==='x'?sA.overflowX:sA.overflowY};
      if(kind==='cut') out.push(row); else other.push(row);
    }
  }
  return {rows:out, other, skipped, srSkipped, seen:{nodes,inked,clipped,scrollable}};
};


// ── THE CLASSIFIER'S OWN UNIT TEST, which is what a real check on the excuses looks like. #391's rule. ────────
// Nine DOM shapes, injected into the live page, scanned with the SAME `SCAN` the screens use, and each one
// asserted to the kind it must get. FOUR OF THE NINE ARE CASES THE EXCUSES MUST REJECT, because a predicate
// tested only on what it should accept is the alternation that matches every branch (#388). The fixture is
// built from HTML the classifier has never seen, so none of these assertions can be satisfied by the
// classifier's own bookkeeping - which is exactly what went wrong with the assertion this replaces.
const FIXTURE = function(){
  const wrap=document.createElement('div');
  wrap.id='ct-inv-fixture';
  wrap.setAttribute('style','position:fixed;left:0;top:0;width:340px;z-index:2147483000;background:#111;color:#ccc;font:13px/1.3 system-ui');
  wrap.innerHTML=[
    // 1 MUST REJECT: the ellipsis is on an INNER span, the CLIPPING box is the outer one. #396's two boxes.
    '<div id="f1" style="width:60px;overflow:hidden;white-space:nowrap;text-overflow:clip"><span style="text-overflow:ellipsis">AAAAAAAAAAAAAAAAAAAA</span></div>',
    // 2 MUST ACCEPT as signalled: the ellipsis is ON the clipping box.
    '<div id="f2" style="width:60px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">BBBBBBBBBBBBBBBBBBBB</div>',
    // 3 MUST REJECT: a 38x38 box, but a WORD in it, not a single glyph.
    '<div id="f3" style="width:38px;height:38px;overflow:hidden;white-space:nowrap">Checkmate!!</div>',
    // 4 MUST REJECT: a 38x38 box with one king glyph, but oversized so it really does not fit.
    '<div id="f4" style="width:38px;height:38px;overflow:hidden;line-height:1;font-size:60px">\u2654</div>',
    // 5 MUST ACCEPT as avatar: the real _avBox shape - 38x38, one king, font-size 35, line-height 1.
    '<div id="f5" style="width:38px;height:38px;overflow:hidden;display:flex;align-items:center;justify-content:center;line-height:1;font-size:35px">\u2654</div>',
    // 6 MUST ACCEPT as clamped: clamp 3 and a container exactly the clamped lines (ceil(3*16)=48).
    '<div id="f6" style="width:120px;height:48px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;line-height:16px">one two three four five six seven eight nine ten eleven twelve thirteen</div>',
    // 7 MUST REJECT: #396's ACTUAL DEFECT - clamp 3 in a container with slack, so a fourth line paints and is cut.
    '<div id="f7" style="width:120px;height:58px;overflow:hidden;-webkit-line-clamp:3;line-height:16px">one two three four five six seven eight nine ten eleven twelve thirteen</div>',
    // 8 MUST NOT BE REPORTED AT ALL: a SCROLLABLE ancestor - a finger can reach it, so it is not cut.
    '<div id="f8" style="width:60px;overflow-x:auto;white-space:nowrap">CCCCCCCCCCCCCCCCCCCC</div>',
    // 9 MUST REJECT: text-overflow:ellipsis declared but the cut is VERTICAL, where ellipsis does nothing.
    '<div id="f9" style="width:120px;height:8px;overflow:hidden;text-overflow:ellipsis;line-height:16px">DDDD</div>'
  ].join('');
  document.body.appendChild(wrap);
  return true;
};
const FIXTURE_WANT=[
  ['AAAA','cut',      'an ellipsis on an INNER span does not excuse the OUTER box that clips - #396, two different boxes'],
  ['BBBB','signalled','an ellipsis ON the clipping box is a visible truncation'],
  ['Checkmate!!','cut','a 38x38 box is not a licence: a WORD cut in one is a defect, not avatar overshoot'],
  ['\u2654-big','cut','a king glyph too big for its 38x38 box really is cut, and is not excused as overshoot'],
  ['\u2654-real','avatar','the real _avBox shape - 38x38, one king at font-size 35 - is the named cosmetic residual'],
  ['clamp-fit','clamped','a clamp whose container is exactly the clamped lines draws an ellipsis and loses nothing'],
  ['clamp-slack','cut', '#396 EXACTLY: clamp 3 in a 58px box paints a fourth line into the slack and cuts it silently'],
  ['scrollable','none', 'a scrollable ancestor is never reported - a finger can bring that content back'],
  ['y-ellipsis','cut',  'text-overflow:ellipsis does nothing on the BLOCK axis, so it must not excuse a vertical cut']
];


// ── THE SECOND SCANNER: INK THAT SPILLS ONTO A SIBLING (invariant 4b) ─────────────────────────────────────────
// 4a above measures ink CUT BY a clipping ancestor. This one measures the other half of the same class, and
// the external supervisor filed it because 1553 assertions could not see an 8.83px instance of it live at
// HEAD: `class-spilled-ink-and-viewport-keyed-board-rows-2026-09-17`. Its words, and they are the spec:
// "Ink that overlaps a sibling is as invisible to a player as ink that is cut, and neither is covered today."
//
// THE MECHANISM, and every condition below is one clause of it: a box whose text cannot wrap (`nowrap`) and
// does not clip (`overflow-x: visible`) and does not fit (`scrollWidth > clientWidth`) paints its overflow
// OUTSIDE ITSELF, and where a sibling sits in that space two texts are drawn in the same place.
//
// FOUR THINGS THIS SCANNER GETS RIGHT THAT THE FIRST DRAFT OF IT DID NOT. All four were measured, on the
// #407 bundle at 375x568, with the probe that became this code - not reasoned about:
//
// (i) RANGE INK REPORTS THE UNTRUNCATED EXTENT, so a box that clips its own text reports ink where NOTHING IS
//     PAINTED. 4a's header already says this and it is exactly what makes a naive spill scan lie: the
//     player-bar name span reports "DukeKarlCountIsouard99" running 115.23px past its own box and 27.7px
//     across [pbar-rating-b] - and it paints not one of those pixels, because the span itself is
//     overflow:hidden with an ellipsis at 245.8. So the ink is CLAMPED to every ancestor whose overflow-x is
//     not `visible` before anything is measured, and a holder that clips on x is skipped outright: that row
//     belongs to 4a, which classifies it `signalled`.
//     A SCROLLER CLAMPS TOO, and deliberately: a finger can bring scrolled content back, which is what makes
//     it "not cut" for 4a - but it does not change what is painted on top of the neighbour RIGHT NOW.
//
// (ii) A SPILL INTO A GAP IS NOT A COLLISION, so the sibling clause is not decoration. THE EXAMPLE THIS
//     COMMENT USED TO GIVE WAS WRONG AND THE ANTAGONIST PASS MEASURED IT: it said the lesson row's title
//     "Italian Game" (nowrap, 73px box, scroll 80, 6.97px past its right edge) "is reported as a NEAR row
//     every run". There are ZERO near rows anywhere - `"near":0` in all 36 head screen-scans and in 48 more
//     of the antagonist's - because that title's holder CLIPS on x, so 4a owns it (it is logged SIGNALLED,
//     with an ellipsis) and 4b skips it before the gap ever comes up. The 6.97px is never painted. The gap
//     case is real, it is what `near` exists for, and today the only thing that exercises it is the fixture's
//     s2 - which is the honest statement and is why that fixture case is not optional.
//
// (ii-bis) TWO PRACTICE STATES ARE NOT SWEPT AND THEY DO FIRE. `practice-wrong` and `practice-complete` at
//     375x568 carry a REAL spill on the shipped #413 bundle - "↻ Again" 13.89px to the left of its 36px
//     button, 7.89 x 16px of it over the 💡 beside it, in a 192px row of [46, 46, 36, 46] - and it survives
//     BOTH samples, so it is not the settling frame that produced the same numbers once at `practice-m0`
//     (see the two-sample comment in the run loop). Adding those states would make this gate RED on a
//     healthy bundle, and the fix is a product change to a label that a player reads, which is an amber call
//     wanting a written default first. So the states are named here and filed as
//     `spill-practice-row-after-a-wrong-move-375x568` rather than absorbed into a green, and the next build
//     takes them. Two things are measured and worth carrying: no ink-on-ink was found under that overlap (it
//     is a box collision, not two texts on top of each other), and the same row is clean at 320x568 and
//     375x730, so it is the wide-and-short corner again.
//
// (iii) THE Y AXIS IS SOMEBODY ELSE'S. Every vertical row this scanner would see is ink overshooting its own
//     line box by 2-3px - the tile emoji, the player-bar kings, a stat number - which is E2/E3 in 4a above,
//     already named and already bound to its mechanism. Asserting over it here would re-file the avatar
//     residual as a new defect under a second name. So 4b is INLINE AXIS ONLY, said out loud rather than
//     left as an accident of the predicate.
//
// (iv) THE SIBLING MUST BE UNDER THE PART THAT IS OUTSIDE THE BOX, not merely near it. The overlap is
//     computed against the spill REGIONS ([painted.l, box.l] and [box.r, painted.r]) rather than against the
//     ink as a whole, or every text in a tight row overlaps its neighbour by construction.
//
// (v) `scrollWidth > clientWidth` IS NOT A USABLE TEST FOR "THE TEXT DOES NOT FIT", and this one cost a
//     control run. The first version of 4b required it, on the reasoning that a box whose content fits has
//     nothing to spill - and it read TRUE on the #407 button (75 against 84) and FALSE on a `<span>` whose
//     text overflows it by 115px, because the scrolling area is only defined for a scroll container and
//     Chromium reports `scrollWidth == clientWidth` for an `overflow:visible` span. So NC-C below - the
//     player-bar name span with its `overflow:hidden` removed, which paints an untruncated 22-character name
//     straight across the rating beside it - went TEN RED ON 4a AND ZERO ON 4b, and the half the control was
//     built to prove was the half it could not reach. The clause is gone: the ink and the padding box are
//     measured directly, which is what the assertion is about, and the element's type no longer decides
//     whether it is eligible. `cs`/`ss` are still REPORTED on every row, because they are useful to read and
//     useless to branch on.
//
// WHAT 4b DOES NOT COVER, because absence is the hardest thing to measure: a spill into a gap (reported, not
// asserted); the block axis (above); ink-on-ink, so a spill onto a sibling whose own text happens to sit
// elsewhere in its box still counts - deliberately, since the neighbour's text can move with one string
// change; a box that wraps its text and grows instead; and anything on a screen not in SCREENS.
// FOUR OF THOSE GAPS WERE MEASURED BY THE ANTAGONIST PASS AT #413 RATHER THAN REASONED ABOUT, through this
// gate's own SPILL scanner at 375x761, and the numbers are here so nobody has to rediscover them:
//   - a spill onto a SIBLING fires (20.80px), and so does one onto a NEPHEW - a child of a sibling - (25.53px)
//     and one onto an ABSOLUTELY POSITIONED element (12.22px), because all three still leave the sibling's
//     RECT under the ink. Good: the predicate is wider than its name suggests.
//   - a spill onto a sibling's WRAPPED content is DEMOTED TO A NEAR MISS (33.06px) even though 3.72px of real
//     ink-on-ink was measured under it, because the sibling's rect had moved out from under the spill region
//     while its text had not. That is the one shape 4b gets wrong today. None was found live in 84 screen-scans.
// THE ANTI-FLAKE FILTER HAS A HOLE OF ITS OWN, also measured: it keys rows on `holder|text|side`, so a label
// whose STRING changes between the two samples is demoted twice and the spill disappears. Proved on the #407
// bundle - untouched it reports the 8.83px defect, and with only the label's text changed between samples the
// same gate reads 200/0 on that broken bundle. No natural instance exists on these screens (zero key changes
// across 2/8/7/93 labels on four states), but a debounced engine sentence is exactly the shape that would.
//
// AND ONE THAT IS A POTENTIAL FALSE POSITIVE RATHER THAN A GAP, so it is named here instead of being
// discovered by whoever next reads a red: this app keeps several screens MOUNTED AT ONCE (Home is a fixed
// full-viewport layer, `rev-summary` is `fixed inset:0 zIndex:500` and opaque, and menu/look/setup are
// sheets), and both scanners walk the whole of `document.body`. So a spill on a screen the player cannot
// currently see would be reported as though it were on screen. 4a has had exactly this property since #404
// and it has never mis-fired, because `vis()` still rejects `display:none` and the app unmounts most of
// what it hides - and the alternative is the probe #393 tried three times and shipped none of, where "is
// this element still the thing under your finger" reported six screens of false defects and then EXCUSED
// the real one because the covering element was big. An assertion that cannot be grounded is worse than no
// assertion; a named limitation is neither.
const SPILL = function(){
  const out=[], near=[];
  let nowrapBoxes=0, inked=0;
  const vis=(el)=>{
    for(let e=el;e&&e!==document.documentElement;e=e.parentElement){
      const s=getComputedStyle(e);
      if(s.display==='none'||s.visibility==='hidden'||s.visibility==='collapse')return false;
      if(parseFloat(s.opacity)===0)return false;
    }
    return true;
  };
  // the nearest non-inline box the text sits in. `overflow` does not apply to an inline box and its
  // clientWidth is defined as 0, which is the degenerate case 4a's own fixture caught.
  const holder=(el)=>{for(let e=el;e&&e!==document.body;e=e.parentElement){if(getComputedStyle(e).display!=='inline')return e;}return null;};
  const padBox=(e)=>{
    const r=e.getBoundingClientRect();
    if(!e.offsetWidth||!e.offsetHeight)return null;
    const t=getComputedStyle(e).transform;
    const m=new DOMMatrixReadOnly(t==='none'?'':t);
    if(Math.abs(m.b)>1e-6||Math.abs(m.c)>1e-6)return 'rotated';
    const sx=r.width/e.offsetWidth, sy=r.height/e.offsetHeight;
    return {l:r.left+e.clientLeft*sx, t:r.top+e.clientTop*sy, r:r.left+(e.clientLeft+e.clientWidth)*sx, b:r.top+(e.clientTop+e.clientHeight)*sy};
  };
  // (i): the x range this ink can actually PAINT into - clamped by every ancestor that does not let it out.
  const paintedX=(el,ink)=>{
    let l=ink.l, r=ink.r;
    for(let e=el;e&&e!==document.documentElement;e=e.parentElement){
      const s=getComputedStyle(e);
      if(s.display==='inline')continue;
      if(s.overflowX==='visible')continue;
      const cb=padBox(e);
      if(!cb||cb==='rotated')continue;
      l=Math.max(l,cb.l); r=Math.min(r,cb.r);
    }
    return {l,r};
  };
  const path=(el)=>{const p=[];for(let e=el;e&&e!==document.body&&p.length<4;e=e.parentElement){const d=e.getAttribute&&e.getAttribute('data-ct');p.push(d?'['+d+']':e.tagName.toLowerCase());}return p.join('<');};
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  for(let n=w.nextNode();n;n=w.nextNode()){
    const t=(n.nodeValue||'').trim(); if(!t) continue;
    const el=n.parentElement; if(!el||!vis(el)) continue;
    const h=holder(el); if(!h) continue;
    const hs=getComputedStyle(h);
    if(hs.whiteSpace!=='nowrap'&&hs.whiteSpace!=='pre') continue;   // the mechanism: text that cannot wrap
    nowrapBoxes++;
    if(hs.overflowX!=='visible') continue;                          // it clips its own text -> 4a's row, see (i)
    const hb=padBox(h); if(!hb||hb==='rotated') continue;
    const rg=document.createRange(); rg.selectNodeContents(n);
    const rects=[...rg.getClientRects()].filter(r=>r.width>0.2&&r.height>0.2);
    if(!rects.length) continue;
    inked++;
    const ink={l:Math.min(...rects.map(r=>r.left)),t:Math.min(...rects.map(r=>r.top)),r:Math.max(...rects.map(r=>r.right)),b:Math.max(...rects.map(r=>r.bottom))};
    const px=paintedX(el,ink);
    const overL=hb.l-px.l, overR=px.r-hb.r;
    const over=Math.max(overL,overR);
    if(over<=1.0) continue;
    // (iv) the sibling must be under the part that is OUTSIDE the box.
    const par=h.parentElement;
    const regions=[];
    if(overL>1.0) regions.push([px.l,hb.l]);
    if(overR>1.0) regions.push([hb.r,px.r]);
    let hit=null;
    if(par) for(const c of par.children){
      if(c===h||c.contains(h)) continue;
      const cr=c.getBoundingClientRect();
      if(cr.width<0.5||cr.height<0.5) continue;
      if(getComputedStyle(c).visibility==='hidden') continue;
      const oy=Math.min(ink.b,cr.bottom)-Math.max(ink.t,cr.top);
      if(oy<=1.0) continue;
      for(const [a,z] of regions){
        const ox=Math.min(z,cr.right)-Math.max(a,cr.left);
        if(ox>1.0){ hit={sib:(c.getAttribute('data-ct')||c.tagName.toLowerCase()), ox:Math.round(ox*100)/100, oy:Math.round(oy*100)/100}; break; }
      }
      if(hit) break;
    }
    // THE PARENT'S OWN WIDTH AND CHILD WIDTHS GO IN THE ROW, because a spill is a budget failure and the
    // budget is a property of the ROW - #412's rule, publish the scope with the count. The first run of this
    // gate reported a 36px button where the same state measured in isolation gives 74.88, and the row width
    // is the number that says which layout was on screen.
    const pr=par?par.getBoundingClientRect():null;
    const row={over:Math.round(over*100)/100, text:t.slice(0,28), el:path(el),
      holder:(h.getAttribute('data-ct')||h.tagName.toLowerCase()), tag:h.tagName.toLowerCase(),
      cs:h.clientWidth, ss:h.scrollWidth,
      parW:pr?Math.round(pr.width*100)/100:null,
      kids:par?[...par.children].map(c=>Math.round(c.getBoundingClientRect().width*100)/100):null,
      ink:[Math.round(px.l*100)/100,Math.round(px.r*100)/100], box:[Math.round(hb.l*100)/100,Math.round(hb.r*100)/100],
      side:(overR>overL?'right':'left'), onSib:hit};
    if(hit) out.push(row); else near.push(row);
  }
  return {rows:out, near, seen:{nowrapBoxes, inked}};
};

// ── 4b's OWN UNIT TEST. Six shapes: ONE must be reported as a spill, ONE must be demoted to a near miss,
// and FOUR must not be reported at all. #388/#391's rule. (The first write-up of this said "four of them
// cases the predicate must reject", which undercounts: five of the six must not come out as a defect.) ──────
// Built from HTML the scanner has never seen, so no assertion here can be satisfied by the scanner's own
// bookkeeping - which is the fault the #404 antagonist vetoed in this very file.
const FIXTURE2 = function(){
  const wrap=document.createElement('div');
  wrap.id='ct-spill-fixture';
  wrap.setAttribute('style','position:fixed;left:0;top:300px;width:360px;z-index:2147483000;background:#111;color:#ccc;font:13px/1.3 system-ui');
  const btn='padding:0;border:0;font:13px/1.3 system-ui;background:#222;color:#ccc;height:20px';
  wrap.innerHTML=[
    // s1 MUST ACCEPT: the #407 defect's shape - nowrap, does not fit, does not clip, and a sibling under the spill.
    '<div style="display:flex;width:120px"><button style="'+btn+';width:40px;white-space:nowrap;flex:0 0 40px">SPILLONE</button><button style="'+btn+';width:80px;flex:0 0 80px">r1</button></div>',
    // s2 MUST REJECT: the same spill landing in a GAP. "Italian Game" on the shipped bundle, every geometry.
    '<div style="display:flex;width:200px"><button style="'+btn+';width:40px;white-space:nowrap;flex:0 0 40px">SPILLTWO</button><button style="'+btn+';width:40px;margin-left:70px;flex:0 0 40px">r2</button></div>',
    // s3 MUST REJECT: the holder clips its own text, so 4a owns the row and nothing is painted outside.
    '<div style="display:flex;width:120px"><div style="width:40px;white-space:nowrap;overflow:hidden;flex:0 0 40px">SPILLTHREE</div><div style="width:80px;flex:0 0 80px">r3</div></div>',
    // s4 MUST REJECT: the text WRAPS. A box that grows instead of spilling is not this defect.
    '<div style="display:flex;width:120px"><div style="width:40px;white-space:normal;flex:0 0 40px">SPILLFOUR SPILLFOUR</div><div style="width:80px;flex:0 0 80px">r4</div></div>',
    // s5 MUST REJECT: nowrap and a sibling, but the text FITS its own box.
    '<div style="display:flex;width:200px"><button style="'+btn+';width:120px;white-space:nowrap;flex:0 0 120px">S5</button><button style="'+btn+';width:80px;flex:0 0 80px">r5</button></div>',
    // s6 MUST REJECT, and this is the one that proves the PAINT CLAMP in (i) is doing something: the sibling
    // IS under the spill, and an ancestor clips the spill away before it reaches the sibling. Without the
    // clamp this reads as a 10px collision; with it the painted ink stops at the holder's own right edge.
    '<div style="width:40px;overflow:hidden"><div style="display:flex;width:90px"><button style="'+btn+';width:40px;white-space:nowrap;flex:0 0 40px">SPILLSIX</button><button style="'+btn+';width:50px;flex:0 0 50px">r6</button></div></div>'
  ].join('');
  document.body.appendChild(wrap);
  return true;
};
const FIXTURE2_WANT=[
  [/^SPILLONE$/,  'spill', 'the #407 shape: nowrap, does not fit, does not clip, a sibling under the spill - THE defect 4b exists for'],
  [/^SPILLTWO$/,  'near',  'a spill into a GAP is not a collision - "Italian Game" does this on the shipped bundle at every geometry'],
  [/^SPILLTHREE$/,'none',  'a holder that clips its own text is 4a\'s row, not 4b\'s, and paints nothing outside itself (Range ink lies here)'],
  [/^SPILLFOUR/,  'none',  'text that WRAPS does not spill - the box grows instead'],
  [/^S5$/,        'none',  'nowrap with a sibling but the text FITS: no layout overflow, no spill'],
  [/^SPILLSIX$/,  'none',  'the spill is clipped away by an ancestor before it reaches the sibling - this is what the paint clamp is for']
];

// ── THE SCREENS. Every state is named here rather than inline so "what was checked" is one list. ──────────────
const SCREENS=[
  ['home',            async(b)=>{await b.home();}],
  ['play-captures',   async(b)=>{await P.states['pp-captures'](b);}],
  ['play-gameover',   async(b)=>{await P.states['pp-mate'](b);}],
  ['lesson-demo',     async(b)=>{await LS.states['demo-end'](b);}],
  // #413, AND THE GATE COULD NOT HAVE SEEN 4b's DEFECT WITHOUT IT. The 8.83px spill the external supervisor
  // measured is on the lesson PRACTICE row - the four buttons under the board after "Now I'll try it" - and
  // this file's eleven states did not include it. `48-lesson-flow.js` drives that row with 221 assertions and
  // pins each button's rect at four geometries; what it does not do is compare a label's ink to its own box,
  // which is the whole of 4b. Two gates over one row, each blind to the other's question.
  ['lesson-practice', async(b)=>{await LS.states['practice-m0'](b);}],
  // #545 item (20): the lesson practice line played through to 'Complete!' - placed HERE, after lesson-practice, because
  // its driver starts from the lesson list and a walk that reaches it from the RANK UP overlay cannot open a row.
  // #547 item (90) made hints start OFF, so the drive's practice run is now FLAWLESS and the app raises its 2.8s
  // 'Line learned · flawless' bank toast (chess.jsx, celebrate kind 'bank', position:fixed at the top) - measured covering
  // lesson-note's centre and adding one 'occluded' control. The invariants are about the screen at rest, so wait the toast
  // out (it clears itself; 5s cap) rather than re-pin the count to a transient.
  // RE-KEYED [#555 B2]: AUD-L12's finish card (5d73f82a, 1bbd3553) sits over the lesson footer at Complete!, so this state enters by the
  // card's X (drive/lesson.js practice-complete-closed, which throws if no card was there), as gates 157, 172, 227 and 48 do since 9c8521c0:
  // the pins below describe the footer row at Complete!, which with the card up is under it (5 occluded, 2 rows read instead of 3).
  ['lesson-complete', async(b)=>{await LS.states['practice-complete-closed'](b);
    await b.page.waitForFunction(()=>!/Line learned, no mistakes/.test(document.body.innerText||''),null,{timeout:5000}).catch(()=>{});await b.settle(300);}],
  ['puzzles',         async(b)=>{await PZ.states['train-first'](b);} /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */],
  // #423, AND IT IS THE ANTAGONIST'S FINDING RATHER THAN A TIDY-UP. The twelve screens had the UNSOLVED puzzle
  // board only. The moment the player solves it, `pz-bottom` re-renders from five controls to two - a 46x44
  // back chevron and a full-width `Next >` - and that row's glyph heights are 20 against 16, a spread of 4 at
  // all three geometries, whose signature was in no pin. So the headline invariant-2 assertion had a RED it was
  // structurally unable to produce, on the commonest outcome in the Puzzles tab. Twelve screens is not the app,
  // and "zero unpinned spreads" is a claim about what was visited.
  ['pz-solved',       async(b)=>{await PZ.states['first-solved'](b);}],
  // #545, item (20) [jobs/suite-never-asserts-after-a-success-2026-09-27]: THE OTHER TWO SUCCESS STATES (pz-rankup is
  // at the END of this list and lesson-complete after lesson-practice - see each entry). The suite took
  // no assertion after a success, which is where four of Kunal's thirteen findings live. pz-solved was added at
  // #423; these are the two the job names that were still absent - the RANK UP overlay on the 10th Novice solve, and
  // a lesson's practice line played through to 'Complete!' (listed after lesson-practice above). Same detectors, two more
  // states, no new rule.
  ['rev-summary',     async(b)=>{await R.states['summary'](b);}],
  ['rev-ply31',       async(b)=>{await R.states['moves-ply31'](b);}],
  ['rev-last-engine', async(b)=>{await R.states['moves-last-engine'](b);}],
  ['rev-why-open',    async(b)=>{await R.states['why-open'](b);}],
  ['rev-more-sheet',  async(b)=>{await R.states['more-sheet'](b);}],
  // #404, AND THIS ONE IS HERE BECAUSE THE GATE'S FIRST VERSION HAD ITS BLIND SPOT POINTED STRAIGHT AT IT.
  // `rev-playout` (the "why" button) and `rev-best` (the "best <san> ›" pill) are MUTUALLY EXCLUSIVE branches of
  // the same conditional in chess.jsx:5366-5374, and #404 edited BOTH in the same two lines of diff. The five
  // review states above reach plies 0, 10, 31, 33 and - `why-open`, deterministically, three runs identical -
  // ply 19, which is a Brilliant move. So every one of them renders the branch that was fixed and not one of
  // them renders the branch beside it. The #404 antagonist pass found that by walking all 34 plies.
  // Ply 30 is 15...Nxd7 ?? Blunder, best Qxd7: the largest `rev-best` overrun in the reference game.
  // RE-KEYED [#555 B2 seat 4, the run's landing blocker: c892eb83 (gate 951 TC-951e) closes the grade sheet whenever Review shows its summary,
  // which moves-ply0 passes through. Until then this state INHERITED the sheet left open by rev-last-engine and rev-why-open earlier in the walk -
  // the very defect c892eb83 fixed (a sheet that outlived its screen) - and rev-best lives in that sheet on an upright phone (q19 C). Bisected
  // with CT_INV_GEOS=kunal730: a9ac4366's tree 171/6 and c892eb83's 169/8, the two new reds this state's. So the state now opens the sheet the
  // way he does, by the why chip (R.gradeSheet, a no-op where the pill is inline), and measures what it measured on every tree before.
  ['rev-best-ply30',  async(b)=>{await R.states['moves-ply0'](b);await R.goPly(b,30);await b.settle(600);await R.gradeSheet(b,true);await b.settle(400);}],
  // #545 item (20): the RANK UP overlay on the 10th Novice solve, LAST in the walk on purpose: its driver seeds nine
  // solved puzzles into storage and leaves a modal overlay up, and measured in this gate the next screen's driver
  // (rev-summary) then timed out at 320x568, so any screen after it would be measuring the overlay's leftovers.
  ['pz-rankup',       async(b)=>{await PZ.states['rankup'](b);}],
];

// THE ONE RESIDUAL THIS GATE PINS RATHER THAN HIDES, and it is not mine to close. #404.
// At 320x568, ply 30, `[data-ct="rev-best"]` is clientWidth 45 against scrollWidth 86 and the pill reads
// "best Qx" - about 28px of "Qxd7" and the whole "›" painted outside the box that clips them, no ellipsis. It
// is a RESIDUAL AND NOT A REGRESSION: the shipped #400 bundle cuts the same text by 44.74px and the chevron by
// 55.1px at the same ply, so #404's padding change improved it by roughly 17px and did not close it.
// WHY IT IS NOT CLOSED HERE. The row is nowrap and holds three pieces of information at 320 - the move played,
// the verdict, and the best move - and every remaining way to make it fit spends one of them: drop the "best"
// prefix and "Qxd7 ›" beside "?? Blunder" is ambiguous; drop the verdict word and the pill stops saying what
// happened; wrap the row and the board moves on the smallest screen, which #371 and the board-is-sacred rule
// both forbid without asking. That is a product choice with a real cost either way, so it went to Kunal on the
// Decision Desk with a screenshot and three options rather than being decided here at 03:00.
// Pinned exactly as 35-width-containment pinned its own 38.9px: the value is asserted, so if it is FIXED this
// goes red and the pin comes out, and if it gets WORSE this goes red too. Scoped by state, geometry AND
// data-ct, so the exclusion cannot widen to cover a second defect that appears beside it.
// #413 MAKES IT A TABLE, ONE ROW PER GEOMETRY, AND THE SECOND ROW IS THE FINDING OF THE PASS. Adding the
// 375x568 column put this residual on a SECOND geometry, and the numbers there are not merely similar to the
// 320x568 ones - they are THE SAME NUMBERS: [data-ct="rev-best"] is clientWidth 45 against scrollWidth 86 at
// both, "Qxd7" cut 27.74px and "›" 36.1px at both. THE ROW EXPLAINS IT AND I MEASURED THE WRONG ROW FIRST:
// [data-ct="rev-move-line"] and [data-ct="rev-compact"] are 286.00px at BOTH 320x568 and 375x568, and
// 371.03px at 375x679 and 375x730. The first version of this comment said "both have the same 230.88px
// board" - 230.88 is the LESSON practice row, measured in the same pass for the other half of this work and
// carried across into an explanation of a different screen. The antagonist pass disputed it with a
// measurement and it was wrong by 33.12px, INSIDE THE ASSERTION STRING BELOW, which the log prints twice a
// run. The thesis survives the correction: the review row follows the board, the board is fit to HEIGHT, so
// two viewports of the same height give the same row whatever their width.
// AND THE CLAIM THAT FOLLOWED IT WAS TOO BROAD. "Every SHORT phone" is not what this measures: at 375x679
// `rev-best` is clientWidth 100 against scrollWidth 100 and nothing is cut at all. So it is the two 568-tall
// columns that carry it, and what a taller viewport buys is a wider row (371.03) rather than a wider phone.
// Either way a defect filed as "at 320 the Review screen says the best move was Q" is NOT a smallest-phone
// defect, and the flag `rev-best-reads-best-Q-at-320` says "nobody on Kunal's phone would ever see it" on the
// strength of one geometry. Pinned per geometry with its own count so it still goes red if it moves in either
// direction at either size, which is what a pin is for; it is Kunal's to close (needsKunal, P1, on the Desk).
// #492: THE COUNT IN THE PARAGRAPH ABOVE IS NOW HISTORY AND IS WITHDRAWN AS A STATEMENT ABOUT THE CURRENT
// BUNDLE [R18]. Everything above describes TWO cut nodes - '"Qxd7" cut 27.74px and "" 36.1px' - measured on the
// #400 era. On 431326911ca7 it is ONE: the move text is no longer cut and only the chevron is, at 5.84px of ink
// with client 45 against scroll 56. The ARITHMETIC and the thesis above are unaffected and still explain the
// row; only the number of cut nodes changed, and it changed in the direction of a fix. MOVED PINS note A
// carries the measurement and the cause. The pin moved from 2 to 1 and did not come out, because the chevron
// is still cut and that half is still Kunal's.
// #547 item (103) RETIRED THIS RESIDUAL TO ZERO, AND THE PIN IS KEPT AT 0 RATHER THAN DELETED: with the verdict word dropped on a
// narrow row (Kunal's 'drop-word'), "rev-best" measures 58.2 wide with scrollWidth no longer above clientWidth, so it cuts
// nothing - the chevron's 5.84px included. Deleting the row would lose this gate two assertions (the ratchet forbids that) and
// stop saying where the cut used to be; at cuts:0 it reds the day the cut comes back, and the general no-cut line still runs.
const PINNED=[{state:'rev-best-ply30',geo:'se',anc:'rev-best',cuts:0,tol:3.5},
              {state:'rev-best-ply30',geo:'short375',anc:'rev-best',cuts:0,tol:3.5}];
const pinFor=(g,name)=>PINNED.find(p=>p.geo===g&&p.state===name)||null;

// #413 ADDS short375 (375x568), AND IT IS THE POINT OF THE PASS RATHER THAN A TIDY-UP: 4b's defect is
// INVISIBLE at 320x568 and at 375x730 and appears only in the wide-and-short corner, because the label's
// branch is chosen by the BOARD width (which is the same 230.88 at 375x568 and 320x568) while the row's own
// width is not. `35-width-containment.js` gained this column at #406 for the same corner. It is the only
// size in lib.js GEOS with width >= 360 AND height <= 600.
// CT_INV_GEOS narrows the geometry loop for the negative-control loop ONLY. It is opt-in, it is printed
// loudly when set, and gates.sh never sets it - a filter that could reduce coverage in silence is the
// stale-bundle trap wearing another costume. Any control result taken with it set MUST publish the command
// alongside its count: two of six control results published for gate 49 turned out to be subset runs with
// bare numbers (#411, #412), which nobody could reproduce.
const ALL_GEOS=['se','kunal730','short375','kunal761'];   /* #555 B2, jobs/widen-the-input-space part (e): his phone (R19) joins the sweep, invariants 1-3 pinned there (ROW_PIN, COVERED_PIN, SMALL_PIN, ICON_PIN 'kunal761'); invariant 4's readability pins stay at READ_PIN_GEOS */
const GEOS=process.env.CT_INV_GEOS?process.env.CT_INV_GEOS.split(','):ALL_GEOS;

L.run(async()=>{
  /* TC-INV-12b [#554 item 116 and the half of jobs/gate-11-and-26-practice-pins-are-insensitive-to-the-430-defect-2026-09-30 left at #554
     n40]: the ROW_PIN for a lesson screen infers a wrap from a COUNT of control rows and none of this file's geometries is a no-headroom one,
     so the lesson moves line is read by its own height at 320x540 - the geometry gate 11's TC-LS-046b uses - at the demo's end, where the
     whole line is in it. CT_INV_ONLY_12B=1 runs this block alone (its control runs). */
  {const b=await L.launch({geo:'w320h540',name:'inv-12b-320x540',store:{}});
    try{await b.open();await LS.states['demo-end'](b);await b.settle(600);
      const mh=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="lesson-moves-line"]');if(!r)return null;const q=r.getBoundingClientRect();
        const tops=[...new Set([...r.querySelectorAll('[data-lm-ply]')].map(e=>Math.round(e.getBoundingClientRect().top)))];
        return {h:Math.round(q.height*10)/10,n:r.querySelectorAll('[data-lm-ply]').length,tops,sw:r.scrollWidth,cw:r.clientWidth};});
      L.say(!!mh&&mh.n>=8&&mh.sw>mh.cw,'320x540 lesson-demo: TC-INV-12b PRECONDITION the lesson moves line was found with the whole line in it ('+(mh&&mh.n)+' moves) and wider than its box ('+(mh&&mh.sw)+' > '+(mh&&mh.cw)+')',mh);
      L.say(!!mh&&mh.h<=32&&mh.tops.length===1,'320x540 lesson-demo: TC-INV-12b the lesson moves line is ONE line at a no-headroom geometry ('+(mh&&mh.h)+'px, ceiling 32; its moves on '+(mh&&mh.tops.length)+' row(s))',mh);
    }catch(e){L.say(false,'320x540 lesson-demo: TC-INV-12b the run reached the demo end ('+String(e).slice(0,140)+')');}
    await b.browser.close();}
  if(process.env.CT_INV_ONLY_12B){L.note('!! CT_INV_ONLY_12B - TC-INV-12b alone, NOT a coverage run');return;}
  if(process.env.CT_INV_GEOS) L.note('!! CT_INV_GEOS='+process.env.CT_INV_GEOS+' - GEOMETRY-NARROWED RUN, NOT full coverage. '+GEOS.length+' of '+ALL_GEOS.length+' geometries.');
  /* THE SCREEN-WALK COVERAGE LEDGER AND ITS NEGATIVE CONTROL.
     Landed at the 2026-10-03 process burst from jobs/gate26-negative-control, which routes
     flags/gate26-screen-walk-can-revisit-and-skip-and-stays-green-2026-09-18. THE HOLE: every assertion in
     this file is scoped to the screen it is standing on, so a walk that SKIPS a screen simply asserts
     nothing about it and the gate stays GREEN, and a walk that REVISITS one counts it twice into the
     population floors. The gate reported how many screens it measured (`screens:SCREENS.length`, a constant,
     and `measuredScreens>=10`, a floor) and never once asserted WHICH screens it had stood on. That is the
     same shape as #395's frozen denominator: a number that cannot move reporting on a population that can.
     THE LEDGER: one entry per screen actually reached and scanned, asserted per geometry to be EXACTLY the
     declared SCREENS list, each name exactly once. A skip is red, a revisit is red, and the log names which.
     THE DELIBERATE CONTROL, which is the half the job asked for and the half the gates-without-a-negative-
     control ledger says is always the missing one: CT_INV_NC_SKIP=<screen>[,<screen>] drops those screens
     from the walk and CT_INV_NC_DUP=<screen> walks one twice. Either MUST turn this gate RED on the ledger
     assertion below. The input count is ONE SKIP PER DECLARED SCREEN, which is SCREENS.length - 15 on the tree of
     #546. [R18, #546 item (74); jobs/gate-26s-landed-negative-control-publishes-an-input-count-that-contradicts-its-own-
     screen-list-2026-10-04]: this line read "Input count 12 ... the case's stated count" when SCREENS held 13, the
     case it cited stated 6, and the run that landed it reported 26 - three sources, three numbers, none of them 12.
     The count is the list's length and is named that way here so it cannot go stale again as screens are added; a
     case citing this control should carry SCREENS.length, not a literal. It is a property run rather than a
     demonstration at one input [R18]. The controls are env-gated, so a normal
     suite run is unchanged and the control cannot be left switched on by accident: a control run prints a
     loud note, is red by design, and the default-run guard at the foot of this file asserts both are off. */
  const NC_SKIP=(process.env.CT_INV_NC_SKIP||'').split(',').map(x=>x.trim()).filter(Boolean);
  const NC_DUP=(process.env.CT_INV_NC_DUP||'').split(',').map(x=>x.trim()).filter(Boolean);
  const DECLARED=SCREENS.map(([n])=>n);
  if(NC_SKIP.length||NC_DUP.length){
    L.note('!! NEGATIVE CONTROL RUN, NOT A COVERAGE RUN. CT_INV_NC_SKIP='+(NC_SKIP.join(',')||'-')+'  CT_INV_NC_DUP='+(NC_DUP.join(',')||'-')+' - the screen-walk ledger assertion MUST go red. A red here under these variables is the control passing; a GREEN here is the finding.');
    const unknown=[...NC_SKIP,...NC_DUP].filter(n=>!DECLARED.includes(n));
    L.say(unknown.length===0,'the negative control names screens that exist in SCREENS, so a typo cannot read as a passing control',{unknown,declared:DECLARED});
  }
  const WALK=[];
  for(const [name,go] of SCREENS){
    if(NC_SKIP.includes(name)) continue;
    WALK.push([name,go]);
    if(NC_DUP.includes(name)) WALK.push([name,go]);
  }
  {
  for(const g of GEOS)ST.play('the walk at '+g,async()=>{
    const visits=new Map();
    // TC-INV-04c's MEMBER AT kunal730 [#553 B2; Amber: flags/amber-553-home-phone-fit-and-spread]. Until #553 the only ellipsed text the
    // whole kunal730 walk met was Home's DEV BUILD STAMP ('#552 - ... ET (src ...)', painting 0.97 of itself, 552d-all.log). Q13 scales
    // Home to fit 375x730, the stamp's layout width grows and it FITS, so the population went empty and 04c went red - correctly. Do not
    // re-add the stamp as the member: it ellipsed only by an accident of Home's height. The member is now the one se already measures,
    // the Review player bar's name, with the reference game's Black side pasted under its historical name (OPERA_BLACK_LONG), which
    // runs past the bar at 375 where 'DukeKarlCountIsouard99' (198px in a box that grows to 198) does not.
    const b=await L.launch(L.geoOpts({geo:g,store:R.SEED,name:'inv-'+g}));b._ctOperaBlack=OPERA_BLACK_AT[g]||null;
    await b.open();
    L.note(g+' ('+L.GEOS[g].label+')  stamp '+(await b.stamp()));
    let totalRows=0, totalSkipped=0, totalSr=0, srPaths=new Set(), seenAny=0, totalSpill=0, nowrapSeen=0, totalTransient=0, measuredScreens=0, measuredSet=[];
    let ivTabInk=0,ivRowInk=0;   // QA43: how many board-screen button rows the promoted TC-INV-02g read at this geometry   // #550 a5: how many tab-bar rows the promoted TC-INV-02e assertion read at this geometry
    let ivSignalled=0, ivRows=0, ivCtls=0, ivNested=0, ivSvgKid=0, ivCovered=0, ivBoardExcluded=0, ivSeenPins=new Set(), ivIcon={}, ivAllH=new Set(), ivSmall=new Map();
    for(const [name,go] of WALK){
      let reached=true, res=null;
      try{ await go(b); /* #554 item 30: the Review's best-line cards (card 100's engine-on reading) arrive from their own engine after the
           state is reached, and a card under rev-compact's fold is an occluded control - so a screen measured before they land and one
           measured after read different occlusion counts (kunal730 rev-best-ply30 read 0 on one run and 1 on the next, 65779a3a). The walk
           waits, up to 15s, for rev-lines to leave 'pending' wherever it is mounted, so the count is taken in one state, the settled one. */
           await b.page.waitForFunction(()=>{const e=document.querySelector('[data-ct="rev-lines"]');return !e||e.getAttribute('data-state')!=='pending';},null,{timeout:15000}).catch(()=>{});
           await b.settle(300); }catch(e){ reached=false; L.say(false,g+' '+name+': the state could not be reached at all - every ink assertion on this screen is UNRUN, not green',String(e).slice(0,140)); }
      if(!reached) continue;
      await b.settle(450);
      visits.set(name,(visits.get(name)||0)+1);
      res=await b.page.evaluate(SCAN);

      /* ── INVARIANT 2: ONE ICON SIZE PER CONTROL ROW ──────────────────────────────────────────────────
         Every control row's glyph heights must agree within 1px. Unpinned spread is a FAIL; the six
         classes measured on #422 are pinned to their exact heights per geometry, so this goes red the
         day one of them moves in EITHER direction - a fix included, deliberately, so the pin has to be
         retired by hand rather than decaying into an excuse.
         THE REVIEW SUMMARY'S GRADE TABLE CELLS STAY IN THESE ROWS, WITH NO EXCLUSION SELECTOR [#554, item 51; jobs/invariant-2-and-3-
         sheets-and-unswept-screens, the question its #550 outcome left open; the orchestrator's ruling docs/run-answers orchestrator-B15-
         RULE-51-2026-12-01]. Each cell is a button whose glyph is its count, so a row of cells reads one text height and cannot make
         invariant 2 fail; and the population pins (ROW_PIN, COVERED_PIN, the rows counted per screen) were measured with the cells in, so
         they already count the real icon rows alongside them. An exclusion would change every rev-summary pin and guard nothing. */
      const iv=await b.page.evaluate(ROWS);
      ivRows+=iv.rows.length; ivCtls+=iv.ctls; ivNested+=iv.nested; ivSvgKid+=iv.svgKid; for(const h of iv.allH) ivAllH.add(h);
      for(const k of Object.keys(iv.iconH)){ if(!ivIcon[k])ivIcon[k]=new Set(); iv.iconH[k].forEach(x=>ivIcon[k].add(x)); }
      for(const sm of iv.small) ivSmall.set(sm.lab+' '+sm.box, sm.p);
      L.note('    inv2 population: '+iv.ctls+' outermost controls '+JSON.stringify(iv.byWhy)+', '+iv.withGlyph+' with a glyph, '+iv.rows.length+' side-by-side rows; excluded '+iv.nested+' nested, '+iv.svgKid+' svg-internal, '+iv.covered+' occluded, '+iv.inBoard+' in the board (board found: '+iv.boardFound+')');
      for(const c of iv.coveredList) L.note('      OCCLUDED (not a control a finger can reach) '+c.lab+' '+c.box+'  centre hits '+c.hitWas);
      ivCovered+=iv.covered; ivBoardExcluded+=iv.inBoard;
      const rk=g+'/'+name;
      // TC-INV-12 [#549 item (9); jobs/gate-11-and-26-practice-pins-are-insensitive-to-the-430-defect-2026-09-30, gate 26's
      // half of the job's cheaper fix, gate 11's half being TC-LS-046 at #548]: the lesson-practice ROW_PIN below infers the
      // MOVES row's wrap from a COUNT of control rows, which a wrap that keeps both chips in one flex line cannot move. So the
      // MOVES header row is read by its own HEIGHT - found as the grandparent of the Copy chip (moves-copy, #430's hook, not
      // this build's) - and must be one line: 23px measured at se, kunal730 and short375 on #549; two lines measure 46+.
      // RE-KEYED [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, and the half of
      // jobs/gate-11-and-26-practice-pins-are-insensitive-to-the-430-defect-2026-09-30 left at #554 n40]: on an upright phone the lesson's MOVES
      // header row and its Copy chip are gone (Q28: the moves on ONE line under the board, Copy in the More sheet), so the row #430 wrapped no
      // longer exists. What can wrap now is the moves line itself, and it is read by its own HEIGHT and by its moves' tops - on lesson-demo,
      // the demo's END, where the whole line (ten moves) is in it and is wider than its box, so a line allowed to wrap would wrap. The same
      // assertion at a NO-HEADROOM geometry (320x540) is TC-INV-12b, at the top of this file's run.
      if(name==='lesson-demo'){
        const mh=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="lesson-moves-line"]');if(!r)return null;const q=r.getBoundingClientRect();
          const tops=[...new Set([...r.querySelectorAll('[data-lm-ply]')].map(e=>Math.round(e.getBoundingClientRect().top)))];
          return {h:Math.round(q.height*10)/10,n:r.querySelectorAll('[data-lm-ply]').length,tops,sw:r.scrollWidth,cw:r.clientWidth};});
        L.say(!!mh&&mh.n>=8&&mh.sw>mh.cw,g+' '+name+': TC-INV-12 PRECONDITION the lesson moves line was found with the whole line in it ('+(mh&&mh.n)+' moves) and wider than its box ('+(mh&&mh.sw)+' > '+(mh&&mh.cw)+')',mh);
        L.say(!!mh&&mh.h<=32&&mh.tops.length===1,g+' '+name+': TC-INV-12 the lesson moves line is ONE line ('+(mh&&mh.h)+'px, ceiling 32; its moves on '+(mh&&mh.tops.length)+' row(s))',mh);
      }
      if(Object.prototype.hasOwnProperty.call(ROW_PIN,rk)){
        L.say(iv.rows.length===ROW_PIN[rk], g+' '+name+': the screen still presents the '+ROW_PIN[rk]+' side-by-side control rows it presented on #423 - pinned per screen because the headline assertion below is satisfied by an empty set, and a floor over the whole sweep had 14 rows of slack to hide a screen going silent in',
          {want:ROW_PIN[rk], got:iv.rows.length, rows:iv.rows.map(r=>r.sig)});
        /* #553 B3 [jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30, the 15 Nov checker's gap]: A
           CONTROL REACH PROVES A FINGER CAN REACH IS NOT COUNTED AS OCCLUDED. Where REACH_PIN names a screen, REACH runs HERE, before the
           count, and the controls it finds reachable come off the excluded count; the count pinned is the occluded controls a finger
           cannot reach. se/rev-summary: 20 occluded, the 4 grade cells reachable by the summary's own scroller, so 16 - the Review
           screen's menu, moves and toolbar and the tab bar behind the opaque summary. The verdict lines below reuse this one reading. */
        let _reachVs=null,_reachN=0;
        if(Object.prototype.hasOwnProperty.call(REACH_PIN,rk)){_reachVs=await b.page.evaluate(REACH,REACH_PIN[rk].spec);_reachN=_reachVs.filter(v=>v.reachable).length;await b.settle(200);}
        /* #554 item 30 [jobs/441-three-controls-left-the-scanners-reach-when-the-grade-counts-changed-2026-09-30, outcome_554's
           whatIsLeft: 'other screens and geometries have no reach pin, so their counts are still raw occluded counts']: TC-INV-16. On
           EVERY other pinned (geometry, screen) with a control occluded at rest, REACH runs over ALL of them (spec {}), the reachable
           ones come off the excluded count exactly as on the REACH_PIN screens, and how many were reachable is pinned per screen in
           REACH_ALL_PIN - so a control a finger can scroll to is no longer counted as excluded anywhere, and one that stops being
           reachable reddens the count AND the reach pin. Its precondition (every occluded control was picked) is its own line. */
        else if(iv.covered>0){
          _reachVs=await b.page.evaluate(REACH,{});_reachN=_reachVs.filter(v=>v.reachable).length;await b.settle(200);
          INV16_SEEN.add(rk);
          for(const v of _reachVs) if(v.reachable) L.note('      REACH '+v.lab+' at rest hits '+v.hitAtRest+' -> REACHABLE by scrolling '+v.via+' on '+v.axis+' (moved '+v.moved+'px)');
          L.say(_reachVs.length===iv.covered, g+' '+name+': TC-INV-16 PRECONDITION the reach verdict was taken over every control occluded at rest ('+_reachVs.length+' of '+iv.covered+')',{picked:_reachVs.length,covered:iv.covered});
          if(Object.prototype.hasOwnProperty.call(REACH_ALL_PIN,rk)) L.say(_reachN===REACH_ALL_PIN[rk], g+' '+name+': TC-INV-16 exactly '+REACH_ALL_PIN[rk]+' of the '+iv.covered+' controls occluded at rest are reachable by a finger (its scroller, scrolled, brings its centre on screen where it hit-tests to the control itself) and come off the excluded count',
            {want:REACH_ALL_PIN[rk], got:_reachN, reachable:_reachVs.filter(v=>v.reachable).map(v=>v.lab+' via '+v.via+'/'+v.axis)});
          else L.say(_reachN===0, g+' '+name+': TC-INV-16 none of the '+iv.covered+' controls occluded at rest is reachable by a finger (no REACH_ALL_PIN entry, so the pin is 0)',{got:_reachN, reachable:_reachVs.filter(v=>v.reachable).map(v=>v.lab+' via '+v.via+'/'+v.axis)});
        }
        L.say(iv.covered-_reachN===COVERED_PIN[rk], g+' '+name+': exactly '+COVERED_PIN[rk]+' controls are excluded as occluded'+(_reachVs?(' and out of a finger\'s reach ('+iv.covered+' occluded at rest, '+_reachN+' of them reachable by scrolling, TC-INV-13)'):'')+', as on #423 - an exclusion that grows is coverage lost, and this one can only ever hide a defect rather than invent one, so it is pinned and not merely counted',
          {want:COVERED_PIN[rk], got:iv.covered-_reachN, occludedAtRest:iv.covered, reachable:_reachN, which:iv.coveredList});
        // #492: THE IDENTITY, NOT ONLY THE COUNT. See the COVERED_LABELS note above - a count pin is a blank
        // cheque for the NEXT exclusion, and this assertion is what closes it. Reddens on a different second
        // exclusion at an unchanged count, which the count assertion above cannot see.
        // TC-INV-15 [batch 13, #552 subset run]: THE ONE EXTRA EXCLUSION ON THESE EIGHT (geometry, screen) PAIRS IS THE EXPLANATION
        // LINE, AND A FINGER CAN REACH IT. The +1 in COVERED_PIN above is a count, and a count admits any replacement; so it is tied
        // here to the control the gate 21 fix moved (rev-why-txt, by its own label), to what covers it at rest (rev-row1, and only
        // that), and to the remedy (scrolling rev-compact, an overflow-y:auto box, to its end puts the line's centre on screen and
        // under the finger). Each is its own assertion, so a missing line or an empty list reports red, never a vacuous pass.
        if(INV15.has(rk)){
          const ex=await b.page.evaluate(()=>{const w=document.querySelector('[data-ct="rev-why-txt"]');return w?{lab:w.getAttribute('aria-label')||'',last:w.getAttribute('data-last')}:null;});
          L.say(!!ex&&ex.last==='1',g+' '+name+': TC-INV-15 PRECONDITION the explanation line is rendered and placed after the switched-on line (data-last)',ex);
          const mine=(iv.coveredList||[]).filter(c=>ex&&c.lab&&ex.lab.startsWith(c.lab));
          L.say(mine.length===1,g+' '+name+': TC-INV-15 exactly one excluded control is the explanation line, matched by its label ('+mine.length+')',{which:iv.coveredList,why:ex&&ex.lab.slice(0,60)});
          // On rev-more-sheet the more sheet is OPEN over the screen, so the line is covered by the sheet like the other controls
          // excluded there, and no scroll reaches under an open sheet: that state asserts the sheet is the cover and nothing more
          // (measured on trial a21a50ce202d: hitWas rev-sheet-items at 320x568 and 375x667, the reach check false there by design).
          const sheetUp=name==='rev-more-sheet', cover=sheetUp?'rev-sheet-items':'rev-row1';
          L.say(mine.length===1&&mine[0].hitWas===cover,g+' '+name+': TC-INV-15 and what covers it at rest is '+(sheetUp?'the open more sheet (rev-sheet-items), as for the other controls excluded on this screen':'rev-row1, the row below the scroll box'),{mine});
          if(!sheetUp){
          const reach=await b.page.evaluate(async()=>{const rc=document.querySelector('[data-ct="rev-compact"]'),w=document.querySelector('[data-ct="rev-why-txt"]');if(!rc||!w)return null;
            const st0=rc.scrollTop;{const ar=rc.getBoundingClientRect(),er=w.getBoundingClientRect();rc.scrollTop+=er.top+er.height/2-(ar.top+rc.clientTop+rc.clientHeight/2);} /* #554 item 30: CENTRE the line in rev-compact as a finger would, not scroll to the end - since the best-line cards sit after it in the band, the end carried the line out of the top of the box (top 210 at 320x568, hitsSelf false on the lead head bf82b579) */await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            const q=w.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
            const out={ov:getComputedStyle(rc).overflowY,st:rc.scrollTop,top:Math.round(q.top),bot:Math.round(q.bottom),vh:innerHeight,hitsSelf:!!h&&w.contains(h)};
            rc.scrollTop=st0;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));return out;});
          L.say(!!reach&&/auto|scroll/.test(reach.ov)&&reach.st>0&&reach.hitsSelf&&reach.bot<=reach.vh,g+' '+name+': TC-INV-15 scrolling rev-compact until the line sits in its middle (a finger can: overflow-y '+(reach&&reach.ov)+') brings the explanation line on screen and its tap lands on it',reach);
          }
        }
        if(Object.prototype.hasOwnProperty.call(COVERED_LABELS,rk)){
          const gotLabs=iv.coveredList.map(c=>c.lab).sort();
          const wantLabs=COVERED_LABELS[rk].slice().sort();
          L.say(gotLabs.length===wantLabs.length&&gotLabs.every((v,i)=>v===wantLabs[i]),
            g+' '+name+': the occluded set is EXACTLY the controls it was pinned to by identity, not merely the same NUMBER of them - a count pin admits any replacement and this does not [#492, upheld antagonist veto]',
            {want:wantLabs, got:gotLabs, which:iv.coveredList});
        } else {
          L.note('      occluded set NOT identity-pinned at this (geometry, screen) - count only. COVERED_LABELS carries '+Object.keys(COVERED_LABELS).length+' of '+Object.keys(COVERED_PIN).length+' entries and the rest are a count pin alone.');
        }
        if(Object.prototype.hasOwnProperty.call(REACH_PIN,rk)){
          const rp=REACH_PIN[rk];
          const vs=_reachVs||await b.page.evaluate(REACH,rp.spec);   // #553 B3: read once, before the count above
          for(const v of vs) L.note('      REACH '+v.lab+' at rest hits '+v.hitAtRest+' -> '+(v.reachable?('REACHABLE by scrolling '+v.via+' on '+v.axis+' (moved '+v.moved+'px)'):'UNREACHABLE ('+v.scrollersTried+' scrollers tried)'));
          L.say(vs.length===rp.n, g+' '+name+': TC-INV-13 PRECONDITION the occluded controls this verdict is about were found - '+rp.n+' picked by '+JSON.stringify(rp.spec)+', so the verdict below is not over an empty set',
            {want:rp.n, got:vs.length, picked:vs.map(v=>v.lab)});
          L.say(vs.length>0&&vs.every(v=>v.reachable===rp.want), g+' '+name+': TC-INV-13 every control the occlusion test excludes here is '+(rp.want?'REACHABLE':'UNREACHABLE')+' by a finger - its scroller, scrolled, brings its centre on screen where it hit-tests to the control itself - so the exclusion is a scroll position and not a buried control [#549 item (75)]',
            {want:rp.want, verdicts:vs});
          await b.settle(200);
        }
      } else {
        L.note('      NOT PINNED at this geometry: row and occlusion counts are REPORTED here, not asserted (rows '+iv.rows.length+', occluded '+iv.covered+'). Only the three swept geometries carry population pins.');
      }

      // #545 item (42) [jobs/spec-numbers-disagree-with-the-artefact-they-cite-2026-09-27]: US-INV-02 says "within 1px" and this
      // filter said 1.05 - and compared a value ALREADY ROUNDED by toFixed(1), so a row spreading 1.04px read as 1.0 and passed.
      // The ceiling was decided as 1px by jobs/desk-route-invariant-2-ceiling-1px-or-105px-2026-09-28 (decisionByOrchestrator_
      // 2026_10_27, "Kunal's commission as written"). So the comparison is now the RAW spread against 1.0, and every row in the
      // band the old rule excused, (1.00, 1.05], is printed - it is the band this change could newly redden.
      for(const r of iv.rows) if(r.rawSpread>1.0&&r.rawSpread<=1.05) L.note('      TC-INV-02a band (1.00, 1.05], newly in scope at #545: '+r.sig+' raw spread '+r.rawSpread.toFixed(3));
      const spread=iv.rows.filter(r=>r.rawSpread>1.0);
      const unpinned=[], pinMoved=[];
      for(const r of spread){
        const pin=pinRow(r.sig);
        if(!pin){ unpinned.push(r); continue; }
        ivSeenPins.add(pin.sig+'@'+g+'/'+name);
        const want=pin.h[g]||pin.h[widthOf(g)]||pin.h['*'];   // #550 a21: a geometry key first (the header row depends on height)
        const got=r.heights;
        const same=want&&want.length===got.length&&want.every((v,i)=>Math.abs(v-got[i])<=0.6);
        if(!same) pinMoved.push({sig:r.sig,want,got});
      }
      L.say(unpinned.length===0, g+' '+name+': TC-INV-02a every control row that is not a pinned known failure has ONE glyph height across the row, within 1px - the relationship assertion this suite had none of (invariant 2, Kunal 2026-09-15)',
        unpinned.length? {rows:unpinned.map(r=>({row:r.par,spread:r.spread,kids:r.kids}))}
                        : {rowsChecked:iv.rows.length, pinnedHere:spread.length, worstAllowed:spread.length?Math.max(...spread.map(r=>r.spread)):0});
      L.say(pinMoved.length===0, g+' '+name+': TC-INV-02b every pinned invariant-2 failure still measures EXACTLY what it measured on #422 - a pin that moves is red whether it got better or worse, so a fix has to retire its pin on purpose',
        pinMoved.length? pinMoved : {pinsHere:spread.map(r=>r.sig)});
      for(const r of spread) L.note('    INV2 PINNED spread '+r.spread+'px  '+r.par+'  '+r.kids.map(k=>k.lab+' box '+k.gh+' INK '+k.ink+' ('+k.via+',fs'+k.fs+')').join(' | '));
      for(const r of unpinned) L.note('    INV2 UNPINNED spread '+r.spread+'px  '+r.par+'  '+r.kids.map(k=>k.lab+' box '+k.gh+' INK '+k.ink+' ('+k.via+',fs'+k.fs+')').join(' | '));
      // #545 item (77) [jobs/invariant-2-measures-the-box-not-the-ink]: the header said the ink is "printed beside every row", and
      // it was printed only beside rows the BOX method already flagged - so the very rows this hole is about (equal boxes, unequal
      // strokes, box spread <= 1px) printed nothing, and the tab bar's 13.93..18.15 lived only in the job's prose. REPORTED, NOT
      // ASSERTED: changing what invariant 2 measures is not the build lane's call (the job's `authority` field), so this line
      // changes no verdict. It lists every row the box method passes whose members are all SVGs with ink spreading past 1px.
      // TC-INV-02e [#548 item (144); the orchestrator's ruling of 4 Nov on jobs/invariant-2-measures-the-box-not-the-ink]: THE INK
      // MEASURE, REPORT-ONLY, BESIDE THE BOX METHOD, which stays the asserted measure. One line per row of two or more glyphs whose INK
      // heights (the painted shapes for an SVG, the glyph rect for text - gates/lib.js INK_RECT is the same union, as a helper for other
      // gates) spread past 1px, whatever the box method said. It prints and never fails this batch; promotion to an assertion waits on
      // the app defects it finds.
      for(const r of iv.rows){
        const ik=r.kids.map(k=>k.ink).filter(x=>typeof x==='number');if(ik.length<2)continue;
        const isp=Math.max(...ik)-Math.min(...ik);
        /* #550 answer a5 [the orchestrator's ruling a5 on this job]: PROMOTED FOR THE TAB BAR, the row the testCase names: its five icons now
           paint one height (chess.jsx _navIcon), so a spread past 1px is red. Every other row stays report-only: the ruling equalised the
           two rows it named, and a row such as the result row's three-dot More (3.5px of ink by design) is not a defect this measure can see. */
        /* batch 17 QA43 (jobs/qa29-report-only-ink-rows-at-375x761-2026-12-15; the orchestrator's ruling, option 1): PROMOTED FOR THE BOARD
           SCREENS' BUTTON ROWS - Review's bottom row, the game row, the puzzle row, the drill row, Tactics' row and the lesson foot row. Their icons
           are fixed to ONE PAINTED SIZE, read as the ink's LARGER SIDE (inkE: painted width or height, whichever is more - the app's own rule for
           icons, RowIcon's 'about 19.5 of ink on its larger side'; height alone calls the three dots 4.9 and the eye 13.3 beside 19 for shapes that
           are wide by design). TOLERANCE 1px, the tab bar's ceiling above: the rows' icons sit at 19.0..19.7 (Review's at 18.0, inside its 20
           boxes), and 1px is the screen's own pixel, under which the antialiased stroke edge cannot be told apart. Only svg members count: a
           member drawn as text (the lesson demo's amber Now I'll try it, a hand emoji) has no readable ink, only its line box, so it is LISTED and
           left out rather than compared - never credited. */
        if(/\[(rev-row1|play-ctlrow|pz-row|drill-row|tactics-row|lesson-icon-row)\]/.test(r.par)){
          const sv=r.kids.filter(k=>k.via==='svg'&&typeof k.inkE==='number'),tx=r.kids.filter(k=>!(k.via==='svg'&&typeof k.inkE==='number'));
          if(sv.length>=2){ivRowInk++;const es=sv.map(k=>k.inkE),esp=Math.max(...es)-Math.min(...es);
            L.say(esp<=1.0,g+' '+name+': TC-INV-02g '+r.par.replace(/^.*>/,'')+' paints ONE icon size - the ink\'s larger side spreads '+esp.toFixed(2)+'px, ceiling 1px ('+sv.map(k=>k.lab+' '+k.inkE).join(', ')+(tx.length?'; not compared, drawn as text: '+tx.map(k=>k.lab).join(', '):'')+')',{esp,kids:sv.map(k=>({lab:k.lab,inkE:k.inkE})),text:tx.map(k=>k.lab)});}
          continue;}
        if(/\[tabbar\]/.test(r.par)){ivTabInk++;L.say(isp<=1.0,g+' '+name+': TC-INV-02e the tab bar\'s five icons PAINT one height - ink spread '+isp.toFixed(2)+'px, ceiling 1px ('+r.kids.map(k=>k.lab+' '+k.ink).join(', ')+')',{isp,kids:r.kids.map(k=>({lab:k.lab,ink:k.ink}))});continue;}
        if(isp>1.0) L.note('    TC-INV-02e (report only, never fails) INK spread '+isp.toFixed(2)+'px, box spread '+r.spread+'px  '+r.par+'  '+r.kids.map(k=>k.lab+' '+k.via+' INK '+k.ink).join(' | '));
      }
      for(const r of iv.rows){
        if(r.rawSpread>1.0||!r.kids.every(k=>k.via==='svg'&&typeof k.ink==='number'))continue;
        const ik=r.kids.map(k=>k.ink), isp=Math.max(...ik)-Math.min(...ik);
        if(isp>1.0) L.note('    INV2 BOX-BLIND (reported, not asserted) box spread '+r.spread+'px, INK spread '+isp.toFixed(2)+'px  '+r.par+'  '+r.kids.map(k=>k.lab+' box '+k.gh+' INK '+k.ink).join(' | '));
      }

      /* ── THE GRADE LADDER MUST ACCOUNT FOR EVERY MOVE (#421) ────────────────────────────────────────
         jobs/split-excellent-out-of-best. `classify()` (chess.jsx:347) produces SIX grades including
         Excellent, and `_sideStats` (chess.jsx:3339) used to fold it away with
         `else if(L==='Best'||L==='Excellent')c.Best++;` - so every Excellent move in every game was
         counted as Best, the summary showed NINE grades where US-R03 (chess.jsx:4425) and chess.com both
         say ten, and the Best column the user read was not a Best count. Measured on the Opera Game: White
         Best was 6 and is now Best 5 + Excellent 1; Black was 9 and is now 7 + 2.

         THE PARTITION SUM IS NOT THE ASSERTION THAT WOULD HAVE CAUGHT IT, AND THIS COMMENT USED TO SAY IT
         WAS. Corrected at the 2026-10-03 process burst from jobs/fix-two-gate-comments-that-mislead, whose
         measurement is the reason: folding Excellent into Best PRESERVES the partition, so the sum is blind
         to the exact #421 defect it was credited with. Control NC-A (all three #421 sites reverted, md5
         d5246437df65), full gate 26 at three geometries: 173 pass / 9 fail, and the three reds per geometry
         were the LADDER-MEMBERSHIP assertions (ten grades reporting rows:9, Excellent has its own bucket,
         LADDER order) while BOTH SUM assertions stayed GREEN at 17 and 16. #421's own run report recorded
         this and the comment was never corrected, so every reader since has been told the wrong thing.
         DO NOT TRIM THE THREE LADDER-MEMBERSHIP ASSERTIONS AS REDUNDANT: they are the only assertions in
         this file that catch a grade fold, and the sum does not cover them.
         WHAT THE SUM IS STILL WORTH, stated so the correction does not overshoot: it needs no known-good
         answer, only internal consistency, so it catches a ply counted twice or lost entirely - a different
         class from a fold. Every ply lands in exactly ONE bucket: `_sideStats` counts Book with an early return,
         and `Miss` RELABELS Mistake or Blunder (chess.jsx:3266) rather than sitting on top of one, so the
         buckets PARTITION. That was measured by the orchestrator across seven real games before this gate
         was written (the brief's warning that Miss might overlay was withdrawn), which is why the form
         here is the simple sum and not sum-minus-Miss. Getting that backwards would have produced a gate
         that fails on correct output, which is worse than no gate.

         The per-side ply counts are the FIXTURE's: R.states['summary'] imports the Opera Game, 17 white
         moves and 16 black. If that fixture ever changes these two numbers go red, and that is correct -
         they are not a property of the app, they are a property of the game being graded, and the gate
         says so rather than deriving them from the thing under test. */
      if(name==='rev-summary'){
        const LADDER=[...L.GRADES];
        const grades=await b.page.evaluate((LAD)=>{
          const panel=document.querySelector('[data-ct="rev-summary"]');
          if(!panel)return null;
          const rows=[...panel.querySelectorAll('div')]
            .filter(d=>/1fr 56px 56px/.test(d.style.gridTemplateColumns||''))
            .map(d=>(d.innerText||'').split('\n').map(x=>x.trim()).filter(Boolean))
            .filter(c=>c.length>=3&&LAD.indexOf(c[0])>=0);
          const out={};
          for(const c of rows){const w=parseInt(c[c.length-2],10),bk=parseInt(c[c.length-1],10);
            if(Number.isFinite(w)&&Number.isFinite(bk))out[c[0]]={w,b:bk};}
          // jobs/gate-26-grade-table-nonvacuity-assertion-passes-on-an-empty-object-2026-10-10:
          // the panel can exist with zero matching rows (selector drift), in which case out stays
          // {} - truthy - and the !!grades check below would be satisfied by an empty table. Return
          // null here so the absent-panel case and the unmatched-row case are indistinguishable to
          // every assertion that follows, which is exactly what that L.say's own text claims.
          if(Object.keys(out).length===0)return null;
          return out;
        },LADDER);
        L.say(!!grades,g+' rev-summary: the grade table was found and read (non-empty), so the ladder assertions below are not vacuous',grades&&Object.keys(grades).length);
        if(grades){
          const got=Object.keys(grades);
          L.say(got.length===10,g+' rev-summary: the summary shows all TEN grades US-R03 specifies - Excellent is its own row and is not folded into Best (#421)',{rows:got.length,got});
          L.say(got.indexOf('Excellent')>=0,g+' rev-summary: Excellent has its own bucket',got.join(','));
          L.say(JSON.stringify(got)===JSON.stringify(LADDER),g+' rev-summary: the ten rows are in LADDER order, best to worst',got.join(','));
          const sum=(sd)=>LADDER.reduce((a,k)=>a+((grades[k]&&grades[k][sd])||0),0);
          const W=sum('w'), B=sum('b');
          L.note('      grade ladder: '+LADDER.map(k=>k+' '+(grades[k]?grades[k].w+'/'+grades[k].b:'-')).join(', '));
          L.say(W===17,g+' rev-summary: WHITE grade counts sum to the 17 moves White played - every ply is in exactly one bucket, so no category is silently dropped (#421)',{sum:W,movesPlayed:17});
          L.say(B+1===16,g+' rev-summary: BLACK grade counts sum to the 16 moves Black played, less its one FORCED move (16...Nxb8, the only legal reply), which the summary leaves out as chess.com does (#421; #550 item 20)',{sum:B,forced:1,movesPlayed:16});
        } else {
          // THE FIVE ARE NAMED, NOT DROPPED [#545, item (61);
          // jobs/26-invariants-drops-five-ladder-assertions-silently-on-main-when-rev-summary-does-not-resolve-2026-10-13].
          // When the panel or its rows do not resolve, the L.say(!!grades) above is the one red, and the five ladder
          // assertions below it do not run. This section's PASS total is a cross-run integrity figure, so a silent
          // minus five must carry its reason in the log - the same shape as gates/regress/67-sel-cls-consumers.js's own
          // else branches, which exist because every() and a negated test() are both TRUE over nothing.
          L.note(g+' rev-summary: TEN-GRADES, EXCELLENT-BUCKET, LADDER-ORDER, WHITE-SUM-17 and BLACK-SUM-16 NOT RUN and NOT COUNTED AS PASSES: the grade table did not resolve, so there is nothing to assert them over. The red is the "grade table was found and read" line above; this section reads five fewer PASS lines than a run in which the panel resolves.');
        }
      }
      seenAny+=res.seen.inked;
      totalRows+=res.rows.length; totalSkipped+=res.skipped.length; totalSr+=(res.srSkipped||[]).length; (res.srSkipped||[]).forEach(x=>srPaths.add(name+': '+x.el));
      // PRESENCE FIRST: an empty screen scans clean, so a zero-ink screen is not evidence of anything (#385).
      L.say(res.seen.inked>=6, g+' '+name+': the screen actually painted text for the scanner to measure - a clean result on an empty screen is not a green', res.seen);
      const pin=pinFor(g,name);
      const isPinned=(r)=>!!pin&&r.anc===pin.anc;
      const rows=res.rows.filter(r=>!isPinned(r));
      const pinnedRows=res.rows.filter(isPinned);
      const worst=rows.slice().sort((a,c)=>c.cut-a.cut)[0];
      L.say(rows.length===0, g+' '+name+': NO text node is cut by the box that clips it - ink measured against the nearest overflow:hidden/clip ancestor, not the viewport',
        rows.length? {cuts:rows.length, worst} : {cuts:0, inked:res.seen.inked, clippedChecks:res.seen.clipped, excused:res.other.length, pinned:pinnedRows.length});
      if(pin){
        // The pinned residual, asserted on its own so it is in the log every run rather than implied by a
        // filter nobody reads. It is on Kunal's Decision Desk; see the PINNED comment above.
        L.say(pinnedRows.length===pin.cuts, g+' '+name+': the pinned residual is exactly where it was left - "'+pin.anc+'" still cuts '+pin.cuts+' text node(s) at '+L.GEOS[g].label+'. #492 RE-PINNED THIS FROM 2 TO 1 AND THE MOVE IS CONTENT REMOVAL PLUS AN UNFIXED CLIP, WHICH IS NOT THE SAME AS A FIX: on bundle 431326911ca7 the cut MOVE TEXT is gone because the pile drops the decorative word under rowNarrow, and the CHEVRON IS STILL CUT, by the same 5.84px of ink it was cut by before (client 45 against scroll 56). So one of the two cut nodes went away by not being printed, and the other is untouched. Antagonist B asked for this to be re-read on its own terms rather than called a fix, and it was right to; the count is lower and nothing fits that did not fit before. The SAME count to the hundredth at 320x568 and 375x568, because [data-ct="rev-move-line"] measures 286.00px at both - it follows the board and the board is fit to HEIGHT - against 371.03px at 375x679 and 375x730, where the pill is client 100 / scroll 100 and nothing is cut. So this is not a narrow-phone defect. RED here means it MOVED AGAIN: fixed, and this pin comes out, or worse, and it needs looking at',
          pinnedRows.map(r=>({text:r.text,cut:r.cut,cs:r.cs,ss:r.ss})));
      }
      for(const r of res.rows) L.note('    CUT '+r.cut+'px '+r.axis+'  "'+r.text+'"  in '+r.anc+'  ('+r.el+')  ink '+r.ink.join('..')+' vs box '+r.box.join('..')+'  client '+r.cs+' scroll '+r.ss+'  text-overflow(clipper):'+r.teAnc);
      // THE EXCUSE COUNTS ARE REPORTED, NOT ASSERTED, AND THE REASON IS A VETO THIS GATE EARNED ON ITS FIRST
      // DAY. The assertion that used to stand here read "every excused row is excused by the mechanism claimed
      // for it" and appeared TWENTY times in this gate's 64. IT COULD NOT GO RED AGAINST ANY BUNDLE WHATSOEVER,
      // because all three of its filters re-read the very fields that had assigned `kind` four lines earlier:
      // `kind==='signalled'` is true only when `sA.textOverflow==='ellipsis'`, and `row.teAnc` is set FROM THAT
      // SAME READ, so `filter(r=>r.kind==='signalled' && r.teAnc!=='ellipsis')` is the empty set by
      // construction; `kind==='overshoot'` is true only when `ss-cs<=0.5`, so the badOver filter is empty the
      // same way; and badAv re-tested the six conditions `isAvatar` had just used, from the row those
      // conditions built. The #404 antagonist pass measured it rather than reading it - it ran this gate's own
      // SCAN over a DOM built to violate every stated excuse, got 6 `cut` rows and 3 excused, and still got
      // badSig 0, badOver 0, badAv 0 - and vetoed the push. It was right, and the failure is the one this
      // gate's own header warns about two screens up: "an excuse nobody checks is how 'the covering element is
      // big' hid the very defect it was written for (#393)". A comment is not the check.
      //
      // What replaced it is FIXTURE_CASES below, run once per geometry: the classifier is fed an enumerated
      // list of DOM shapes INCLUDING THE ONES IT MUST REJECT, which is #391's rule ("when an assertion parses
      // something an engine wrote, enumerate what it can legally produce and unit-test the predicate against
      // that list"). Those assertions CAN go red, because the fixture is independent of the classifier.
      for(const r of res.other) L.note('    '+r.kind.toUpperCase()+' '+r.cut+'px '+r.axis+'  "'+r.text+'"  in '+r.anc+'  client '+r.cs+' scroll '+r.ss+'  text-overflow(clipper):'+r.teAnc);
      // #545 item (27): TC-INV-04c, THE READABILITY HALF OF THE SIGNALLED EXCUSE. See READ_PIN above.
      const sigRows=res.other.filter(r=>r.kind==='signalled'&&r.ss>0);
      ivSignalled+=sigRows.length;
      const unread=sigRows.filter(r=>r.cs/r.ss<READ_MIN).map(r=>r.text+'|'+r.cs+'|'+r.ss).sort();
      const wantUnread=(READ_PIN[g+'/'+name]||[]).map(x=>x.join('|')).sort();
      if(READ_PIN_GEOS.includes(g)){
        L.say(unread.join(';')===wantUnread.join(';'), g+' '+name+': TC-INV-04c no ellipsed text paints less than half of itself unless it is a pinned known defect, and every pin is still found exactly - an ellipsis says a cut happened, it does not make a name readable [#545, jobs/signalled-truncation-passes-as-green-2026-09-27]',
          {readMin:READ_MIN, unreadable:unread, pinned:wantUnread, signalledMeasured:sigRows.length, shares:sigRows.map(r=>r.text+' '+(r.cs/r.ss).toFixed(2))});
      } else {
        L.note('    TC-INV-04c REPORTED, NOT ASSERTED at '+g+' (no readability pins at this geometry): below '+READ_MIN+' painted: '+(unread.join(' ; ')||'none'));
      }

      // ── INVARIANT 4b, THE OTHER HALF OF THE SAME CLASS. #413. ──────────────────────────────────────────
      // TWO SAMPLES, AND THE SECOND ONE IS NOT CEREMONY - IT IS THE FIRST THING THIS ASSERTION GOT WRONG.
      // Its first run at head reported a 13.89px spill on the practice row: "↻ Again" in a 36px button
      // (scroll 50) painting 7.89px over the 💡 beside it, with the row measured at 192px. Real numbers, a
      // real element, and NOT A DEFECT: the same state measured in isolation gives a 230.88px row and a
      // 74.88px button that fits, and the spill did not reappear in three single-geometry runs or two further
      // full runs. The lesson board is FIT TO HEIGHT, so between mount and the final layout pass the row is
      // briefly narrower, and a scan can land in that frame. #387's rule is "settle past the thing you are
      // racing, then prove it by running twice and getting the same numbers" - so the gate does the running
      // twice ITSELF, per screen, and reports only what is in BOTH samples. A spill is a static property of a
      // layout; one that appears in a single frame is the fit in progress. The transients are NOTED rather
      // than dropped silently, because "it was flaky" is a measurement too and the next reader needs the
      // number. Without this the assertion is worse than no assertion (CLAUDE.md), and it would have gone red
      // on a healthy bundle roughly one run in five.
      const sp1=await b.page.evaluate(SPILL);
      await b.settle(260);
      const sp=await b.page.evaluate(SPILL);
      const skey=(r)=>r.holder+'|'+r.text+'|'+r.side;
      const inBoth=sp.rows.filter(r=>sp1.rows.some(x=>skey(x)===skey(r)));
      const oneFrame=[...sp1.rows,...sp.rows].filter(r=>!inBoth.some(x=>skey(x)===skey(r)));
      sp.rows=inBoth;
      for(const r of oneFrame) L.note('    TRANSIENT (one sample only, NOT asserted - the board fit was still settling) '+r.over+'px '+r.side+'  "'+r.text+'"  '+r.holder+' client '+r.cs+' scroll '+r.ss+'  row '+r.parW+' = ['+(r.kids||[]).join(', ')+']');
      totalSpill+=sp.rows.length; nowrapSeen+=sp.seen.nowrapBoxes; totalTransient+=oneFrame.length;
      // PRESENCE, AND IT ASSERTED THE WRONG POPULATION IN ITS FIRST VERSION. It read `nowrapBoxes>=1` and
      // claimed that meant "the predicate was actually exercised here" - but `nowrapBoxes` is counted BEFORE
      // the two filters that follow it (the holder must not clip on x, and the text must have ink), so a
      // screen where every nowrap box clips passes that check having measured NOTHING. The antagonist pass
      // found exactly that on HOME: 2 nowrap boxes, both clipping, `measured: 0` at all three swept
      // geometries and all four it tried besides, with the green reading as coverage. `inked` is the honest
      // number - text nodes that reached the ink comparison - so it is what the log reports per screen and
      // what the geometry-level assertion below counts. It is NOT asserted per screen, because Home
      // legitimately measures nothing and a per-screen floor would go red on a healthy bundle for a true
      // reason; the assertion that can fail is "almost every screen was measured", at the foot of the loop.
      if(sp.seen.inked>=1){ measuredScreens++; measuredSet.push(name); }
      L.note('    4b population: '+sp.seen.nowrapBoxes+' nowrap boxes, '+sp.seen.inked+' of them eligible and measured'+(sp.seen.inked?'':'  <- NOTHING MEASURED HERE, so this screen\'s 4b green is not coverage'));
      const worstSp=sp.rows.slice().sort((a,c)=>c.over-a.over)[0];
      L.say(sp.rows.length===0, g+' '+name+': NO text paints outside its own box and onto a sibling - measured as PAINTED ink (clamped by every ancestor that clips it) against the holder\'s own padding box, which is a frame no other gate in this suite uses',
        sp.rows.length? {spills:sp.rows.length, worst:worstSp} : {spills:0, nowrapBoxes:sp.seen.nowrapBoxes, measured:sp.seen.inked, near:sp.near.length});
      for(const r of sp.rows) L.note('    SPILL '+r.over+'px '+r.side+'  "'+r.text+'"  '+r.holder+' client '+r.cs+' scroll '+r.ss+'  painted '+r.ink.join('..')+' vs own box '+r.box.join('..')+'  ONTO '+r.onSib.sib+' by '+r.onSib.ox+'x'+r.onSib.oy+'  row '+r.parW+' = ['+(r.kids||[]).join(', ')+']  ('+r.el+')');
      // the near misses are the record that the gap case is SEEN and deliberately not asserted over.
      for(const r of sp.near) L.note('    NEAR  '+r.over+'px '+r.side+'  "'+r.text+'"  '+r.holder+' client '+r.cs+' scroll '+r.ss+'  spills into a gap, no sibling under it  ('+r.el+')');
    }
    // THE CLASSIFIER'S UNIT TEST, run on this geometry's live page. Nine shapes, four of them cases the excuses
    // MUST reject. Independent of the classifier's own bookkeeping, which is the whole point.
    await b.home();
    await b.page.evaluate(FIXTURE);
    await b.settle(150);
    const fx=await b.page.evaluate(SCAN);
    const all=[...fx.rows,...fx.other];
    const pick=(re)=>all.filter(r=>re.test(r.text));
    const kindOf=(re)=>{const m=pick(re);return m.length?m.map(r=>r.kind).sort().join('+'):'none';};
    const checks=[
      [/^A+$/,'cut',FIXTURE_WANT[0][2]],
      [/^B+$/,'signalled',FIXTURE_WANT[1][2]],
      [/^Checkmate!!$/,'cut',FIXTURE_WANT[2][2]],
      [/^C+$/,'none',FIXTURE_WANT[7][2]],
      [/^D+$/,'cut',FIXTURE_WANT[8][2]]
    ];
    for(const [re,want,why] of checks){
      const got=kindOf(re);
      L.say(got===want, g+' fixture: '+why, {want, got, rows:pick(re).map(r=>({kind:r.kind,axis:r.axis,cut:r.cut,anc:r.anc}))});
    }
    // the two king cases share their text, so they are told apart by the box that clips them
    const kings=all.filter(r=>/^\u2654$/.test(r.text));
    const kBig=kings.find(r=>r.cut>5), kReal=kings.find(r=>r.cut<=2);
    L.say(!!kBig&&kBig.kind==='cut', g+' fixture: '+FIXTURE_WANT[3][2], kBig||{kings:kings.map(k=>({kind:k.kind,cut:k.cut,axis:k.axis}))});
    L.say(!!kReal&&kReal.kind==='avatar', g+' fixture: '+FIXTURE_WANT[4][2], kReal||{kings:kings.map(k=>({kind:k.kind,cut:k.cut,axis:k.axis}))});
    // the two clamp cases share their text too, and are told apart by the container's own slack
    const cl=all.filter(r=>/^one two three/.test(r.text));
    const cFit=cl.find(r=>r.cs===48), cSlack=cl.find(r=>r.cs===58);
    L.say(!!cFit&&cFit.kind==='clamped', g+' fixture: '+FIXTURE_WANT[5][2], cFit||{clamps:cl.map(c=>({kind:c.kind,cs:c.cs,cut:c.cut}))});
    L.say(!!cSlack&&cSlack.kind==='cut', g+' fixture: '+FIXTURE_WANT[6][2], cSlack||{clamps:cl.map(c=>({kind:c.kind,cs:c.cs,cut:c.cut}))});
    await b.page.evaluate(()=>{const e=document.getElementById('ct-inv-fixture');if(e)e.remove();});

    // 4b's CLASSIFIER UNIT TEST. Six shapes, four of them cases the predicate must REJECT.
    await b.page.evaluate(FIXTURE2);
    await b.settle(150);
    const sx=await b.page.evaluate(SPILL);
    const kind2=(re)=>{
      const a=sx.rows.filter(r=>re.test(r.text)), n=sx.near.filter(r=>re.test(r.text));
      return a.length? 'spill' : n.length? 'near' : 'none';
    };
    for(const [re,want,why] of FIXTURE2_WANT){
      const got=kind2(re);
      L.say(got===want, g+' spill fixture: '+why, {want, got,
        rows:[...sx.rows,...sx.near].filter(r=>re.test(r.text)).map(r=>({over:r.over,cs:r.cs,ss:r.ss,onSib:r.onSib}))});
    }
    await b.page.evaluate(()=>{const e=document.getElementById('ct-spill-fixture');if(e)e.remove();});

    // (b): a rotated ancestor is skipped rather than measured wrong, so the skip count must stay zero or the
    // gate has quietly stopped covering something.
    L.note(g+': screen-reader-only text nodes not scanned (they paint nothing; #548 item (92)): '+totalSr+(totalSr?' - '+[...srPaths].slice(0,6).join(' | '):''));
    L.say(totalSkipped===0, g+': no clipping ancestor was skipped for a rotated/skewed transform (a skip is coverage silently lost, not a pass)', {skipped:totalSkipped});
    L.say(seenAny>=60, g+': the sweep as a whole measured a real quantity of ink across the screens', {inkedTextNodes:seenAny});
    // [#423's count, kept as written; the table is fifteen since #545] 11 of the 12 screens measure at least one eligible text node today; HOME is the one that measures none
    // (its two nowrap boxes both clip), and that is named in the header rather than hidden in a green. A floor
    // of 10 leaves room for one more screen to legitimately stop qualifying and still goes red if 4b quietly
    // stops reaching the screens it is supposed to cover - which is the failure `nowrapBoxes>=1` could not see.
    /* ── INVARIANT 2's ANTI-VACUITY, AND IT IS THE ASSERTION THAT MATTERS MOST HERE ─────────────────────
       "Zero unpinned spreads" is satisfied perfectly by a scanner that finds no rows at all, which is how
       this project's worst greens have always been produced. So the population is asserted too:
         - a floor on rows and controls actually measured, so a broken selector cannot read as a clean app;
         - the two exclusions must each have EXCLUDED something, because an exclusion that stops firing means
           the DOM moved under the predicate and the reach shrank in silence;
         - and the pin set must be found EXACTLY where it was measured - a pinned class that vanishes
           (fixed, or no longer reached) is red, and one that appears on a NEW screen is red. That last half
           is what stops this pin table becoming a frozen denominator (#395). */
    /* KEYED ON WIDTH, NOT ON THE GEOMETRY NAME. Landed at the 2026-10-03 process burst from
       jobs/gate26-pin-locations-still-keyed-on-geometry-name-2026-09-27, which is the UNSWEPT HALF of the
       #423 fix: that pass keyed the HEIGHT table on width (line ~1049, pin.h[widthOf(g)]||pin.h['*']) and
       left this LOCATION filter on `at.split('/')[0]===g`. At any geometry name outside
       {se,kunal730,short375} that filter yields an EMPTY wantPins, every pinned class the sweep observes
       lands in `appearedSomewhereNew`, and the assertion below goes RED ON AN UNCHANGED BUNDLE. Measured by
       build-external-challenger at origin/main 4793758 with this gate's own predicate lifted verbatim:
       g='kunal' (375x679 - the shorter-phone column CLAUDE.md orders kept, same width and same app as
       kunal730) gave wantPins 0, appearedSomewhereNew 9, missing 0. Four of gates/lib.js's seven geometries
       were affected: kunal, kunal761, 390, 430 [R07 - counted, not estimated].
       THE PIN KEY IS NOW (width, screen) AND NOT (name, screen), which is the same correction and the same
       reason as the height table: the spread a pin records is a property of the WIDTH the row was laid out
       at, not of the label of the run that measured it. The three swept geometries are unaffected by
       construction - every class in PIN_ROWS lists the identical screen set at kunal730 and at short375, so
       the 375 union is the same set either name resolved to before. What changes is that 375x679 and 375x761
       now resolve to the 375 pins instead of to nothing.
       AND AN UNPINNED WIDTH REPORTS RATHER THAN ASSERTS, which is this file's own existing rule for
       invariant 3 and for the row/occlusion population, applied here for the first time. 390 and 430 carry
       no location pins at ANY name, so width-keying alone still leaves them with an empty wantPins against a
       non-empty observation - a structural red on a healthy bundle, which #391 records as worse than no
       assertion. The guard against that becoming a silent hole is in the !CT_INV_GEOS block at the foot of
       this file: every geometry the suite sweeps BY DEFAULT must carry location pins, so this can only ever
       downgrade on an opt-in narrowed or ad-hoc run. */
    const atWidth=(at)=>{const n=at.split('/')[0];return L.GEOS[n]?L.GEOS[n].w:null;};
    const pinnedWidths=new Set(); for(const p of PIN_ROWS) for(const at of p.at){const w=atWidth(at); if(w!==null)pinnedWidths.add(w);}
    /* #550 (formatting audit FMT-A-05 + a42): a pin may carry vh:'short'|'tall' - the lesson bar on a short phone (under 700) holds a sixth
       button, so at one WIDTH (375) the tall and the short column present different rows; width alone cannot tell them apart */
    const vhOk=(p)=>!p.vh||((p.vh==='short')===(L.GEOS[g].h<700));
    const wantPins=[]; for(const p of PIN_ROWS) for(const at of p.at) if(atWidth(at)===widthOf(g)&&vhOk(p)) wantPins.push(p.sig+'@'+g+'/'+at.split('/').slice(1).join('/'));
    const wantPinSet=[...new Set(wantPins)];
    /* #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): the three walk screens that drew the tab bar were
       the puzzle board, the solved card and the RANK UP overlay - board screens, which draw NO bar now - so the walk reads it 0 times
       at every geometry and TC-INV-02e lost its subject (its denominator red, 0 readings, on trial 6c20eb607dd4; 3 readings on the tree
       before, af4fb08dfbf4). The bar's ink is read here instead, on the Puzzles ROADMAP (a page with no board, which keeps the bar), in a
       browser of its own so the walk's pins and its RANK UP leftovers are untouched; the ink rule and the denominator are unchanged. */
    try{
      const tb=await L.launch(L.geoOpts({geo:g,store:R.SEED,name:'inv-tab-'+g}));
      try{ await tb.open(); await PZ.states['roadmap'](tb); await tb.settle(450);
        const tiv=await tb.page.evaluate(ROWS);
        for(const r of tiv.rows){ if(!/\[tabbar\]/.test(r.par))continue;
          const ik=r.kids.map(k=>k.ink).filter(x=>typeof x==='number');if(ik.length<2)continue;const isp=Math.max(...ik)-Math.min(...ik);
          ivTabInk++;L.say(isp<=1.0,g+' pz-roadmap: TC-INV-02e the tab bar\'s five icons PAINT one height - ink spread '+isp.toFixed(2)+'px, ceiling 1px ('+r.kids.map(k=>k.lab+' '+k.ink).join(', ')+')',{isp,kids:r.kids.map(k=>({lab:k.lab,ink:k.ink}))}); }
      } finally { await tb.close(); }
    }catch(e){ L.note(g+': TC-INV-02e the roadmap reading could not be taken: '+String(e).slice(0,140)); }
    L.say(ivRowInk>=6,g+': TC-INV-02g DENOMINATOR the board screens\' button rows were read (at least six readings: Review, the game, Puzzles, the solved puzzle, the lesson demo and practice) - '+ivRowInk+' readings',{ivRowInk});
    L.say(ivTabInk>0,g+': TC-INV-02e DENOMINATOR the tab bar\'s ink was read on at least one screen at this geometry ('+ivTabInk+' readings), so its promoted line is not over an empty set',{ivTabInk});
    if(pinnedWidths.has(widthOf(g))){
      const missing=wantPinSet.filter(x=>!ivSeenPins.has(x));
      const extra=[...ivSeenPins].filter(x=>!wantPinSet.includes(x));
      L.say(missing.length===0&&extra.length===0, g+': TC-INV-02c invariant 2 found its pinned failures in EXACTLY the states they were measured in - nothing fixed without retiring its pin, and no pinned spread has appeared on a new screen (pins resolved by WIDTH '+widthOf(g)+', not by the geometry name)',
        (missing.length||extra.length)? {missing, appearedSomewhereNew:extra, width:widthOf(g)} : {pinsFound:wantPinSet.length, width:widthOf(g)});
    } else {
      L.note('    invariant 2 pin LOCATIONS, '+g+': width '+widthOf(g)+' carries NO pinned locations, so this is REPORTED and NOT asserted here (pinned widths: '+[...pinnedWidths].sort((a,b)=>a-b).join(', ')+'). Observed now: '+([...ivSeenPins].join(' ; ')||'none'));
    }
    // RE-DERIVED AT #423 AFTER THE OCCLUSION EXCLUSION MOVED THE INSTRUMENT, and the rule that says to is this
    // project's own: a threshold belongs to the instrument it was calibrated on, and when an assertion you just
    // moved goes red you find out WHICH of the two readings changed before you touch the number. Here it is the
    // population, legitimately: excluding controls a finger cannot reach took se from 36 rows / 176 controls to
    // 28 / 137 and short375 from 38 / 181 to 30 / 140, so the old 30/150 floor went red on a HEALTHIER bundle.
    // Floors per geometry, from the measurement, with a little room below: this is now the weakest of the three
    // population guards, because ROW_PIN and COVERED_PIN pin every screen exactly and a floor cannot see a
    // screen going silent while another grows. It is kept as the backstop for the whole sweep collapsing.
    const FLOOR={320:[26,130],375:[26,135],390:[28,135]};   /* 375 rows 28 -> 26 [#555 B2, q14 option B]: short375 reads 27 with the Lesson row in the More sheet (three lesson screens lose a row each); kunal730 34 */
    const fl=FLOOR[widthOf(g)]||[20,100];
    /* #553 (jobs/five-of-ten-423-spec-items-are-not-singular-2026-09-27): the ROW floor and the CONTROL floor were one conjunct under one id,
       so a red could not say which population had gone quiet. Two lines now, each with its own id: TC-INV-02d the rows, TC-R410 the controls. */
    L.say(ivRows>=fl[0], g+': TC-INV-02d invariant 2 measured a real population of ROWS rather than an empty one ('+ivRows+' against the floor '+fl[0]+') - a scanner that finds no rows reports "no inconsistent rows" and would be believed. Floor re-derived at #423 from the post-occlusion population, not carried over from the pre-occlusion one',
      {rowsMeasured:ivRows, floor:fl[0], width:widthOf(g), screens:SCREENS.length});
    L.say(ivCtls>=fl[1], g+': TC-R410 (was the controls half of TC-INV-02d, split at #553) invariant 2 measured a real population of CONTROLS ('+ivCtls+' against the floor '+fl[1]+')',
      {controlsMeasured:ivCtls, floor:fl[1], width:widthOf(g), screens:SCREENS.length});
    // THE EXCLUSIONS MUST STILL FIRE, and this assertion had 99.7% slack in its first version (`>0` against 114
    // and 300). It is now pinned per geometry like everything else, because "an exclusion still fired at all" is
    // the same shape of floor that let the row population go silent.
    L.say(ivNested>0&&ivSvgKid>0, g+': TC-R406 (was the second half of TC-INV-02d, split at #553) both structural control-population exclusions still fired, so the gate is measuring OUTERMOST, non-SVG controls rather than having quietly lost the distinction. cursor:pointer is inherited, and before these two the same sweep at this geometry reported roughly four times as many undersized "controls", most of them SVG internals like svg>g>circle 1.6x1.6',
      {nestedExcluded:ivNested, svgInternalsExcluded:ivSvgKid, occludedExcluded:ivCovered});
    // AND THE BOARD EXCLUSION IS AN UNTESTED HYPOTHESIS, SAID SO RATHER THAN LEFT AS PROSE. The header argued at
    // length that the board's 64 squares would flood every board screen with eight-control rows of piece glyphs.
    // MEASURED at #423: it excludes ZERO elements on 36 of 36 (geometry, screen) pairs, because the squares are
    // not controls under this predicate at all - they carry no cursor:pointer and are not buttons. The exclusion
    // is kept because it is cheap and correct if that ever changes, but the reasoning behind it is a prediction
    // and this assertion is what would tell us it had come true.
    L.say(ivBoardExcluded===0, g+': the board exclusion still excludes nothing, so the header\'s reasoning for it remains a prediction rather than a measurement - the 64 squares are not controls under this predicate. RED here means the board became tappable under this predicate and the exclusion started doing real work, which is worth knowing about',
      {boardElementsExcluded:ivBoardExcluded});

    /* ── INVARIANT 3: REPORT THE COUNT, THEN PIN IT. The commission is explicit that the "at most four" it
       names is a PLACEHOLDER and that the first job is to report today's count and let Kunal choose the
       target set. So this asserts the SET, not a threshold: 13 distinct ICON glyph heights across the twelve
       swept screens and three geometries, enumerated below. Asserting the set rather than the count is the
       #388 lesson - a bare count loose enough to pass is loose enough to hide a swap - and it makes the log
       say WHICH height appeared or vanished. It is a DRIFT GUARD and not a target: nothing here claims 13 is
       right, only that it must not change without someone noticing. The target set is Kunal's
       (jobs/invariant-3-icon-size-target-set). */
    const iconKeys=Object.keys(ivIcon).map(Number).sort((a,b)=>a-b);
    L.note('    invariant 3, '+g+': '+iconKeys.length+' distinct ICON glyph heights (svg box, or a one-grapheme text node): '+iconKeys.join(', '));
    for(const k of iconKeys) L.note('        '+k+'px  '+[...ivIcon[String(k)]].slice(0,3).join(' ; '));
    L.note('    invariant 3, '+g+': over ALL glyphs including multi-line labels and whole cards the count is '+ivAllH.size+', which is NOT an icon count and is reported only so the difference is on the record');
    // #545 item (45) [jobs/gate-26-invariant-3-short375-returns-two-values-for-one-bundle-2026-09-30]: THE ONE CONTROL WHOSE
    // ICON-NESS IS RESPONSIVE IS LEFT OUT OF THE COMPARED SET, BY NAME. The lesson practice row's "Try again" button prints
    // {rowTiny?'\u21bb':rowNarrow?'\u21bb Again':'\u21bb Try again'} (chess.jsx, search rowTiny; rowTiny is boardPx<229), and
    // the icon predicate admits only the bare-glyph branch. So at short375 a height of 16 entered the set on some runs and
    // not others ON ONE BUNDLE - #446run, #451 (two full suites over byte-identical source, opposite verdicts), #454 - and the
    // assertion could certify neither side. mechanism_452_CORRECTED on the job names the element (451-all-RED.log: "16px
    // Try again") and shows the 320 pin's 16 is a DIFFERENT element (Roadmap), so re-keying the pin by height would excuse one
    // element with a pin justified by another. A height contributed ONLY by a responsive-label control is therefore printed
    // and not compared; a height that ALSO has a non-responsive member (320's 16 is Roadmap and Try again together) is still
    // compared. The glyph is not unguarded: invariant 2's PIN_ROWS pins the practice row's heights at every geometry.
    // THE IDENTIFICATION ON A LOG THAT RECORDS ITS FACE [#554 B3; jobs/the-harness-has-two-font-regimes-and-no-archived-log-
    // can-say-which-one-produced-it-2026-10-06]: 451-all-RED.log is pre-#485 and cannot say which font measured it. The same
    // element is named on 551c-all.log (fontconfig: gates/fonts.conf -> "DejaVu Sans", playwright 1.63.0, chromium
    // 157.0.8103.78; bundle dd8b009fc3f8), search 'invariant 3, short375: height(s) 31 come ONLY': at short375 the bare-glyph
    // "Try again" reads 31px there, not 16, and the exclusion still holds because it is keyed by LABEL, not by height.
    const RESPONSIVE_ICON_LABELS=['Try again'];
    const respOnly=iconKeys.filter(k=>[...ivIcon[String(k)]].every(l=>RESPONSIVE_ICON_LABELS.includes(l)));
    if(respOnly.length) L.note('    invariant 3, '+g+': height(s) '+respOnly.join(', ')+' come ONLY from a responsive-label control ('+RESPONSIVE_ICON_LABELS.join(', ')+') and are printed, not compared [#545]');
    const iconKeysCmp=iconKeys.filter(k=>!respOnly.includes(k));
    const wantIcons=ICON_PIN[g]||ICON_PIN[widthOf(g)];   // #550 a21: a geometry key first
    if(wantIcons){
      L.say(JSON.stringify(iconKeysCmp)===JSON.stringify(wantIcons), g+': TC-INV-03 the set of distinct ICON glyph heights is exactly what #423 measured at '+widthOf(g)+'px wide - a drift guard, not a target ('+wantIcons.length+' icon sizes where the commission\'s placeholder was four; the target set is Kunal\'s to choose, jobs/invariant-3-icon-size-target-set)',
        {width:widthOf(g), want:wantIcons, got:iconKeysCmp, added:iconKeysCmp.filter(x=>!wantIcons.includes(x)), gone:wantIcons.filter(x=>!iconKeysCmp.includes(x)), printedNotCompared:respOnly});
    } else {
      // NOT AN ASSERTION AT AN UNPINNED WIDTH, DELIBERATELY. The first version did `ICON_PIN[g]||[]`, so every
      // geometry the suite does not sweep went red reporting "the app has 0 icon sizes" - red on a healthy
      // bundle, which is worse than no assertion (#391). An unmeasured width is reported and named instead.
      L.note('    invariant 3, '+g+': width '+widthOf(g)+' carries NO pinned set, so this is REPORTED and NOT asserted here. Measured now: ['+iconKeys.join(', ')+']');
    }

    /* ── INVARIANT 1's MEASUREMENT. THE HEADING BELOW IS #423's AND IS SUPERSEDED IN PART AT #545: population (a)
       is asserted as TC-INV-01b right after this list (see SMALL_PIN). What follows is kept as the history of the deferral.
       INVARIANT 1 IS NOT ASSERTED, AND THIS IS THE MEASUREMENT THAT SIZES THE DEFERRAL ────────────────
       "Before deferring something user-visible, open the code and look" (#392). Looked: this sweep finds the
       undersized controls below at this geometry. The commission named SIX by hand and said "expect more";
       the measured number is an order of magnitude larger, and a meaningful part of it is population rather
       than defect - tappable move-strip tokens, grade-table cells, and divs that are headers rather than
       buttons. Pinning ninety values over a population that has not been settled would bake the population
       into the suite, which is the "frozen denominator" failure the same commission warns about. So the list
       is REPORTED here and owned by a job, and invariant 1 stays honestly unbuilt in the header. */
    L.note('    TC-INV-01 invariant 1 (REPORTED, NOT ASSERTED), '+g+': '+ivSmall.size+' distinct visible controls under 44x44');
    for(const [k,v] of [...ivSmall.entries()].sort()) L.note('        '+k+'   '+v);
    if(Object.prototype.hasOwnProperty.call(SMALL_PIN,g)){
      const ent=[...ivSmall.entries()];
      const got=ent.filter(([k,p])=>!smallExcluded(k,p)).map(([k])=>k).sort();
      const excl=ent.filter(([k,p])=>smallExcluded(k,p)).map(([k])=>k).sort();
      const want=SMALL_PIN[g].slice().sort();
      const missing=want.filter(x=>!got.includes(x)), extra=got.filter(x=>!want.includes(x));
      L.say(ent.length>0&&got.length>0,g+': TC-INV-01a invariant 1 measured a non-empty population of undersized controls, so the pin check below is not over an empty set',{measured:ent.length,pinnedClass:got.length,excludedClassB:excl.length});
      L.say(missing.length===0&&extra.length===0,g+': TC-INV-01b invariant 1 - the controls under 44x44 that are real tap targets (population (a)) are EXACTLY the pinned set, to the 0.1px: no new undersized control has appeared and none has changed size without its pin being retired [#545]',
        (missing.length||extra.length)?{missing,extra}:{pinned:want.length,excludedClassB:excl.length});
    } else {
      L.note('    TC-INV-01b NOT ASSERTED at '+g+': no SMALL_PIN for this geometry; the list above is reported only.');
    }
    /* THE LEDGER ASSERTION. Not a count and not a floor: the SET, each name exactly once, which is the
       #388 lesson applied to coverage rather than to icon heights. `measuredScreens>=10` below is KEPT - it
       answers a different question (how many screens 4b found eligible ink on) and it cannot see a skipped
       screen, because a skipped screen contributes nothing to either side of a floor. */
    const walked=[...visits.keys()];
    const notWalked=DECLARED.filter(n=>!visits.has(n));
    const walkedTwice=[...visits.entries()].filter(([,c])=>c>1).map(([n,c])=>n+' x'+c);
    const undeclared=walked.filter(n=>!DECLARED.includes(n));
    L.say(notWalked.length===0&&walkedTwice.length===0&&undeclared.length===0,
      g+': the screen walk stood on EXACTLY the '+DECLARED.length+' declared screens, each once - a skipped screen asserts nothing and used to stay green, and a revisited one counts twice into the population floors (flags/gate26-screen-walk-can-revisit-and-skip-and-stays-green-2026-09-18; negative control CT_INV_NC_SKIP / CT_INV_NC_DUP)',
      (notWalked.length||walkedTwice.length||undeclared.length)? {neverReached:notWalked, reachedTwice:walkedTwice, notDeclared:undeclared, declared:DECLARED.length}
                                                               : {screensWalked:walked.length, declared:DECLARED.length});
    /* RE-PINNED [batch 13 red repair; 1cc57a16, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18, Kunal's
       Q24 'A: icons only']: the puzzle rows' words (Hint, Reset, Next) became icons, so puzzles and pz-solved carry no eligible nowrap TEXT box
       at a 320 or 568-tall geometry and 4b stands on 9 screens there, not 11 (measured on the head 6e02e303, trial 0075dfcc49e3: se 9,
       short375 9, kunal730 10 - the tall lesson demo keeps one). The floor is NOT lowered: at a swept geometry the SET of screens 4b measured
       is now pinned exactly (stricter than the floor - any screen dropping out, or a new one, is red and named), and an unpinned geometry
       keeps the floor of 10 as before. */
    /* #554 item 117 (his Q27): the puzzle screens carry nowrap text again - 'Puzzle N of M' (the count row, or the short phone's top row) - so
       puzzles and pz-solved rejoin the measured set at all three geometries; measured on trial 1e832df44ad6 */
    /* RE-PINNED [#554 item 116, Q28]: the lesson screens carry nowrap text at every swept geometry now (the one-line moves row, the count row),
       so 4b stands on lesson-demo, lesson-practice and lesson-complete everywhere - 12 screens at se, short375 and kunal730, measured on trial
       2194791d974f with 0 spills. */
    const M4B_PIN={se:['home','lesson-complete','lesson-demo','lesson-practice','play-captures','play-gameover','puzzles','pz-rankup','pz-solved','rev-best-ply30','rev-last-engine','rev-more-sheet','rev-ply31','rev-summary','rev-why-open'],
                   short375:['home','lesson-complete','lesson-demo','lesson-practice','play-captures','play-gameover','puzzles','pz-rankup','pz-solved','rev-best-ply30','rev-last-engine','rev-more-sheet','rev-ply31','rev-summary','rev-why-open'],
                   kunal730:['home','lesson-complete','lesson-demo','lesson-practice','play-captures','play-gameover','puzzles','pz-rankup','pz-solved','rev-best-ply30','rev-last-engine','rev-more-sheet','rev-ply31','rev-summary','rev-why-open']};   /* #554 merge of items 116 and 117: the union of both re-pins */
    if(M4B_PIN[g]){
      const want4=M4B_PIN[g].slice().sort(), got4=measuredSet.slice().sort();
      L.say(want4.length>=9&&JSON.stringify(want4)===JSON.stringify(got4), g+': 4b actually measured ink against its own box on EXACTLY the '+want4.length+' pinned screens of the '+DECLARED.length+' declared (a set, not a floor: since the icon-only rows the puzzle screens carry no nowrap text here), so its zeros are measurements rather than an empty set', {screensMeasured:measuredScreens, set:got4, missing:want4.filter(x=>!got4.includes(x)), extra:got4.filter(x=>!want4.includes(x)), nowrapBoxes:nowrapSeen, spills:totalSpill, transientsSeen:totalTransient});
    } else
      L.say(measuredScreens>=10, g+': 4b actually measured ink against its own box on at least 10 of the '+DECLARED.length+' declared screens (the message said "of the 12" while the table held 13, and it holds 15 since #545), so its zeros are measurements rather than an empty set (Home measures none: its two nowrap boxes both clip)', {screensMeasured:measuredScreens, set:measuredSet, nowrapBoxes:nowrapSeen, spills:totalSpill, transientsSeen:totalTransient});
    /* batch 18 LY3 (B4; jobs/formatting-audit-p2-p3-2026-11-12, FMT-A-13): the population guard stands where TC-INV-04c is ASSERTED (READ_PIN_GEOS).
       At kunal761 04c is reported, not asserted (the header), so there is no assertion for an empty population to make vacuous, and the guard
       went red there (737/2 on trial 1f2b394026aa, signalledMeasured 0) only because its one member was Home's dev build stamp, which LY3 makes
       whole (338 in 338). The long pasted name that serves kunal730 is NOT cut at kunal761 and it moves the Review summary's row count (9 -> 8),
       so it is no member there. kunal761 prints its count instead. */
    if(READ_PIN_GEOS.includes(g))L.say(ivSignalled>0, g+': TC-INV-04c measured a non-empty population of ellipsed (signalled) cuts - over none, "no unreadable label" would be an empty set, not a reading',{signalledMeasured:ivSignalled});
    else L.note('    '+g+': TC-INV-04c population '+ivSignalled+' ellipsed (signalled) cut(s) - reported, as 04c is reported here, not asserted');
    await b.close();
  }
  );
  await ST.all();
  // #553 B2 (jobs/gate-26-runs-at-846-of-its-900-seconds-make-it-finish-well-inside-its-limit-2026-11-25): THE THREE BLOCKS THAT
  // STOOD HERE - TC-INV-03b/03c/02g (the unswept states), TC-INV-09/10 (rev-best at every ply) and TC-R239 (the band) - and the
  // TC-INV-03b default-run guard moved, byte for byte, to gates/regress/247-invariants-unswept-states-every-ply-and-the-band.js. This gate ran 895 s of
  // gates.sh's 900; the two now carry the same checks between them (PASS(26) + PASS(247) = 630 on one bundle).
  // THE GRACEFUL PATH MUST NOT BECOME THE NORMAL PATH. Invariant 3 and the population pins report instead of
  // asserting at an unpinned width, which is right for an ad-hoc run and would be a silent hole if the suite's
  // own geometries ever drifted out of the pin table. So: every geometry this suite sweeps by DEFAULT must be
  // pinned. A narrowed CT_INV_GEOS run is exempt, because narrowing is opt-in and prints its own warning.
  { const stale=Object.keys(REACH_ALL_PIN).filter(k=>GEOS.includes(k.split('/')[0])&&!INV16_SEEN.has(k));
      L.say(stale.length===0,'TC-INV-16 every REACH_ALL_PIN entry at the geometries run was exercised (a screen with a control occluded at rest) - '+(stale.join(', ')||'none stale'),{stale}); }
  if(!process.env.CT_INV_GEOS){
    const unpinnedW=ALL_GEOS.filter(g=>!ICON_PIN[L.GEOS[g].w]);
    const unpinnedPop=[]; for(const g of ALL_GEOS) for(const [n] of SCREENS) if(!Object.prototype.hasOwnProperty.call(ROW_PIN,g+'/'+n)) unpinnedPop.push(g+'/'+n);
    L.say(unpinnedW.length===0, 'TC-R409 (was a TC-INV-03 line, split at #553) every geometry the suite sweeps by default carries a pinned icon set, so invariant 3 never silently downgrades to a report on a full run',{unpinnedWidths:unpinnedW});
    L.say(unpinnedPop.length===0, 'TC-R407 (was a TC-INV-02d line, split at #553) every (geometry, screen) the suite sweeps by default carries a pinned row and occlusion count, so the population guard never silently downgrades to a report on a full run',{unpinned:unpinnedPop});
    // AND THE SAME GUARD FOR THE PIN-LOCATION ASSERTION, added with the width-keying above: that assertion
    // now REPORTS at a width carrying no location pins, so without this it could go quiet on a full suite
    // the day ALL_GEOS gains a width PIN_ROWS does not cover. Keyed on width for the same reason the
    // assertion itself now is.
    const pinnedLocW=new Set(); for(const p of PIN_ROWS) for(const at of p.at){const nm=at.split('/')[0]; if(L.GEOS[nm])pinnedLocW.add(L.GEOS[nm].w);}
    const unpinnedLoc=ALL_GEOS.filter(g=>!pinnedLocW.has(L.GEOS[g].w));
    L.say(unpinnedLoc.length===0, 'TC-R408 (was a TC-INV-02b line, split at #553) every geometry the suite sweeps by default carries pinned invariant-2 LOCATIONS at its width, so the pin-location assertion never silently downgrades to a report on a full run',{unpinnedWidths:unpinnedLoc.map(g=>g+'='+L.GEOS[g].w)});
    // THE WALK IS DECLARED, NOT NARROWED, ON A DEFAULT RUN. The negative-control variables must be off, or
    // the run is a control run and its green means nothing.
    L.say(NC_SKIP.length===0&&NC_DUP.length===0, 'no screen-walk negative control was left switched on, so this run walked the full declared screen list rather than a narrowed one',{CT_INV_NC_SKIP:NC_SKIP,CT_INV_NC_DUP:NC_DUP});
  }
  }   // end of the screen walk and its default-run guards
},'26-invariants');
// THE CONTROL RECORDS gates/control-audit.js READS [#546 item (89)]. #545 measured both trials and deferred these lines so its
// gated tree would not change; neither bundle survived its container, so both were REBUILT from their recipes at #546 and
// re-run against this file at a35524b, whose L.say set is today's.
// CONTROL-RECORD: a35524b 2026-10-30 total=467 red=13 scope=trial:3c1c8eb09026 how=the SHARED header-button style _hbSty width 34 to 32, one change that shrinks Back, Home, More and Menu together - TC-INV-01b red at se, kunal730 and short375 naming all four 34x30 boxes missing and 32x30 extra (text corrected at #546 on antagonist A's F4; it first said rev-back alone), and TC-INV-04c red on ten Review screens as the opponent name gains those 2px, a pin moving as designed [rebuild of #545's d5f222191c63]
// CONTROL-RECORD: a35524b 2026-10-30 total=467 red=5 scope=trial:673a21b4473e how=the Review player-bar name span given maxWidth:90, so the long opponent name paints 90 of 198px at kunal730 where it is not pinned - TC-INV-04c red on the five Review screens that show the bar [rebuild of #545's bf15a60187bf, the c1d3d9f record withdrawn at #545]
// CONTROL-RECORD: 8c9a628 2026-11-05 total=485 red=7 scope=trial:c7f6a1228e43 how=#548: main #547 - TC-INV-01b's pinned undersized set (no engine-line tap target, Home/Menu in the bar) and the rev-more-sheet occluded and row counts red at se, kunal730, short375
// CONTROL-RECORD: a4dcc2e 2026-11-06 total=163 red=3 scope=trial:b12ad0fc76c0 how=#549 item (61) NC-H, CT_INV_GEOS=kunal730: the Review more-sheet backdrop given pointerEvents none, so pbar-top's pinned Back/More spread is reachable on rev-more-sheet - TC-INV-02c red with missing [] and appearedSomewhereNew [Back|More@kunal730/rev-more-sheet], plus that screen's row-count and occluded-count pins
// CONTROL-RECORD: a4dcc2e 2026-11-06 total=325 red=7 scope=trial:b12ad0fc76c0 how=#549 item (61) NC-H, CT_INV_GEOS=se,short375: the same bundle - TC-INV-02c red at both with missing [] and appearedSomewhereNew naming rev-more-sheet, the row-count and occluded-count pins at both, and TC-INV-01b at short375 (tab-bar widths) which did not repeat when short375 was re-run alone (the next record), so it was load
// CONTROL-RECORD: a4dcc2e 2026-11-06 total=163 red=3 scope=trial:b12ad0fc76c0 how=#549 item (61) NC-H re-run alone, CT_INV_GEOS=short375: TC-INV-02c red with missing [] and appearedSomewhereNew [Back|More@short375/rev-more-sheet], plus the rev-more-sheet row-count and occluded-count pins - the same three reds as kunal730
// CONTROL-RECORD: 7d63aa9 2026-11-06 total=165 red=7 scope=trial:c423c6a1b9aa how=#549 item (75) NC-I, CT_INV_GEOS=se: the summary's scroller overflowY auto->hidden and the move strip's overflowX auto->hidden - TC-INV-13 red at se/rev-summary with all 4 grade cells UNREACHABLE (precondition green), plus 6 text-cut reds the hidden strip causes on the Review screens
// CONTROL-RECORD: dad9bed 2026-11-06 total=167 red=1 scope=trial:04975b1a0a76 how=#549 item (74), CT_INV_GEOS=kunal730: the Play setup opponent tile AppIcon size 26 to 30, nothing else - TC-INV-03b red with added [] gone [26], the only red
// CONTROL-RECORD: 2f1aec0 2026-11-06 total=491 red=8 scope=trial:3eefc7ff53a2 how=#549 item (9): the lesson Copy chip labelled 'Copy every move of this game' so the MOVES header row wraps - TC-INV-12 red at se and short375 (50px against a 30px ceiling) and the lesson-demo, lesson-practice and lesson-complete ROW_PIN entries red at those two; kunal730 stays one line at 23px
// CONTROL-RECORD: 1b6b89e 2026-11-06 total=117 red=1 scope=trial:935afa874fbb how=#549 run fix fixr3d, CT_INV_GEOS=kunal761: Home's intro pawn really resized 28 to 34 (HomeIntro pH compact 28->34) - TC-INV-03 red with added [34] gone [], the only red; the frozen-topple control 767b8fba1083 (rotate(30deg)) reds the pre-fix rule (added [35.8]) and is 117 PASS 0 FAIL on this one
// CONTROL-RECORD: 614536d 2026-11-06 total=167 red=1 scope=trial:0bf1f05f86e5 how=#549 run fix fixr5a (A6-R5), CT_INV_GEOS=kunal730: the Play setup opponent-tile AppIcon given transform:scale(0.6), nothing else - TC-INV-03b red with added [15.6] gone [26], the only red; the 1b6b89e rule passed this bundle 167 of 167
// CONTROL-RECORD: e4a169a 2026-11-12 total=511 red=50 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: se puzzles: TC-INV-02e the tab bar's five icons PAINT one height - ink
// CONTROL-RECORD: 39ef1e3 2026-11-13 total=346 red=4 scope=CT_INV_GEOS=se,kunal730;trial:9e5a544c2ced how=#550 jobs/invariant-2-and-3-sheets-and-unswept-screens part (1), TC-INV-02g: the menu sheet's 'Terms' footer link at fontSize 19px (the other three at 14) - the 02g box-spread and ink-spread lines red at se and kunal730 (spread 6px on menu-bottom's Delete account|Privacy|Refunds|Terms row), the 02g precondition and the coach-hair pin green; on 342f7329901b 346/0 (the harness helper's own run: 45cf62b1a07a 346/0, f8cf8f755343 2 red at se)
// CONTROL-RECORD: c35462c 2026-11-14 total=346 red=2 scope=trial:03fd6b5bafb0 how=#550 helper B, CT_INV_GEOS=se,kunal730, the TC-INV-03b re-pin after q44 (08f5354): a88ba8c's tree, where the Play setup bot row still scrolls sideways and its 'More opponents' chevron (bot-row-more) paints a 30px glyph - TC-INV-03b red with added [30] gone [] at se and kunal730, the only reds; the tip 89814e1 (trial:904bc71b9a04) is 346 pass 0 fail at that scope and 523 pass 0 fail over all geos (where a88ba8c's is 520/3, short375 red the same way)
// CONTROL-RECORD: 1a1d03d 2026-11-14 total=175 red=1 scope=trial:904bc71b9a04 how=#550 helper B, CT_INV_GEOS=se, ICON_PIN_EXTRA[320] re-pinned for q50's name-less Symbol chip (a bare 32px glyph): 89814e1's tree (before q50) - TC-INV-03b red with added [] gone [32], the only red; this tree (trial:c0c41a296d2b) passes TC-INV-03b and TC-INV-03c at se, its four reds (rev-summary x3, TC-INV-01b grade-count) identical on the tip 54ea2e1
// CONTROL-RECORD: 17c48e4 2026-11-14 total=348 red=9 scope=trial:4cdfd838f023 how=#550 helper A, CT_INV_GEOS=se,kunal730, TC-INV-03c (jobs/tc-inv-03b-does-not-visit-choose-your-opponent-2026-11-14): 17c48e4's tree with the Choose your opponent bot faces drawn at 26 instead of 40 (BotFace size={40} to {26} on the bot row, nothing else) - TC-INV-03c red with added [26] gone [40] at se and kunal730, while TC-INV-03b's union stays GREEN at 17,20,22,26,40 because 26 is the Play setup tiles' height and 40 the coach chips', which is the hole 03c's own pin closes; the other 7 reds are the tip's own (rev-summary row and occlusion pins, TC-INV-13 precondition at se, TC-INV-01b grade-count 56x26/56x28), red identically on the unmutated tip trial:2031e0351c9d
// CONTROL-RECORD: 8b13567 2026-11-19 total=176 red=2 scope=trial:fcc6f271332f how=batch 13 wording check, CT_INV_GEOS=se, the puzzle row's pin re-keyed to the Show button's name: on the tree before the change (589563c) the button has no name, the row signs '👁 Show' and the re-keyed pin is missing - TC-INV-02a red on se puzzles (an unpinned 7px spread) and TC-INV-02c red (the pin missing from its states); on trial e80b12b1b130 the full gate reads 526 pass 0 fail
// CONTROL-RECORD (A), batch 13: the Review summary re-pin (e4b9ae8d) for the Coach's take's new line (c71cd95e, HEX-R-07). Full gate, all three geometries, each log kept in the seat's scratchpad (b2/g26-head.log, b2/g26A-*.log).
// CONTROL-RECORD: ca53d65 2026-11-19 total=526 red=6 scope=trial:eda75f8caf6b how=batch 13 (A), the OLD pins (as on ca53d655) on the new summary (ca53d655's tree, coachWorst in): red at se rev-summary (rows 4 got 5, occluded 20 got 18, TC-INV-13 pick 4 got 2), kunal730 rev-summary (rows 9 got 7, occluded 19 got 21) and short375 rev-summary (occluded 21 got 19); nothing else red
// CONTROL-RECORD: e4b9ae8 2026-11-19 total=526 red=0 scope=trial:eda75f8caf6b how=batch 13 (A), the NEW pins on the same bundle: green, 526 of 526
// CONTROL-RECORD: e4b9ae8 2026-11-19 total=526 red=5 scope=trial:399efbd61146 how=batch 13 (A), a deliberate break: ca53d655's tree with the summary footer's top padding 10px to 30px (a footer 20px taller covers more of the grade table): red at se rev-summary (rows 5, occluded 18, TC-INV-13 pick 2) and short375 rev-summary (rows 4, occluded 19); kunal730's counts do not move under that break
// CONTROL-RECORD: e4b9ae8 2026-11-19 total=526 red=12 scope=trial:c84d77306d80 how=batch 13 (A), the batch's base c58695d5 (the Coach's take one line shorter): red at all three rev-summary pins that moved (se rows/occluded/TC-INV-13 pick, kunal730 rows/occluded, short375 occluded), plus the puzzles row and TC-INV-02c at each geometry, which 8b13567's Show-button re-pin expects and that tree predates
// CONTROL-RECORD (B), batch 13: TC-R239, the graph over a pending reason (jobs/gate-26-goes-red-at-ply-31-on-the-small-phone-while-the-explanation-is-still-coming-2026-11-18). CT_INV_ONLY=band, all three geometries; logs in claude/TESTS-2026-11-19/gate26/ and the pair's.
// CONTROL-RECORD: 7dd9b60 2026-11-19 total=52 red=18 scope=trial:eda75f8caf6b how=batch 13 (B), CT_INV_ONLY=band (the TC-R239 block alone, 3 geometries), the tree before the fix (ca53d655): at plies 19 and 25 TC-R239b/c/d red at se, kunal730 and short375 - the graph in the one-line reason's box over its centre for about 1.2s, then over the grown text for one frame; TC-R239a and plies 31 and 33 green
// CONTROL-RECORD: 7dd9b60 2026-11-19 total=52 red=12 scope=trial:5de5bd12234e how=batch 13 (B), CT_INV_ONLY=band (the TC-R239 block alone, 3 geometries), the pair's break pending-not-marked (rev-why-txt without data-pending): TC-R239b and d red at plies 19 and 25 at every geometry
// CONTROL-RECORD: 7dd9b60 2026-11-19 total=52 red=12 scope=trial:1b1df281ef12 how=batch 13 (B), CT_INV_ONLY=band (the TC-R239 block alone, 3 geometries), the pair's break band-ignores-the-hold (the band skips its data-pending branch): the same 12
// CONTROL-RECORD: 7dd9b60 2026-11-19 total=52 red=12 scope=trial:9201c7eaed40 how=batch 13 (B), CT_INV_ONLY=band (the TC-R239 block alone, 3 geometries), the pair's break brilliant-not-flagged (reviewText's Brilliant answer not marked pending): the same 12
// CONTROL-RECORD (B), not a control: on 7dd9b60 the fix itself (trial e060817446c5), the whole gate at all three geometries: green 577 of 577
// CONTROL-RECORD: c0d52abf 2026-11-20 total=577 red=37 scope=trial:e94e09711f6e how=batch 13, the re-pins at 320x568 and 375x568 (TC-R239e: no eval graph in a one-line reason box; TC-INV-01b: the one-line explanation is a 17px tap target): the tree before the board half (c608f411's chess.jsx as a trial) - those four lines red; the other 33 reds are red on that tree with the gate as it was (the button-row and menu-row pins other batch 13 work moved) and are not this change's; on the change's trial 7fa11ae19933 the gate reads 544/33, those 33 only
// CONTROL-RECORD: 1d4f6c56 2026-11-20 total=580 red=52 scope=trial:2ea94eb8778b how=batch 13 red repair, the icon-only rows re-pin (1cc57a16/564522bc, merged at b15b7567: the new Play row, puzzle, lesson-demo pins, the retired puzzle and pz-solved pins, ICON_PIN, ICON_PIN_EXTRA, the 4b screen set, the 02g Share row pin) and the Review summary re-pin at se (25e4729a, Desk q9: rows 3, occluded 20, TC-INV-13 n 4): the gate as of 1d4f6c56 run on ffdf18e8, b15b7567's first parent (words on the rows, before q9) - every re-pinned line red at se, kunal730 and short375 (02a puzzles and pz-solved, 02b lesson-practice and lesson-complete, 02c, 03, 03b, the 4b set, the 02g Share row seen 0x) and the three se rev-summary pins; the other 22 reds are that tree's own (TC-R239b-e x20 before the graph fix reached that line, TC-INV-01b x2). On the branch head 7f7fdf73 (trial f441ebae3739) 580 PASS 0 FAIL; on 6e02e303 before the re-pin (trial 0075dfcc49e3) 541 PASS 36 FAIL
// CONTROL-RECORD: 270363da 2026-11-25 total=69 red=8 scope=trial:b9eb35d098d9 how=#553 B1, the lead's ruling on the ply-31 pair (part b; tree d7089287/2a3ac9ef plus the kunal761 band geometry), CT_INV_ONLY=band at se, kunal730, short375, kunal761, the pair's break pending-not-marked: TC-R239b and d red at plies 19 and 25 at kunal730 AND kunal761 (4 each), 0 red at se and short375 (one-line reason box since FB-07 c0d52abf)
// CONTROL-RECORD: 270363da 2026-11-25 total=69 red=8 scope=trial:bde79c21e19b how=#553 B1, the same run, the pair's break band-ignores-the-hold: the same 8, 4 at kunal730 and 4 at kunal761, none at se or short375
// CONTROL-RECORD: 270363da 2026-11-25 total=69 red=8 scope=trial:1898ccf60242 how=#553 B1, the same run, the pair's break brilliant-not-flagged: the same 8, 4 at kunal730 and 4 at kunal761, none at se or short375
// CONTROL-RECORD (B1 #553), not a control: on 270363da the real tree (trial 7184abf3ebb1), CT_INV_ONLY=band at all four geometries: 69 pass 0 fail, kunal761 17 of 17 (TC-R239e: the graph drawn in the one-line final reason's empty lines, 209 of 209 frames); run 02:42:53Z to 02:53:20Z, logs gates/pairs/logs/20261125T024253Z/
// THE SPLIT [#553 B2, jobs/gate-26-runs-at-846-of-its-900-seconds-make-it-finish-well-inside-its-limit-2026-11-25]: the TC-INV-03b/03c/02g,
// TC-INV-09/10 and TC-R239 blocks and the TC-INV-03b default-run guard moved to gates/regress/247-invariants-unswept-states-every-ply-and-the-band.js;
// the CONTROL-RECORD lines above that name them are this gate's history from before the split. THE SPLIT'S COUNT, for the landing's
// assertcount record: 629 gate assertions, the same lines before and after, split 518 + 111, plus one TC-SUITE-233 font-pin PASS per gate
// process. So the PASS total goes 630 -> 519 + 112 = 631. Proved line for line: the 629 non-pin PASS lines of the one-gate run (895.1 s,
// trial 18aaa1612b8d) and of gates 26 + 247 on the same trial are identical once their measured numbers are blanked.
// ON THE REAL TREE after the split: 519 pass, 0 fail, 412.3 s and 403.7 s (two runs, trial 18aaa1612b8d, branch at da731670, 25 Nov 2026).
// CONTROL-RECORD: da731670 2026-11-25 total=177 red=6 scope=CT_INV_GEOS=short375;trial:52ca2a9b93e4 how=#553 B2, this gate's first control after the split: the gates-26-and-48 pair's break home-tab-icon-4px-larger (the Home tab icon 26px, not 22) - TC-INV-02a and TC-INV-02e red at puzzles, pz-solved and pz-rankup (gates/pairs/logs, the 2026-11-25 15:20Z run)
// CONTROL-RECORD: da731670 2026-11-25 total=161 red=6 scope=CT_INV_GEOS=kunal730;trial:52ca2a9b93e4 how=#553 B2, the same run and break at kunal730: TC-INV-02a and TC-INV-02e red at puzzles, pz-solved and pz-rankup
// CONTROL-RECORD: 4f01913f 2026-12-01 total=519 red=7 scope=trial:10bd1785202d how=#554 item 115 (his Q26 and FB-08): THE TREE BEFORE THE CHANGE, 2638e3af's chess.jsx (the four-button review row) built as a trial, CT_SRC that chess.jsx (the gate as run is 4f01913f) - the seven re-pins red: the occluded-control pins of rev-summary and rev-more-sheet at se, kunal730 and short375, and short375's TC-INV-01b undersized set (four buttons at 77.5/88 against the six at 52.5 pinned); every other line green. The fix 519/0 (trial 8ecf5c409eba)
// CONTROL-RECORD: d526c6e4 2026-12-01 total=556 red=27 scope=trial:97532ca52823 how=#554 item 30 (seat B5), TC-INV-16 with card 100's cards off (1b94a61e's tree): the Review summary's scroller and rev-compact both overflowY auto->hidden - TC-INV-16 red at all 8 REACH_ALL_PIN screens (se, short375 rev-last-engine/rev-why-open/rev-best-ply30; kunal730 and short375 rev-summary) with each re-pinned count, TC-INV-13 at se rev-summary and TC-INV-15 at the six band screens; the tree itself 556/0 (trial 0d3eed6ca565)
// CONTROL-RECORD: 82198cf1 2026-12-01 total=526 red=27 scope=trial:0b6b311346ed how=#554 card 100 re-pin to his q19 C (seat B5): the lead's own tree a5382b53 with card 100's cards OFF (REV_LINE_CARDS_ON=false, the band as before C) - every re-pinned occluded count red (14 screens at se, kunal730, short375), TC-INV-16 red at the six band screens (the explanation line reachable again) and its stale-entry check (se/rev-ply31 not occluded), TC-INV-03 (24.3 gone) and TC-INV-01b at all three; the C tree (82198cf1, trial d5825d50fc0a) 532/0
// CONTROL-RECORD: 583e981a 2026-12-01 total=532 red=7 scope=trial:12a189013175 how=#554 seat B4 AUD-R09 re-pin, THE TREE BEFORE (9a798113's chess.jsx, grade rows 38, chips 28): TC-INV-01b red at se, kunal730 and short375 (the two chips are undersized again), the rev-summary row pins red at kunal730 (7, pinned 6) and short375 (4, pinned 3), TC-INV-16 red at short375 (2, pinned 4) and at se (4 grade cells reachable under the footer where the retired REACH_PIN pinned them, now pinned 0); the fix 532/0 (trial 464f01db2b8c)
// CONTROL-RECORD: ff22eac9 2026-12-02 total=532 red=1 scope=trial:930b0781b021 how=#554 seat B5 AUD-R05 re-key (short375 joins OPERA_BLACK_AT): the merged tree (the rating on the captured-pieces line) with the gate WITHOUT the re-key - TC-INV-04c non-empty population red at short375 (signalledMeasured 0 on every screen, the default name now whole); with it 532/0
// CONTROL-RECORD: bcdc94d4 2026-12-09 total=165 red=6 scope=trial:28599b8fb1d9 how=#555 B2 seat 4, CT_INV_GEOS=kunal730, the re-keyed rev-best-ply30 (it opens the grade sheet by the why chip since c892eb83 closes it on the summary): the head's chess.jsx with the why chip's onClick a no-op - rev-best-ply30 TC-INV-13 and TC-INV-01b red (the sheet, rev-best and its line never drawn), rev-why-open unreachable, and the walk and 4b screen counts red; the head 174/0 at kunal730 and 526/0 in full (trial 2fcc8c5f3d00)
// CONTROL-RECORD: d7dde900 2026-12-09 total=174 red=4 scope=trial:7e48510b7978 how=#555 B1 (Sonnet), CT_INV_GEOS=kunal730, THE TREE BEFORE THE PUZZLES CHANGE (a4f2898a's chess.jsx) against d7dde900's puzzle re-pins: kunal730 puzzles and pz-solved each show 3 side-by-side rows where 2 are pinned (the count row 'Next puzzle|Previous puzzle' still drawn), pz-rankup excludes 9 occluded controls where 10 are pinned, and TC-INV-02c's pin-resolution check names the new top-row entries missing; the head (trial d6fa9f1d28d8) 174/0 at kunal730. The top-row spread pin (31.1 at 375, 29.9 at 320) is not at kunal730 and was not driven here (w320h540 not run)
// CONTROL-RECORD: c000fa53 2026-12-09 total=514 red=50 scope=trial:c154dc735d4b how=#555 B2 re-key (kunal730/home 2 rows; lesson-complete by the finish card's X): origin/main 61b1c57e's bundle - kunal730 home reads 3 side-by-side rows (red), lesson-complete is unreachable at kunal730, se and short375 (no finish card to close: red), plus that tree's older top rows and occlusion counts (464/50); the head trial 5844e54e5e5a 526/0
// CONTROL-RECORD: 9fd620dc 2026-12-10 total=176 red=6 scope=env:CT_INV_GEOS=kunal730,trial:696f053310fd how=(run at c3b53894) #555 B2 seat B2, the kunal730 re-key of rev-last-engine (1), rev-why-open (11) and rev-best-ply30 (11): efbc4858's chess.jsx with one 20x20 fixed div (nc-occl-menu) inside the grade sheet over the review header's More button - each of the three re-keyed TC-INV-13 lines red at exactly one more (2, 12, 12; the extra is 'More' 44x44, centre hits nc-occl-menu), plus the three screens' side-by-side row pins (2 -> 1, Back|More loses More); the real trial b90b522799a4 (38cd2772): gate 26 at its default geometries 683/0, gate 247 128/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=683 red=31 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B6) the LY20 re-pins read against base: 16 TC-INV-02a (the puzzle and lesson rows' pinned spreads keyed to the new members: base's rows are the old sets) at se, kunal730, short375 and kunal761; 4 TC-INV-02c (pins missing in their states); 10 TC-INV-13 occluded counts (+1 for Flip: pz-rankup at four, rev-summary and rev-more-sheet at three); 1 TC-INV-01b at short375 (the seven 44.7x32 Review buttons). LY20 moved PINS only (members and counts), no glyph size beyond Review's Flip at 20 (the row's height); equal ink per row is QA43's. Trial 683/0
// CONTROL-RECORD: 88234ead 2026-12-16 total=739 red=32 scope=trial:2c58deb08222 how=QA43 (batch 17, B2), THE TREE BEFORE: bb6414d4's chess.jsx (the run head QA43 started from): TC-INV-02g red on Review's bottom row (rev-row1, ink's larger side 14.08..18.3, spread 4.2) at rev-ply31, rev-last-engine, rev-why-open and rev-best-ply30 at kunal761, kunal730, se and short375 (16); TC-INV-02b red on the lesson rows' box pins (More the 26 text glyph against the svg's 29.3) in lesson-demo, -practice and -complete at all four (12); TC-INV-03 at all four (26 present). The lesson rows' TC-INV-02g is green there (their svg members already equal; the text More is left out) - see the mutant record. Trial bbb4c82964d0 (88234ead's chess.jsx) 739/0
// CONTROL-RECORD: 88234ead 2026-12-16 total=739 red=23 scope=trial:0453aee99635 how=QA43 (batch 17, B2), a MUTANT of the QA43 tree: RowIcon's flip painted 15% smaller inside its unchanged box (vbK 0.85) - TC-INV-02g red on the game row (play-captures), the puzzle row (puzzles, pz-solved) and the lesson foot row (demo, practice, complete) at kunal761, kunal730, se and short375 (lesson-demo not at se, where Flip is in the More sheet) - 23 lines, every one TC-INV-02g; no box line moved (vbK keeps the box)
// CONTROL-RECORD: c3d44714 2026-12-23 total=740 red=24 scope=trial:b9fbddbd7caf how=RV64 (batch 18, B4), THE PINS BEFORE, over the tree after: the gate as c3d44714 had it, over c3d44714's own app (the lead's round of the merged tree, with the review driver as it stood then) - red on exactly the 24 pinned lines that b10d325f keys again and on no other: 8 TC-INV-13 (home at se, kunal730, short375 and kunal761, 5 pinned and 6 read since HM10's fifth tile; pz-rankup at kunal730 and kunal761, 11 and 12 since LY26; rev-last-engine 1 and 7 and rev-why-open 11 and 12 at kunal730 since RV64's bubble), 6 lines of the side-by-side rows (2 pinned, 3 read: the bubble's two buttons are a row of their own, at se, kunal730 and short375), 6 TC-INV-16 (the controls reached by scrolling the bubble, at se, short375 and kunal761) and 4 TC-INV-01b (the why line 331 wide where the sheet's was 337, 276 for 282 at se; the two chips of the old sheet gone). With the driver of 924f34a1, which presses the bubble's button where a finger can, kunal761 alone reads the same six lines red (168 pass, 6 fail on trial db1385b2569f, CT_INV_GEOS=kunal761). NOT A MUTANT: it shows these 24 lines able to fail on a pin that differs from the reading, and nothing about the other 716
// SELECTOR-OPENED: lesson-moves-line reading=presence B6 batch 17: TC-INV-12/12b's preconditions need the moves line read through this hook with its whole line in it
// SELECTOR-OPENED: rev-lines reading=wait B6 batch 17: only waited on (leave pending, or be absent) before a count; no line asserts on it
