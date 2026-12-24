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
called that ("their new queen on h8 takes it", "their pawn went to h8 and is a queen now"); the gate found one line at four moves ahead whose sentences did not say so.

## What was checked, and what was not
Gate 613's node half: 11 of 11, over 950 lines and 502,524 sentences (about 30 to 50 seconds); its five breaks are red. Its page half is written and HAS NOT RUN IN A BROWSER (no test did that day); in the no-browser
tool, which has no layout, everything from TC-PZ26p to z passes and three of its four breaks are red. The screen was looked at with a small script at 375x812 from the Home Screen icon, 375x761, 375x667, 320x568,
761x375, 820x1180 and 1280x800: no app error, the board as wide as an upright screen and as tall as a sideways one, the bubble on none of its squares, six lines whole at his size.
Pictures in claude/agents/shots: 557-PZ26-in-your-head-375x761.png, 557-PZ26-other-sizes.png, and 557-PZ26-puzzles-page-all-rows.png (the Puzzles page with Look twice and 3 minutes beside it).
At five and six moves the moves are set in 13-point letters; a long red sentence over them can push the last move under the bubble's edge, where it scrolls, and the next tap on a piece of his brings all of them back.

## The Puzzles page with every row on it (looked at with PZ25's third tile and DR18's Look twice in the same bundle)
| size | the buttons end at | the Journey's map begins at | the tab bar begins at | of the map on the first screen |
|---|---|---|---|---|
| 375x761 | 421 | 473 | 705 | 232 |
| his Home Screen, 375x812 | 472 | 524 | 725 | 201 |
| 320x568 | 436 | 488 | 512 | 24 |

The blue button, the three tiles and both rows stand on the first screen at every size, each 44 tall or more. The page has no puzzle board of its own; what the rows push down is the map. Each row takes 62. Before twenty
solved puzzles In your head is not there.

## Opened after another board (B7 saw it on the gallery's walk, 24 Dec 2026)
The box of moves of the board before was drawn on the two pages of Puzzles that have no board of the app's own: In your head (behind its top row sideways, under it upright) and the Puzzles page itself, at its very end.
No page of Puzzles draws it now. Look twice, 3 minutes and a great game never had it: read before the mend and after it, sideways and on an iPad, each opened after a solved puzzle.
