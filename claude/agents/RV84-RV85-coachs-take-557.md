# Coach's take read without a browser (batch 18, seat B12: RV84, and RV85 after it)

The close line of RV84 names eight of his games: k001, k018, k023, k059, k075, k111, k116 and k183. They are not in this repository and will not be. Gate 564 reads his 40 recorded games and
the first audit's six; these eight are read on the machine that has them, with the same code. No browser, no engine, nothing is sent anywhere.

## The command

    node gates/drive/takes.js games.json                                  # the take of every game in the file
    CT_SRC=/path/to/older/chess.jsx node gates/drive/takes.js games.json  # the same games with the take as it was

It prints, a line for each game: the id, his side, the result, how many of his Mistakes and Blunders fell in [the opening/the middlegame/the endgame], and the take, its parts parted by " | "
(RV85), with a note where the first part needs more than the two lines of the closed box on his phone. For RV84 the middle numbers are the answer: where the take says his slips came in one part,
two thirds or more of them stand in it.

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

`E.boardPart(position)` reads one board by itself. `E.takeParts(rv, lesson)` is the take as the summary prints it, a list of its parts (`rv` as in form 1; `lesson` the name of the opening's lesson,
or ''); `E.coachTake(rv)` the same in one string.

## RV85: the three parts, and where each is written (chess.jsx, search "RV85")

1. **The move and what it cost** (`takeCost`, one slip read by `takeSlip`). The slip that cost the most winning chances (`revToughI`). Its reasons are tried in this order: a mate allowed; the chance
   it let go (a mate, what the better move wins, a fork) where the review leads with it and their reply hits nothing dearer; a mate threatened; what the engine's line takes (`takeLine`: held to the
   end of the line, piece by piece); a fork; what their threat hits; a reply that attacks two pieces; else where the move left that side, by the review's own bands. Several forms, the fullest first;
   the first that fits the two lines is said (`takePick`, `takeFits`). Of a game he won it is his best moment (`takeBest`: Brilliant, else the first Best or Great move after which he stayed winning);
   of a stalemate the move that gave it (`takeStale`).
2. **What his slips had in common** (`takeCommon`), two times or more or nothing: the same move of theirs left open, the same better move of his passed up, the same kind of loss by the rung of the
   review's ladder (`rtLadder`, never by its words), or the same part of the game (`revParts`). Of several the one that covers the most of what his slips cost, by winning chances.
3. **One thing to do** (`takeDo`), chosen by the second.

A table (form 3) has no engine lines, so of what a move cost it can say only what the board shows. The words of the first part are held against recorded engine lines by gate 565, which has 40 of
his games; for the others, form 1 or 2 is needed.

The second reader (seat B8), as a coach of players rated 600 to 1200, has read all 40 and the pasted, stalemate and made ones (the job's close line, point 4), and his seven points are in: a threat
comes after his move and not before it, a move left open says what it hits, the first line names the thing, "won the game" is said of a Best, Great or Brilliant move only, and in an opening gone
wrong the third line follows the first. `node gates/drive/his-games.js` prints the 40 in the order he played them.

## What to look for

- k018 reads the endgame (six pieces at 35.Rf6). k023 reads the endgame (a rook and bishop ending from move 14). A game pasted from move 39 of k111 reads the endgame.
- k001, k059, k075, k116 and k183: the part the bracket shows two thirds of his slips in, or no part. "Both sides" (side null) counts the opponent's slips too, as the audit's own count did.
- RV85: the first part names the move and its number, whole in two lines; the count in the second is the number of moves whose own screens say so; no two games in a row are told the same.
