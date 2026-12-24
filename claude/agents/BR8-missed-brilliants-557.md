# BR8: every Brilliant he missed, under the rule that is now built

Job `show-where-a-brilliant-move-was-available-and-the-player-did-not-play-it-2026-10-11` (batch 18, seat B6, build #557). Measurement and a drafted question only: nothing in the app changes here.

A game goes by a number here ("game 7" is the 7th of the 42 reviewed games, in the order of their chess.com numbers), with no names and no dates. The lists game by game and the raw outputs are not kept in the public repository; section 8 says how to make them again.

## In short

1. **Over his 42 reviewed games the review marks 31 missed Brilliants, in 23 games.** The drill holds 38 positions, shown as 33 cards (one card per chance), from 25 games. He played 35 Brilliants in the same games. The app marks none for his opponents; the same test finds 15 of theirs.
2. **Of the 31 marks, 12 are real sacrifices that cost him something.** 9 are places where his own move was nearly as good: the review itself calls it Good or Excellent. 10 are swaps, or a piece that cannot be taken.
3. **The last change to the rule did not move this list.** On the same games and the same engine numbers it was 6 under the rule the last list was made with, 37 when rule 3 came on at #550, and 38 from #554 to today. BR7's line and BR10 (his Desk 250) change no missed Brilliant.
4. **His Desk 262 pick takes the marks from 31 to 22.** He picked option 1, both trade tests, on 23 Dec. BR14 builds it with the taken piece counted (section 4); as first drafted it would have stopped at 25. The drill goes from 38 positions to 28.
5. **One mark is wrong by its own words:** 25.Bb4 in game 15, where his own move forces mate too (section 6).
6. **The question for him** (section 7): mark a miss only where the review grades his own move Inaccuracy or worse. That leaves 14 of the 22 (22 of the 31 as the rule is today), and all 12 real ones stay.

## 1. What the review marks, and what the drill holds

A position is in the drill when the engine's best move there would itself have been graded Brilliant and he played something else. The review marks it when, besides, his move lost half a pawn (50 centipawns) or more and the game has left the opening book. None of the 38 is inside the book, so the half-pawn line is the only difference: 7 positions are drill only.

| | positions | in how many games | games with one, two, three, four |
|---|---|---|---|
| in the drill (his moves) | 38, shown as 33 cards | 25 | 16, 6, 2, 1 |
| marked in the review (his moves) | 31 | 23 | 18, 2, 3, 0 |
| his opponents' (the app does not mark or drill those) | 15 | 12 | 9, 3, 0, 0 |

In 10 of the 42 games there is none on either side.

## 2. Against the last list

The last list (#549, 6 Nov) held 33 missed Brilliants over his 196 games, under the old rule, with each position searched alone. Two things have moved since: the rule, and the engine numbers (this list reads the numbers a real review holds).

**The rule.** Each older build's own marker, run on the same 42 games and the same numbers:

| build | in the drill | lost half a pawn or more |
|---|---|---|
| #549, the old rule (the last list) | 6 | 4 |
| #550, rule 3 on | 37 | 30 |
| #554, "can it be taken for free" | 38 | 31 |
| #556, on his phone today (BR7's line) | 38 | 31 |
| the run branch (BR10, his Desk 250) | 38 | 31 |

Rule 3 is why the list grew. It counts a piece left where it can be taken, not only a piece put there, and it no longer asks that he be under 4.5 pawns ahead before the move and at least 0.8 ahead after it. BR7 and BR10 cannot reach a missed move: the marker hands the rule a loss of zero, and both only moved the line on the loss.

**The 33, one by one, on the numbers a review holds** (6 are in the 42 games; the other 27 were searched the same way for this):

| what happened | count |
|---|---|
| still marked | 24 |
| in the drill, not marked (his move lost under half a pawn) | 3 |
| gone: his own move is now the engine's first choice | 2 |
| gone: the engine's first choice is another move | 3 |
| gone by the rule (the piece cannot be taken for free: taking it wins 3 and loses 4, #554's test) | 1 |

**In the 42 games:** the last list had 6. 4 stay (3 marked, 1 in the drill only) and 2 went with the engine's numbers. 34 are new: 32 exist only because of rule 3, and 2 the old rule finds too on these numbers.

Not measured: the other 154 games in full. That is about 10,400 positions, close to two hours of one engine at today's load.

## 3. Under each option of Desk 262 (q18)

He picked option 1 (A), both tests, on the morning of 23 Dec. BR14 builds it, with the taken piece counted: the last row.
T1: a piece left where it can be taken does not count when taking it costs the taker as much or more. T2: the same for a queen put on a square where the exchange comes out level. The played-Brilliant counts are BR11's and reproduce here.

| option on 262 | chess.com Brilliants kept of 33, extras (app, Quick) | in the drill | marked | marked, his move graded Inaccuracy or worse |
|---|---|---|---|---|
| D, leave the rule | 32, 10 | 38 as 33 cards | 31 | 22 |
| C, T2 only | 32, 9 | 38 as 33 cards | 31 | 22 |
| B, T1 only, as drafted | 32, 6 | 31 as 28 cards | 25 | 17 |
| A, both, as drafted | 32, 5 | 31 as 28 cards | 25 | 17 |
| B, with the taken piece counted | 32, 6 | 28 as 25 cards | 22 | 14 |
| **A, with the taken piece counted (BR14)** | 32, 5 | 28 as 25 cards | **22** | **14** |

- T1 takes out 8, in 6 games: 6 marked today and 2 in the drill only. In every one, taking the piece gives back as much or more. That is right for a drill.
- One comes in, drill only: 30.Ng4 in game 32. T1 takes the Brilliant off the 30.Qf6+ he played, so the engine's Ng4 there now counts as missed (his move was just as good).
- T2 changes nothing here: no missed one is a queen put where she can be taken.

## 4. T1, with the piece the move itself takes counted

T1 as drafted weighs what the taker wins against what the move sets up to win back. It leaves out what the move has just taken, so three plain swaps still pass as sacrifices:

- 23...exf4 in game 27: queen for queen (Bxf6 fxg3). The drill card would tell him "You left the queen on f6 to be taken".
- 6.dxe5 in game 25 and 15.cxd5 in game 42: a bishop for a knight.

Counting it is one term in the same test (`t2.back + r3.capV >= t2.won`). It costs nothing more anywhere I could measure:

| | bench: kept, extras at Quick / Deep / Deeper / Deepest | app, Quick | famous games, named kept of 50 | our Brilliants in his other 154 games | missed marks |
|---|---|---|---|---|---|
| T1 + T2 as drafted | 33,4 / 33,4 / 33,3 / 33,4 | 32,5 | 75, 50 | 56 | 25 |
| T1 + T2, taken piece counted | 33,4 / 33,4 / 33,3 / 33,4 | 32,5 | 75, 50 | 55 | 22 |

The one more it takes out in the 154 games is an opponent's 9.Bxf6. BR14 is built in this form.

The same question asked of a piece *put* where it can be taken is not worth it: it would also catch 17.Bxf5, 14.Nxe4 and 9...Nxe5 here, but it loses 5 of the 33 moves chess.com calls Brilliant and one named famous move.

## 5. The 31 marks, read as a player would

For each one the piece was actually taken, every way it can be, and the engine answered (depth 18 after the capture, depth 20 on the position). "Gave up" is how much of his chance to win or draw his own move gave away, out of 100. "Longer look" is where the missed move stands among the engine's choices at depth 20.

| | marks | gave up, of 100 | on the longer look | leave with his pick on trades |
|---|---|---|---|---|
| real sacrifices, and missing them cost him | 12 | 8.5 to 86, the middle one 12 | first choice 11, second 1 | 0 |
| swaps, or a piece that cannot be taken | 10 | 7.7 to 32, the middle one 12.5 | first choice 10 | 8 (5 with T1, 3 more with the taken piece counted) |
| his own move was nearly as good | 9 | 0 to 5.9, the middle one 3.9 | first choice 6, second 2, third 1 | 1 |

What they are:

- **The 12.** Three are mates in two or three moves with a piece given up for it. In five the piece comes back: the pin on the open file, the fork trick, a bishop that was attacked anyway and takes on f2, a rook given for a bishop, a knight put on d5. One takes the knight that was about to fork his king and queen. Three break the king's pawns open: a rook for a knight on f3, a bishop for the pawn beside the king, a knight left on g5 while the pawn that guards g6 is pinned.
- **The 10.** Five are plain swaps, piece for piece or queen for queen. In four the piece cannot be taken, because taking it loses the queen. One wins a pawn and gets the knight back.
- **The 9.** A move that wins more in a game he was already winning by three to nine pawns (5), an even swap or a piece that cannot be taken (2), a real attack where his own move was fine too (1), and a mate where his own move mates as well (1).

**Could he have found them?**

- **Yes, and they are the best cards in the drill:** 33.Bf5 (game 26) and 26.Ng6+ (game 33) are mate in two, 18...Rxg3+ (game 39) is mate in three, all with checks or a pin to guide him. 19.Bc4 (game 31) is the prettiest: leave the knight, pin the pawn that guards g6.
- **Yes, once he knows the idea:** 4...Nxe4 (game 14) is the fork trick and 10...Nxe4 (game 3) is the pin on the open file. Both come up again and again in his openings.
- **Hardly:** 16...Nd5 (game 1) is the weakest of the twelve. It is worth +0.6, the next move +0.4, and on a longer look the engine prefers 16...Nd7.
- **No, engine curiosities:** 30.Rd1 and 31.Rg1 (game 2) and 20.a4 (game 7) are quiet moves in games he was already winning by three to nine pawns.

## 6. Found on the way

1. **25.Bb4 in game 15 is marked, and should not be.** His move forces mate in five, the missed one in two. The line is 50 centipawns, and the app counts each move of mate distance as 100, so three moves slower reads as three pawns worse. No separate fix is proposed: option A in section 7 removes it. (Agreed with the lead.)
2. **Show me plays behind the grade sheet on his phone.** At 375x761 the sheet covers the bottom two ranks of the board while the line plays (its top edge at 494 to 511, the board's bottom at 600.5), which is his own side. In 26.Ng6+ hxg6 27.Rh1 mate, the mating move lands on a square he cannot see. The same sheet sits over the best line and "why". It comes from his own choice of the grade sheet, so it is a question or a small job of its own, not a defect to fix quietly: for example, let the sheet shrink to its one line while a line plays.
3. **The review can praise a move and mark it as a miss on the same line.** That is the 9 marks in the last row of section 5's table (8 with BR14): 6 of his moves read Good and 3 Excellent beside "missed". Option A ends it.
4. **The drill's cards say too little when they come from a stored review.** 32 of the 33 end "Hard to see, and it holds.", also where the answer is mate in two. The line that replaces those words ("if he takes...") is searched only when the review itself was just run by the engine, and all of his saved reviews open from their stored numbers. Worth a job of its own.
5. **Show me works the line out again instead of playing the one the review holds.** It asks the engine for 1.1 seconds after the tap, although the review has the engine's own line for that position stored. At 20...Rxd1 in game 35 that short look answers 21.Rxd1 with 21...a6, which wins nothing back, where 21...Qg6+ and then 22...Qc2+ do. The review's stored line shows his best reply instead: 21.Rf4 Rxc1. The test browser gives the engine a fixed small budget, so his phone may well do better, but the stored line is always there and costs no wait. A small job.
6. **After Show me the green best-move arrow stays on** for every later move and every later game, until "Hide best move" is tapped in the ... menu. The tap that asks to see one missed move switches the general setting on. A small job, best done with 5.

## 7. The question, drafted

One choice, as it would read on his Desk, with the pictures of the 14 and the 8 under it:

> **Which missed Brilliants should your reviews mark?**
>
> When you review a game, the app marks each move where a Brilliant was there and you played something else. With your pick that a trade is not a Brilliant, that is 22 marks over your 42 reviewed games. In 14 of them your own move was a slip: 12 are real sacrifices you missed, 2 win a pawn. In the other 8 the review calls your own move Good or Excellent, and still says you missed a Brilliant.
>
> - **A (my pick): mark one only when your own move was a slip.** 14 marks. All 12 real sacrifices stay.
> - **B: leave it as it is.** All 22.
> - **C: no marks in the reviews.** The missed ones are in the drill only.
>
> Your drill keeps every one of them, whichever you pick.

**Why A:** a mark should mean the move cost you something. The plainest of the 8 is 25.Bb4 in game 15: your move forces mate too, just three moves slower. Only one of the 8 is a real attack you would lose the mark for, 13...Bxh3 in game 19, half a pawn better than what you played, and it stays in the drill.

*For the lead:* nothing waits on this; the marker ships as it is until he picks. "A slip" is a move the review grades Inaccuracy, Mistake, Miss or Blunder. A is a small change: the one test in `revMissed` (chess.jsx), gate 83's lines for it, and the switch's own words in Settings ("something half a pawn worse"). Before BR14 ships the same counts are 31 marks, 22 under A. The pictures (three sheets and one each for the 12 sacrifices) showed the players' names and are not kept here; `captions.py`, `shots.js` and `compose.py` draw them again.

## 8. How it was measured

- **The marker is the app's own.** `br8/lib8.js` reads `sfGradePly`, `missedBrilliant`, `gradeHist`, the book count and the card merge (`cardRuns`) out of this tree's chess.jsx (md5 755976eac116) through `gates/engine-extract.js`, and calls them as the review does. **The built app agrees on all 42 games.** Each was opened in it (Chromium, his phone's size, trial bundle 2839dd249b54) from its stored numbers. Its own graded rows hold the same 53 missed Brilliants (both sides), the move strip paints the same 31 marks, and the drill's store holds the same 33 cards, 5 of them a run of moves. No app errors.
- **No new engine time for the 42 games.** The numbers are BR11's `br11/out/app16.jsonl` (md5 6ae07d87030a as it was searched, baecc765bc4e since the games in it go by number): 2,906 positions searched the way a Quick review searches them.
- **The trade tests** are two switches in a copy of chess.jsx. With both off the copy equals the shipped marker on 2,864 of 2,864 moves, every field.
- **The older builds** are chess.jsx at d8648e8c (#549), ad34c091 (#550), adb76d37 (#554) and 135b2e43 (#556). The #549 file reproduces the last list exactly on that list's own numbers: 33 of 33, and 110 of 110 for the second list it carried.
- Quick only. A Deep or deeper review reads its own numbers and can mark a few differently.
- `options.js`, `trade-tests.js` and `trade-bench.js` edit a copy of the rule as it stood before BR14 (chess.jsx at 7e437603 or earlier) and refuse to run on a later one. BR14's own table is `claude/agents/brilliant/br14/`.

Run in `claude/agents/brilliant/br8/` with `BR11_DATA` naming a folder that holds the games (`pgns/` and `reviews.json`, from the tracker documents BR11 names) and `BR8_TMP` a scratch folder:

| command | backs |
|---|---|
| `node missed.js` | the counts, sections 1 and 5; it writes the list the others read |
| `node inapp.js`, then `node compare.js` | the real app's answer, and the cards' words |
| `node history.js run <build>`, then `report` | section 2, build by build |
| `node old33.js` | section 2, the 33 one by one (the last list itself, and its 27 searches, must be given: they are not kept here) |
| `node options.js` | section 3 |
| `node trade-tests.js`, `node trade-bench.js` | section 4 |
| `node taken.js` | section 5 |
| `captions.py`, `shots.js`, `compose.py` | the pictures |

What they print and write names his games, so `br8/out/` is kept out of the repository.
