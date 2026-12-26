'use strict';
// CONTROL-RECORD: 3dc43e1 2026-11-03 total=229 red=16 scope=trial:2ccba37a424b how=#547 final antagonist A's ctl-wrap.js: the intro card's Got it wrapped in a 44px overflow:hidden box and pushed 20px down, so 20 of its 44px are cut by a box no finger can scroll - B1/B4 red across cards and geometries (run v74wrap); the pre-repair dda714e gate went 230/0 on it [#547 close-out, ratchet]
// CONTROL-RECORD: 7ce928e 2026-11-05 total=309 red=3 scope=trial:47110115a275 how=#548 item (163) reverted on the #548 tree (Got it moved back below the Related chips, nothing else): TC-LS-047 red at Petroff and King's Gambit @320x568 and Italian @730x375. The run printed 308 pass / 3 fail = 311 lines; 309 is today's assertions, because 2 of the 311 are the [kunal] and [short375] B ANTI-VACUITY lines that print only while a card's button reaches the fixed bar, which today's layout never does (run ck-g74t163r, 19:4xZ; main #547's own bundle c7f6a1228e43 gives the same 308/3) [#548 close-out, control-audit ratchet]
// CONTROL-RECORD: 40515d9 2026-11-11 total=133 red=22 scope=trial:105e9e214669 how=#550 answer a13, CT_74_GEOS=se, run from a worktree at HEAD so lessons.js is the old 169-lesson one: all four TC-LS-049 pair lines, the three TC-LS-050 lines (the both-epochs index, the two a13 re-keyings), the TC-LS-052 copy550 stamp lines and the 158 Continue line red, and the B0b/D0b/F0b row pins with their two anti-vacuity guards (the rows moved back); the a13 trial 1aaa8b5f2858 (full gate) reads 349 pass, 0 fail
// CONTROL-RECORD: bc53b40 2026-11-06 total=104 red=3 scope=geo:se how=#549 item (65) fix with its three store migrations (migLearnProg, migTrain, migLastLesson) replaced by identity on the fix tree, trial md5 ad5f26868c53, CT_74_GEOS=se: exactly the three TC-LS-050 lines red (Petrov key kept, ct_train row kept, Continue names Ruy Lopez: Steinit). The pre-fix bundle 780a57efc6f9 with the pre-fix lessons.js also reds TC-LS-049 (both names listed) and B0b row 44 (Petrov). The good trial 4650e6eed8c5 reads 314 PASS 0 FAIL over all four default geometries.
// CONTROL-RECORD: 29a289f 2026-11-06 total=326 red=7 scope=trial:9c675c029fe8 how=#549 (65) A1-R3: HEAD a9e66ac's bundle, which shifts a stored last-lesson index only on local load, run through TC-LS-052 (fresh store, cloud double, sign in, reload): 7 red - Continue reads Closed Sicilian / Ruy Lopez: Steinit / nothing for cloud 149 / 150 / 169, and no push carries ct_libmig549. A second control (bb7073f4a5ca, the pull shifting even a stamped copy) reddens only the stamped case's Continue. Trial e6335896687c 12/0; subset total 326 on fda728bd1f56
// CONTROL-RECORD: 6f518c3 2026-11-06 total=329 red=6 scope=trial:c738ab207551 how=the tree before A4-R4 (pull trusts a bare ct_libmig549 '1'; no ct_lastlesson549 pushed); red: TC-LS-052 fifth payload's Continue (Ruy Lopez Steinitz) and the pushed-copy line of all five payloads. The fix trial 64d46d055bd5 reads 329 PASS 0 FAIL.
// CONTROL-RECORD: e4a169a 2026-11-12 total=350 red=18 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: TC-LS-050 and a stored last-lesson INDEX from before #549 takes both i
// CONTROL-RECORD: 0b642105 2026-12-26 total=137 red=2 scope=env:CT_74_GEOS=se,trial:b929f5486ed8 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-openings-list-carries-petrov-and-petroff-as-two-adjacent-lessons-2026-10-04.json, break old-progress-is-not-moved-to-petroff: the duplicate is gone but a player's days and drill record banked under the removed name are orphaned (the rename map loses its Petrov entry) - red: TC-LS-050; each of them passes on the code as it stands (427 of 427 in the checks' own run, 557-subset-all.log)
// gates/regress/74-lesson-card-hit-area.js   TC-R60 (US-R50): a MODAL's own controls own their own centres.
//
// ARRIVED AT #497 for jobs/the-lesson-cta-centre-hit-tests-to-the-lesson-footer-and-a-tap-closes-the-lesson-at-
// 568-tall-2026-10-04 (band 16, P0). The job asked for exactly this and said so in its `case` field: "The case
// must assert, at every geometry, that EVERY interactive element's own centre hit-tests to itself with no
// scrolling, and must include a real tap that proves the consequence."
//
// ── WHAT THE DEFECT IS ────────────────────────────────────────────────────────────────────────────────────
// The lesson intro card (chess.jsx, search `introCard`) is a `position:fixed; inset:0` modal with a dim
// backdrop whose own onClick dismisses it. It carried zIndex 120. The lesson footer (search `lessonFocus`,
// the fixed bar) carries zIndex 471. So the footer painted OVER the modal and won the hit test on whatever
// part of the card reached its band. Measured on the shipped #496 bundle 01387f706cea at 320x568:
//     Four Knights Game   CTA 487.89..531.89, footer top 507, centre hits the footer bar, 75% hits "Forward a move"
//     Queen's Gambit      CTA 495.56..539.56, 25% already hits the bar, centre hits "Forward a move"
//     King's Gambit       CTA 506.41..550.41, 25% hits "Forward a move"
// A real tap at the CTA's own centre LEFT THE CARD UP - it went to the footer - and on Queen's Gambit it
// STEPPED THE DEMO. The fix is one integer: the overlay moves to 472, above the footer and below rev-summary's
// 500. Amber record: flags/amber-497-three-modals-sit-below-the-fixed-bottom-bars.
//
// ── IT IS PER-LESSON, AND THAT IS THE WHOLE REASON NOTHING CAUGHT IT ──────────────────────────────────────
// The overlay is alignItems:'center', so the CTA's y is a function of the CARD's height, which is a function
// of the LESSON's own content: the idea block is capped at 40vh, the plans block at 26vh, and the Related-
// lessons row is present for some lessons only. LESSON ROW 0, THE ITALIAN GAME, IS NOT AFFECTED - its CTA sits
// at 466.20..510.20 and owns its centre on the broken bundle. Every measurement anyone took on the first
// lesson therefore read clean, including this job's own re-check and this build's first probe. Driven over
// EVERY lesson row of ALL FOUR groups at 320x568 on the broken bundle: **46 of 170 cards** had at least one of
// their three sample points land off the CTA - Openings 8/97, Gambits 37/53, Endgames 1/20, and Tactics 0 of 0,
// which is an EMPTY DENOMINATOR and not a clean group: the Tactics tile routes to a trainer and has no lesson
// list, so it cannot show an intro card at all. Reported, never credited.
//   **OF THOSE 46, THE CENTRE ITSELF WAS LOST ON 27.** On the other 19 only the 25% or 75% sample strayed, which
//   is a fat-finger defect and not 'the button cannot be tapped'. Both numbers are published because the
//   stronger sentence is not supported by the stronger number. AND NO CARD'S CENTRE HITS 'Close lesson' AT
//   320x568 - zero of 46. The lesson-closing outcome is measured at 375x568, on King's Gambit and on Petroff,
//   and is claimed at that geometry only.
//   [AN EARLIER VERSION OF THIS HEADER READ '29 of 128' AND IS WITHDRAWN [R18]. That was a mid-run reading over
//   Openings and Gambits only, taken before the sweep finished, and it was left in the shipped header where a
//   reader would quote it. Antagonist B found it by checking the header against the published sweep; the
//   Openings+Gambits figure is 45 of 150 and the whole-sweep figure is 46 of 170.]
// So a gate that opens ONE lesson is a coin flip, and this one drives a NAMED set of SIX.
//   **AN EARLIER VERSION OF THIS LINE CLAIMED THE SET 'INCLUDES THE WORST'. IT DID NOT, AND THAT IS WITHDRAWN
//   [R18].** BOTH blind antagonists vetoed it independently, from the diff door and from the shipped-surface
//   door: the worst card is Petroff (Russian) Defense, Openings row 45, and the first draft of this gate left it
//   out while the header and the gate-manifest row both asserted it was in - naming the excluded card in the same
//   sentence. It is in the set now, and what makes it worst is a fault this build does NOT fix. See THE RESIDUAL.
//
// ── THE RESIDUAL #497 NAMED. CLOSED AT #498 - READ THE #498 SECTION BELOW BEFORE THIS ONE ────────────────
// Petroff (Russian) Defense, Openings row 45, at 320x568. MEASURED on BOTH bundles, inside the card's 4000ms
// auto-dismiss window so no hold is needed:
//     panel    -33.27 .. 601.28   (h 634.55) in a 568-tall viewport - off BOTH ends by about 33px
//     CTA       540.28 .. 584.28  - 16.28px of the button is below the screen
//     close X   -23.27 ..   6.73  - 6.73px of a 30px button is on the screen
// THE CARD IS SIMPLY TALLER THAN THE VIEWPORT, and z-index is paint and not layout, so this build changes none of
// those three numbers. What it DOES change, which is why the card is asserted over rather than excused: on main
// Petroff reads own 25/50/75 = false/false/false with the centre on the footer bar, and on this build it reads
// true / true / (outside the viewport). So the HIT-TEST fault is fixed for it and an OVERFLOW fault remains.
// Those are two different faults, and this gate asserts them separately - B1 over the sample points that are ON
// the screen, B1b over whether a control is REACHABLE at all, at a per-card ceiling of ZERO. [#505, R18: this
// sentence read "on the screen at all, with a per-card ceiling of 2 (Petroff's CTA and its close X)" and that
// described #497's withdrawn assertion, not the live one - UNREACHABLE_CEILING_PER_CARD is 0 and has been since
// #498, because 2<=2 held on the broken AND the fixed bundle. Found by this build's antagonist A.]
// Every unreachable instance is printed by B1bG. The overflow is filed as
// jobs/the-lesson-intro-card-can-be-taller-than-the-viewport-and-nothing-scrolls-it-2026-10-08.
// AND IT COSTS THE HARNESS SOMETHING, recorded because it is the kind of thing that is rediscovered: Petroff's
// panel top is OFF SCREEN, so a hold-tap at panelTop+10 lands outside the viewport, the hold never registers and
// the card is gone before it can be measured - 'CARD GONE - hold failed' on BOTH bundles. openHeld therefore
// CLAMPS the hold point into the viewport, and reports when it clamped.
//   [#498: ON THIS BUNDLE PETROFF NO LONGER CLAMPS - measured holdClamped=false where main reads true, because the
//   panel top moved from -33.27 to 18. THE CLAMP STAYS ANYWAY. It is cheap, it is the only thing standing between
//   this gate and a silent 'card gone' on any future card that overflows upward, and removing a guard because the
//   one case that needed it was fixed is how a guard is lost.]
//
// ── #498. THE OVERFLOW HALF IS FIXED, AND THE ASSERTION THAT WAS WATCHING IT COULD NOT SEE ITS OWN FIX ────
// chess.jsx's intro-card PANEL now carries maxHeight:'100vh' and overflowY:'auto', and `*{box-sizing:border-box}`
// (chess.jsx:5934) makes the cap include the panel's own padding and border.
// EVERY NUMBER IN THE FIRST VERSION OF THIS BLOCK WAS THE REJECTED BUNDLE'S AND IS WITHDRAWN [R18, antagonist A's
// veto finding (b)]. It described `maxHeight:'calc(100vh - 36px)'` with a 532 cap and quoted 0cc8d3dc196f's rects -
// a bundle this build BUILT AND THREW AWAY, cited as the md5 of record against this project's own #454 rule that
// the md5 IS the reference. Five of its five figures were wrong for the tree being pushed. Re-measured:
// MEASURED, Petroff (Russian) Defense at 320x568, main's bundle e60f12585339 -> the SHIPPED 8f25da67c4e3:
//     panel     -33.27..601.28  h634.55  maxHeight none  ovf visible  scrollRoom 0   isUserScroller false
//            ->       0..568    h568     maxHeight 568px ovf auto     scrollRoom 67  (fits at BOTH ends)
//     close X   -23.27..  6.73  NOT fully on screen, 0 user-scrollers, moved 0.00  ->  UNREACHABLE
//            ->      10..40     FULLY ON SCREEN AT REST - a complete 30px button where 6.73px used to show
//     CTA       540.28..584.28  NOT fully on screen, 0 user-scrollers, moved 0.00  ->  UNREACHABLE
//            ->  573.55..617.55 below the fold, 1 user-scroller (the panel, room 67)                ->  REACHABLE
// ONE CARD, NOT TWO, HAS A CONTROL BELOW THE FOLD ON THE SHIPPED BUNDLE, and an earlier version of this header
// said "Petroff STILL has exactly two of those" [R18, antagonist A's finding (a)]. Measured: 4 controls in
// Petroff's panel at 320x568, exactly ONE not fully on screen - the CTA. The close X (10..40) and both Related
// chips are fully on screen. The "two" belonged to the rejected 532-cap bundle, where more content was pushed
// below the fold, and this build's OWN sweep log said 1 while four documents said 2. The CONCLUSION it was
// offered for survives untouched and is the reason B1b was rewritten: #497's `fullyOnScreen` ceiling of 2 reads
// 2<=2 on main and 1<=2 on the fix, so it never discriminates - it just does not do so for the reason first given.
// THE CTA IS REACHED BY SCROLLING AND IS NOT ON SCREEN AT REST, which is stated rather than glossed: US-R50
// sanctions exactly that ("a dialog whose content scrolls satisfies that by scrolling"), and it is not the same
// claim as "the button is visible". A card whose CTA is pinned below a scrolling content area would be better and
// is a structural design change to a shared overlay; it is nominated for Kunal, not taken.
// CLASS SWEPT [R06], all 170 lesson cards of all four groups at 320x568, one browser, THREE bundles:
//     e60f12585339  main          170 measured, 1 card with an UNREACHABLE control (2 controls), tallest 634.55
//     0cc8d3dc196f  REJECTED      170 measured, 0 unreachable, below-fold-but-reachable 2, tallest 532
//     8f25da67c4e3  SHIPPED       170 measured, 0 unreachable, below-fold-but-reachable 1, tallest 568
// The middle row is kept because it is WHY the cap is 100vh: calc(100vh-36px) is tighter than the VIEWPORT, and it
// moved Gambits row 50's CTA from 510.94..554.94 (fully on screen on main) to 532.86..576.86 - a card with nothing
// wrong with it made worse to fix a broken one [#398]. Only the 170-card tier caught it; the six lessons this gate
// drives do not include Gambits row 50 and went green on both caps.
// WHY THE OLD ASSERTION WENT: #497's B1b counted controls that are not `fullyOnScreen`, with a ceiling of 2.
// It reads 2<=2 on main and 1<=2 on the shipped fix, so it NEVER discriminates. (An earlier version of this
// paragraph said the fixed bundle "still has exactly 2 of those"; that was the REJECTED bundle's figure and is
// withdrawn [R18].) It was
// watching the right card and measuring the wrong property. B1b is now reachability with a ceiling of ZERO, B1c
// is the below-the-fold diagnostic as a NOTE (never a verdict, or the first lesson to gain a line reds a correct
// tree), B1d asserts the panel fits, and B5/B1bG2 are the anti-vacuity guards: B1b and B1d can only fail where a
// card's content exceeds the viewport, which is false at 375x730 for every card, so a run over tall geometries
// alone must not be able to report them green as though they had been exercised.
//
// ── WHY NO EXISTING GATE COULD SEE IT, MEASURED RATHER THAN ASSUMED, AND BOTH HALVES MATTER ───────────────
// (a) gates/drive/lesson.js's `intro` state could not hold the card. Its hold-tap walked UP from the CTA to
//     the first fixed-or-absolute ancestor and clicked THAT rect at top+14. The walk stops on the OVERLAY, not
//     on the card panel, and the overlay's own onClick is setIntroCard(false) - so the tap that was meant to
//     HOLD the card DISMISSED it. Measured: the CTA was absent at all five geometries after D.states['intro'].
//     THE DRIVER IS NOT CHANGED IN THIS BUILD AND THAT IS DELIBERATE. Ten gates call D.states, so repairing the
//     shared hold-tap is a wide change that would need the suite to clear it on its own merits; this build spent
//     its diff on the one integer that is the player-facing defect. Instead THIS GATE CARRIES ITS OWN CORRECT
//     HOLD (openHeld below clicks the PANEL, the child of the fixed overlay), and A1 is its control: the card
//     must still be up 4600ms later, past the 4000ms auto-dismiss. The driver repair is one line and is filed
//     as jobs/the-lesson-drivers-intro-state-dismisses-the-card-it-means-to-hold-2026-10-08 with the measurement
//     and the fix, so the next run can land it with the suite behind it.
// (b) gates/regress/48-lesson-flow.js's laidOut() filters out every button with a position:fixed ANCESTOR, so
//     even in a run that reached the state the CTA was excluded from TC-LS-008 - the assertion written for
//     exactly this property. The exclusion is correct for its own purpose (it stops the footer's five buttons
//     being compared against the footer) and it over-excludes. That is CLAUDE.md's recurring trap in its
//     eleventh costume: the guard written to handle fixed elements excused the real defect in a fixed element.
//     48 IS NOT CHANGED HERE. Widening its filter would make it report the #393 false positives this gate is
//     built to avoid; see the scoping note below.
//
// ── THE SCOPING, WHICH IS THE ONLY DIFFICULT PART OF THIS GATE ────────────────────────────────────────────
// A naive "does every button own its centre" sweep is WORTHLESS and this build measured why before writing a
// line of it: run over all seven lesson states at six geometries on main, it returns 12 of 42 states red, and
// ELEVEN of the twelve reds are the lesson's own action-row buttons sitting BEHIND the intro card or behind the
// ... sheet. That is a modal working correctly, and it is #393's trap verbatim - "a naive hit test reports SIX
// SCREENS of false defects, because every button on every screen underneath fails it". #393 tried three
// versions and shipped none of them.
// SO THIS GATE ASSERTS THE PROPERTY ONLY OVER THE TOPMOST MODAL LAYER. The live layer is defined mechanically:
// the full-viewport fixed overlays on screen are collected, the one with the highest effective z-index is the
// live modal, and the assertion runs over ITS OWN DESCENDANTS and nothing else. Everything behind it is
// deliberately unreachable and is not asserted over. When no modal is up, the live layer is the document and
// the fixed bars are part of it, so the footer's own five buttons are in scope and own their centres - which is
// what gate 48 already covers and what this gate's E block re-checks from the other direction.
// AND THE EXCLUSION IS PINNED TO ITS MECHANISM, not to a count [#416's rule about #35's exclusion]: a button is
// skipped only when a STRICTLY HIGHER full-viewport fixed overlay exists that does not contain it. B2 asserts
// the denominator is non-empty in its own L.say, and B3 asserts the assertion is CAPABLE OF FAILING.
//
// ── CONTROL (every assertion below was run both ways) ─────────────────────────────────────────────────────
// CT_APP=<the #496 bundle, md5 01387f706cea>  ->  B1 RED. That is the ideal control for the HIT-TEST half: free,
// and the actual broken build. On it, A3 is red too (the mechanism), B3 stays GREEN (the cards still reach the bar,
// which is what makes B1 able to fail), and C1 is red on the lessons whose centre is lost.
// AND FOR THE OVERFLOW HALF [#498], THERE ARE TWO CONTROLS AND THE SECOND ONE IS THE ONE THAT MATTERS.
// The first is #497's own shipped bundle e60f12585339, free because it is the tree this build was cut from.
// THE SECOND WAS BUILT BY ANTAGONIST A AND IS WHY ITS VETO WAS UPHELD: take the SHIPPED bundle and delete only
// `overflowY:'auto'`, keeping `maxHeight:'100vh'`. That is a 20-character deletion which leaves the panel CAPPED
// but NOT SCROLLING, i.e. the defect intact, and it is the only control that separates the two halves of this
// build's own fix. ON THE FIRST VERSION OF THIS GATE IT SCORED 56 pass / 1 fail WITH B1b, B1d, B1bG, B5 AND
// B1bG2 ALL GREEN - every assertion this build added, and both its anti-vacuity guards, passing on a bundle
// built to fail them. CLAUDE.md: "Prove a gate against a deliberately broken build before trusting its green."
//     sed 's/position:"relative",maxHeight:"100vh",overflowY:"auto"/position:"relative",maxHeight:"100vh"/' \
//         app.js > gates/.probe/nocontrol.js        # md5 598cbe4857d6
//     CT_APP=gates/.probe/nocontrol.js CT_74_GEOS=se node gates/regress/74-lesson-card-hit-area.js
// ---- #505: THE CONTROL SET, AND THE WORD "SHIPPED" IS CORRECTED OFF TWO #498 BUNDLES [R18]. ----
// THE CONTRADICTION ANTAGONIST A FOUND, named here so it is not re-litigated: this block said
// "8f25da67c4e3  SHIPPED, all three geometries : 214 pass, 0 fail" while gates/gate-manifest.tsv's row for this
// same gate said "95ee23d86752 (SHIPPED) over all three geometries = 223 pass / 0 fail". Two md5s and two
// totals, nine assertions apart, both labelled "#498 shipped, all three geometries", in two committed files on
// one tree. AT MOST ONE COULD BE RIGHT AND IN FACT NEITHER WAS: #498 built three bundles (0cc8d3dc196f,
// 8f25da67c4e3, 95ee23d86752), its gate grew between them, and IT SHIPPED NONE OF THEM - it stood down on three
// upheld vetoes and 95ee23d86752 is on gates/held-trees.tsv as a tree that must not ship. So both figures are
// honest readings of different bundles at different gate versions, and both labels were wrong. This is #454's
// rule ("a number is ambiguous about as often as not - cite the md5") biting the md5 itself, because the md5 was
// right and the WORD beside it was not.
// #505's CONTROLS, which are the ones to use, each cut from the shipped bundle by one change and nothing else:
//     shipped         se,short375,kunal730 : 227 pass, 0 fail   (three runs, byte-identical verdicts [R36])
//     nc-nocapture    se                   :  84 pass, 1 FAIL   D2 only. onScrollCapture -> onScroll, 7 bytes.
//     nc-unguarded    se                   :  84 pass, 1 FAIL   F1 only. The panel-has-room guard removed.
//     nc-touchaction  se                   :  79 pass, 5 FAIL   B1b, B1bG, C0, D1b, D2. touch-action:'none' on
//                                                               the panel and both inner blocks.
// THE THREE RED SETS ARE DISJOINT WHERE THEY SHOULD BE, which is what says the assertions measure three things:
// D2 is the capture phase, F1 is the guard on it, and the reachability set is the touch-action filter. The md5s
// are in the run's build-numbers.tsv rows and in the commit message rather than here, because #505 rebuilt four
// times on upheld vetoes and any md5 pinned in this comment would have gone stale three times.
// AND THE TWO HISTORICAL #498 READINGS, kept because they are real and are the only record of those bundles:
//     8f25da67c4e3  #498, NOT shipped, three geos : 214 pass,  0 fail  (an earlier version of this gate)
//     95ee23d86752  #498, HELD, three geos        : 223 pass,  0 fail  (before D asserted the reader's gesture)
//     e60f12585339  #497's shipped bundle, se     :  70 pass,  5 FAIL  (B1b 2 unreachable, B1d, B1e2, B1bG, B1bG2)
//     598cbe4857d6  capped but not scrolling, se  :  70 pass,  4 FAIL  (B1b 1 unreachable, C0, B1bG, B1bG2)
// NOTE WHAT THE THIRD ROW PROVES THAT THE SECOND CANNOT: on 598cbe4857d6 **B1d PASSES** - the panel genuinely
// does fit the viewport - while B1b reddens. So B1b and B1d are not two names for one measurement: one is about
// the box and the other about whether a finger can reach what is inside it.
// and THE FOUR REDS ARE ALL IN THE OVERFLOW BLOCK: B1b (2 unreachable controls, both scrollers=0, both movedBy=0),
// B1d (panel -33.27..601.28 h634.55 in 568, fits false, maxHeight none, isUserScroller false), B1bG (2 over the
// run) and B1bG2 (no card at a cap, because on that bundle there is no cap - the anti-vacuity guard correctly
// says this bundle cannot exercise the cap). A3, B1, C0 and C1 stay GREEN on it, because #497 fixed the hit test
// and not the overflow. Two bundles, two halves, and each control reddens only its own half - which is what says
// the two assertions measure two different faults rather than one.
//   AND THAT SEPARATION COST ONE ITERATION, recorded because the first version did not have it: C0 as first
//   written required the CTA's FULL RECT on screen, which is red on main (bottom 584.28) even though its CENTRE
//   (562.28) is tappable - so the overflow control produced a red in the hit-test block AND skipped C1 on the one
//   bundle whose hit-test behaviour C1 exists to pin. C0 now tests the centre, which is also what US-R50's clause
//   actually says, and that restored C1 on main. Main's current reds are B1b, B1d, B1e2, B1bG and B1bG2 - all
//   five in the overflow block, with A3, B1, C0 and C1 green.
// Published with the commands, per #411:
//   git show <sha>:app.js > gates/.trial/mainbundle.js
//   CT_APP=gates/.trial/mainbundle.js CT_74_GEOS=se node gates/regress/74-lesson-card-hit-area.js
//
'use strict';
const L=require('../lib');
// ── TWO CARDS AT A TIME, A FINGER'S DRAG ALONE [batch 18 QA51, #557] ── this gate read 411 s when it last ran: some fifty-five browsers one after another, a good half of it the 4600 ms
// each card is left alone to show that it stays up. Every launch goes on gates/drive/stage.js now, two wide, in the order they always ran in, through the same steps and waits -
// except the two blocks that drag with a finger, paced in milliseconds (D and F2), which run one after another when the stage is empty (`alone`). The lines that read a size's
// cards together (B2 to B5) wait for all of that size's, and the ones that read the whole run (F1G, B1bG, B1bG2, D2G, B3G) are said at the end, their lists in the old order.
// No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one card at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});

