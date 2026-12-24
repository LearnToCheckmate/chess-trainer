# PZ26, In your head: the lines, step by step (batch 18, #557, seat B28, Thu 24 Dec 2026)

jobs/see-the-board-in-your-head-2026-12-24, question 313, "yes, as drawn" (12:07pm ET, 24 Dec 2026). Story US-R430, gate 613.

## Where the lines come from
The 890 puzzles in the app, and nothing else. Step n says n half moves and asks for the puzzle's LAST move. A puzzle is used when that last move is clear (headKind in chess.jsx): it gives mate, or it takes
a piece (no pawn) of which two points or more stay won when they take back as well as they can, and no other capture wins as much. 91 puzzles have one move and cannot be used; of the other 799 the last
move of 240 is no mate and wins no piece (a pawn, a quiet move) or is not the only one.

## How many there are
| moves ahead | lines | of them mate | win a piece | in use (whole tens) |
|---|---|---|---|---|
| 2 | 559 | 171 | 388 | 550 |
| 3 | 181 | 59 | 122 | 180 |
| 4 | 181 | 59 | 122 | 180 |
| 5 | 28 | 1 | 27 | 20 |
| 6 | 28 | 1 | 27 | 20 |
| 7 | 10 | 0 | 10 | none |

Ten right open a step, so a step needs twenty lines or more to be worth opening (two sets of ten): two to six are open to him, seven is not. Gate 613 (TC-PZ26a) finds the list again over the whole library
and holds it to HEAD_PZ, so a changed puzzle shows there.

## What the words are made of
There were no lines in the app that read a whole move aloud: a screen reader has the piece's name from the icon in a move ("rook" xf8) and nothing more. headSay is therefore the first and only place that says
a move in words ("rook e1 to e8, check", "bishop f6 takes d8", "castles, king to g8, rook to f8", "pawn b7 to b8, a new queen"); whatever else needs one should call it.

## A wrong answer
The sentence is read off the board he should have in his head. In order: the man he saw there has gone, and where to; what stands in the way, and where it came from; his king in check, and from what; the man that takes
his piece there; no check where a mate is asked for; the piece he was asked to win. Gate 613 checks each of them over every line in use, with a board of its own that plays the moves from the words alone:
every first tap, every pair of squares, every legal move. A pawn that became a queen on the way is
called that ("their new queen on h8 takes it", "their pawn went to h8 and is a queen now"); the gate found three sentences at four moves ahead that did not say so.
