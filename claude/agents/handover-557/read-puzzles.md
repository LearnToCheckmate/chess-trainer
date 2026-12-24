# Reader "puzzles" - batch 18 (#557)
Read on fd019da5 and its bundle S/int/r8.js (md5 7757522a028d). "#556" is app.js at 135b2e43 (md5 c4c593d519d0). Line numbers are fd019da5's unless said.
TRIED = the no-browser tool: logic only, never layout. COUNTED = the app's own hint functions over its puzzles, in Node. Scripts and outputs: S/readers/w-puzzles (named in brackets).
**Where they stand on b18-int 33ed3208.** Mends for 1 to 5 (PZ18) and 9 (PZ19) are in it. 1 to 5: read, not run by me. 9: counted again at 694e46f3, 60 falls to 0. OPEN there by the same lines: 6, 7, 8, 10, 11, 12, 13 (8 and 13 counted again at 694e46f3, after PZ19), and 14, which came in with PZ17.

## 1. Findings, worst first
**puzzles-1 (PZ4/PZ15, P0, also in #556, sent; mend PZ18).** The app goes to "Something went wrong" when Next puzzle is tapped within 0.45 s of a right first move.
Route: Puzzles, Start training, Re8+, Next at once; Reload is the only way on. Reset in the same moment does not crash: Black's reply is played on the start position, so the board is dead until Reset again. TRIED on both builds (h1b.js). The reply timer, 13390, writes on whatever board is up.

**puzzles-3 (P0 by the brief's words, also in #556, sent; mend PZ18).** After one step back in a puzzle the mistakes drill takes no move at all, and Reset, Show move and Next do not free it.
Route: Puzzles, Re8+, the left arrow, Back, Review, Practice your mistakes. TRIED on both builds, no reload on the way (t3.js, ONLY=stepback). loadExternal (15039) does not clear pzAtRef.

**puzzles-4 (LY26, P1, NEW in this batch, sent; mend PZ18).** Once he leaves the drill's end card by "Your review is ready", Puzzles says nothing: no hint, no "isn't it", no "Solved!". The next drill run opens with the old end card over card 1.
TRIED on r8, a real import running behind (t4.js, t4b.js). _pzSaid (14786) needs !drillEnd, and that way out never clears it.

**puzzles-2 (P1, also in #556, sent; mend PZ18).** In the mistakes drill, Next card tapped while a mate plays itself out (about 1.8 s) lays card 1's mate position over card 2; no move is possible until Reset. TRIED on both builds (h2.js).

**puzzles-5 (P1, also in #556, sent; mend PZ18).** Online puzzles shows the Daily's task over the board of his own game: Daily, Back, a move against the computer, Online puzzles again. The answer cannot be played. His game is safe. TRIED on both builds with a made-up Daily (t5.js); 19965.

**puzzles-14 (PZ17, P2, NEW, OPEN).** A puzzle he finished with the answer shown cannot be solved for real until the next day. He solves it himself, it says "Practice run: already counted today.", it stays unsolved, and "Train next puzzle" opens the same one again each time (Next puzzle still goes on). In #556 that solve counts.
REASONED at 33ed3208: recordSolve returns before the solved map (13360) and pzNextInTier (5970) takes the first unsolved one; gate 500 pins it (TC-PZ17g). His answer speaks of "opening a solved puzzle"; this one is not solved. Mend: let that solve enter the solved map, with no XP, streak or step.

**puzzles-6 (Brilliant drill, P2, same lines in #556, OPEN).** After he has played on from a brilliant move and jumps to another card by the count box, the next brilliant he finds carries no "!!" and no "Brilliant". By the lines, once the verdict was "loses", it is marked "??" (Blunder).
TRIED for the missing mark (t6.js, stand-in engine, t6-run1.out). The "??" is REASONED: pzOn is not cleared by the chooser (20234), Back or a new run, and _drillLost (15295) reads it. Mend: setPzOn(null) in loadExternal.

**puzzles-7 (DR8, P2, OPEN).** The last words congratulate him for a card he did not find.
(a) One card, Show move, the shown move played, Next: "That was the only card: you found it." with the popper. TRIED (h16.js). DR7's own test says of the same card that it "was not answered".
(b) Solve a card under All, tap a type with one other card, pass it: fixed counts every card solved in the visit (15275), so it reads "you found it" for the passed one. REASONED.
(c) With the end card up the board still takes the move: it is saved as answered, no word is said, and the card goes on reading "not this time". TRIED (t2.js).
Mend: count only the cards of drillPlayRef that were solved without Show, and refuse moves while the end card is up.

**puzzles-11 (P2, also in #556 by the lines, OPEN).** Show move, Next, Previous, then the shown move: a full "Solved!" and the rank step that Show is meant to cost. TRIED on r8 (t3.js). Leaving the puzzle forgets pzShownRef (11503).

**puzzles-8 (PZ15, P2, OPEN).** On a phone under 700 tall the second hint contradicts itself: "Mate in 2 · Easy: There is mate in one." The motif is written before every hint (20075). COUNTED: 155 later hints on 116 puzzles, 18 of them in the first tier (hints.js). Not seen on a screen. Mend: the motif before the first move's hint only.

**puzzles-13 (PZ15, P2, same words in #556, OPEN).** On 53 puzzles the first hint says "Find the forcing move: a check, capture, or strong threat" and the answer is neither a check nor a capture. 23 of them deny it in the same sentence: puzzle 99, answer a5: "... or strong threat. (Quiet move)"; puzzle 155, answer Kf5: "(Zugzwang)". 7 of the 53 are in the first tier. COUNTED (forcing.js, forcing2.js). Mend: words by the answer's own kind, as PZ19 does for the others.

**puzzles-10 (LY24, P2, OPEN).** Online puzzles has no white title: its top row reads "🌐 Lichess · ✓ 0 solved" between Back and the menu. TRIED for the words (t2.js), 20182.

**puzzles-12 (standing rule, P2, OPEN).** The drill's bar counts from his side, not White's: on a Black card a won position reads plus (_ps, 20164). REASONED. RV47 changed Review only; if the drill is meant to differ, it needs his word.

**puzzles-9 (PZ15, P2, also in #556, MENDED by PZ19).** On 60 of the 876 generated puzzles the first hint sent him to another piece ("Your pawn on f4 is attacked ... Look after it.", answer Qe8+). COUNTED (first.js).

## 2. Claims that are not true, or hold in one setting only
- US-R306: "no hint names ... a mate that is nearer than it says" is false on 155 hints on a short phone (8). Gate 495 tests the function, and on the small phone only puzzles whose motif is no mate length.
- US-R294: "I am only congratulated when I found something" is false (7a).
- LY24 and gate 378, "one header on every screen": Online puzzles is not among the screens it reads (10).

## 3. The state each job's own test does not cover
PZ4 leaving after a step back · PZ9 nothing found · PZ10 a long streak in the count box · PZ11 a drill card or the Daily up when the review lands · PZ12 the rank card over a finish still playing · PZ13 the Online puzzles screen · PZ14 tiers 2 to 7 on the screen · PZ15 a "Mate in N" motif on a short phone, a tap in the 0.45 s · TS3 sideways at 125 percent · TS4 Strategy at 125 percent · TS5 a hint or a miss open at 125 percent · TS6 the follow-up's bubble at 125 percent · TS7 left on Strategy with the kept motif solved · TS8 nothing found · DR2 nothing found · DR6 a count of 100 or more · DR7 the type row and the end of a filtered run · DR8 Show, the type row, a move under the end card · LY24 Online puzzles · LY25 a long streak and a high tier together · LY26 every way out of the end card but its own.

## 4. Checked and found right
DR7's schedule by my own walk with the shipped functions, New York and Auckland clocks: 23:59 and 00:01, both clock changes, a year ahead, twice in one sitting, wrong then right, Show, two phones. The due number is one function on Review, on the coach's plan and in the drill. Kept places: past the end, solved ahead, the last motif. No hint left on the next puzzle, or after Back and in again. Kept game untouched by puzzles-5. DR2: the four names are gone. PZ19's "62 of the 890" agrees with my own count.

## 5. Not settled
- LAYOUT: NOT MEASURED BY ME. No browser run of mine got a turn, so I cannot say whether a row or a bubble is cut or covered at 320x568, 360x640, sideways or at larger text. You asked me to think hardest about that; it is open. I found no output of gates 177 and 178 over the merged tree either.
- Larger text reaches the app as page zoom only, and 125 percent is his ceiling (gate 177's header), so 150 to 200 percent was not a state to break.
- Merged after my tree: PZ17, PZ18 and PZ19 read by their diffs only. DR9, DR10, TS9, TS10 and PZ16 not read, so a line of section 3 may be covered by them now.
- Read but not driven: PZ4, PZ9, PZ10, TS3, TS4, TS6, TS8, LY25, DR6. Skimmed: the tests and pairs files. Not looked at: an iPad or a computer, storage full, two signed-in devices beyond the merge function.
- Random taps: 155 steps over two seeds, no error page. That is a small number.