// WHICH GEOMETRIES ASSERT THE HOLD AND WHICH ONLY REPORT IT [#545 item (92)]: block D ASSERTS at se and short375, where the
// card's panel reaches its height cap and a drag has somewhere to go. At kunal730 it REPORTS 'NOT EXERCISED HERE', and that
// is a correct report of an absent population, not a hole: measured at #545 on 049b41dfb6f1, the panel's scroll room there
// is 0. 375x679 ('kunal') was proposed by the job because #505's antagonist measured 5px of room there; RE-MEASURED at #545
// it is ALSO 0 (CT_74_GEOS=kunal: D not exercised, and the global anti-vacuity lines go red because nothing in that run
// binds), so it is NOT added - it would add a geometry to manufacture nothing.
// #548 item (69): ADDED ON THE ORCHESTRATOR'S RULING (decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-
// 2026-11-04: "Add 375x679 to gate 74's default GEOS, as whatWouldCloseIt requires"), over the #545 measurement above. Its block D
// reports NOT EXERCISED there while the panel's scroll room is 0, which is now asserted on every run rather than measured once:
// a future build that gives 375x679 scroll room is exercised here the day it happens.
// batch 18 LY3 (B4; jobs/formatting-audit-p2-p3-2026-11-12, FMT-A-04): w320h520 JOINS THE DEFAULT, because B3G's population left the four
// above. LY3 puts the intro card 12 from the screen edge (was 92% wide) with padding 14 (was 18), so its text wraps less and the card is
// shorter: on trial 1f2b394026aa the deepest CTA at 320x568 ends at 499.14 against the bar's 513, and no card at any of the four reaches the
// bar, so B3G went red (348/1) - correctly, as a vanished population. At 320x520 (bar at 465) Petroff's CTA ends at 477.78, so B1 and C1
// can fail again; CT_74_GEOS=w320h520 alone read 137/0 there. The z-index fix B1 guards is unchanged.
const GEOS=(process.env.CT_74_GEOS||'se,short375,kunal730,kunal,w320h520').split(',');
// geometries at which no measured card reached the fixed bar, so B1 could not have failed there
const VACUOUS=[];
// D2EXERCISED: every geometry whose reader-drag actually scrolled something inside the card, so block D's
// headline assertion was put to a real gesture there. D2G below turns it into a hard global guard, for the same
// reason B3G and B1bG2 are global: adding or reordering a geometry must never be able to disarm an assertion in
// silence. #505.
const D2EXERCISED=[];
// FPOP: every card/geometry in this run whose PANEL has no scroll room while a CHILD does - the population
// block F asserts over, and the one the first version of #505's fix regressed. Global for the same reason
// D2G, B3G and B1bG2 are: a geometry or lesson list that happens to miss the population must not let F1
// report green over nothing. #505.
const FPOP=[];
// #498 CHANGED WHAT THIS BLOCK ASSERTS, AND THE REASON IS THAT THE OLD TEST COULD NOT SEE ITS OWN FIX.
// #497 asserted `fullyOnScreen` with a per-card ceiling of 2, Petroff's CTA and close X being the two. MEASURED on
// the SHIPPED bundle 8f25da67c4e3: Petroff has ONE control not fully on screen at rest - the CTA at 573.55..617.55;
// the close X (10..40) and both Related chips are fully on screen. So the old assertion reads 2<=2 on main and
// 1<=2 here and is blind IN BOTH DIRECTIONS to the difference between ink drawn off the screen with nothing to
// scroll it and ink below the fold inside a scroller. That is CLAUDE.md's "below the fold is not unreachable"
// rule, and the ceiling was measuring the wrong one of the two.
// [AN EARLIER VERSION OF THIS PARAGRAPH PUT THE COUNT AT 2 AND NAMED 0cc8d3dc196f - A BUNDLE THIS BUILD BUILT AND
// THREW AWAY - AS "#498's bundle". Both are withdrawn [R18]. Antagonist A found it, and noted that this build's
// OWN sweep log already said 1 while four documents said 2.]
// SO THE HARD ASSERTION IS NOW REACHABILITY, which is what TC-R62's pass condition asks for: a control passes if
// its rect is fully inside the viewport, OR if scrolling a USER-scrollable ancestor brings it fully inside. The
// ceiling is therefore ZERO and it is a real assertion rather than an allowance.
const UNREACHABLE_CEILING_PER_CARD=0;
const unreachableSeen=[];
// cards whose panel is actually AT its cap and scrolling, i.e. where B1b and B1d are exercised at all
const capBoundGlobal=[];
// Kept as a DIAGNOSTIC and never as a pass/fail: below-the-fold-but-reachable is correct behaviour under US-R50
// ("a dialog whose content scrolls satisfies that by scrolling"), so a red here would be a red on a correct tree.
// It is printed every run so a change in the population is visible without being punished.
const belowFoldSeen=[];
// NAMED, not positional: an index is meaningless if a lesson is added, and asserting the name is how this gate
// says "the state I measured is the state I meant" [#385: assert S was actually reached].
const LESSONS=[
  {group:'Openings',row:0, name:/^Italian Game$/,       note:'the control case: this card is SHORT and owns its centre even on the broken bundle'},
  {group:'Openings',row:4, name:/^Four Knights Game$/,  note:'measured 487.89..531.89 at 320x568 on #496, centre on the footer bar'},
  {group:'Openings',row:19,name:/^Queen.s Gambit$/,     note:'measured 495.56..539.56 at 320x568 on #496, centre on "Forward a move". Row 20 until #550 a13 removed the duplicate "Sicilian: Closed" row above it (the B0b pin said so)'},
  {group:'Openings',row:43,name:/^Petroff \(Russian\) Defense$/,   // row 44 until #550 a13 (one row above it removed)

                            note:'THE WORST CARD ON THE RECORD and the one this build does NOT fully fix. Its panel is 634.55 tall in a 568 viewport (-33.27..601.28), so 16.28px of the CTA is below the screen and 6.73px of the close X is above it. Added because the first draft of this gate EXCLUDED it while the header claimed the set included the worst - both antagonists vetoed that independently.'},
  {group:'Gambits', row:0, name:/^King.s Gambit$/,      note:'measured 506.41..550.41 at 320x568 on #496, 25% already on "Forward a move"; and at 375x568 all three of its sample points hit the close X, so a tap there CLOSED the lesson'},
  {group:'Gambits', row:10,name:/^L.gal Trap$/,         note:'a second Gambits row, because 37 of 53 Gambits cards are affected and one row was not a sample of that'},
];

