# RV52: the only move that holds is not called a slip (#557, batch 18, seat B6)

Job `a-forced-reply-carries-its-score-back-before-a-move-is-called-a-slip-2026-12-23`: Kunal's bug 6 of 11, the app audit's A8-04. Gate 445, story US-R275. The last move of a game: RV73, gate 534.
In Hamppe v Meitner (Vienna 1872) 14...b6+ is the only move that draws. A Quick review called it an Inaccuracy, showed 14...bxc6, which loses, as best, and the bar fell from +4.2
to 0.0 on 15.Kb5, White's only legal move.

## What the app does now

1. **A forced reply carries its score back.** A position with one legal move takes the score found after that move: in the grade, on the graph, on the bar, in the cards and in the
   engine's line. When a check leaves one reply and the score after it is half a pawn or more better for the mover than the review knew, the check is the best move.
2. **A doubtful score is searched once more.** A score is doubtful when the scores on both sides of it put the same side 1.5 pawns or more ahead and it says 1.5 or more less than both.
   If a move beside it is graded Inaccuracy or worse for a swing of 1.5 pawns or more, that position is searched again: 5 plies deeper at Quick (4, 3 and 2 at Deep, Deeper and
   Deepest), at most 3 million positions (6, 12, 20), from a cleared table, for the best line alone. Each of the two moves beside it takes the deeper score where that gives it a
   milder grade. No other move changes.

14...b6+ reads Great at Quick, Deep and Deeper (gate 445 holds the three; at Deeper the engine sees the draw by itself). Deepest is not measured. As the last move of the game it read
Inaccuracy until RV73.

## Where step 2 differs from the record's words, and why

The record says: before a move is graded Inaccuracy or worse with a swing over about 1.5 pawns, search that position and the best move again a few plies deeper and keep the deeper
answer. Built is less, for time. The numbers are from his 42 reviewed games at Quick.

