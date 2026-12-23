**The app's rule today** (chess.jsx `sfGradePly`). A move is Great when it is the engine's first choice, the engine's second-best move is 10 or more points of winning chances worse, it is not a plain recapture (taking back on the square where the opponent has just captured), and the mover has 30% or more with it. Brilliant and the only legal move are decided first, and a move that allows a forced mate is never Great.

**Against chess.com, at Quick on the app's own numbers (APP-42).** chess.com has 104 Greats; the app calls 100 moves Great. **Matched 70, missed 34, extras 30.**

- The 34 missed: in 25 the move is the engine's first choice but the second-best move is within 10 points (gaps 0 to 9.5); 3 plain recaptures that pass every other test; 5 not the engine's first choice on our numbers; 1 that we call Brilliant (24...Qxf1+ v Valdnei-CS).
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