// ---- the live modal layer, and every interactive element inside it ----------------------------------------
const layer=(b)=>b.page.evaluate(()=>{
  const r2=n=>Math.round(n*100)/100;
  const nm=e=>e?((e.innerText||'').replace(/\s+/g,' ').trim()||e.getAttribute('aria-label')||e.tagName):'(null)';
  const zOf=e=>{const z=getComputedStyle(e).zIndex;const n=parseInt(z,10);return isNaN(n)?0:n;};
  // full-viewport fixed overlays: the modal candidates
  const overlays=[...document.querySelectorAll('div')].filter(d=>{
    const s=getComputedStyle(d);if(s.position!=='fixed')return false;
    // A pointerEvents:'none' overlay cannot take a tap, so it is NOT a modal layer however high its z-index.
    // Without this, chess.jsx's data-ct="layout-grid" (position:fixed inset:0 zIndex:9990 pointerEvents:'none')
    // would WIN the z-index pick below, contribute ZERO buttons, and B1 would then assert over an empty set and
    // pass loudest with nothing measured. Antagonist A found that route; it is live behind the Layout readout.
    if(s.pointerEvents==='none')return false;
    const r=d.getBoundingClientRect();
    return r.width>=innerWidth-1&&r.height>=innerHeight-1&&r.left<=1&&r.top<=1;});
  let top=null;for(const o of overlays){if(!top||zOf(o)>=zOf(top))top=o;}
  // the fixed bottom bars, for the diagnostics and for E
  const bars=[...document.querySelectorAll('div')].filter(d=>{const s=getComputedStyle(d);const r=d.getBoundingClientRect();
      return s.position==='fixed'&&r.width>=innerWidth-1&&r.bottom>=innerHeight-1&&r.height>1&&r.height<innerHeight*0.4;})
    .map(d=>({z:zOf(d),top:r2(d.getBoundingClientRect().top),h:r2(d.getBoundingClientRect().height),txt:nm(d).slice(0,34)}));
  const scope=top||document.body;
  const els=[...scope.querySelectorAll('button,[role=button],a')].filter(x=>{
    const r=x.getBoundingClientRect();return r.width>=2&&r.height>=2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;});
  // TWO DIFFERENT FAULTS, REPORTED SEPARATELY, because conflating them is what let this gate's first draft
  // exclude the worst card instead of asserting over it. `onScreen` says whether the sample point is inside the
  // viewport at all; `own` says whether a tap there reaches the control. A point off the screen is an OVERFLOW
  // fault and z-index cannot fix it; a point on the screen that hits something else is the HIT-TEST fault this
  // build fixes. B1 asserts over the on-screen points; B1b asserts over the overflow.
  const sample=(x)=>{
    const r=x.getBoundingClientRect();const cx=r.left+r.width/2;
    /* #547: "ON THE SCREEN" IS THE VIEWPORT INTERSECTED WITH EVERY ANCESTOR THAT CLIPS. Item (98) capped the intro panel at the
       viewport less its insets, so at 320x568 the panel FITS and SCROLLS where it used to run -33..600 off both edges; the lower band of
       a control near its bottom is then cut by the panel's OWN scroll box, and a sample there lands on the backdrop. That band is not
       painted, it is reachable by scrolling (this same gate's reachability pass reads reachable:true, byScrolling:true for exactly those
       controls), so it is the OVERFLOW question B1b and the reachability walk own, not the hit-test fault B1 exists for. The defect B1
       was written against - the fixed footer at z 471 painting OVER the card - is a SIBLING layer, never a clipping ANCESTOR of the
       control, so this cannot excuse it: the #496 control still reds B1 on points inside the panel's clip. Bisected to 476e9d7 (98)
       over 58 commits with this gate cut to Petroff and King's Gambit at se: 29b60c2 PASS, 476e9d7 FAIL. */
    let clip={l:0,t:0,r:innerWidth,b:innerHeight};
    for(let a=x.parentElement;a&&a!==document.body;a=a.parentElement){const cs=getComputedStyle(a);
      /* #547, ANTAGONIST A's VETO (A1), UPHELD: the first version excused ANY ancestor whose overflow was not visible, so an
         overflow:hidden box nobody can scroll cut the CTA and the whole gate went 230 PASS / 0 FAIL (A's ctl-wrap.js, md5
         2ccba37a424b; the pre-repair gate read 21 FAIL on it). A clip excuses a point ONLY when a FINGER can bring it back: the
         ancestor is user-scrollable by the same test as userScrollables below - overflow-y auto|scroll, real room, and no
         touch-action that forbids a vertical pan. fingerCanPanY is defined before sample() is first called. */
      if(/auto|scroll/.test(cs.overflowY)&&a.scrollHeight>a.clientHeight+1&&fingerCanPanY(a)){const q=a.getBoundingClientRect();
        clip={l:Math.max(clip.l,q.left+a.clientLeft),t:Math.max(clip.t,q.top+a.clientTop),r:Math.min(clip.r,q.left+a.clientLeft+a.clientWidth),b:Math.min(clip.b,q.top+a.clientTop+a.clientHeight)};}}
    const pt=(fy)=>{const cy=r.top+r.height*fy;
      const on=!(cx<0||cx>=innerWidth||cy<0||cy>=innerHeight);
      if(!on)return {onScreen:false,own:false,what:'(OUTSIDE THE VIEWPORT)'};
      if(cx<clip.l||cx>=clip.r||cy<clip.t||cy>=clip.b)return {onScreen:false,own:false,clipped:true,what:'(CLIPPED BY A USER-SCROLLABLE ANCESTOR)'};
      const e=document.elementFromPoint(cx,cy);
      return {onScreen:true,y:r2(cy),own:!!(e&&(e===x||x.contains(e))),what:nm(e).slice(0,34)};};
    const fully=r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth;
    return {t:nm(x).slice(0,30),rect:[r2(r.left),r2(r.top),r2(r.width),r2(r.height)],bottom:r2(r.bottom),
            fullyOnScreen:fully,p25:pt(.25),p50:pt(.5),p75:pt(.75)};};
  const cta=[...document.querySelectorAll('button')].find(z=>/^Watch the moves/.test((z.innerText||'').trim()));
  // THE PANEL, which is the element this build's fix is ON, found BEFORE the reachability pass because that pass
  // now needs it to build its own denominator. Asserted directly rather than only through its children: the
  // mechanism is a height cap, so the thing to measure is whether the panel fits [#377].
  let panelEl=null;if(cta){panelEl=cta;while(panelEl&&panelEl.parentElement&&getComputedStyle(panelEl.parentElement).position!=='fixed')panelEl=panelEl.parentElement;}
  // ---- REACHABILITY [#498]. gate 40 is the reference implementation and its two traps are both live here ----
  // (a) a USER can only scroll a box whose COMPUTED overflow-y is auto|scroll AND which has room; script is not so
  //     limited, and scrollIntoView() happily scrolls an overflow:hidden box, which is how gate 40's first version
  //     reported "reachable" against a build with the scroller removed. So the scrollers are filtered, never asked.
  // (b) finding SOME scrollable ancestor proves nothing: it must be one that, when scrolled, actually moves THIS
  //     element on screen. So they are scrolled for real and the rect is RE-READ, then every scrollTop is restored.
  // Measured at rest FIRST and reachability SECOND, in two passes, so one element's scroll test cannot contaminate
  // another's resting rect.
  // (c) ADDED AT #505 ON AN UPHELD ANTAGONIST VETO, AND IT IS TRAP (a) WEARING A THIRD COSTUME.
  //     The filter above tested overflow-y and room and NOTHING ELSE, so it answered a question about what
  //     SCRIPT can scroll while every message built on it said "what a FINGER can scroll". `touch-action`
  //     is the property that separates the two and it was not read. REPRODUCED on a control bundle - the
  //     shipped bundle with touchAction:'none' added to the panel and to both inner blocks, 60-odd characters
  //     and nothing else - where SIX real CDP finger drags leave every scrollTop at 0 and Petroff's CTA centre
  //     never moves from 595.55 in a 568 viewport, so a player can NEVER reach that card's own primary button.
  //     Gate 74 scored 78 pass / 2 FAIL on it with B1b, B1d, B1bG, B1bG2, C0 and C1 ALL GREEN, and C1 printed
  //     "the card was scrolled first, as a finger would have to: 1 finger-scrollable ancestor" about a finger
  //     that scrolls nothing. The two reds were D1b and D2, which catch it for an ADJACENT reason (a finger
  //     that scrolls nothing fires no scroll event either, so the hold fails) and not for the stated one.
  //     THIS IS THIS BLOCK'S OWN RULE (a) EXACTLY: "script is not so limited, and scrollIntoView() happily
  //     scrolls an overflow:hidden box". overflow:hidden was the property it was written about; touch-action is
  //     a second property with the same shape, and the filter has to read both or the word "finger" is a claim
  //     the instrument does not support.
  //     THE EFFECTIVE touch-action IS THE INTERSECTION DOWN THE ANCESTOR CHAIN, not a property of one element,
  //     so an ancestor carrying `none` disables panning on a scroller that permits it. The chain is therefore
  //     walked to documentElement. Vertical panning survives `auto`, `manipulation`, `pan-y` and the pan-up /
  //     pan-down keywords; it does NOT survive `none`, `pan-x`, `pan-left` or `pan-right`.
  //     ON THE SHIPPED BUNDLE THIS CHANGES NOTHING - computed touch-action is `auto` on the panel, both inner
  //     blocks and every ancestor - which is the point: it is a guard against a future tree, proved able to
  //     fire by the control above rather than asserted to be sound.
  const fingerCanPanY=(el)=>{let p=el;
    while(p&&p!==document.documentElement){const ta=(getComputedStyle(p).touchAction||'auto').trim();
      if(/\bnone\b/.test(ta))return false;
      if(/\bpan-(x|left|right)\b/.test(ta)&&!/\bpan-(y|up|down)\b/.test(ta))return false;
      p=p.parentElement;}
    return true;};
  const userScrollables=(el)=>{const out=[];let p=el.parentElement;
    while(p&&p!==document.documentElement){const s=getComputedStyle(p);
      if(/auto|scroll/.test(s.overflowY)&&p.scrollHeight>p.clientHeight+1&&fingerCanPanY(p))out.push(p);
      p=p.parentElement;}
    return out;};
  const reach=(el,rest)=>{
    if(rest.fullyOnScreen)return {reachable:true,byScrolling:false,scrollers:userScrollables(el).length,movedBy:0};
    const r0=el.getBoundingClientRect();
    // A control TALLER than the viewport can never be fully inside it; that is a different fault and is reported
    // rather than counted as unreachable, so an accessibility font size cannot manufacture a false red here.
    if(r0.height>innerHeight||r0.width>innerWidth)return {reachable:true,tallerThanScreen:true,scrollers:userScrollables(el).length,movedBy:0};
    const scs=userScrollables(el);const saved=scs.map(q=>q.scrollTop);
    for(let i=scs.length-1;i>=0;i--){const q=scs[i];
      const qr=q.getBoundingClientRect(),er=el.getBoundingClientRect();
      const d=(er.bottom>qr.bottom)?((er.bottom-qr.bottom)+8):((er.top<qr.top)?((er.top-qr.top)-8):0);
      q.scrollTop=Math.max(0,Math.min(q.scrollHeight-q.clientHeight,q.scrollTop+d));}
    const r1=el.getBoundingClientRect();
    const ok=r1.top>=0&&r1.bottom<=innerHeight&&r1.left>=0&&r1.right<=innerWidth;
    scs.forEach((q,i)=>{q.scrollTop=saved[i];});
    return {reachable:ok,byScrolling:ok,scrollers:scs.length,movedBy:r2(r1.top-r0.top),
            afterTop:r2(r1.top),afterBottom:r2(r1.bottom)};
  };
  const rested=els.map(sample);
  els.forEach((el,i)=>{Object.assign(rested[i],reach(el,rested[i]));});
  // ---- THE REACHABILITY DENOMINATOR, AND IT IS A SEPARATE SET ON PURPOSE [#498, antagonist A's veto] ----
  // `els` above is filtered to controls that INTERSECT the viewport (r.bottom>0 && r.top<innerHeight), which is
  // right for the hit test - a sample point off the screen is not a hit-test failure - and CATASTROPHIC for the
  // reachability test, because the whole point of the overflow defect is a control that has left the viewport.
  // MEASURED: #498's own fix moves Petroff's CTA from 540.28 (intersecting, counted) to 573.55 (entirely below,
  // DROPPED), so B1b read "2 -> 0" partly because the element under test left its own input set. Proved on a
  // bundle built to fail it - the shipped bundle with `overflowY:'auto'` deleted and the cap kept, md5
  // 598cbe4857d6 - where the defect is intact (CTA 573.55, zero user-scrollable ancestors) and B1b, B1d, B1bG,
  // B5 and B1bG2 ALL PASSED. That is the trap this file already records in another costume: the check and the
  // thing being checked moved together. So the reachability set is every interactive descendant of the card
  // PANEL, size-filtered only, never viewport-filtered.
  const pcAll=panelEl?[...panelEl.querySelectorAll('button,[role=button],a')].filter(x=>{
    const r=x.getBoundingClientRect();return r.width>=2&&r.height>=2;}):[];
  const panelRested=pcAll.map(sample);
  pcAll.forEach((el,i)=>{Object.assign(panelRested[i],reach(el,panelRested[i]));});
  const ctaInSet=!!(cta&&pcAll.indexOf(cta)>=0);
  // THE PANEL, which is the element this build's fix is ON. Asserted directly rather than only through its
  // children: the mechanism is a height cap, so the thing to measure is whether the panel fits [#377].
  const pr=panelEl?panelEl.getBoundingClientRect():null;
  const ps=panelEl?getComputedStyle(panelEl):null;
  return {modalZ:top?zOf(top):null,hasModal:!!top,overlayCount:overlays.length,bars,flowFoot:!!document.querySelector('[data-ct="lesson-footer"][data-flow="1"]'),
          modalHoldsTheCTA:!!(top&&cta&&top.contains(cta)),
          panelEls:panelRested,ctaInSet,
          panel:panelEl?{top:r2(pr.top),bottom:r2(pr.bottom),h:r2(pr.height),
                       fits:pr.top>=-0.5&&pr.bottom<=innerHeight+0.5,
                       maxHeight:ps.maxHeight,overflowY:ps.overflowY,
                       scrollRoom:panelEl.scrollHeight-panelEl.clientHeight,
                       isUserScroller:/auto|scroll/.test(ps.overflowY)&&(panelEl.scrollHeight>panelEl.clientHeight+1)}:null,
          els:rested,vw:innerWidth,vh:innerHeight};
});
const cta=(b)=>b.page.evaluate(()=>{const c=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));
  if(!c)return null;const r=c.getBoundingClientRect();
  return {x:r.left+r.width/2,y:r.top+r.height/2,top:Math.round(r.top*100)/100,bottom:Math.round(r.bottom*100)/100};});
