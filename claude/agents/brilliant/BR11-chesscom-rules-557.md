# BR11: what chess.com counts as Brilliant and as Great, read from its grades of his games

Job `reverse-engineer-chesscoms-brilliant-and-great-rules-2026-12-19` (batch 18, seat B6, build #557). Measurement and write-up only: nothing in the app's grading changes here. A change to the rule goes to the Desk for his pick first.

A game goes by a number here ("game 7" is the 7th of the 42 reviewed games, in the order of their chess.com numbers), with no names and no dates. The raw lists, move by move, are not kept in the public repository; the tables of totals and the engine's numbers are (Sources).

## In short

1. **Brilliant** is "a good piece sacrifice" (published). In his games a piece put or left where it can be taken counts even when the engine would not take it, but not when it is really a trade: the piece comes straight back, or the move itself sets up taking as much in return.
2. It must be best or nearly best and leave the mover no worse: chess.com's 33 Brilliants give up at most 3.4% of winning chances on our Quick numbers (5.15% on the app's own) and are never under -0.55 after the move.
3. "Not completely winning without the move" is not a plain line in his games (33.Reg6+ is Brilliant with far more available otherwise), and "more generous for newer players" cannot be seen: every game is between players rated 531 to 1,124.
4. **Great** is "the only good move" (published): the engine's first choice with the next-best move clearly worse. Our rule matches 70 of chess.com's 104 with 30 extras; moving its 10-point line does not help (section 5).
5. Two tests read off the board ("a trade offered is not a gift") would take our extras from 9 to 4 (10 to 5 on the app's own numbers) and lose none of the 33 at any depth. That is the one question for the Desk (section 4).

## Read first: which numbers each table is on

- **BENCH**: the measuring bench. Each position searched alone, the engine's table cleared first, 16 MB: the repo's stored depth-16 numbers and BR10's depth 18, 20, 22 caches. It is what q14, BR1 and BR7 were measured on. Levels: Quick / Deep / Deeper / Deepest.
- **APP**: searched the way a real review searches (64 MB, table cleared every 4 positions). Two sets: this job's search of every position of the 42 reviewed games at Quick (**APP-42**; 2,906 positions), and seat B4's 51 moves at Quick and Deep (**APP-51**). On the 49 moves both hold, 48 agree number for number and the 49th differs only because APP-42 also takes the app's second look where a mate begins; no verdict differs. APP-42 also equals, number for number, the cache the real app wrote in the browser for the one game both have.
- BENCH and APP disagree on moves near a line (B4's finding), so no cell mixes them. The command and cache behind every figure are at the end.

What we hold: chess.com's grade of every move in 42 of his games (2,864 moves, read 10 Nov: 33 Brilliant, 104 Great) and two moves of one later game, game 43 here. chess.com's own engine numbers are in nothing we hold. Its article (support.chess.com 8572705) could not be opened from this machine, so its wording is taken as the job record quotes it.

## 1. chess.com's rule, clause by clause

Each clause is tagged *published*, *inferred* (with the number of cases) or *not determinable*.

**Brilliant**

1. "A good piece sacrifice." *Published.* What it counts as a sacrifice is *inferred from his games*:
   - A piece put or left where it can be taken counts even when the engine would not take it: in 23 of its 33 Brilliants the engine's best reply leaves the piece alone (BENCH Quick; 19 or 20 at the deeper levels).
   - It does not count when the move itself sets up taking as much or more in return, so the gift is a trade or cannot be accepted (4 cases here: 15.b5, 30.Qf6+, 18...Bd5, 20...Ra8; a fifth, 16.exf4, was fixed at #554 for the queen only). None of the 33 breaks this.
   - It does not count when a queen comes straight back on the same square and the mover ends level or ahead: queen for two rooks, queen retaken by a pawn that queens (2 cases, both graded Great: 24...Qxf1+ and game 43's 24...Qc1+). For a rook it does count (1 case: 15...Rxf7, a rook for a knight and a bishop, Brilliant).
2. "Always the best or nearly best move." *Published.* How near is *inferred*: at Quick its 33 give up at most 3.4% of winning chances on BENCH numbers and 5.15% on APP numbers (19.Nf1 both times); 25 of the 33 are the engine's first choice. chess.com's own line is *not determinable*. Which of our depths its grades match is *not determinable*: the three extras it grades Inaccuracy give up 0 to 3.4 on the Quick numbers that let them through and 3.9 to 7.9 at our deeper levels, yet over all 113 candidate moves that have a chess.com band no depth fits better than another (same band on 69 / 72 / 72 / 68, BENCH).
3. "Not in a bad position after." *Published.* *Inferred, thin (2 cases)*: the two extras where the mover stays 0.7 to 0.9 pawns worse (15.Qf6, 17...Bxh3) are Excellent and Best on chess.com; the lowest of its 33 is 25.Bxg6 at -0.55. Our floor is -1.0.
4. "Not completely winning even without the move." *Published.* In his games it is *not a plain evaluation line*: 33.Reg6+ is Brilliant although the engine's other move wins by 8.6 pawns at Quick, 17 at Deep and mates at Deepest; 26...Qxa2 is Brilliant with +5.4 to +5.9 available otherwise; 29.c6 with +5.0 to +6.9. How chess.com decides it is *not determinable from what we hold*.
5. "More generous for newer players." *Published.* *Not determinable*: section 6.

**Great**

1. "Critical to the outcome, including the only good move." *Published.*
2. *Inferred (104 cases)*: in practice it is the engine's first choice with the next-best move clearly worse. 99 of its 104 Greats are the engine's first choice on our numbers, and our rule matches 70 (section 5).
3. *Inferred (3 cases)*: a sacrifice that is really a trade is graded Great when it is the only good move (24...Qxf1+, 24...Qc1+, 16.exf4).
4. *Inferred*: it is not limited to moves that change the result, and a plain recapture can be Great (section 5).

## 2. How close each rule gets

Cell: chess.com Brilliants kept of 33, then extras (our Brilliants that chess.com grades otherwise), in the 42 reviews. APP Quick is all 42 games (APP-42); APP Deep is B4's 51 moves (APP-51). Famous games: Brilliants in the 28 games at Quick, then named moves kept of 50.

| rule | BENCH Quick / Deep / Deeper / Deepest | APP Quick / Deep | famous |
|---|---|---|---|
| A, today | 33,9 / 29,8 / 30,8 / 30,8 | 32,10 / 31,9 | 77, 50 |
| **P**, picked on Desk 250 (rule E, cap waived at +5) | 33,9 / 33,9 / 33,8 / 33,9 | 32,10 / 32,10 | 77, 50 |
| P + **T1** a trade offered is not a gift | 33,5 / 33,5 / 33,4 / 33,5 | 32,6 / 32,6 | 75, 50 |
| P + **T2** a queen that comes straight back | 33,8 / 33,8 / 33,7 / 33,8 | 32,9 / 32,9 | 77, 50 |
| **P + T1 + T2** | 33,4 / 33,4 / 33,3 / 33,4 | 32,5 / 32,5 | 75, 50 |
| D, the 8.21 line (the rule before BR7) | 33,16 / 32,15 / 32,14 / 32,14 | 33,13 / 33,13 | 84, 50 |
| D, cap waived at +5 | 33,16 / 33,16 / 33,14 / 33,15 | 33,14 / 33,14 | 84, 50 |
| D, cap waived at +5, + T1 + T2 | 33,10 / 33,10 / 33,9 / 33,10 | 33,9 / 33,9 | 81, 50 |
| P + T1 only when taking costs more, not the same | 33,8 / 33,8 / 33,7 / 33,8 | 32,9 / 32,9 | 76, 50 |
| P + mover no worse than -0.7 after | 33,7 / 33,6 / 33,6 / 33,6 | 32,8 / 32,8 | 74, 50 |
| P + mover not already 5 points of material up | 33,7 / 33,7 / 33,6 / 33,7 | 32,7 / 32,7 | 74, 49 |
| P + rule C (BR1: a piece already winnable never counts) | 33,7 / 33,7 / 33,6 / 33,7 | 32,8 / 32,8 | 67, 47 |
| P + without the move the mover is under +3 | 27,5 / 26,4 / 26,3 / 26,4 | 26,5 / 25,4 | 64, 41 |
| ... under +5 | 32,8 / 31,6 / 31,5 / 29,5 | 31,8 / 30,6 | 72, 46 |
| ... under +7 | 32,9 / 32,9 / 32,8 / 32,9 | 31,10 / 31,10 | 74, 47 |
| ... under +10 | 33,9 / 32,9 / 32,8 / 32,9 | 32,10 / 31,10 | 75, 48 |
| ... the other move is not a forced mate | 33,9 / 33,9 / 33,8 / 32,9 | 32,10 / 32,10 | 75, 48 |
| P + the exchange on the square must lose material, any piece | 32,8 / 32,8 / 32,7 / 32,8 | 31,9 / 31,9 | 76, 49 |
| P + a piece whose capture allows mate in one does not count | 31,8 / 31,8 / 31,7 / 31,8 | 30,9 / 30,9 | 75, 50 |

Greats matched of 104 at Quick (APP-42): 70 under every row, 71 under the rows with T2 (24...Qxf1+ becomes Great, as chess.com has it).

What the table says:

- **T1 and T2 remove extras, keep all 33 at every level, and cost no named famous move.** Both are read off the board, not off the engine's numbers, and each drops the same moves at all four depths and on both sets of numbers. Together they take the extras from 9 to 4.
- Three other rows also keep all 33, each with a catch: rule C loses 26...Qxa2 and three named moves, "5 points up" loses a named move, and the -0.7 floor holds by a hair (below).
- 33.Reg6+ and 26...Qxa2 are Brilliant at every level under P, P + T1, P + T2 and both.
- "Not completely winning without the move" fails at every strength: each line loses 33.Reg6+ at some level (+7 at all four; +10 from Deep; mate-only at Deepest), and +3 and +5 lose 26...Qxa2 as well. Rule C loses 26...Qxa2 at every level.
- On APP numbers P keeps 32, not 33: 19.Nf1 gives up 5.15% at Quick there. That is B4's finding, and the search of all 42 games confirms it and adds nothing: no Brilliant, kept or extra, lies outside B4's 51 moves. T1 and T2 do not move it. The 8.21 line keeps 19.Nf1, at 3 or 4 more extras; with T1 and T2 on top it stands at 33 kept and 9 extras on the app's numbers.
- RV34's measure, on these 42 games at Quick (APP-42, moves outside chess.com's Book): the same grade as chess.com on 1,614 of 2,678 moves and a grade distance of 984 (Brilliant 11, Great 50) today and under P; 1,617 and 980 (Brilliant 6, Great 49) with T1 and T2; 1,614 and 984 (Brilliant 13) under the 8.21 line.
- The floor at -0.7 fits by a hair: the two extras it removes sit at -0.72 to -0.93 and the lowest chess.com Brilliant at -0.55. Not a rule to build on two cases.
- Moves a row loses by name. "5 points up": the smothered mate 1.Qg8+ (named). "Exchange must lose material, any piece": 15...Rxf7 (chess.com Brilliant) and the Evergreen's 20.Rxe7+ (named). "Mate in one": 11.Qe4 and 22...Qh3 (both chess.com Brilliant). T1: Nezhmetdinov 24.f4 and Petrosian-Spassky 15...e4 (famous, not named).

## 3. The eleven extras, one line each

The bench's nine are 1 to 9. On the app's numbers the Quick extras are ten, over all 42 games: the nine less 30.Nxe5, plus 22.f3 and 11...Nb3.

1. **24...Qxf1+** in game 27 (chess.com Great; both sets). Not a sacrifice: queen for two rooks, and mate (Rxf1 Rxf1#). Mate with it, -1.5 without: the only good move, which is Great. T2 removes it.
2. **15.b5** in game 15 (Best; both). Not a sacrifice: the knight on f3 cannot be taken, because b5 uncovers the bishop on the queen (taking wins 3 and loses 6). +2.9 before, +3.2 after. T1.
3. **18...Bd5** in game 36 (Best; both). A trade offered: his rook on f8 goes, the rook on b7 comes back (5 for 5). +4.6 with the engine's other move. T1.
4. **20...Ra8** in game 36 (Excellent; both). Same game, same shape: rook e8 for rook a7. +4.9 without it. T1.
5. **30.Qf6+** in game 32 (Excellent; both). A trade: the king takes the knight on h6, the queen takes the bishop on e6 (3 for 3). +5.9 with the best move, 6 points of material up. T1.
6. **18.Bxg7+** in game 38 (Excellent; both). Completely winning without it: a queen up, +4.9 with the next-best move, and the bishop was already attacked. No test here removes it without a cost elsewhere.
7. **15.Qf6**, his opponent's, in game 4 (Excellent; both). The bishop left on d3 cannot be taken (cxd3 allows Qg7 mate) and the mover stays worse, -0.8 before and -0.9 after. chess.com gives Brilliant to two moves of the same shape (11.Qe4, 22...Qh3), so only "not in a bad position after" tells them apart.
8. **17...Bxh3** in game 37 (Best; both). A real bishop for two pawns and the engine's first choice, but the mover stays worse, -0.7 before and after. Same thin clause as 7.
9. **30.Nxe5**, his opponent's, in game 4 (Inaccuracy; BENCH only). Not nearly best: gives up 0 at BENCH Quick, then 4.6, 6.5, 6.9 deeper. On APP Quick the mover is -1.14 after, under our floor, so it is not Brilliant there.
10. **22.f3** in game 6 (Inaccuracy; APP only). Not nearly best: 3.43 at APP Quick, just inside the 3.68 line; 5.3 at BENCH Quick; 4.3 at APP Deep.
11. **11...Nb3** in game 8 (Inaccuracy; APP only). Not nearly best: 1.19 at APP Quick; 4.3 at BENCH Quick; 5.3 at APP Deep.

So: five are not sacrifices (1 to 5), three are not nearly best on a deeper look (9 to 11), one is completely winning anyway (6), and two fit only the thin "not worse after" reading (7, 8).

## 4. For the Desk: one question, nothing built

**Should a move that only offers a trade stop being Brilliant?**

Five of the nine moves we call Brilliant and chess.com does not are not sacrifices: the piece you leave or put where it can be taken comes straight back. 15.b5 in game 15 (chess.com Best): the knight cannot be taken, because b5 uncovers your bishop on his queen. 18...Bd5 and 20...Ra8 in game 36 (Best, Excellent): you leave a rook and take a rook. 30.Qf6+ in game 32 (Excellent): he takes your knight, you take his bishop. 24...Qxf1+ in game 27 (Great): queen for two rooks, and mate. The same test settles 24...Qc1+ in game 43, which chess.com grades Great and we grade Brilliant: after Rxc1 your pawn retakes and queens.

Two tests, both read off the board only, so the answer is the same at every review depth:

- **T1.** A piece left where it can be taken does not count when taking it costs the taker as much or more, through a capture your move set up. Today the rule says this for the queen only.
- **T2.** A queen put where it can be taken does not count when, with the captures on that square played out and a pawn that queens counted as a queen, you end level or ahead.

Measured on your 42 reviews: chess.com Brilliants kept of 33, then extras, at Quick / Deep / Deeper / Deepest on the bench numbers; then Quick / Deep on the app's own numbers (Quick over all 42 games, Deep over B4's 51 moves).

1. **Both tests (my pick):** 33,4 / 33,4 / 33,3 / 33,4; app 32,5 / 32,5. 24...Qc1+ becomes Great, as on chess.com.
2. T1 only: 33,5 / 33,5 / 33,4 / 33,5; app 32,6 / 32,6. 24...Qxf1+ and 24...Qc1+ stay Brilliant.
3. T2 only: 33,8 / 33,8 / 33,7 / 33,8; app 32,9 / 32,9. Only the two queen moves change.
4. Leave the picked rule as it is: 33,9 / 33,9 / 33,8 / 33,9; app 32,10 / 32,10.

The tests sit on top of whichever line is chosen: on the 8.21 line with the same waiver they take 33,16 / 33,16 / 33,14 / 33,15 to 33,10 / 33,10 / 33,9 / 33,10, and on the app's numbers 33,14 / 33,14 to 33,9 / 33,9.

What T1 costs: two Brilliants in the famous games (Nezhmetdinov 24.f4 and Petrosian-Spassky 15...e4; 77 becomes 75, none of the 50 named moves), and 8 of our Brilliants in your games that have no chess.com review to check against. T2 costs nothing measured. 33.Reg6+ and 26...Qxa2 stay Brilliant at every level under every option. What stays wrong under option 1: four extras at Quick (15.Qf6, 17...Bxh3, 18.Bxg7+ and 30.Nxe5 on the bench numbers; 22.f3 and 11...Nb3 in place of 30.Nxe5 on the app's).

## 5. Great

**The app's rule today** (chess.jsx `sfGradePly`). A move is Great when it is the engine's first choice, the engine's second-best move is 10 or more points of winning chances worse, it is not a plain recapture (taking back on the square where the opponent has just captured), and the mover has 30% or more with it. Brilliant and the only legal move are decided first, and a move that allows a forced mate is never Great.

**Against chess.com, at Quick on the app's own numbers (APP-42).** chess.com has 104 Greats; the app calls 100 moves Great. **Matched 70, missed 34, extras 30.**

- The 34 missed: in 25 the move is the engine's first choice but the second-best move is within 10 points (gaps 0 to 9.5); 3 plain recaptures that pass every other test; 5 not the engine's first choice on our numbers; 1 that we call Brilliant (24...Qxf1+ in game 27).
- The 30 extras: chess.com grades every one of them Best.
- 99 of chess.com's 104 Greats are the engine's first choice on our numbers.

| Great rule (APP-42, Quick) | matched of 104, extras |
|---|---|
| today | 70, 30 |
| second-best 5+ worse | 87, 79 |
| second-best 8+ worse | 73, 41 |
| second-best 15+ worse | 59, 23 |
| second-best 20+ worse | 46, 17 |
| today, with plain recaptures let back in | 73, 107 |
| today, recaptures let back in when the second-best is 25+ worse | 73, 76 |
| today, only when the result changes (lost, level, winning) | 54, 20 |
| today, less moves that give mate | 69, 28 |
| today, less moves made with 3 or fewer legal moves | 66, 21 |
| today, less king moves | 61, 17 |
| today, less mates, moves made with 3 or fewer legal moves, and king captures | 65, 16 |

**What chess.com's wording implies that our rule lacks or adds.**

- "Critical to the outcome": our rule does not ask that the result changes, only that the second-best move is 10 points worse. chess.com does not ask it either: 16 of the 70 matched Greats stay in the same third (lost, level or winning) with either move, and asking for a change loses matches (table).
- "The only good move": ours reads it as the engine's first choice with a 10-point gap. Moving the line does not help: at 8 points it is +3 matched and +11 extras, at 15 it is -11 matched and -7 extras.
- Our rule adds one thing the wording does not say: no plain recaptures. chess.com does give Great to recaptures (3 of the missed), but letting them all back in gains 3 matched for 77 more extras.
- Our rule lacks any sense of an obvious move. 13 of the 30 extras are king moves, 9 were made with three or fewer legal moves and 2 give mate; chess.com grades all of them Best. Leaving out mates, moves made with three or fewer legal moves and king captures takes the extras from 30 to 16 and the matched from 70 to 65. That is fitted on these games, so it is noted here and not proposed.

**Deeper levels, where the caches reach.** The bench caches hold deeper numbers only around Brilliant candidates: 25 of chess.com's 104 Greats have them at all four levels, 79 have none. On those 25 the Great test passes 19 / 19 / 19 / 19 at Quick / Deep / Deeper / Deepest, and the answer changes with depth on none of them (BENCH). Three of the ones that fail are plain recaptures chess.com grades Great (25...Qxf6, 43.Bxf4, 38.Bxf2). Searching the other 79 at three more depths was not started.

**Game 43, 24...Qc1+ (chess.com Great, although the rook on b1 can take the queen).**

- Today, and under the picked rule: Brilliant at every level (bench, four levels; app, Quick and Deep). The gate sees the queen put where the rook takes it and counts it as given. It is the engine's first choice, and without it Black is losing (-2.0 to -2.3), so every other test passes.
- What the gate does not count: after Rxc1 the b2 pawn retakes and queens with check. Black has a queen again and has won a rook. Played out with the new queen counted, the exchange on c1 loses Black nothing.
- So it is the only good move and not a sacrifice: Great, which is chess.com's grade. With T2 it is Great at every level on both sets of numbers (first choice, the next-best move 55 to 57 points worse).
- 26...Qxa2 (chess.com Brilliant) stays Brilliant with T2: the knight takes the queen on a2 and nothing takes back there, because the pawn queens on b1. That exchange loses 4.

## 6. "More generous for newer players"

It cannot be seen in what we hold. All 42 reviewed games are between players rated 531 to 1,124 (his rating 559 to 1,069, median 815), one band, so there is no stronger player's review to set beside his.

What the data does show: chess.com's Brilliants fall from 15.1 per 1,000 graded moves for movers under 850 to 3.9 for movers at 1,050 and over, but that is 24 Brilliants against 1, in 4 daily games at the top, and he chose which reviews to save (27 of the 33 Brilliants are his moves, 6 his opponents', at the same ratings). It is a hint, not a measurement.

What a looser bar would look like is there: a rook for two minor pieces called a sacrifice (15...Rxf7), a bishop whose capture allows mate called a sacrifice (11.Qe4), bishops left for a move and then stepped away, never taken in the engine's line (21.g3, 29.c6), and 19.Nf1 called Brilliant while giving up 3.4 to 5.2% on our numbers. Whether a 2,000-rated player would get the same grades is exactly what we cannot tell. One review of a strong player's game with moves of these shapes would answer it.

## 7. RV34's list of 21 changed grades

All 21 moves that became Brilliant at #549 are in games with a saved chess.com review. chess.com grades 8 of them Brilliant, and the picked rule keeps all 8 on bench numbers (19.Nf1 is lost on the app's). Of the 13 it grades otherwise, 6 are no longer Brilliant under the picked rule (31.Re3, 17.Bxh7+, 23...Qa5, 10...Nxe5, 6...Qh4, 30...Qxf7) and 7 still are: 15.Qf6, 15.b5, 24...Qxf1+, 30.Qf6+, 18...Bd5, 20...Ra8, 17...Bxh3. Those 7 are seven of the nine extras in section 3, and T1 and T2 remove five of them. So the question in section 4 is the read of that list; pictures were not made in this job.

## 8. What could not be determined

- chess.com's own engine numbers and depth: nothing we hold has them, and no depth of ours fits its grades better than another (69 / 72 / 72 / 68 of 113 candidate moves in the same band).
- How it decides "completely winning without the move": not an evaluation line under +10 on our numbers.
- How it prices a capture that is taken back: a queen for two rooks is not a sacrifice (Great), a rook for a knight and a bishop is (Brilliant). One case each way.
- Why 15.Qf6 and 17...Bxh3 are not Brilliant: two cases, a 0.17-pawn margin.
- The rating clause: no contrast in the data.
- Its sentence itself: the article would not open here.

## Sources

Scripts and outputs are in `claude/agents/brilliant/br11/`. They read the grader out of this tree's chess.jsx (md5 90b6edc098ae) through `gates/engine-extract.js`; the candidate tests are switches added to a copy of the gate, each edit checked to apply once, and with the switches off the copy grades as the shipped gate does (1,329 verdicts and 1,211 famous-game moves compared, none differ). Run from this folder, `h.js` gives records identical to the ones the reports were printed from; the reports themselves were printed in the scratch folder by these same files.

**Numbers read**

- BENCH: `claude/agents/brilliant/555-step7-engine.json` (Quick; md5 6db47aa9adb4, 1,209 positions) and BR10's `br11/cache/eng18.json`, `eng20.json`, `eng22.json` (md5 877f0320db31, cf51d698f530, e29e79c52716; 457 positions each). All 161 candidate moves of the 42 reviewed games have numbers at all four levels.
- APP-51: `br11/cache/b4-cap.json` (seat B4; md5 d611738d5764, 5d37616be2e0 with the games by number). The moves of game 43 in it were searched as a six-move fragment, so their table groups are not the real game's.
- APP-42: `br11/out/app16.jsonl` (md5 6ae07d87030a as it was searched, baecc765bc4e since the games in it go by number, `ids.js`; 742 table groups, 2,906 positions, 47 second looks where a mate begins), written by `node search-app.js out/app16.jsonl`: the engine set up and driven by chess.jsx's own review constants and functions, one process.
- chess.com's grades and the games: the tracker's collection `docs` holds both, his 42 saved reviews of 2026-11-10 (as `reviews.json`) and his reviewed games since 2026-09-01 (one PGN a game in `pgns/`). They are not in the repo: put both in the scripts' folder, or name a folder in `BR11_DATA`.
- Game 43's three moves on the bench: seat B6's BR10 file `br10b.out`, typed into `h.js`.

**Commands, run in `claude/agents/brilliant/br11/`, and what each one backs.** What they print names his games and is not kept. Kept in `out/` are the tables of totals, each under `totals-` and the name below, and the engine's numbers.

- `node h.js`, `BR11_SRC=cap BR11_OUT=out/recs-cap.json node h.js`, `BR11_SRC=app16 BR11_OUT=out/recs-app16.json node h.js`: the graded records every report reads.
- `node repro.js` -> `out/repro.txt`: rows A and P reproduce q14 exactly; 7,128 verdicts against BR10's files and 49 rows of B4's table, none differ.
- `node cand.js H names` -> `out/cand-H.txt`; `node cand.js B4 names` -> `out/cand-B4.txt`; `node cand.js APP names` -> `out/cand-APP.txt`: section 2 and the options of section 4. In those files T1 is row R1, T2 is row S1q, both is S1q+R1.
- `node eleven.js` -> `out/eleven.txt`: section 3.
- `node facts33.js H` and `B4` -> `out/facts33-H.txt`, `out/facts33-B4.txt`: section 1.
- `node grade-app.js`, then `node great.js names` -> `out/great.txt`, `node great-md.js` -> `out/great-section.txt` and `node early.js` -> `out/brilliant-quick-app-42.txt`: section 5 and the APP Quick column (`bash finish.sh` runs them all).
- `node game43.js` -> `out/game43.txt`; `node rating.js games` -> `out/rating.txt`; `node rv34.js` -> `out/rv34.txt`: sections 5, 6 and 7. `node depthfit.js H` -> `out/depthfit-H.txt`: which depth fits chess.com's bands. `node index42.js` -> `out/index42.txt`: RV34's distance on the 42 games. `node great-deeper.js` -> `out/great-deeper.txt`: Great at the deeper levels.
- `node check-app.js` -> `out/app-vs-browser-fixture.txt`: the APP-42 search equals the review cache the real app wrote in Chromium for the one game both hold (game 18: 86 evaluations, 85 best moves and 85 second lines, none differ).
