// regress/49-home.js  THE HOME SCREEN - the overlay every session starts on, the four tiles that are the whole
// navigation of the app, the Daily 3 / streak cards, the coach line and the foot of the column. Authored
// 2026-09-15 by the test authoring lane (claude/stories/HOME-LANE-2026-09-15.md, US-HM-01 … US-HM-10 / [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
// TC-HM-001 … TC-HM-046).
//
// Every number below was MEASURED on the running build: the committed bundle #398 - 2026-09-15 03:18 ET, and
// re-measured identical on a local build of chess.jsx at commit fdb8c0b (stamp #921). Nothing here is inferred
// from source; where a line cites chess.jsx it is citing the REASON for a number, never the evidence for it.
//
// NUMBERING. 46 is the highest number in gates/regress on fdb8c0b, so 47 and 48 LOOK free and are NOT: the Menu
// lane published gates/regress/47-menu.js on 2026-09-15 01:50 ET and the Lesson lane published
// gates/regress/48-lesson-flow.js at 08:06 ET (docs/menu-lane and docs/lesson-lane in the tracker artifact).
// Neither has been pasted yet, so neither appears in a fresh clone. This file is 49 so that all three can land
// without any of them being renumbered - the clean-up 46-play.js records having had to do after the fact.
// gates.sh runs gates/regress/*.js in NAME order, so the number is ordering only.
//
// WHY THIS FILE EXISTS. Home is the screen the app boots on and the ONLY route to Discover, Puzzles, Review and
// Play - four tiles that are the entire navigation of the product. One gate touches this screen today:
// 42-home-devrow.js, and it guards the two 34x34 DEV buttons (🎬 and 💬) and nothing else. Grepped on fdb8c0b:
// `tile-ic-learn`, `tile-ic-puzzle`, `tile-ic-analyze`, `tile-ic-play`, `home-menu` and `home-look` appear in NO
// gate in gates/regress/. So the four primary navigation targets, the menu button, the Daily 3 card, the streak
// card, the goal bar and the coach line were all unguarded, while the two developer buttons beside them had a
// gate of their own. A regression that dropped a tile, swapped two of them, or stranded the bottom row would
// have reached Kunal's phone with the suite green.
//
// WHAT IT GUARDS
//   US-HM-01  the Home overlay is a fixed, self-scrolling layer whose column is min(vw-36, 420) wide, and
//             NOTHING escapes it sideways at any width
//   US-HM-02  the card set and its ORDER on a fresh store - intro, Daily 3, NEW HERE, tiles, coach line, look
//             row, dev row, build stamp - asserted as an exact signature, so a card that appears or disappears
//             is a red line rather than a silent change of screen
//   US-HM-03  four tiles, their labels, their subtitles, their 84x84 icon boxes and their #366 ink scales,
//             measured BEFORE any tap
//   US-HM-04  every tile is reachable and hit-testable, including the bottom row at 320x568 where it is 88px
//             below the fold at rest
//   US-HM-05  each tile opens ITS screen and Home comes down with it
//   US-HM-06  the ☰ and the 👋 open the menu sheet and the account sheet OVER Home, without dismounting it
//   [#550 jobs/build-home-one-today-card, Kunal's Desk yes to bench-home-one-today-card + orchestratorRuling_2026_11_07: US-HM-07's streak
//   card (the streak, points and goal 1/5 strip) and US-HM-08's Daily 3 card are ONE Today card now - 'Today n of 3' with the streak on it and Next. Block E
//   asserts the strip ABSENT on every store and the Today card's words; block G drives three store shapes. Proposal measurements:
//   claude/agents/BENCHMARK-HOME-2026-09-18.md. The two lines below are kept as the history of what these stories said.]
//   US-HM-07  the streak card: it is absent on a fresh store, present once anything is earned, and its three
//             chips and goal bar read the stored numbers
//   US-HM-08  the Daily 3 card: three dots, ticked from ct_daily3, and "Continue: <lesson>" from ct_lastlesson
//   US-HM-09  the coach line is one row of three spans and it changes to the at-risk wording when the streak is
//             at risk
//   US-HM-10  the foot of the column - the look row, the dev row and the build stamp - is reachable
//
// PINNED, NOT SELF-COMPARED - the #381 rule that 10-gameover.js, 46-play.js and 39-pz-streak.js were all fixed
// for. A screen compared only against itself is true of a screen that has been wrong since before its first
// sample. If a deliberate change moves one of these numbers, move it HERE with the change; never re-pin it to
// whatever the build now happens to produce. NC2 below is the proof this matters on THIS screen.
//
// THE FIVE MEASUREMENT RULES, AND WHERE EACH ONE BITES HERE
//  1. #root carries overflow-y:auto BY DESIGN (index.html: "The app scrolls inside here if its content ever
//     overflows - the page never does"), so document.scrollingElement NEVER scrolls in this app. Nothing in this
//     file reads docScrollY to conclude anything. Measured and recorded so the next author does not have to
//     rediscover it: at 320x568 L.over() reads over:0 and docScroll:0 WHILE the Home overlay still has 304px of
//     travel in it. A check that read the document would call the bottom half of this screen - the Review tile,
//     the Play tile, the look row, the build stamp - unreachable. That is the exact shape of the two false P0s.
//     Reach is measured by finding the USER-scrollable ancestor, scrolling IT, re-reading the rect, and then
//     hit-testing with document.elementFromPoint at the centre of the visible area.
//  2. getBoundingClientRect() includes CSS transforms. Nothing on Home is transformed today and no piece box is
//     measured anywhere in this file; the tiles are plain buttons and the icons are <span data-ct="tile-ic-*">.
//  3. locator.click() auto-scrolls its target into view, so a control a thumb cannot reach passes for the
//     harness. EVERY tile rect in block B is taken before anything on this screen is tapped, and every drive tap
//     in this file is either an in-page el.click() (honest about being programmatic) or a raw mouse.click at a
//     rect measured first.
//  4. L.over() walks only the STATIC children of #root and is therefore blind to position:fixed - and the whole
//     Home screen IS one (chess.jsx:4312, zIndex 500). So over() <= 0 proves NOTHING about this screen, and a
//     gate built on it would be measuring the DISCOVER screen rendered underneath. TC-HM-005 asserts that
//     blindness out loud rather than leaving it as a trap: over() reads 0 at all four geometries while the
//     overlay's own travel is 304 / 142 / 13 / 0.
//  5. The bundle stamp is printed by lib.js on every launch and read back with b.stamp() in block A. If a run's
//     output does not name the bundle it measured, the numbers in it are not evidence.
//
// AND A SIXTH, SPECIFIC TO THIS SCREEN AND NEW: THE DISCOVER SCREEN IS IN THE DOM UNDERNEATH. Home is an overlay
// drawn over Discover, so Discover's own ☰ and its four group cards are live DOM nodes at every moment Home is
// up. Measured at 375x730: two buttons whose text is exactly "☰" - the Home one at 259,14 (46x46) and Discover's
// at 334,4 (38x30) - and lib's tapText()/drive tapBtn() both choose the SMALLEST matching element, which is
// Discover's. A gate that addresses anything on Home by rendered text alone will sooner or later tap a control
// the user cannot see or reach. Everything in this file is therefore scoped inside the overlay or addressed by
// data-ct, and TC-HM-008 asserts the hit test both ways round.
//
// NEGATIVE CONTROLS - SIX, ALL RUN, because a green that has never been disproved is worth nothing and two gates
// in this repo were caught passing their own breakage on 2026-09-14. Each is a one-line edit to a SCRATCH copy
// of chess.jsx, built to a trial bundle OUTSIDE the repo with CT_OUT and served through CT_APP; chess.jsx was
// restored and md5-verified after every build and the repo is untouched. BASELINE BOTH WAYS: 158 pass / 0 fail
// on the committed #398 AND on a #921 built from chess.jsx at fdb8c0b. Runtime 1m46s over four geometries.
// Results below are the runs against THIS file, not against a draft of it.
//   NC1  the Home overlay  overflowY:'auto' -> 'hidden'   (chess.jsx:4312)
//        -> blocks A,B,C: 85 pass, 11 fail. THIS IS THE ONE THAT MATTERS, and it discriminates in the right
//           direction. Every AT-REST number stays byte-identical: TC-HM-004 (872px of content, 304px of travel),
//           TC-HM-008 (every card's top and height) and TC-HM-016 (every tile's rect) stay GREEN at all four
//           geometries, because scrollHeight does not care whether the box can scroll. Only the REACH assertions
//           move, to onScreen:false and hit:false - TC-HM-001 at all four, TC-HM-019/020/021 at the two
//           geometries where the foot of the column is genuinely off screen, and TC-HM-018 at 320x568 ONLY.
//           That last one is worth saying out loud rather than counting as coverage: at 375x730 and above all
//           four tiles are already on screen at rest, so the tile-reach claim is VACUOUS there and stays green
//           on a build with no scroller at all. A reachability assertion is only a test where something is
//           genuinely out of reach. This is the proof the gate tests reachability and not position.
//   NC2  the tile icon box  84*(hbig?1.32:(hLand?1.74:1)) -> 70*(...)   (chess.jsx:4374)
//        -> blocks A,B: 65 pass, 15 fail, and it is the #381 lesson on this screen. TC-HM-014 goes first
//           (70x70 against 84x84, all four geometries) - and then the whole column goes with it: the tiles lose
//           28px of height, so the coach line moves 656 -> 628, the dev row 795 -> 767, the build stamp
//           839 -> 811 and the overlay's scrollHeight 872 -> 844. TC-HM-008 red at all four and TC-HM-004 at
//           three (at 430x932 the content is shorter than the screen either way, so scrollHeight is the
//           viewport on both bundles and that one is correctly unmoved). 14px off an icon silently reflows
//           every card beneath it, and nothing that compared this screen with itself would have noticed.
//   NC3  the NEW HERE guard  const isNew=!(pzXP>0||…) -> const isNew=true   (chess.jsx:4324)
//        -> block E: 32 pass, 2 fail. Only TC-HM-037, the EARNED signature, at both geometries. The fresh-store
//           block stays green throughout and correctly so: on a fresh store the card is supposed to be there,
//           so that half of the claim is vacuous under this control.
//   NC4  the goal bar  const _pct=Math.max(0,Math.min(1,_cnt/DAILY_GOAL)) -> const _pct=1   (chess.jsx:4323)
//        -> block E: 32 pass, 2 fail. Only TC-HM-040 - the 40% assertion - at both geometries. TC-HM-041, the
//           100%-and-green one, stays GREEN, which is exactly why TC-HM-040 exists: a bar pinned only at its
//           full value passes on a bar that is always full.
//   NC5  the tiles array: the Review and Play entries swapped   (chess.jsx:4350-4351)
//        -> block B: 24 pass, 12 fail. TC-HM-012 (order), TC-HM-013 (subtitles) and TC-HM-016 (the pinned
//           rects), at all four geometries. TC-HM-011 (arity) and TC-HM-015 (ink) stay green and should: the
//           count is unchanged and each ink scale travels with its own glyph.
//           AND THIS CONTROL CAUGHT A DEFECT IN THIS GATE, which is the reason to run controls at all. The
//           first version of TILES() mapped over a hardcoded ['learn','puzzle','analyze','play'] and looked
//           each tile up by its hook, so TC-HM-012's claim "in that DOM ORDER" was IMPOSED BY THE HELPER and
//           NC5 left it green - only the pinned rects moved. A helper that sorts its own input cannot test
//           order. It now walks document.querySelectorAll('[data-ct^="tile-ic-"]') in document order.
//   NC6  THE FIX, RUN AS A CONTROL. _newhere  onClick={()=>selectOpening(start)}
//                                          -> onClick={()=>{setHomeScreen(false);selectOpening(start);}}
//        -> block F: 7 pass, 2 fail. ONLY TC-HM-050, at both geometries. This is deliberate: TC-HM-050 is the
//           defect's own tripwire. When the build session fixes the NEW HERE handler, that one line goes red,
//           and that red IS the confirmation the fix landed. Flip it then; do not flip it before.
//
// RUNTIME 1m46s at four geometries, thirty browser launches, well inside gates.sh's 900s per-gate timeout.
// CT_HM_BLOCKS=A,B runs a subset; see the note above L.run(). No engine runs on this screen, so there is no
// Stockfish allowance here and zero app errors means zero.
// ── LANDED IN THE REPO AT #411, AND WHAT WAS RE-MEASURED RATHER THAN CITED ───────────────────────────────────
// This file was published COMPLETE in the authoring lane's document (tracker artifact, docs/home-lane, "The
// gate, in full - paste as-is. 158 pass / 0 fail, four geometries") on 2026-09-15 against bundle #398, and sat
// outside git for twelve builds - which is flag standing-a-c2-gates-claimed-not-in-git, and the reason a fresh
// clone did not have it. Pasted here unchanged. Two things were then checked in THIS repo, because a claim
// carried in a document is not evidence in a suite:
//
//   THE BASELINE STILL HOLDS. 158 pass / 0 fail on #410 (app.js md5 b08736511d71), twelve builds after the run
//   that authored it. Nothing on Home has moved since #398.
//
//   ONE OF ITS SIX CONTROLS WAS RE-RUN HERE, NOT TAKEN ON TRUST - NC2, the tile icon box 84 -> 70, built as a
//   one-line trial bundle (md5 cfe6b6e31f65 via CT_OUT, chess.jsx md5-verified restored to
//   3832598c243fee38793f1487319996d5 after). It bites, and it bites harder than the document says: 27 red on
//   the full gate, across exactly the families the document names - TC-HM-014 x4 (the icon box itself),
//   TC-HM-016 x4 (every tile's rect), TC-HM-008 x4 (every card's top), TC-HM-004 x3 (the column's height and
//   travel, correctly NOT at 430x932, where the content is shorter than the screen either way) and the reach
//   assertions at 320x568.
//   THE DOCUMENT RECORDS "15 red", AND THAT NUMBER IS A SUBSET RUN. Measured: `CT_HM_BLOCKS=A,B` gives exactly
//   15 red on the same bundle (and 80/0 on the shipped one), so the published count was taken with the run
//   restricted to two blocks and printed as a bare number. Same family as the thin-gatelog finding at #405 and
//   gate 47's wrong control line numbers at #399: a recorded control result is only as good as the SCOPE it
//   names, and this one did not name it. NC1 and NC3..NC6 remain the lane's recorded results, re-run by nobody
//   here - said plainly rather than counted as coverage.
//
// ── ALL SIX RECORDED CONTROLS, RE-RUN HERE AT #412 EXCEPT ONE, AND TWO OF THE SIX COUNTS ARE SUBSET RUNS ─────
// #411 pasted this file and re-ran ONE control. #412 re-ran four more, each as a one-line trial bundle via
// CT_OUT with chess.jsx md5-verified restored to 3832598c243fee38793f1487319996d5 after every build. The point
// was not to doubt the lane's work - it is to make its numbers reproducible, because a count with no scope
// cannot be checked by the next reader. Baseline throughout: 158 pass / 0 fail.
//
//   NC1  the Home overlay overflowY:'auto' -> 'hidden'        (md5 d78e49194100)
//        -> 11 red, THE DOCUMENT'S NUMBER TO THE LINE, and its named assertions exactly: TC-HM-001 x4 and
//           TC-HM-019/020/021 at 375x730 and 320x568, plus TC-HM-018 at 320x568 ONLY. Its own note is right
//           that at 375 and above all four tiles are on screen at rest, so that claim is vacuous there and
//           stays green on a build with no scroller at all - the document says so itself, which is the
//           opposite of the problem below.
//   NC3  const isNew=!(pzXP>0||...) -> const isNew=true       (md5 7fb8444a035e)  -> 2 red, TC-HM-037 x2. Exact.
//   NC4  the goal bar _pct -> 1                               (md5 9fe911030890)  -> 2 red, TC-HM-040 x2. Exact,
//        and TC-HM-041 (the 100%-and-green one) stays GREEN exactly as the document predicts: a bar pinned only
//        at its full value passes on a bar that is always full, which is why TC-HM-040 exists.
//   NC5  the tiles array, Review and Play swapped             (md5 41fcb9bc4146)
//        -> 14 red on the full gate where THE DOCUMENT RECORDS 12. Measured: CT_HM_BLOCKS=B gives exactly 12,
//           so that count is a block-B-only run. The two the subset hides are TC-HM-025 and TC-HM-026 in block
//           D - "the analyze tile opens Game review AND Home comes down with it" and the same for play - which
//           are the assertions that most directly prove the swap happened, because after it the analyze tile
//           opens Play. So the subset did not merely undercount; it dropped the most on-point failures.
//   NC2  the tile icon box 84 -> 70 (re-run at #411)          -> 27 red on the full gate where the document
//        records 15, and CT_HM_BLOCKS=A,B gives exactly 15. Same shape as NC5.
//   NC6  NOT RE-RUN, and said so rather than counted: it reverts a shipped fix to trip its own tripwire
//        (TC-HM-050), and its 2-red claim is the narrowest of the six. The lane's recorded result stands.
//
// SO: FOUR OF THE FIVE COUNTS CHECKED REPRODUCE, AND TWO OF THEM WERE TAKEN AT A SCOPE THE DOCUMENT DOES NOT
// NAME. NC1, NC3 and NC4 are exact and their own notes even name their vacuities. NC2 and NC5 are correct
// numbers for a restricted run, printed as bare counts that read as the whole gate. The gate is sound either
// way - it goes red on all five breakages - and what was unfalsifiable was the RECORD, not the coverage.
//
// ── CONTROL-RECORD lines for gates/control-audit.js (#418). Converted from this gate's own control block
// WITHOUT re-running anything, which is legitimate only because that block was itself re-run and corrected
// at #412 - the pass that found two of its six published counts were SUBSET runs. Those two are recorded
// here under their real scopes rather than as full-scope numbers, which is exactly what the field is for.
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=158 red=11 scope=full how=Home overlay overflowY auto->hidden, trial md5 d78e49194100
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=158 red=2 scope=full how=NEW HERE guard isNew forced true, trial md5 7fb8444a035e
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=158 red=2 scope=full how=goal bar _pct forced to 1, trial md5 9fe911030890
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=158 red=14 scope=full how=tiles array Review and Play swapped, trial md5 41fcb9bc4146
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=158 red=27 scope=full how=tile icon box 84->70, trial md5 cfe6b6e31f65
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=15 red=15 scope=blocks:A,B how=tile icon box 84->70 with CT_HM_BLOCKS=A,B - the published 15 that the full gate gives as 27
// CONTROL-RECORD: 08d8cb0 2026-09-17 total=12 red=12 scope=blocks:B how=Review and Play swapped with CT_HM_BLOCKS=B - the published 12 that the full gate gives as 14
// CONTROL-RECORD: ce18e3f 2026-11-06 total=106 red=6 scope=blocks:E,F how=4471c98's tree (trial e824097dfb8e), where opening the lesson retired the NEW HERE card - TC-HM-055 opened-a-lesson and both TC-HM-056 card lines red at se and kunal730 [#549 item (22) A2-R1 fix]
// CONTROL-RECORD: ce18e3f 2026-11-06 total=106 red=4 scope=blocks:E,F how=a trial whose walkthrough-end record never fires (md5 6bad0aa116d5) - both TC-HM-054 retired lines red at se and kunal730 [#549 item (22) A2-R1 fix]
// CONTROL-RECORD: e5435040 2026-11-24 total=523 red=29 scope=trial:594085a5eebf how=475be0b8's bundle, before #553 Q13's fit and spread - the re-pinned Home layout lines (TC-HM-004/008/014/016/019-021/034/036/038) red at se, kunal730, 390 and 430 [#553 B2]
// CONTROL-RECORD: ddb7ac8 2026-11-11 total=53 red=4 scope=trial:d367ca5603b2 how=#550 answer a31 (block E): the tree before the Daily 3 header's new words ('keep the streak alive') - TC-HM-033 and TC-HM-042 red at se and kunal730; block E's other 49 green
// CONTROL-RECORD: 848b723 2026-11-06 total=116 red=1 scope=blocks:G how=setHomeScreen(false) removed from the streak card's goPz (trial 3bd111b9c0c2, CT_HM_GEOS=kunal730) - only kunal730/earned [streak] TC-HM-051c red; good trial 51869799ba22 116/0 [#549 item (89)]
// CONTROL-RECORD: 4471c98 2026-11-06 total=94 red=10 scope=blocks:E,F how=the #549 base bundle before item (22) (md5 a19136012900): NEW HERE isNew read only pzXP and ct_train, card copy promised a win; the ten FAILs are exactly TC-HM-054 x2 and TC-HM-055 x8
// CONTROL-RECORD: e4a169a 2026-11-12 total=435 red=45 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: se: TC-HM-004 the column is 745px of content in a 568px screen, so the
// CONTROL-RECORD: 97647a6 2026-11-14 total=505 red=88 scope=full how=#550 one Today card (jobs/build-home-one-today-card): the re-pinned gate run on the tree WITHOUT the card (29bb4ce, trial d61a28998af1: the 1/5 strip and the Daily 3 card) - red in every re-pinned family: TC-HM-004/007/008/016/019-021 (signature, card and tile positions), TC-HM-031/040/041 (the strip off Home), 032/033/037-039/042-045 (the card's words and counts), 047/048/050c (taps), 051a/051b (rosters, three store shapes), 054-056; the card's tree (trial ce5b699a5bf4) 523/0
// CONTROL-RECORD: 8b13567 2026-11-19 total=47 red=3 scope=blocks:B how=batch 13 wording check TXT-32, the re-pinned TC-HM-013 on the tree before the change (589563c built as trial fcc6f271332f, CT_HM_BLOCKS=B): Discover's caption reads 'Openings & endgames' at every width, so TC-HM-013 is red at kunal730, 390 and 430 and green at se; on trial e80b12b1b130 the full gate reads 523 pass 0 fail
// CONTROL-RECORD: eb549465 2026-11-25 total=404 red=17 scope=blocks:E,F,G how=#553 B1 (jobs/gate-49-goes-red-on-hm-042-to-051-when-a-run-crosses-utc-midnight-2026-11-25), the midnight control: TODAY'S gate (23c3d5d2's 49-home.js, its one change being TODAY/YDAY read from CT_HM_NOW) run with CT_HM_NOW=2026-11-24T23:59:50Z on bundle 38efeff179d8 at 06:02Z on 25 Nov - a seed read before midnight, pages after it: red on TC-HM-042 x2, 043 x2, 045 x2, 047, 051c x4, 051d x6 - the defect B2 saw on 24 Nov
// CONTROL-RECORD: eb549465 2026-11-25 total=406 red=0 scope=blocks:E,F,G how=#553 B1, the same control on the FIXED gate (one clock reading, every page's Date pinned to noon of its day): green, 404 + the two new TC-HM-042 PRECONDITION lines (se, kunal730), bundle 38efeff179d8, 06:20Z-06:33Z
// CONTROL-RECORD: 600bb617 2026-11-25 total=47 red=4 scope=blocks:B how=#553 card 92: the re-pinned TC-HM-015 (Play ink 1.11, the pawn) on the tree with Classic's crown back (pairs break classic-play-crown-again, bundle f70fe27a72ab, CT_HM_BLOCKS=B): TC-HM-015 red at se, kunal730, 390 and 430, every other line green; the real tree 47/0 (bundle 2f9b9a5b811d)
// CONTROL-RECORD: 3a602e4b 2026-11-26 total=525 red=7 scope=trial:1c4f8feeeaa4 how=#553 B2, gate 141 TC-R217d: the re-pinned se and kunal730 layout lines on 179f48cd's bundle (the build stamp's phone margin still 7) - TC-HM-004 and TC-HM-021 red at se, TC-HM-008/016/019/020/021 at kunal730; the fix (trial c3f8bb7f3750) 525/0
// CONTROL-RECORD: a685175e 2026-12-08 total=47 red=4 scope=env:CT_HM_BLOCKS=B how=on trial bundle ff92142fd2a5, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/home-spread-down-to-the-tab-bar-with-a-board-and-play-sign-as-the-play-icon-2026-11-18--card92-classic-pawn.json, run at base 15c04624; the real tree bundle af6b9c4cee83 passed every checked line): break classic-play-crown-again, Classic's Play tile shows the crown again, the icon he said to replace - red: TC-HM-015
// CONTROL-RECORD (B1 #553), not a control: the fixed gate whole, no CT_HM_NOW, bundle 38efeff179d8, 06:33Z-06:46Z: 525 pass 0 fail (the register's 523 + the two PRECONDITION lines)
'use strict';
const L=require('../lib');
const H=require('../drive/home');
// ── TWO OF THIS GATE'S BROWSERS ARE DRIVEN AT A TIME [batch 18 QA3, #557; jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18] ──
// 556g read this gate at 713 s of the suite's 900, 758 on a loaded machine. No engine runs on this screen: the time is browsers launched one
// after another, each driven through fixed settles with the machine idle. No settle is shortened and no launch is merged with another. Each
// block below (per geometry where it loops over geometries) is put on a stage two wide (gates/drive/stage.js), in the order the blocks always
// ran in, and two are driven at a time, each in its own browser with its own store, through the steps and settles it always had. A block's
// lines are the lines it always printed; lines of two blocks interleave in the log and each names its geometry or its case, as before.
// What changed in this file is the first line of each block (it is a function now) and the line after its last (it is put on the stage);
// no L.say line is changed, added or removed. CT_STAGE_SERIAL=1 drives them one at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
const LD=require('../drive/lesson');   // #549 item (22) A2-R1: TC-HM-054 plays the walkthrough to its end

