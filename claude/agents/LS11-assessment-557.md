# LS11 assessment: what a player meets in the endgame lessons today

Build #557, batch 18, seat B9. Job `jobs/bench-lesson-one-format-two-content-types-2026-09-28` (LS11).
Route (`orchestratorRoute_2026_12_20`): first read what LS5 (batch 17) already changed in the lesson format; if LS5 covers
this cause, LS11 closes with LS5's look; otherwise build to his one-first answer.

## The answer

Everything inside Kunal's one-first answer is built, and was measured working on the run head.

- His answer (Decision Desk, 11 Oct 2026) was to rebuild ONE lesson, Two Bishops Mate, with a defender that chooses its own
  moves, and to judge it before anything spreads.
- On b0ff3117 all five things the finding named hold for that lesson. The table is below.
- Nothing was built for LS11 in this batch. No app file changed.
- LS11 closes with LS5's look (the lead's ruling, 23 Dec 2026).

Ten other technique lessons still play one fixed line. That is outside his answer and is his call. The drafted question is
at the end of this note.

One acceptance item of his card is not built: "a before and after gallery card". The Preview gallery's ask-card list in
chess.jsx on b0ff3117 holds 31 cards and none names this lesson (read from the source, not opened in the browser). The
lead's ruling (23 Dec): no card from this seat; the next one-press set (QA47) carries it, Two Bishops Mate with the
defender choosing beside a scripted technique lesson. The pictures committed with this note are for the question.

## What was measured, and on what

| | |
|---|---|
| tree | b0ff3117, the lead's head |
| bundle | a trial build of that tree (`CT_OUT`): md5 `0b101929d23f`, stamp `#557 - 2026-12-23 03:04 ET`, from chess.jsx `90b6edc098ae`; lessons.js `29898375a9bf` served from the same tree |
| browser | headless Chromium 158.0.8127.88, playwright 1.63.0, through `gates/lib.js` |
| screen | 375x761 with insets 51,31 (`kunal761`, his phone) |
| view | the probe: the player's (developer tools off). The gates: the harness default (developer tools on) |
| engine | the harness's repeatable setting (`ct_engdet`: a node count on a cleared table), as the gates run it |

Gates run whole on the same trial bundle:

| gate | result |
|---|---|
| `84-lesson-free-defender` | `GATE: 103 pass, 0 fail` (375x761, 320x568, 390x844) |
| `48-lesson-flow` | `LESSON-FLOW: 328 pass, 0 fail` (14 sizes) |
| `156-lesson-stages` | `GATE: 81 pass, 0 fail` (375x761) |

The probe is `claude/agents/probes/557-ls11-lesson-probe.js`, with its log beside it (`557-ls11-probe-1.log`). It is not a
gate and asserts nothing: it walks a lesson and prints what the screen shows. How it reads each of the five things:

1. **The defender's replies** are read from the board (the piece on each square) after every move, and compared with the
   lesson's script.
2. **One first move that is not the book's** is first scored by the probe's own engine (a separate Stockfish worker in the
   page, 1.5 million nodes), then tapped on the board. Kept means the board moved and a reply came. Refused means the board
   did not move.
3. **The progress indicator** is the practice prompt's text and the strip under the board (`lesson-progress`).
4. **The hint** is the squares painted in the hint colour with Hints on: at move 1, and, where the defender chooses, at
   every move of a run that follows the hint to mate.
5. **Complete!** is the finish card (`lesson-finish`), its buttons, and the lesson that Next lesson opens.

The commands, each run from the tree's root, one at a time, through the run limiter (`<S>` is the seat's scratch folder):

```
CT_OUT=<S>/base-b0ff3117.js bash gates/build.sh '#557'
CT_APP=<S>/base-b0ff3117.js node gates/regress/84-lesson-free-defender.js
CT_APP=<S>/base-b0ff3117.js node gates/regress/48-lesson-flow.js
CT_APP=<S>/base-b0ff3117.js node gates/regress/156-lesson-stages.js
CT_APP=<S>/base-b0ff3117.js node claude/agents/probes/557-ls11-lesson-probe.js 2b,rn,an,kr
node claude/agents/probes/557-ls11-box-on-book.js
node claude/agents/probes/557-ls11-first-move-look.js 12000000
```

