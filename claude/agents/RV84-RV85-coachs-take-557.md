# Coach's take read without a browser (batch 18, seat B12: RV84, and RV85 after it)

The close line of RV84 names eight of his games: k001, k018, k023, k059, k075, k111, k116 and k183. They are not in this repository and will not be. Gate 564 reads his 40 recorded games and
the first audit's six; these eight are read on the machine that has them, with the same code. No browser, no engine, nothing is sent anywhere.

## The command

    node gates/drive/takes.js games.json                                  # the take of every game in the file
    CT_SRC=/path/to/older/chess.jsx node gates/drive/takes.js games.json  # the same games with the take as it was

It prints, a line for each game: the id, his side, the result, how many of his Mistakes and Blunders fell in [the opening/the middlegame/the endgame], and the take.
For RV84 the middle numbers are the answer: the take names a part when two thirds or more of them stand in it.

## What goes in

`games.json` is a list. Every game has `id` and `side` ("w", "b", or null for a game with no side), and one of these:

1. `review`: the review as it stands on screen. In the page, once the review is open: `copy(JSON.stringify(window.__ctReview))`. The whole take, reasons included.
2. `pgn` and `entry`: the review as the app stores it, one value of `ct_evalcache` in localStorage. The app's own functions grade it again. The whole take too.
3. `pgn`, `grades` and `cp`: a table, as the second audit kept one. `grades` is the grade of every half move in order ("Book", "Best", "Mistake", "Blunder" and so on, as the review shows it);
   `cp` is the score before the first move and after every move, one number more than there are half moves, in hundredths of a pawn from White's side (a mate is 99000 or -99000).
   The parts of the game are exact from this. A reason is read from the board alone, because a table has no engine lines, so use 1 or 2 to read RV85's sentences.

A game pasted from a set position keeps its `[SetUp "1"]` and `[FEN "..."]` lines in the PGN.

## By hand, the same three lines

    const E = require('./gates/engine-extract.js');                          // the app's own functions, out of chess.jsx
    const st = E.pgnStart(pgn), R = E.loadSANs(E.parsePGN(pgn), st.game);    // R.positions, R.plies
    E.revParts({positions: R.positions})                                     // the part each half move was made in: 0 the opening, 1 the middlegame, 2 the endgame

`E.boardPart(position)` reads one board by itself; `E.coachTake(rv)` is the take as the summary prints it (`rv` as in form 1).

## What to look for

- k018 reads the endgame (six pieces at 35.Rf6). k023 reads the endgame (a rook and bishop ending from move 14). A game pasted from move 39 of k111 reads the endgame.
- k001, k059, k075, k116 and k183: the part the bracket shows two thirds of his slips in, or no part. "Both sides" (side null) counts the opponent's slips too, as the audit's own count did.
