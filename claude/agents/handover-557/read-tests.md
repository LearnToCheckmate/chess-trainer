# tests - the final read of batch 18 (read at a92d8bcf, then every gate change up to fc181762; base 135b2e43; lines are fc181762's)
No P0. The new gates are good work: 110 of them, about 2,100 checks, nearly all with a line that proves the state before the claim. W = S/readers/w-tests.

## 1. FINDINGS, worst first
T1 **P1, LY27 and LY31.** Held sideways, his phone shows New game and Choose your opponent shrunk to 75%. 21 of the 28 texts on New game and 18 of the 21 on the next step are drawn at 9 to 11.4 points. Start game, Home, the menu, White, Black, Coach mode and the time box are 31 to 36 points tall. On Choose your opponent more than a quarter of the screen is empty under it. Route: turn the phone, Play, Computer.
 - SEEN, my run on r8 at 812x375 with his insets, the same at 761x375: W/probe-1.out, W/newgame-w812h375.png, W/opponent-w812h375.png. The scaling is older than this batch. LY31 came after r8 and gives none of these seven its tap area (read in the code).
 - The gates pass it. 422:90 reads the size the page states, not the size drawn, and prints "761x375 play-setup no text under 12: none"; LY27's close line asks for "every rendered text size". 475:80 does the same, and 475:92 lists the small buttons as a note and stays green.
 - Home at 320x568 is drawn at 85%: 15 of 26 texts at 10.2 to 11.9 points (SEEN, same run). 422 and 144 pass it the same way. At 375x761, 1280x800 and 1180x820 Home is clean.
 - Mend: Choose your opponent would end at 357 of 375 at full size, so it needs no scale; the key at chess.jsx:14593 leaves out which step is up, so the first step's scale stays. New game: scroll or drop a row instead of shrinking (14599). In 422, 144 and 475 multiply by the zoom of the boxes round the text.
T2 **P1 for the run, every job.** A full suite on this tree ends without its green, whatever the gates say. TRIED with the project's own scripts, read only, at ff491770:
 - `control-zero.sh` exit 1: 50 gates have no CONTROL-RECORD line (0 at the base, 51 now with 505): 433-441, 443, 446, 448-466, 470-475, 477-480, 483-485, 487-489, 493-496. Each has a pairs job with breaks.
 - `control-floor.sh` exit 1: 26 of 156 fell, their checks changed and no control run since: 12, 16, 18, 29, 31, 33, 40, 46, 48, 50, 51, 52, 54, 63, 69, 71, 73, 74, 108, 124, 137, 149, 169, 175, 195, 230.
 - `assertcount.sh check` on their last whole runs, FELL: 172 (463 under 523), 12 (130 under 160), 78 (217 under 243), 39 (243 under 249), 26 (738 under 739).
 - `negated-regex-guards.sh` exit 1 (gate 471 has no row); `verify-log.sh --citations` exit 1 (prefix TC-AC has no row in claude/stories/README.md). `--apply-check`: 15 of 1,071 breaks stale.
 Mend, before the long run: the control lines from the pairs verdicts, controls for the 26, `assertcount.sh record-gates` for the five, the two rows, the last cut.
T3 **P2, LY24 and PZ13.** With a streak of 2 or more, his phone's puzzle count box shows neither streak nor rating, only "Novice 0/10". Before, a hint showed "4 in a row", his answer "Streak". SEEN by the job itself (gate 39:121), whose check now accepts no streak on any phone; the number is read at 820x1180 only. Mend: drop the rating first (chess.jsx:20147), or ask him.
T4 **P2, LS13, LY26, LY25, HM12.** Checks that cannot fail (REASONED):
 - 48:750 "the whole note is UNCLIPPED": 422-423 scrolls to the end, then compares the height with scroll place plus box. 751 compares the text with itself. 334 and 385 do hold it.
 - drive/bubble.js:69 "the words are whole" (433, 437): line 28 picks the box because it scrolls, 69 accepts any box that scrolls. 433 never reads a long bubble to its end.
 - 211:60-61 and 259 "one element": the reader returns the bubble's line or nothing, so a second wrong-move line left on the card is seen by no gate.
 - 400:106 prints PASS for a narrow puzzle column (`narrow?true:`). 137:69 seeds accounts in a shape the app never wrote; since HM12 the start drops them, so "accounts are wiped" passes over nothing (473 holds it).
T5 **P2, QA17.** Every gate must appear in the log that allows the push. A log joined from a red run and its rerun, as #556 landed, never asks (rerun-after-red.js V8; 7b0e9e4f says "Not done"). Mend: the same --nolog call there.
T6 **P2, LY24, at 320x568 only.** The mistakes drill's kinds are 32 points tall; they were 44 before this batch (gate 408's own reading). DR9 mended his phone at 19:32Z and says why the small phone stays; its gates 505, 351, 408 and 123 have not run.

