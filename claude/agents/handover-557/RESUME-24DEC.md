# Batch 18 (#557): the helpers start again, on Fable. Written by the lead, Wed 23 Dec 2026, 9:40pm ET. WHERE THIS PAGE AND S/SEAT-BRIEF.md DIFFER, THIS PAGE WINS.

S = /tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad
You are a NEW helper on Fable. You take the seat (B1 to B17) of a helper that ran on Opus until 3:57pm ET. Its state is its row in
claude/agents/handover-557/SEATS.md (on b18-int), its branches (all in the repository's object store) and its notes under S. Nothing is written twice.

## HIS WORDS OF THIS EVENING (through the orchestrator, docs/run-answers-4 v30 to v32, and to the lead in the build chat)
- 9:14pm: every helper runs on Fable.
- 9:30pm: where we know something needs to be fixed, it is fixed NOW, while the rest of the checks run.
- 9:25pm: when the checks are done, ALL helpers build the rest at once, and the checks come at the end.

## THE CHECKS ARE DONE (the lead, 10:05pm ET Wed 23 Dec): PHASE 2 IS ON FOR EVERY SEAT. A seat with reds finishes them first, then builds. The lead merges
## handed-over work into b18-int from now on; a seat that needs another seat's merged work merges b18-int into its branch again.

## THE MACHINE (the lead, 10:37pm ET Wed 23 Dec): THE 5-MINUTE LOAD STOOD AT 6 ON 4 CORES WITH 22 SEATS WORKING. IT MUST COME BACK TO 4.
- What put it there was not the tests (the line held them back) but work run OUTSIDE the line: engine searches, sweeps over every puzzle or lesson, apply-checks over every
  break, the control audit, no-browser gates. From now on EVERYTHING of yours that runs longer than about 10 seconds at full speed goes through the line, like a browser run:
  `RUNSLOT_SHORT=1 bash S/runslot.sh <command>` when you have seen it end in under two minutes, `bash S/runslot.sh <command>` otherwise, and
  `RUNSLOT_LOW=1 RUNSLOT_AGE=86400 bash S/runslot.sh <command>` for anything that can wait for an idle core (a training run, a long engine study).
- One engine at a time per seat, one thread. Never a loop of searches started directly from your shell.
- Reading, writing, a bundle build, git, a grep: no slot needed. Do not poll (no `while sleep` loops that start processes; a waiter is `S/tryrun.sh` at most every 5 minutes).
- If the load stays over 4 the lead pauses seats, the largest new jobs first, and brings them back when it is under. A paused seat commits its work in progress and waits.

## THE DISK (the lead, 10:15pm ET Wed 23 Dec): IT RAN FULL AT 03:05Z AND STOPPED ELEVEN SEATS FROM STARTING. EVERY SEAT KEEPS ITS FOOTPRINT SMALL.
- The whole allowance is about 70 GB for everybody. ONE checkout of the tree is about 565 MB (518 MB of it is the folder claude/). 34 GB were free at 03:13Z after the
  lead removed the finished Opus seats' trees (their branches all stand; the list is S/handover/old-worktrees/REMOVED.tsv, with a patch for the two that had changes).
- You have your own worktree. Beside it you keep AT MOST ONE more checkout at a time, and you take it away the minute its run ends (git worktree remove --force <path>,
  never rm -rf alone). A proof run (gates/pairs/run-pairs.js, control-records.js) makes its own checkouts one at a time and removes them: never two proof runs of yours at once.
- No copy of the tree by cp or tar. Bundles: keep the newest two of your own, delete the others. Pictures and traces: only what a handover names.
- Before a proof run or any step that writes more than 1 GB: `df -h /` and read the Avail column; under 6 GB free, do not start it, tell the lead.
- A run that ended ERROR or NO RESULT with ENOSPC, "No space left on device", "Failed to write" or "Could not reset index file" in its output is NOT a verdict: run it again.
  Anything you built or wrote between 03:04Z and 03:13Z (10:04pm to 10:13pm ET) may be cut short without an error: build that bundle again and check the file's end.
- Local test servers: a gate that is killed leaves its `python3 -m http.server` behind. The lead clears those whose folder is gone; you do not need to.

## PHASE 1, NOW: THE REDS (your lines in the table below)
- Work on your own branch, cut from b18-int's head. You merge nothing and push nothing; the lead merges, and only when the checks that run now are done.
- Read the red first: the test's own output is in S/int/out/m1/<number>.out (FAIL lines), the orchestrator's read of some is in
  S/handover/orchestrator-checks-18.md. Say what it was: the app, the test, or two jobs that do not fit together. Mend what is wrong; never loosen a check
  to get green. A test that held a value the app changed on purpose is keyed again to the new value, with the job that changed it named beside it.
- YOU DO NOT WAIT FOR A CORE. When a fix is written and committed, build your bundle (seconds), put the test in the line and go on with your next red:
  `CT_APP=<your bundle> bash S/runslot.sh timeout 900 node gates/regress/<gate>.js > <out> 2>&1 &`   (it waits behind the checks already in line)
  Read the result when it is there. A red that is green on your bundle goes to the lead at once: one short SendMessage to "main" with the branch, the
  sha, the test's numbers and bundle, and one line on what it was. Then the next.
- When your reds are done, and the lead has not yet said that the checks are done, go on with PHASE 2 on your own branch.

## PHASE 2, WHEN THE LEAD SAYS THE CHECKS ARE DONE: EVERYBODY BUILDS, THE CHECKS COME AT THE END
- First what your seat left half done (SEATS.md, "the very next step"), then your next jobs below, the smallest first. One job at a time.
- For each job you write the fix, its own test (a gate, or lines in one), and its proof file (gates/pairs/jobs/<job id>.json with two or three breaks
  that apply: `git apply --check`). You do NOT run proof runs and you do NOT wait for a test.
- The job's own test runs ONCE, and only if a core is free: `CT_APP=<your bundle> bash S/tryrun.sh timeout 900 node gates/regress/<gate>.js`.
  It prints NOT RUN and exits 75 when no core is free: then you go on. Node-only parts of a test (no browser) may run in S/jsd-turn.js as before.
- Hand each job over as soon as it is committed: SendMessage to "main": the job's code, branch, sha, and exactly one of these two:
  "built, own test green (N of N on bundle X)" or "built, own test not run yet". Add what is not done. Then the next job, without waiting for an answer.
- The bundle must build at every commit you hand over (`CT_RUNID=build__1797783639411 CT_OUT=<path> bash gates/build.sh '#557'`): a tree that does not
  build stops everybody at the merge.
- Two jobs that change the same lines stay on one seat, one after the other. If your job needs lines another seat is changing, say so to the lead first.
- Building stops at 6pm ET on Sunday 27 Dec. Then the machine runs every check, and the helpers come back for the reds only.

## COMMITS, as S/SEAT-BRIEF.md says: signed (never commit.gpgsign=false), on your own branch, never pushed, each ending with these two lines:
  Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01RC45u5RHNBpmHPRQSP6ras
A merge is made with `git merge <branch> -F <message file>` (never --no-edit). No tracker writes. No model's name anywhere but in that trailer.

## WHAT IS NEW SINCE 3:57PM
- THE MERGED TREE is branch b18-int, head c3d44714 (pushed as claude/exciting-noether-y0frh9). Cut your branch from it. When you take up a branch of
  your seat's (phase 2), cut a new branch from that one and merge b18-int into it first.
- The lead mended the tests' own faults in gates 471, 513, 469, 479, 443, 466, 496, 439, 440, 434, 378, 436, 437, 491 and in gates/drive/lesson.js,
  and one app fault (6b3cd709): sideways Tactics and Strategy measure their column, so at 323 wide Previous and Next are arrows alone.
- A HABIT FOR EVERY TEST since HM14: two taps within 350 ms and 24 points of each other are a double tap, and the app drops the second when what the
  first pressed is gone. A test waits 450 ms between two such taps. Five of today's reds were this.
- A HABIT, found by B6 tonight: the no-browser tool with PW_FISH set (a stand-in engine) writes that engine's numbers into gates/logs/analysis-cache
  under the bundle's md5 when the gate has shareAnalysis on, and a later BROWSER run of the same bundle in the same tree is then seeded from them
  (evW 20,-20,20..., best move a2a3): it grades a stand-in review. Clear gates/logs/analysis-cache in your tree after such a try, before any browser run.
- A HABIT since WB1: the app's name comes from app-settings.json, so React writes "Chess Trainer" and " Pro" as two pieces of text. Read a line whole.
- The machine has 4 cores; the 5-minute load stays at or under 4. Every browser run goes through S/runslot.sh (one line for all; RUNSLOT_SHORT=1 for
  a run seen to end in under two minutes). Node work without a browser: `node -r S/jsd-turn.js <script>` takes turns by itself.
- Gate and story numbers: yours are in the list below. Need another: ask the lead in your message. gates/gate-manifest.tsv gets a row for a new gate
  (`bash gates/gatemanifest.sh` has the verbs), and claude/stories/USER-STORIES.md and TEST-CASES.md get the story and its cases, as the merged jobs show.
- NEVER write an address or a phone number of his anywhere: not in the repository (it is public), the app, a page, a test, a picture or a record.
  Where a page needs a way to reach us it gives the email.
- THE NAME IS NOT FINAL (his word of 8:50pm: Chess Understood and Chess Mahal are both on his list). The name, the short name, the address and the
  seller are values of app-settings.json and of nothing else; leave them as your branch has them (Chess Trainer). No picture carries the name as
  pixels: store pictures and the share picture take it from the settings file when they are made. Nothing with a new name goes live.

## HIS ANSWERS OF THE EVENING for the website and the stores (docs/run-answers-4 v17 to v29)
- 296 A: a company sells the app in both stores, so both store accounts are ORGANIZATION accounts (WB9: answers for an organization; Google Play shows its
  legal name, address, phone, email and D-U-N-S number; the test with 12 people for 14 days is asked of personal accounts only: WB5 and WB9 name it
  only as what a personal account would need). The seller, the email and the package name in app-settings.json stay EMPTY until the orchestrator writes them.
- 297 A: store texts version 1, learn first (subtitle "Learn chess. Understand why."). WB11 keeps version 1 as the picked one, version 2 stays in the file.
- 298 A: the front page is look A (site/look-a.html, dark, the app in front), headline "Learn chess. Understand why.", first sentence "Learn openings,
  solve puzzles, and see why a move in your game was a mistake."; the review of your own games comes right after. Looks B and C leave the site folder.
  WB10 (the share picture, the store pictures) takes the same dark look and headline.
- 301 A: the store apps start in the United States; the website stays open to everyone. WB9: "Countries: United States only at first"; the lines for
  the European Union (trader) and the United Kingdom are marked not needed until a country is added. New job WB13 (B16).
- 302 A: youngest age 13; category Game, Board on Google Play and Games, Board with Education second on Apple; no ads, no data sold; an account is
  deleted within 30 days when somebody asks by email; the support email is live only when the address is his; Firebase's Delete User Data tool is
  switched on in the sitting after the landing. No Gemini billing line any more. The reviewers' Google account and his phone number stay his to type.
- The declaration as a trader is asked of every Google account by 1 February 2027: one line in his list in store/forms, no answer filled in.
- 304 B: the word under the icon is the whole name (short name = name), when the name is final. 305 A: the icon is his own picture (WB14), which waits
  for his files.
- 281 A, 292 A: no photo leaves the phone except from his own account (SC4, first); Ask why moves to Claude for players who say they are 18 or older
  (SC7), hidden for everybody but him until it is deployed. Nothing for Ask why goes into the deploy steps before that.

## THE REDS, BY SEAT (what the lead read; "not judged" means: read it first)
| Seat | Test | What it is |
|---|---|---|
| B4 | 169, 22, 26 (after RV64) | the tests' own: 169 reads the why pill's words where they stood before the white bubble; 22 does not reach the old three-row state; 26 has 24 pins moved (the sheets' rows, two controls reached by scrolling the grade sheet, the fifth Discover tile under Home, the why line 331 wide, was 337). Key them again; say why 337 became 331. |
| B4 | 529 (PL15) | (e) THE APP: at 568x320 against Pip "The knight on f6 attacks your pawn on e4." is cut at the right (needs 310, has 302). (d) the rematch's count and (g) "no row on Home": not judged. |
| B8 | 464 (DR7) | two jobs: the test finishes a card with the answer shown and reads a solve; since PZ19 that end says "Finished with the answer shown". The waiting days are right. |
| B8 | 505 (DR9) | (b) THE APP: at 360x640 the kinds are 42 tall, not 44. (h) not judged: with a card of every kind, Defense has no button. |
| B8 | 509 (PZ19) | (h) the reader finds no words in a one-line bubble on an iPad (see 433); (j) the orchestrator's read: the test reads localStorage before the page is there (SecurityError), not the app; make sure of it. |
| B8 | 536 (DR11) | the store is right; "1 due today" is not read from Review's card. The reader, or the card's words. |
| B13 | 493 (LY33) | THE APP: at 820x1180 the lesson board stands 2.13 lower than Tactics' (226.13 against 224). |
| B13 | 499 (PZ16, HM18) | (h) the test cannot open his progress and the badges ("no Achievements row"); (i) two jobs: at 812x375 with one side strip the day's line beside Try it takes two lines (LY30's strips). |
| B13 | 500 (PZ17) | (i) two jobs, with B2: a puzzle the other phone solved today says "Now it counts toward your rank" and is counted as solved, where PZ17 wants practice (AC12's sync). (b), (j) at 1280x800 the practice line is not found: not judged. |
| B14 | 433, 250 (LY26) | the test. The orchestrator's read: the wrong try is Kf1, and motif 1 now has White's own rook on f1 (fen 6k1/3q1p1p/8/8/4N3/8/6K1/5R2), so the move is not legal and nothing can show: six lines at each size. Also: QA49's stricter gates/drive/bubble.js calls a one-line bubble "NO WORDS IN IT" (after a wrong move or Show move in Puzzles and the drill a bubble 44 or 58 tall IS there); TC-LY26n wants ten kinds in the drill row (DR9 folded them). 250: the gallery card DRL-8's caption is new, the test holds the old words. |
| B14 | 175 (TS10) | ten lines `[null]`: look first whether it reads motif 1 as it was before the rook stood on f1 (the orchestrator's read); the lead saw that the three cards that wait longer pass. |
| B10 | 506 (PZ18) | the step that opens the drill finds no button named Practice: look whether the row changed its word or is gone (the coach offers "Practice" only while cards wait: chess.jsx, goLabel:'Practice'). 536 reads the same row and gets an empty text: settle it with B8. |
| B10 | 448 (n), 20 | (n) not judged: the games list stands a row higher after Home and back (opp103 at 435.6, then opp104 at 408.6). 20: the test types into the paste box without opening Add games; since RV57 the box is folded from the second pasted game on (use the review driver's importPgn). |
| B6 | 448 (e) | THE APP, two jobs: a kept pasted review searches ONE position again each time it opens: the look at the last move (RV73 part 1) is not kept with the review. |
| B11 | 525 (LS27) | two jobs, by the look of it: with a game in progress Home has no coach row ("^🎓 .* open$") for the test to press. |
| B17 | the proof runs | S/f-b17/pairs.tsv: BLIND 73 (the-opponent-marker-is-on-every-row), 470, 434 (on c3d44714); ERROR 124 (before) and 12-hint; the OVER STRICT ones whose test is red wait for their seats. Then your state.md, step by step. With B14: the bubble reader. |
| B2 | the final read | ACCOUNT2-1 FIRST (P0 class): on a dead line with a save waiting, the phone's old copy replaces the account's (getDocFromServer in index.html _load, or throw on snap.metadata.fromCache; the board colours' save waits for the pull). Then ACCOUNT2-2. With B13: 500 (i). |
| B1 | the orchestrator's red on RV47 | in the mistakes drill the bar writes the score from the player's side (his game k050 reads -6.4 to -9.9 where White wins): read EVERY place that writes a score once more. Then ACCOUNT2-5 (acctsCut, chess.jsx 708). |
| B5 | LS34, P1 | the orchestrator's red on LS13/LS14 at 375x761: the lesson bubble is 66 tall with a text window of 32; notes of two lines are cut under the fade while 21 points above it are empty. The job's text: S/v18/LS34.json. |

## YOUR NEXT JOBS, FOR PHASE 2 (texts as JSON, fields `what` and `whatWouldCloseIt`: S/v18, S/v19, S/v20, S/v21, S/v11/<CODE>.json; gate and story numbers in brackets)
- B1: RV75, AC16 (half done), AC18 [574, US-R389], then PZ21 [549, US-R364], PZ22 [550, US-R365], PZ23 [551, US-R366], one after another.
- B2: AC17 [573, US-R388], AC14, AC15 (half done), then PL17 [552, US-R367].
- B3: WB1 (bring it to its end first: test 516 on the merged tree waits for its later commits), WB2 (build look A, see 298 A), WB10.
- B4: RV76 (half done), then RV81 [555, US-R370], RV82 [556, US-R371], RV83 [557, US-R372], RV77 [553, US-R368], RV78 [554, US-R369].
- B5: LS34 [558, US-R373] first, then WB6.
- B6: RV73 part 2 (free on his 290 A: gate 534), then BR15, RV68.
- B7: QA47 (the gallery), LY36 (his pick from one picture comes before it is built: draw it for a run question).
- B8: PZ20 (before TS11), PZ24 [578, US-R393], then HM21 [559, US-R374] (his 291 A is in the job record: clean run for bank a day and flawless; level for tier).
- B9: LS30, LS31, LS39 [575, US-R390], LS37 [576, US-R391], LS38 [577, US-R392], then LS43 [560, US-R375] after HM21 is merged.
- B10: PL16, then RV79 [561, US-R376].
- B11: LS33, then LS35 [562, US-R377], LS36 [563, US-R378], HM22 [579, US-R394].
- B12: the one set (gates 490 and 513 onto gates/drive/worker.js), WB4, then RV84 [564, US-R379], RV85 [565, US-R380].
- B13: RV72, LY35's third part, then DR12 [566, US-R381], DR13 [567, US-R382], DR14 [568, US-R383] (his idea of 4:20pm; his real figures in the
  picture of question 293 are DR12's test).
- B14: TS11 (after PZ20 is merged), LY29's script on the last day.
- B15: SC4 [569, US-R384] FIRST (P1: other players still reach Gemini through Photo to board), then WB3, WB9, WB11, ON8 [570, US-R385], SC7 [571, US-R386].
- B16: WB5, WB7, WB8, then WB13 [572, US-R387].
- B17: QA49's close line, then QA50, QA51.
- B18 (new seat): SC5 [580, US-R395], then SC6 [581, US-R396].
- B19 (new seat): ON6 [582, US-R397], then ON7 [583, US-R398].
- B20 (new seat): RV80 [584, US-R399].
- B21 (new seat): TS12 [585, US-R400], TS13 [586, US-R401], TS14 [587, US-R402], one after another.
- B22 (new seat): LS41 [588, US-R403], LS40 [589, US-R404], LS42 [590, US-R405].
- Later, one seat when the screens' own jobs are written: LY37 to LY40 [591 to 594, US-R406 to 409]. WB14 [595, US-R410] waits for his picture files.
- The next free numbers: gate 596, story US-R411. Ask the lead before you take one.
