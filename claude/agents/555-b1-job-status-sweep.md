# #555 B1 (Sonnet): where each batch 16 job stands, and the order for B2

Read-only records task. Written at about 10:50pm EST Wed 9 Dec 2026 (Thu 10 Dec 03:5xZ). Nothing was written to the tracker and no code changed.

Branch head read: `0af0d036` (the lead's head). Jobs read from tracker collection `jobs` (all 56 numbered jobs of docs/batch-16-job-list, plus the filed one board height job, which is not on that list). Routing read from docs/run-answers entries `build__1796689671409-partial-jobs-to-closure-wed-9-dec`, `-smallest-jobs-first-after-the-partials-wed-9-dec`, `-minutes-left-on-status-lines-wed-9-dec`, `-records-to-actual-status-wed-9-dec`. Branch checked with `git log 61b1c57e..HEAD` (369 commits) and by grepping the tree.

Important limit: B2's current work (the one board height job's q19 B and q21 A, and job 52 part 2's gates 172, 290 and 227) is NOT on the branch at `0af0d036`. The last B2 commit on the branch is `58bc2b32`/`c18094cd` (01:17Z, 8:17pm EST). I could not see B2's worktree, so those two items are taken from the lead's note and from the record's `minutesLeft`.

States: DONE-WAITS-FINAL (built; only the final suite, the landing or his phone check remains), PARTIAL (building is left), NOT-STARTED, HELD / WAITS-ON-HIM.

Counts (57 jobs = 56 numbered + the board height job): DONE-WAITS-FINAL 34; DONE, waiting on something other than the suite 3 (17 quiet window, 24 closed, 4 landing readout); PARTIAL 7; HELD or WAITS-ON-HIM 3 (29, 10, 36); NOT-STARTED 10 (5, 6, 7, 34, 37, 38, 48, 51, 54, 78). The 23 `needsHim` jobs (n 55 up) are not in the 56 and all wait on him.

## Part 1. One row per job

"BH" is `jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09`.

| n | short name | state | what is left | min left | evidence | disagreement with the record |
|---|---|---|---|---|---|---|
| BH | one board height on every board screen | PARTIAL | q19 B (Analysis's engine line into the room above the board; settles gate 196) and q21 A (Review closes the 63pt room when the graph is off; the drill's Analysis fills its ~66pt room), then redo the pictures, then final suite and his phone check | 60 | outcome.status/minutesLeft 60 (03:42Z); gate 344 141/0 at c18094cd; stillRed 196, 247, 299 | none. B2's two commits are not on the branch yet |
| 1 | 51pt strip, shell stays on | DONE-WAITS-FINAL | final suite, then his look at gallery card 'full screen' | 0 | whatIsLeft; 2ae6c36b, f6b705ed (pairs CHECKED 6/6) | none |
| 2 | explanations rebuilt on engine facts | PARTIAL | q7 (b) wording rule only: a drill card names a material win only when two search depths agree, else names the threat; then final suite | 90 | outcome.status, minutesLeft 90; parts 1-9 and q3 on branch (08350970, ec1dac10, e96a3dde); no q7 commit anywhere in `git log` | none (list minutes 1320 is the whole job) |
| 3 | lessons: moves on one line, icon row | PARTIAL | part (b) Tactics and Strategy per q4: top row Back, Previous, 'Motif N of 13' over the name, Next, Menu; the switch into the card header; Previous motif on Tactics; Next motif works while a motif waits (153). Parts (a) and (c) and the q14 short-screen rule are built | 120 | outcome.status, minutesLeft 120; tree has no 'Previous motif' (`grep -c` on chess.jsx = 0); 969f2903 (q14 B), ba71a05f (part c) | none |
| 4 | Puzzles 329 / Review 313 boards | DONE-WAITS-FINAL (landing readout) | nothing to build now: his Layout readout on Puzzles and Review after the landing; the Review half waits on that | 0 | whatIsLeft; BH measured Review board unchanged (375 at kunal761), so BH did not change Review's width | none. The partial-jobs entry's 'Review half' is answered: it waits on his readout, as the record says |
| 5 | short upright boards at 320x568 / 375x667 | NOT-STARTED (pictures only) | before/after renders at 375x667 and 320x568 installed with a red box on the lesson board; then final suite | 25 | whatIsLeft; no 667 lesson renders under claude/agents/shots | list says 90 min; the app work is closed by measuring (gate 253 block g), only pictures are left. Pictures go last |
| 6 | snapshot convention cannot be followed | NOT-STARTED (close-out record) | the #555 close-out snapshot written with SNAPSHOT OK and diffed against its predecessor | 30 | whatIsLeft 'NOT MET: ... records work at the close-out, not a gate' | none. It is the lead's close-out write |
| 7 | token and cost instrumentation | NOT-STARTED (records) | tokens_b13 on each built job and the close text; the counter f544acc5 and its selftest dcb02181 exist | 60 | whatIsLeft 'Neither is done'; workLog_554 holds only a close read | none |
| 8 | lesson board half-width flash | DONE-WAITS-FINAL | re-run the pairs job at the head the final suite gates; final suite | 0 | outcome.status; preLandingCheck_555 CHECKED 3/3 | none. Gate 243's 375x761 sampling was added at 421eac38 |
| 9 | gatelogs as records in fastgate | DONE-WAITS-FINAL | final suite log must print fastgate-drive H74 and H75 PASS lines | 0 | whatIsLeft | none |
| 10 | load #550 phone checks into the gallery | WAITS-ON-HIM | wording card (his answers), readability card (his q23), re-check of the four checks | 0 | whatIsLeft 'Waits on Kunal' | none |
| 11 | review mate label | DONE-WAITS-FINAL | final suite and push | 0 | whatIsLeft | none |
| 12 | sweep reaches the 9 screens | DONE-WAITS-FINAL | 'every gate that uses gates/drive passes' is the final suite | 0 | whatIsLeft; f50f1a74 (sweep 698 OK) | none |
| 13 | control-audit | DONE-WAITS-FINAL | final log becomes CV4's citation (NO-LOG 15); gate 176 pairs re-run | 0 | outcome.status 'built, waits on the final suite's log' | none |
| 14 | stale pairs breaks | DONE-WAITS-FINAL | `--apply-check` 0 red at the head the final suite gates | 0 | outcome.status; apply-check 586 breaks 0 red at c18094cd | none |
| 15 | app audit findings | DONE-WAITS-FINAL | nothing to build (L17 settled by q16 A, motif tap by q10 A); final suite, his phone check | 0 | outcome.status; gates 339-343 | none |
| 16 | gates forcing ct pool | DONE-WAITS-FINAL | final suite | 0 | outcome.status; 1ce530d1, 1cc2c4a2, 8497634c, e739b93d, 1fae874f (gates 66, 99, 33, 187, 319) | none |
| 17 | gate 26 timing | DONE, waits on a quiet window | the 20-run series (10 quiet, 10 one core busy) via gates/gate-series.sh, then the landing suite records 26 and 247 timings; a re-run with no code change | 0 building (about 60 of run time) | whatIsLeft (3) | **record says 247 must be added to SERIES_GATES first; the branch already has it** (`gates/gate-series.sh:51` lists 247). That sub-step is done |
| 18 | one door for every non-gate check | DONE-WAITS-FINAL | final suite's first live records_door run; a fresh checker | 0 | workLog_554 (12/2): control-zero.sh built, part (4) 'checked, nothing left to build'; `gates/audit/control-zero.sh` is on the tree | **record whatIsLeft still says part (3) and part (4)'s first population are owed; workLog_554 and the tree say they are built** |
| 19 | second white king | DONE-WAITS-FINAL | final suite (closed on the Opera reproduction, q6) | 0 | outcome.status | none |
| 21 | gate 214 first-line rect | DONE-WAITS-FINAL | record the coverage register from the final log so 214's row includes short375 | 0 | outcome.status | none |
| 22 | landscape Review controls, 30-tall buttons | PARTIAL | the upright 320x568 half per q5 C 'board first': both player bars 44 and equal, Back and More drawn 44 tall, falling back to today's 32 where the board would shrink; the pictures for his check. Sideways half is built | 30 | whatIsLeft 'His answer to -q5 and the upright 320x568 half built on it'; no q5 commit in `git log` (only renders e7f79316); sideways 1e1cdbcb | the job has no status line since q5 was answered; whatIsLeft still reads as waiting on his answer |
| 23 | review entry paints two frames | DONE-WAITS-FINAL | final suite | 0 | whatIsLeft; e17a8d1a (pairs) | none |
| 24 | long endgame 90-160 s | DONE (closed) | nothing | 0 | status closed | none |
| 25 | coverage ratchet | DONE-WAITS-FINAL | final suite coverage footer reads OK | 0 | whatIsLeft | none |
| 26 | Puzzles icon buttons and solved banner | DONE-WAITS-FINAL | final suite, then his phone check | 0 | outcome.status; 2d4001fa (gallery card 9 PZS) | none |
| 27 | labels truncate in shared rows | PARTIAL (needs a ruling) | gap 2: the Puzzles header counter is still cut at 320x568 and 360x640 when last measured; options (a) keep, (b) drop '/890' at 340 and below, (c) chip icon only. Gap 3: games-list opponent ellipsis waits on whether his a7 covers it. Gap 1 is met | 30 (after the ruling; plus a 10-minute re-measure first) | gapRead_554 (12/1) 'STILL CUT ... NOT BUILT, WAITS ON A RULING'; no job-27 commit in `git log` | **outcome.whatIsLeft says 'nothing to build on his answer'; gapRead_554 and workLog_554 (state waiting) say a gap and two rulings are open.** Part (c) of job 3 moved the count into the top row, so gap 2 may have changed: measure first |
| 28 | play setup and home scroll landscape | DONE-WAITS-FINAL | final suite, his phone check | 0 | outcome.status; gate 329 | none |
| 29 | premise checks read the gates' source | HELD | merges after a full-suite log observes the 28 gates added after 554d; then fastgate-drive re-run at the landing | 0 | outcome.status, held_555; lead's 0af0d036; patches in claude/agents/held/job29-premise-checks | none. Held, not partial |
| 30 | review move strip chips 22 tall | DONE-WAITS-FINAL | final suite (q8 A settled; gate 325) | 0 | outcome.status | none |
| 31 | move sheet close X on its header line | DONE-WAITS-FINAL | final suite, his look at the move sheet | 0 | whatIsLeft; 040e391b | none |
| 32 | tab bar hidden on board screens | DONE-WAITS-FINAL | final suite, his phone check | 0 | outcome.status; gate 333 | none |
| 33 | review scores from the bottom side | DONE-WAITS-FINAL | final suite, his phone check | 0 | outcome.status; gate 331 | none |
| 34 | three line cards share one row on Full | NOT-STARTED | on Full the cards share one row, each 44 tall, graph about 58; Half unchanged; and his order question (0.1 vs 0.5 pawn first) still has to go to the Desk and be built as he picks | 120 | job has no outcome and no _555 field; `git log` has no match | partly waits on him: the order question |
| 35 | play entry two frames at 320x568 | DONE-WAITS-FINAL | final suite | 0 | outcome.status; gate 330 | none |
| 36 | two-bishops trial slack | WAITS-ON-HIM | a chess-judgement ruling (batch 13 run-questions q12); needs a node-level verdict test that does not exist | 0 | whatIsLeft 'nothing built ... waits on' | none |
| 37 | Review 'ask why' sheet and question box | NOT-STARTED | button and sheet in Review, a server function written (he deploys it and sets the key), a per-account daily limit, a gate with the function stubbed, pairs | 180 | no outcome, no _555 field | his deploy is part of the close |
| 38 | saved mistakes grouped by type | NOT-STARTED | every saved card carries a type, computed the same way on capture and for old cards, a gate over real cards; then his pick on drill or cap use | 180 | no outcome, no _555 field | **list says 120 minutes, record says 180** |
| 39 | puzzle goal card half of AUD-L18 | DONE-WAITS-FINAL | closes at the landing (met on his q13 A) | 0 | outcome.status | none |
| 40 | move sheet stays open over summary | DONE-WAITS-FINAL | final suite | 0 | outcome.status; gate 327, TC-951a-e rows (0cc512c0) | none |
| 41 | tap the puzzle count to type a number | DONE-WAITS-FINAL | final suite, his phone check | 0 | outcome.status; gate 337 | none |
| 42 | dot on the why chip | DONE-WAITS-FINAL | final suite | 0 | outcome.status; gate 170 121/0 (a3885605) | none |
| 43 | eval bar vs best line card | DONE-WAITS-FINAL | final suite, his phone check | 0 | outcome.status; 20eb0c62, gate 336 | none |
| 44 | delete dead local quick grade | DONE-WAITS-FINAL | final suite | 0 | outcome.status; f0086459 | none |
| 45 | gate 247 TC-R239e sideways | DONE-WAITS-FINAL | final suite | 0 | outcome.status; fd635bcd | none |
| 46 | suite-compare month names | DONE-WAITS-FINAL | suite-compare of the final log against a second log of the same tree | 0 | outcome.status | none |
| 47 | two pairs jobs read blind | DONE-WAITS-FINAL | final suite | 0 | whatIsLeft | none |
| 48 | gate 243 live floor-flash assertion | NOT-STARTED | find a route that reaches the floor and assert it live at 375x761 with a control red on a flashing tree, or retire TC-R441b with a reason; closes job 8's gap too | 60 | no outcome; 421eac38 only added the 375x761 sampling | none |
| 49 | RVW-7 gallery caption | DONE-WAITS-FINAL | final suite | 0 | outcome.status; c8763450 | none |
| 50 | faint text readable | DONE-WAITS-FINAL | final suite (gate 338; pixel read settled the carried rows) | 0 | outcome.status; 2f1e16d6 (change), f6be8d93 (pixel read) | none |
| 51 | long reviews on the server, paid | NOT-STARTED | whole job; step 1 is a Desk card with pictures and exact costs he must OK before anything goes live | 600 | no outcome | the first step waits on him |
| 52 | slowest gates made faster | PARTIAL | part 2: speed up the ten slowest gates with every check kept (172, 290, 227 done in B2's worktree per the lead; 7 more), then before/after seconds quiet and with one core busy and the proof, which need a quiet window after the final suite | about 170 to build, about 150 more in the window | outcome.value 'not-yet'; part1Partial_555 only (e8d70d66, gate-seconds-555.tsv); no faster-gate commit for 172, 290 or 227 on the branch | **the three gates are not on the branch or on the record**; the record shows only part 1 as far as it got |
| 53 | widen the input space | PARTIAL | (e) fix gate 26's header and pin invariants 1-3 at kunal761 (gate 26 never runs kunal761), a kunal761 run timed alone first; (f) parts 4a-4c 'if time' | 120 for (e); 120 more for (f) | outcome.whatIsLeft; parts (a)-(d) built in batch 14 (gate 239) | the record says wait for 'B2's gate 26 fix to merge'; it merged (d87a83a9, 8ce0ec22) |
| 54 | gallery cards for every look | NOT-STARTED | the cards for the looks batch 15 left, after every layout change has merged; gate 15 pins them | 150 | no outcome | his rule: last |
| 77 | lesson note scrolls in a three-line window | DONE-WAITS-FINAL | final suite (met on his C) | 0 | outcome.status; gate 334 | none |
| 78 | Play button row in card 70's icon set | NOT-STARTED | Play's row drawn in card 70's set; gate 227 widened to Play with a control red on the tree before; pairs; his gallery look | 60 | no outcome; statusBefore blocked on q138, now ready | check that q138 is answered before starting |
| 80 | finished game line card box result | DONE-WAITS-FINAL | final suite, his phone check | 0 | outcome.status; gate 332 | none |
| 55-77 (needsHim, 23 jobs) | opponent brilliancies, draws, scan, etc. | WAITS-ON-HIM | his looks, deploys and answers | 0 | batch-16-job-list needsHim | n/a |

## Part 2. Proposed order for B2 (Opus)

Rule used: partial jobs first, shortest first by minutes left; then not-started jobs, smallest first by their own estimate; related jobs grouped in a row even where that breaks the order, with the reason. Excluded: DONE-WAITS-FINAL, HELD (29), WAITS-ON-HIM (10, 36, the 23 needsHim jobs), and 4, 17, 24 (waiting on the landing, a quiet window, or closed).

1. BH: the one board height job, q19 B and q21 A. 60 min. Opus. Already in hand; it changes Review and Analysis layout, so everything that touches those screens waits on it.
2. Job 22, upright 320x568 half (q5 C). 30 min. Opus. Grouped right behind BH: same Review screen, same gates (245, 344, 325), so the re-pins happen once.
3. Job 27, Puzzles counter gap. 30 min plus a 10-minute re-measure (the re-measure fits Sonnet and could go first to B1 or B3). Opus builds. Blocked on a ruling from the orchestrator on gap 2 (options a, b, c) and gap 3 (his a7); if no ruling is on run-answers, skip it and say so on the job. Job 3's part (c) moved the count, so gap 2 may already be gone.
4. Job 2, q7 (b) wording rule. 90 min. Opus (engine-fact judgement).
5. Job 3, part (b) Tactics and Strategy top row. 120 min. Opus.
6. Job 53 (e), gate 26 header and kunal761 pins, timed alone. 120 min. Opus. (f) is another 120 and only if time is left.
7. Job 52 part 2, ten slowest gates faster. About 170 min to build. Opus. Grouped right after 53: both are timed-alone gate work on gate 26 and the same quiet-window discipline, and 52's before/after and proof (about 150 more) go into the quiet window with job 17's 20-run series.
8. Job 78, Play button row. 60 min. Opus. Grouped right after 52 because both edit gate 227 (52 speeds it up, 78 widens it to Play); doing 78 second means the widening lands on the faster gate once.
9. Job 48, gate 243 floor-flash assertion. 60 min. Opus. Closes job 8's gap on the same gate.
10. Job 7, token counts on each built job and the close text. 60 min. Sonnet fits (a record, the counter already exists); the lead writes it to the tracker.
11. Job 34, three line cards on one row on Full. 120 min. Opus. Needs the order question put to him first, or build the one-row part and leave the order.
12. Job 38, saved mistakes typed. 120 min by the list, 180 by the record (use 180). Opus.
13. Job 37, Review 'ask why' sheet and server function. 180 min. Opus. He deploys the function and sets the key, so the close waits on him.
14. Job 51, long reviews on the server. 600 min. Opus. Recommend not starting: its first step is a Desk card he must OK before anything goes live.
15. Job 54, gallery cards for every look. 150 min. Opus. Last of the building: his rule is pictures and cards after every layout change has merged.
16. Job 5, before/after renders at 375x667 and 320x568. 25 min. Sonnet fits (no code change); after job 54, same reason.

Sonnet-fit items that are not B2's: job 6 and job 7 (records, lead writes the tracker), job 5's renders, job 27's re-measure, job 17's 20-run series (a re-run with no code change, in the quiet window), and the post-suite re-runs for jobs 8, 14, 21 and 46.

Minutes to build, partial block only: 60 + 30 + 30 + 90 + 120 + 120 + 170 = 620 (740 with job 53 (f)).

## Disagreements between the records and the branch

1. Job 18: whatIsLeft still lists parts (3) and (4) as owed; workLog_554 says built and checked and `gates/audit/control-zero.sh` is on the tree. Only the final suite remains.
2. Job 17: record says 247 must be added to SERIES_GATES first; `gates/gate-series.sh:51` already lists it.
3. Job 27: outcome.whatIsLeft says nothing to build; gapRead_554 and workLog_554 say a counter gap is still cut and two rulings are open.
4. Job 52: the lead's three sped-up gates (172, 290, 227) are on neither the branch nor the record; the record shows only part 1 partial.
5. Job 22: no status line since q5 was answered; the upright 320x568 half has no commit on the branch.
6. Job 53: record waits on 'B2's gate 26 fix to merge'; it has merged.
7. Job 38: list says 120 minutes, record says 180. Job 5: list says 90, only about 25 minutes of pictures remain.
8. BH is not on the batch-16-job-list but is in the lead's work and has its own record.
9. B2's q19 B and q21 A commits are not on the branch at `0af0d036`.