const cardUp=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')].some(x=>/^Watch the moves/.test((x.innerText||'').trim())));
const inLesson=(b)=>b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-note"]'));
const rowName=(b,i)=>b.page.evaluate((i)=>{const bs=[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200);
  const el=bs[i];if(!el)return null;const n=el.querySelector('span[style*="block"]');return ((n||el).innerText||'').split('\n')[0].trim();},i);

/* RE-KEYED batch 18 (LS16, LS23: the sections of the library and their order): a lesson is found by its name in the open list, not by the number of its row; the number moved with every change of the list */
const rowAt=async(b,re)=>{for(let i=0;i<160;i++){const n=await rowName(b,i);if(n===null)return -1;if(re.test(n))return i;}return -1;};
// open a lesson row and HOLD the intro card by clicking its PANEL - not the overlay, whose onClick dismisses it
async function openHeld(b,group,i){
  await b.home();await b.tile('Discover');await b.settle(400);
  await b.tapText(new RegExp('^'+group+'( & Traps)?$'),{wait:500});
  await require('../drive/lesson').openSections(b);   /* #555 AUD-L08: the list's sections start closed; open them all, so row i is the row it was */
  await b.page.evaluate(()=>window.scrollTo(0,0));await b.settle(150);
  if(i instanceof RegExp){const at=await rowAt(b,i);if(at<0)return {name:null,ok:false,why:'no lesson '+i};i=at;}
  const nm=await rowName(b,i);
  const h=await b.page.evaluateHandle((i)=>{const bs=[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200);
    const el=bs[i];if(el)el.scrollIntoView({block:'center'});return el||null;},i);
  const el=h.asElement();if(!el)return {name:nm,ok:false,why:'no row '+i};
  const box=await el.boundingBox();if(!box)return {name:nm,ok:false,why:'row '+i+' has no box'};
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(360);
  // THE HOLD-TAP IS CLAMPED INTO THE VIEWPORT, which is not fussiness: Petroff's panel top is -33.27 at 320x568,
  // so an unclamped click at panelTop+10 lands OFF the screen, the hold never registers, the 4000ms auto-dismiss
  // fires and the card is gone before it can be measured. Measured: with the unclamped click, Petroff reports
  // "CARD GONE - hold failed" on BOTH bundles. The clamp keeps the click on the panel at every geometry.
  const panel=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!g)return null;
    let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
    const r=q.getBoundingClientRect();
    const y=Math.min(Math.max(r.top+10,6),innerHeight-6);
    return {x:r.left+r.width/2,y,panelTop:Math.round(r.top*100)/100,clamped:(r.top+10)!==y};});
  if(!panel)return {name:nm,ok:false,why:'no intro card'};
  await b.page.mouse.click(panel.x,panel.y);await b.page.waitForTimeout(140);
  return {name:nm,ok:true,panelTop:panel.panelTop,holdClamped:panel.clamped};
}

// OPEN THE CARD WITHOUT HOLDING IT. D CANNOT USE openHeld AND THE FIRST VERSION OF D DID, WHICH MADE D2 VACUOUS.
// openHeld CLICKS THE PANEL, and the panel's onClick is one of the two things that sets introHoldRef - so the card
// was already held before the drag and D2 passed on a control bundle with the onScroll hook DELETED (79 pass /
// 0 fail, measured). THE GATE'S OWN SETUP WAS SATISFYING THE PROPERTY UNDER TEST. That is the third instance in
// this one build of the trap CLAUDE.md records a dozen times, and the second in this gate: #385's rule is the
// remedy - when an assertion says "X survives in state S", reach S by the route the PLAYER takes, not the route
// the harness finds shortest.
async function openPlain(b,group,i){
  await b.home();await b.tile('Discover');await b.settle(350);
  await b.tapText(new RegExp('^'+group+'( & Traps)?$'),{wait:450});
  await require('../drive/lesson').openSections(b);   /* #555 AUD-L08: the list's sections start closed; open them all, so row i is the row it was */
  await b.page.evaluate(()=>window.scrollTo(0,0));await b.settle(120);
  if(i instanceof RegExp){const at=await rowAt(b,i);if(at<0)return {name:null,ok:false,why:'no lesson '+i};i=at;}
  const nm=await rowName(b,i);
  const h=await b.page.evaluateHandle((i)=>{const bs=[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200);
    const el=bs[i];if(el)el.scrollIntoView({block:'center'});return el||null;},i);
  const el=h.asElement();if(!el)return {name:nm,ok:false,why:'no row '+i};
  const box=await el.boundingBox();if(!box)return {name:nm,ok:false,why:'row '+i+' has no box'};
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(400);
  return {name:nm,ok:true};
}

// A REAL FINGER DRAG, via CDP touch events. NOT Input.synthesizeScrollGesture, which antagonist B established is
// INERT in this container - it produced 0px on the Openings list against 6124px of available root scroll, three
// times at three geometries - and NOT scrollIntoView or an assignment to scrollTop, because the whole question
// block D asks is what a TOUCH does, and a touch that scrolls fires no click.
async function fingerDrag(b,x,y0,y1){
  const cdp=await b.page.context().newCDPSession(b.page);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y:y0}]});
  for(let i=1;i<=12;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y0+(y1-y0)*(i/12)}]});await b.page.waitForTimeout(16);}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  await cdp.detach();
}