The three gate logs are in the seat's scratch folder (`<S>/out/g84-base-0b101929d23f.txt`, `g48-base-0b101929d23f.txt`,
`g156-base-0b101929d23f.txt`), not in this tree: the run's suite gates the landing head again.

The probe's log ends `FAIL HARNESS: this gate ran 1 assertion(s) and exited (code 0) without reaching done()` and exit 1.
That is the harness's guard against a gate that stops early. The probe is not a gate: it ended on its own `PROBE DONE`
line, with `process.exit(0)` and no call to the harness's `done()`. Nothing it measured failed. The script committed is the
one that ran; two lines differ from the scratch copy (how it finds the tree, and where its JSON lines go by default).

## The five things

| | Two Bishops Mate | the other technique lessons |
|---|---|---|
| 1. The defender chooses | **Done** (#549 `8652829e`; kept by LS5 `650f04d7`). The engine picks the king's reply. | **Done for two**, by LS5: King & Rook Mate (`92ac3d4c`) and Queen Mate: the Box Method (`68b829ca`), against a lone king that picks its own reply with no engine. **Not done for the other ten: out of scope by his one-first answer.** |
| 2. A move that makes progress is accepted | **Done** (#549 the net test; #555 the second look; LS5 the stage layer). | **Done for the same two**, by LS5's stage tests. **Not done for the other ten: out of scope.** A move that is not the book's is refused (measured on Rook & Knight Mate, and on King & Queen Mate by gate 156 TC-LS-074; a different checkmate is the one exception, by the source, not measured here). |
| 3. A progress indicator | **Done**: "· move n" (#549), and LS5's stage line when a stage opens and closes. No line-length strip, by the #549 default. | **Done** in each lesson walked (#547 item 142, `f535fac6`): "· 1 of 10" and a strip under the board. |
| 4. The hint draws something | **Done**: the book move on the book line, the engine's move off it. | **Done** in each lesson walked: the book move's two squares, and in the scripted ones the hint in words (#548 item 22 `8d27e2cf`; #550 `f8fb292d`). |
| 5. Complete! goes somewhere | **Done** (#555 `5d73f82a`): a finish card with Practice again and Next lesson. | **Done** in each lesson walked: the same card. |

"Each lesson walked" is Rook & Knight Mate, Anastasia's Mate and King & Rook Mate (the probe). Gate 48 adds the Italian
Game for the count, the strip and the hint. The count, the hint and the finish card are drawn by code every lesson
shares, but only these were measured.

"The other ten" are King & Queen Mate, Two-Rook Checkmate, Rook & Knight Mate, Bishop & Knight Mate, King & Pawn: the 6th
Rank, Square of the Pawn, Lucena Position, Philidor Position (the draw), Queen vs Pawn (on the 7th) and Rook vs Pawn. With
Two Bishops Mate and King & Rook Mate they are the twelve technique lessons his Desk card counted.

## His card's acceptance, line by line

The acceptance is quoted from the one-first card (`START_HERE_2026_10_12_ONE_FIRST` on the job).

| the card asked for | holds on b0ff3117? | measured by |
|---|---|---|
| "Start from the approved position 8/8/4k3/8/3BK3/8/4B3/8" | yes | probe: before the first move the board has pieces on exactly e6, d4, e4 and e2, and picture `ls11-1` shows the black king, a bishop, the white king and a bishop there |
| "the defender's reply is not read from a script" | yes | gate 84 TC-LS-055 and TC-LS-077, at 375x761, 320x568 and 390x844 |
| "a run where the king goes the other way still ends in checkmate" | yes | gate 84 TC-LS-055 at the three sizes: off the book from move 1, mate at ply 29, no move refused; probe: a 14-move run to Bb7# |
| "accept any move that keeps the mating net, refuse one that releases it or stalemates" | yes | gate 84 TC-LS-054 (in node: stalemate, a piece left for the king, the slack) and TC-LS-056 (in the app: Bf6 and the loosening Kc5 refused, the board unmoved); probe: 1.Bc4+ kept |
| "completion and banking" | yes | a mate at any length completes the run and a hint-free run banks the day: gate 84 (15 white moves), probe (14) |
| "the pins in gates/regress/48-lesson-flow.js hold ... no page scroll" | yes, at the values his later layout answers set | gate 84 TC-LS-055's pin lines before the first move, after the first exchange and at the mate, at the three sizes: board top 226.4 (144.1 at 320x568), the practice board the demo board's width, buttons 44, no page scroll |
| "no other lesson changes" | yes for #549. Since then King & Rook Mate changed on his Desk 194 pick | gate 84 TC-LS-054; gate 156 TC-LS-070 and TC-LS-074 |
| "a before and after gallery card" | **not built** | see The answer: the lead's ruling puts it in QA47's one-press set |

## Two Bishops Mate, measured at 375x761

**1. The defender chooses.**
- Probe: after 1.Bc4+ the board shows the king on d6. The script's reply at that ply is Kd7.
- Probe: in a 14-move run the king's replies were Kd6, Ke7, Kd7, Ke7, Ke8, Kd8, Kc8, Kb8, Ka8, Kb8, Ka8, Kb8, Ka8.
- Gate 84 TC-LS-055, at each of the three sizes: "the defender's replies are its own - 12 of 14 differ from the script's move
  at that ply".
- Gate 84 TC-LS-077, at each size: all 13 king replies are the ones the gate's copy of the app's own search returned, so
  they are the engine's.

**2. A move that makes progress is accepted.**
- Probe: 1.Bc4+ is not the book move (the book plays 1.Be5). It was kept: "✓ Bc4+: the king answers Kd6. · move 2".
- The probe's own engine scores the position after 1.Bc4+ as mate in 12, and after the book's 1.Be5 as mate in 11.
- Gate 84 TC-LS-056: Bf6 (the king takes the bishop) is refused and the board does not move. A move that loosens the net
  (Kc5, mate in 4 to none seen) is refused: "✗ Kc5 lets the king out of the net: after Kc7 the mate is further away now."
- Gate 84 TC-LS-055: a game that left the book on move 1 ends in checkmate at ply 29 with no move refused, and banks the
  day, at each of the three sizes.

**3. A progress indicator.**
- Before the first move: "Stage 1 of 2 · Into the corner: herd the king into a corner, until every square it can reach is on
  the edge within two squares of one corner. · move 1" (picture `ls11-1`).
- After each move the count goes up: "✓ Bc4+: the king answers Kd6. · move 2" (picture `ls11-2`).
- When the stage closes: "✓ Ba6+: the king answers Kb8. Stage 1 done. Stage 2 of 2 · Mate in the corner: checkmate it
  there. · move 9".
- No strip is drawn under the board in this lesson (`lesson-progress` absent). The #549 amber record chose that, because the
  length is not fixed.
- Between the stage's opening line and its closing line, only "move n" is on screen. The stage's name is not.

**4. The hint draws something.**
- At move 1, Hints on: d4 and e5 are painted, the book move 1.Be5. Hints off: nothing is painted.
- Off the book (after 1.Bc4+ Kd6), Hints on: a move was painted at each of the next 13 moves, 13 of 13 (picture `ls11-4`).
  Each was a legal move. Playing them ended in 14.Bb7#. None of the 13 was refused.
- The hint is squares only in this lesson. The scripted lessons also show the hint in words.

**5. Complete! goes somewhere.**
- After a run with no hint: the note reads "🎉 Bb7# is checkmate! That's the Two Bishops Mate. Flawless · Learned ✓ and day 1
  of 10 toward Mastered." A LEARNED card shows first, with Keep going. Then the finish card: 359x94 under the board (its top at 608.9; the
  board ends at 600.9), with Practice again (140x48), Next lesson (138x48) and a close (44x48) (picture `ls11-5`).
- The board does not move: 375 wide at left 0, top 225.9, before the first move and with the card up.
- Next lesson opens Smothered Mate ("Lesson 5 of 21").
- The hint-free run banked the day (`ct_learnprog`: one day). It replayed the hinted run's fourteen white moves, and the
  king gave the same thirteen replies.
- After a run with hints on: the note says why no day was banked ("Hints were on during this run, so it doesn’t bank a day.
  Play it with 💡 off to bank one."). The row offers "Bank it: play again with hints off", and the Previous and Next lesson
  buttons are under it. The finish card is not shown in that case (picture `ls11-6`).

## The other lessons walked, at 375x761

### Rook & Knight Mate (a technique lesson, still one fixed line)

- 1 and 2: 1.Rh6+ was refused: "✗ Rh6+ isn't the line. Try again. (Tap 💡 Hint to see it.) · 1 of 10" (picture `ls11-3`).
  The board did not move. The probe's own engine scores the position after 1.Rh6+ as mate in 7, the same as after the
  book's 1.Ne5.
- 1: all nine replies were the script's, in each of two runs (Kd6, Ke7, Kf6, Ke6, Ke7, Kf8, Kg8, Kh7, Kh6).
- 3: "Your move (White) · 1 of 10", then "2 of 10 · ✓ Ne5, correct: ...". The strip is 367x4 under the board and fills 0%,
  11%, 21% ... 95%, 100%.
- 4: Hints on paints e5 and f3 (the book's 1.Ne5), with the hint in words and "Hints are on, so this run won’t bank a day."
- 5: the finish card, same size and buttons. Next lesson opens Lucena Position ("Lesson 10 of 21"). The flawless run banked
  the day.

### Anastasia's Mate (a pattern mate, where a fixed line is the content)

- 1 and 2: 1.Nxf8 was refused ("isn't the line"). The probe's engine scores it as mate in 3; the book's 1.Ne7+ is mate in 2.
  Both replies were the script's, in each of two runs.
- 3: "· 1 of 3", strip 0%, 40%, 80%, 100%.
- 4: Hints on paints e7 and g6 (1.Ne7+), with the hint in words.
- 5: the finish card. Next lesson opens Boden's Mate ("Lesson 13 of 21").

### King & Rook Mate (LS5's stage lesson, Desk 194 B)

- 1 and 2: 1.Ra5 is not the book move (the book plays 1.Ra6+). It was kept: "✓ Ra5: the king answers Kd6. Its box: 21
  squares. · move 2". The probe's engine: mate in 11 after it, mate in 10 after the book's move.
- 3: "Stage 1 of 2 · Cut it off: ... · move 1"; later "Stage 1 done. Stage 2 of 2 · Mate on the edge: checkmate it there."
  No strip.
- 4: Hints on at move 1 paints a1 and a6 (1.Ra6+). Off the book a move was painted at each of the next 9 moves, 9 of 9, and
  playing them ended in 10.Ra6#.
- 5: the finish card after the hint-free run. Next lesson opens Two Bishops Mate ("Lesson 4 of 21"). The day was banked.

### Queen Mate: the Box Method (LS5's worked example) and King & Queen Mate (scripted), from gate 156

The probe did not walk these two. Gate 156's lines on the same trial bundle:

- TC-LS-072, the Box Method: "the non-book 2.Ke2 (the book plays Kd2) is ACCEPTED and the king answers"; "the lone king
  answers every move with a legal move of its own (Kc5 Kd6 Kc5 Kc6 Kb5 Ka5 Ka4)"; the note closes stage 1 and opens stage 2;
  the run mates and banks the day.
- TC-LS-073, the Box Method: "off the book (2.Ke2 Kd6) the hint paints the stage's move Kd3 (e2, d3), which keeps the box at
  12 and brings the king".
- TC-LS-074, King & Queen Mate: "still refuses a safe move that is not its line (Qd3, guarded by the king) and the board
  does not move"; its prompt reads "Your move (White) · 1 of 5 Using 💡 means this run won’t bank a day."
- TC-LS-070: "exactly 3 lessons carry stages, and they are "Queen Mate: the Box Method" and "King & Rook Mate" and "Two
  Bishops Mate" - no other lesson changes format".

## Who built what

**The #549 build (LS11's own, `8652829e`, shipped 7 Nov 2026).** Two Bishops Mate only: `defender:"free"` in lessons.js; the
engine's reply; the net test (`freeSyncVerdict`, `freeNetVerdict`); a mate at any length completes and banks; "move n" in
place of "n of m"; the hint from the book, then from the engine. Gate 84. #555 added the second look before a refusal
(`freeJudge`, gate 349).

**LS5 (`jobs/lessons-teach-the-finish-not-the-method-2026-09-24`).**
- #550: the stage lesson (`16e5a75d`) and one worked example, Queen Mate: the Box Method (`68b829ca`), a new lesson, last
  in Endgames. A lone king that picks its own reply (no engine); each move judged by the open stage's test; a refusal says
  why and plays the king's way out.
- Batch 17 (#556), on his pick B on Desk 194 (the option read "yes, the mates first: King and Rook Mate and Two Bishops
  Mate next, and the king and pawn lessons after you have seen those"; he accepted the recommendations in chat, 15 Dec)
  and his pick B on Desk 195:
  - King & Rook Mate as stages, with a failure line (`92ac3d4c`).
  - Two Bishops Mate as stages, in place, the engine defender kept, with the failure line "Stalemate in the corner"
    (`650f04d7`).
  - The Box Method's failure line (`d9ce0aea`), and a box that grows by at most 2 accepted with a note (`00904ec6`).
- Gate 156.

**Sibling jobs, for every lesson.** The "n of m" count and strip (#547 item 142, `f535fac6`). The hint's closing words and
the clean run after a hint switched off (#548 item 22, `8d27e2cf`), and the hint in words (#550, `f8fb292d`). The finish
card (#555, `5d73f82a`). The Previous and Next lesson row (#554 `03235ab9`, moved under the board by batch 18's LS14).

So, of the five things: 1 and 2 are covered for Two Bishops Mate by #549, and for King & Rook Mate and the Box Method by
LS5. LS5 also gave Two Bishops Mate its stage line (part of 3). The rest of 3, and 4 and 5, came from the sibling jobs and
hold in every lesson walked.

Lessons with a defender that chooses today, read from lessons.js on b0ff3117 and checked on the trial by gate 84 TC-LS-054
("Two Bishops Mate is the one lesson with a free defender, and no other lesson changes format") and gate 156 TC-LS-070
(the three lessons with stages, quoted above):

| lesson | how the defender chooses | how a move is judged |
|---|---|---|
| Two Bishops Mate | the engine | the engine's mate distance (the net), in two stages |
| King & Rook Mate | a lone king heading for the centre, no engine | the king's box, in two stages |
| Queen Mate: the Box Method | the same lone king | the king's box, in two stages |

## Would the box rule fit the mates that are still scripted?

Measured in node with the app's own `stageBox` (chess.jsx `90b6edc098ae`), on each lesson's book line: the size of the lone
king's box before and after every white book move. A book move after which the box is bigger would be refused by the box
rule. Script `claude/agents/probes/557-ls11-box-on-book.js`, output `557-ls11-box-on-book.log`.

| lesson | white book moves | moves that grow the box |
|---|---|---|
| King & Rook Mate (stages today) | 14 | 0 |
| Queen Mate: the Box Method (stages today) | 7 | 0 |
| Two-Rook Checkmate | 4 | 0 |
| King & Queen Mate | 5 | 2 (Qd8 16 to 18, Qd7+ 5 to 18) |
| Rook & Knight Mate | 10 | 2 (Ne5 33 to 34, Kf6 8 to 26) |
| Bishop & Knight Mate | 16 | 2 (Ne6 41 to 42, Kf5 42 to 43); the box stays near 40 until five moves from the end |
| Two Bishops Mate (engine test today) | 12 | 2 (Be5 25 to 36, Bg3 35 to 38) |

So Two-Rook Checkmate's line fits the box rule as it stands. King & Queen Mate's own line does not, and the Box Method
lesson already teaches that mate in stages. The two knight mates would need the engine's test, as the two bishops did. This
is the basis for the cost estimates in the question below.

## What was not measured

- His phone. Every number here is from headless Chromium. On a phone the engine is timed, not repeatable.
- The sideways layout. Seat B5 is working in it.
- Sizes other than 375x761, beyond what gates 84 and 48 assert at theirs.
- Eight of the ten scripted technique lessons were walked by nothing here: Two-Rook Checkmate, Bishop & Knight Mate, King &
  Pawn: the 6th Rank, Square of the Pawn, Lucena Position, Philidor Position, Queen vs Pawn and Rook vs Pawn. They carry no
  `defender` and no `stages` field in lessons.js (gates 84 and 156 check that on the trial), so they take the same practice
  path as Rook & Knight Mate (walked by the probe) and King & Queen Mate (gate 156).
- Queen Mate: the Box Method was not walked by the probe. Gate 156 is its measurement.
- Whether the box rule or the engine's test would feel right in Rook & Knight Mate or Bishop & Knight Mate. Only their book
  lines were measured against the box.

## Found on the way (not built)

1. **The stage lessons do not say what a hint costs before the first move.** His Desk answer "warn-first" (11 Oct) put one
   line there: in a scripted lesson the prompt before the first move ends "Using 💡 means this run won’t bank a day.", and
   with Hints on, "Hints are on, so this run won’t bank a day." (gate 48 TC-LS-037, on the Italian Game at 375x730 and
   320x568; measured here on Rook & Knight Mate and Anastasia's Mate at 375x761). In Two Bishops Mate and King & Rook Mate
   that line is not on screen before the first move, with Hints off or on. The stage's opening line is there instead. The
   run still says so at the mate and offers Bank it. Pictures
   `ls11-b-two-bishops-hints-on-no-cost-line-kunal761.png` against `ls11-b-rook-knight-hints-on-cost-line-kunal761.png`.
   Reading the source, not a measurement: `_lnOverlay` shows the cost line only while the note is empty, and a stage lesson
   opens with its stage line. Not touched: the lead noted it as a new-job candidate, and the text is in the note bubble
   where other seats are working. On the Box Method the probe did not look, but gate 156's own readings show the same with
   Hints off: TC-LS-072 reads its opening prompt as "Stage 1 of 2 · Box it in: drive the king to the edge, until every
   square it can reach is on the edge of the board. · move 1", while TC-LS-074 reads King & Queen Mate's as "Your move
   (White) · 1 of 5 Using 💡 means this run won’t bank a day."
2. **Two Bishops Mate's first note says "(Bc4+ mates faster here; the wall is the method to learn.)", and a deeper search
   says the opposite.** The app's own engine build, in node, 12 million nodes a position
   (`claude/agents/probes/557-ls11-first-move-look.js`, output beside it):
   - from the start position its best move is the book's 1.Be5, mate in 12 (depth 67);
   - after 1.Be5 Black is mated in 11 (depth 71);
   - after 1.Bc4+ Black is mated in 12 (depth 70). So 1.Bc4+ is one move slower than 1.Be5, not faster.
   The probe's own 1.5-million-node look in the page read the same two numbers (11 and 12). The note's claim came from
   #550's chess-correctness pass (`6c3914c7`; CHS-14 in `docs/chess-correctness-2026-11-12`: "Two bishops: 1.Bc4 is mate in
   16, after 1.Be5 no mate is seen at depth 22 if Black plays best. Depth 22."). Gate 136 TC-R212o certifies it the same
   way: its line in the #556 suite log reads "1.Be5 is not the quickest mate, and the first note names the quicker move,
   which the engine confirms (Bc4+ M15 against Be5 647 at depth 22)". At depth 22 the engine does not yet see the mate
   after 1.Be5, and the gate reads "no mate seen" as "slower". A mate distance from a search is an upper bound, and the
   public tablebase cannot be asked from this container (the proxy refuses tablebase.lichess.ovh), so this is a strong
   reading, not a proof. The same sentence opens the failure line's notes.
   Lesson text and a gate's assertion; not touched.
3. **Two observations for his look, not defects.** Between a stage's opening line and its closing line the stage's name is
   not on screen, only "move n". And the hint in the three stage lessons is squares only; the scripted lessons also give
   it in words.
4. **A stale line in LS5's judging question.** `claude/agents/ls5-q/ls5-question.md` says "The MEDIUM Two Bishops example
   is not built." The engine-defended Two Bishops Mate shipped in #549 (7 Nov) and is what gate 84 measures. If that text
   is reused for his look, that line is wrong.
5. **The job record's counts have moved.** `theCountsBehindIt` says 170 lessons and 20 in Endgames & Theory. On b0ff3117
   lessons.js holds 166 (65 openings, 16 endgames, 85 more), and 21 carry the Endgames & Theory category; the lesson row
   on screen reads "Lesson 4 of 21". The Box Method is the twenty-first.

## The question for Kunal (draft, for a run question)

**Endgame lessons: you asked to judge one with a defender that chooses. Should the rest get it?**

On 11 Oct you answered "one first": rebuild one lesson, Two Bishops Mate, with a defender that chooses its own moves, and
judge it before anything spreads. It is built and in the app. This is the question that answer set up.

What is in the app today (measured at 375x761 on this build):

- Three lessons have a defender that chooses. In Two Bishops Mate the engine picks the king's moves. In King & Rook Mate and
  Queen Mate: the Box Method a lone king picks its own moves, with no engine.
- King & Rook Mate and Two Bishops Mate are taught in stages since your pick B on Desk 194 (the mates first: those two next,
  and the king and pawn lessons after you have seen those). You have not been asked about them since.
- In those three, a good move that is not the book's is accepted. Picture 2: Two Bishops Mate keeps 1.Bc4+ and the king
  answers Kd6.
- The other ten technique lessons still play one fixed line. Picture 3: Rook & Knight Mate refuses 1.Rh6+ ("isn't the
  line"). The engine scores 1.Rh6+ as mate in 7, the same as the book's 1.Ne5.
- Picture 1 is Two Bishops' "Stage 1 of 2" line. Picture 5 is its finish card, with Next lesson.

| picture | what it shows |
|---|---|
| `claude/agents/shots/ls11-1-two-bishops-stage-1-of-2-kunal761.png` | Two Bishops Mate, practice before the first move: the stage line |
| `claude/agents/shots/ls11-2-two-bishops-keeps-Bc4-kunal761.png` | Two Bishops Mate keeps 1.Bc4+; the king answers Kd6 |
| `claude/agents/shots/ls11-3-rook-knight-refuses-Rh6-kunal761.png` | Rook & Knight Mate refuses 1.Rh6+ |
| `claude/agents/shots/ls11-4-two-bishops-hint-off-the-book-kunal761.png` | Two Bishops Mate off the book, Hints on: the engine's move painted |
| `claude/agents/shots/ls11-5-two-bishops-finish-card-kunal761.png` | Two Bishops Mate at the mate: the finish card |

To try it on your phone: Discover, Endgames, Two Bishops Mate (lesson 4 of 21). Press Now I'll try it and play 1.Bc4+
instead of the book's 1.Be5. Then Rook & Knight Mate (lesson 9 of 21), and play 1.Rh6+.

The options:

- **A. The four mates next.** King & Queen Mate, Two-Rook Checkmate, Rook & Knight Mate and Bishop & Knight Mate, one at a
  time, each with its own test. The defender is a lone king in all four, so what is built fits. Estimate: 7 to 10 hours of
  building in all. Two-Rook is about an hour. King & Queen is about an hour too, though the Box Method lesson already
  teaches that mate this way. The two knight mates are 2 to 4 hours each: they need the engine's test, as the two bishops
  did.
- **B. All ten.** The four mates, then the six pawn and rook endings: King & Pawn: the 6th Rank, Square of the Pawn, Lucena,
  Philidor, Queen vs Pawn and Rook vs Pawn. Those six need two things that do not exist yet: a test for "this move keeps
  the win" (the draw, in Philidor) where there is no forced mate to count, and a way to end a run that does not end in
  mate (a pawn queened, a pawn won, a draw held). Estimate: 20 to 25 hours in all. The first pawn ending would be a trial
  for you to judge, as Two Bishops was.
- **C. Stay on the three.** Nothing more is built. The other ten keep one fixed line and keep refusing good moves that are
  not the book's.
- **D. Take it back.** The three go back to one fixed line. About 2 hours, with their tests. Only if you tried them and
  prefer the old way.

My lean: **A**. It finishes the family the parts were built for, it keeps to "the mates first", and the six pawn and rook
endings need a design you have not seen.

The estimates are this seat's, not measured. Their basis: on 15 Dec LS5 converted King & Rook Mate in under an hour (its
work log reads 07:10Z to 07:34Z) and committed Two Bishops Mate's stages an hour after the ruling that started them, each
with its test; the first free-defender build (#549) was planned at 3 to 5 hours (`secondPassPlan_549`); and the box-rule
table above shows which book lines fit the rule as they stand.

Not checked: your phone. The pictures are from Chromium at your screen size. On a phone the engine is timed.
