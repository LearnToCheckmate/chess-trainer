# `claude/stories/` — the id-space register

Read this before you write, quote or believe a case id.

## The collision this file exists to end

Two different suites use the prefix `TC-R` and both claim the paths `claude/stories/TEST-CASES.md` and
`claude/stories/USER-STORIES.md`:

| | this repo | the claude.ai project |
|---|---|---|
| size | count with `bash gates/audit/case-shapes.sh \| tail -1` (529 cases at #549 item (72), which converted the 26 bare, bold and heading-only definitions into rows, so every case is now a `^\| *TC-` row and that grep gives the same number; 307 at #545, counting the four shapes then declared; it read "11 stories, 14 cases (`TC-R01`..`TC-R14`)" here until #545 item (89)) | 30 stories, 31 cases (`TC-R01`..`TC-R31`) |
| `TC-R05` means | "tap a Skills number that has moves" | "read the summary" |
| executed by | `gates/regress/20-review.js`, `21-review-brilliant.js` | nothing — it is a specification, not a runner |
| visible to a build session | yes | no |

So **no sentence of the form "TC-R05 passed" is safe on its own.** That is not a theoretical risk: the repo suite's
results are copied into `TEST-CASES.md` verbatim from `gates/logs/<N>-all.log`, and the project suite's ids appear in
agent reports written by sessions that cannot see this repo. Same string, different case, both quoted as fact.

The audit of 2026-09-14 asked for one of the two to be renamed, and asked for it to happen **before** the 92 new
`TC-RL` cases are coded, on the grounds that adding cases to an ambiguous id space makes the ambiguity permanent.

## Which height means his phone (R19, settled 2026-10-03)

**A clause about what Kunal sees names 375x761 (`GEOS.kunal761`).** 375x730 (`kunal730`) is the gates' superseded
column, not the device, and since batch 18 (build #557, QA33) it is in neither THE DRILL SEVEN nor THE LESSON THREE:
gates 51 and 48 moved to `kunal761` and the two sets moved with them, because naming a set means "what these gates
drive". The full statement is the section THE GEOMETRY SETS, NAMED ONCE in
`USER-STORIES.md`; a geometry that is a legitimate column outside both sets (375x568, 730x375, 320x540 and so on)
stays and is named as a column, never as the phone. [batch 18, B3, jobs/registers-canonise-375x730-after-r19-settled-761-2026-10-06]

## The register

| prefix | suite | file | owner |
|---|---|---|---|
| `US-Rnn` / `TC-Rnn` | the **gate-executed** Review suite — every case names the gate that runs it | `claude/stories/USER-STORIES.md`, `claude/stories/TEST-CASES.md` | this repo |
| `US-RFnn` / `TC-RFnn` | the **full** Review suite, 30 stories and 31 cases — a specification, broader than what the gates execute | `claude/stories/REVIEW-SUITE-FULL.md` (landed at #545 from docs/patch-reconcile-2026-09-22; the project copies are frozen) | the test-lane sessions |
| `TC-RL-nnn` | the Review test lane: the 94 measured cases from `TEST-CASES-REVIEW.md`, 92 of them automatable | `gates/regress/*.js` as they are coded | the test-lane sessions, coded here by the build session |
| `US-BN-nn` / `TC-BN-nnn` | the **build-number register** — tooling and records, nothing a player sees. Its case register is the command `gates/buildnum-selftest.sh`, not a file in `gates/regress/`, so it never blocks a `GATES GREEN` | `claude/stories/USER-STORIES.md`, `claude/stories/TEST-CASES.md`, executed by `gates/buildnum-selftest.sh` | this repo (build lane). **Claimed at #465**; 0 hits repo-wide before that commit |
| `TC-SUITE-nnn` | **suite and tooling** cases - the gates, audits, push checks and registers themselves; no player sees them | `claude/stories/TEST-CASES.md` (rows), executed by the scripts each row names; the next free id is one above `grep -rhoE 'TC-SUITE-[0-9]{3}' claude gates \| sort -u \| tail -1` | this repo |
| `US-INV-nn` / `TC-INV-nn` | the **cross-app invariants** - tap size, icon sizes, cuts, reach, empty bands, arrival | `claude/stories/USER-STORIES.md`, `claude/stories/TEST-CASES.md`; executed by `gates/regress/26-invariants.js` (and 77, 78) | this repo |
| `TC-MN-nnn` | the **Menu** lane | rows in `claude/stories/MENU-LANE-2026-09-15.md`, NOT in TEST-CASES.md; executed by `gates/regress/47-menu.js` | this repo |
| `TC-HM-nnn` | the **Home** lane | a few rows in `claude/stories/TEST-CASES.md`; most ids are printed only by `gates/regress/49-home.js` | this repo, partly registered; for every TC-HM id with no row here the gate file is the only home (orchestrator ruling 2026-11-04) |
| `TC-OC-nnn` | the **online clocks** | one row in `claude/stories/TEST-CASES.md`; the rest printed only by `gates/regress/25-online-clocks.js` | this repo, partly registered; for every TC-OC id with no row here the gate file is the only home (orchestrator ruling 2026-11-04) |
| `TC-PL-nnn` | **Play** - the game screen, game over, landscape and promotion | rows in `claude/stories/TEST-CASES.md` for TC-PL-031..038 (bare entries until #549 item (72) made them rows) and TC-PL-039 (renumbered from TC-PL-028 at #546); the other ids are printed only by `gates/regress/46-play.js`, `gates/regress/16-cpu-result-line.js`, `gates/regress/62-landscape-board-stable.js`, `gates/regress/64-landscape-gameover-row.js` and `gates/regress/65-promotion-after-gameover.js` (28 distinct ids after the renumbering, `git grep -ohE 'TC-PL-[0-9]+' -- gates/regress \| sort -u`, measured at #546) | this repo, partly registered (added at #546, item (20)); for every TC-PL id with no row here the gate file is the only home (orchestrator ruling 2026-11-04) |
| `TC-PS-nnn` | **Play setup** | NO register rows: printed only by `gates/regress/45-play-setup.js` and `55-play-from-here-terminal.js` | unregistered - the gate file is the only home |
| `TC-SC-nnn` / `TC-BS-nnn` | **board scanning**, client side and board-scan FEN | NO register rows: printed only by `gates/regress/27-scan-fen.js` and `28-scan-client.js` | unregistered - the gate file is the only home |
| `TC-SELCLS-<NAME>` | the **sel/cls split's consumers** - every place that reads a move's grade after #440 split the selection ladder (sel) from the displayed label (cls) | one row in `claude/stories/TEST-CASES.md` (TC-SELCLS-CONSUMERS, since #553); executed by `gates/regress/67-sel-cls-consumers.js`, which prints it once per run | this repo |
| `TC-DR-nn` | the **mistakes drill** (mistake replay) | rows in `claude/stories/TEST-CASES.md` (TC-DR-01, TC-DR-02); executed by `gates/regress/50-drill-verdict-no-jump.js` | this repo |
| `TC-GL-nnn` | the **Preview gallery** (the dev ask queue and its harness cards) | rows in `claude/stories/TEST-CASES.md`; executed by `gates/regress/15-gallery-playall.js` | this repo |
| `TC-LS-nnn` | the **lesson screen** (practice row, completion) | rows in `claude/stories/TEST-CASES.md` for TC-LS-035..050 only; TC-LS-001..034, the 19 of them that `gates/regress/48-lesson-flow.js` and `74-lesson-card-hit-area.js` cite, are defined in the lesson authoring lane's document LESSON-LANE-2026-09-15, which gate 48's header names and which is a claude.ai project document this repo does not carry (measured at #549 item (73)); executed by `gates/regress/48-lesson-flow.js` | this repo, partly registered; no ruling yet says whether TC-LS-001..034 are owed rows here |
| `TC-PZ-nn` / `TC-PZ-<NAME>` | **Puzzles** (training, solve, rank up) | rows in `claude/stories/TEST-CASES.md`; executed by `gates/regress/39-pz-streak.js` | this repo |
| `TC-Snn` | the **empty-space (spacing) report** cases, report-only | rows in `claude/stories/TEST-CASES.md` (TC-S04, TC-S05...); executed by `gates/regress/77-empty-bands.js` | this repo |
| `TC-REG-nn` | the **case register itself** - the citations check over `claude/stories/*.md` (paths resolve, case ids occur in their cited logs, stories exist) | rows in `claude/stories/TEST-CASES.md` (TC-REG-01, added at #550 item (114)); executed by `gates/verify-log.sh --citations` | this repo |
| `TC-FG-nnn` | the **fast gate** (gates/fastgate.sh, the records-only push tier) and the premise it rests on | one row in `claude/stories/TEST-CASES.md` (TC-FG-004, added at #549 item (71)); other ids are named only in `gates/fastgate-drive.sh`, `gates/verify-log.sh` and `gates/audit/observed-inputs.sh` | this repo, partly registered |
| `TC-CTL-nn` | the **control ledger**: whether the suite's gates have been shown able to fail (gates/control-audit.js, the CONTROL-RECORD lines, and the covered floor gates/audit/control-floor.sh holds) | one row in `claude/stories/TEST-CASES.md` (TC-CTL-01, story US-P04, added at #550 by test-system helper B for jobs/control-audit-exists-is-red-and-nothing-runs-it); the floor is a door check, and the control is `claude/agents/control-audit-550/ctl01.sh`, run by hand | this repo |
| `TC-FC-<NAME>` | **feature coverage** - the shipped features of `claude/agents/FEATURE-COVERAGE-550.md` section 2 that no user story covers, registered so the gate that asserts each is named (their story cell reads 'no story (feature x)', so they count toward no feature) | rows in `claude/stories/TEST-CASES.md` (TC-FC-375a/b, TC-FC-ACH, TC-FC-FBK, added at batch 17 by QA8); executed by `gates/regress/375-puzzle-payoff-and-online-rating.js`, 73, 258, 266 and 298 | this repo |
| `US-FT-nn` | **feature stories** - one story per feature of `claude/agents/FEATURE-COVERAGE-550.md` section 2 that had none (24 written at batch 18, QA8). Each opens with a STATE line read off `chess.jsx` at the date it was written. Thirteen are cited by a case row (four by the TC-FC rows, nine by the TC-FT rows of batch 18) and are `###` headings, which arm (5) of `verify-log.sh --citations` counts; the other 11 have no case row and stay `##` headings so that arm does not count them at zero cases | `claude/stories/USER-STORIES.md`, last section; cases `TC-FC-*` and `TC-FT-*` in `TEST-CASES.md` | this repo |
| `TC-FT-<NAME>` | **feature cases** - the cases of the feature stories `US-FT-nn` (`claude/agents/FEATURE-COVERAGE-550.md` sections 8 and 9), so each counts toward its feature | rows in `claude/stories/TEST-CASES.md` (TC-FT-OPEN, NOTATION, QM, SOCIAL-OUT, PRO, OFFLINE, FONT, added at batch 18 by QA8); executed by `gates/regress/425-feature-cases-opening-notation-online-pro.js`, and for the last two by gates 144, 145, 146, 177 and 178 | this repo |
| `TC-LYnn<letter>` / `TC-LY21g3<letter>` | the **layout jobs** of batch 18 by their job code (LY21, LY24, LY26): what the app says after a move in the white bubble on Tactics, Puzzles and the mistakes drill, the short phone's task and end card | rows in `claude/stories/TEST-CASES.md`, last section (TC-LY26, TC-LY21g3, TC-LY24e, one row for a job's lettered lines); executed by `gates/regress/433-after-a-move-the-white-bubble.js`; the lettered ids of other gates (408's TC-LY24t) are printed only by their gate | this repo, partly registered |
| `TC-ACn<letter>` | the **account jobs** of batch 18 by their job code (AC6: the privacy page names what is synced; AC9: the Account sheet fits and its buttons are 44; AC10: signing out keeps the device's settings; AC11: progress is backed up after every open) | one row each in `claude/stories/TEST-CASES.md` (TC-AC9, TC-AC10, TC-AC11); executed by `gates/regress/472-account-sheet-fits-and-its-buttons-are-44.js`, `gates/regress/473-signing-out-keeps-the-devices-settings.js` and `gates/regress/498-progress-is-backed-up-after-every-open.js`; the lettered TC-AC6 lines are printed only by `gates/regress/441-the-privacy-page-says-what-is-synced.js` | this repo, partly registered |
| `TC-TSn<letter>` | the **Tactics jobs** of batch 18 by their job code (TS5: Hint after a wrong move; TS6: the win is played out; TS7: the page reopens where he left off; TS8: the Pin and Deflection cards; TS9: a Strategy lesson whole in the white bubble) | one row each in `claude/stories/TEST-CASES.md` (TC-TS5, TC-TS6, TC-TS7, TC-TS8, TC-TS9); executed by `gates/regress/437-a-hint-opens-in-the-white-bubble.js`, beside the lettered lines of TC-PZ13, `gates/regress/504-a-strategy-lesson-opens-whole-in-the-white-bubble.js`, `gates/regress/465-tactics-plays-the-win-out.js`, `gates/regress/462-tactics-and-strategy-reopen-where-you-left-off.js` and `gates/regress/496-pin-asks-for-a-move-and-deflection-shows-one.js` | this repo |
| `TC-DR7<letter>` | the **mistakes drill's job** of batch 18 by its job code (DR7): a mistake answered right comes back once | one row in `claude/stories/TEST-CASES.md` (TC-DR7); executed by `gates/regress/464-a-fixed-mistake-comes-back-once.js` | this repo |
| `TC-DR8<letter>` | the **drill's words and its solved row**, by the batch 18 job's code (DR8) | one row in `claude/stories/TEST-CASES.md` (TC-DR8); executed by `gates/regress/483-drill-words-for-one-card-and-an-even-row.js` | this repo |
| `TC-PZ14<letter>` | the ends of **Puzzles, Tactics and Strategy**, by the batch 18 job's code (PZ14): Next stops at the last, Previous at the first | one row in `claude/stories/TEST-CASES.md` (TC-PZ14); executed by `gates/regress/463-next-stops-at-the-last-puzzle.js` | this repo |
| `TC-PZ12<letter>` | the **Rank up card**, by the batch 18 job's code (PZ12): it starts the next rank's puzzles or stays | one row in `claude/stories/TEST-CASES.md` (TC-PZ12); executed by `gates/regress/454-the-rank-up-card-offers-the-next-tier.js` | this repo |
| `TC-RV59<letter>` | the **review graph's taps**, by the batch 18 job's code (RV59): a tap goes to the mark nearest the finger | one row in `claude/stories/TEST-CASES.md` (TC-RV59); executed by `gates/regress/482-graph-tap-goes-to-the-nearest-mark.js` | this repo |
| `TC-RV62<letter>` | the **review's wait line, long names and line numbers**, by the batch 18 job's code (RV62) | one row in `claude/stories/TEST-CASES.md` (TC-RV62); executed by `gates/regress/484-wait-line-long-names-and-line-numbers.js` | this repo |
| `TC-LY31<letter>` | the **controls that take a tap over 44 points**, by the batch 18 job's code (LY31) | one row in `claude/stories/TEST-CASES.md` (TC-LY31); executed by `gates/regress/475-every-control-reaches-44-points.js` | this repo |
| `TC-LY34<letter>` | the **strip of moves in Review and a finger**, by the batch 18 job's code (LY34) | one row in `claude/stories/TEST-CASES.md` (TC-LY34); executed by `gates/regress/475-every-control-reaches-44-points.js` | this repo |
| `TC-DR9<letter>` | the **mistakes drill's row of kinds**, by the batch 18 job's code (DR9) | one row in `claude/stories/TEST-CASES.md` (TC-DR9); executed by `gates/regress/505-the-drills-kinds-are-44-and-the-empty-ones-fold.js` | this repo |
| `TC-WB1<letter>` | the **app's name, address and seller in one file**, by the batch 18 job's code (WB1) | one row in `claude/stories/TEST-CASES.md` (TC-WB1); executed by `gates/regress/516-one-place-holds-the-apps-name.js` | this repo |
| `TC-PZ19<letter>` | **what Puzzles says and shows is so**, by the batch 18 job's code (PZ19) | one row in `claude/stories/TEST-CASES.md` (TC-PZ19); executed by `gates/regress/509-puzzle-words-say-what-is-so.js` | this repo |
| `TC-PZ20<letter>` | the **small faults of puzzles and the drill**, by the batch 18 job's code (PZ20) | one row in `claude/stories/TEST-CASES.md` (TC-PZ20); executed by `gates/regress/546-small-faults-of-puzzles-and-the-drill.js` | this repo |
| `TC-PZ21<letter>` | the **hints that fit the move** they stand before, in Puzzles, the mistakes drill and on the famous cards, by the batch 18 job's code (PZ21) | one row in `claude/stories/TEST-CASES.md` (TC-PZ21); executed by `gates/regress/549-puzzle-hints-fit-the-move-they-are-about.js` | this repo |
| `TC-DR10<letter>` | **Practice your mistakes at zero cards**, by the batch 18 job's code (DR10) | one row in `claude/stories/TEST-CASES.md` (TC-DR10); executed by `gates/regress/508-practice-your-mistakes-is-always-there.js` | this repo |
| `TC-DR11<letter>` | the **older mistake cards of one chance**, by the batch 18 job's code (DR11) | one row in `claude/stories/TEST-CASES.md` (TC-DR11); executed by `gates/regress/536-older-mistake-cards-of-one-chance-are-one-card.js` | this repo |
| `TC-DR12<letter>` | **his trouble spots, found in his own games**, by the batch 18 job's code (DR12): the question asked of his games, the finder, the reading, the page and the three boxes over Review's games that lead to it | one row in `claude/stories/TEST-CASES.md` (TC-DR12); executed by `gates/regress/566-your-trouble-spots-are-found-in-your-own-games.js` | this repo |
| `TC-DR13<letter>` | **a trouble spot practiced from his own positions**, by the batch 18 job's code (DR13): which positions, the run, the sentences, what a tap opens, the practice on the screen | one row in `claude/stories/TEST-CASES.md` (TC-DR13); executed by `gates/regress/567-a-trouble-spot-is-practiced-from-your-own-positions.js` | this repo |
| `TC-DR14<letter>` | **a trouble spot that comes back and shows if it helped**, by the batch 18 job's code (DR14): the return, the games since, the line on Home, the mended spot | one row in `claude/stories/TEST-CASES.md` (TC-DR14); executed by `gates/regress/568-a-trouble-spot-comes-back-and-shows-if-it-helped.js` | this repo |
| `TC-DR17<letter>` | **one opening for a game everywhere**, by the batch 18 job's code (DR17): the Train page's list From your games, a lesson's box and Trouble spots over the same games | one row in `claude/stories/TEST-CASES.md` (TC-DR17); executed by `gates/regress/605-from-your-games-names-an-opening-however-its-moves-came.js` | this repo |
| `TC-RV69<letter>` | the **summary of a game of his own**, by the batch 18 job's code (RV69) | one row in `claude/stories/TEST-CASES.md` (TC-RV69); executed by `gates/regress/391-sideways-summary-take-3.js` (a to d) and `gates/regress/392-upright-summary-coach-first.js` (e to g) on the four games of `gates/drive/review.js` OWN_GAMES | this repo |
| `TC-PZ15<letter>` | a **puzzle's later hints**, by the batch 18 job's code (PZ15): Hint is about the move now needed | one row in `claude/stories/TEST-CASES.md` (TC-PZ15); executed by `gates/regress/495-a-puzzle-hint-is-about-the-move-now-needed.js` | this repo |
| `TC-PZ16<letter>` | the **one daily goal** on Home, Puzzles, the coach and Review's wait screen, by the batch 18 job's code (PZ16) | one row in `claude/stories/TEST-CASES.md` (TC-PZ16); executed by `gates/regress/499-one-daily-goal-on-every-screen.js` | this repo |
| `TC-HM18<letter>` | **Home's coach line** and the plan of a player with no games, by the batch 18 job's code (HM18) | one row in `claude/stories/TEST-CASES.md` (TC-HM18); executed inside `gates/regress/499-one-daily-goal-on-every-screen.js`, its block `line` | this repo |
| `TC-HM19<letter>` | Home's **streak card for a player who has used the app and started no lesson**, by the batch 18 job's code (HM19) | one row in `claude/stories/TEST-CASES.md` (TC-HM19); executed by `gates/regress/532-start-a-streak-opens-the-first-lesson-until-one-is-started.js` | this repo |
| `TC-RV72<letter>` | **one review at a time**, by the batch 18 job's code (RV72): a review that starts ends the one that runs, and the card of the ended one goes on with it | one row in `claude/stories/TEST-CASES.md` (TC-RV72); executed by `gates/regress/533-one-review-runs-at-a-time.js` | this repo |
| `TC-HM20<letter>` | the **day streak after it has ended**, by the batch 18 job's code (HM20): it is shown while it stands | one row in `claude/stories/TEST-CASES.md` (TC-HM20); executed by `gates/regress/537-an-ended-day-streak-is-not-shown.js` | this repo |
| `TC-PZ17<letter>` | a **puzzle played again the same day**, by the batch 18 job's code (PZ17): it is practice and counts once | one row in `claude/stories/TEST-CASES.md` (TC-PZ17); executed by `gates/regress/500-a-puzzle-counts-once-a-day.js` | this repo |
| `TC-HM11<letter>` | Home's **streak card** for a player who has not started a lesson, by the batch 18 job's code (HM11): it opens the first lesson | one row in `claude/stories/TEST-CASES.md` (TC-HM11); executed by `gates/regress/453-streak-card-opens-the-first-lesson.js` | this repo |
| `TC-RV56<letter>` | the Review summary's **grade counts**, by the batch 18 job's code (RV56): a count steps through its moves; and the sideways summary's Skills line | one row in `claude/stories/TEST-CASES.md` (TC-RV56); executed by `gates/regress/455-a-grade-count-steps-through-its-moves.js` | this repo |
| `TC-LY33<letter>` | the **iPad's lesson board** and the pieces of **Tactics and Strategy**, by the batch 18 job's code (LY33) | one row in `claude/stories/TEST-CASES.md` (TC-LY33); executed by `gates/regress/493-ipad-lesson-board-and-tactics-pieces-fill-their-room.js` | this repo |
| `TC-RV63<letter>` | **Review's button row on an iPad**, by the batch 18 job's code (RV63): the phone's seven | one row in `claude/stories/TEST-CASES.md` (TC-RV63); executed by `gates/regress/494-ipad-review-has-the-phones-button-row.js` | this repo |
| `TC-ONn<letter>` / `TC-ONn-nn` | the **online jobs** of batch 18 by their job code (ON4: friends add each other by username; ON6: alerts for a friend's move and a challenge; ON7: an evening alert keeps the streak; ON8: Report and Block beside the other player's name; ON9: his username never changes by itself; ON10: two friends who both tap Accept are friends once) | rows in `claude/stories/TEST-CASES.md` (TC-ON4-01 to 09, TC-ON6-01 to 26, TC-ON7-01 to 20, TC-ON8a to z, TC-ON9a to x, TC-ON10a to u); executed by `gates/regress/428-friends-add-by-username.js`, `gates/regress/582-alerts-friend-moves-challenges.js`, `gates/regress/583-an-evening-alert-keeps-the-streak.js`, `gates/regress/570-report-and-block-beside-the-other-players-name.js`, `gates/regress/597-his-username-never-changes-by-itself.js`, `gates/regress/598-two-friends-who-both-tap-accept-are-friends-once.js` | this repo |
| `TC-BRnn<letter>` | the **brilliant moves' jobs** of batch 18 by their job code (BR15: a missed brilliant card says what the sacrifice wins) | one row in `claude/stories/TEST-CASES.md` (TC-BR15); executed by `gates/regress/541-a-brilliant-card-says-what-the-sacrifice-wins.js` | this repo |
| `TC-UN1<letter>` | **every name the code uses is there** (UN: a name bound nowhere, the class of question 311), read by the suite's own bundler in Node | one row in `claude/stories/TEST-CASES.md` (TC-UN1); executed by `gates/regress/601-no-name-is-used-and-defined-nowhere.js` | this repo |
| `TC-QA52<letter>` | **every other player in the repository's files has an invented name**, by the batch 18 job's code (QA52): the games the tests read, the tables, the reports and the old logs, and the refusal of a new name | three rows in `claude/stories/TEST-CASES.md` (TC-QA52a-c, TC-QA52d, TC-QA52e-g); executed by `gates/regress/615-every-player-in-a-game-file-is-invented.js` | this repo |

*The `TC-DR`, `TC-GL`, `TC-LS`, `TC-PZ` and `TC-S` rows were added at #548 (item (57); jobs/id-space-register-is-stale-against-its-own-subject): measured with `grep -oE '^\| (TC-[A-Z]+)' claude/stories/TEST-CASES.md | sort -u`, these five prefixes headed case rows and had no register row. The `TC-PL-nnn` row was added at #546 (item (20)); the seven rows it sits among were added at #545 (item (75); jobs/spec-docs-frozen-at-373): the suite printed these id spaces for weeks while this register named none of them, so "the real id space of TEST-CASES.md" could not be satisfied for most of what the gates execute. Where a space has NO register rows, the row says so and names the gate file as its only home, rather than implying cases exist that do not. Giving TC-PS, TC-SC, TC-BS and the rest of TC-HM and TC-OC rows of their own was the remaining work until #549 item (69), which recorded the ruling instead: the orchestrator ruled at 2026-11-05T02:43:05Z, on Kunal's word (decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-2026-11-04), that "the gate file is the only home for TC-PS, TC-SC, TC-BS and the rest of TC-HM, TC-OC and TC-PL", so each of the five rows for those spaces (TC-SC and TC-BS share one) now says so in its owner column and no register row is owed for an unregistered id in them. The same ruling's second half - a story id a gate quotes must be defined in USER-STORIES.md - is the section `Home, Lesson and Play lane stories, imported #549` there.*

**A row's measured bundle is marked, from #546.** A case row that publishes a result writes `measured on md5 <first 12 hex>` for the ONE bundle that result was measured on, and that md5 must occur in the log the row is checked against (the row's own `gates/logs/` log, else the `#NNN` its result cell names, else its section's log). `gates/verify-log.sh --citations` arm (3m) REFUSES a marked md5 the log does not carry and counts it as `measuredabsent` on the ratchet line. Every other md5 in a row - a negative-control bundle built inside a gate - stays unmarked and is only reported, because a control bundle never reaches a committed log. Rows written before #546 carry no marker and are unchanged (jobs/case-rows-publish-a-figure-from-a-bundle-that-did-not-ship-2026-09-30).

### The gate-number register — read before adding a gate file

Three lanes published a gate on the afternoon of 2026-09-14 and two of them chose the same number, because
nobody could see what the others had just taken. The collision cost nothing only because it was caught before
any of them landed. **Claim a number here in the same commit that adds the file.**

**AND SINCE #461 THERE IS A SECOND REGISTER, `gates/gate-manifest.tsv`, WHICH ANSWERS A DIFFERENT QUESTION.**
This table owns which NUMBER a gate has, and `gates.sh`'s duplicate-number guard (#399) makes that mechanical.
Nothing owned whether a gate still EXISTS. Measured on `origin/main` at `fabcfc2`: the suite reported 47 suites
green with `67-sel-cls-consumers.js` and `50-drill-verdict-no-jump.js` absent from the tree, so a gate deleted,
renamed or never merged read exactly like a gate that was never needed. The manifest lists every gate the suite
requires; `gates.sh` now refuses to run at all if one is missing, and `gates/verify-log.sh` refuses a log whose
footer reports a gate on disk with no row. **So adding a gate now takes TWO rows, not one:** this table for the
number, and `gates/gatemanifest.sh sync '<what it covers>'` for the manifest. Removing one takes
`gates/gatemanifest.sh retire <gate> '<why>'`, which keeps the row and writes the reason into it, so a gate can
only leave in a commit that says why. The three `absent` rows are the gates that exist on a branch and not here;
read their note column before flipping one to `required`, because at least one of them is red on main by design.

| file | lane | authored as | notes |
|---|---|---|---|
| `23-full-walk.js` | build session | 23 | #390. Build-lane range |
| `22-engline-recovery.js` | build session | 22 | #389. Inside the new **10-29 build lane** range (procedure v13, section 6e item 4) |
| `41-coach-bubble.js` | build session | 41 | |
| `42-home-devrow.js` | build session | 42 | |
| `43-tcrl-analysis.js` | build session (TC-RL batch 1) | 43 | pushed first, so it kept 43 |
| `45-play-setup.js` | Play setup lane | **43** | renumbered: 43 was already pushed |
| `46-play.js` | Play lane | **44** | renumbered with it, to keep the two lanes adjacent |
| `47-menu.js` | Menu/settings test-authoring lane, pasted by the build session | 47 | #399. **47 WAS CLAIMED TWICE MORE.** See below |
| `48-lesson-flow.js` | Lesson test-authoring lane, pasted by the build session | 48 | #403. 195 assertions; **241 at #415** - the practice row's ink at #409, the demo label re-keyed at #410, and short-viewport columns at #415 (375x520 and 320x520, the band where the row starves and the demo button leaves the screen) |
| `26-invariants.js` | build session | **26** | #404, extended #413. Authored as `47-invariants.js` by two flags; 47 was gone. See below. **67** assertions on two geometries as it last ran at #412 (its own header's #404 control run says 67 too; the "64" I first wrote here was a guess and the number is read off `gates/logs/412-all.log`); **200 at #413**, and the suite total moved 1779 -> 1912, the same +133 - it gained invariant **4b** (ink painted outside its own box and onto a sibling), the 375x568 column and the lesson PRACTICE screen |
| `27-scan-fen.js` | build session (board-scan spec, Part 6.1) | **27** | #405. The spec pencilled in **50**; 50-69 is the challenger range. See below |
| `28-scan-client.js` | build session (board-scan spec, Parts 4 and 6.3) | **28** | #408. The browser half of board scanning: R-BS-1 and R-BS-2. Next free build-lane number after 27 |
| `29-draws.js` | build session | **29** | #414. A drawn game never ended: threefold repetition and the fifty-move rule were detected nowhere while stalemate was. 20 assertions, including the 100-ply fifty-move path driven with a generated 106-ply knight sequence whose 107 positions are all distinct. Next free build-lane number after 28 |
| `49-home.js` | test authoring lane (HOME-LANE-2026-09-15) | **49** | #411. Published complete in docs/home-lane on 2026-09-15 and pasted unchanged. Its own header explains why 47 and 48 were not free |

**RANGES RESERVED, from procedure v13 section 6e item 4:** **10-29 build lane**, **30-49 test-authoring lane**,
**50-69 challengers and audits**, **70-89 the play lane**, **90-99 scratch and never committed.** Existing files
are NOT renumbered - the ranges apply from here on, which is why 41/42/43 and 45/46 sit outside them.

**`gates.sh` NOW FAILS LOUDLY ON A DUPLICATE NUMBER (#399, procedure 6e item 4).** This table stopped being the
only check. The guard reads the `regress/` DIRECTORY rather than the gates this invocation runs, so a subset run
catches a collision too, and it exits 1 naming both files before a single gate starts. Negative-controlled at
#399: with a second `47-*.js` present it printed `47: 47-dupe-control.js 47-menu.js` and exited 1 in under a
second; with the file removed the suite ran normally.

**NUMBER 47 WAS CLAIMED THREE TIMES, and two of the three claimants are still unpushed.** The external
supervisor caught this on 2026-09-15 while it was still catchable. `47-puzzles.js` (PUZZLES-LANE-2026-09-14)
came first by authoring date; `47-menu.js` (MENU-LANE-2026-09-15, 01:50Z) came second, and the two lane
documents written after it - LESSON-LANE and HOME-LANE - both assume 47 is menu and take 48 and 49. So:

- **47 goes to `47-menu.js`**, which is what this commit pushes. Not because it was first (it was not) but by
  this register's own existing rule: the file named in a pushed commit, in `gates/logs/` and in `RUN-LOG.md`
  keeps its number, because renaming it would rewrite the record of what was measured and when. Three of the
  four lane documents already read 47 as menu; moving it would falsify three documents to spare one.
- **`47-puzzles.js` must renumber before it is pasted.** `44` is the recommendation: it is in the
  test-authoring range, it is adjacent, and it is currently free. That does spend the deliberate 44 gap - the
  gap was left to make the 43/45/46 renumbering visible in the directory listing, and this paragraph now
  carries that record instead, which a directory listing never could.
- `48-lesson-flow.js` and `49-home.js` are unaffected and remain claimed by LESSON-LANE and HOME-LANE.
  `48-lesson-flow.js` LANDED at #403 with 195 assertions (two of its taps had to be guarded first: as pasted,
  its own negative control measured 16 FAIL of only 48 assertions RUN, because `D.tapBtn` throws and `L.run`
  catches at top level). `49-home.js` LANDED AT #411, pasted unchanged from
  `docs/home-lane`, and it is the last of the published-but-absent gates: 158 pass / 0 fail on #410, twelve
  builds after the run that authored it, so nothing on Home had moved. Its NC2 was re-run here rather than
  cited - 27 red on the full gate where the document records 15, because the document's 15 was a
  `CT_HM_BLOCKS=A,B` subset run printed as a bare count (measured: that subset gives exactly 15). So
  `standing-a-c2-gates-claimed-not-in-git` has nothing left in this column.

**THE BOARD-SCAN GATE IS 27, NOT THE 50 ITS SPEC PENCILLED IN.** #405. The spec (tracker
`jobs/build-spec-board-scan-server`, Part 6) wrote `gates/regress/50-scan-fen.js` and said in the same
paragraph that the number was "to be confirmed by the build lane", having noticed that three specs written on
the night of 2026-09-15 each picked a gate number without coordinating - online clocks took 47, video call took
49, and board scan took 50 - which is precisely how `45-play-setup.js` and `46-play.js` collided. Two things
settle it: **50-69 is reserved for challengers and audits**, and this is build-lane work, so it belongs in
**10-29**; and 27 is the next free number after `26-invariants.js`. The spec's own words were "somebody should
own the register before any of the three lands" - this table is that owner, and `gates.sh`'s duplicate-number
guard (#399) is what makes it mechanical rather than a matter of remembering. **The video-call spec's claim on
49 IS NOW A COLLISION AND NOT A RISK: `49-home.js` is in the repo since #411**, and `gates.sh`'s
duplicate-number guard will refuse the second file rather than let two gates share the number. Whoever pastes
the video-call gate must take a free build-lane number (16-19 or 29) rather than 49 - **28 went to `28-scan-client.js` at #408**, so the spare
build-lane numbers are now 16, 17, 18, 19 and 29.

**THE INVARIANT GATE IS 26, NOT 47, AND THAT IS THE FOURTH CLAIM ON 47.** #404. Flag `build-the-invariant-gate`
and flag `class-ink-clipped-by-own-ancestor-2026-09-15` were both written on 2026-09-15 and both name
`gates/regress/47-invariants.js`; `47-menu.js` landed the following night. By this register's own rule the
pushed file keeps the number, so the invariant gate moved - and it moved INTO the range it always belonged in:
**10-29 is the build lane**, and the invariant gate is the build session's own. 26 was free and sits next to
`25-online-clocks.js`. Nobody had to renumber anything, because nothing had been pushed under the name yet;
this is the first of the four 47 claims to be settled before it cost anything, and the reason is `gates.sh`'s
duplicate-number guard (#399) plus this table, not anyone remembering.

Theirs moved rather than mine for one reason, and it is the same reason this register exists for `TC-R` ids:
`43-tcrl-analysis` is named in a pushed commit, in `gates/logs/`, in `RUN-LOG.md` and in this file, and renaming
it would rewrite the record of what was measured and when. `gates.sh` runs `gates/regress/*.js` in NAME order,
so the number is ordering and nothing else. **44 is deliberately free** — leaving the gap costs nothing and
makes the renumbering visible to anyone reading the directory.

### TC-RL coding progress (started 2026-09-14, #386 re-gate)

The 94-case document is staged in the tracker artifact `20acb6cb-42bf-44a3-b2fe-5a8223cca1e2`, collection
`docs`, doc id `test-cases-review` — put there by the feedback session after this session flagged that the
project copy was unreadable from a build session (`testlane-item8-not-doable-from-build`). Work it in batches
of about ten, one batch per chain link, in document order, and gate after each batch.

| batch | cases | gate | coded | left out, and why |
|---|---|---|---|---|
| 1 | TC-RL-001 … 011 (US-R04) | `gates/regress/43-tcrl-analysis.js`, 32 assertions | 001, 002, 003, 005, 006, 007, 010, 011 | **004** NEEDS-KUNAL (K15: is a 200-ply review in scope at all); **008** NEEDS-KUNAL and the doc's own note says headless Chromium cannot reproduce it — it needs a phone recording; **009** NEEDS-KUNAL, no failure state exists in the build to assert against |

**What batch 1 deliberately does NOT pin:** the doc measured the summary arriving in 15–27 s. That is a
property of the machine, not the app, so pinning it would make the gate red on a slow container and green on
a fast one. Elapsed time is REPORTED on every run instead, so a real slowdown is visible without being
asserted against. What is pinned is what the app controls: the exact progress wording, the engine element,
the percentage never going backwards, exactly six buttons while an analysis runs, and byte-identical accuracy
across three cold contexts.

`TC-RL-nnn` does not collide with anything and needs no rename. `TC-RL-039` (the strip must re-sync at ply 0) and
`TC-RL-070` (every row of the review ⋯ sheet must be reachable) are coded as `gates/regress/37-strip-sync.js` and
`gates/regress/38-rev-sheet-reach.js`.

## Why the repo suite kept `TC-Rnn` and the project suite is the one that moves

Not seniority — traceability. The repo suite's ids are baked into 115 places that are **evidence**: gate source, the
`gates/logs/` files those results were copied from, `claude/agents/REGRESSION-LOG.md`, and the SAT rows in
`TEST-CASES.md` that cite a build and a log by name. Renaming those rewrites the record of what was measured and
when. The project suite's ids appear in documents that are still being drafted, so moving them costs nothing that
has already been proved.

## The rule, until the rename has landed

**Never write a bare `TC-R05`.** Name the suite in the same breath — "repo `TC-R05`" or "full-suite `TC-R05`" — or
use the new prefix. This applies to gate comments, agent reports, flags and messages to Kunal alike.

## What is still outstanding

BOTH HALVES HAVE NOW LANDED. The project half landed on 22 September 2026: the full suite was renamed to
`US-RFnn` / `TC-RFnn` and the project copies were frozen (tracker docs/patch-reconcile-2026-09-22). The
repository half was then the outstanding side for five weeks, while this paragraph still said the PROJECT side
could not be done from here. That blamed the half that was already done, which is how the patch sat ready while
builds moved on (jobs/apply-patch-reconcile-2026-09-22, and the duplicate closed into it,
jobs/reconcile-patch-ready-seven-days-while-the-register-blames-the-side-that-is-done-2026-09-29). #545 landed
`claude/stories/REVIEW-SUITE-FULL.md` from that patch: 30 stories and 31 cases, 61 distinct `US-RF`/`TC-RF` ids
and no bare `US-Rnn`. What is still open is a case: no id that heads a case row in `TEST-CASES.md` may also head
one in the frozen 31-case list, and every file path named in the register table above must exist. It is recorded
on jobs/apply-patch-reconcile-2026-09-22 and is not built here. Until it exists, the rule above still applies.