(async()=>{
await L.serve();const alone=[],together=[];   // two first launches at once would each start the bundle's server; `alone`: the finger's drags, driven after the others; together: the lines that read several cards
for(const geo of GEOS){
  // ── A: INSTRUMENT VALIDATION. Assert the state was reached and the mechanism is as claimed, BEFORE B. ───
  ST.play('A '+geo,async()=>
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'74A-'+geo});await b.open();
    L.note(geo+': bundle stamp in the page = '+(await b.stamp()));
    const o=await openHeld(b,'Openings',/^Four Knights Game$/);
    L.say(o.ok,'74 A1a ['+geo+'] the intro card opens on a named lesson row ('+o.name+')',o);
    // A1 IS THE PERMANENT CONTROL ON THE DRIVER REPAIR: the auto-dismiss is 4000ms, so a card still up at
    // 4600ms proves the hold-tap landed on the PANEL. Before this build it landed on the overlay and dismissed.
    await b.page.waitForTimeout(4600);
    const up=await cardUp(b);
    L.say(up,'74 A1 ['+geo+'] the card is STILL UP 4600ms after the hold-tap, so the hold landed on the PANEL and not on the backdrop (the 4000ms auto-dismiss did not fire). This is why this gate does not use D.states[\'intro\'], whose hold-tap lands on the overlay and dismisses the card it means to hold - measured absent at all five geometries',{cardUp:up});
    const ly=await layer(b);
    // A2/A2b ARE DIAGNOSTICS, NOT THE NON-VACUITY GUARD, and an earlier version of this gate described them as
    // the latter. Antagonist A measured why that was wrong: chess.jsx defines `lessonFocus` as exactly the intro
    // card's own first two conjuncts (mode==='learn' && openIdx!==null), and the footer renders on `lessonFocus`,
    // so the footer is present WHENEVER the card is, by construction. These two therefore cannot fail while A1a
    // passes. What actually makes this gate non-vacuous is B3/B3G - whether a card reaches the bar's band at all.
    /* batch 18 LS14 RE-KEY (jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20, his
       C2): at 700 tall and up the lesson footer is IN THE COLUMN under the board (data-flow 1), not a bar fixed at the foot, so there is no fixed
       bar to cover the card there and A2/A2b say so; A3 then reads the footer's z as 0 (no stacking layer) and still asks for the card at 472. */
    const foot=ly.flowFoot?{z:0,flow:true}:(ly.bars.filter(x=>x.z===471)[0]||null);
    L.say(ly.flowFoot?ly.bars.filter(x=>x.z===471).length===0:ly.bars.length>=1,'74 A2 ['+geo+'] DIAGNOSTIC: '+(ly.flowFoot?'the lesson footer is in the column under the board and no fixed bar at zIndex 471 is on screen (LS14)':'a fixed bottom bar is on screen, so there is something that could cover the card'),ly.bars);
    L.say(!!foot,'74 A2b ['+geo+'] DIAGNOSTIC: '+(ly.flowFoot?'the lesson footer is found in the column (data-flow 1)':'one of them is the lesson footer at zIndex 471'),ly.bars);
    // A3 ASSERTS THE MECHANISM IN THE BUNDLE UNDER TEST, not only the symptom [#377: assert the thing itself].
    // AND IT IS PINNED TO THE CARD, NOT TO WHATEVER WON THE Z-INDEX PICK. Antagonist A's finding: `modalZ > foot.z`
    // says nothing about the intro card if some other full-viewport overlay is the top layer, so the day one joins
    // this screen A3 would pass on ITS z-index. A3b carries the identifying half separately, so a failure says
    // which half went. AND THE LABEL STATES THE MEASUREMENT, NOT THE DESIRED STATE: an earlier version read
    // '(120) is ABOVE the footer's (471)' on a FAIL, so every red printed the opposite of its own reading and a
    // reader skimming the control log met the defect backwards. Antagonist B found that one.
    const zOK=!!(ly.hasModal&&ly.modalZ!==null&&foot&&ly.modalZ>foot.z);
    L.say(ly.modalHoldsTheCTA,'74 A3b ['+geo+'] the overlay this gate measures is the INTRO CARD\'s - it contains the "Watch the moves" CTA. Without this, A3 could be satisfied by any unrelated full-viewport overlay that happened to win the z-index pick',{modalHoldsTheCTA:ly.modalHoldsTheCTA,modalZ:ly.modalZ});
    L.say(zOK&&ly.modalZ===472,
      '74 A3 ['+geo+'] THE MECHANISM, the one integer the defect was: the intro card\'s overlay z-index reads '+ly.modalZ+' and the lesson footer\'s reads '+(foot&&foot.z)+', so the card is '+(zOK?'ABOVE':'BELOW')+' the footer. It must be ABOVE, and it must be exactly 472 - above the footer\'s 471 and below rev-summary\'s 500. On #496 it read 120 against 471',{modalZ:ly.modalZ,footZ:foot&&foot.z,cardIsAbove:zOK,isExactly472:ly.modalZ===472});
    await b.shot('74-'+geo+'-intro-card');
    await b.close();
  }
  );
  // ── B and C: the headline over a RANGE of lessons, and the consequence by a real tap ────────────────────
  let measured=0,lost=0,reachingTheBar=0,capBound=0;const lostDetail=[];const mine=[];
  for(const card of LESSONS)mine.push(ST.play('B '+geo+' '+card.group+' '+card.row,async()=>{for(const ls of [card]){   // one round: the lines below are as they were, `continue` and all
    const b=await L.launch({geo:L.geoKey(geo),name:'74B-'+geo+'-'+ls.group+ls.row});await b.open();
    const o=await openHeld(b,ls.group,ls.name);
    if(!o.ok){L.say(false,'74 B0 ['+geo+'] could not reach '+ls.group+' row '+ls.row+' - a state this gate asserts over must be reachable, so this is a RED and not a skip',o);await b.close();continue;}
    L.say(ls.name.test(o.name||''),'74 B0b ['+geo+'] '+ls.group+' row '+ls.row+' is still '+ls.name+' ('+o.name+') - if the lesson list is reordered this gate must say so rather than silently measure another card',{got:o.name});
    await b.page.waitForTimeout(4600);
    if(!(await cardUp(b))){L.say(false,'74 B0c ['+geo+'] the card did not survive to be measured on '+o.name,{});await b.close();continue;}
    const ly=await layer(b);
    const c=await cta(b);
    const foot=ly.bars.filter(x=>x.z===471)[0]||null;
    measured++;
    /* batch 18 (LS39, over #548 item 163), 25 Dec 2026: until then this counted the button, `c.bottom>foot.top`. The button stands over the codes line and the related lessons now, and the two texts over it
       have a cap each, so no card of the library brings it down to the bar (deepest 491.47 at 320x568 against 513, O'Kelly's and Légal's alike). What stands in the bar's band is the card's codes line,
       and B1 reads its points like every control's: one of them behind the bar is what a lost z-index would redden. So a card counts when a measured point of ANY of its controls lies in the band. */
    if(foot&&ly.els.some(x=>[x.p25,x.p50,x.p75].some(pt=>pt.onScreen&&pt.y>=foot.top)))reachingTheBar++;
    // B1a THE DENOMINATOR, IN ITS OWN L.say AND NOT INSIDE B1's MESSAGE STRING. Antagonist A's hardest finding:
    // B1 is `bad.length===0` over ly.els, and an EMPTY ly.els makes that its loudest PASS over nothing. The gate's
    // own header used to claim B2 covered this - B2 counts CARDS, a different denominator entirely. The E block had
    // it right and the B block did not.
    L.say(ly.els.length>0,'74 B1a ['+geo+'] '+o.name+': THE DENOMINATOR - the live modal layer offers controls to measure ('+ly.els.length+'), so B1 below is asserting over something',{controls:ly.els.length,modalZ:ly.modalZ});
    // B1 THE HIT TEST, over the sample points that are ON THE SCREEN. A point off the screen is not a hit-test
    // failure, it is an overflow failure, and B1b is where that is asserted.
    const bad=ly.els.filter(x=>[x.p25,x.p50,x.p75].some(pt=>pt.onScreen&&!pt.own));
    if(bad.length){lost+=bad.length;lostDetail.push(geo+'/'+o.name+': '+bad.map(x=>x.t+'@'+JSON.stringify(x.rect)+'->'+x.p50.what).join(' ; '));}
    L.say(bad.length===0,
      '74 B1 ['+geo+'] '+o.name+': every control in the LIVE MODAL LAYER owns every sample point of its own that is ON THE SCREEN ('+ly.els.length+' controls in the layer, modal z '+ly.modalZ+')',
      bad.length?bad:{controls:ly.els.length,ctaBottom:c&&c.bottom,footTop:foot&&foot.top});
    // B1b THE OVERFLOW FAULT, WHICH #498 FIXES. The question is REACHABILITY, not whether a rect is fully inside
    // the viewport: a control below the fold inside a scroller is correct under US-R50, a control that no
    // user-scrollable ancestor can bring on screen is the defect. Ceiling ZERO, a real assertion.
    // B1a2 IS THE ASSERTION THAT WOULD HAVE CAUGHT ANTAGONIST A's VETO, and non-emptiness would not have.
    // B1a asserts the hit-test set is non-empty. That is not enough when the FILTER PRODUCING THE SET IS
    // CORRELATED WITH THE DEFECT: the overflow fault moves a control out of the viewport, and a viewport filter
    // then removes exactly the control under test while the set stays comfortably non-empty. So the subject is
    // asserted BY NAME to be inside the set the verdict is computed over.
    L.say(ly.ctaInSet&&ly.panelEls.length>0,
      '74 B1a2 ['+geo+'] '+o.name+': THE REACHABILITY DENOMINATOR CONTAINS ITS OWN SUBJECT - the "Watch the moves" CTA is one of the '+ly.panelEls.length+' panel controls this verdict is computed over. Without this, a control that leaves the viewport leaves the denominator and B1b reports ZERO UNREACHABLE because the thing it measures is gone',
      {ctaInSet:ly.ctaInSet,panelControls:ly.panelEls.length,hitTestControls:ly.els.length});
    const unreach=ly.panelEls.filter(x=>!x.reachable);
    const below=ly.panelEls.filter(x=>!x.fullyOnScreen&&x.reachable);
    unreachableSeen.push(...unreach.map(x=>geo+'/'+o.name+'/'+x.t+' rect '+JSON.stringify(x.rect)+' scrollers='+x.scrollers));
    belowFoldSeen.push(...below.map(x=>geo+'/'+o.name+'/'+x.t+' rect '+JSON.stringify(x.rect)+' movedBy='+x.movedBy));
    L.say(unreach.length<=UNREACHABLE_CEILING_PER_CARD,
      '74 B1b ['+geo+'] '+o.name+': ZERO controls of this card are UNREACHABLE ('+unreach.length+') over '+ly.panelEls.length+' panel controls - every one is either fully inside the viewport or is brought fully inside by scrolling a USER-scrollable ancestor, measured by actually scrolling it and re-reading the rect, never by scrollIntoView. On main\'s bundle Petroff at 320x568 had TWO unreachable with scrollers=0 that moved 0.00px (CTA 540.28..584.28 and close X -23.27..6.73); on a bundle capped but NOT scrolling (598cbe4857d6) it has ONE, the CTA at 573.55..617.55',
      unreach.length?unreach.map(x=>x.t+'@'+JSON.stringify(x.rect)+' scrollers='+x.scrollers+' movedBy='+x.movedBy):'all '+ly.panelEls.length+' panel controls reachable');
    // B1c IS A NOTE AND NEVER A PASS OR A FAIL. Below-the-fold-but-reachable is the sanctioned outcome of this
    // build's own fix, so asserting a count here would red a correct tree the first time a lesson gains a line.
    if(below.length)L.note('74 B1c ['+geo+'] '+o.name+': DIAGNOSTIC, not a verdict - '+below.length+' control(s) sit below the fold and are reached by scrolling the card: '+below.map(x=>x.t+' rest '+JSON.stringify(x.rect)+' -> moved '+x.movedBy).join(' ; '));
    // B1d THE MECHANISM ITSELF, in the bundle under test [#377: assert the thing, not only its symptom]. #498's fix
    // is a height cap on the panel, so the measurement is whether the panel fits the viewport at BOTH ends. On
    // main Petroff read -33.27..601.28 (h 634.55) in a 568 viewport - off both ends, because the overlay is
    // alignItems:'center'. A1/B0c already prove the card is up, so ly.panel cannot be null here.
    L.say(!!(ly.panel&&ly.panel.fits),
      '74 B1d ['+geo+'] '+o.name+': the card PANEL is entirely inside the viewport ('+(ly.panel?ly.panel.top+'..'+ly.panel.bottom+' h'+ly.panel.h+' in '+ly.vh:'NO PANEL')+'). This is the overflow mechanism: on main the panel carried maxHeight none and overflowed symmetrically off both ends',ly.panel||{panel:null});
    // AND THE ANTI-VACUITY COUNTER REQUIRES THE PANEL TO ACTUALLY SCROLL, NOT MERELY TO OVERFLOW [#498,
    // antagonist A's veto, cause 2]. The first version counted `scrollRoom>0` alone - scrollHeight>clientHeight -
    // which is TRUE of a capped panel whose overflow-y is `visible` and which therefore scrolls nowhere. Measured
    // on 598cbe4857d6: B5 and B1bG2 both PASSED reporting "at the cap and scrolling" about a panel with
    // overflow-y:visible and zero user-scrollable ancestors beneath it. isUserScroller now means auto|scroll AND
    // room, so the guard asserts the property its own sentence claims.
    if(ly.panel&&ly.panel.isUserScroller&&ly.panel.scrollRoom>0){capBound++;capBoundGlobal.push(geo+'/'+o.name+' scrollRoom '+ly.panel.scrollRoom+' maxHeight '+ly.panel.maxHeight+' ovf '+ly.panel.overflowY);}
    // B1e THE COST ANTAGONIST A FOUND, ASSERTED SO IT CANNOT CHANGE IN SILENCE. The close X is
    // position:absolute inside the panel that this build made the scroller, so it SCROLLS WITH THE CONTENT.
    // MEASURED on 8f25da67c4e3 at 320x568 on Petroff: at rest the X is 10..40, fully on screen; scrolled to the
    // end (67 of 67) it is -57..-27, 0.00px on screen and elementFromPoint at its centre returns nothing. There
    // is NO single scroll position showing both the X and the CTA: the X needs scrollTop <= 39 and the CTA needs
    // >= 49.55. THAT IS A COST AND NOT A DEFECT, and the distinction is US-R50's own: the clause requires each
    // control to BE REACHABLE, and the X is reachable by scrolling back up, which reach() verifies. What is
    // asserted here is the reachability of BOTH, independently - not that one position serves both, which the
    // clause does not ask for. Carried as a named cost on
    // jobs/the-intro-cards-close-x-scrolls-out-of-the-card-it-closes-2026-10-08.
    {
      const x=ly.panelEls.filter(e=>/^(✕|Close)/.test(e.t)||e.t==='Close');
      L.say(x.length>=1,'74 B1e ['+geo+'] '+o.name+': THE DENOMINATOR for the close-X claim - the panel offers a close control to measure ('+x.length+')',{found:x.map(e=>e.t)});
      L.say(x.every(e=>e.reachable),'74 B1e2 ['+geo+'] '+o.name+': the close X is REACHABLE ('+x.map(e=>e.t+' rest '+JSON.stringify(e.rect)+' fullyAtRest='+e.fullyOnScreen+' reachable='+e.reachable).join(' ; ')+'). On main at 320x568 it read -23.27..6.73 with zero user-scrollable ancestors, so 6.73px of a 30px button showed and nothing could bring the rest on',x.map(e=>({t:e.t,rect:e.rect,fullyOnScreen:e.fullyOnScreen,reachable:e.reachable,scrollers:e.scrollers})));
    }
    // C: THE CONSEQUENCE, BY A REAL TAP. On the broken bundle the tap went to the footer and the card STAYED UP.
    // #498: THE TAP NOW SCROLLS FIRST WHERE A FINGER WOULD HAVE TO, AND THAT IS A STRENGTHENING RATHER THAN A
    // WEAKENING. Why it had to change: #498 caps the panel at 100vh, so on Petroff at 320x568 the CTA sits at
    // 573.55..617.55 - below the fold, inside the card's own scroller - and its centre y is 595.55, OUTSIDE a 568
    // viewport. The old C1 clicked that coordinate unconditionally, so it tapped nothing and reported
    // cardUpAfter:true: A RED ON A CORRECT TREE, measured here before the push (141 pass / 1 fail). The defect it
    // was written for is "the tap reaches the wrong control"; it must not also fire on "the control is one scroll
    // away", which US-R50 permits in terms. So the finger does what a finger does - scroll the card, then tap -
    // and the assertion is unchanged: a real tap at the CTA's OWN CENTRE must dismiss the card.
    // IT IS STILL A REAL ASSERTION ON BOTH BUNDLES, which is the thing to check before changing a control:
    // on main there is NO user-scrollable ancestor, so scrollNeeded comes back false, the scroll is a no-op, the
    // centre is at 562.28 (inside 568) and the tap lands exactly as it did before. Nothing about the old
    // behaviour is excused - C1 went green on #497's bundle for Petroff and still does.
    if(c){
      const wasIn=await inLesson(b);
      // bring the CTA fully on screen by scrolling only what a FINGER can scroll, then RE-READ the rect [gate 40]
      const scrolled=await b.page.evaluate(()=>{
        const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));
        if(!g)return {found:false};
        const r0=g.getBoundingClientRect();
        // THE TEST IS THE CENTRE, NOT THE WHOLE RECT, and the difference decided an assertion. US-R50's clause is
        // "reachable at its own centre", and a finger can tap a partly-cut button at its visible centre. An earlier
        // version of this scroll required the FULL rect on screen; measured against main's bundle that made C0 red
        // on Petroff (centre 562.28 IS on screen, bottom 584.28 is not), which SKIPPED C1 on the one bundle where
        // C1's own defect lives and cost the control an assertion #497 had. It also broke this gate's claim that
        // each half reddens only its own half: the overflow control was producing a red in the hit-test block.
        const cy=r0.top+r0.height/2, cx=r0.left+r0.width/2;
        if(cy>=0&&cy<innerHeight&&cx>=0&&cx<innerWidth)return {found:true,scrollNeeded:false,scrollers:0};
        const scs=[];let q=g.parentElement;
        // #505: THE SAME touch-action TEST AS userScrollables, AND THE DUPLICATION IS FORCED AND NAMED.
        // Block C builds its own scroller list because this walk runs inside a page.evaluate and cannot call
        // the node-side helper. That is exactly how C0 kept passing on the touch-action control bundle after
        // userScrollables had been fixed: ONE of the two copies of this filter was corrected and the other was
        // not, so the gate reported "what a finger could scroll" from a corrected filter in B1b and an
        // uncorrected one in C0, in the same run. The two copies must agree, and what proves they do is that
        // the control reddens BOTH - verified at #505, not asserted.
        const canPanY=(n)=>{let z=n;while(z&&z!==document.documentElement){const ta=(getComputedStyle(z).touchAction||'auto').trim();
          if(/\bnone\b/.test(ta))return false;
          if(/\bpan-(x|left|right)\b/.test(ta)&&!/\bpan-(y|up|down)\b/.test(ta))return false;
          z=z.parentElement;}return true;};
        while(q&&q!==document.documentElement){const st=getComputedStyle(q);
          if(/auto|scroll/.test(st.overflowY)&&q.scrollHeight>q.clientHeight+1&&canPanY(q))scs.push(q);
          q=q.parentElement;}
        for(let i=scs.length-1;i>=0;i--){const z=scs[i];
          const zr=z.getBoundingClientRect(),er=g.getBoundingClientRect();
          const d=(er.bottom>zr.bottom)?((er.bottom-zr.bottom)+8):((er.top<zr.top)?((er.top-zr.top)-8):0);
          z.scrollTop=Math.max(0,Math.min(z.scrollHeight-z.clientHeight,z.scrollTop+d));}
        return {found:true,scrollNeeded:true,scrollers:scs.length};});
      await b.settle(160);
      const c2=await cta(b);                      // the tap point AFTER the scroll, never the stale one
      // THE SCROLL MUST HAVE WORKED, asserted separately so a failure says which half went: if the CTA is still
      // off screen after scrolling everything a finger can scroll, that IS the unreachability defect and C1's own
      // red below would otherwise be blamed on the tap.
      // The tap point must be INSIDE the viewport, or page.mouse.click sends the tap nowhere and C1's red would be
      // an artefact of the harness rather than a fact about the app. Asserted on the CENTRE for the reason above.
      const onScreen=!!(c2&&c2.y>=0&&c2.y<b.geo.h&&c2.x>=0);
      L.say(onScreen,'74 C0 ['+geo+'] '+o.name+': the CTA\'s OWN CENTRE is inside the viewport when the tap is made - at rest, or after scrolling only what a finger could scroll - a set filtered on computed overflow-y, room AND touch-action down the whole ancestor chain, then scrolled by script and the rect re-read, never scrollIntoView ('+JSON.stringify(scrolled)+'). This is the tap point C1 uses; if it is red the centre is unreachable and C1 below says nothing. The rect may still be partly cut, which is B1b\'s and B1d\'s business and not this assertion\'s',{ctaCentreY:c2&&c2.y,ctaRect:c2,scrolled,vh:b.geo.h});
      if(onScreen){
        await b.page.mouse.click(c2.x,c2.y);await b.settle(900);
        const stillCard=await cardUp(b), stillIn=await inLesson(b);
        L.say(wasIn&&!stillCard&&stillIn,
          '74 C1 ['+geo+'] '+o.name+': a REAL TAP at the CTA\'s own centre dismisses the card and leaves the player in the lesson. On #496 this tap reached the footer instead and the card STAYED UP'+(scrolled.scrollNeeded?' [the card was scrolled first, as a finger would have to: '+scrolled.scrollers+' finger-scrollable ancestor(s)]':' [no scroll needed]'),
          {inLessonBefore:wasIn,cardUpAfter:stillCard,inLessonAfter:stillIn,scrolled});
      }
    }
    await b.close();
  }}));
  together.push(Promise.all(mine).then(()=>{   // read when all of this size's cards have ended
  // B2: THE DENOMINATOR, AS ITS OWN ASSERTION. every()/!test() are both TRUE over nothing, so an empty input
  // set would make B1 report PASS loudest exactly when the state had disappeared. Never a conjunct.
  L.say(measured===LESSONS.length,'74 B2 ['+geo+'] THE DENOMINATOR: all '+LESSONS.length+' named lesson cards were actually measured ('+measured+')',{measured,want:LESSONS.length});
  // B3: AND THE ASSERTION MUST BE CAPABLE OF FAILING. If no card reaches the bar's band, B1 cannot fail at this
  // geometry and its green says nothing about the defect. THIS IS REPORTED AND NEVER CREDITED, and it is
  // deliberately a NOTE per geometry rather than a per-geometry FAIL: at 375x730 - Kunal's own phone - NO lesson
  // card reaches the footer (the tallest of the four ends at 627.22 against a footer top of 669), so a red there
  // would be a permanent red on a correct tree, which is how a guard gets switched off. The hard anti-vacuity
  // assertion is B3G below, over the whole run. This is the empty-denominator rule: "make it a red, or an
  // explicit note that says it did not run, and never a PASS".
  if(reachingTheBar>=1){
    L.say(true,'74 B3 ['+geo+'] ANTI-VACUITY: '+reachingTheBar+' of '+measured+' measured cards have a control with a measured point IN the fixed bar\'s band, so B1 is capable of failing at this geometry',{reachingTheBar,measured});
  }else{
    VACUOUS.push(geo);
    L.note('74 B3 ['+geo+'] NOT EXERCISED HERE, reported rather than credited: 0 of '+measured+' measured cards reach the fixed bar\'s band at this geometry, so B1\'s green above is a POSITIVE CONTROL (nothing collides) and NOT evidence about the defect. This is expected at 375x730 and 375x679: the defect is a SHORT-SCREEN one and the job that raised it says so. No PASS is emitted for B3 at this geometry.');
  }
  L.say(lost===0,'74 B4 ['+geo+'] LOST-CONTROL COUNT over the whole named set is ZERO ('+lost+')',lostDetail.length?lostDetail:'none');
  // B5: ANTI-VACUITY FOR THE OVERFLOW HALF, the same shape as B3 for the hit-test half and for the same reason.
  // B1b and B1d can only fail where a card's content EXCEEDS the viewport; at 375x730 no card does, so their green
  // there is a positive control and not evidence. Reported per geometry, never credited as a PASS, and the hard
  // global assertion is B1bG2 below.
  if(capBound>=1){
    L.say(true,'74 B5 ['+geo+'] ANTI-VACUITY (overflow half): '+capBound+' of '+measured+' measured cards have a panel at its height cap and scrolling, so B1b and B1d are capable of failing at this geometry',{capBound,measured});
  }else{
    L.note('74 B5 ['+geo+'] NOT EXERCISED HERE, reported rather than credited: 0 of '+measured+' measured cards overflow the viewport at this geometry, so B1b\'s and B1d\'s green above is a POSITIVE CONTROL and NOT evidence about the overflow defect. Expected at 375x730 and 375x679 - the defect is a SHORT-SCREEN one. No PASS is emitted for B5 here.');
  }
  }));
}
// B3G: THE ONE HARD ANTI-VACUITY ASSERTION, over the whole run rather than per geometry. At least one geometry
// in the list must put a card into the bar's band, or B1 and C1 are decoration everywhere and the gate cannot
// fail at all - which is exactly the shape this suite has shipped before (#395's closed flag, #391's predicate).
// It is a GLOBAL check so that adding a tall-screen geometry can never silently disarm the gate.
// ── D: THE GESTURE THE CAP CREATED MUST NOT KILL THE CARD. ANTAGONIST B's V1, AS AN ASSERTION. ───────────
// THE DEFECT THIS EXISTS FOR WAS INTRODUCED BY THIS BUILD'S OWN FIRST FIX AND CAUGHT BEFORE THE PUSH.
// `introHoldRef` is set only by the panel's onClick, and a touch drag that scrolls produces NO CLICK. So capping
// the card put Petroff's CTA below the fold and made the only route to it a gesture that did not hold the card:
// MEASURED at 320x568 with real CDP touch drags - two drags move the panel scrollTop 0 -> 67 and the CTA centre
// 595.55 -> 528.55, the card is GONE at +4600ms anyway, and a real tap at that centre then lands on a lesson
// footer glyph and STEPS THE DEMO. That is #497's own player-visible symptom returned by timing instead of by
// paint order. The remedy is onScroll setting the same ref the onClick already sets.
// THE CONTROL IS FREE AND IS PUBLISHED WITH ITS COMMAND: delete the hook from the shipped bundle.
//     sed 's/onScroll:()=>{pp.current=!0},//' app.js > gates/.probe/nohold.js
//     CT_APP=gates/.probe/nohold.js CT_74_GEOS=se node gates/regress/74-lesson-card-hit-area.js
// D RUNS ONLY WHERE THE PANEL ACTUALLY SCROLLS, because where it does not there is no gesture to hold and the
// assertion would be a positive control. That is reported as a NOTE, never credited as a PASS.
for(const size of GEOS)alone.push(async()=>{for(const geo of [size]){   // one round, as in B
  const b=await L.launch({geo:L.geoKey(geo),name:'74D-'+geo});await b.open();
  const o=await openPlain(b,'Openings',/^Petroff \(Russian\) Defense$/);   // #549 item (65): was 45 until the duplicate Petrov row above it was removed; 43 since #550 a13 removed a row above it. NOT openHeld: its click would hold the card and void D2
  if(!o.ok){L.say(false,'74 D0 ['+geo+'] could not reach Openings row 43 (Petroff) for the hold-on-scroll check',o);await b.close();continue;}
  // #550 a13: block D had NO name check, so when a13 removed a row above it the block silently opened Pirc Defense (no scroll room) and only
  // D2G's anti-vacuity guard noticed. It now says which card it measured, as B0b and F0b do.
  L.say(/^Petroff \(Russian\) Defense$/.test(o.name||''),'74 D0b ['+geo+'] Openings row 43 is still Petroff (Russian) Defense ('+o.name+') - if the lesson list is reordered this block must say so rather than silently measure another card',{got:o.name});
  const pi=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!g)return null;
    let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
    const r=q.getBoundingClientRect();const s2=getComputedStyle(q);
    return {x:r.left+r.width/2,room:q.scrollHeight-q.clientHeight,ovfW:q.scrollWidth-q.clientWidth,ovfY:s2.overflowY,ovfX:s2.overflowX};});
  if(!pi){L.say(false,'74 D0b ['+geo+'] the intro card was not up for the hold-on-scroll check',{});await b.close();continue;}
  // D3 is independent of whether the panel scrolls: the horizontal axis must stay pinned. Setting overflow-y to
  // auto makes the other axis compute to auto, which antagonist B measured clipping a Related chip by 33.5px at a
  // 256-wide viewport. Asserted at every geometry because the defect is width-dependent and invisible at 320.
  // AND AT #505 IT ALSO PRINTS WHAT IT COSTS, which is the owed correction (1) on jobs/498-the-intro-card-cap-
  // is-built-and-held-on-a-descendant-scroll-hole-2026-10-08: D3 asserted that the axis is pinned and NEVER
  // asserted the quantity that matters, so it would stay green if `hidden` clipped half the card. The quantity
  // is the panel's own scrollWidth - clientWidth, which antagonist C measured at 35 at 256-wide and 74 at
  // 213-wide, and it is printed as D3a below.
  // THE UNDERSTATED COST IS CORRECTED HERE AND IN chess.jsx [R18, owed correction (3)] - AND THE CORRECTION'S OWN
  // WORDING IS CORRECTED TOO, BECAUSE I CHECKED IT. jobs/498-... states the owed item as: the chess.jsx comment
  // and D3's label "both say overflowX:'hidden' removes the horizontal axis 'without cost'". THAT IS A PARAPHRASE
  // AND NOT A QUOTATION: `grep -n 'without cost'` over chess.jsx and over the committed gate returns NOTHING on
  // either file. What the committed text actually says is "Pinning it to hidden keeps the one axis the fix is
  // about" and that the chip is "clipped by 33.5px". So the defect is an UNDERSTATEMENT rather than a false
  // claim, and it is still worth fixing, because "clipped" and "deleted" are different outcomes for a BUTTON.
  // This is CLAUDE.md's own rule about quoting a source turned on the source that asked for the fix: the next
  // reader trusts the quotation, so quote all of it and say which part you acted on.
  // WHAT ANTAGONIST C ACTUALLY MEASURED, which is the part that stands: the clipped element is a TAPPABLE BUTTON, the Related-lessons chip, and of
  // the three available states `visible` painted it outside the card fully usable, `auto` clipped it at rest but
  // left it reachable by a horizontal drag, and `hidden` DELETES it - elementFromPoint in the clipped strip
  // returns the DIV and not the button. So the real choice was REACHABLE versus DELETED, not clipped versus
  // nothing, and D3a prints the clipped width so the price is in every log rather than in a commit message.
  L.say(pi.ovfX==='hidden','74 D3 ['+geo+'] the card panel\'s computed overflow-x is pinned to hidden ('+pi.ovfX+'), so making it a vertical scroller did not silently give it a horizontal axis. On main it read visible; with overflow-y:auto alone it computes to auto, and at a 256-wide viewport that clipped a Related-lessons chip by 33.5px',{overflowX:pi.ovfX,overflowY:pi.ovfY});
  L.note('74 D3a ['+geo+'] THE PRICE OF PINNING overflow-x, printed rather than asserted: the panel hides '+pi.ovfW+'px horizontally (scrollWidth-clientWidth). Where that is above zero the widest Related-lessons chip has its TAIL clipped and its label cut mid-word with no ellipsis, while its centre stays hit-testable: MEASURED at 256 wide, chip 216.89 with 183.39 on screen and 33.50 clipped, so 84.6% of the button is painted, and a real tap at its visible centre opens the Related lesson. An earlier draft of this note said the chip was CLIPPED AND UNTAPPABLE and that `hidden` DELETES it; BOTH ANTAGONISTS MEASURED THAT FALSE INDEPENDENTLY AND IT IS WITHDRAWN [R18]. elementFromPoint inside the clipped STRIP returning the panel div is what a clipped strip IS, not evidence the button is gone.');
  if(pi.room>0){
    // THE GESTURE IS ONE DRAG STARTED ON THE CARD'S OWN BODY TEXT, AND THAT CHANGE IS THE WHOLE POINT
    // [antagonist C, objection 2]. D's first gesture was TWO drags of 120px from y=420. y=420 is inside the
    // plans block, whose own scroll room (97) EXCEEDS the panel's (67), so 240px of travel exhausted the child
    // and chained the remainder to the panel - and D2 went green on a tree where the defect it names is still
    // reachable. MEASURED on the shipped bundle: ONE 80px drag at the plans block's centre gives panelScrollTop
    // 0, panelScrollEvents 0, childScrollTop 72, the CTA unmoved at 595.55, the card GONE at +4600ms and the
    // next tap toggling the lesson footer's play control. 3 of 3 trials. A gesture that only works when it is
    // long enough to exhaust a child scroller is not the gesture a reader makes.
    const sc=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));
      let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
      const kids=[...q.children].filter(c=>{const s2=getComputedStyle(c);return /auto|scroll/.test(s2.overflowY)&&c.scrollHeight>c.clientHeight+1;});
      const ch=kids[kids.length-1]||null;const cr=ch?ch.getBoundingClientRect():null;const r2=n=>Math.round(n*100)/100;
      return {panelScrollTop:q.scrollTop,childRoom:ch?ch.scrollHeight-ch.clientHeight:null,
              startY:cr?r2(cr.top+cr.height/2):null,childBand:cr?[r2(cr.top),r2(cr.bottom)]:null};});
    const before=sc.panelScrollTop;
    // start on the inner scroller when there is one, which is the finger a reader uses; else mid-panel
    const startY=sc.startY!=null?sc.startY:Math.round(b.geo.h*0.6);
    L.note('74 D1a ['+geo+'] the drag starts at y='+startY+' on the card\'s body text'+(sc.childBand?(' (inner scroller '+JSON.stringify(sc.childBand)+', its own room '+sc.childRoom+' against the panel\'s '+pi.room+')'):' (no inner scroller found)'));
    await fingerDrag(b,pi.x,startY,startY-80);await b.settle(200);
    const after=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!g)return null;let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;return q.scrollTop;});
    // D1 THE DENOMINATOR: if the drag did not move the panel there is no gesture under test and D2's green would
    // mean nothing. This is the #416 rule - check the control moved the quantity the assertion reads.
    // D0c WAS AN UNCONDITIONAL L.say(true,...) CREDITED AS A PASS AND IS NOW A NOTE [antagonist C, objection 4].
    // It asserted nothing - it restated which helper the block called - and it passed on the hook-deleted bundle
    // too, so it was one of the 79. This file's own rule: "make it a red, or an explicit note that says it did
    // not run, and never a PASS."
    L.note('74 D0c ['+geo+'] ROUTE, not a verdict: the card was reached by openPlain, which taps no panel, so introHoldRef is false going in and the drag is the only thing that can hold it.');
    // ── D1 IS A NOTE AT #505, NOT A VERDICT, AND THE REASON IS A MEASUREMENT AND NOT A PREFERENCE. ──────────
    // #498 wrote D1 as a hard assertion with the comment "Both must hold", and its hand-off job predicted in
    // terms: "Expect D1 and D2 to go green and nothing else to move." THAT PREDICTION IS MEASURED FALSE AND IS
    // WITHDRAWN HERE [R18]. #505's fix is `onScrollCapture` in place of `onScroll`, a SEVEN-BYTE difference in
    // the bundle, and the four-cell control grid is:
    //                              D1            D2
    //   se        onScroll         FAIL          FAIL     <- control nc-nocapture
    //   se        onScrollCapture  FAIL          PASS     <- shipped
    //   short375  onScroll         PASS          FAIL
    //   short375  onScrollCapture  PASS          PASS
    // The grid was taken on THREE successive shipped/control pairs across this run's rebuilds and gives the same
    // four cells every time. THE md5s ARE DELIBERATELY NOT WRITTEN INTO THIS COMMENT: #505 rebuilt four times on
    // upheld vetoes, so any md5 pinned here would have gone stale three times, and this project's own #454 rule
    // ("cite the md5, never the number") is satisfied by the CONTROLS block at the head of this file, which is
    // rewritten against the final bundles at the end of the run. A grid is about the SHAPE of the result.
    // D1 READS IDENTICALLY ON BOTH BUNDLES AT BOTH GEOMETRIES, to the digit (se: panel 0->0 of 67, CTA centre
    // 595.546875 in 568; short375: panel 0->0 of 5, CTA centre 534.171875 in 568). So D1 has ZERO discriminating
    // power for this fix anywhere in this run, and at short375 it is additionally a POSITIVE CONTROL credited as
    // a PASS, which is antagonist C's objection (2) on jobs/498-the-intro-card-cap-is-built-and-held-on-a-
    // descendant-scroll-hole-2026-10-08. That objection is now SPLIT by measurement: it is TRUE of D1 and FALSE
    // of D2, because D2 reddens on the control at short375 as well as at se.
    // WHY `onScrollCapture` CANNOT MOVE D1, which is the mechanism #498 did not have: capture changes WHICH
    // ELEMENT HEARS the scroll, not WHICH ELEMENT SCROLLS. One 80px drag on the body text is absorbed entirely
    // by the inner plans block (its own room 97 exceeds the panel's 67), so the panel's scrollTop stays 0 and the
    // CTA does not move, on either bundle. What capture fixes is that the panel now HEARS that child scroll and
    // holds the card, which is D2.
    // AND D1'S PROPERTY IS ALREADY ASSERTED, HARD, BY THE RIGHT ASSERTION: B1b requires every panel control to be
    // REACHABLE at a ceiling of ZERO - fully inside the viewport at rest, or brought fully inside by scrolling an
    // ancestor a finger can scroll, scrolled for real with the rect re-read - and it is GREEN. US-R50 says in its
    // own words that "a dialog whose content scrolls satisfies that by scrolling"; it does not say "in one
    // gesture". D1's one-gesture bar is STRICTER THAN THE CLAUSE and it is the property of the structural remedy
    // filed as jobs/the-intro-cards-primary-button-should-not-be-below-its-own-fold-2026-10-08 - pin the CTA
    // below a scrolling content area so no gesture is needed at all. That job is route 2 and it is not this one.
    // SO THE MEASUREMENT IS KEPT AND ONLY THE VERDICT IS REMOVED. The CTA's position after the reader's one drag
    // is printed every run, and B1bG-note lists it as below-the-fold-but-reachable, so a regression in that
    // population is visible without D1 asserting a different job's deliverable.
    const ctaNow=await cta(b);
    const ctaIn=!!(ctaNow&&ctaNow.y>=0&&ctaNow.y<b.geo.h);
    L.note('74 D1 ['+geo+'] NOT A VERDICT AT #505, MEASURED AND PRINTED: after ONE ordinary finger drag on the card\'s body text the panel went '+before+' -> '+after+' of '+pi.room+' and the CTA\'s centre is '+(ctaNow&&ctaNow.y)+' in '+b.geo.h+' (inside='+ctaIn+'). This reads the same on the fixed and the broken bundle, so it cannot see this fix; reachability is asserted by B1b at a ceiling of zero, and getting the CTA on screen WITHOUT a gesture is jobs/the-intro-cards-primary-button-should-not-be-below-its-own-fold-2026-10-08.');
    // D1b IS THE DENOMINATOR D2 ACTUALLY NEEDS, and D2 lost it when #498 repurposed D1 away from being one.
    // D2 says the card survived a scroll gesture. If NOTHING scrolled, D2 is green over a non-event - the
    // vacuity trap this file records three times already. So assert that the drag moved a real scroller inside
    // the card, which is exactly the quantity the fix is about: the panel did not move, a CHILD did, and the
    // panel has to hear it. Measured on both bundles: childScrollTop 0 -> 72 at se, so this is not vacuous.
    const scrolledSomething=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!g)return null;
      let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
      const kids=[...q.children].filter(c=>{const s2=getComputedStyle(c);return /auto|scroll/.test(s2.overflowY);});
      return {panel:q.scrollTop,kids:kids.map(c=>c.scrollTop),maxKid:Math.max(0,...kids.map(c=>c.scrollTop))};});
    const moved=!!(scrolledSomething&&(scrolledSomething.panel>0||scrolledSomething.maxKid>0));
    D2EXERCISED.push(geo+' panel '+(scrolledSomething&&scrolledSomething.panel)+' childMax '+(scrolledSomething&&scrolledSomething.maxKid));
    L.say(moved,'74 D1b ['+geo+'] THE DENOMINATOR FOR D2: the one drag actually SCROLLED something inside the card (panel '+(scrolledSomething&&scrolledSomething.panel)+', deepest child '+(scrolledSomething&&scrolledSomething.maxKid)+'), so D2 below is a statement about surviving a scroll and not about surviving a non-event. Without this D2 goes green on a drag that did nothing, which is this file\'s own recurring vacuity trap',scrolledSomething);
    await b.page.waitForTimeout(4600);
    const stillUp=await cardUp(b);
    L.say(stillUp,'74 D2 ['+geo+'] THE CARD SURVIVES THE GESTURE THAT REACHES ITS OWN BUTTON: after a real finger drag the card is still up at +4600ms, past the 4000ms auto-dismiss. A drag fires no click, so unless the panel HEARS the scroll and sets introHoldRef the card dies under the finger and the next tap reaches the lesson footer and steps the demo. THIS IS THE ASSERTION #505 TURNS, and it is the only one that moves: on the control bundle 71496368cc17, which differs from the shipped 76d6bf71ab59 by the SEVEN BYTES of onScroll versus onScrollCapture and by nothing else, this reads cardUp=false at BOTH se and short375; on the shipped bundle it reads cardUp=true at both. A gate file is not an input to the bundle, so these two md5s are stable here in a way they would not be in a chess.jsx comment',{cardUp:stillUp,scrolledTo:after});
  }else{
    L.note('74 D ['+geo+'] NOT EXERCISED HERE, reported rather than credited: the card\'s panel has no scroll room at this geometry ('+pi.room+'), so there is no scroll gesture to hold and D1/D2 would be positive controls. Expected wherever the cap does not bind. No PASS emitted.');
  }
  await b.close();
}});

