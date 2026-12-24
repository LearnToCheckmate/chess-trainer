# QA47 (batch 18, B7): the flush of the #556 cards and the new set

Job `the-next-preview-gallery-set-one-press-per-device-and-orientation-the-app-makes-every-move-2026-12-20` (QA47), with QA36 folded in.
Verdicts are `look_556` on each job (his recordings of Sat 19 Dec); a job with no verdict there says "no verdict". Where an older look stands is
`qa48-disposition-557.md`.

## 1. The flush: one row per card on the tree (31 cards, 26 min 31 s upright on his phone in #556)

His rule (1) is to flush every #556 card. No card is kept as it was. Every look that is still owed has a named step in the new set (the last column),
so nothing he owes a look on is dropped. "Trimmed" means the card keeps its id with fewer steps; "removed" means its steps are gone.

| old card | verdict | why | jobs, and where each owed look goes |
|---|---|---|---|
| SCR | removed | LY8 has no verdict of its own; the strip shows on any page | LY8: KEP-1 (Home, painted to the bottom edge) |
| LSN | removed | LS6 and QA37 PASS; the Airplane mode steps are HND-AIR; Copy needs a real finger on iOS (it answered Copy failed) | LS4: hands-on HND-CPY. TS2: TAC-1 (the Fork card's words). LS6: hands-on HND-AIR |
| DRL | removed | PZ7 closes on his 15 Dec PASS; DR4 was rebuilt this batch | DR4: MIS-4. BR12: BRX-4 |
| PLY | removed | PL4 PASS, HM3 closed; PL8's move strip not seen | PL8: GIP-1 (the review of a game under way) |
| RVW | removed | RVW-1 FAIL (QA36, fixed); RV9 PARTLY | RV26, QA36: WAI-1. RV9: MOV-1 and WHY. LY14: KEP-3 |
| LST | removed | RV35 PASS; RV41 changed the screen | RV24, RV30: LIS-1. RV27: LIS-4 |
| PZS | removed | PZ2 PASS; one solve is enough | PZ4, PZ6: PUZ-5 |
| BRD | removed | DR5 PASS; LY19 PARTLY, replaced by LY23 | LY6, LY13, LY23: KEP-2 (no tab bar, the board at its one height, the thin bar above it). LY11 is about phones shorter than his: gates 344 and 468 read 320x568 |
| RVX | removed | the wait again | RV26: WAI-1 |
| HOM | removed | HM3 closed | RV19: LIS-1 (the marks on a game) |
| SDU | removed | LY20 PASS | HM7: replaced by LY24 (HED). The tap outside the menu: hands-on HND-OUT |
| ROW | removed | LY20, PL4 PASS | none owed |
| PZW | removed | PZ1 PASS; the line moved into the bubble | PZ8, LY26: PUZ-3 |
| PZL | removed | the Layout readout is his own overlay | PZ5: PUZ-1 (the board as wide as the screen) |
| DRX | removed | no verdict | DR3: MIS-4 |
| RV6 | removed | RV36 PASS | none owed |
| RE1 | removed | RE1-3 sat behind the more tap | RV39: MOV-1 and MOV-2. RV32, RV7, RV9: WHY-1 to WHY-4 |
| RVF | removed | RV4 PASS, its rule replaced by RV47 | RV5, RV14, RV25: MOV-1. RV47: MOV-3 |
| RVE | removed | the bar sat over it | RV29: MOV-1 (its words say the seconds the lines took) |
| TLY | removed | replaced by RV41's list | RV28, RV19: LIS-1 |
| MNU | removed | no verdict | LS7: LSL-1. LY14: KEP-3. HM4: KEP-1. PL6: see below |
| BRX | trimmed | BR7 OWED (it waited for his move; the app plays it now) | BR2, BR3, BR6, BR7, BR9 and the new BR12 |
| KEV | removed | QA35 PASS: it opened and ran on his phone; the comparison itself needs chess.com beside it | RV12, RV22: hands-on HND-CC (already there) |
| LNG | removed as a card | RV18 FAIL (stalled at 68 of 103), fixed this batch | RV18: WAI-1 starts that review and RDY-1 shows it finished |
| SDW | removed | LY2, QA10 PASS | LY5, LY10: SRE. LY12: SLE, SPU. RV40: SRE-4 (the three best moves) |
| SPZ | removed | QA10 PASS | PZ13 sideways: SPU-3 |
| SRV | removed | LY2 PASS | LY10, RV40: SRE |
| SBD | removed | replaced | LS9, LY12, PL7, TS1: SLE-1, SPU, SPL-2, STA |
| SRW | removed | LY20 PASS | none owed |
| RVQ | removed | 138 s for one look | RV20: LIS-4 (a Deep review still says Deep after Quick is picked) |
| RVA | removed | RV41 folded its chips | RV23: LIS-3 |

PL6 (the opening book is shorter than chess.com's): the old step only opened the menu's developer row. A person cannot judge book coverage on that row, so no
new step is written for it; the lead decides whether it still needs a look.

## 2. The new set

A step holds until everything its words name is on the screen, then 3 to 7 seconds, as long as its words take to read once; while it is on its way the bar says "Next: ...". It plays on an
example copy of the app's storage and a stand-in account (`GAL` in chess.jsx), so his own are neither read nor written. The words below are the app's own.

### iPhone upright (13 cards, 48 steps)

| card | steps, in the words on the bar | jobs |
|---|---|---|
| LES A new player’s first lesson, and more help on each miss | 1. A new player taps Start a streak: the first lesson opens, its note in the white bubble 2. Practice: after a second wrong try the piece to move lights up 3. After a third wrong try the move itself lights up, with why it is the move | HM11 LS13 LS15 LS16 |
| WAI A long review starts and goes on by itself | 1. A long game goes into review: the line counts the moves as they are read, and the board plays the game from the start | RV26 QA36 RV18 |
| LSL The list of lessons | 1. Gambits & Traps, the one name everywhere: a long list has a search box, here asked for trap 2. Lesson 38 of 92: the number follows the order of the page, and so do Previous and Next 3. Leave a lesson part way, tap Continue on Home: it opens where you stopped 4. Analyze this line: the board opens at the lesson’s move at once, with a way back 5. The way back: the lesson again, at the same move | LS7 LS14 LS16 LS18 LS19 LS21 LY21 LY24 |
| KEP The game you left, and out of time against a lone king | 1. Home gives your unfinished game back: your move, and the time you have left 2. One tap: the board as you left it, both clocks, and the thin bar of who is ahead above it 3. New game also offers the game you are in the middle of 4. Out of time, but a king alone cannot give mate: the game is a draw | PL10 PL11 PL5 LY6 LY13 LY27 LY8 LY14 LY23 HM4 |
| TAC Tactics and Strategy | 1. Tactics: a wrong try is answered in the white bubble above the board 2. Hint after a wrong try: the hint takes its place 3. The right move, Black’s reply, and you take the queen: then the bubble says what the move did 4. Leave Tactics and come back: it opens where you were, on the Pin card, which asks for a move 5. Strategy: each idea’s whole lesson opens in the white bubble, and Flip turns the board round 6. Read chess notation has the same board now, and a wrong tap names the square | TS9 LY26 TS2 TS5 TS6 TS7 TS8 TS4 LY21 LS20 |
| PUZ Puzzles: a hint, a wrong move, a new rank | 1. A puzzle: title and menu on top, the board as wide as the screen, the count under the buttons 2. Hint opens in the white bubble; the title and the menu stay 3. A wrong move: the bubble says why, whole 4. The first move found, Hint again: it is about the move needed now 5. Solved, and a new rank: the card offers the next rank’s puzzles, or to stay 6. A tap on the count lets you go to any puzzle by its number | PZ5 PZ8 PZ4 PZ6 PZ12 PZ13 PZ15 LY24 LY21 |
| RDY The long review is done | 1. The long review is done: a card says so, over the middle of the board, clear of the top row 2. Its summary starts with the coach’s take: the toughest moment is the one that cost the most | LY22 RV18 RV44 RV53 |
| MIS Practice your mistakes | 1. Practice your mistakes, on the list of your games, says how many are due today 2. The drill’s kinds of mistake are as tall as a button; the empty ones share one faded chip 3. The mistakes drill: Hint says what is on the board 4. A small slip is answered with what it gives away, and the bar shows it, the drill’s name beside the bar 5. The right move, then Next: a drill of one card has its own last words 6. With nothing due the row stays on the list, faded, and a tap says when the next card comes back | DR6 DR9 DR10 DR4 DR3 DR7 DR8 LY26 |
| MOV The move screen of a review | 1. The graph at the top; under the board the three best lines 2. A best line opened: its words stand whole in a white bubble 3. The board turned round for Black: the score is still White’s | RV5 RV14 RV25 RV29 RV39 RV9 RV47 |
| WHY What a review says of a move | 1. Why opens in the white bubble under the board, its tail at the move. Here: a swap of queens is not a queen won 2. A pawn that becomes a queen is said first 3. A blunder names what is lost first: the queen, to the knight 4. Double check and mate next move: the sentence leads with the mate | RV64 RV49 RV50 RV51 RV58 RV61 RV32 RV7 |
| GIP Look at a game while you play it | 1. In a game, More then Analyze: the moves so far, the opening they reached, and Back to your game 2. Back to your game: the same board and moves, and both clocks as they were | PL12 PL8 PL13 |
| LIS Your games | 1. Your games sit higher: adding games is one folded row. !! is the other player’s brilliant move; faint counts are a first guess 2. New games come in while you read: the list stays still, and a button says how many 3. Add games, opened: both accounts were read again as you came in 4. Filter, then Won: only the games you won. A Deep review still says Deep after Quick is picked | RV41 RV28 RV19 RV20 RV60 RV24 RV30 SP3 RV48 RV33 RV23 RV27 |
| SWP Your games still being played | 1. A game still being played opens at its last move; the dots say it is 1 of 3 2. A finger across the board goes to the next one, 2 of 3 | RV46 RV37 |

### iPhone sideways (11 cards, 45 steps)

| card | steps, in the words on the bar | jobs |
|---|---|---|
| WEL The first screen and Home, sideways | 1. What a new player sees first, sideways: the title and all four buttons, whole 2. Home, sideways: each tile’s words are whole 3. Look and feel, sideways: the board beside the colours, so a pick shows on it at once | HM13 LY32 |
| SRE A review, sideways | 1. Sideways, while a review runs: one menu button, not two 2. The summary: the coach’s take on top, then one table for both players 3. A tap on a count opens the first of those moves; the arrow beside the move goes to the next one 4. The move screen: the reason in a bubble at the move, then the three best moves and the buttons | RV45 RV43 RV42 RV40 RV56 LY5 LY10 LY30 |
| SWH Brilliant or not | 1. Your 26...Qxa2, the queen given up: Brilliant in a Quick review 2. The same move in a Deepest review: still Brilliant 3. A bishop that only offers a trade is a good move, not a brilliant one 4. b6+ is the only move that holds the draw. It was called a slip; now it has the ! of a great move | BR10 BR14 RV52 |
| SLE A lesson, sideways | 1. A lesson sideways: the board as tall as the screen, the note in a bubble, the buttons at the foot 2. Practice sideways: the same places 3. A lesson learned: its card goes by itself after 3 seconds, and one row of move buttons stays 4. A side line says its name in the title, and Main line, in the place of the count, goes back 5. Rook & Knight Mate: the king picks its own replies, and a winning move that is not the book’s is kept | LS12 LS9 LS17 LS22 LS26 LY12 LY30 |
| STA Tactics and Strategy, sideways | 1. Tactics sideways: one line at the top, the task in its card, the buttons at the foot 2. Strategy sideways: the lesson whole in its bubble; on the first idea Previous is faded, it does not go round | TS9 TS3 TS1 PZ14 LY30 |
| SPU Puzzles and the drill, sideways | 1. One goal for the day on every screen: Puzzles counts Today, of 3, as Home does 2. A puzzle sideways: the buttons, then Previous and Next. Next is faded: it is the last of its rank 3. Its hint opens in a bubble beside the board 4. Show move, then play it: the finish is blue, not the green of a solve, and it earns no rank 5. Your online opponent moves while you are at a puzzle: a card over the board says it is your move 6. The mistakes drill, sideways: its buttons and its count stand in the same places | PZ16 PZ18 PZ19 LY25 PZ13 PZ14 LY26 LY12 |
| SPL A game, sideways | 1. New game sideways is two halves at full size: who you play, and how 2. A game sideways: the board as tall as the screen, both players and clocks beside it 3. Checkmate: the result over the middle of the board, and Review and Rematch in the row | PL9 PL7 LY1 LY27 |
| SOU Signed out | 1. Signed out, Scan with camera opens a small pop-up that says why to sign in 2. Friends does the same, with its own words 3. Home’s line now says what it opens: Your coach, today’s plan 4. And it opens the Coach: the day’s count is Home’s, and it says which free look this is 5. A locked style says why first: Pro is coming, and there is nothing to buy yet 6. That sheet scrolled to its end: its title and its close stay where they are | SC3 AC8 HM18 PZ16 HM10 AC7 AC9 |
| BRX Your brilliant moves | 1. Your brilliant move, played for you: marked on its square, and the bubble says what kind it is 2. The round Play button plays its line out on the board 3. A weak move after it is named, with why, and the arrow takes you back 4. Show move explains the move, not only its squares | BR2 BR3 BR6 BR7 BR9 BR12 |
| PAS A game you paste | 1. A pasted game with a mistyped move says where the reading stopped, above the accuracy 2. A game full of notes inside notes is read move for move 3. Pasted games stay in your list, marked Pasted, each with its own remove button | RV54 RV55 RV57 |
| HED One header on every screen | 1. Friends: the way back at the left, the title, the menu at the right; your short name for others to add you by 2. Play nearby: the same header 3. Tournaments: the same header 4. The Coach: the same header 5. Achievements: the same header | LY24 LY3 ON4 HM7 |

The two iPad items play these cards on the iPad's screens (parked: replays, nothing made for them). The computer item plays the upright cards less four that
are the phone's own: WAI and RDY (the long review and its card), SWP (a finger across the board) and GIP (a look at a game in progress).

### How long each item plays

| recording item | cards | steps | plays for | seconds a card |
|---|---|---|---|---|
| iPhone upright | 13 | 48 | 4 min 28 s | LES 19, WAI 7, LSL 24, KEP 21, TAC 33, PUZ 29, RDY 11, MIS 34, MOV 15, WHY 20, GIP 11, LIS 21, SWP 9 |
| iPhone sideways | 11 | 45 | 4 min 07 s | WEL 13, SRE 19, SWH 18, SLE 36, STA 10, SPU 31, SPL 15, SOU 28, BRX 29, PAS 14, HED 21 |
| the computer screen | 9 | 41 | 3 min 42 s | LES 19, LSL 24, KEP 21, TAC 33, PUZ 29, MIS 34, MOV 15, WHY 20, LIS 21 |
| iPad upright (parked, a replay) | 13 | 48 | 4 min 20 s | LES 19, WAI 7, LSL 24, KEP 21, TAC 33, PUZ 29, RDY 11, MIS 34, MOV 15, WHY 20, GIP 11, LIS 21, SWP 9 |
| iPad sideways (parked, a replay) | 11 | 45 | 3 min 59 s | WEL 13, SRE 19, SWH 18, SLE 36, STA 10, SPU 31, SPL 15, SOU 28, BRX 29, PAS 14, HED 21 |

Worked out from the holds in the app and the time each step took to come up on the card walks of 23 December (headless Chromium, 375x761 and 761x375); his
phone brings a step up sooner. RDY counts 1.5 seconds: the long review has run behind the four cards before it, and the step waits only if it is not done yet.

## 3. The gates that went with the cards, and the line that takes each assertion over

Eight gates read the #556 cards one by one. The lead's condition (23 Dec): every assertion has a named line in gate 468, or in a gate that stays, at least as
strict. 468 is `gates/regress/468-gallery-cards-play-on-an-example-copy.js`; its lines are TC-R557gal-a to -o. "Both phones" is 375x761 and 320x568 upright,
761x375 and 568x320 sideways.

| old gate | old assertion | the line that takes it over |
|---|---|---|
| 250 | TC-GL-020 the card is in the queue | 468 gal-m (every step of every card is read, and no line of the gate is about a step that is gone); 15's pin of the 24 ids in order |
| 250 | TC-GL-021 every step's caption showed, in order, with the words that name its check | 468 gal-b (each step's own words, SAY) and gal-d (order) |
| 250 | TC-GL-023 it plays over the screen its caption names | 468 gal-b: each named thing drawn, under its own centre, nothing over it, on both phones (250 asked for a match anywhere in the page) |
| 250 | TC-GL-023 as B14 re-keyed it on 24 Dec for LY26 (card DRL-8: the drill is up and a white dialog says Play and the move) | 468 gal-b BRX-4: the white bubble (pz-msg) begins with Play and the move, with the board, under nothing. The merged tree's change to gate 250 came after the set had retired it; the gate stays retired |
| 250 | TC-GL-024 no lesson opening sheet over the lesson (QA37) | 468 gal-b NOINTRO on LES-1, LES-2, LSL-2, LSL-3, SLE-1, SLE-2 and SLE-5 |
| 250 | TC-GL-022 the card reaches its end and the bar goes | 468 gal-d (RECORDING COMPLETE) and gal-h (the app starts again, no bar) |
| 250, 328, 362, 373, 374, 393, 419, 420 | zero app errors | 468 gal-n, in every block |
| 328 | TC-R555pz-a the card reaches the solve | 468 gal-b PUZ-5 (the rank up card stands only after the solve) |
| 328 | TC-R555pz-b the banner says Solved, the square glows, one short sound | the app's own, not a card's: gate 292 TC-R533f and TC-R533g |
| 328 | TC-R555pz-b the bar does not cover it | 468 gal-c PUZ-5 |
| 328 | TC-R555pz-c his progress and every other stored key unchanged | 468 gal-e, byte for byte after every card, imported games too |
| 328 | TC-R555pz-d after the card a solve by hand is written | the card had a switch inside recordSolve that had to be put back; there is none now. 468 gal-h: after the end and after Stop his next change is saved for real. A solve by hand is written: gate 218 TC-R358 |
| 362 | TC-GL-030, -031, -032, -033 its seven cards in order, their words, their screens, RECORDING COMPLETE | 468 gal-b, gal-d |
| 362 | TC-GL-035 his stored review of the game is back exactly as it was, nothing left aside | 469 TC-R557qa36 (the review is never taken away) and 468 gal-e |
| 373, 419, 420 | TC-R556gb1 the bar is up, sampled | 468 gal-c counts its looks at each step (on the smallest phone two captions have no free strip as tall as they are: TIGHT names them, exact both ways) |
| 373, 419, 420 | TC-R556gb2 what the step checks is on the screen, inside it, and clear of the bar at every sample | 468 gal-b and gal-c: every step (they read 21 of 31 cards), at every look while the step holds |
| 374 | TC-QA39-a the sideways card and its upright half stand in their groups | 377 TC-R556qa44c; 397 TC-R557qa47b |
| 374 | TC-QA39-a no upright card asks him to turn the phone or says sideways | moved into 377 (a TC-R556qa44c line, the same words) |
| 374 | TC-QA39-b, -c its steps' words, screens and end, sideways | 468 gal-b, gal-d, sideways on both phones |
| 393 | TC-R557qa48a the two cards are in the queue | 468 gal-m, 377 TC-R556qa44b (RV20, RV23, RV29 each have a card) |
| 393 | TC-R557qa48b a Deep review still says Deep after Quick is picked | gate 191 TC-R286; on the card: 468 gal-b LIS-4 (the kept mark, its word Deep) |
| 393 | TC-R557qa48c, -d the account chips, the gear, the sheet's Remove button, a tap outside closes it, nothing removed | gate 311 TC-R570a to g, and TC-R570h added now (a tap outside) |
| 393 | TC-R557qa48e the captions in order, the end | 468 gal-d |
| 393 | TC-R557qa48f the seconds the best lines took, within 2 s of the gate's own timing | 468 gal-o |
| 393 | TC-R557qa48g the solved card's kind sentence, on the screen and what a finger hits | 468 gal-b BRX-1; gate 280 TC-R468d for every kind |
| 393 | TC-R557qa47h the app plays the brilliant move, the line says its own step, a weak move is marked ?? | 468 gal-b BRX-1, BRX-2, BRX-3 |
| 377 | TC-R556qa44e each iPhone item plays every card to its last step and RECORDING COMPLETE | 468 gal-d, on both phones, at the cards' own pace (377 ran them 25 times faster and could not see an unfinished one) |

SC3's own look (signed out, Scan with camera opens the small sign-in pop-up) left the set on 24 Dec: since SC4 no player has a scan button, so no player can
meet that pop-up. SOU-1 shows New game without the scan card (SC4), and the pop-up is shown where a player still meets it, on Friends (SOU-2, AC8).

Their pairs jobs are in `gates/pairs/retired/` with the date and the reason. Gate 468's own breaks cover what theirs proved: a step that shows nothing, the
bar over the thing, a trace left in his store.