| what is asked | searches | what came of it |
|---|---|---|
| every slip of 1.5 pawns or more (the record's words) | 355 slips, 8 a game, two positions each | not built: about double the time of a review |
| a score 1.5 pawns or more from both its neighbours (merged first, e831ccd6) | 118, 2.8 a game, and a second round | 12 came back by half a pawn or more; one timed game went from 39 to 57 seconds |
| **the doubtful scores only (built)** | 58, 1.4 a game, one round | the same 12: every one was of this kind, and none of the 65 others came back |

Why it is that kind: a search that does not look far enough overlooks a win more easily than it invents one, so it reads a winning position as less than it is. A score further out
than its neighbours is a chance somebody missed.

- Four plies deeper and not two: over 60 lone scores four plies took half a pawn or more off four of them; two plies, in half the time, found none of those four.
- One line and not two: 58 in 100 of the work, and it found the same five falls of the five compared.
- The other position of the slip is not searched again: it agrees with its own neighbour, and where both were compared its deeper score was 5 to 30 hundredths of a pawn away.
- "Never worse" is held in grades and not in pawns. The form merged first compared the size of the slip in hundredths of a pawn, and from 5.5 to 2.0 can be a Mistake where a smaller
  slip from 2.0 to -1.0 is a Blunder. Now the grade itself is worked out on the deeper score and used only when it is milder (gate 445 lines e).

## The time

Three engines, as on his phone, in the real app; the 1-minute load of this machine beside each run; other seats' runs were going at the same time. Before is 25264e0a, the tree without
RV52.

| review | half moves | before | after |
|---|---|---|---|
| Quick | 56 | 36.1 s (2.1) | 43.7 s (3.3), 35.5 s (7.7) |
| Quick | 71 | 23.4 s (5.3) | 34.4 s (5.0) |
| Quick | 96 | 43.7 s (6.2) | 44.2 s (7.3) |
| Deep | 43 | 86.1 s (2.9) | 94.6 s (4.5) |
| Deep | 71 | 59.9 s (6.1) | 63.9 s (3.0) |

The load moves those figures more than the change does, so the same searches were replayed at one steady speed (0.6 million positions a second on each engine):

| review | half moves | three engines, before and after | one engine, before and after |
|---|---|---|---|
| Quick | 56 | 33.8 s, 31.8 s | 67.0 s, 76.9 s |
| Quick | 71 | 24.8 s, 26.6 s | 59.5 s, 69.3 s |
| Quick | 96 | 40.8 s, 37.4 s | 87.8 s, 92.5 s |
| Deep | 43 | 86.6 s, 86.6 s | 180.6 s, 200.6 s |
| Deep | 71 | 69.7 s, 68.5 s | 158.8 s, 177.0 s |

Why it is no longer on three engines although it searches more: the threats after his slips, 10 to 20 a game, ran one after another on one engine while two stood idle. The engines share
them now, and an engine with no doubtful score left starts on them. Modelled over all 42 games, a Quick review on three engines is 3.4 seconds shorter on average, longer in 2 of the 42 and
by 2.6 seconds at the most; on one engine 6 in 100 longer.

Deepest has no figure: two runs were cut at 500 and 430 seconds, before the review ended (43 and 36 half moves, "before"). The second look there is at most 20 million positions a score, about
half a minute on one engine in a review of eight minutes or more.

## The grades that move

Over his 42 games at Quick (2,864 moves):

- Step 1 moves 4: 24.Rf5+ Mistake to Excellent, 30.Qe7+ and 41...Qh3+ Good to Excellent, 36.Qd8+ Excellent to Miss.
- Step 2 moves 11 in 7 games (34 of the 42 searched so far), 6 of them his own. 8 now have chess.com's own grade; 1 did before.

The games go by number, 1 to 42 (claude/agents/brilliant/br11/ids.js).

| game | move | before | now | chess.com |
|---|---|---|---|---|
| 9 | 22.Ra1 (his) | Inaccuracy | Good | Inaccuracy |
| 18 | 42...Qg3+ (his) | Mistake | Excellent | Best |
| 18 | 43.Qg2 | Blunder | Mistake | Mistake |
| 21 | 37.Ke6 | Mistake | Inaccuracy | Inaccuracy |
| 23 | 47.h8=Q+ | Mistake | Good | Good |
| 25 | 12...Qb6 | Mistake | Inaccuracy | Inaccuracy |
| 25 | 13.Qxb6 (his) | Mistake | Inaccuracy | Inaccuracy |
| 26 | 33...Kb7 | Blunder | Mistake | Mistake |
| 26 | 35.Qxe7+ (his) | Mistake | Inaccuracy | Miss |
| 28 | 19.Rg4 (his) | Mistake | Inaccuracy | Inaccuracy |
| 28 | 23.Re2 (his) | Inaccuracy | Good | Good |

No grade moves in the fixtures of gates 417 and 452 or in the Opera Game; in the famous games three moves do, none of them a Brilliant. No
Brilliant comes or goes in his 42 games at Quick, so BR10's kept and extra counts there stand.

## A review he already has

Step 1 needs no engine, so a stored review shows it the next time it is opened (grade version 18). Step 2 does: a stored review keeps the grades it had, and nothing starts the second look at the
same depth. Whether it should is Kunal's question (RV73, claude/agents/shots/557-q-looked-again-375x761.png; his account's name in it is covered by a bar).

## The server, and a second review

The server's review calls the same functions (functions/review-run.js, revLookAgain), so a review made there grades as the phone's does; gate 424 holds the grader, gate 534 line f the last
move. The second look is a fixed number of positions from a cleared table, so it gives the same answer on every phone, whichever engine takes it (RV68, gate 511).

## The waiting screen

For the last part of a review it says "Checking mistakes again" and the bar moves from 90 to 100, where it stood at 100 before. The words come only when that part is estimated to take 1.5 seconds or
more, so they cannot flash.

## To run it again

claude/agents/rv52/: again.js (the second look for real over the 42 games), table.js (the grades and BR10's counts), window.js and fixture.js (the recorded numbers of gate 445). The games are in
the tracker, not here; claude/agents/brilliant/br8/lib8.js says where each file goes.