// ── F: AND THE HOLD MUST NOT FIRE WHERE NO GESTURE IS NEEDED. UPHELD VETO FROM #505's ANTAGONIST B. ──────
// THE DEFECT THIS EXISTS FOR WAS INTRODUCED BY #505's OWN FIRST FIX AND CAUGHT BEFORE THE PUSH, which is the
// second time in two builds that the fix for this card's hold has had to be narrowed by a blind antagonist.
// #505 made the panel hear a DESCENDANT's scroll so a reader's drag would hold the card. The first version
// held it on ANY descendant scroll on ANY card - including every card whose button is already fully on screen
// and whose panel has nowhere to scroll, where there is no gesture to survive and nothing below the fold.
// MEASURED, Openings row 20 (Queen's Gambit), 320x568: the panel's own scroll room is ZERO, the CTA sits fully
// on screen at 495.56..539.56 in a 568 viewport, and exactly one child scrolls (55px of room). Scrolling that
// child by 55px with NO click left the card up at +4600ms, +12000ms AND +20000ms on the unguarded bundle and
// dismissed it at +4600ms on a bundle with no hook at all - so an incidental drag on a PARAGRAPH pinned a modal
// over a demo that had autoplayed to its end. Antagonist B swept the population: of all 97 Openings rows at
// 320x568, EIGHTY have a scrollable child and a panel with no room, ONE has both (Petroff), sixteen have
// neither. So the unguarded hook made a latent fault routine on 80 of 97 cards.
// THE FIX IS A GUARD ON THE PANEL HAVING SOMEWHERE TO SCROLL, and F asserts it from the player's side.
// WHY THIS BLOCK SCROLLS PROGRAMMATICALLY AND SAYS SO, rather than claiming a finger it did not use - which is
// the mistake #505's antagonist A caught in C0/C1 one block up. The question F asks is about the HOLD
// MECHANISM: "a scroll happened and no click happened - is the card held?" A scrollTop assignment fires a real
// scroll event and fires no click, so it is a faithful instrument for exactly that question. It is ALSO the
// instrument that settled a disagreement between this build and its own antagonist: B reported a finger drag
// scrolling Queen's Gambit's plans block 0 -> 55, and this build could not reproduce that gesture in this
// container over two attempts at two drag speeds, while the MECHANISM reproduced first time on both bundles.
// So the verdict rests on the mechanism, which both of us can reproduce, and not on the gesture, which only one
// of us could. A FINGER-DRIVEN version of F would be stronger and is owed; it is named in notChecked.
// [#545 item (92)] IT IS NO LONGER OWED: F2 below drives the same child with a finger and reports which instrument scrolled.
ST.play('F se',async()=>
{
  const b=await L.launch({geo:'se',name:'74F-se'});await b.open();
  const o=await openPlain(b,'Openings',/^Queen.s Gambit$/);   // row 20 until #550 a13 removed a row above it. NOT openHeld: a click would hold the card and void F1
  if(!o.ok){L.say(false,'74 F0 [se] could not reach Openings row 19 for the incidental-scroll check',o);}
  else{
    L.say(/^Queen.s Gambit$/.test(o.name),'74 F0b [se] Openings row 19 is still /^Queen.s Gambit$/ ('+o.name+') - if the lesson list is reordered this block must say so rather than silently measure another card',{got:o.name});
    const pop=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));
      if(!g)return null; let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
      const kids=[...q.children].filter(c=>{const s2=getComputedStyle(c);return /auto|scroll/.test(s2.overflowY)&&c.scrollHeight>c.clientHeight+1;});
      const gr=g.getBoundingClientRect();const r2=n=>Math.round(n*100)/100;
      return {panelRoom:q.scrollHeight-q.clientHeight,childRoom:kids.length?Math.max(...kids.map(c=>c.scrollHeight-c.clientHeight)):0,
              kids:kids.length,ctaTop:r2(gr.top),ctaBottom:r2(gr.bottom),ctaFullyOn:gr.top>=0&&gr.bottom<=innerHeight,vh:innerHeight};});
    if(!pop){L.say(false,'74 F0c [se] the intro card was not up for the incidental-scroll check',{});}
    /* #547: THE POPULATION IS NOW "A PANEL WITH A SCROLLABLE CHILD", NOT "...AND NO PANEL ROOM". The panelRoom===0 term existed because,
       under the 4000ms auto-dismiss, a panel that COULD scroll legitimately permitted the hold, so F1 there was a positive control. Item
       (143) removed the timer: the card stays up whatever the panel can do, so the term no longer separates anything - and item (98)
       capped the panel at the viewport less its insets, which gave Queen's Gambit at se 13px of panel room (543 in 530, measured on both
       8d3b4af and cc641d4) and emptied the old population, reddening F1G over nothing. F1/F2 assert the same rule over the population
       that exists. */
    else if(!(pop.childRoom>0)){
      // THE POPULATION IS NOT PRESENT. Reported, never credited: F1 over a card whose panel CAN scroll is a
      // positive control, because the guard legitimately permits the hold there.
      L.note('74 F [se] NOT EXERCISED HERE, reported rather than credited: this card is not in the population F is about (panelRoom '+pop.panelRoom+', childRoom '+pop.childRoom+'); F1 needs a scrollable child. No PASS emitted.');
    }else{
      FPOP.push('se/'+o.name+' panelRoom '+pop.panelRoom+' childRoom '+pop.childRoom);
      // F0d: THE PRECONDITION THAT MAKES F1 A STATEMENT ABOUT AN UNNEEDED HOLD. If the CTA were off screen the
      // reader WOULD need a gesture and holding the card would be right, so F1 would be asserting the wrong thing.
      L.say(pop.ctaFullyOn,'74 F0d [se] '+o.name+': the CTA is ALREADY fully on screen at rest ('+pop.ctaTop+'..'+pop.ctaBottom+' in '+pop.vh+'), so no gesture is needed to reach it and a hold here buys the reader nothing. This is what makes F1 a statement about an UNNEEDED hold rather than about the hold this build exists to create',{ctaTop:pop.ctaTop,ctaBottom:pop.ctaBottom,vh:pop.vh});
      const moved=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));
        let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
        const kids=[...q.children].filter(c=>{const s2=getComputedStyle(c);return /auto|scroll/.test(s2.overflowY)&&c.scrollHeight>c.clientHeight+1;});
        const ch=kids[kids.length-1];const before=ch.scrollTop;ch.scrollTop=ch.scrollHeight;
        return {before,after:ch.scrollTop,panel:q.scrollTop};});
      // F0e: THE DENOMINATOR. If nothing scrolled, F1 is green over a non-event - the vacuity trap this file
      // records four times. Asserted separately and never as a conjunct.
      L.say(moved.after>moved.before,'74 F0e [se] '+o.name+': THE DENOMINATOR FOR F1 - a child of the panel actually scrolled ('+moved.before+' -> '+moved.after+') with no click anywhere, so F1 below is a statement about an incidental scroll and not about a non-event',moved);
      await b.page.waitForTimeout(4600);
      const up=await cardUp(b);
      // #547 item (143) REMOVED THE 4000ms AUTO-DISMISS (an explanation does not time out, (115)'s rule), so 'not pinned' no longer
      // means 'gone at 4600ms': the card now stays whatever the reader did. F1 and F2 keep their place and assert the new rule.
      L.say(up,'74 F1 [se] '+o.name+': (#547 (143)) after an incidental scroll and 4600ms with no tap, the card is STILL UP - it no longer times out at all, so a reader is never cut off mid-paragraph. Was: AN INCIDENTAL SCROLL OF A PARAGRAPH DOES NOT PIN THE CARD. On a card whose panel has NO scroll room and whose button is already on screen, a descendant scroll with no click must leave the 4000ms auto-dismiss alone - the card is gone at +4600ms. #505s own first fix held it here indefinitely (+4600, +12000 and +20000ms all measured card-up) because the hook fired on any descendant scroll on any card, which antagonist B swept at 80 of 97 Openings rows; the shipped guard requires the PANEL to have somewhere to scroll before a scroll may hold the card',{cardUpAt4600:up,panelRoom:pop.panelRoom,childScrolled:moved.after});
    }
  }
  await b.close();
}
);
// ── F2: THE FINGER-DRIVEN ARM THE NOTE ABOVE SAID WAS OWED [#545, item (92); jobs/gate-74s-hold-assertions-emit-no-pass-at-
// kunals-own-geometry-and-block-f-uses-no-finger-2026-10-09, limb 3]. A fresh card, because F1's own wait has dismissed
// the first one. The same child is dragged with gates' real touch path (fingerDrag, CDP touch events), and the arm says
// WHICH INSTRUMENT SCROLLED. If the finger moved the child, F2 asserts the same thing F1 does, now from a gesture. If it did
// not, that is reported and NOT credited, which is the gesture disagreement #505 recorded, now measured on every run.
alone.push(async()=>
{
  const b=await L.launch({geo:'se',name:'74F2-se'});await b.open();
  const o=await openPlain(b,'Openings',/^Queen.s Gambit$/);
  if(!o.ok){L.note('74 F2 [se] NOT RUN: could not reach Openings row 19 ('+JSON.stringify(o).slice(0,120)+')');}
  else{
    const tgt=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));
      if(!g)return null; let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
      const kids=[...q.children].filter(c=>{const s2=getComputedStyle(c);return /auto|scroll/.test(s2.overflowY)&&c.scrollHeight>c.clientHeight+1;});
      if(!kids.length)return {none:true,panelRoom:q.scrollHeight-q.clientHeight};
      const ch=kids[kids.length-1];ch.setAttribute('data-ct-f2','1');const r=ch.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2,h:r.height,before:ch.scrollTop,panelRoom:q.scrollHeight-q.clientHeight};});
    if(!tgt||tgt.none){/* #547: panelRoom no longer gates F2, as for F above */L.note('74 F2 [se] NOT EXERCISED HERE, reported rather than credited: the card is not in F\'s population ('+JSON.stringify(tgt)+')');}
    else{
      await fingerDrag(b,tgt.x,tgt.y+Math.min(30,tgt.h/3),tgt.y-Math.min(30,tgt.h/3));await b.settle(200);
      const after=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct-f2]');return c?c.scrollTop:null;});
      if(after!=null&&after>tgt.before){
        await b.page.waitForTimeout(4600);const up=await cardUp(b);
        L.say(up,'74 F2 [se] '+o.name+': (#547 (143)) after a FINGER drag that scrolled the paragraph ('+tgt.before+' -> '+after+', instrument: touch) the card is still up - the gesture form of F1',{before:tgt.before,after,stillUp:up});
      }else{
        L.note('74 F2 [se] NOT EXERCISED HERE, reported rather than credited: the finger drag did not scroll the child in this container ('+tgt.before+' -> '+after+'), so the scroll F1 rests on came from the programmatic instrument only. This is the gesture disagreement #505 recorded, now measured on every run.');
      }
    }
  }
  await b.close();
}
);
// the lines that read the whole run: said at the foot, when every card and every drag has ended, their lists in the order the cards always came in (the sizes, then the lessons)
const wholeRun=()=>{const rank=(s)=>GEOS.findIndex(g=>s===g||s.startsWith(g+'/')||s.startsWith(g+' '))*100+LESSONS.findIndex(l=>l.name.test((s.split('/')[1]||'').replace(/ scrollRoom .*$/,'')));
for(const list of [VACUOUS,D2EXERCISED,unreachableSeen,belowFoldSeen,capBoundGlobal])list.sort((p,q)=>rank(p)-rank(q));
L.say(FPOP.length>=1,
  '74 F1G ANTI-VACUITY FOR BLOCK F, global: at least one card in this run is in the population F is about - a panel with a scrollable child (#547: the no-panel-room term went with the timer) - so F1 is capable of failing somewhere. Without this, a lesson or geometry list that happened to miss that population would report F1 green over nothing, which is exactly how #505s first fix regressed 80 of 97 cards with the suite green: '+(FPOP.join(' | ')||'NONE'),
  {count:FPOP.length,items:FPOP});

// B1bG IS NOW AN ASSERTION, NOT A TALLY. #497 printed the residual because it did not fix it; #498 fixes it, so the
// count must be ZERO and a regression must be a red rather than a longer list in a passing line.
L.say(unreachableSeen.length===0,
  '74 B1bG THE OVERFLOW FAULT, counted once over the whole run: '+unreachableSeen.length+' control(s) across every card and geometry are UNREACHABLE. It must be zero. #497 shipped with 2 (Petroff\'s CTA and close X at 320x568) and named them as a residual; #498 caps the panel at 100vh with overflow-y:auto, which is what makes them reachable: '+(unreachableSeen.join(' | ')||'none'),
  {count:unreachableSeen.length,items:unreachableSeen});
L.note('74 B1bG-note BELOW THE FOLD BUT REACHABLE, the sanctioned outcome of the cap, printed so a change in the population is visible: '+belowFoldSeen.length+' control(s) - '+(belowFoldSeen.join(' | ')||'none'));
// B1bG2: THE HARD ANTI-VACUITY FOR THE OVERFLOW HALF, global for the same reason B3G is global - adding a tall
// geometry must never be able to silently disarm B1b and B1d.
L.say(capBoundGlobal.length>=1,
  '74 B1bG2 ANTI-VACUITY, THE HARD ONE FOR THE OVERFLOW HALF: at least one card in this run has its panel AT the height cap and scrolling, so B1b and B1d are capable of failing somewhere. Without this, a run over tall geometries only would report B1b/B1d green over cards that never overflow: '+(capBoundGlobal.join(' | ')||'NONE'),
  {count:capBoundGlobal.length,items:capBoundGlobal});
L.say(D2EXERCISED.length>=1,
  '74 D2G ANTI-VACUITY FOR BLOCK D, global: at least one geometry in this run put D2 to a REAL scroll gesture - a drag that moved a scroller inside the card with no click anywhere - so D2 is capable of failing somewhere. Without this, a geometry set where the cap never binds would report D2 green over cards that have no gesture to survive. Exercised at: '+(D2EXERCISED.join(' | ')||'NONE'),
  {count:D2EXERCISED.length,items:D2EXERCISED});
L.say(VACUOUS.length<GEOS.length,
  '74 B3G ANTI-VACUITY, THE HARD ONE: at least one of the '+GEOS.length+' geometries exercises the defect - i.e. has a card with a control whose measured point lies behind the fixed bar\'s place - so B1 is capable of failing somewhere in this run (C1 taps the button, which no card brings down to the bar since batch 18: there it is a positive control, and A3 pins the two z-indexes). Geometries that did NOT exercise it: '+(VACUOUS.join(',')||'none'),
  {geometries:GEOS,notExercised:VACUOUS});
};

