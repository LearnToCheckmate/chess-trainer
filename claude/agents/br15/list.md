# BR15: what each missed Brilliant card will say

Work in progress, 23 Dec 2026, 4pm ET. **Nothing of this is in the app yet.** The lead read the list and said "build it" (same words for the Brilliants he played himself; "you win", not "the line wins"; "Hard to see" nowhere).
Each sentence is read off the review's own stored line for that position. The first part ("You gave up the bishop for a pawn") is what the card says today; the rest replaces "and the position still read +1.2 for you. Hard to see, and it holds."

## The 23 cards

| card | what it wins | the sentence |
|---|---|---|
| 1030379640 8...Bxf2 | more than it gives | You gave up the bishop for a pawn. If Kxf2, Bxc4 dxc4 Nxe4, and you win a rook and two pawns for a bishop and a knight. |
| 1030379640 16...Nd5 | the piece back | You gave up the knight on d5. If exd5, exd5, and the piece comes back. |
| 1034559274 30.Rd1 | mate in 7 | You left the bishop on d4 to be taken. It is mate in seven, taken or not. |
| 1035735492 9...Nxe4 | the piece back and more | You gave up the knight for a pawn. If Nxe4, Nxd4, and the piece comes back with a pawn more. |
| 173897575624 17.Bxf5 | the queen | You gave up the bishop for a pawn. You win the queen and a pawn for a rook and a knight. |
| 173897575624 34.Rxe5 | still ahead | You gave up the rook for a knight. If Qxe5, Bd6, and you are still well ahead. |
| 173922815280 20.a4 | still ahead | You left the bishop on a6 to be taken. If Qxa6, axb5 Qxb5 Rxa7, and you are still well ahead. |
| 174431023868 4...Nxe4 | the piece back, a pawn short | You gave up the knight for a pawn. If Nxe4, d5, and the piece comes back, at the cost of a pawn. |
| 174433078044 25.Qa4 | mate in 2 | You left the bishop on f8 to be taken. After g6, Qa8 is mate. |
| 184024052818 17...Bxh3 | the piece back and more | You gave up the bishop for a pawn. If gxh3, Rxf3, and the piece comes back with a pawn more. |
| 184024052818 18...Rxf3 | an open king | You gave up the rook for a knight. If gxf3, Bxh3 takes a pawn too, and White's king is left open. |
| 184116683632 13...Bxh3 | an open king | You gave up the bishop for a pawn. If gxh3, Nxh3 takes another, and White's king is left open. |
| 184222697658 25...Bxf2 | pawns | You gave up the bishop for a pawn. White does best to leave it, and you win two pawns. |
| 184628225358 9...Nxe5 | the piece back | You gave up the knight for a pawn. If Nxe5, dxe5, and the piece comes back. |
| 184766858946 33.Bf5 | mate in 2 | You gave up the bishop on f5. If Qxf5, Qc7 is mate. |
| 184924183572 14.Nxe4 | the piece back | You gave up the knight for a pawn. The piece comes back: Rxg2 takes a knight. |
| 185267153616 19.Bc4 | pawns, an open king | You left the knight on g5 to be taken. If hxg5, Qxg6, and you get three pawns for the knight; Black's king is left open. |
| 185328827408 27.Ng4 | the piece back and more | You gave up the knight on g4. The piece comes back with a bishop more. |
| 185445195262 26.Ng6 | mate in 2 | You gave up the knight on g6. If hxg6, Rh1 is mate. |
| 185445195262 29.Rxh5 | mate in 7 | You left the knight on g6 to be taken. It is mate in seven, taken or not. |
| 185762944264 20...Rxd1 | material | You gave up the rook for a bishop. White does best to leave it, and you win a rook and two bishops. |
| 186134847868 18...Rxg3 | mate in 3 | You gave up the rook for a pawn. If fxg3, Qxg3 Kh1, and Qh2 is mate. |
| 186474370120 28.Bxb7 | the queen | You gave up the bishop for a pawn. You win the queen, a knight and two pawns for a rook. |