// ── the screen under test ────────────────────────────────────────────────────────────────────────────────
// The Home overlay has no data-ct of its own (chess.jsx:4312). position:fixed + zIndex 500 is its unique mark,
// and it is the same identification gates/drive/home.js uses, kept identical on purpose so the two cannot drift.
const HOME=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;
  const st=getComputedStyle(ov),r=ov.getBoundingClientRect();
  const col=[...ov.children].find(x=>x.tagName==='DIV'&&/max-width/.test(x.getAttribute('style')||''));
  return {pos:st.position,z:ov.style.zIndex,overflowY:st.overflowY,
    x:r1(r.left),y:r1(r.top),w:r1(r.width),h:r1(r.height),
    sh:ov.scrollHeight,ch:ov.clientHeight,travel:ov.scrollHeight-ov.clientHeight,
    colW:col?r1(col.getBoundingClientRect().width):null,nkids:col?col.children.length:null,
    vw:innerWidth,vh:innerHeight,
    docScrollY:Math.round(scrollY),                                      // rule 1: recorded, never concluded from
    docScroll:document.documentElement.scrollHeight-document.documentElement.clientHeight,
    docScrollW:document.documentElement.scrollWidth};});

// The column's direct children, in paint order, as a SIGNATURE. This is the assertion that makes a card
// appearing or disappearing a red line: three blocks in this screen's source (_risk, _coach, _continue) are
// computed and never rendered, so "eight children, these eight" is the only thing that would notice one of them
// being wired back in - or a fifth card being wired in beside them.
const CARDS=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;
  const col=[...ov.children].find(x=>x.tagName==='DIV'&&/max-width/.test(x.getAttribute('style')||''));
  if(!col)return null;
  const id=(k)=>{const t=(k.innerText||'').replace(/\s+/g,' ').trim();
    if(/^🔥 .*\bToday [0-3] of 3\b/.test(t))return 'today';           // #550 the one Today card, found by its WORDS: data-ct="home-today" arrived with it
    if(k.tagName==='BUTTON'&&/^NEW HERE/.test(t))return 'newhere';       // #557 the same for the New here card: batch 18 PL10 gave it a hook (home-newhere, for the phone fit), and by its hook 20 lines here no longer knew it
    if(k.getAttribute('data-ct'))return k.getAttribute('data-ct');
    if(!t)return 'intro';                                                // the animated title block: no text at all
    if(/^🔥 /.test(t))return 'streak';
    if(/^Daily 3/.test(t))return 'daily3';
    if(/^NEW HERE/.test(t))return 'newhere';
    if(/Discover/.test(t)&&/Puzzles/.test(t)&&/Review/.test(t)&&/Play/.test(t))return 'tiles';
    if(/^Colou?rs & pieces/.test(t)||k.querySelector('[data-ct="home-look"]'))return 'lookrow';   // #550 AUD-H01: the look button reads its theme name now; found by its hook. Before the coach line [batch 18 WB6]: where that line has no room this row begins with the Coach button
    if(/^(🎓|⚠️)/.test(t))return 'coachline';
    return 'UNKNOWN:'+t.slice(0,28);};
  return [...col.children].map(k=>{const r=k.getBoundingClientRect();
    return {id:id(k),tag:k.tagName.toLowerCase(),y:r1(r.top),h:r1(r.height),w:r1(r.width)};});});

// THE MEASUREMENT (rule 1's second half). USER-scrollable ancestors only - computed overflow auto|scroll AND
// real room to move - the scroll is actually PERFORMED, the rect re-read, the centre of the VISIBLE area
// hit-tested, and every scroll position put back so the next measurement starts from rest. Never
// scrollIntoView(): script can scroll an overflow:hidden box and a finger cannot, which is the fault
// 40-reachability.js's own first version had.
const REACH=(b,sel)=>b.page.evaluate((s)=>{
  const r1=(n)=>Math.round(n*10)/10;
  const el=s[0]==='#'?(()=>{const ic=document.querySelector('[data-ct="tile-ic-'+s.slice(1)+'"]');return ic?ic.closest('button'):null;})()
                     :document.querySelector(s);
  if(!el)return {found:false};
  const r0=el.getBoundingClientRect();
  const scs=[];let p=el.parentElement;
  while(p&&p!==document.documentElement){const st=getComputedStyle(p);
    if(/auto|scroll/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+1)scs.push({el:p,was:p.scrollTop});
    p=p.parentElement;}
  for(let pass=0;pass<2;pass++)for(let i=scs.length-1;i>=0;i--){
    const q=scs[i].el,pr=q.getBoundingClientRect(),er=el.getBoundingClientRect();
    q.scrollTop=Math.max(0,Math.min(q.scrollHeight-q.clientHeight,q.scrollTop+(er.bottom-pr.bottom)+8));}
  const r=el.getBoundingClientRect();
  const hx=Math.round(r.left+r.width/2),hy=Math.round((Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2);
  const hit=document.elementFromPoint(hx,hy);
  const out={found:true,scrollers:scs.length,
    restTop:r1(r0.top),restBottom:r1(r0.bottom),restOn:r0.top>=-0.5&&r0.bottom<=innerHeight+0.5,
    top:r1(r.top),bottom:r1(r.bottom),onScreen:r.top>=-0.5&&r.bottom<=innerHeight+0.5,
    hit:!!(hit&&(hit===el||el.contains(hit))),
    hitWas:hit?(hit.tagName.toLowerCase()+(hit.getAttribute('data-ct')?'['+hit.getAttribute('data-ct')+']':'')):null,
    vh:innerHeight};
  scs.forEach(s2=>{s2.el.scrollTop=s2.was;});
  return out;},sel);

// The four tiles, addressed by their icon hooks (chess.jsx:4374, data-ct={'tile-ic-'+k}) rather than by text,
// so the group cards on the Discover screen UNDER the overlay cannot be picked up by mistake. data-ink is the
// #366 y3b ink-match scale the app computes per glyph on this device; it is pinned because it is the only
// number that says the icon was measured rather than guessed.
// WALKED IN DOCUMENT ORDER, not fetched key by key. The first version of this helper mapped over a hardcoded
// ['learn','puzzle','analyze','play'] and looked each one up by its hook - which meant TC-HM-012's claim "in
// that DOM ORDER" was imposed by the helper rather than measured, and NC5 (Review and Play swapped in the
// source) left it GREEN while only the pinned rects moved. A helper that sorts its own input cannot test order.
const TILES=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  return [...document.querySelectorAll('[data-ct^="tile-ic-"]')].map(ic=>{
    const k=ic.getAttribute('data-ct').replace('tile-ic-','');
    const btn=ic.closest('button'),box=ic.parentElement;
    if(!btn)return {k,found:false};
    const r=btn.getBoundingClientRect(),br=box.getBoundingClientRect();
    const lines=(btn.innerText||'').trim().split('\n').map(x=>x.trim()).filter(Boolean);
    return {k,found:true,glyph:(ic.innerText||'').trim(),ink:ic.getAttribute('data-ink'),pic:((box.querySelector('img[data-cv]')||{}).complete&&box.querySelector('img[data-cv]').naturalWidth>0)?box.querySelector('img[data-cv]').getAttribute('data-cv'):'',
      label:lines[1]||'',sub:lines[2]||'',
      x:r1(r.left),y:r1(r.top),w:r1(r.width),h:r1(r.height),right:r1(r.right),bottom:r1(r.bottom),
      boxW:r1(br.width),boxH:r1(br.height)};});});
const KS=['learn','puzzle','analyze','play'];

// Everything inside the overlay that escapes the viewport sideways. Nothing on Home scrolls horizontally on
// purpose, so unlike gate 45 there is no scroller exemption here: any element past an edge is a finding.
// Vertical spill inside the overlay's own scroller is fine and is what block C measures; horizontal spill past
// the viewport cannot be recovered on a phone (flag sweep372-other-lines-320).
const HSPILL=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;const vw=innerWidth,bad=[];
  for(const e of ov.querySelectorAll('*')){
    const st=getComputedStyle(e);if(st.display==='none'||st.visibility==='hidden')continue;
    const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;
    if(r.right>vw+0.5||r.left<-0.5)bad.push({t:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,26),l:r1(r.left),r:r1(r.right)});}
  return {vw,scrollW:document.documentElement.scrollWidth,bad:bad.slice(0,5)};});

// The three blocks this screen's source built and never painted, until batch 18 took them out. Each is looked for by a mark that belongs to
// IT and to nothing else on the screen, because the coach line carries wording close to two of them:
//   _risk      the banner with the 30px 🔥, the "<n>-day streak at risk" heading and its own ✕ Dismiss button. OUT OF THE CODE since batch 18 HM20: it was assigned and read nowhere.
//              Its three marks are still looked for, so it cannot come back unseen beside the coach line that says it (TC-HM-045).
//   (the next two are out of the code as well since batch 18 LY35, third part; the marks are looked for so neither comes back unseen)
//   _coach     the "YOUR COACH" card with the Coach avatar and the PRO 🔒 pill
//   _continue  the card headed "CONTINUE" with the last lesson's name and a ›
const DEAD=(b)=>b.page.evaluate(()=>{
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;const t=ov.innerText||'';
  const col=[...ov.children].find(x=>x.tagName==='DIV'&&/max-width/.test(x.getAttribute('style')||''));
  return {riskHeading:/\d+-day streak at risk/.test(t),
    riskBody:/Do one lesson or puzzle today to keep it going/.test(t),
    riskDismiss:!!ov.querySelector('button[aria-label="Dismiss"]'),
    yourCoach:/(^|\n)[ \t]*YOUR COACH[ \t]*(\n|$)/i.test(t),   // #557: the never-drawn card's heading is the two words alone on their line. Since batch 18 HM18 the coach line that IS drawn reads "Your coach: today's plan", and the bare two words anywhere took that line for the card (red at four sizes on c3d44714)
    continueCard:!!(col&&[...col.children].some(k=>/^CONTINUE$/i.test(((k.innerText||'').trim().split('\n')[0])||'')))};});

// #550 jobs/build-home-one-today-card: THE 1/5 STRIP LEAVES HOME. It is looked for two ways, so a strip that loses its title, or a
// title-less re-wording of it, is still seen: its title "Today's progress", and its WORDS anywhere in the overlay - a number over the
// five-a-day goal ('2/5') or an XP figure. XP stays on the Puzzles roadmap header (TC-HM-047), never on Home; the five-a-day goal stood there too
// until batch 18 PZ16 (his answer A to question 270, one daily goal), which took it off every screen (gate 499).
const STREAK=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;
  const otext=(ov.innerText||'').replace(/\s+/g,' ');
  const words={fiveGoal:/\b\d+ ?\/ ?5\b/.test(otext),xp:/\bXP\b|⭐ ?\d+ points/.test(otext),ofThree:(otext.match(/\bToday [0-3] of 3\b/g)||[]).length};
  const card=[...ov.querySelectorAll('div')].find(x=>x.getAttribute('title')==="Today's progress");
  if(!card)return {present:false,words};
  const r=card.getBoundingClientRect();
  const chips=[...card.children].filter(c=>/^1( 1 0%)?$/.test(c.style.flex||'')).map(c=>(c.innerText||'').replace(/\s+/g,' ').trim());
  const outer=[...card.querySelectorAll('div')].find(d=>d.style.height==='4px');
  return {present:true,words,y:r1(r.top),h:r1(r.height),w:r1(r.width),chips,
    bar:outer&&outer.firstElementChild?{fill:outer.firstElementChild.style.width,bg:outer.firstElementChild.style.background}:null};});

// #550 THE ONE TODAY CARD (was the Daily 3 card): found by its WORDS ('Today n of 3'), never by the data-ct="home-today" hook that
// arrived in the same build. Rows read by position: row 1 is the streak and the count, row 2 the three dots and Next, row 3 the a31 line.
const DAILY3=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;
  const btns=[...ov.querySelectorAll('button')].filter(x=>/\bToday [0-3] of 3\b/.test((x.innerText||'').replace(/\s+/g,' ')));
  if(btns.length!==1)return btns.length?{many:btns.length}:null;const btn=btns[0];const r=btn.getBoundingClientRect();
  const dots=[...btn.querySelectorAll('span')].filter(s=>s.style.width==='18px'&&s.style.height==='18px');
  const rows=[...btn.children].map(c=>[...c.children].map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()));
  const T=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();
  return {y:r1(r.top),h:r1(r.height),w:r1(r.width),nrows:btn.children.length,
    head:rows[0]?rows[0][0]:null,count:rows[0]?rows[0][1]:null,next:rows[1]?rows[1][rows[1].length-1]:null,
    sub:btn.children[2]?T(btn.children[2]):null,
    full:(btn.innerText||'').replace(/\s+/g,' ').trim(),
    n:dots.length,marks:dots.map(s=>(s.innerText||'').trim()),
    labels:dots.map(s=>s.nextElementSibling?(s.nextElementSibling.innerText||'').trim():null)};});

// The coach line: one row of exactly three spans - the glyph, the message, and the affordance word. Asserted as
// a shape plus the affordance; its words are a line of their own (TC-HM-035). RE-KEYED [batch 18 HM18, jobs/homes-coach-line-says-what-it-opens-2026-12-23]:
// the line says what it opens, "Your coach: today's plan", on every store and at every strength. Until then it was the coach's recommendation of the day,
// which came from the lesson library, so only its new-user form was pinned.
const COACHLINE=(b)=>b.page.evaluate(()=>{
  const r1=(n)=>Math.round(n*10)/10;
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;
  const el=[...ov.querySelectorAll('button')].find(x=>/^(🎓|⚠️)/.test((x.innerText||'').trim()));
  if(!el)return null;const r=el.getBoundingClientRect();
  const mid=el.children[1];
  return {y:r1(r.top),h:r1(r.height),w:r1(r.width),
    spans:[...el.children].map(s=>(s.innerText||'').trim()),
    sw:mid?mid.scrollWidth:-1,cw:mid?mid.clientWidth:-1};});