// ── E: THE OTHER DIRECTION. With NO modal up, the fixed bars are part of the live layer and their own
//    buttons must own their centres. This is what stops the fix being "raise everything until nothing collides":
//    if the card's overlay were raised so far that it swallowed the bars permanently, E would still pass, but a
//    bar that cannot be used in the ordinary demo state would fail here.
ST.play('E se',async()=>
{
  const b=await L.launch({geo:'se',name:'74E'});await b.open();
  const D=require('../drive/lesson');
  await D.states['demo-m0'](b);
  const ly=await layer(b);
  L.say(!ly.hasModal,'74 E0 [se] in the plain demo state no full-viewport modal is up, so the live layer is the document and the fixed bars are in scope',{overlays:ly.overlayCount,modalZ:ly.modalZ});
  const bad=ly.els.filter(x=>!x.p50.own);
  L.say(ly.els.length>0,'74 E1 [se] THE DENOMINATOR: the demo state offers controls to measure ('+ly.els.length+')',{n:ly.els.length});
  L.say(bad.length===0,'74 E2 [se] and every one of them owns its own centre, the lesson footer\'s five included',bad.length?bad.map(x=>x.t+'->'+x.p50.what):'all '+ly.els.length);
  await b.close();
}
);
// TC-LS-047 [#548 item (163); jobs/intro-card-got-it-below-the-fold-on-arrival-at-320x568-2026-11-03]: THE PRIMARY BUTTON IS ON SCREEN ON
// ARRIVAL. The four cards B measured below their own fold (Petroff and King's Gambit and Albin at 320x568, Italian in 730x375). Each one:
// the 'Got it' button (found by TEXT) lies wholly inside the card's visible panel with no scrolling and owns its own centre; and the
// Related-lessons chips, now below it, still exist and are reachable by scrolling the card - the reorder must not drop the secondary path.
{const DL=require('../drive/lesson');
 const CARDS=[['Openings',/^Petroff/,{w:320,h:568,safe:''},'320x568'],['Gambits',/^King'?s Gambit/,{w:320,h:568,safe:''},'320x568'],
              ['Gambits',/^Albin/,{w:320,h:568,safe:''},'320x568'],['Openings',/^Italian/,{w:730,h:375,safe:''},'730x375']];
 for(const [grp,re,geo,gn] of CARDS)ST.play('TC-LS-047 '+grp+' '+gn,async()=>{const tag='TC-LS-047 '+String(re).replace(/[\/^]/g,'').replace("'?","'")+' @'+gn;
  const b=await L.launch({geo:L.geoKey(geo),name:'ls047-'+gn});await b.open();let ok=true;
  try{await DL.group(b,grp);await DL.openRow(b,re);await b.settle(700);}catch(e){ok=false;}
  const m=ok?await b.page.evaluate(()=>{const got=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!got)return null;
    const card=got.parentElement,r=got.getBoundingClientRect(),c=card.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
    const chips=[...card.querySelectorAll('button')].filter(x=>x!==got&&x.getAttribute('aria-label')!=='Close'&&!/^Watch the moves/.test((x.innerText||'').trim()));
    let reach=null;if(chips.length){const last=chips[chips.length-1];card.scrollTop=card.scrollHeight;const lr=last.getBoundingClientRect(),cr=card.getBoundingClientRect();reach=lr.top>=cr.top-0.5&&lr.bottom<=cr.bottom+0.5;card.scrollTop=0;}
    return {got:[+r.top.toFixed(1),+r.bottom.toFixed(1)],panel:[+c.top.toFixed(1),+c.bottom.toFixed(1)],own:!!(h&&(h===got||got.contains(h))),chips:chips.length,reach};}):null;
  L.say(ok&&!!m,tag+': PRECONDITION the lesson\'s intro card opened and its Watch the moves was found by text',{m});
  if(m){L.say(m.got[0]>=m.panel[0]-0.5&&m.got[1]<=m.panel[1]+0.5&&m.own,tag+': Watch the moves is wholly inside the card\'s visible panel on ARRIVAL and owns its centre ('+m.got.join('..')+' in '+m.panel.join('..')+')',m);
   L.say(m.chips>0&&m.reach===true,tag+': and the Related-lessons chips are still there ('+m.chips+') and the last one is reachable by scrolling the card',{chips:m.chips,reach:m.reach});}
  await b.close();});}
