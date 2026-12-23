# Batch 18 (#557): where every seat stood when the usage ended, Wed 23 Dec 2026, about 4pm ET

Written by the lead (build__1797783639411). Kunal's word of 3:42pm ET: about an hour of usage left; no new build starts; checks first. The landing stays held to 1am ET Tue 29 Dec.
S = /tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad (this container only). Every branch below is also inside `seats.bundle` beside this file:
`git fetch claude/agents/handover-557/seats.bundle '+refs/heads/*:refs/heads/*'` brings them all back in a new container. Take this folder out before the landing.

## AFTER THE RESET, IN THIS ORDER
1. THE CHECKS: read S/int/out/m1/summary.txt (own tests of merged jobs on the tree named in each line, three at a time, it goes on by itself, then the 343 older gates) and S/f-b17/pairs.tsv (proof runs).
   Every red goes to its seat; every green row moves to waits_landing with numbers and time.
2. ACCOUNT2-1, P0 class, before anything else is built (seat B2): on a dead line with one small save waiting, Firestore's getDoc answers with only the waiting fields; the app takes that for the account's
   copy, skips the merge and queues the phone's whole old copy over the account. Tried with the real SDK against a closed port. Mend: getDocFromServer in index.html _load (or throw on snap.metadata.fromCache),
   and the board colours' save waits for the pull. Then ACCOUNT2-2, P1: on a full phone a signed-in player's new progress is neither on the phone nor in the account (the wrap throws before the change is counted).
   ACCOUNT2-5, P1 (tried in node): his own account leaves the list on BOTH phones when two lists add up to more than eight and the friends are not answered about: acctsCut (chess.jsx 708) must rank his (by
   his answer or in a box) before not answered about. Seat B1 or B2. The reader's report so far: account2.md beside this file. It goes on after that (agent ab9cc31a4fd14e21e).
3. Gate 513 block D at 375x761: signing in with no connection is red twice (S/int/out/look/wb12-513d.out): B12 said a second red is an app fault. Seat B12.
4. The lesson bubble at his size (LS13, LS14), seen by the orchestrator on ff491770: the bubble is 66 tall with a text window of 32, notes of two lines are cut under the fade with 21 points free above. Seat B5 or B11.

## THE SEATS (merge = safe to merge as it stands)
| Seat | Branch, sha | State | The very next step |
|---|---|---|---|
| B1 | b1-rv75 9d5c1b2d | RV75 part of fault 1 only, NOT to merge | gates/pending/rv75-wip/NEXT.txt has the plan; getLegal's edit is untried. Then AC16 (needs AC13, merged). HM16's real Back button is still owed |
| B2 | b2-fix 59913b14 | AC13 merged. AC14 and AC15 written, NOT to merge | item 2 above; gates 441 and 473 in a browser; 512 and 530 in the no-browser tool, then a browser; 498 whole |
| B3 | b18-b3-wb b71b8612 | WB1 ends at 84e0899a (can be merged, not done); WB2 looks and WB10 scripts unrun | S/b3wb/chain2.sh in the short lane, then gate 516, then its pairs; then WB2's question with the pictures (lean B) |
| B4 | b4-rv74, b4-rv76 | RV74 and RV76, see its last message below | read his 40 games before and after, then merge |
| B5 | b5-wb6 7f46997e | WB6 written, unseen, NOT to merge | claude/agents/wb6/look2.sh on a fresh build: numbers for gates 26, 49, 475; then the walk of 43 screens and Back |
| B6 | b6-br15 d114c7b2, b6-wip 4320ae05 | BR15 list approved, nothing in the app; RV68 measures in the low lane | BR15 step 1 of list.md; RV68: the audit's four reviews were on c33dda82, Quick, 2 cores under load 4 to 9: try six times slower and one engine; RV52's last 8 games |
| B7 | b7-qa47 e5010bb1, b7-ly36 0cda166a | QA47 24 cards, 93 steps, NOT to merge; LY36 trial unseen | S/f-b7q/onto.sh onto the newest tree, the sideways and computer walks, gate 468 in pieces; LY36: ly36pic.js, one question to him |
| B8 | b8-pz20 883ef5b4, b8-rv69s a7baa919 | PZ20 written, no screen line run; RV69's sweep states half read | gate 546 in the no-browser tool, then a look at blocks online and bar; S/f-rv69/batch-pins.sh |
| B9 | b9-ls30 5a3d23b0 | LS30: words approved, screen written, nobody has seen it | claude/agents/first-steps/tools/look1.js, fix, gate 544; gates 108, 141, 158, 159, 440 follow the sixth Discover tile; the two lesson questions need their pictures (qpics.js) |
| B10 | b10-pl16 38c121ce | PL16 written, gate 547 never run | gate 547 in the no-browser tool (match-w,match-b,days, then think,pre,rematch) |
| B11 | b11-ls33 b0577dd1 | LS33 built, two of three cases never run | S/f-b11k/ls28/many.js with run33.json; then hand over. Asked: the arrow on the trainer's page back to the Openings when he came from there: yes |
| B12 | b18-b12-set b3a6dfbb, b18-b12-wb4 e31dc992 | one set for page, app and lessons: 28 of 28 in node; WB4 written, unseen | item 3 above; the set: gates 490 and 513 onto gates/drive/worker.js; WB4: ct_acctout in moveJoin, merge 84e0899a, first look |
| B13 | b13-rv72 5d937524, b13-ly35c 8b311e74 | RV72 nearly done; LY35's third part unproven | S/f-b13n/turn-j.json, mend TC-RV72l, one look at 533's card and sheet; then gates 410 and 49 on ly35c.js |
| B14 | b14-ts11 e198611c, b14-ly29 0cf55dbc | TS11: rules and picks done, four sets are stand-ins | claude/agents/ts11/low.sh in the low lane, then "next" in lists.json; PZ20 is merged before TS11. LY29 on the last day |
| B15 | b18-b15-wb 7f1446f2 | WB3, WB9, WB11 written, undrawn, NOT to merge | gate 518 with CT_G518_ONLY=pages, S/b15/draws.sh, look, commit, gate 522; WB11's question |
| B16 | b18-b16-wb 1b12a61d | WB5, WB7 written, no browser run; WB8 not started | gates 519 and 520 in a browser; correct rule 4.8 ("built and switched off" is not so) and "read in full"; then WB8 on the newest account code |
| B17 | b18-b17-records | test records | see its last message below |
Landing, first open with the old worker (B12's mix.js and landing.js): all eight mixes of old and new page, app and lessons open everything; nobody stays on "Loading".

## Waiting for Kunal or the orchestrator
q24 (BR8), QA8's, q30 = Desk 289, q31 after 281, q32 = Desk 290, ON5's recording; to be written with pictures: WB2 looks, WB11 texts, LY36, the two lesson demos, video calls with strangers from Quick match (pick: friends only).
q33 answered: chess-tracker.html and gen_tracker.py go; a Quick match counts in the rating with both ratings at that moment (a small job, PL17); the analysis board in practice stays as it is.

## Found on the way, no job yet
Stockfish's licence (GPL 3) and the piece sets' are named nowhere in the app; the menu has no link to the support page; a Quick match entry stays when the app is closed while searching; a call's connection
record stays with the game; a player cannot leave a tournament; the Train page's opening scores count the games of players he follows; an account whose question is open on one phone counts as his on the
second at once (AC15 has it); at 320x568 "The only good move. more" is 17 points tall; the Brilliant drill's play-on sentence gives the score for Black (RV74); functions ORIGINS needs capacitor://localhost.