Two more become cards when their games are opened again (BR14's rule): 1035735492 10...Nxe4 (If Nxe4, Re8 Bxb6 axb6, and the piece comes back with a pawn more) and 173897575624 15.Bg5 (its line ends with something of White's hanging, so "a rook for a knight" is not proved: read it again).
Ten of the old 33 left the drill with BR14: 18...Nb5 (1030379640), 28...f5 (1035761290), 14.Re4 (173897575624), 18.Bg5 and 21.Rxe6 (174087094684), 9...Bg3 (180000436342), 6.dxe5 (184677084648), 23...exf4 (184869895938), 21.Qg3 (186035936376), 15.cxd5 (186474370120).

## Where the work stands

- `words.js` is the second draft of the reader and the sentences: `node claude/agents/br15/words.js . claude/agents/br15/out/all42.json 1` prints all 78 Brilliants of the 42 games (30 played by him, 7 by his opponents, 28 and 13 missed) with the line under each. `all42.js` made that file with the app's own grader; positions and numbers only.
- Faults seen in the draft, not yet put right:
  1. The offered piece is lost sight of when it captures (15...Nf5 in 1035761290 then calls a pawn "the piece"): follow it on every move of its own, captures too.
  2. Where to stop counting: count to the last position where the side to move does not go on to capture; at the line's end, only when the opponent has nothing to win (what is still to be won by the mover may stay uncounted). With today's stop 27.Ng4 loses its "a bishop more".
  3. Never taken and nothing won or lost: "Black does best to leave it, and nothing is lost." (15.Qf6). Never taken and only the score speaks: "White does best to leave it, and you keep a clear edge."
  4. "White does best to leave it, and White's king is left open" reads twice White: "... but the king is left open."
- What is said when the line shows nothing, by the review's score for him: 300 or more "you are winning", 100 or more "you keep a clear edge", down to -30 "you hold", below "you stay in the game". A mate is named only when the stored line plays it out.

## What is left to build, in this order

1. In chess.jsx, beside `brilTaker`: the reader and the closing sentence as pure functions; `brilCardWhy(o,mc,line,pp)` takes the line (engine moves, the Brilliant first) in place of the finished sentence. A missed card's line is `out[i].fx.best.line.ucis` with `evalBefore`; a played one's is the move and then `out[i].fx.after.line.ucis` with `evalAfter`; regradeGame has `cache.pvU`. A fork, a discovered check or a promotion is named only when the line shows nothing won.
2. Take out both 0.7 second searches after a review (his cards and the followed players' shelf) and `brilRefuteTxt`. The note must say what a fresh review with three such cards takes before and after.
3. Each new card keeps its line (engine moves after the Brilliant, under a name of its own, not `line`, which would change the kinds the library sorts by).
4. The round Play button of his own solved card (the lead's addition, seen on 17.Bxh7+): play the stored line, also for "mate in N" (`mateLineCheck` on it first); ask the engine only where no line is stored; there keep the longest line the search gave that starts with its best move, and ask again when the engine was not loaded in time.
5. Cards stored before this: the old ending and the old number are taken out when the app opens (`brilCardsTidy`), and a review opened again replaces the sentence and brings the line (`cardsTake`, and `followBrilMerge` for the followed players).
6. `brilWhyOf` learns "you win", "you get", "you are", "you stay"; `brilShowTxt` needs nothing for the new words.
7. Gate 541 (story US-R355) with its own small board: every sentence played out move by move (men counted, "comes back", "mate in N"), over the 78 here and the famous games. Those have no stored lines: one engine run of about a minute (depth 16, two lines), through the line. Then re-key gates 82 (E11 to E19), 181 (line 91), 271 (line 98), 413 (lines 34 to 43), 195 (line 72); the break `g181-followed-card-says-you.diff`; pairs, case row, names in gates/engine-extract.js.