### Every old check that got looser (commit, job)
351 chips 44 -> 26 at 320x568 (cbd0452a LY24) | 39 the streak may be missing on phones (555d25f1 LY24, e8d356b5 PZ13) | 48 the whole note (742b651d LS13) | 11 TC-LS-061b/c and 214 TC-R346: lines may sit under the fade, reached by a script's scroll (63eae1a3, 4380fd1d LS13, his answer A) | 57 D/E at 320x568, 360x640, 375x667 the words may scroll; 211, 259 as in T4 (63c92333 LY26) | 353 si2/si3 closes the sentence bubble before the sweep (b85c6466 RV42; 379 reads under it at four moves) | 63 E1 the phone turns before the mate, no longer after it (86c36376 PL9) | 294 the second look is outside the total (c816e81d RV52) | 367 wall clock -> main-thread CPU time (2b6fe617 QA45, its ask) | 172 "no words" on five rows and 157's puzzle triangles at 320x568 only (609b35c0, 836fa436, 1e7e7cdb; LY21, LY25, PZ10) | 26 a population count is a note at 375x761 (835fb886 LY3) | 205, 320 preconditions accept the folded card (4c6f2eca, 40e4fd13 PZ9) | 139 the note may stand 0 to 12 in (318cae6f LS13) | 255 tap corners 22 -> 21.5 (742b651d LS13) | 356 sr3 (191a7c2f RV52, see 2) | 375x730 left 12, 48, 51, 52, 78 and every user of the seven sizes for 375x761 (2184ab23 QA33, by ruling).
### Every old check that is gone
12: twelve on the clamped hint, 39: seven on the reserved box (082403bc PZ13) | 118: three on the folding chip (62ba4bc5 LY26) | 175: three on more/less (9e718d54 LY26) | 57: H, H3 (63c92333 LY26) | 136: one king answer, now the whole table (9f9e5bba LS17) | 52: C1b (218bb8db DR7) | gate 256 (PL9, its buttons are gone) | 16 E5 (400c3be3 PL9) and 71 B1, B4, C1, C2 (89056a81 PL10) now ask the opposite, as he picked; so do 113, 140, 61 A24, 104, 137, 119, 331, 271, 29, 230, 64. A job explains each.
### 144, 22, 250, 373, 49, 65 (QA3): every old line is still made, on the same states and sizes. In 144, 9 of 14 Opera reviews come from the stored review; five stay fresh.

## 2. CLAIMS not true, or proven in one configuration only
- LY24 "the board tops unchanged": under 700 tall they moved (320x568 188 -> 138, 375x667 226 -> 180, 375x679 226 -> 193.5), on his later picks.
- RV10 "grading that matches the app": 356:80 grades the app's numbers with the SERVER's second look, 424 with none. No gate compares the two. By reading they make the same call; the feature is off.
- PL10 "opened as it was": every board line runs at 375x761 only. 330's header says no player route enters a game with moves from outside Play; PL10's Home row does.
- PL12: 451 compares men, sides and clocks, never the board's box; the sizing before the first paint is not armed on that way back.
- QA3's stage.js "a block that has not ended is a FAIL": a block that hangs never gets there; Promise.all waits for it.
- Lesson gates: drive/lesson.js clears the kept place, so only 479, 111's new block and 11 TC-LS-053 are a returning player.
- QA18 "each keeps its own mutation": TRUE for the tool's 215 by my count; of the 37 cut by hand, 22 are another size. None is graded on this tree yet.

## 3. One line per job: the state its test does not cover
QA3 a block that hangs. QA4 no suite has run in its order. QA7 five runs beside a second lane. QA8 12 of 55 features still have no gate. QA13 330's first game and 344 still use a gallery card, reason written. QA17 the joined log. QA18 whether a re-cut break is still caught. QA27 320x568. QA33 the 36 gates that keep 375x730. QA36 a review of his own running behind the card. QA38 larger text. QA45 time off the main thread. QA46 a joined log of this batch. QA48 his look. RV6 320x568. RV10 the second look. DR2 none, it holds. PL3 the way back from a review. PZ4 no gate of its own here.

## 4. Not read, or not settled
- Not settled: a board jump on the way back from a review in Coach mode at 320x568. An ordinary game fills the width there and ends at 560 of 568 (gate 383), so it has nothing to shrink. I took my second browser run out of the line unrun.
- 26's two LS22 row pins are "written from the code, not from a run" (fcb80424). I found no whole run of 26, 157, 172 or 227 after it.
- Grep the suite's log for "store check: this start set aside" (lib.js:621): HM12 drops a bad seed and the gate prints only a note. Of the seeds I could evaluate only 137's is refused; 184 I could not.
- Read by their lists of checks, not line by line: about 60 new gates. By commit only: QA8, QA48, LS11, RV31, PZ4.

## 5. The rotating audit, from 48-lesson-flow.js:632
:644 the row under the board is gone - ONE CONFIGURATION (three upright phones, 100% text; tablet, computer, larger text untested). :495, :496 (called at :668) - ONE CONFIGURATION (one lesson, upright; sideways with side strips, long names untested). :659, :684, :687, :693, :696, :703 - PROSE, NOT RUN at every size since :645. :712 the previous/next row in the sheet - ONE CONFIGURATION (the first lesson of Openings; the last lesson, sideways untested). None is MEASURED over a range.
**Stopped at gates/regress/48-lesson-flow.js:712. The next is :713.**