// (rule 3) a drive tap inside the overlay: programmatic, deliberately NOT locator.click(), and never evidence of
// reachability - REACH() answers that, and it is asserted separately. Scoped to the overlay so the Discover
// screen underneath cannot be tapped by mistake.
const TAP=async(b,re,wait)=>{const ok=await b.page.evaluate((s)=>{
    const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
    if(!ov)return false;const r=new RegExp(s);
    const el=[...ov.querySelectorAll('button')].find(x=>r.test((x.innerText||'').replace(/\s+/g,' ').trim()));
    if(!el)return false;el.click();return true;},re.source);
  await b.settle(wait==null?900:wait);return ok;};
const TAPTILE=async(b,k,wait)=>{await b.page.evaluate((kk)=>{const ic=document.querySelector('[data-ct="tile-ic-'+kk+'"]');
    if(ic)ic.closest('button').click();},k);await b.settle(wait==null?1200:wait);};
const homeUp=(b)=>b.page.evaluate(()=>!![...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500'));
const rootText=(b)=>b.page.evaluate(()=>(document.getElementById('root').innerText||'').replace(/\s+/g,' ').trim());
const LS=(b,k)=>b.page.evaluate((k)=>{try{return localStorage.getItem(k);}catch(e){return 'THREW';}},k);
// seeded states: launch with a store and go to Home WITHOUT drive/home.js's fresh(), which nulls ct_daily,
// ct_daily3, ct_lastlesson and the puzzle progress - the four keys these blocks are seeding.
const SEEDED=async(b)=>{await b.home();await H.scrollHome(b,'top');await b.settle(250);};
const near=(a,c,tol)=>a!=null&&c!=null&&Math.abs(a-c)<(tol==null?0.6:tol);
const dstr=(d)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
// ONE CLOCK READING, AND EVERY PAGE PINNED TO ITS DAY [#553 B1; jobs/gate-49-goes-red-on-hm-042-to-051-when-a-run-crosses-utc-
// midnight-2026-11-25]. TODAY and YDAY are read ONCE, here, when the gate starts, and the seeded stores carry them; the app reads
// its own 'today' from the page's clock. A run that started at 23:59 and launched its later pages after 00:00 therefore seeded
// yesterday's date into a store the app read as today's, and HM-042..051 went red (seat B2, Tue 24 Nov, on a healthy bundle).
// So every launch in this gate pins the PAGE's clock to the same day: launch() below installs, before the app's first script, a
// Date whose time starts at NOON of TODAY (in the page's own time zone) and runs on in real time from there, so durations and
// timers are unchanged and no page of a run can reach midnight. The assertions are not touched.
// CT_HM_NOW=<ISO time> sets the one reading (a control: CT_HM_NOW=<yesterday>T23:59:50Z is a run whose seed was read before
// midnight and whose pages run after it - red before this pin, green with it). Printed loudly when set.
const NOW0=process.env.CT_HM_NOW?new Date(process.env.CT_HM_NOW):new Date();
if(isNaN(NOW0.getTime()))throw new Error('CT_HM_NOW is not a time: '+process.env.CT_HM_NOW);
const TODAY=dstr(NOW0);
const YDAY=(()=>{const d=new Date(NOW0.getTime());d.setDate(d.getDate()-1);return dstr(d);})();
const PIN_DAY=(a)=>{try{const R=Date;const off=new R(a.y,a.m-1,a.d,12,0,0,0).getTime()-R.now();
  class D extends R{constructor(...x){if(x.length===0)super(R.now()+off);else super(...x);}static now(){return R.now()+off;}}
  D.parse=R.parse;D.UTC=R.UTC;window.Date=D;window.__ctHmDay=a.y+'-'+a.m+'-'+a.d;}catch(e){}};
const launch=async(o)=>{const b=await L.launch(L.geoOpts(o));const [y,m,d]=TODAY.split('-').map(Number);await b.ctx.addInitScript(PIN_DAY,{y,m,d});return b;};

// ── MEASURED, #398 and #921 alike, on a FRESH store ───────────────────────────────────────────────────────
// colW is min(vw-24, 420): the overlay's own 12px side padding (18 until formatting audit FMT-A-08, Kunal's pick 12 Nov), uncapped at every phone width in this set.
// sh is the overlay's scrollHeight. It is the same 872 at 320 and 375 because the tile subtitles wrap at both,
// 857 at 390 where they fit on one line, and equal to the viewport at 430 where the content is shorter than the
// screen and there is nothing to scroll.
// RE-MEASURED AT #547 (item (1)): the build stamp now ends ' (src <12 hex>)', about 51 monospace characters, which
// wraps to a second 13px line in the 284, 339 and 354px columns and fits in the 394px one. So sh and travel rise by
// exactly 13 at se, kunal730 and 390 (885/317, 885/155, 870/26 - measured on trial df679e0fb534) and 430 is unchanged;
// every y above the stamp is unchanged because the stamp is the last line of the column.
// #550 AUD-H01 (answer a18, 'Compact footer and tiles', Kunal on the Desk B10-AUD-H01) RE-PINNED, measured on trial a7022891e79d at all four
// widths: one-line captions and 80pt icons take each tile row from 175 to 153.5 (154.5 at 390, 157.3 at 430), the rows are 12 apart (was 16),
// the look, style, 🎬 and 💬 buttons are ONE 44pt row (the dev row is inside it, so it sits at the look row's y) and the build line is one line
// under it. So the column shrinks 885 -> 745 at se and kunal730 (travel 317 -> 177 and 155 -> 15) and 870 -> 844 at 390, which now fits (travel
// 0). Everything above the tiles is unchanged. The pre-AUD-H01 tables are in this file's history (git log -p).
// RE-PINNED [#553, jobs/home-spread-down-to-the-tab-bar-with-a-board-and-play-sign-as-the-play-icon-2026-11-18, his FB-06 spread and card 86
// pick A; Amber: flags/amber-553-home-phone-fit-and-spread]: Home on a phone is fitted to the window height (scaled to fit, floor 0.85) and
// spreads its free space into the gaps. This gate runs with the developer tools ON, so the column also holds the dev row and the build
// stamp: at se it scales to 0.85 and still scrolls 81px, at kunal730 it scales to about 0.957 and fits, at 390 and 430 it spreads.
// Measured on the trial 12d354e48f34 (the numbers below; the footer row's 44pt controls are drawn at 44/scale, so they stay 44); the pins before were the packed-at-the-top column (sh 761, travel 193 at se).
const M={
  // RE-PINNED AGAIN [#553 B2, gate 26 TC-INV-01b's fallout; same amber]: the coach line is 44pt on a phone at every Home scale now (minHeight
  // 44/scale; it was 39 at full size and 33.3 at se's 0.85), so everything under it moved; measured on trial 9ae5c2387332 (the scale solved with the coach line and the footer row both held at 44).
  // RE-PINNED [#553 B2, gate 141 TC-R217d: the build stamp's phone margin 7 -> 2 so his phone's Home is at scale 1 again]: se's column is
  // 4px shorter (sh 661, travel 93; was 665/97) and its build stamp 4.9 higher (630.2; was 635.1); kunal730 scales a little less (about
  // 0.951; was 0.944), so its cards sit 0.7-3.9px lower and up to 1.9 taller; measured on trial c3f8bb7f3750 (src 8198df6ae6ab).
  // RE-PINNED WITH A FIX [batch 18 WB6, #557 B5; jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23 and the final read's T1]: Home is not scaled on a phone any
  // more. The pawns, the icons and the gaps give way (chess.jsx _hf), no word is drawn smaller than it says, and se does not scroll: sh 568, travel 0 (it was 661 and 93, drawn at
  // 0.85). Measured on trial 8e854ef48419 at both sizes, a fresh store, the developer tools on.
  // RE-PINNED [batch 18, 24 Dec 2026, seat B9; measured on b18-int ef879290, bundle src 8aa51fda3071, both sizes]: WB6's last step (812bd6a6) lets the four tiles keep their pictures' size - 69.3 at se and 78 at
  // kunal730 where it was 54 and 75.8 - and takes the room from the pawns and the gaps; at se the New here card is a line taller, for it offers First steps (LS31), and the coach line has given it its place
  // (LS27: the Coach is a button in the look row there). No fold moved: both screens still hold all of Home (travel 0), and the look row and the stamp stand where they stood.
  se      :{colW:296,sh:568,travel:0, intro:{y:-3.7,h:44}/* WB6 (batch 18): the account button in that line is 44 tall now, as every button; it was 33.5 from 12 on, and what stands under it has not moved */,today:{y:40.3,h:70.4},newhere:{y:114.9,h:100.5},
            tiles:{y:219.5,h:247.5},coach:{h:44} /* the line: once the New here card is gone */,look:{y:473.2,h:44},devrow:{y:473.2},build:{y:519.2}/* RE-PINNED [25 Dec 2026, B63]: the owner's build line takes two lines under 350 wide (gate 416), and the column gives 8 for it */},
  kunal730:{colW:351,sh:730,travel:0, intro:{y:12,h:82.4},today:{y:94.4,h:81.6},newhere:{y:183.3,h:97.3} /* HM23 (seat B8): 8 of the 16 under the card stand above it */,
            tiles:{y:287.9,h:306.3},coach:{y:594.2,h:44},look:{y:649.2,h:44},devrow:{y:649.2},build:{y:695.2}},
  '390'   :{colW:366,sh:844,travel:0,  intro:{y:12,h:94},today:{y:124.5,h:84},newhere:{y:227,h:100},
            tiles:{y:345.5,h:321},coach:{y:685,h:44},look:{y:747.5,h:44},devrow:{y:747.5},build:{y:810}},
  '430'   :{colW:406,sh:932,travel:0,  intro:{y:12,h:94},today:{y:137.9,h:84},newhere:{y:253.8,h:102},
            tiles:{y:387.7,h:326.5},coach:{y:746.1,h:44},look:{y:822,h:44},devrow:{y:822},build:{y:897.9}}};
// RE-PINNED [#553 B3, q23 his pick A, 12px minimum; Amber: flags/amber-553-text-12px-minimum]: the Daily 3 'bonus' line and the build line
// went 11 -> 12px (the build line's box 1px taller, its top margin 1px less), so the spread at 390 and 430 moved every card 0.2-1.2px up and
// se's column is 1px shorter (sh 665, travel 97); measured on trial 1bbdb880e518 (was se sh 666/98; 390 today 124.7 ... build 811.1; 430 today 138.1 ... build 899.1).
// Per-tile rects, measured before any tap. gridTemplate minmax(0,1fr) x2 (AUD-H01: '1fr 1fr' let a one-line caption's min-content widen
// its column at 320, 135.2 against 137.2) with a 16px column gap, so the right column's x is 12 + w + 16 at every width (18 + w + 16 before FMT-A-08).
// RE-KEYED by formatting audit FMT-A-08 (Kunal's pick 12 Nov): the 12 gutter on a page with no board (was the overlay's 18), so each tile is 6
// wider and the left column starts at 12; the right column's x and every y and height are unchanged (measured on trial d2b943f841ec).
const T={   // RE-PINNED [#553, see M above]: scaled at se and kunal730, moved down by the spread at 390 and 430
  se      :{learn:{x:12,y:219.5,w:140,h:121.6},  puzzle:{x:168,y:219.5,w:140,h:121.6},   // RE-PINNED [batch 18 WB6's last step, see M]: was y 220.1 and 330.7, h 106.5; before it y 262.8 and 401.5, w 141.2, h 128.6 at 0.85
            analyze:{x:12,y:345.4,w:140,h:121.6},play:{x:168,y:345.4,w:140,h:121.6}},
  kunal730:{learn:{x:12,y:287.9,w:167.5,h:147.8},puzzle:{x:195.5,y:287.9,w:167.5,h:147.8},   // RE-PINNED [batch 18 WB6's last step, see M]: was y 291.9 and 448.4, h 145.8. Before it [batch 18 WB6]: was y 289.5 and 446.8, x 195, w 168, h 146. Before it: RE-PINNED [#553 B2, gate 141 TC-R217d, see M: was y 288.2 and 444.7, h 145.2]. RE-PINNED [#553 B3, q23 his pick A, 12px minimum; Amber: flags/amber-553-text-12px-minimum]: the
            analyze:{x:12,y:446.4,w:167.5,h:147.8},play:{x:195.5,y:446.4,w:167.5,h:147.8}},   // Daily 3 'bonus' line 11->12px moves Home's fitted scale; the tiles sit 0.6 lower and 0.2 taller (trial 88f922302974; was 287.6/444, h 145)
  '390'   :{learn:{x:12,y:345.5,w:175,h:154.5},  puzzle:{x:203,y:345.5,w:175,h:154.5},   // RE-PINNED [#553 B3, q23, see M]: was y 346.1 and 512.6
            analyze:{x:12,y:512,w:175,h:154.5},play:{x:203,y:512,w:175,h:154.5}},
  '430'   :{learn:{x:12,y:387.7,w:195,h:157.3},puzzle:{x:223,y:387.7,w:195,h:157.3},   // RE-PINNED [#553 B3, q23, see M]: was y 388.3 and 557.5
            analyze:{x:12,y:556.9,w:195,h:157.3},play:{x:223,y:556.9,w:195,h:157.3}}};   // re-pinned with M (the 44pt coach line), trial 70fefd700e62
// #553: the icon box is 80 at full size and scales with the column where Home is fitted (se 0.85, kunal730 about 0.957 with the dev row)
const ICONBOX={se:68.4,kunal730:78,'390':80,'430':80};   // RE-PINNED [batch 18 WB6's last step, see M]: the tiles keep their pictures' size as far as they can. Was se 54 and kunal730 75.8 (WB6's first step), 68 at 0.85 before it
//   // kunal730 75.8 since the 44pt coach line (scale about 0.948)
// #553: the Today card in the earned state (block E, se and kunal730 only): scaled at se, moved down by the spread at kunal730
const TODAY_E={se:{y:67.6,h:76.1},kunal730:{y:125.8,h:84}};   // RE-PINNED [24 Dec 2026, seat B9, WB6's last step, see M]: se was y 84.1, h 77.6; before it (batch 18 WB6, trial 8e854ef48419) y 91.9, h 71.9 at 0.85.   // re-measured with the 44pt coach line, trial 70fefd700e62
const LABELS=['Discover','Puzzles','Review','Play'];
// #550 AUD-H01 (answer a18, 'Compact footer and tiles'): ONE-LINE captions on a phone (chess.jsx SUB_SHORT) - the long Discover and Review
// captions wrapped to two lines and pushed the column down. Every geometry this gate runs is a phone.
const SUBS=['Openings & endgames','890 puzzles, easy to hard','Learn from your own games','Computer or a friend'];   /* RE-KEYED batch 18 HM21 (rows 4 and 5 of the word table): Puzzles and Review take FitLine too; at every geometry this gate walks the long words fit (142.4 and 155.6 of text in 162 at se's 0.85, 164 at 375, 171 at 390), as Discover's do. It read '890 tactical puzzles' and 'Free game reviews'. */   // #550 wording check TXT-17/25: was '890+ tactical puzzles' and 'vs Computer or Human'
// PIN MOVED WITH A FIX [batch 13, jobs/wording-check-2026-11-12 TXT-32]: Discover's caption names tactics wherever the long words fit on the one
// line (chess.jsx FitLine). Measured on trial bbd39ed5bdf9: 'Openings, tactics, endgames' is 161.2px at 12.5px (170.7 at 414, 177.3 at 430) against a
// tile inner width of 136 at 320, 164 at 375, 171 at 390 and 191 at 430, so se keeps the short caption and the other three geometries read the long one.
// PIN MOVED AGAIN [#553 B2, amber flags/amber-553-discover-caption-re-measures-after-home-scales]: since Q13 (e5435040) Home is drawn at 0.85 at
// 320x568, so the tile's inner width there is 162 CSS px against the 161.2 of long words, and once the caption measures after that scale lands
// (FitLine, 30c2950b/95a1c0c6) se reads the long caption too - every geometry this gate walks does. The short caption's branch is held by gate 148
// TC-R224o at se with text x1.25 (201.3 px of long words against 162). Was: se kept the short caption (SUBS).
// AND AGAIN WITH A FIX [batch 18 WB6]: Home is not scaled at 320x568 any more, so the tile's inner width there is its own 136 again and se reads the short caption (as before Q13).
// Since HM21 Puzzles and Review have a long and a short caption too: 142.4 and 155.6 of text against those 136, so se reads the short ones of all three.
const SUBS_AT=(geo)=>geo==='se'?[SUBS[0],'890 puzzles','Review your games',SUBS[3]]:['Openings, tactics, endgames',...SUBS.slice(1)];
// #366 y3b, per glyph, identical at every width. RE-PINNED at #550 item (68): Classic (the default skin) has its own four emoji again
// (📖 🧩 📈 👑, its pre-#366 set) instead of Playful's (🔭 🧩 🔍 ♟️, which read 1, 1, 0.99, 1.11); measured on trial t12 (f0477c0d12aa)
// at all four widths: 📖 1.06, 🧩 1, 📈 0.99, 👑 0.99.
// RE-PINNED at #553 card 92 (his pick '(a) Pawn'; Amber: flags/amber-553-classic-play-tile-pawn): Classic's Play is the pawn ♟️ now, MEASURED
// 1.11 at all four widths (se, kunal730, 390, 430) on trial t4 (d249426cfb0c) - the value Playful's same pawn read at #550, re-measured here
// rather than carried. The other three are unchanged.
const INK={learn:'1.06',puzzle:'1',analyze:'0.99',play:'1.11'},PICS={learn:'discover',puzzle:'puzzles',analyze:'review',play:'play'};
// The coach line's middle span was nowrap with an ellipsis until batch 18 HM10 (it wraps inside the 44 now), so whether its words survived was a question
// about the WIDTH. Measured with the fresh-store recommendation it carried until HM18, "New to chess? Lock in the endgame basics":
// 240px of text in a 193px box at 320, and 248 in 248 at 375 - which fits with ZERO slack. Pinned both ways.
const CLIP={se:{clipped:false},kunal730:{clipped:false}};   // #553: at se Home is scaled to 0.85, so the sentence now fits (257 of 257); re-pinned with the fit
// #550 AUD-H01: on a phone the 🎬/💬 pair sits INSIDE the look row (one 44pt row), so it is no longer a card of its own in the column
// #550 jobs/build-home-one-today-card: the streak, points and goal strip ('streak') and the Daily 3 card ('daily3') are ONE card now, 'today'. The earned
// column is therefore one card SHORTER than the fresh one - the strip no longer takes a slot when anything is earned.
const FRESH_SIG=['intro','today','newhere','tiles','coachline','lookrow','home-build'];
const EARNED_SIG=['intro','today','tiles','coachline','lookrow','home-build'];
// batch 18 LS27 (his pick A on question 306, WB6's fit): at 320x568 a new player's Home has no room for the coach line beside the New here card, and the Coach is a button in the look row there
// ([data-ct="home-coach-door"], its cap alone while the developer's two buttons share the row). Once the New here card is gone the line is back.
const NOLINE=(geo,isNew)=>geo==='se'&&isNew;
const FRESH_AT=(geo)=>NOLINE(geo,true)?FRESH_SIG.filter(x=>x!=='coachline'):FRESH_SIG;
const SIZES=(process.env.CT_HM_GEOS||'').split(',').map(x=>x.trim()).filter(Boolean);   // CT_HM_GEOS=se,kunal730 runs only those sizes of the blocks that walk several (A to C, E to G); a subset is never the whole gate
const GEOS=['se','kunal730','390','430'].filter(g=>!SIZES.length||SIZES.includes(g));

// CT_HM_BLOCKS=A,B runs only the named blocks. It exists for the NEGATIVE CONTROLS - proving six one-line
// breakages red means six gate runs, and this file launches thirty browsers. Unset (the suite's own case, and
// gates.sh's) runs everything, so the suite can never be selective by accident. Same idiom as 45-play-setup.js's
// CT_PS_BLOCKS and 47-menu.js's CT_BLK.
const ONLY=(process.env.CT_HM_BLOCKS||'').split(',').map(x=>x.trim()).filter(Boolean);
const blk=(k)=>!ONLY.length||ONLY.indexOf(k)>=0;

L.run(async()=>{
await L.serve();   // [QA3] the stage is two wide: the bundle's server is started once, before two first launches could each start it
if(process.env.CT_HM_NOW) L.note('!! CT_HM_NOW='+process.env.CT_HM_NOW+' - THE GATE\'S ONE CLOCK READING IS SET, NOT READ (the midnight control): TODAY='+TODAY+', YDAY='+YDAY+'; the pages run at the real time, pinned to '+TODAY);

// =========================================================================================================
// HM-A  The overlay, the column, and what is and is not on this screen.  TC-HM-001 … TC-HM-008.
// Four geometries: the 568 floor, Kunal's real phone, the wider column, and 430x932 - the one width where the
// Home column is shorter than the screen and nothing scrolls at all. That last one is kept deliberately: it is
// where every reachability claim below is VACUOUS, and a gate that only ran there would prove nothing.
// =========================================================================================================
const blkA=async(geo)=>{
  const W=M[geo],vw=L.GEOS[geo].w,vh=L.GEOS[geo].h;
  const b=await launch({geo,name:'home-a-'+geo});await b.open();
  await H.states['home'](b);
  L.note(geo+': bundle stamp in the page = '+(await b.stamp()));

  const h=await HOME(b);
  L.say(!!h&&h.pos==='fixed'&&h.z==='500'&&/auto|scroll/.test(h.overflowY),
    geo+': TC-HM-001 Home is a position:fixed layer at zIndex 500 that scrolls ITSELF (overflowY '+(h&&h.overflowY)+'). It has no data-ct of its own, so that pair is its identity - and it is why L.over(), which walks only the STATIC children of #root, cannot see this screen at all',h);
  L.say(!!h&&near(h.x,0)&&near(h.y,0)&&near(h.w,vw)&&near(h.h,vh),
    geo+': TC-HM-002 and it covers the whole viewport ('+(h&&h.w)+'x'+(h&&h.h)+' at 0,0), so nothing behind it is on screen even though it is all still in the DOM',h);
  L.say(!!h&&near(h.colW,W.colW),
    geo+': TC-HM-003 the content column is '+W.colW+' wide - min(viewport - 24, 420), the overlay\'s own 12px side padding (18 before FMT-A-08), uncapped at every phone width in this set',{measured:h&&h.colW,want:W.colW});
  L.say(!!h&&h.sh===W.sh&&h.travel===W.travel,
    geo+': TC-HM-004 the column is '+W.sh+'px of content in a '+vh+'px screen, so the overlay has '+W.travel+'px of travel. PINNED: a screen compared only against itself is true of a screen that has been wrong since before its first sample (#381)',{sh:h&&h.sh,travel:h&&h.travel,want:W});

  // --- TC-HM-005: rule 1 and rule 4, asserted out loud rather than left as a trap.
  const ov=await b.over();
  L.say(ov.over<=0,
    geo+': TC-HM-005 L.over() reads over '+ov.over+' and docScroll '+ov.docScroll+' on this screen - and the overlay still has '+W.travel+'px of travel in it. #root carries overflow-y:auto BY DESIGN and the Home overlay is a fixed child of it, so BOTH of these numbers are blind here. A check that read either one would call the bottom half of this screen unreachable, which is the exact shape of the two false P0s',{over:ov,overlayTravel:W.travel});
  const sp=await HSPILL(b);
  L.say(!!sp&&sp.bad.length===0&&sp.scrollW===vw,
    geo+': TC-HM-006 nothing on Home escapes the viewport sideways and the document gains no horizontal scroll (scrollWidth '+(sp&&sp.scrollW)+' = '+vw+'). Measured over every painted element in the overlay with no scroller exemption, because nothing here scrolls sideways on purpose - vertical spill inside the overlay is fine and recoverable, horizontal spill past the edge is not',sp);

  // --- TC-HM-007: the card set AND its order. This is the assertion that notices a card appearing.
  const cards=await CARDS(b);
  L.say(!!cards&&cards.map(c=>c.id).join(',')===FRESH_AT(geo).join(','),
    geo+': TC-HM-007 on a fresh store the column is exactly '+FRESH_AT(geo).join(' · ')+', in that order. Asserted as a signature rather than as "the cards I expected are present", so a NEW card - or one of the three dead blocks below being wired back in - is a red line rather than a silent change of screen',cards&&cards.map(c=>c.id+'@'+c.y));
  const byId=Object.fromEntries((cards||[]).map(c=>[c.id,c]));
  L.say(!!byId.intro&&near(byId.intro.y,W.intro.y)&&near(byId.intro.h,W.intro.h)
      &&!!byId.today&&near(byId.today.y,W.today.y)&&near(byId.today.h,W.today.h)
      &&!!byId.newhere&&near(byId.newhere.y,W.newhere.y)&&near(byId.newhere.h,W.newhere.h)
      &&!!byId.tiles&&near(byId.tiles.y,W.tiles.y)&&near(byId.tiles.h,W.tiles.h,1),
    geo+': TC-HM-008 and each card is where it was measured - intro '+W.intro.y+'/'+W.intro.h+', Today '+W.today.y+'/'+W.today.h+', NEW HERE '+W.newhere.y+'/'+W.newhere.h+', tiles '+W.tiles.y+'/'+W.tiles.h+'. Pinned tops and heights are what sees a padding change: NC2 moved every card below the tiles 28px and nothing that compared the screen with itself noticed',
    {measured:cards&&cards.map(c=>c.id+' '+c.y+'/'+c.h),want:W});

  // --- TC-HM-009: the three cards this screen built and never painted. All three are out of the code (batch 18 HM20 and LY35, third part), and stay out.
  const dead=await DEAD(b);
  L.say(!!dead&&!dead.riskHeading&&!dead.riskBody&&!dead.riskDismiss&&!dead.yourCoach&&!dead.continueCard,
    geo+': TC-HM-009 none of the three cards this screen built for years and never rendered is on it: the streak-at-risk banner (out of the code since batch 18 HM20), the "YOUR COACH" card and the "CONTINUE" card (out since LY35, third part). What they said is said by the coach\'s line and by the Today card',dead);

  // --- TC-HM-010: the Discover screen is live underneath. Both halves of the hit test.
  const hams=await b.page.evaluate(()=>{
    const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
    return [...document.querySelectorAll('button')].filter(x=>(x.innerText||'').trim()==='☰').map(x=>{
      const r=x.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      return {ct:x.getAttribute('data-ct'),inHome:!!(ov&&ov.contains(x)),
        area:Math.round(r.width*r.height),own:!!(hit&&(hit===x||x.contains(hit)))};});});
  const inHome=hams.filter(x=>x.inHome),under=hams.filter(x=>!x.inHome);
  L.say(hams.length===2&&inHome.length===1&&inHome[0].ct==='home-menu'&&inHome[0].own===true
      &&under.length===1&&under[0].own===false,
    geo+': TC-HM-010 there are TWO buttons reading "☰" - Home\'s own [data-ct="home-menu"], which a tap at its centre reaches, and the Discover screen\'s, which renders under the overlay and which a tap at its centre does NOT reach. Home is drawn over Discover, so Discover\'s whole header and its four group cards are live DOM nodes the entire time. The under-overlay one is the SMALLER of the two ('+(under[0]&&under[0].area)+' against '+(inHome[0]&&inHome[0].area)+'), and both lib.tapText() and drive tapBtn() choose the smallest match - so a gate that addressed anything on Home by rendered text alone would tap the control the user cannot see',hams);

  L.say(b.errs.length===0,geo+': zero app errors on Home',b.errs.slice(0,3));
  await b.shot('home-'+geo);
  await b.close();
}
if(blk('A'))for(const geo of GEOS)ST.play('A '+geo,()=>blkA(geo));

// =========================================================================================================
// HM-B  The four tiles.  TC-HM-011 … TC-HM-018.
// These four buttons ARE the navigation of this app: there is no other route to Discover, Puzzles, Review or
// Play from a cold start. Every rect here is taken BEFORE anything on this screen is tapped (rule 3).
// =========================================================================================================
const blkB=async(geo)=>{
  const vw=L.GEOS[geo].w,vh=L.GEOS[geo].h,W=T[geo];
  const b=await launch({geo,name:'home-b-'+geo});await b.open();
  await H.states['home'](b);

  const t=await TILES(b);
  L.say(t.length===4&&t.every(x=>x.found),
    geo+': TC-HM-011 all four tile icon hooks are present - tile-ic-learn, tile-ic-puzzle, tile-ic-analyze, tile-ic-play. Addressed by data-ct and not by text, so the Discover group cards rendered UNDER this overlay cannot be picked up instead',t.map(x=>x.k+':'+x.found));
  L.say(t.map(x=>x.k).join(',')===KS.join(',')&&t.map(x=>x.label).join(',')===LABELS.join(','),
    geo+': TC-HM-012 the tiles are '+LABELS.join(' · ')+', in that DOM ORDER - which is the painted order, top-left to bottom-right. WALKED in document order rather than fetched key by key: the first version of this helper mapped over a hardcoded key list, so it imposed the order it claimed to be testing and NC5 walked straight past it. Order and not just arity',{ks:t.map(x=>x.k).join(','),labels:t.map(x=>x.label).join(',')});
  L.say(t.map(x=>x.sub).join('|')===SUBS_AT(geo).join('|'),
    geo+': TC-HM-013 and each carries its own subtitle - the only text on this screen that says what is behind a tile',t.map(x=>x.sub));
  L.say(t.every(x=>near(x.boxW,ICONBOX[geo])&&near(x.boxH,ICONBOX[geo])),
    geo+': TC-HM-014 every tile\'s icon box is '+ICONBOX[geo]+'x'+ICONBOX[geo]+' - 80x80 at full size (84 until #550 AUD-H01\'s 80pt icons), scaled with the column where Home is fitted to the window (#553) - the tiles do not grow with the phone, the gaps do',t.map(x=>x.k+':'+x.boxW+'x'+x.boxH).join(' '));
  /* RE-KEYED batch 18 HM28 (his answer to question 333, 24 Dec 2026): each tile holds his carved picture, and the app no longer measures a glyph nobody sees. The scales are read where the pictures do not come, below */
  L.say(t.every(x=>x.pic===PICS[x.k]&&x.ink===null),
    geo+': TC-HM-015 each tile holds his carved picture - discover, puzzles, review, play (HM28) - and the sign under it is not measured',t.map(x=>x.k+':'+x.pic+' '+x.ink).join(' '));
  {const o=await launch({geo,name:'home-b-signs-'+geo});await o.ctx.route(/\/icons\//,r=>r.abort());await o.open();await H.states['home'](o);const u=await TILES(o);
  L.say(u.length===4&&u.every(x=>x.ink===INK[x.k]&&!x.pic),
    geo+': TC-HM-015 where his pictures do not come each glyph carries its measured ink scale (#366 y3b: the app measures the glyph on THIS device rather than trusting the font) - 📖 1.06, 🧩 1, 📈 0.99, ♟️ 1.11 (Classic, #550 item (68); the pawn since #553 card 92), identical at all four widths',u.map(x=>x.k+':'+x.ink).join(' '));await o.close();}
  L.say(t.every(x=>near(x.x,W[x.k].x)&&near(x.y,W[x.k].y)&&near(x.w,W[x.k].w)&&near(x.h,W[x.k].h,1)),
    geo+': TC-HM-016 and each tile is the rect measured for THIS geometry, before any tap - '+JSON.stringify(W),{measured:t.map(x=>x.k+' '+x.x+','+x.y+' '+x.w+'x'+x.h),want:W});
  L.say(t.every(x=>x.x>=-0.5&&x.right<=vw+0.5),
    geo+': TC-HM-017 no tile hangs off either edge (left '+t[0].x+', right '+t[1].right+' against '+vw+'). This is the sweep372-other-lines-320 class - an element pinned to an absolute x fits at 375 and hangs off at 320, with no horizontal scroll to recover it',t.map(x=>x.x+'..'+x.right).join(' '));

  // --- TC-HM-018: reach. At 320x568 the bottom row is 88px below the fold at rest.
  const reaches=[];for(const k of KS)reaches.push(Object.assign({k},await REACH(b,'#'+k)));
  const below=reaches.filter(x=>!x.restOn).map(x=>x.k);
  L.say(reaches.every(x=>x.found&&x.onScreen&&x.hit),
    geo+': TC-HM-018 every tile can be brought fully on screen by scrolling the overlay - the one ancestor a finger can scroll - and document.elementFromPoint at the centre of its visible area then returns that tile. Below the fold at rest here: '+(below.length?below.join(', ')+' (Review and Play end at '+reaches[2].restBottom+' in a '+vh+'px screen)':'none, so this claim is VACUOUS at this geometry and proves nothing on its own'),reaches.map(x=>x.k+' rest '+x.restTop+'..'+x.restBottom+(x.restOn?' (on)':' (below)')+' -> '+x.top+'..'+x.bottom+' hit='+x.hit));

  L.say(b.errs.length===0,geo+': zero app errors across the tile sweep',b.errs.slice(0,3));
  await b.close();
}
if(blk('B'))for(const geo of GEOS)ST.play('B '+geo,()=>blkB(geo));

// =========================================================================================================
// HM-C  The foot of the column.  TC-HM-019 … TC-HM-022.
// The look row, the dev row and the build stamp sit at 713 / 795 / 839 in a 730px phone. 42-home-devrow.js
// already guards the two dev buttons; what is added here is the LOOK row, which is the only route to the board
// colours from Home, and the build stamp, which is what every bug report is read off.
// =========================================================================================================
const blkC=async(geo)=>{
  const W=M[geo],vh=L.GEOS[geo].h;
  const b=await launch({geo,name:'home-c-'+geo});await b.open();
  await H.states['home'](b);

  const look=await REACH(b,'[data-ct="home-look"]');
  const dev =await REACH(b,'[data-ct="home-devrow"]');
  const bld =await REACH(b,'[data-ct="home-build"]');
  const vac=(r)=>r.restOn?' (already on screen at this geometry, so the claim is vacuous here)':'';
  L.say(look.found&&near(look.restTop,W.look.y,1)&&look.onScreen&&look.hit,
    geo+': TC-HM-019 the "Colours & pieces" row sits at '+W.look.y+' at rest and is reachable and hit-testable'+vac(look)+'. It is the only route from Home to the board colours, and at 320x568 and 375x730 it is below the fold',look);
  L.say(dev.found&&near(dev.restTop,W.devrow.y,1)&&dev.onScreen&&dev.hit,
    geo+': TC-HM-020 the dev row sits at '+W.devrow.y+' and is reachable and hit-testable'+vac(dev),dev);
  L.say(bld.found&&near(bld.restTop,W.build.y,1)&&bld.onScreen&&bld.hit,
    geo+': TC-HM-021 and so is the build stamp at '+W.build.y+', which is the line every bug report is read off - unreachable, and nobody can tell you which bundle they are looking at'+vac(bld),bld);
  const stamp=await b.text('[data-ct="home-build"]');
  L.say(/^Build #\d{3,4} - 20\d\d-\d\d-\d\d \d\d:\d\d ET( \(src [0-9a-f]{12}\))?$/.test(stamp||''),
    geo+': TC-HM-022 and it reads a real stamp in the house format',stamp);
  // #547 item (1): from #547 gates/build.sh appends the first 12 hex of the compiled chess.jsx's md5, so the line a bug
  // report is read off names the SOURCE, which survives a rebuild in a new minute where the bundle md5 does not.
  // TC-HM-022 keeps the suffix optional so that fastgate.sh's containment control (g) still holds; this asserts it.
  L.say(/ ET \(src [0-9a-f]{12}\)$/.test(stamp||''),
    geo+': TC-HM-052 and the stamp names its source tree, " (src <12 hex of the chess.jsx md5>)" after "ET"',stamp);
  await b.close();
}
if(blk('C'))for(const geo of GEOS)ST.play('C '+geo,()=>blkC(geo));

// =========================================================================================================
// HM-D  Where the tiles and the chrome actually go.  TC-HM-023 … TC-HM-030.
// One geometry: these are state assertions, not layout ones, and the layout half is pinned per geometry above.
// Kunal's own phone.
// =========================================================================================================
const blkD=async()=>{
  const NAV=[
    ['learn',  /What do you want to learn\?/,               'Discover'],
    ['puzzle', /0 of 8 ranks reached(?: ·| 🔥 0 best 0)? 0 solved/u,  'the puzzle roadmap'],   // batch 18 PZ25: a dot stands only between two words of one line. RE-KEYED B31, 24 Dec 2026 (PZ25's second part, the card's head): the streak and its best stand to the right of the ranks and come between them and the count in the page's words where the solved count has the next line
    ['analyze',/(^| )Add games /,'Game review'],   // RE-KEYED [B33, 24 Dec 2026]: the Add games row, there for every player; it was the heading (cut in batch 13) or Analyze game, which is folded away with the row for whoever has games (RV41)
    ['play',   null,                                        'the New Game setup sheet'],
  ];
  let n=23;
  for(const [k,re,what] of NAV){
    const b=await launch({geo:'kunal730',name:'home-d-'+k});await b.open();
    await H.states['home'](b);
    // CLAUDE.md, #393: a gate that throws on a missing element leaves every assertion after it unrun - a real
    // regression on a real build would stop this file at the first absence. Anything that NAVIGATES goes red on
    // its own line and the run carries on.
    let navErr=null;
    try{await TAPTILE(b,k,1400);}catch(e){navErr=String(e).slice(0,140);}
    L.say(!navErr,'375x730: the '+k+' tile could be tapped (navigation, not an assertion about where it goes)',navErr);
    const up=await homeUp(b),txt=await rootText(b);
    const sheet=await b.page.evaluate(()=>!!document.querySelector('[data-ct="setup-sheet"]'));
    const ok=(k==='play')?(sheet&&!up):(re.test(txt)&&!up);
    L.say(ok,'375x730: TC-HM-0'+(n++)+' the '+k+' tile opens '+what+' AND Home comes down with it. Both halves matter: a tile that navigates but leaves the overlay up has loaded a screen nobody can see - which is exactly what TC-HM-040 below records happening to the NEW HERE card',{homeStillUp:up,setupSheet:sheet,saw:txt.slice(0,70)});
    L.say(b.errs.length===0,'375x730: zero app errors opening '+what,b.errs.slice(0,3));
    await b.close();
  }
  {
    const b=await launch({geo:'kunal730',name:'home-d-menu'});await b.open();await H.states['home'](b);
    let e1=null;try{await b.tapCt('home-menu',900);}catch(e){e1=String(e).slice(0,140);}
    L.say(!e1,'375x730: [data-ct="home-menu"] could be tapped (navigation, not an assertion)',e1);
    const st=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="menu-sheet"]');if(!s)return null;
      const r=s.getBoundingClientRect();const hit=document.elementFromPoint(Math.round(r.left+r.width/2),Math.round(r.top+20));
      return {w:Math.round(r.width),h:Math.round(r.height),top:Math.round(r.top),overHome:!!(hit&&s.contains(hit))};});
    L.say(!!st&&st.overHome&&await homeUp(b),
      '375x730: TC-HM-027 ☰ opens [data-ct="menu-sheet"] OVER Home - the overlay stays mounted underneath and the sheet wins the hit test. #373 (audit A-04): Home had no way into the menu at all, because every other ☰ in the app sits under this overlay',st);
    await b.close();
  }
  {
    const b=await launch({geo:'kunal730',name:'home-d-acct'});await b.open();await H.states['home'](b);
    const btn=await b.page.evaluate(()=>{const e=document.querySelector('button[title="Sign in"]');if(!e)return null;
      const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:Math.round(r.width),h:Math.round(r.height),t:(e.innerText||'').trim()};});
    L.say(!!btn&&btn.w===46&&btn.h===46&&btn.t==='👋',
      '375x730: TC-HM-028 signed out, the account button is a 46x46 👋 beside the ☰',btn);
    await b.page.mouse.click(btn.x,btn.y);await b.settle(900);
    const sheet=await b.page.evaluate(()=>{const d=[...document.querySelectorAll('div')].find(x=>x.style.position==='fixed'&&x.style.zIndex==='1100');
      if(!d)return null;const r=d.getBoundingClientRect();
      return {z:d.style.zIndex,w:Math.round(r.width),h:Math.round(r.height),t:(d.innerText||'').replace(/\s+/g,' ').trim().slice(0,60)};});
    L.say(!!sheet&&sheet.z==='1100'&&/^Account/.test(sheet.t)&&await homeUp(b),
      '375x730: TC-HM-029 and it opens the account sheet at zIndex 1100, ABOVE Home\'s 500, so it is actually visible. A sheet numbered below 500 would mount, pass every presence check, and be behind the screen that opened it',sheet);
    await b.close();
  }
  {
    const b=await launch({geo:'kunal730',name:'home-d-look'});await b.open();await H.states['home'](b);
    let e2=null;try{await H.tapCtScroll(b,'home-look',900);}catch(e){e2=String(e).slice(0,140);}
    L.say(!e2,'375x730: [data-ct="home-look"] could be scrolled to and tapped (navigation, not an assertion)',e2);
    const st=await b.page.evaluate(()=>({look:!!document.querySelector('[data-ct="look"]'),
      board:(()=>{const e=document.querySelector('[data-ct="look-board"]');return e?e.children.length:null;})()}));
    L.say(st.look&&st.board===64,
      '375x730: TC-HM-030 "Colours & pieces" opens the Look screen with a real 64-cell preview board, not an icon',st);
    L.say(b.errs.length===0,'375x730: zero app errors opening Look',b.errs.slice(0,3));
    await b.close();
  }
}
if(blk('D'))ST.play('D',blkD);

// =========================================================================================================
// HM-E  The cards that read the store.  TC-HM-031 … TC-HM-042.
// Two geometries: the 568 floor and his phone. These blocks SEED the store and must therefore not go through
// drive/home.js's fresh(), which nulls exactly the four keys being seeded.
// =========================================================================================================
const blkE=async(geo)=>{
  const W=M[geo];

  // --- TC-HM-031/032/033: the empty state. #550 jobs/build-home-one-today-card: ONE card, the Today card, on every store - the 1/5 strip
  // that used to appear above it once anything was earned has left Home (it is asserted absent on the EARNED store below, where it used to be).
  {
    const b=await launch({geo,name:'home-e-fresh-'+geo});await b.open();
    await H.states['home'](b);
    const s=await STREAK(b),d=await DAILY3(b);
    L.say(!!s&&s.present===false&&!s.words.fiveGoal&&!s.words.xp&&s.words.ofThree===1,
      geo+': TC-HM-031 on a fresh store Home carries ONE daily goal - one "Today n of 3" and no strip, no "/5", no XP',s);
    L.say(!!d&&!d.many&&d.n===3&&d.marks.join('|')==='||'&&d.labels.join('|')==='Lesson|Puzzle|Puzzle'&&d.head==='🔥 Start a streak'&&d.count==='Today 0 of 3'&&d.next==='Next ›',
      geo+': TC-HM-032 and the Today card reads "🔥 Start a streak", "Today 0 of 3", three empty dots labelled Lesson, Puzzle, Puzzle, and "Next ›" (the mockup 77Z8gWxqwyobzVQ6iyGFPG; a streak of 0 is not printed as "0-day")',d);
    L.say(!!d&&d.sub==='A lesson, puzzle or drill counts for your streak',
      geo+': TC-HM-033 and its third line is "A lesson, puzzle or drill counts for your streak" while anything is outstanding (#550 a31: any one keeps the streak and the three are a bonus; RE-KEYED batch 18 HM24, his question 323: the drills count too)',d&&d.sub);
    // RE-KEYED [batch 18 LS27]: at 320 a new player's Home has the Coach button instead of the line. These three lines read the button there, and the line itself in the earned state below, where 320 has it.
    if(NOLINE(geo,true)){const k=await b.page.evaluate(()=>{const col=document.querySelector('[data-ct="home-col"]')||document,tx=(x)=>(x.innerText||'').replace(/\s+/g,' ').trim(),r1=(n)=>Math.round(n*10)/10,bs=[...col.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0);
        const e=bs.find(x=>/^Your coach\b/.test(x.getAttribute('aria-label')||'')),r=e&&e.getBoundingClientRect(),h=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);   // by its name: with the developer's buttons beside it the cap stands alone
        return {line:bs.some(x=>/^\u{1F393} .* (open|PRO)$/u.test(tx(x))),button:!!e,name:e?e.getAttribute('aria-label'):null,t:e?tx(e):'',x:r?r1(r.left):null,w:r?r1(r.width):null,h:r?r1(r.height):null,hit:!!h&&(h===e||e.contains(h)),cut:!!e&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1),vw:innerWidth};}),nm=k.name;
      L.say(k.button&&!k.line&&near(k.h,44)&&k.hit&&/^🎓/.test(k.t),geo+': TC-HM-034 with no room for the coach line beside the New here card, the Coach is a button in the look row: 44 tall, under a finger, and there is no line beside it',k);
      L.say(nm==='Your coach: today\'s plan',geo+': TC-HM-035 and its name says what it opens, "Your coach: today\'s plan", as the line does - measured "'+nm+'"',nm);
      L.say(!!k.button&&!k.cut&&k.x>=-0.5&&k.x+k.w<=k.vw+0.5,geo+': TC-HM-036 and nothing of it is cut or off the screen ('+k.x+' to '+(k.x+k.w)+' of '+k.vw+')',k);}
    else{const c=await COACHLINE(b);
    L.say(!!c&&near(c.h,W.coach.h)&&c.spans.length===3&&c.spans[0]==='🎓'&&c.spans[2]==='open',
      geo+': TC-HM-034 the coach line is one '+W.coach.h+'px row of exactly three spans - the glyph, the message, and the word that says it is tappable. Asserted as a shape with a pinned affordance; its words are the next line\'s',c);
    L.say(!!c&&c.spans[1]==='Your coach: today\'s plan',
      geo+': TC-HM-035 and it says what it opens, "Your coach: today\'s plan" (batch 18 HM18; it named a lesson and opened the coach) - measured "'+(c&&c.spans[1])+'"',c&&c.spans[1]);
    // TC-HM-036: the first run of this gate asserted "not clipped" at every width and went RED at 320x568 on a
    // correct build. It was not the gate that was wrong. Measured, and now pinned per geometry.
    const clipped=!!c&&c.sw>c.cw+1;
    L.say(clipped===CLIP[geo].clipped,
      geo+': TC-HM-036 '+(CLIP[geo].clipped
        ?('DEFECT, RECORDED NOT ENDORSED - the coach\'s recommendation IS CLIPPED at this width: '+(c&&c.sw)+'px of text in a '+(c&&c.cw)+'px box, so '+((c&&c.sw)-(c&&c.cw))+'px of it is behind an ellipsis. The middle span is nowrap + textOverflow:ellipsis (chess.jsx:4339) and the row is fixed at 39 tall, so it cannot wrap out of trouble. The only coaching a new user is offered on this screen arrives cut in half on a 320-wide phone. HM-K5')
        :('its words fit at this width - '+(c&&c.sw)+'px of text in a '+(c&&c.cw)+'px box, which is exactly '+((c&&c.cw)-(c&&c.sw))+'px of slack. Pinned BOTH ways round on purpose: at 320x568 the same sentence overflows by 47px, so this assertion is the tripwire on both the defect and on any message long enough to push this width over too')),
      {sw:c&&c.sw,cw:c&&c.cw,clipped,want:CLIP[geo],msg:c&&c.spans[1]});}
    await b.close();
  }

  // --- TC-HM-037/038/039/040: the earned state - the store the 1/5 strip used to appear on. NEW HERE goes, and NOTHING takes its slot: the
  // streak is on the Today card, XP and the five-a-day goal are on the Puzzles roadmap header (TC-HM-047).
  {
    const b=await launch({geo,name:'home-e-earned-'+geo,
      store:{ct_daily:{date:TODAY,streak:4,count:2},
             'chesstrainer.progress.v1':{solved:{g0:1,g1:1},streak:2,best:3,xp:120,online:0,onlineIds:{}}}});
    await b.open();await SEEDED(b);
    const cards=await CARDS(b),s=await STREAK(b),d=await DAILY3(b);
    L.say(!!cards&&cards.map(c=>c.id).join(',')===EARNED_SIG.join(','),
      geo+': TC-HM-037 once anything is earned the column becomes '+EARNED_SIG.join(' · ')+' - NEW HERE GOES (chess.jsx _newhere) and no strip takes the top slot: the Today card is the only card above the tiles',cards&&cards.map(c=>c.id));
    L.say(!!d&&!d.many&&near(d.y,TODAY_E[geo].y)&&near(d.h,TODAY_E[geo].h)&&near(d.w,W.colW),
      geo+': TC-HM-038 the Today card is '+TODAY_E[geo].h+' tall at '+TODAY_E[geo].y+' (84 at full size, at 106 before #553\'s spread), the column\'s own width - the proposal\'s 84 (BENCHMARK-HOME-2026-09-18: 152px of two goals -> about 84)',d&&{y:d.y,h:d.h,w:d.w});
    L.say(!!d&&d.head==='🔥 4-day streak'&&d.count==='Today 0 of 3',
      geo+': TC-HM-039 the card reads the streak from ct_daily ("🔥 4-day streak") and its count from ct_daily3 ("Today 0 of 3") - NOT from ct_daily.count, which is 2 in this store and is the five-a-day goal\'s number',d&&{head:d.head,count:d.count});
    L.say(!!s&&s.present===false&&!s.words.fiveGoal&&!s.words.xp&&s.words.ofThree===1,
      geo+': TC-HM-040 THE 1/5 STRIP IS OFF HOME on the store it used to appear on: no "Today\'s progress" strip, no "2/5", no XP figure, and exactly one "Today n of 3" - one daily goal, not two',s);
    if(NOLINE(geo,true)){const c=await COACHLINE(b);   // LS27: 320 has the line once the New here card is gone; the three claims of 034 to 036 about the line are read here at this width
      L.say(!!c&&near(c.h,44)&&c.spans.length===3&&c.spans[0]==='🎓'&&c.spans[2]==='open',geo+': TC-HM-034 with the New here card gone the coach line is back: one 44px row of exactly three spans - the glyph, the message, and the word that says it is tappable',c);
      L.say(!!c&&c.spans[1]==='Your coach: today\'s plan',geo+': TC-HM-035 and it says what it opens, "Your coach: today\'s plan" - measured "'+(c&&c.spans[1])+'"',c&&c.spans[1]);
      L.say(!!c&&c.sw<=c.cw+1&&!CLIP[geo].clipped,geo+': TC-HM-036 and its words fit at this width - '+(c&&c.sw)+'px of text in a '+(c&&c.cw)+'px box',c&&{sw:c.sw,cw:c.cw});}
    L.say(b.errs.length===0,geo+': zero app errors in the earned state',b.errs.slice(0,3));
    await b.close();
  }
  // --- TC-HM-055 [#549 item (22), finding D and its folded drill-only job; Amber: flags/amber-549-new-here-retires]: 'new' is decided by
  // what the player has DONE, not by a score. Each store has NO puzzle XP and NO ct_train mastery - the only two terms the card read
  // before #549 - so on the base bundle (md5 a19136012900) the card painted in all three, measured at 375x761. Each store is its own
  // assertion, and each first asserts the column rendered (Daily 3 is on it), so an absent Home cannot pass as an absent card.
  // A2-R1 (#549 item (22) fix): the third store was 'opened-a-lesson' (ct_lastlesson seeded) asserting the card GONE - but selectOpening
  // writes ct_lastlesson on the tap itself, so that rule retired the card the moment it was used. Opening is not use: that store now
  // asserts the card is STILL THERE, and TC-HM-056 drives the same path for real. 'watched-the-walkthrough' is the walkthrough's own record.
  for(const [nm,seed,gone] of [['drill-only',{ct_mymistakes:[{fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',uci:'e7e5',played:'a7a6',label:'Mistake'}]},true],
                          ['banked-day',{ct_learnprog:{'Italian Game':{learned:true,days:['2026-11-05']}}},true],
                          ['opened-a-lesson',{ct_lastlesson:'0'},false]]){
    const b=await launch({geo,name:'home-e-used-'+nm+'-'+geo,store:seed});
    await b.open();await SEEDED(b);
    const cards=await CARDS(b);
    if(gone)L.say(!!cards&&cards.some(c=>c.id==='today')&&!cards.some(c=>c.id==='newhere'),
      geo+': TC-HM-055 ['+nm+'] a player with no XP and no learned drill line who has '+nm.replace(/-/g,' ')+' is not new - the column renders and the NEW HERE card does not',cards&&cards.map(c=>c.id));
    else L.say(!!cards&&cards.some(c=>c.id==='today')&&cards.some(c=>c.id==='newhere'),
      geo+': TC-HM-055 ['+nm+'] a player whose only trace is an OPENED lesson (ct_lastlesson, written by the tap itself) has used nothing yet - the column renders and the NEW HERE card is STILL on it',cards&&cards.map(c=>c.id));
    await b.close();
  }
  // RE-KEYED [batch 18 LS31, his pick A on question 277]: a brand new player's card offers First steps, the ten short lessons on how the pieces move. For one who knows the moves (he said so, or he
  // finished the course) it is the first opening again with the promise it had; both are read.
  for(const [who,st,re] of [['a brand new player',{},/First steps: how the pieces move → Ten short lessons, two minutes each\. You move the pieces yourself from the first tap\.$/],['a new player who knows the moves',H.KNOWS,/Learn your first opening → Two minutes, move by move\. Then play it yourself from memory\.$/]]){
    const b=await launch({geo,name:'home-e-promise-'+(st===H.KNOWS?'knows-':'')+geo,store:st});await b.open();await SEEDED(b);
    const t=await b.page.evaluate(()=>{const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');const el=ov?[...ov.querySelectorAll('button')].find(x=>/^NEW HERE/i.test((x.innerText||'').trim())):null;return el?(el.innerText||'').replace(/\s+/g,' ').trim():null;});
    L.say(!!t&&re.test(t)&&!/\bwin\b/i.test(t),
      geo+': TC-HM-055 [promise; finding C, Amber: flags/amber-549-new-here-promise] for '+who+' the NEW HERE card promises what it opens - '+(st===H.KNOWS?'the first opening, move by move, then from memory':'ten short lessons in which he moves the pieces himself')+' - and no "win" that it never delivers',t);
    await b.close();
  }
  {
    const b=await launch({geo,name:'home-e-goal-'+geo,
      store:{ct_daily:{date:TODAY,streak:9,count:5},
             'chesstrainer.progress.v1':{solved:{g0:1},streak:1,best:1,xp:60,online:0,onlineIds:{}}}});
    await b.open();await SEEDED(b);
    const s=await STREAK(b),d=await DAILY3(b);
    L.say(!!s&&s.present===false&&!s.words.fiveGoal&&!s.words.xp&&!!d&&d.head==='🔥 9-day streak'&&d.count==='Today 0 of 3',
      geo+': TC-HM-041 with the five-a-day goal MET (count 5) Home still shows no 5/5 and no XP - only the Today card, with the 9-day streak and its own count',{s,head:d&&d.head,count:d&&d.count});
    await b.close();
  }

  // --- TC-HM-042/043: the Daily 3 dots read ct_daily3, and the first one reads ct_lastlesson.
  {
    const b=await launch({geo,name:'home-e-d3-'+geo,store:{ct_daily3:{date:TODAY,lesson:1,puz:1}}});
    await b.open();await SEEDED(b);
    // the page's own today IS the seed's today - read with the app's own date formula (chess.jsx dstr), so a pin that stopped
    // installing, or a seed read on another day, is red here by name rather than as HM-042..051 going red for no stated reason
    const pageDay=await b.page.evaluate(()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');});
    L.say(pageDay===TODAY,geo+': TC-HM-042 PRECONDITION the page\'s own date is the day the seeded stores carry ('+pageDay+' vs '+TODAY+'), so a run crossing midnight still seeds "today"',{pageDay,TODAY,NOW0:NOW0.toISOString(),pinned:await b.page.evaluate(()=>window.__ctHmDay||null)});
    const d=await DAILY3(b);
    L.say(!!d&&d.marks.join('|')==='✓|✓|'&&d.count==='Today 2 of 3'&&d.next==='Next ›'&&d.sub==='A lesson, puzzle or drill counts for your streak',
      geo+': TC-HM-042 one lesson and one puzzle done ticks the first two dots and leaves the third, counts "Today 2 of 3", still offers "Next ›" and still says "A lesson, puzzle or drill counts for your streak"',d);
    await b.close();
  }
  {
    const b=await launch({geo,name:'home-e-d3done-'+geo,store:{ct_daily3:{date:TODAY,lesson:1,puz:2}}});
    await b.open();await SEEDED(b);
    const d=await DAILY3(b);
    L.say(!!d&&d.marks.join('|')==='✓|✓|✓'&&d.count==='Today 3 of 3'&&d.sub==='done for today'&&d.next==='Puzzles ›',
      geo+': TC-HM-043 all three done ticks all three, counts "Today 3 of 3", says "done for today", and its action reads "Puzzles ›" - there is no Next left',d);
    await b.close();
  }
  {
    const b=await launch({geo,name:'home-e-cont-'+geo,store:{ct_lastlesson:'0'}});
    await b.open();await SEEDED(b);
    const d=await DAILY3(b);
    const goOn=(geo==='se'?'':'Continue: ')+'Italian Game';   // KEYED AGAIN batch 18, 24 Dec 2026 (his pictures): the three dots and Next stay on one line, and a 320 wide phone has room for the name, not for the word before it
    L.say(!!d&&d.labels[0]===goOn&&d.marks[0]==='',
      geo+': TC-HM-044 with a lesson in progress the first dot names it - "'+goOn+'" instead of "Lesson" [#550 Today card; was "1 lesson"], the whole name in the page\'s own text and three dots on the screen where it is too long (gate 453, TC-HM11i). This is the ONLY place on Home that a half-finished lesson is surfaced, because the CONTINUE card that would have done it is one of the three dead blocks in TC-HM-009',d&&d.labels);
    await b.close();
  }

  // --- TC-HM-045: the at-risk wording. TC-HM-046: and no banner beside it (it was built and never drawn; batch 18 HM20 took it out).
  {
    const b=await launch({geo,name:'home-e-risk-'+geo,
      store:{ct_daily:{date:YDAY,streak:6,count:3},
             'chesstrainer.progress.v1':{solved:{g0:1},streak:1,best:1,xp:60,online:0,onlineIds:{}}}});
    await b.open();await SEEDED(b);
    const c=await COACHLINE(b),dead=await DEAD(b);
    L.say(!!c&&c.spans[0]==='⚠️'&&c.spans[1]==='Keep your streak: a lesson, puzzle or drill today'&&c.spans[2]==='dismiss',
      geo+': TC-HM-045 with yesterday\'s streak unextended the coach line becomes the warning - ⚠️, "Keep your streak: a lesson, puzzle or drill today" (batch 18 HM24: was "do a lesson or puzzle today"; #550: was "do your Daily 3 today", and Home has no card called Daily 3 now; a31: any one keeps it), and the affordance changes from "open" to "dismiss"',c&&c.spans);
    L.say(!!dead&&!dead.riskHeading&&!dead.riskBody&&!dead.riskDismiss,
      geo+': TC-HM-046 the coach line is the only warning: the full at-risk banner, out of the code since batch 18 HM20 (nothing ever drew it), is absent in the state it was written for - no "<n>-day streak at risk" heading, no "Do one lesson or puzzle today to keep it going", no ✕ Dismiss button',dead);
    await b.close();
  }
}
if(blk('E'))for(const geo of ['se','kunal730'].filter(g=>GEOS.includes(g)))ST.play('E '+geo,()=>blkE(geo));

// =========================================================================================================
// HM-F  Taps on the cards, including the one that does not work.  TC-HM-047 … TC-HM-050.
// =========================================================================================================
const blkF047=async()=>{
  // #550 jobs/build-home-one-today-card: the strip that this tap used to be on has left Home. What it carried - XP and the five-a-day goal -
  // stays on the Puzzles roadmap header, and the Today card with its lesson done is what takes the player there.
  // RE-KEYED [batch 18 PZ16, his question 270 answer A]: the header carries XP and Home's own day - '4-day streak 1 of 3' - where the five-a-day goal ('2 / 5') stood.
  const b=await launch({geo:'kunal730',name:'home-f-streaktap',store:{ct_daily:{date:TODAY,streak:4,count:2},ct_daily3:{date:TODAY,lesson:1,puz:0},
    'chesstrainer.progress.v1':{solved:{g0:1,g1:1},streak:2,best:3,xp:120,online:0,onlineIds:{}}}});
  await b.open();await SEEDED(b);
  const tapped=await TAP(b,/^🔥 .*\bToday 1 of 3\b/,1400);
  const txt=await rootText(b);
  L.say(tapped&&!await homeUp(b)&&/📅 Today · 4-day streak 1 of 3/.test(txt)&&/⭐ 120 points/.test(txt),
    '375x730: TC-HM-047 with today\'s lesson done, the Today card goes to the puzzle roadmap - and the roadmap header carries "⭐ 120 points" and the same day as the card, "Today · 4-day streak 1 of 3"',{tapped,txt:txt.slice(0,140)});
  await b.close();
}
if(blk('F'))ST.play('F TC-HM-047',blkF047);
const blkF048=async()=>{
  // AND AGAIN [batch 18 LS31, his pick A on question 277]: a brand new player's first lesson is First steps, the course, as on the New here card; for a new player who knows the moves it is the first opening, as it was.
  {const b0=await launch({geo:'kunal730',name:'home-f-d3tap-course'});await b0.open();await H.states['home'](b0);const t0=await TAP(b0,/^🔥 .*\bToday 0 of 3\b/,2200);const w0=await WHERE(b0);
    L.say(t0&&!w0.home&&w0.course,'375x730: TC-HM-048 on a fresh store the Today card\'s Next opens First steps, as the NEW HERE card does, and Home comes down',w0);await b0.close();}
  const b=await launch({geo:'kunal730',name:'home-f-d3tap',store:H.KNOWS});await b.open();await H.fresh(b,H.KNOWS);
  const tapped=await TAP(b,/^🔥 .*\bToday 0 of 3\b/,2200);
  // RE-KEYED to the new value [#557 HM11, batch 18 B13; jobs/the-streak-card-opens-the-first-lesson-2026-12-23, his idea 2 of 7]: for a new player the
  // Today card's Next is his first lesson, the one the NEW HERE card opens; it was Discover. Discover is still where it goes once the app has been used and
  // there is no lesson to go on with - the second launch below, which is what this case read before. Gate 453 owns the route.
  const nw=await b.page.evaluate(()=>({lesson:!!document.querySelector('[data-ct="lesson-note"]'),ll:localStorage.getItem('ct_lastlesson')}));
  L.say(tapped&&!await homeUp(b)&&nw.lesson&&nw.ll==='0',
    '375x730: TC-HM-048 for a new player who knows the moves the Today card\'s Next opens the first lesson (ct_lastlesson "0", as the NEW HERE card does), and Home comes down',nw);
  await b.close();
  const b2=await launch({geo:'kunal730',name:'home-f-d3tap-used',store:{ct_demodone:'1'}});await b2.open();
  const t2=await TAP(b2,/^🔥 .*\bToday 0 of 3\b/,1400);
  L.say(t2&&!await homeUp(b2)&&/What do you want to learn\?/.test(await rootText(b2)),
    '375x730: TC-HM-048 once the app has been used, with no lesson in progress, the Today card\'s Next goes to Discover to pick one, and Home comes down',(await rootText(b2)).slice(0,80));
  await b2.close();
}
if(blk('F'))ST.play('F TC-HM-048',blkF048);
const blkF049=async()=>{
  const b=await launch({geo:'kunal730',name:'home-f-coachtap'});await b.open();await H.states['home'](b);
  await TAP(b,/^🎓/,2200);
  // RE-KEYED to the new value [#554 job 28, q28 pick A]: the coach line opens the coach's plan SHEET over Home (it went straight to the lesson it recommended). Gate 248 owns the route; here: the sheet is up and the lesson is NOT.
  const yc=await b.page.evaluate(()=>{const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};const leaf=(re)=>[...document.querySelectorAll('div,span')].find(e=>(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)&&re.test((e.textContent||'').trim())&&vis(e));
    return {sheet:!!leaf(/^Your coach$/)&&!!leaf(/^Today's plan$/),lesson:!!document.querySelector('[data-ct="lesson-note"]')};});
  L.say(yc.sheet&&!yc.lesson,
    '375x730: TC-HM-049 the coach line opens the coach\'s plan sheet over Home (Your coach, Today\'s plan) and does not take the player to a lesson - q28 pick A; it went straight to the lesson it recommended until #554',yc);
  await b.close();
}
if(blk('F'))ST.play('F TC-HM-049',blkF049);
// --- TC-HM-050: WAS THE DEFECT'S TRIPWIRE, NOW ASSERTS THE FIX. Measured at both geometries with a real mouse
// click at a rect taken first. FLIPPED AT #425, which is what the previous version of this comment asked for:
// "THIS ASSERTION IS THE DEFECT'S TRIPWIRE - when the handler is fixed it goes RED, and that red is the
// confirmation the fix landed. Flip it then, not before." The handler is now
// onClick={()=>{setHomeScreen(false);setMode('learn');selectOpening(start);}} at chess.jsx:4552.
// TWO LINE NUMBERS IN THE OLD COMMENT HAD DRIFTED and are corrected here rather than repeated: it cited the
// handler at chess.jsx:4324 and selectOpening at chess.jsx:2899; they are 4552 and 2971 on this tree. That is the
// #399 / gate-47 class - a control recipe naming line numbers that have moved - and a comment is the one place
// nothing re-derives the number, so it is the place it rots.
const blkF050=async(geo)=>{
  // RE-KEYED [batch 18 LS31, his pick A on question 277]: on a fresh store the card opens First steps; everything below this line is about the lesson it opens for a new player who knows the moves, so it is read
  // from that store. The two claims about the card itself - what it names comes up, and Home comes down with it - are read for the course here first.
  {const b0=await launch({geo,name:'home-f-newhere-course-'+geo});await b0.open();await H.states['home'](b0);const t0=await TAP(b0,/^NEW HERE/,2200);const w0=await WHERE(b0);
    L.say(t0&&w0.course,geo+': TC-HM-050a on a fresh store the NEW HERE card LOADS what it names, First steps: the course\'s own board is up',w0);
    L.say(t0&&w0.home===false&&w0.homeCoversMiddle===false,geo+': TC-HM-050b and Home COMES DOWN with it',{home:w0.home,homeCoversMiddle:w0.homeCoversMiddle});await b0.close();}
  const b=await launch({geo,name:'home-f-newhere-'+geo,store:H.KNOWS});await b.open();
  await H.fresh(b,H.KNOWS);
  const before={ll:await LS(b,'ct_lastlesson'),home:await homeUp(b),
    lesson:await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-note"]'))};
  const box=await b.page.evaluate(()=>{const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
    const el=ov?[...ov.querySelectorAll('button')].find(x=>/^NEW HERE/.test((x.innerText||'').trim())):null;
    if(!el)return null;const r=el.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2,h:Math.round(r.height),top:Math.round(r.top)};});
  L.say(!!box,geo+': the NEW HERE card is on the Home of a new player who knows the moves and has a rect to tap (precondition; without it everything below passes by measuring an absent card)',box);
  if(box)await b.page.mouse.click(box.x,box.y);
  await b.settle(3000);
  const after=await b.page.evaluate(()=>{
    const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
    const mid=ov?document.elementFromPoint(Math.round(innerWidth/2),Math.round(innerHeight/2)):null;
    return {home:!!ov,lesson:!!document.querySelector('[data-ct="lesson-note"]'),
      board:[...document.querySelectorAll('div')].some(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')),
      homeCoversMiddle:!!(ov&&mid&&ov.contains(mid)),
      ll:(()=>{try{return localStorage.getItem('ct_lastlesson');}catch(e){return null;}})()};});
  // The two halves are asserted SEPARATELY and deliberately. "The lesson loaded" was already true while the
  // defect was live - that is exactly why the card looked dead - so a single combined assertion would not say
  // which half regressed. The load half is the precondition for the dismissal half meaning anything at all.
  L.say(!!box&&before.ll===null&&!before.lesson&&after.ll==='0'&&after.lesson===true&&after.board===true,
    geo+': TC-HM-050a the NEW HERE card LOADS the lesson - ct_lastlesson null -> "0", [data-ct="lesson-note"] and a painted 8x8 board both appear. This half was ALREADY TRUE while the defect was live and is kept as the precondition for 050b: without it, "Home came down" could pass on a card that navigated nowhere',
    {before,after,box});
  L.say(!!box&&after.home===false&&after.homeCoversMiddle===false,
    geo+': TC-HM-050b FIXED AT #425 - and Home COMES DOWN with it, so a brand-new user\'s one primary call to action visibly does something. Until #425 the Home overlay stayed mounted and stayed the element at the centre of the screen three seconds after the tap, so the only visible change was the Daily 3 dot switching to "Continue: Italian Game". Measured here as the zIndex-500 overlay being absent AND not the elementFromPoint at the viewport centre - two readings, because "absent" and "not covering" fail differently',
    {home:after.home,homeCoversMiddle:after.homeCoversMiddle});
  L.say(b.errs.length===0,geo+': zero app errors across the NEW HERE tap',b.errs.slice(0,3));
  // TC-HM-053 [#548 item (154); jobs/new-user-first-lesson-journey-2026-09-27, Kunal's 'home' on Finding A]: CLOSING THAT LESSON GOES
  // BACK HOME. The lesson's only close control (aria-label "Close lesson") used to land a brand-new player on Discover, a screen they had
  // never seen. The intro card is dismissed first by its own button, found by text.
  if(box&&after.lesson){
    await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(g)g.click();});await b.settle(600);
    // A2-R1: the walkthrough is played to its END before the close, because reaching the end is what retires the card (TC-HM-054).
    let ended=false;try{await LD.toEnd(b);ended=(await LD.playBtnLabel(b))==='↻';}catch(e){}
    L.say(ended,geo+': TC-HM-054 PRECONDITION the walkthrough was played to its end (the play control reads the replay arrow) before the close',{ended});
    const cl=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button[aria-label="Close lesson"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});if(!x)return false;x.click();return true;});
    await b.settle(900);
    const h=await homeUp(b),disc=await b.page.evaluate(()=>/What do you want to learn\?/.test(document.body.innerText||''));
    L.say(cl,geo+': TC-HM-053 PRECONDITION the lesson\'s Close control was found and tapped',{cl});
    L.say(cl&&h===true,geo+': TC-HM-053 closing the lesson the NEW HERE card opened lands on HOME (the overlay is back), not on Discover',{homeUp:h,discoverText:disc});
    // TC-HM-054 [#549 item (22), finding D; Amber: flags/amber-549-new-here-retires]: and the card it came from is GONE. Measured on the
    // #549 base bundle (md5 a19136012900) at 375x761 it was byte-identical here, 'START HERE' beside Daily 3's 'Continue: Italian Game'.
    if(cl&&h===true){await SEEDED(b);
      const c2=await CARDS(b);
      L.say(!!c2&&c2.some(c=>c.id==='today')&&!c2.some(c=>c.id==='newhere'),geo+': TC-HM-054 back on Home after the walkthrough the NEW HERE card opened has reached its end, the NEW HERE card has RETIRED (the Today card is on the column and NEW HERE is not), so Home no longer says "Start here" beside "Continue" for the same lesson',c2&&c2.map(c=>c.id));
      await b.open();await SEEDED(b);const c3=await CARDS(b);
      L.say(!!c3&&c3.some(c=>c.id==='today')&&!c3.some(c=>c.id==='newhere'),geo+': TC-HM-054 and after a RELOAD it stays retired - the end of the walkthrough is recorded, not held in memory',c3&&c3.map(c=>c.id));}
  }
  await b.close();
  // TC-HM-056 [#549 item (22) A2-R1 fix]: OPENING THE LESSON IS NOT USING IT. The real path antagonist A drove: a fresh store, tap NEW
  // HERE, back to Home about a second later (Got it, then Close lesson, long before the walkthrough ends), then a reload. On 4471c98's
  // bundle the card was gone both times, because selectOpening writes ct_lastlesson on the tap and that alone retired it.
  {
    const b2=await launch({geo,name:'home-f-056-'+geo,store:H.KNOWS});await b2.open();await H.fresh(b2,H.KNOWS);   // LS31: the player whose card opens a lesson
    const bx=await b2.page.evaluate(()=>{const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
      const el=ov?[...ov.querySelectorAll('button')].find(x=>/^NEW HERE/.test((x.innerText||'').trim())):null;if(!el)return null;const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});
    if(bx)await b2.page.mouse.click(bx.x,bx.y);
    await b2.settle(1000);
    await b2.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(g)g.click();});await b2.settle(300);
    const ll=await LS(b2,'ct_lastlesson');
    const cl=await b2.page.evaluate(()=>{const x=[...document.querySelectorAll('button[aria-label="Close lesson"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});if(!x)return false;x.click();return true;});
    await b2.settle(900);
    L.say(!!bx&&ll==='0'&&cl,geo+': TC-HM-056 PRECONDITION the NEW HERE card was tapped, the lesson opened (ct_lastlesson "0", written by the tap) and its Close control was tapped about a second later',{bx,ll,cl});
    await SEEDED(b2);const c1=await CARDS(b2);
    L.say(!!c1&&c1.some(c=>c.id==='today')&&c1.some(c=>c.id==='newhere'),geo+': TC-HM-056 back on Home a second after opening the lesson, the NEW HERE card is STILL there - opening a lesson is not using it',c1&&c1.map(c=>c.id));
    await b2.open();await SEEDED(b2);const c2=await CARDS(b2);
    L.say(!!c2&&c2.some(c=>c.id==='today')&&c2.some(c=>c.id==='newhere'),geo+': TC-HM-056 and after a RELOAD the NEW HERE card is still there',c2&&c2.map(c=>c.id));
    L.say(b2.errs.length===0,geo+': TC-HM-056 zero app errors across the open-and-return path',b2.errs.slice(0,3));
    await b2.close();
  }
}
if(blk('F'))for(const geo of ['se','kunal730'].filter(g=>GEOS.includes(g)))ST.play('F TC-HM-050..056 '+geo,()=>blkF050(geo));
// TC-HM-053b, THE OVER-APPLICATION CONTROL: a lesson opened from DISCOVER still closes to Discover - the NEW HERE route is the only one changed.
const blk053b=async(geo)=>{
  const D=require('../drive/lesson');const b=await launch({geo,name:'home-053b-'+geo,store:{}});await b.open();let ok=true;
  try{await D.openLesson(b,'Openings',0);await b.settle(600);await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(g)g.click();});await b.settle(500);}catch(e){ok=false;}
  const cl=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button[aria-label="Close lesson"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});if(!x)return false;x.click();return true;});
  await b.settle(900);
  // ON DISCOVER means the group list the lesson came from (its lesson rows, the ♔/♚-badged buttons drive/lesson.js's rows() reads) or
  // Discover's own heading - the first draft read only the heading, which a drilled-in group list does not show, and went red on main too.
  const h=await homeUp(b),disc=await b.page.evaluate(()=>/What do you want to learn\?/.test(document.body.innerText||'')||[...document.querySelectorAll('button')].some(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&(()=>{const r=x.getBoundingClientRect();return r.width>200&&r.bottom>0&&r.top<innerHeight;})()));
  L.say(ok&&cl&&h===false&&disc,geo+': TC-HM-053b a lesson opened from Discover still closes to Discover, not Home',{ok,cl,homeUp:h,discover:disc});
  await b.close();
}
for(const geo of ['kunal730'])ST.play('TC-HM-053b '+geo,()=>blk053b(geo));

// --- TC-HM-050c: THE UNTESTED HALF OF 050's INPUT SPACE, and the assertion that pins setMode rather than only
// setHomeScreen. Everything above taps a card on a FRESH BOOT, where `mode` is already 'learn' by its own
// useState default (chess.jsx:1972), so setHomeScreen(false) alone is sufficient there and the gate cannot tell
// the two fixes apart. But Home is re-openable from inside Play, Puzzles and Review (chess.jsx:5013, 5014, 6518
// and the play-setup back button at 4864), and the cards still render, so there is a reachable state where mode
// is NOT 'learn' and a card that only dismisses Home reveals whatever screen `mode` names instead of the lesson.
// This is #385's rule: a gate that enters a state by the shortest route often enters the wrong one.
//
// IT RUNS OVER ALL THREE LESSON-REACHING CARDS, AND THAT IS THE WHOLE POINT OF THE #425 ANTAGONIST VETO.
// #425's first draft fixed NEW HERE alone and published classSwept {found:9, fixed:1, left:0}. Both blind
// antagonists independently measured that as FALSE: under this assertion's own criterion the class has THREE
// portrait members, and on the #425 pre-veto bundle the other two landed the player IN A COMPUTER GAME rather
// than on a lesson - strictly worse than the P0 being fixed, because selectOpening calls setGame(), so a live
// game would be destroyed. A brand-new user reaches it in five taps. Looping the assertion over the three cards
// is what stops "the class was swept" from being a sentence rather than a measurement.
const blkFmode=async(geo)=>{
  // {label, seed, match, why} - the seed is what makes each card RENDER, stated per card so a card that stops
  // rendering fails its own precondition instead of silently dropping out of the loop.
  const CARDS=[
    {id:'NEW HERE',      seed:H.KNOWS,             re:/^NEW HERE/,   src:'chess.jsx _newhere, openFirstLesson'},   // RE-KEYED [batch 18 LS31]: the card opens a lesson for a new player who knows the moves
    {id:'NEW HERE, brand new', seed:{},            re:/^NEW HERE/,   src:'chess.jsx _newhere, openFirstSteps',lands:'course'},   // and for a brand new one First steps, the course, which is a page of Discover and needs the mode as well
    // the coach line left this class at #554 job 28 (q28 pick A): it opens the plan sheet and no longer lands on a lesson; TC-HM-049 and gate 248 pin its new value
    {id:'Today',         seed:{ct_lastlesson:'0'}, re:/^\u{1F525} .*Today [0-3] of 3/u, src:'chess.jsx _today goNext'},   // #550: the Daily 3 card is the one Today card
  ];
  for(const card of CARDS){
    const b=await launch({geo,name:'home-f-mode-'+geo+'-'+card.id.replace(/\s+/g,'')});await b.open();
    await H.fresh(b,card.seed);
    await b.tile('Play');await b.settle(900);
    const inPlay=await b.page.evaluate(()=>({home:!![...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500'),
      setupSheet:!!document.querySelector('[data-ct="setup-sheet"]')}));
    // BOTH conditions, and the second carries the claim. The first draft asserted only that Home was down while
    // its message said "the app is genuinely in mode play" - which Home being down does not establish. That is
    // load-bearing: this precondition is the ONLY thing keeping the landing assertion non-vacuous, because in
    // mode 'learn' every card lands on the lesson for the wrong reason. [data-ct="setup-sheet"] renders only
    // under mode==='play' && playSetup && !homeScreen (chess.jsx:4861), so its presence entails the mode.
    L.say(inPlay.home===false&&inPlay.setupSheet===true,
      geo+' ['+card.id+']: TC-HM-050c precondition 1 - the Play tile took Home down AND the play setup sheet is mounted, which is what establishes mode==="play". Asserting Home is down alone would NOT establish the mode',inPlay);
    // back to Home via the setup sheet's own '‹ Home' (chess.jsx:4864): no aria-label, no title, only that
    // inner text, and scoped to [data-ct="setup-sheet"] because a second '‹ Home' exists at chess.jsx:4639.
    // The first version matched aria-label/title =~ /back|home/ and hit another sheet's "Back", so the tap never
    // reached Home - caught by this precondition going red rather than by the assertion below passing wrongly.
    const back=await b.page.evaluate(()=>{const sheet=document.querySelector('[data-ct="setup-sheet"]');
      const bs=[...(sheet||document).querySelectorAll('button')].filter(x=>/^‹\s*Home$/.test((x.innerText||'').trim())||(x.getAttribute('data-ct')==='setup-home'&&x.getAttribute('aria-label')==='Home'));   /* batch 18 LY24: the house corner, named Home */
      if(bs.length!==1)return {n:bs.length};bs[0].click();return {n:1};});
    const reHome=await b.page.evaluate((rs)=>{const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
      if(!ov)return {home:false,card:false};
      const r=new RegExp(rs,'u');
      const el=[...ov.querySelectorAll('button'),...ov.querySelectorAll('div[onclick],div')].find(x=>r.test((x.innerText||'').replace(/\s+/g,' ').trim()));
      if(!el)return {home:true,card:false};
      el.scrollIntoView({block:'center'});const q=el.getBoundingClientRect();
      return {home:true,card:true,x:q.left+q.width/2,y:q.top+q.height/2};},card.re.source);
    L.say(back&&back.n===1&&reHome.home===true&&reHome.card===true,
      geo+' ['+card.id+']: TC-HM-050c precondition 2 - Home re-opens from the play setup sheet with mode still "play", and this card is STILL on it. Both preconditions are asserted because if either fails the assertion below passes by never reaching the state it names',
      {back,reHome});
    if(reHome.card)await b.page.mouse.click(reHome.x,reHome.y);
    await b.settle(3000);
    const land=await b.page.evaluate(()=>{const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
      const t=((document.querySelector('#root')||document.body).innerText||'').replace(/\s+/g,' ');
      return {home:!!ov,lesson:!!document.querySelector('[data-ct="lesson-note"]'),course:!!document.querySelector('[data-ct="fs-board"]'),
        inGame:!!document.querySelector('[data-ct="play-home"]')||/\u{1F916}\s*Computer\s*\d+/u.test(t),
        txt:t.slice(0,110)};});
    // THREE clauses, and inGame is the one the veto added. "lesson===true" alone would have caught the two
    // broken cards here, but it would not have SAID what went wrong; inGame names the screen the player is
    // actually dropped onto, which is the difference between "this did not work" and a defect report.
    L.say(land.home===false&&(card.lands==='course'?land.course:land.lesson)===true&&land.inGame===false,
      geo+' ['+card.id+']: TC-HM-050c this card lands on '+(card.lands==='course'?'FIRST STEPS':'the LESSON')+', not on whatever screen mode already named, when mode was "play" when Home opened ('+card.src+'). This is the assertion that pins setMode(\'learn\') specifically: a fix that added only setHomeScreen(false) passes TC-HM-050a and 050b and FAILS HERE, because selectOpening (chess.jsx:2971) sets openIdx, lastLesson and the whole lesson state but never touches mode. Proved non-vacuous at #425 against a bundle built by removing exactly the setMode token (md5 adb1bb5eceb7): 14 PASS / 1 FAIL, the one FAIL being this line',
      land);
    L.say(b.errs.length===0,geo+' ['+card.id+']: zero app errors across the mode-play tap',b.errs.slice(0,3));
    await b.close();
  }
}
if(blk('F'))for(const geo of ['se','kunal730'].filter(g=>GEOS.includes(g)))ST.play('F mode cards '+geo,()=>blkFmode(geo));

// =========================================================================================================
// HM-G  US-HM-11 OVER ITS WHOLE CLASS, ENUMERATED AT RUNTIME, ON BOTH STORE SHAPES.  TC-HM-051a … TC-HM-051d.
// jobs/class-clause-instance-case-2026-09-28, band-14 remainder. Authored by test-authoring__1791103076029 on
// 2026-10-04 against origin/main 2e5f30b; default geometry set corrected and R36 criterion 1 re-derived by
// test-authoring__1791275896214 on 2026-10-06; THE SECOND ROSTER, FOR THE EARNED STORE, added by
// test-authoring__1791362299920 on 2026-10-07 against origin/main 97393a6, app.js md5 d0d4206809ae,
// stamp '#490 - 2026-10-06 23:33 ET' read from the SERVED page on every launch [measurement rule 5].
//
// WHY THIS BLOCK EXISTS AND WHY IT IS NOT MORE INPUTS IN BLOCK F. US-HM-11's heading quantifies over a class -
// "Every card on Home that opens a screen brings Home down with it, and lands on the screen it named" - and
// block F's TC-HM-050c drives a HAND-WRITTEN THREE-MEMBER ARRAY (NEW HERE, coach line, Daily 3). A literal list
// is the shape the clause was filed against: it cannot notice a control that was added, and it cannot notice a
// control that stopped rendering, so "the class was swept" stays a sentence. This block enumerates the controls
// OFF THE RUNNING SCREEN and asserts the population itself, which is what makes the loop a measurement.
//
// THE COUNTS, MEASURED, AND THE FIRST READING OF THEM CORRECTED IN PLACE [R18]. MEASURED by enumerating every
// clickable control in the Home overlay and then TAPPING each one from the mode==='play' state: ON A FRESH
// STORE the overlay holds FOURTEEN clickable controls, of which SEVEN take Home down and SEVEN leave it up.
// Block F drives three of the seven, so FOUR navigating controls - the four tiles - had no dismissal coverage
// of any kind before this block.
//
// WITHDRAWN BEFORE IT WAS HANDED OVER, because it was wrong in the direction that flattered the finding: this
// header first read "the denominator is seven, not nine", calling the job's and US-HM-11's own figure of nine
// navigating controls an error. IT IS NOT AN ERROR. US-HM-11's prose names its nine - "the four tiles, the
// streak card, the Daily 3 card, the coach line, Continue, and NEW HERE" - and TWO of those render only on an
// EARNED store: the streak card (EARNED_SIG above carries 'streak' and no 'newhere') and the Daily 3 card in
// its 'Continue: …' form, which is what it becomes when ct_lastlesson is set.
//
// AND THAT WITHDRAWAL IS NOW DISCHARGED, which is the whole of this 2026-10-07 change. The 2026-10-04 and
// 2026-10-06 versions ran ONE store shape, H.fresh(b,{}), so 7 was the fresh-store navigating population and 9
// was the population across both - and the two earned-store variants stayed UNDRIVEN for dismissal, named as
// "the concrete next step on this job" in this header for three days. The remedy is A SECOND ROSTER AND A SEED,
// not a bigger roster for the fresh store: the loop, the kind declaration, the scroll-and-hit precondition and
// all four assertions below take it unchanged. HOME_STORES is what drives them twice.
//
// THE EARNED ROSTER IS MEASURED AND THEN DECLARED, NEVER THE OTHER WAY ROUND. Enumerated at kunal730 on
// #490 BEFORE a line of it was written, with the earned store seeded:
//   fresh   ☰ · 👋 · "Daily 3 … 1 lesson" · "NEW HERE? START HERE" · 🔭 · 🧩 · 🔍 · ♟ · 🎓 · Colours & pieces
//           · Style · 🎬 · 💬 · intro(div)                                                        = 14
//   earned  ☰ · 👋 · "Daily 3 … Continue: …" ·        (NEW HERE GONE)        · 🔭 · 🧩 · 🔍 · ♟ · 🎓
//           · Colours & pieces · Style · 🎬 · 💬 · intro(div) · "🔥 4 DAYS ⭐ 120 XP 2/5 TODAY"(div) = 14
// So the earned shape is not "the fresh shape plus two": it TRADES newhere for streak, and the counts are
// equal by coincidence. Asserting a count would have been green on either roster; the population assertion
// compares the id SET, which is why it can tell them apart.
//
// AND THE SECOND ROSTER IS WORTH MORE THAN THE TWO CONTROLS IT ADDS, which was not obvious before measuring:
// THE DAILY 3 CARD CHANGES WHERE IT GOES. chess.jsx:5642's handler is
//   setHomeScreen(false); if(!L&&lastLesson!=null&&LIB[lastLesson]){setMode('learn');selectOpening(lastLesson);}
//   else if(!L){setMode('learn');setOpenIdx(null);} else {setMode('puzzle');}
// so on a fresh store it lands on DISCOVER and on an earned store it opens THAT LESSON. One control, two
// declared destinations, and the one-store form could only ever assert one of them. TC-HM-051d is the
// assertion that now distinguishes them, and a handler that stopped honouring ct_lastlesson would red in the
// earned pass while staying green in the fresh one.
// SINCE #557 HM11 (batch 18 B13) BOTH STORES LAND ON A LESSON: the fresh one on the first lesson (it was Discover), the earned one on the
// lesson in ct_lastlesson. The earned pass still reds for a handler that ignores ct_lastlesson: that store has used the app (120 XP), so
// such a handler goes to Discover there.
// SINCE LS31 (batch 18, seat B9; his pick A on question 277) A BRAND NEW PLAYER'S FIRST LESSON IS FIRST STEPS, THE COURSE: on the fresh store Today and New here land on it. What they did on that
// store until then - land on the first opening - is what they do for a new player who KNOWS the moves: he said so, or his account with games is linked, or he has finished a game here. Those are three
// more shapes below, where the two are driven (the other controls are the fresh store's).
//
// The seven that leave Home up on a fresh store are not a gap: ☰, 👋,
// Colours & pieces, Style, 🎬, 💬 and the intro block all open a sheet OVER Home or do nothing, and
// chess.jsx's ☰ handler is `onClick={()=>setMenuOpen(true)}` with no setHomeScreen call at all. US-HM-11's
// clause does not reach them, so counting them as uncovered would have widened the gate onto controls the
// story does not speak about.
//
// THE KIND IS A DECLARATION ASSERTED IN BOTH DIRECTIONS, not a requirement to navigate. This is the shape
// 40-reachability.js's DENOM_KIND and HDR_DEPTH_KIND already use in this suite, and it is the only form that
// is falsifiable both ways: a 'sheet' control that starts dismissing Home reds, and a 'screen' control that
// stops dismissing it reds. A one-sided loop over the navigating controls alone would have been satisfied by
// the app dismissing Home on every tap, which is a worse screen than the one the clause is about.
const HOME_ROSTER=[
  // id              kind      lands            what it is, and the measurement behind the declaration
  {id:'home-menu',     kind:'sheet'                }, // chess.jsx: onClick={()=>setMenuOpen(true)}, no setHomeScreen
  {id:'wave',          kind:'sheet'                }, // the sign-in / account sheet, fixed in the overlay's top-right
  {id:'today',         kind:'screen', lands:'course'}, // #557 HM11 (batch 18 B13): on a FRESH store it opens the first lesson, as NEW HERE does; it was 'learn' (Discover), which is now only for a used app with no lesson to go on with (TC-HM-048, gate 453). LS31: a brand new player's first lesson is First steps
  {id:'newhere',       kind:'screen', lands:'course'},
  {id:'tile-discover', kind:'screen', lands:'learn'},
  {id:'tile-puzzles',  kind:'screen', lands:'puzzle'},
  {id:'tile-review',   kind:'screen', lands:'review'},
  {id:'tile-play',     kind:'screen', lands:'play'},
  {id:'coachline',     kind:'sheet'                }, // RE-KEYED [#553 B3, q28 pick A; Amber: flags/amber-553-coach-line-opens-the-plan]: the line opens the coach's plan sheet over Home (it went straight to the suggested lesson); gate 248 asserts the sheet
  {id:'home-look',     kind:'sheet'                }, // the Look and feel picker, [data-ct="look"], drawn over Home
  // stylerow LEFT Home at #555 (B2, AUD-H06, his answer 'one'): the style is chosen inside Look and feel, so Home has one look button
  {id:'home-preview',  kind:'sheet'                }, // 🎬 the preview gallery (dev)
  {id:'home-problem',  kind:'sheet'                }, // Report a problem's sheet (RE-KEYED batch 18 HM26: it was the developer's 💬, home-feedback)
  {id:'intro',         kind:'sheet'                }, // the animated title block: it carries an onclick and does not navigate
];
// THE EARNED ROSTER. Same loop, same kinds, same assertions - a roster and a seed, which is what the job asked
// for. newhere is GONE (chess.jsx:5651, "new" is defined as no XP and nothing learned), streak is PRESENT as a
// DIV WITH AN onclick rather than a button (chess.jsx:5620 returns a <div onClick={goPz}>), and daily3's
// declared landing changes from 'learn' to 'lesson' for the reason quoted in the header above.
const HOME_ROSTER_EARNED=[
  {id:'home-menu',     kind:'sheet'                },
  {id:'wave',          kind:'sheet'                },
  {id:'today',         kind:'screen', lands:'lesson'}, // 'Continue: <lesson>' - setMode('learn'); selectOpening(lastLesson)
  // #550 jobs/build-home-one-today-card: the 'streak' strip (a div with an onclick, which landed on the puzzle roadmap) has LEFT Home, so
  // this roster is 13 and the puzzle landing it carried moves to the third store shape below, where the Today card's Next goes there.
  {id:'tile-discover', kind:'screen', lands:'learn'},
  {id:'tile-puzzles',  kind:'screen', lands:'puzzle'},
  {id:'tile-review',   kind:'screen', lands:'review'},
  {id:'tile-play',     kind:'screen', lands:'play'},
  {id:'coachline',     kind:'sheet'                }, // RE-KEYED [#553 B3, q28 pick A; Amber: flags/amber-553-coach-line-opens-the-plan]: the line opens the coach's plan sheet over Home (it went straight to the suggested lesson); gate 248 asserts the sheet
  {id:'home-look',     kind:'sheet'                },
  // stylerow LEFT Home at #555 (B2, AUD-H06, his answer 'one'): the style is chosen inside Look and feel, so Home has one look button
  {id:'home-preview',  kind:'sheet'                },
  {id:'home-problem',  kind:'sheet'                },
  {id:'intro',         kind:'sheet'                },
];
// THE EARNED SEED IS THE ONE BLOCK E ALREADY USES, deliberately, so this block introduces no new fixture to
// disagree with: ct_daily {date:TODAY,streak:4,count:2} plus the puzzle progress at xp 120 is TC-HM-037's own
// store (49-home.js block E), and ct_lastlesson:'0' is TC-HM-044's. date is TODAY and not YDAY on purpose -
// yesterday's date would raise the streak-at-risk path (chess.jsx:5648) and change the coach line's kind
// mid-loop, which would make this roster measure a third store shape without declaring it.
// #550 THE THIRD SHAPE, 'lessondone': the earned store with today's lesson done (ct_daily3 lesson 1), so the Today card's Next goes to the
// PUZZLE ROADMAP - the destination the removed strip used to carry, now reached from the one card. Same 13 controls as earned.
const HOME_ROSTER_LESSONDONE=HOME_ROSTER_EARNED.map(r=>r.id==='today'?{id:'today',kind:'screen',lands:'puzzle'}:r);
const HOME_ROSTER_KNOWS=HOME_ROSTER.map(r=>r.lands==='course'?{id:r.id,kind:'screen',lands:'lesson'}:r);
// LS27: where 320 has no room for the coach line (a new player's Home there) the Coach is a button in the look row, and it opens the same page over Home
const rosterAt=(geo,S)=>NOLINE(geo,!!S.isNew)?S.roster.map(r=>r.id==='coachline'?{id:'home-coach-door',kind:'sheet'}:r):S.roster;
const HOME_STORES=[
  {store:'fresh',  roster:HOME_ROSTER,        seed:{}, isNew:true},
  {store:'knows',  roster:HOME_ROSTER_KNOWS,  seed:H.KNOWS, isNew:true, only:['today','newhere']},
  // 24 Dec 2026 (the orchestrator's finding after LS31): an account of his with games, and a game finished here, say that he knows the moves as well as his own word does
  {store:'linked', roster:HOME_ROSTER_KNOWS,  seed:H.LINKED, isNew:true, only:['today','newhere']},
  {store:'played', roster:HOME_ROSTER_KNOWS,  seed:H.played(), isNew:true, only:['today','newhere']},
  {store:'earned', roster:HOME_ROSTER_EARNED, seed:{ct_daily:{date:TODAY,streak:4,count:2},
    'chesstrainer.progress.v1':{solved:{g0:1,g1:1},streak:2,best:3,xp:120,online:0,onlineIds:{}},
    ct_lastlesson:'0'}},
  {store:'lessondone', roster:HOME_ROSTER_LESSONDONE, seed:{ct_daily:{date:TODAY,streak:4,count:2},ct_daily3:{date:TODAY,lesson:1,puz:0},
    'chesstrainer.progress.v1':{solved:{g0:1,g1:1},streak:2,best:3,xp:120,online:0,onlineIds:{}},
    ct_lastlesson:'0'}},
];
// Enumerated off the screen, never from a list. Buttons plus divs carrying their own onclick, because the intro
// block is a div and a control that stops being a <button> must not drop silently out of the population - and
// because the streak card is a div too, so a button-only walk would have reported the earned store as thirteen
// controls with the one this change exists for missing, and the population assertion would have named it.
const HOME_CTRLS=(b)=>b.page.evaluate(()=>{
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  if(!ov)return null;
  const idOf=(e)=>{const t0=(e.innerText||'').replace(/\s+/g,' ').trim();
    if(e.tagName==='BUTTON'&&/^\u{1F525} .*\bToday [0-3] of 3\b/u.test(t0))return 'today';   // #550 by its WORDS, ahead of the hook that arrived with it
    if(e.tagName==='BUTTON'&&/^NEW HERE/.test(t0))return 'newhere';   // #557 and the New here card by its words, ahead of the hook batch 18 PL10 gave it (home-newhere)
    const ct=e.getAttribute('data-ct');if(ct)return ct;
    const t=t0;
    if(!t)return e.tagName==='DIV'?'intro':'blank';
    if(/^☰$/.test(t))return 'menu';
    if(/^\u{1F44B}$/u.test(t))return 'wave';
    if(/^\u{1F525}/u.test(t))return 'streak';
    if(/^Daily 3/.test(t))return 'daily3';
    if(/^NEW HERE/.test(t))return 'newhere';
    if(/^\S+\s*Discover\s+Openings/u.test(t))return 'tile-discover';   // #550 item (68): by LABEL, not glyph - a skin's icons are its own now
    if(/^\u{1F9E9}\s*Puzzles/u.test(t))return 'tile-puzzles';
    if(/^\S+\s*Review\s+(Learn from your own games|Review your games)/u.test(t))return 'tile-review';   // #550 AUD-H01: 'Free game reviews' on a phone
    if(/^\S+\s*Play\s+(vs Computer|Computer or a friend)/u.test(t))return 'tile-play';
    if(/^(\u{1F393}|⚠️)/u.test(t))return 'coachline';
    if(/^Colou?rs & pieces/.test(t))return 'lookrow';
    if(/Style:/.test(t)||/^Style:/.test(e.getAttribute('aria-label')||''))return 'stylerow';   // #550 AUD-H01: on a phone it reads the style's name; its aria-label keeps 'Style: <name>'
    return 'UNKNOWN:'+t.slice(0,24);};
  const all=[...ov.querySelectorAll('button')]
    .concat([...ov.querySelectorAll('div')].filter(d=>typeof d.onclick==='function'));
  return all.map(e=>{const r=e.getBoundingClientRect();
    return {id:idOf(e),tag:e.tagName.toLowerCase(),x:r.left+r.width/2,y:r.top+r.height/2,
      w:Math.round(r.width),h:Math.round(r.height),y0:Math.round(r.top)};});});
// WHERE AM I. Each landing is read by a MARKER OF THE SCREEN rather than by the absence of Home, because
// "Home came down" is the clause's FIRST half and would make the second half vacuous if it were also its test.
const WHERE=(b)=>b.page.evaluate(()=>{
  const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  const mid=ov?document.elementFromPoint(Math.round(innerWidth/2),Math.round(innerHeight/2)):null;
  const t=((document.querySelector('#root')||document.body).innerText||'').replace(/\s+/g,' ');
  const q=(s)=>!!document.querySelector(s),drawn=(s)=>[...document.querySelectorAll(s)].some(e=>e.getBoundingClientRect().width>1);
  return {home:!!ov,homeCoversMiddle:!!(ov&&mid&&ov.contains(mid)),
    lesson:q('[data-ct="lesson-note"]'),
    learn:/What do you want to learn\?/.test(t),
    puzzle:/📅 (Today|Puzzle goal|Daily goal)/.test(t)&&/\d+ of \d+ ranks reached/.test(t),   /* #550 TXT-26: 'Daily goal' on Puzzles reads 'Puzzle goal'; batch 18 PZ16: 'Today'; batch 18 HM21: '0 of 8 ranks reached' (it read 'Rank 0 of 8', and this line asked for 'Rank') */
    course:q('[data-ct="fs-board"]'),   // batch 18 LS31: First steps, found by its board
    review:drawn('[data-ct="add-games-toggle"]')||q('[data-ct="rev-row1"]'),   /* RE-KEYED [B33, 24 Dec 2026, red on the stores earned and lessondone]: the list's page is known by its Add games row, which is there for every player, folded or open. It was known by its heading (cut in batch 13) or by "Analyze game", which is inside that row, and the row is folded for whoever has games since RV41. drawn: the page stays in the document while another screen is up, without a box */
    play:q('[data-ct="setup-sheet"]')||q('[data-ct="play-home"]'),
    look:q('[data-ct="look"]'),
    txt:t.slice(0,90)};});
const LANDED={course:(w)=>w.course,lesson:(w)=>w.lesson,learn:(w)=>w.learn,puzzle:(w)=>w.puzzle,review:(w)=>w.review,play:(w)=>w.play};

// ONE BROWSER PER GEOMETRY, deliberately: fourteen controls times a launch each is fourteen bundles' worth of
// boot time and would put this block outside R36's "fast enough to run on every build" on its own. H.fresh()
// plus b.home() returns to the Home overlay from wherever a tap landed, so the loop re-enters the state, and
// H.fresh(b,seed) is also what switches store shape WITHOUT a second launch - which is why the earned roster
// costs one more pass over the controls and not one more browser.
// THE DEFAULT IS se,kunal730 AND NOT kunal730, CHANGED 2026-10-06 BY test-authoring__1791275896214 UNDER R36.
// This block's author measured, and wrote into this file's own header, that at se (320x568) five of the fourteen
// controls sit below the fold and that a tap which never happened satisfies "Home STAYS UP" perfectly - five
// vacuous greens beside three false reds, from one missing scroll. The author then wrote "CT_HM_GEOS=se,kunal730
// is the form this gate should carry" into the handoff AND LEFT THE DEFAULT AT kunal730, so gates/gates.sh - which
// sets no CT_HM_* variable, measured again on 2026-10-07 at 97393a6 and still true - would have run this block at
// ONE geometry: the geometry in which that whole class of fault is invisible. A recommendation in a header is not
// a default. CT_HM_STORES is the same shape and ITS default is both shapes, for the same reason.
const blkG=async(geo)=>{
  const b=await launch({geo,name:'home-g-class-'+geo});await b.open();
  const stores=HOME_STORES.filter(s=>(process.env.CT_HM_STORES||'fresh,knows,linked,played,earned,lessondone').split(',').map(x=>x.trim()).indexOf(s.store)>=0);
  for(const S of stores){
  const tag=geo+'/'+S.store;
  await H.fresh(b,S.seed);
  const seen=await HOME_CTRLS(b);
  const roster=rosterAt(geo,S),drive=roster.filter(r=>!S.only||S.only.includes(r.id));
  const ids=(seen||[]).map(c=>c.id), want=roster.map(r=>r.id);
  const missing=want.filter(x=>ids.indexOf(x)<0), extra=ids.filter(x=>want.indexOf(x)<0);
  // G1 IS THE ASSERTION THE HAND-WRITTEN ARRAY COULD NOT MAKE, and it is the whole reason this block is not
  // three more inputs in block F: it reds when a control is ADDED to Home and reds when one stops rendering,
  // so US-HM-11's "every card" has a denominator that is re-derived on every run instead of restated. It is
  // also the assertion that tells the two STORE SHAPES apart: both hold 14 controls, so a count is green on
  // either and only the id SET distinguishes an earned Home from a fresh one.
  L.say(!!seen&&missing.length===0&&extra.length===0&&ids.length===want.length,
    tag+': TC-HM-051a US-HM-11 POPULATION - the Home overlay on a '+S.store+' store holds exactly the '+want.length+' clickable controls that store shape\'s roster declares, enumerated off the screen. Measured '+ids.length+'. A control added to Home, one that stopped rendering, or one that renders on the wrong store shape reds HERE, which is what gives "every card on Home" a denominator rather than a sentence',
    {store:S.store,n:ids.length,want:want.length,missing,extra,ids});
  let nav=0, sheet=0;
  for(const r of drive){
    await H.fresh(b,S.seed);
    await b.tile('Play');await b.settle(900);
    const inPlay=await WHERE(b);
    // PRECONDITION, kept from TC-HM-050c and for its reason: [data-ct="setup-sheet"] renders only under
    // mode==='play' && playSetup && !homeScreen, so its presence is what establishes the mode. Home being
    // down would NOT establish it, and in mode 'learn' a card lands on a lesson for the wrong reason.
    const modeIsPlay=inPlay.play===true&&inPlay.home===false;
    await b.home();await b.settle(500);
    const here=await HOME_CTRLS(b);
    const t=(here||[]).find(x=>x.id===r.id);
    L.say(modeIsPlay&&!!t,
      tag+' ['+r.id+']: TC-HM-051b precondition - mode was "play" when Home re-opened (the play setup sheet was mounted before the return) and this control is on the re-opened Home with a rect to tap. Without both, every verdict below passes by never reaching the state it names',
      {store:S.store,modeIsPlay,found:!!t,rect:t||null});
    if(!(modeIsPlay&&t))continue;
    // SCROLL IT INTO VIEW, RE-READ THE RECT, AND ASSERT THE POINT IS HIT-TESTABLE BEFORE TAPPING IT
    // [measurement rules 1 and 3]. THIS BLOCK'S FIRST VERSION DID NOT, and the cost is recorded rather than
    // quietly repaired: run at se (320x568) on UNMODIFIED origin/main it read 71 pass / 5 FAIL, and the five
    // were tile-review, tile-play and coachline, whose rect centres are y 568.5, 568.5 and 675.5 on a
    // 568-high viewport. The clicks landed OUTSIDE the viewport, nothing was tapped, Home stayed up, and the
    // assertion reported the app failing US-HM-11. The HALF THAT IS WORSE: the sheet-kind controls at y 713,
    // 766 and 812 PASSED at se, because "Home stays up" is satisfied by a tap that never happened - five
    // vacuous greens and three false reds out of one missing scroll. Home is an overflow-y:auto fixed layer,
    // so its own box is the scroller and the document never moves; scrollIntoView is correct here and is NOT
    // the 40-reachability.js fault, because this assertion is about what a tap DOES and not about whether a
    // finger could reach it - reachability is block B's subject and has its own instrument.
    const hit=await b.page.evaluate((id)=>{
      const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
      if(!ov)return {ok:false,why:'no overlay'};
      const all=[...ov.querySelectorAll('button')]
        .concat([...ov.querySelectorAll('div')].filter(d=>typeof d.onclick==='function'));
      const el=(id==='today'?null:all.find(e=>(e.getAttribute('data-ct')||'')===id))||all.find(e=>{
        const t=(e.innerText||'').replace(/\s+/g,' ').trim();
        return (id==='today'&&e.tagName==='BUTTON'&&/^\u{1F525} .*\bToday [0-3] of 3\b/u.test(t))||(id==='daily3'&&/^Daily 3/.test(t))||(id==='newhere'&&/^NEW HERE/.test(t))
          ||(id==='streak'&&e.tagName==='DIV'&&/^\u{1F525}/u.test(t))
          ||(id==='tile-discover'&&/^\S+\s*Discover\s+Openings/u.test(t))||(id==='tile-puzzles'&&/^\u{1F9E9}\s*Puzzles/u.test(t))
          ||(id==='tile-review'&&/^\S+\s*Review\s+(Learn from your own games|Review your games)/u.test(t))||(id==='tile-play'&&/^\S+\s*Play\s+(vs Computer|Computer or a friend)/u.test(t))
          ||(id==='coachline'&&/^(\u{1F393}|⚠️)/u.test(t))||(id==='stylerow'&&(/Style:/.test(t)||/^Style:/.test(e.getAttribute('aria-label')||'')))   /* #550 AUD-H01: the same two re-keys as idOf above */
          ||(id==='wave'&&/^\u{1F44B}$/u.test(t))||(id==='intro'&&e.tagName==='DIV'&&!t);});
      if(!el)return {ok:false,why:'gone after scroll'};
      el.scrollIntoView({block:'center'});
      const r=el.getBoundingClientRect(), x=Math.round(r.left+r.width/2), y=Math.round(r.top+r.height/2);
      const inView=x>=0&&y>=0&&x<=innerWidth&&y<=innerHeight;
      const at=document.elementFromPoint(x,y);
      return {ok:inView&&!!at&&(el===at||el.contains(at)),inView,x,y,vw:innerWidth,vh:innerHeight,
        onTop:!!at&&(el===at||el.contains(at)),top:Math.round(r.top),h:Math.round(r.height)};},r.id);
    L.say(hit.ok===true,
      tag+' ['+r.id+']: TC-HM-051b precondition 2 - the control was scrolled into Home\'s own scroller, its rect RE-READ after the scroll, the tap point is inside the viewport and elementFromPoint at that point IS this control. Without this line a tap at a point below the fold lands nowhere: measured at se before it existed, three screen-kind controls reported the APP failing US-HM-11 and three sheet-kind controls reported a vacuous PASS, from one missing scroll',
      Object.assign({store:S.store},hit));
    if(!hit.ok)continue;
    await b.page.mouse.click(hit.x,hit.y);
    await b.settle(2500);
    const w=await WHERE(b);
    if(r.kind==='screen'){
      nav++;
      // THE CLAUSE'S FIRST HALF, over the whole class rather than over three of it.
      L.say(w.home===false&&w.homeCoversMiddle===false,
        tag+' ['+r.id+']: TC-HM-051c US-HM-11 first half - this control opens a screen, so Home COMES DOWN with it. Two readings, because "the overlay is absent" and "the overlay is not the element at the viewport centre" fail differently',
        {store:S.store,home:w.home,homeCoversMiddle:w.homeCoversMiddle,txt:w.txt});
      // THE CLAUSE'S SECOND HALF, read by a marker of the destination and NOT by the absence of Home, so the
      // two halves cannot be satisfied by one fact. AND THE DESTINATION IS DECLARED PER STORE SHAPE: daily3
      // lands on Discover with no last lesson and on THAT LESSON with one, so this line is the only assertion
      // in the suite that can tell a Daily 3 card which has stopped honouring ct_lastlesson from one that has not.
      L.say(LANDED[r.lands](w)===true,
        tag+' ['+r.id+']: TC-HM-051d US-HM-11 second half - it lands on the screen it NAMED ('+r.lands+' on a '+S.store+' store), not on whatever screen `mode` already named. mode was "play" on entry, so a handler that only calls setHomeScreen(false) reveals the game instead and reds here',
        {store:S.store,lands:r.lands,w});
    }else{
      sheet++;
      // THE OTHER DIRECTION OF THE SAME DECLARATION. This is what stops the block being satisfied by an app
      // that dismisses Home on every tap, which would be a worse screen than the one US-HM-11 describes.
      L.say(w.home===true,
        tag+' ['+r.id+']: TC-HM-051c US-HM-11 EXCLUSION - this control opens a sheet OVER Home or does nothing, so it is outside the clause and Home must STAY UP. The roster\'s kind is asserted in both directions: a sheet control that starts dismissing Home reds here, so the exclusion is a measurement and not an exemption',
        {store:S.store,home:w.home,look:w.look,txt:w.txt});
    }
  }
  L.say(nav===drive.filter(r=>r.kind==='screen').length&&sheet===drive.filter(r=>r.kind==='sheet').length,
    tag+': TC-HM-051a the loop actually ran over every '+(S.only?'one of the '+S.only.length+' controls that differ on':'roster member of')+' the '+S.store+' store - '+nav+' screen-kind and '+sheet+' sheet-kind reached, against '+drive.filter(r=>r.kind==='screen').length+' and '+drive.filter(r=>r.kind==='sheet').length+' declared. A precondition failure skips a control, so without this line the block could report green having driven two of fourteen',
    {store:S.store,nav,sheet});
  L.say(b.errs.length===0,tag+': zero app errors across all '+drive.length+' Home control taps on the '+S.store+' store',b.errs.slice(0,3));
  }
  // THE STORE SHAPES RAN, AND THIS IS THE LINE THAT SAYS SO. Without it, CT_HM_STORES or a filter typo narrows
  // the block to one shape and every assertion above still passes - which is exactly how the GEOMETRY default
  // went unnoticed for three days on this same block. A scope variable needs an assertion that reads it back.
  L.say(stores.length===HOME_STORES.length,
    geo+': TC-HM-051a US-HM-11 was driven over every store shape - '+stores.map(s=>s.store).join(' and ')+' - against the '+HOME_STORES.length+' declared. The streak card and the Daily 3 "Continue" variant, 2 of US-HM-11\'s own nine navigating controls, exist ONLY on the earned store, so a run that silently drops that shape leaves the clause covered at 7 of 9 while reading green',
    {ran:stores.map(s=>s.store),declared:HOME_STORES.map(s=>s.store)});
  await b.close();
}
if(blk('G'))for(const geo of (process.env.CT_HM_GEOS||'se,kunal730').split(',').map(x=>x.trim()).filter(Boolean))ST.play('G '+geo,()=>blkG(geo));   // the default is both

// TC-HM-DISC [#548, item (135); jobs/bench-discover-is-57-per-cent-empty-2026-09-30, Kunal's answer questions/B8-DISCOVER ('tiles'):
// the four tiles grow to fill the screen, and extra phone height goes into them, not into the band under them]. RE-KEYED at batch 18 HM10 (his pick
// B on Desk question 255): Read chess notation is the fifth, a row under the four at its own height, so the lowest of the FIVE is what is measured. They are
// found by their labels (never by the hook #548 adds), the tab bar as the fixed layer that carries the tab names. At every geometry
// the band between the tiles' bottom and the tab bar is at most 60px (Kunal's 60px rule, answers/empty-space-limit-per-screen-
// 2026-10-10) and the tiles do not run under the bar. MEASURED on main c7f6a1228e43: the tiles end at y 402 at every phone, a band
// of 354px at 375x812, 272 at 375x730, 110 at 320x568.
const blkDisc=async(g)=>{
  const b=await launch({geo:g,name:'discover-tiles-'+g.w+'x'+g.h});await b.open();let ok=true;
  try{await H.states['discover'](b);await b.settle(600);}catch(e){ok=false;}
  const m=await b.page.evaluate(()=>{const btns=[...document.querySelectorAll('button')].filter(x=>(x.innerText||'').split('\n').some(l=>/^(Openings|Gambits( & Traps)?|Endgames|Tactics( & strategy)?|Read chess notation)$/.test(l.trim())));
    const tb=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&/Discover/.test(d.innerText||'')&&/Puzzles/.test(d.innerText||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.top-a.top)[0];
    const r=btns.map(x=>x.getBoundingClientRect());return {n:btns.length,bottom:r.length?Math.round(Math.max(...r.map(x=>x.bottom))):null,tabTop:tb?Math.round(tb.top):null};});
  const tag=g.w+'x'+g.h;
  L.say(ok&&m.n===5&&m.tabTop!=null,tag+': TC-HM-DISC PRECONDITION Discover shows its five tiles and the tab bar was found',m);
  L.say(m.n===5&&m.tabTop!=null&&m.tabTop-m.bottom<=60,tag+': TC-HM-DISC the band between the tiles and the tab bar is at most 60px ('+(m.tabTop-m.bottom)+'px) - the extra height went into the tiles',m);
  L.say(m.n===5&&m.tabTop!=null&&m.bottom<=m.tabTop,tag+': TC-HM-DISC and the grown tiles stop above the tab bar (bottom '+m.bottom+' <= '+m.tabTop+')',m);
  await b.close();
}
for(const g of [{w:375,h:812,safe:''},L.GEOS.kunal730,{w:320,h:568,safe:''}])ST.play('TC-HM-DISC '+g.w+'x'+g.h,()=>blkDisc(g));
await ST.all();
},'HOME');
// SELECTOR-OPENED: home-today reading=comment #550 lead: the hook is named only in two comments (lines 244, 355); every assertion finds the Today card by its words ('Today n of 3'), and gate 49's control 417/88 on d61a28998af1 (no card) reddened them