// TC-LS-049 / TC-LS-050 [#549 item (65); jobs/the-openings-list-carries-petrov-and-petroff-as-two-adjacent-lessons-2026-10-04, built to the
// orchestrator's ruling of 4 Nov 2026]: Petrov and Petroff are ONE lesson. 049 reads the RENDERED Openings list by name (no row index); 050
// seeds a store written by a build that still had both lessons and reads what the app made of it on load. The legacy index '150' is chosen
// because on the pre-fix bundle it names Closed Sicilian and, without the index migration, would name the lesson after it on this one.
{const DL=require('../drive/lesson');
 ST.play('TC-LS-049',async()=>{const b=await L.launch({geo:'kunal761',name:'ls049'});await b.open();let rs=[];
  try{await DL.group(b,'Openings');rs=await DL.rows(b);}catch(e){}
  L.say(rs.length>0,'TC-LS-049 PRECONDITION the Openings list rendered rows to compare ('+rs.length+')',{n:rs.length});
  const pet=rs.filter(r=>/^petro(v|ff)\b/i.test(r.name));
  L.say(pet.length===1&&pet[0].name==='Petroff (Russian) Defense','TC-LS-049 the Openings list offers the Petrov/Petroff opening exactly ONCE, as "Petroff (Russian) Defense" ('+pet.map(r=>r.name).join(' + ')+')',pet.map(r=>r.name));
  const nz=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/petroff/g,'petrov').replace(/[^a-z0-9]/g,'');const seen={},dup=[];
  rs.forEach(r=>{const k=nz(r.name);if(seen[k])dup.push(seen[k]+' = '+r.name);else seen[k]=r.name;});
  L.note('TC-LS-049 RECORDED, NOT CREDITED: other Openings rows that normalise to one name: '+(dup.length?dup.join('; '):'none'));
  // #550 answer a13 [same job; the orchestrator's ruling a13]: the four other pairs that taught one line twice are one lesson each, under the
  // standard name. Read over the WHOLE library the Discover screen renders (every group), by name, so a pair in any group is seen.
  let all=[];try{all=await b.page.evaluate(()=>(window.CTLESSONS?[].concat(window.CTLESSONS.OPENINGS,window.CTLESSONS.ENDGAMES,window.CTLESSONS.MORE).map(l=>l.name):[]));}catch(e){}
  L.say(all.length>0,'TC-LS-049 PRECONDITION the lesson library the app serves was read ('+all.length+' lessons)',{n:all.length});
  for(const [keep,gone] of [['Closed Sicilian','Sicilian: Closed'],['Sicilian Dragon','Sicilian: Dragon'],['Sveshnikov Sicilian','Sicilian: Sveshnikov'],['Marshall Attack','Ruy Lopez: Marshall Attack']]){
    const nk=all.filter(n=>n===keep).length,ng=all.filter(n=>n===gone).length;
    L.say(nk===1&&ng===0,'TC-LS-049 "'+keep+'" is taught ONCE and "'+gone+'" is gone ('+nk+' and '+ng+')',{keep,nk,gone,ng});}
  await b.close();});
 ST.play('TC-LS-050',async()=>{const b=await L.launch({geo:'kunal761',name:'ls050',store:{
    ct_learnprog:{'Petrov (Russian) Defense':{learned:true,days:['2026-11-01','2026-11-02']},'Petroff (Russian) Defense':{learned:true,days:['2026-11-02','2026-11-03']},'Italian Game':{learned:true,days:['2026-11-04']},'Sicilian: Dragon':{learned:true,days:['2026-11-05']},'Sicilian Dragon':{learned:true,days:['2026-11-06']},'Sicilian: Closed':{learned:true,days:['2026-11-07']}},
    ct_train:{'Petrov (Russian) Defense':{learned:true,reps:2,last:1,due:1},'Ruy Lopez: Marshall Attack':{learned:true,reps:3,last:1,due:1}},ct_lastlesson:'150',ct_coachtargets:['Sicilian: Dragon','Italian Game','No Such Lesson (removed)','Sicilian Dragon']}});
  await b.open();await b.settle(800);
  const st=await b.page.evaluate(()=>{const g=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};let lp=null,tr=null;try{lp=JSON.parse(g('ct_learnprog'));tr=JSON.parse(g('ct_train'));}catch(e){}
    const cont=[...document.querySelectorAll('button,div,span')].map(x=>(x.innerText||'').trim()).filter(t=>/^Continue: /.test(t)).sort((a,c)=>a.length-c.length)[0]||null;
    let ct=null;try{ct=JSON.parse(g('ct_coachtargets'));}catch(e){}
    return {lp,tr,ll:g('ct_lastlesson'),mig:g('ct_libmig549'),mig550:g('ct_libmig550'),cont,ct};});
  const pf=st.lp&&st.lp['Petroff (Russian) Defense'];
  L.say(!!st.lp&&!('Petrov (Russian) Defense' in st.lp)&&!!pf&&(pf.days||[]).join(',')==='2026-11-01,2026-11-02,2026-11-03'&&!!st.lp['Italian Game'],'TC-LS-050 a day banked under the removed name "Petrov (Russian) Defense" is kept: ct_learnprog re-keys it onto Petroff with the days UNIONED (2026-11-01,2026-11-02,2026-11-03) and leaves other lessons alone',st.lp);
  L.say(!!st.tr&&!('Petrov (Russian) Defense' in st.tr)&&!!st.tr['Petroff (Russian) Defense']&&st.tr['Petroff (Russian) Defense'].reps===2,'TC-LS-050 and the drill record in ct_train moves with it (reps 2 on Petroff)',st.tr);
  L.say(st.ll==='62'&&st.mig==='1'&&st.mig550==='1'&&/^Continue: Closed Sicilian/.test(st.cont||''),'TC-LS-050 and a stored last-lesson INDEX from before #549 takes both index epochs (150 -> 149 -> 62, the one Closed Sicilian), so Home still says "Continue: Closed Sicilian" ('+st.ll+', '+st.cont+')',{ll:st.ll,mig:st.mig,mig550:st.mig550,cont:st.cont});
  // #550 a13: the four pairs' progress moves the same way
  const dr=st.lp&&st.lp['Sicilian Dragon'],cs=st.lp&&st.lp['Closed Sicilian'];
  L.say(!!st.lp&&!('Sicilian: Dragon' in st.lp)&&!('Sicilian: Closed' in st.lp)&&!!dr&&(dr.days||[]).join(',')==='2026-11-05,2026-11-06'&&!!cs&&(cs.days||[]).join(',')==='2026-11-07','TC-LS-050 a13: days banked under "Sicilian: Dragon" and "Sicilian: Closed" move onto "Sicilian Dragon" (unioned) and "Closed Sicilian"',{dr,cs});
  // #550 antagonist A round 2 (P1): the coach's slate is re-keyed too, and a name the library no longer has is dropped, so no ghost entry can
  // hold the Mastery plan at 4 of 5 for ever. Seeded ['Sicilian: Dragon','Italian Game','No Such Lesson (removed)','Sicilian Dragon'].
  L.say(Array.isArray(st.ct)&&st.ct.join('|')==='Sicilian Dragon|Italian Game','TC-LS-050 a13: the coach slate (ct_coachtargets) is re-keyed onto the survivor, deduplicated, and a removed name is dropped ('+JSON.stringify(st.ct)+')',{ct:st.ct});
  L.say(!!st.tr&&!('Ruy Lopez: Marshall Attack' in st.tr)&&!!st.tr['Marshall Attack']&&st.tr['Marshall Attack'].reps===3,'TC-LS-050 a13: and the Marshall drill record moves onto "Marshall Attack" (reps 3)',st.tr&&st.tr['Marshall Attack']);
  await b.close();});
 // TC-LS-052 [#549 (65) A1-R3; same job]: THE SAME INDEX MOVE ON A FRESH DEVICE THAT PULLS AN OLD CLOUD COPY. ct_lastlesson syncs, and
 // ct_libmig549 is set on a fresh device's first load, BEFORE the sign-in pull - so a value written by a build that still had both lessons
 // arrived unshifted (antagonist A round 3: 149 -> Closed Sicilian, 150 -> Ruy Lopez Steinitz, 169 -> no Continue at all). Fresh store, sign
 // in through CTCloud._emit with a cloud double whose load returns the payload, let the pull and its push run, then RELOAD (the app reads
 // ct_lastlesson at startup) and read Continue. The fourth payload carries the stamp and must NOT be shifted a second time.
 // A4-R4 [antagonist A round 4]: the stamp now NAMES THE VALUE IT COVERS (ct_lastlesson549, the ct_lastlesson this build pushed). The
 // fifth payload is the two-device path the bare stamp could not see: this build pushed 149 (stamp '1' and copy '149', so the case means
 // the same to the bare-stamp reader and to the value-stamp reader), then a pre-#549 device's merge-save wrote ct_lastlesson '150' in the
 // OLD indexing (Closed Sicilian) and left both markers standing. 150 must be shifted to 149; the bare-stamp reader opens Ruy Lopez Steinitz.
 /* #550 a13: every case now passes BOTH index epochs (#549's, then LIB_IDX_550), and a 4th field is the #550 stamp ct_lastlesson550. The
    last three are the second epoch's own: a #550-stamped value is never shifted; a #549-stamped 158 (Sicilian: Sveshnikov, removed) opens
    Sveshnikov Sicilian; a #549-stamped 154 (below the removed 158, above the removed 149) moves down one to Pirc: Austrian Attack. */
 for(const [ll,stamp,want,stamp550] of [['149',null,'Petroff (Russian) Defense'],['150',null,'Closed Sicilian'],['169',null,'Wing Gambit (French)'],['149','149','Closed Sicilian'],['150','149','Closed Sicilian'],['83','149','Sveshnikov Sicilian','83'],['158','158','Sveshnikov Sicilian'],['155','155','Pirc: Austrian Attack']])ST.play('TC-LS-052 '+ll+(stamp?' stamped '+stamp:'')+(stamp550?' '+stamp550:''),async()=>{
  const tag='TC-LS-052 cloud ct_lastlesson '+ll+(stamp?(stamp===ll?' (stamped, copy equal)':' (stamped for '+stamp+', overwritten by an old device)'):' (no stamp)')+(stamp550?' (#550 stamp '+stamp550+')':'');
  const b=await L.launch({geo:'kunal761',name:'ls052-'+ll+(stamp?'s'+stamp:'')+(stamp550?'t'+stamp550:'')});await b.open();await b.settle(600);
  const pre=await b.page.evaluate(()=>({ll:localStorage.getItem('ct_lastlesson'),mig:localStorage.getItem('ct_libmig549')}));
  const signed=await b.page.evaluate(([ll,stamp,stamp550])=>{const C=window.CTCloud;if(!C||!C._emit)return false;const prog={ct_lastlesson:ll};if(stamp){prog.ct_libmig549='1';prog.ct_lastlesson549=stamp;}if(stamp550)prog.ct_lastlesson550=stamp550;
    window.__ls052saved=[];C._load=async()=>({ctProgress:prog});C._save=async(d)=>{window.__ls052saved.push(JSON.parse(JSON.stringify(d)));};
    C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});return true;},[ll,stamp,stamp550||null]);
  await b.settle(3600);
  const mid=await b.page.evaluate(()=>{const s=(window.__ls052saved||[]).map(d=>d&&d.ctProgress).filter(Boolean);const last=s[s.length-1]||null;
    return {ll:localStorage.getItem('ct_lastlesson'),pushed:last?{ll:last.ct_lastlesson,copy:last.ct_lastlesson549,copy550:last.ct_lastlesson550}:null};});
  await b.open();await b.settle(900);
  const cont=await b.page.evaluate(()=>[...document.querySelectorAll('button,div,span')].map(x=>(x.innerText||'').trim()).filter(t=>/^Continue: /.test(t)).sort((a,c)=>a.length-c.length)[0]||null);
  if(L.say(signed&&pre.ll===null&&pre.mig==='1'&&mid.ll!==null,tag+' PRECONDITION a fresh device (no last lesson, migration flag already set by its first load) signed in and the pull wrote a last lesson',{signed,pre,mid})){
   const w18=want.slice(0,18).trim();   // Daily 3 prints the name cut to 18 characters, and innerText drops a trailing space
   L.say(!!cont&&cont.indexOf('Continue: '+w18)===0,tag+': after the reload Home says "Continue: '+w18+'" ('+cont+')',{cont,ll:mid.ll});
   L.say(!!mid.pushed&&mid.pushed.ll===mid.ll&&mid.pushed.copy===mid.ll&&mid.pushed.copy550===mid.ll,tag+': and the copy pushed back to the cloud carries a stamp NAMING the value it holds (ct_lastlesson549 = ct_lastlesson), so no device shifts it again and a later old-device write is told apart',mid.pushed);}
  await b.close();});}
await Promise.all(together);await ST.all();
for(const block of alone)await block();   // D and F2: one browser on the machine, as before
wholeRun();
L.done();
})().catch(e=>{console.error('74 THREW',e);process.exit(1);});
