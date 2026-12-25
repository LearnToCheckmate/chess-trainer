# Chess Trainer user stories

> **Ids here are the REPO suite.** `TC-Rnn` and `US-Rnn` in this file mean the gate-executed Review
> suite and nothing else. A different 30-story / 31-case suite in the claude.ai project uses the same prefix for
> different cases, so a bare "TC-R05" is ambiguous outside this file. See `claude/stories/README.md`, the id-space
> register, before quoting an id anywhere else.

Kunal's testing charter (2026-09-12 19:39 ET): spec and test the whole app screen by screen, in the order
Review, Play, Lesson, Puzzles, Home/Discover, Menu, then the never-tested areas. Nothing is written here that
is not executed in the same pass: every story names the test cases that check it (claude/stories/TEST-CASES.md)
and every test case names the gate that runs it (gates/regress/*.js, run by gates/gates.sh on every build).
A screen counts toward the charter's coverage number only when its stories are all written AND all executed.

Story ids are permanent. A story is never deleted; when the product changes, the story is amended with a
dated note. Acceptance criteria are things a harness can measure or a recording can show.

Status line per screen: `specced <date> · executed <build> · coverage counted: yes/no`.

### THE GEOMETRY SETS, NAMED ONCE
*Added 2026-10-03 from jobs/supported-geometry-names-two-different-sets-2026-09-28. The phrase "supported
geometry" occurred twice in this file and resolved to two different sets that share three members, so no clause
using it could be decided. Both sets are named here and every clause below says which one it means. Re-measured
from the gate sources at main f3ae36a, not read from prose [R18].*

- **THE DRILL SEVEN** - `gates/regress/51-drill-explain-why.js`'s `ALLGEOS`, and the same seven in
  `gates/lib.js`'s `TA7`:
  **320x568, 360x640, 375x667, 375x761, 390x844, 414x896, 440x956.** 375x761 is his phone with its insets (`kunal761`,
  51 top and 31 bottom); the other six carry none. This is the set `prompts/test-authoring` names, and gate 51 and that
  lane document call it **TA-7** - one set, two names, the same seven members (reconciled at #545). Until batch 18
  (build #557, QA33) the phone member was 375x730; `gates/measure-drill-verdict-reserve.js:51` and
  `gates/regress/57-pz-solved-explanation.js:55` (`G7`) still carry that older seven, with 375x730, and are NOT this
  set until each moves with its own re-measure. The harness default 375x679 (`kunal`) is NOT one of them. `gates/audit/geometry-sets.sh` (TC-SUITE-253)
  holds THE DRILL SEVEN equal to gate 51's ALLGEOS and THE LESSON THREE equal to gate 48's GEOS.
- **THE LESSON THREE** - `gates/regress/48-lesson-flow.js:424` (`GEOS`), resolved through `gates/lib.js:34`:
  **320x568 (`se`), 375x761 (`kunal761`), 390x844 (`390`)**, with a separate short-and-wide column in that
  gate's block D (320x520, 375x520, 320x540, 390x568) that is NOT part of the three and is pinned per point.

**Intersection: 3 members (320x568, 375x761, 390x844).** A clause that names neither set names nothing.

**BOTH SETS NAME 375x761, THE DEVICE, AND 375x730 IS IN NEITHER [batch 18, build #557, QA33; #545, item (55); #549, item (110);
jobs/registers-canonise-375x730-after-r19-settled-761-2026-10-06].** prompts/common R19 settled the device on 2026-10-03:
his layout viewport is **375x761** (his own 2026-09-14 diagnostics: vw 375, vh 761, boardPx 349.04), and the figure 730
is wrong as a statement about the device. From #545 to #556 both sets carried 375x730, the gates' superseded column,
because gates 51 and 48 still drove `kunal730` and this section said a member moves only with its gate. At #557 both
gates moved: gate 51's ALLGEOS and gate 48's GEOS visit `kunal761` (375x761 with insets 51,31) where they visited
`kunal730`, gates/lib.js's `TA7` moved with gate 51, and the set lines above moved in the same commit, so the register
and the suite still agree about what a set means. Gate 48's two pins at that member were RE-MEASURED there rather than
copied (board top 225.9, note box 132.4). So **naming either set now names his phone**, and a clause whose subject is
the device still names **375x761** (`GEOS.kunal761`) explicitly beside the set, which costs nothing and survives a
later change to a set. `kunal730` stays in gates/lib.js GEOS as a column, because other gates still pin numbers
measured there; it is not a member of either set.

**THE ORDERING WAS DECIDED, AND THE REGISTERS FOLLOWED IT [#549, item (110)].** The orchestrator ruled on 2026-11-04
(decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-2026-11-04, on Kunal's word of that
evening): the gates/lib.js sweep first, the registers second; canonise 375x761 as the device; a literal outside both
sets that is a legitimate column stays, named as such. The sweep landed at #549 item (23): gates/lib.js labels
`kunal730` "superseded by R19" and `kunal761` the device. The registers followed at #549 item (110): every line of
USER-STORIES.md and TEST-CASES.md that called 375x730 the device now names it the gates' superseded column, which
`gates/audit/r19-phone-geometry.sh` A1 reads. The set members followed at #557, gate by gate, with the set lines here
in the same commit as their gates, so the register and the suite never disagree about what a set means.

**A NUMBER THE RAISING JOB CARRIED IS WITHDRAWN HERE [R18], in the clause that inherits it.** The job measured
gate 48 as a SEVEN-member set at 2026-09-28 ("320x568, 375x568, 375x730, 390x844, 375x520, 320x520, 320x540",
cited to :647-650). At f3ae36a that gate's `GEOS` is a THREE-member list at :424, and the short points live in
block D as pins rather than in the sweep. So the shape of the defect - two sets, one undefined term - holds and
is fixed here; the "two disjoint seven-member sets" figure does not, and the intersection is 3 of 7 against the
drill seven rather than 3 of 7 against another seven.

---

## Review (game review) - specced 2026-09-12 · executed #373 (see TEST-CASES.md for the run) · coverage counted: see the #373 close-out

The Review screen is three screens in a row: the **list** (import a game, or pick one already imported), the
**summary** (accuracy, verdict counts, Skills), and the **move screen** (one ply at a time, with the reason
and the engine's answer). On a phone the move screen is the one-screen layout (#337 default): no app header,
a back arrow and ⋯ in the top player bar, the eval bar beside the board (left, his choice, #361), the move
line, the reason, one row of controls, the move strip.


### THE ENGINE BRANCH, NAMED ONCE
Every clause in this section that promises a WORD or a NUMBER the review produces is a promise about the output
of one of TWO code paths, and the device chooses which one. `const useSF=sfReadyRef.current?await ensureAna():false`
decides it in `chess.jsx`; there is no `ct_*` override on either side, so a phone whose Stockfish worker never
answers `readyok` takes the minimax fallback - the `else` of that same `if(useSF)` - and the player still reads a
full review. Which branch ran IS recorded: the review writes `engine:useSF?'sf':'fallback'` into `ct_gamestats`
(the `engine:` key written beside `ct_gamestats` in `chess.jsx` - cited BY SYMBOL rather than by line, because the
arm (4) line-citation ceiling is at 48 of 48 and a line number in a register rots the moment the file it points into
is edited).

**AND THE TWO BRANCHES DO NOT PRODUCE THE SAME DATA. MEASURED on main 97393a6, by reading the two `out.push`
calls rather than by inference.** The pooled-Stockfish push carries twelve fields:
`loss, cls, bestSan, bestMove, evalAfter, evalBefore, gate, altSan, altDrop, motifs, gist, pv`. The fallback push
carries seven: `loss, cls, bestSan, bestMove, evalAfter, evalBefore, gate`. **FOUR FIELDS ARE PRESENT ON ONE
BRANCH AND ABSENT ON THE OTHER: `altSan`, `altDrop`, `motifs`, `gist`** (`pv` is `null` on both, so it is not a
difference). Anything a sentence says that is built from those four is, on the fallback branch, built from
`undefined`.

**WHAT THIS BLOCK IS AND IS NOT.** It is the one home for that fact [R17], so a clause can name the branch
instead of re-deriving it. It is NOT a per-story verdict: which stories' promises actually consume the four
fields has NOT been measured, and the honest size of that question is 42 occurrences in `chess.jsx` (`altSan`
14, `motifs` 13, `altDrop` 12, `gist` 3), counted rather than estimated [R07]. The one story audited so far is
US-R13, where the consequence is measured and live - see its last clause. The remaining five stories in this
section whose promise rests on review engine output (US-R03, US-R05, US-R06, US-R08, US-R11, identified by
reading each section's body, not by grep, because `fallback` in US-R27 is a FONT fallback and a term match
over-counted this class by six on its first pass) are named here and NOT claused, because a clause written
without that measurement would assert something nobody has checked [R18].

### US-R01 Import a game by pasting a PGN
As a player who just finished a game on chess.com, I paste its PGN and get a review without an account.
- Given the Review list, when I paste a PGN into the box and tap "⚡ Analyze Game", the app analyses every
  position and lands on the summary. (TC-R01)
- The analysis of a 33-ply game finishes in under 90 s on the test machine with the 3-worker pool, and a
  second analysis of the same PGN comes from the cache in under 8 s (#341, #343 cache key). (TC-R01, TC-R02)
- Zero application console errors during import and analysis. (TC-R01)
- A best-effort lookup the review makes on the side (the players' countries for their flags) that FAILS leaves the app as it
  was and is tried again the next time the review opens: a refused or offline lookup is never stored as the answer, so one
  offline review cannot remove a player's flag for good. A country that IS known paints as its flag in that player's
  bar, before the name, and a value that is not a two-letter code paints nothing. (TC-R68, TC-R107, TC-R396, TC-R397; #548 item (41), #549 item (3),
  jobs/a-failed-country-lookup-is-cached-as-an-answer-so-one-offline-review-removes-the-flag-for-ever-2026-10-10)
- A pasted PGN whose [FEN] header sets up a position is reviewed FROM THAT POSITION: the review's first board is the header's,
  and the move numbers and the side each move belongs to follow it (a study chapter with Black to move at 23 opens on '23…').
  A header that cannot be read is REFUSED with a sentence that names the [FEN] header, and no review, accuracy, grade count or
  rating is produced for that game. SetUp "0", or a header equal to the standard start, is an ordinary game. Kunal's answer on
  jobs/honour-fen-header: "honour it, and refuse a header we cannot parse rather than silently starting from move 1". (TC-R66;
  #547 item (78) the refusal, #549 item (66) the honoured half)
- A game that could be read only up to a move says so. The summary opens with "Couldn't read past move 6." and the move as it was
  typed, above both accuracies, and the move screen keeps a small note, "Not read past move 6", at every move. Its result is shown nowhere (not
  beside the names, not as a "White won" card on the board), because its review ends before the game did. A whole game has none of this, and the
  board is the same size in the same place with the note and without it. (TC-RV55; RV55, batch 18, his pick of 23 Dec 2026)
- Held sideways, the white bubble's tail is one short point: at the row of the move's square, and at the bubble's own nearer end where the
  square stands higher or lower than the bubble, as in Puzzles. No line runs from it beside Back. (TC-RV42g, TC-RV42t; batch 18, B4)
- Held sideways, the bubble that opens by itself at a move never covers Back, More or the menu: it stands under that row and its text scrolls. One I open myself, by a best move's card or by its cross and then the
  move, may stand over the row. No move in its sentence is cut over two lines. (TC-RV42o, TC-RV42u, TC-RV42v; batch 18, B46: the second reader's findings 7 and 18)
- On a short phone (320x568, 360x640, an iPhone SE in Safari) the player's bar holds one line: name, captured pieces, rating. So the board cuts no
  name. The bar is no taller and the board stays where it was. A game's low bar is the same, with the clock at its end (US-R136).
  (TC-R566g, TC-R204k; batch 18, B4)
- A pasted game is read move for move, whatever stands between its moves: side lines inside side lines to any depth, comments with brackets or
  moves in them, codes, marks, clock notes, results in odd places, a second game after it. Where the text cannot be followed (a bracket that
  never closes, a missing or repeated move, a word that is not a move) the reader stops there and the review says where and why; it never plays a
  move that is not the game's. The games his accounts hold come out letter for letter as before. (TC-RV54a, TC-RV54b; RV54, batch 18)
- A pasted game stays in Your games: one card under the word Pasted, with its names, result, date and its review's counts, there after the app is
  closed and opened again. A tap opens its kept review with nothing analysed again; pasting it again does not list it twice, nor does a game that
  an account's list already holds; the bin on the card asks before it removes it. It counts as nobody's game: not in his reviewed games, his
  Brilliant moves or his mistakes drill. (TC-RV57a, TC-RV57b; RV57, batch 18, his pick of 23 Dec 2026)

### US-R02 Games fetched from an account are kept, per account, across reloads
As a player with several chess.com or Lichess accounts (or friends' accounts), every account I have fetched
stays listed with its games until I remove it, and fetching a friend never replaces mine (#353).
- Given two stored accounts in `ct_accts` / `ct_acctgames`, the list shows a chip per account with its game
  count and one row per game; a reload keeps both. (TC-R03)
- Each row names both players and the result from the game's own account, not from whatever is typed in the
  username box (#353 gameInfo). (TC-R03)
- The network fetch itself is not testable here (api.chess.com is blocked); it is Kunal's y13 check.

### US-R03 The summary tells me how each side played, in one card
As a player, I see one card with the categories down the side and one value column per player.
- The summary shows an accuracy figure per side and the verdict counts for the TEN grades (Brilliant, Great, Best,
  Excellent, Good, Book, Inaccuracy, Miss, Mistake, Blunder, in that order) for White and Black in two columns. (TC-R04)
  Amended 2026-10-27: this bullet read "Excellent is folded into Best" and named eight grades until today; #421 split Excellent out after Kunal raised it against chess.com.
- On a game also reviewed on chess.com, each player's accuracy is within chess.com's own noise band and not systematically
  higher, and each grade label means what chess.com's label of the same name means: over the eight one-sitting answer-key
  games the accuracy ordering agrees, Brilliant is equal and Book within 1 per side, accuracy MAE is at most 5.7 with the mean
  signed error within 3.0, and no move is Great where both the best and the second line are already decided (both above 90%
  or both below 10% winning chances). NOT MET at #549 and measured, not asserted by the suite (#549 item (34),
  jobs/reconcile-flatlake-review-vs-chesscom). (TC-R167, TC-R168)
- The Skills panel (data-ct rev-skills, #368) is present under the accuracy table with its nine counted rows,
  and a number with moves behind it is a button that jumps into the review at that ply. (TC-R05)
- The footer (Back to games, Start review; data-ct rev-summary-foot, #334) is pinned inside the viewport at
  both phone geometries and the body scrolls under it. (TC-R04)
- No summary text is painted under the status bar, and the summary's own menu button (rev-summary-menu) is never
  painted over summary text at any scroll position: it sits in a row of its own that does not scroll. (TC-R79,
  TC-R111; #549, jobs/review-summary-runs-under-the-status-bar-2026-09-22)
- The Coach's take never calls a game of mine clean when moves of mine from it went into Practice mistakes: where no move is
  called a mistake or a blunder but some cost enough to be saved, it says both and gives that number, which is the number the drill
  holds from that review; a game with nothing saved is still told it had no mistakes or blunders (since RV85, US-R380, a clean win
  says so after its best moment). The tiles below stay on the labels. (TC-R180; #550
  item (57), Kunal's reword-coach of 11 Oct 2026; SHOW FIRST)

### US-R04 The move screen fits the phone and the board never moves
As a player stepping through a review on my phone, the board is as large as the screen allows and it stays
put from the first ply to the last.
- At 375x679 with insets 51/31 (Kunal's phone) the review board is 349 wide with the eval bar on its left
  (22 + padding, chosen in round 2 "evw"); at 390x844 it is the width minus the bar. (TC-R06)
- Across ply 0, a middle ply, a Brilliant ply (three-line reason) and the last ply, the board has ONE top and
  ONE width (a row that can appear must reserve its space, #346). (TC-R06)
- Nothing scrolls: the bottom-most laid-out element is inside the viewport at every ply. (TC-R06)
- The verdict badge on a rank-8 or a-file square is entirely inside the board (open item A-09). (TC-R07)

### US-R05 Every move gets a verdict, a reason and the better move
As a player, each ply shows what the move was (the verdict word and its symbol), why (a sentence about the
board, #350), and what the engine preferred (the best-move chip) when the played move was not best.
- The move line (data-ct rev-move-line) shows the move, the verdict, and the best chip (rev-best) on
  non-best moves; the reason (rev-why) is one to three lines that lead with what happened on the board.
  (TC-R08)
- The move strip (strip-row) colours every verdict on the whole scale, not only the negative half (#345).
  (TC-R08)
- A checkmate is written 1-0 / 0-1 in the eval label, never M0 (#371), and still when the engine line is switched
  on from the ⋯ sheet (audit N-review-2: it read +99.0 on #372; fixed #373). (TC-R09)
- The engine line never recommends a move the review itself calls a blunder: it is searched as deep as the review graded
  (depth 16), and until that search finishes it shows the stored evaluation with no move after it. At Opera ply 29 (after
  15.Bxd7+) it reads 15... Qxd7, never 15... Nxd7 (which loses to 16.Qb8+ Nxb8 17.Rd8#), on Review and on the drill's
  'Analyse this position' board (#549, from #548's antagonist B). (TC-R109)
- Switching the engine line on or off from the ⋯ sheet moves nothing on the board: where the board leaves under 20px of the
  screen's height spare (320x568, 375x568, 375x667) the row's 20px is reserved with the line off too, so the board does not rise 10px when it
  appears (#549 item (95)). At 360x640 the reservation would cost the board 14px for good, so it is not made there and the board
  still shrinks 334 to 320 on the toggle - a named remainder, not covered. (TC-R116)

### US-R06 A brilliancy explains what the sacrifice buys, and can be played out
As a player who played (or suffered) a brilliancy, I read what was given up and the forcing line that makes it
work, and I can watch that line on the board.
- On 10.Nxb5!! in the Opera Game the reason names the sacrifice and the forcing continuation ("If cxb5,
  Bxb5+ ...") and the next-best comparison (#357, #365). (TC-R10)
- The "why" / play-out button (rev-playout) exists on Brilliant, Great, Best and Excellent moves and animates
  the line on the board without a console error (#354, #356). (TC-R10)
- The next-best comparison never names the move I actually played as its own alternative. Kunal found the review telling him "Bxh3 was as good on paper, but nothing like as forcing" about the Bxh3 he had just played (#420): whenever the played move is the engine's second choice, the runner-up IS the played move. This holds on every ply of the Opera Game (TC-R10), and on every ply of Kunal's own game 842181539640, where the played move is the runner-up at 19...Bxh3, 24.c4 and 41...Qh3+, at both worker-pool sizes (TC-R10b, added at #545).

- THE LINE RUNS TO MY OWN RECOVERY (#547, item (63), landing #512's work from claude/cool-noether-9p0hf1). Where the
  engine's line has a forcing continuation of the player who moved, the reason shows up to three of its plies and
  ends on that player's own capture, check or mate - never on a quiet move and never on the opponent's reply. On
  13.Rxd7 in the Opera Game it reads "If Nxd7, Bxe7 Bxe7 Bxd7+ ..."; on 10.Nxb5, whose line has no forcing
  continuation of White's own, it stays at one ply. A recovery outside the three plies is not shown and the reason
  falls back to its one ply: the line shown is never wrong, only sometimes shorter. A failed engine search is never
  shown and never remembered as an answer (#389, #511). (Kunal, 2026-10-04: "the line runs one move further so the
  recapture is on screen".) (TC-R10)
- IF THE ENGINE DIES WHILE THAT LINE IS BEING WORKED OUT, I STILL GET IT WITHOUT LEAVING THE MOVE (#549, item (81)). When the
  analysis worker fails under the search for the reason's "If ..." clause, the app asks again on a fresh worker while I stay on
  the ply, so the clause arrives a few seconds late instead of only after I step off and come back. A worker that stops
  answering without reporting an error is not covered. (TC-R115)
- WHAT I HAVE STARTED READING IS NEVER TAKEN BACK (#549, item (102)). The "If ..." clause is worked out after the move is
  shown, so until it arrives the reason stops at its opening clause ("You give up a piece.", "The only move that keeps it.")
  and the rest is then added after it; nothing already on screen is deleted or moved. Before this, at 37...Rf7 in Kunal's own
  game the reason read "... Nothing else came close: Kh6 was 1.7 pawns worse." and that clause vanished a second later. The
  settled reason and the size of its box are unchanged: the comparison still gives way to the "If ..." clause only when both
  do not fit. (TC-R117)

### US-R07 I can analyse any position myself
As a player, from any ply I open an analysis board where both colours are movable, with Undo and Exit.
- The round Analyze button (rev-fab, 42px, #366) sits on the board's bottom-right corner, translucent, and
  steps to the bottom-left when the last move landed on g1/h1/g2/h2 (#371). (TC-R11)
- Tapping it opens the analysis board at the current ply; two moves can be played; Undo takes one back;
  Exit returns to the same ply with the board unchanged in size. (TC-R11)

### US-R08 The eval is visible while stepping, and optionally as a graph
As a player, I always see the evaluation for the current position; the graph in the player bar is a switch.
- The eval bar (eval-bar-v) and its number (eval-bar-num) update on every ply. (TC-R09)
- With `ct_evalgraph` on, the graph (eval-graph) renders in the bottom player bar without changing the bar's
  height or the board's width (#369); a tap on it jumps to that ply. (TC-R12)

### US-R09 I get out the way I came in
As a player, the back arrow in the top bar returns to the summary, and from the summary Back to games returns
to the list; the ⋯ sheet holds the rarely used controls.
- rev-back from the move screen shows the summary; Back to games shows the list; no console errors. (TC-R13)
- rev-more opens the sheet (rev-sheet) with Flip and the layout switches; closing it changes nothing on the
  board. (TC-R13)

### US-R10 The players are named, rated and flagged where the data exists
As a player, each bar shows the name, the rating from the PGN headers (#348) and a flag when the site knows
the country; my own photo when the game is mine and I am signed in (#370).
- With WhiteElo/BlackElo headers the rating pills render; without them no pill is invented (#348). (TC-R14)
- Long names ellipsize inside one line and the bars never change height (open item A-15 asks whether the
  truncation is acceptable; the rule under test is that nothing overflows). (TC-R14)
- Flags and the own photo need a real device (y13, n9) and are listed as not executed.

### US-R11 A cached review is instant and correct
As a player re-opening a game I reviewed yesterday, the review opens in seconds and shows the same verdicts.
- The second analysis of the same PGN skips the engine (under 8 s) and yields identical verdict counts.
  (TC-R02)
- Reviews cached before #371 are corrected on read for the mate sign (#371). Not separately executed: the
  fixture cannot be produced without the old bundle; covered by TC-R09's 1-0 assertion on a fresh review.

Not in scope for this screen: the analysis budget on a phone (wall-clock adaptive, #347) can only be timed on
a phone; the country lookup and the own photo need a device (y13, n9).

## Home - the overlay the app boots on · specced 2026-09-15 by the Home lane · US-HM-11 added #425 (49-home.js)

ID SPACE, SAID PLAINLY SO THE NEXT WRITER DOES NOT REPEAT THE `TC-R05` COLLISION. The Home lane defined
US-HM-01 … US-HM-10 and TC-HM-001 … TC-HM-046 in its own document (`claude/stories/HOME-LANE-2026-09-15.md`,
cited in `gates/regress/49-home.js`'s header), and that document is NOT in this repository - so until #425 this
register carried no `US-HM` or `TC-HM` id at all while gate 49 cited forty-six of them. This section does not
transcribe those clauses: a hand-made second copy is what `R17` forbids and what made "TC-R05 passed" an unsafe
sentence in two documents. It names the one that already covers this class, and adds the one new clause at the
NEXT free number rather than re-using an existing one for a different meaning. The gap itself is
`jobs/story-and-case-register-frozen-at-380-2026-09-27`, and this section does not close it.

**The clause that already covers the class** is US-HM-05, "each tile opens ITS screen and Home comes down with
it". It is written for the four tiles. The NEW HERE card is not a tile, which is exactly how the defect below
survived: the clause was true of every control it named.

### US-HM-11 Every card on Home that opens a screen brings Home down with it, and lands on the screen it named

Written for the CLASS and not for the one card, because the Home overlay is `position:fixed inset:0 zIndex:500`
and opaque, so ANY control under it that navigates without dismissing it appears to the player to do nothing at
all. Measured at #425: of the nine navigating controls inside the Home layer (`chess.jsx:4540`-`4629` - the four
tiles, the streak card, the Daily 3 card, the coach line, Continue, and NEW HERE), eight dismissed Home and one
did not.

- Tapping a Home card that opens a screen leaves the Home overlay unmounted: the `zIndex:500` layer is absent
  AND it is not the element `elementFromPoint` returns at the centre of the viewport. Those are two readings
  because they fail differently - a layer can be mounted but scrolled away, or present and transparent. (TC-HM-050b)
- The card lands on the screen it named, not merely off Home. `selectOpening` (`chess.jsx:2971`) sets the whole
  lesson state and never touches `mode`, so a card that dismisses Home without setting `mode` reveals whatever
  screen `mode` already named. This is only observable when Home is opened from somewhere other than a fresh
  boot - `mode` defaults to `'learn'` at `chess.jsx:1972`, so on a first boot the two fixes are
  indistinguishable and a gate that only ever taps from a fresh store cannot tell them apart. (TC-HM-050c)
- The card's own work still happens: the lesson loads. This half was ALREADY TRUE while the defect was live -
  it is why the card looked dead rather than broken - and is kept as a separate assertion so that "Home came
  down" can never pass on a card that navigated nowhere. (TC-HM-050a)
- The clause is checked over its whole class, not over the three cards above: the clickable controls in the Home
  layer are enumerated off the running screen on a fresh store and on an earned one (which trades NEW HERE for the
  streak card and turns Daily 3 into "Continue"), the set must equal the declared roster, every control declared
  as opening a screen must take Home down and land where it named, and every control that opens a sheet must leave
  Home up. (TC-HM-051a, TC-HM-051b, TC-HM-051c, TC-HM-051d)

Not in scope for this clause: whether the NEW HERE card should exist, what it should say, or which lesson it
should choose. It picks the first `openings`/`gambits` entry and that is unchanged.

## Home, Lesson and Play lane stories, imported #549 from the gate headers that quote them

DATED AMENDMENT, 2026-11-06, #549 item (69) (jobs/spec-docs-frozen-at-373). The Home section above says it "does not
transcribe" US-HM-01 … US-HM-10. That stood until the orchestrator's ruling of 2026-11-05T02:43:05Z on Kunal's
word (decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-2026-11-04): "Re-point the gates'
quotes to existing story ids where they match, and import only the stories that have none." Measured before
this edit, `gates/verify-log.sh --citations` arm (8) read 30 of 94 US- ids quoted under gates/regress/ defined
nowhere here. Three of the 30 matched a story this repo already holds and the gate's quote was re-pointed, not
imported: the id quoted in `45-play-setup.js` as "R28" is the project-space id of US-RF28 (claude/stories/REVIEW-SUITE-FULL.md,
"take a position into a real game"); the "R30" in `66-winprob-ladder.js`'s header is the grading ladder, which
TC-R40, the case that gate prints, already files under US-R03; and the "INV-05b" in `58-review-rating-source.js`
names a clause of US-INV-05 (TC-INV-05a/05b), not a story. The other 27 have no story here, so they are
imported below.

WHAT THESE LINES ARE, SAID PLAINLY. Each is the one-line summary the gate's own header gives for that id,
copied word for word. The lane documents that hold the full stories (the Home and Lesson lanes' of 2026-09-15 and the Play
lane's of 2026-09-14, which each gate header names) are NOT in this repository, so the gate header is the
only text of these stories a build session can read. Where a fuller lane text later reaches this repo it
amends the line with a dated note; it does not replace it. US-HM-01 is imported too, because until now it was
"defined" here only by a sentence that happens to open with it. Numbers in these lines (92, 75, 61, 44,
2600ms, 3300ms, 84x84, 88px) are the gate's pins as written there, measured on the builds that header names,
and are owned by the gate, not by this file.

US-HM-01  the Home overlay is a fixed, self-scrolling layer whose column is min(vw-36, 420) wide, and NOTHING escapes it sideways at any width. (gates/regress/49-home.js)
US-HM-02  the card set and its ORDER on a fresh store - intro, Daily 3, NEW HERE, tiles, coach line, look row, dev row, build stamp - asserted as an exact signature, so a card that appears or disappears is a red line rather than a silent change of screen. (49-home.js)
US-HM-03  four tiles, their labels, their subtitles, their 84x84 icon boxes and their #366 ink scales, measured BEFORE any tap. (49-home.js)
US-HM-04  every tile is reachable and hit-testable, including the bottom row at 320x568 where it is 88px below the fold at rest. (49-home.js)
US-HM-05  each tile opens ITS screen and Home comes down with it. (49-home.js; US-HM-11 extends it to every card)
US-HM-06  the ☰ and the 👋 open the menu sheet and the account sheet OVER Home, without dismounting it. (49-home.js)
US-HM-07  the streak card: it is absent on a fresh store, present once anything is earned, and its three chips and goal bar read the stored numbers. (49-home.js)
US-HM-08  the Daily 3 card: three dots, ticked from ct_daily3, and "Continue: <lesson>" from ct_lastlesson. (49-home.js) The dots and Next stand on one line whatever the lesson is called, so Home does not move with it: a name too long for its place ends in three dots. (453, TC-HM11i, batch 18)
US-HM-09  the coach line is one row of three spans and it changes to the at-risk wording when the streak is at risk. (49-home.js)
US-HM-10  the foot of the column - the look row, the dev row and the build stamp - is reachable. (49-home.js)

US-LS-01  the demo board is a PINNED size per geometry and its top is 92 at every geometry. (gates/regress/48-lesson-flow.js)
US-LS-02  nothing scrolls on either axis, in demo or practice. (48-lesson-flow.js)
US-LS-03  the note box is EXACTLY 75 tall on every ply, whatever the note says (#366), and its width is min(98vw, board+44). (48-lesson-flow.js)
US-LS-04  a note too long for three lines gets the "more ▾" badge, and only then; tapping it opens a sheet in which the whole note fits UNCLIPPED; closing it leaves the board where it was. (48-lesson-flow.js)
US-LS-04b how many notes do not fit the box is MEASURED over the whole library (every lesson and variation note, in the painted box's own font and width) and pinned per geometry, so a content edit or a box change that clips more notes is seen; at #550 67 of 2262 at 375x761 and 119 at 320x568. (11-lesson.js TC-LS-058)
US-LS-05  the demo transport: ▶ paused, ⏸ playing, ↻ at the end; Back at ply 0 is a no-op; ten Forwards walk the Italian Game line exactly. (48-lesson-flow.js)
US-LS-06  the fixed footer is 61 tall, pinned to the bottom, and carries five buttons in demo and TWO in practice - and NO laid-out control is hidden underneath it. (48-lesson-flow.js)
US-LS-07  the practice control row is ⟳ 💡 ↻Try-again ⋯, 44 tall, the board's own width, and fits inside a 320 screen with the short label (#384). (48-lesson-flow.js; US-R73 is the later clause on when the row says "Try again")
US-LS-08  hints are on by default and paint EXACTLY the two squares of the book move; 💡 turns them off and on again, and the board does not move either way. (48-lesson-flow.js)
US-LS-09  a wrong move changes nothing on the board and does not advance the progress bar; ↻ Try again puts the lesson back to move 0; a correct move advances it one step and moves the hint on. (48-lesson-flow.js)
US-LS-10  the ⋯ sheet's prev/next row names the neighbouring lessons and disables the end it is at. (48-lesson-flow.js)
US-LS-11  the footer controls are the same size and shape on every board screen: the lesson footer (demo and practice) and the Review transport row are one component - one glyph size, one radius, no outline, a 44px floor - so they cannot drift apart again (#549 item (80), jobs/lesson-footer-icons-consistent). (11-lesson.js)
US-LS-12  a lesson left mid-practice - closed with X, or left for Home and re-reached through Discover - re-opens where it was left, in practice on the same move and note, for the rest of the sitting (since #557, US-R290, kept on the phone: after the app was closed too, the demo's move as well, and a practice not yet started opens at its first move); a finished practice opens at the demo as before (#549 item (107), flags/amber-549-lesson-resume). (11-lesson.js)
US-LS-13  every move of every lesson line and every variation line is legal in its own position, replayed with the app's own move code - a lesson never stops at a move that does not exist (#550; jobs/lessons-teach-the-finish-not-the-method-2026-09-24 work item 4). (95-lesson-lines-legal.js TC-LS-059)
US-LS-14  the 'Line learned' toast after a practice line shows over the centre of the board for its three seconds, the way a game result does, and closes by itself (#550 answer a11, Kunal's card on build__1794388896663-q11; jobs/explanation-boxes-must-not-time-out-2026-09-24). (105-bank-toast-over-the-board.js TC-LS-060)
US-LS-15  in the Medieval skin the four Discover tiles draw their own painted shields on banner cloth (Kunal's pick, medieval-b); the Classic and Playful skins keep today's icons (#550 answer a22, jobs/discover-tile-icons-should-match-each-theme-2026-11-11). Since batch 18 HM10 there are five tiles - Read chess notation is the fifth - and each set draws the fifth too. (108-medieval-discover-icons.js TC-LS-061)
US-LS-16  every text of the lessons reads in whole sentences: none opens with Though, Although or Whereas and stops before its main clause, and no bracket inside a sentence holds two (batch 18 LS23, jobs/four-broken-sentences-in-lesson-text-are-joined-2026-12-23, the app audit's A5-12: the Halloween Gambit card, the Danish Gambit's 5.Bxb2, the Evans Gambit's Ba3 and the Englund Gambit's 6.Nc3; the first name on the Halloween Gambit card stays, his answer to question 275). (95-lesson-lines-legal.js TC-LS23a)

The Play header numbers its ten lines 1 to 10 under the heading "US-PL-01 … US-PL-10"; line n is US-PL-0n, which
is how the gate's own comments use them (TC-PL-009 under US-PL-04, TC-PL-012 under US-PL-06). US-PL-02 and
US-PL-03 are quoted by no gate and are imported with the rest so the series has no hole.

US-PL-01  the board is a PINNED size per geometry in a live game, and nothing scrolls on either axis. (gates/regress/46-play.js)
US-PL-02  the two player bars are the board's width and carry the ⌂ and ☰ chrome. (46-play.js; US-PL-22 later moved that chrome to a top row of its own on a phone)
US-PL-03  the control row is exactly Moves Back Forward Hint Flip More, 51 tall, fully inside the viewport. (46-play.js)
US-PL-04  Moves toggles the list's VISIBILITY and the board does not move (the #373 rule). (46-play.js)
US-PL-05  Back/Forward step the painted position; Forward is dead at the live head, Back at move 0. (46-play.js)
US-PL-06  a board tap while previewing returns to live and plays NO move. (46-play.js)
US-PL-07  Hint paints exactly two squares and clears on the next move, without moving the board. (46-play.js)
US-PL-08  Flip turns the board and swaps the bars, without moving the board. (46-play.js)
US-PL-09  a clock counts down the side to move only, and not before the first move. (46-play.js)
US-PL-10  at game over the row becomes Moves Back Forward Review Rematch More, the result card shows, fades at 2600ms and UNMOUNTS at 3300ms - there is no "8s fade" - Resign leaves the sheet, and the board is the same PINNED size it was mid-game. (46-play.js; US-PL-11 to US-PL-14 are the later game-over clauses)

## Online - the New Game sheet's Online branch · registered #545 from gates/regress/25-online-clocks.js (jobs/online-cases-are-executed-but-unregistered-2026-09-28)

WHERE THESE CAME FROM, SO NOBODY READS THEM AS NEW REQUIREMENTS. Gate 25 asserted these cases from #400 onward,
citing requirement ids R-OC-1 to R-OC-7 that lived only in its own header. Until #545 there was no `US-OC` clause
and no `TC-OC` row in this register, although TC-SUITE-251 already cited US-OC-01. The two stories below restate
what the gate header says R-OC-1, R-OC-2 and R-OC-3 require. Nothing new is decided here. R-OC-4 to R-OC-7 are
about a LIVE online game (sign-in, Firestore, a two-context harness nobody has written). They get NO story here,
because no case can execute them, and the gate header names them as NOT COVERED.


### US-HM-12 The Discover tiles fill the screen they are on

Kunal's answer on questions/B8-DISCOVER ('tiles', 4 Nov 2026): the four Discover tiles grow into the space the screen gives them
rather than leaving most of it empty (jobs/bench-discover-is-57-per-cent-empty-2026-09-30). Since batch 18 HM10 (his pick B on Desk
question 255) Read chess notation is a fifth tile, a row under the four at its own height; the four share what it leaves.

- The band between the last row of tiles and the tab bar is at most 60px at 320x568, 375x730 and 375x812, because the extra height
  went into the tiles and their icons, and no tile runs under the tab bar. (TC-HM-DISC)

### US-HM-13 The coach can be the owl

Kunal's answer on questions/B8B-OWL ('new', 4 Nov 2026): the owl coach drawing approved on 14 September ships as a fifth coach look
(jobs/ship-the-owl-coach-drawing-approved-14-sept-2026-10-10).

- The Coach look picker offers five looks, Owl among them, every one a drawing inside its own button and inside the screen's width,
  and tapping Owl chooses it. (TC-MN-049)
- Each of the five looks draws its own picture at one and the same size, and the look I pick is the one I find again after a reload.
  (TC-MN-050)
- On a small phone, his own and a wide one (320x568, 375x679, 390x844) the five looks all sit inside the sheet, none overlaps
  another, no name is cut, each is at least 40 by 40 to tap, and none sits alone on a second row. (TC-MN-053)

### US-HM-14 Whether the app treats me as new is decided by what I have done in it, not by a score I have earned

#549, item (22) of batch 9 (jobs/new-user-first-lesson-journey-2026-09-27, findings C and D and its folded job
the-new-here-card-now-never-clears-for-a-drill-only-player-2026-10-02), taken on default and recorded as
flags/amber-549-new-here-retires and flags/amber-549-new-here-promise. US-HM-11 covers the NEW HERE card landing on its
lesson and leaves what the card says, and when it shows, out of scope. This clause covers those two.

- Once I have watched the walkthrough to its end, banked a lesson day, or have a saved mistakes or brilliancies drill, Home
  stops showing me the NEW HERE card, even with no puzzle XP and no learned drill line, so it never says "Start here" beside
  Daily 3's "Continue" for the same lesson. (TC-HM-054, TC-HM-055)
- Merely opening the lesson is not using it: if I tap NEW HERE and come straight back to Home, the card is still there, and
  still there after a reload (#549 item (22), antagonist A2-R1). (TC-HM-055, TC-HM-056)
- The card promises only what the journey delivers: a clean practice run banks a day, and the card says that, not "a win".
  (TC-HM-055)

### US-HM-15 Each skin has its own icons
*Added #550 item (68), jobs/playful-and-classic-skins-show-the-same-icon-2026-11-11 (Kunal, 11 Nov 2026: "Why do playful and classic have the same Icon ... We used to have different ones.").*
As a player choosing a skin, each skin looks like itself: no two skins share their Home tile icons, and each skin's row in the menu leads with its own icons, so Playful and Classic can be told apart at a glance; on Home, a subscriber who picks a skin sees that skin's four tile icons (#553). Classic's are its own pre-#366 emoji (📖 🧩 📈 👑), still all four emoji as Kunal chose at #366. (TC-HM-057)

### US-HM-16 I can find a lesson in a long list without scrolling through all of it
*Added #550 item (77), jobs/bench-97-lesson-list-is-5934px-of-scroll-with-no-filter-and-no-position-marker-2026-10-06 (Kunal, 8 Oct 2026, on counts and a filter for these lists: "Yes, same rule everywhere"; orchestratorRuling_2026_11_07).*
As a player who knows the opening I came for, I type part of its name or its idea into one filter box under the list's header and see only the lessons that match, on either side, and each section says how many it holds.
- On the Openings, Gambits and Endgames lists, at 375x761 and 320x568, a filter box 44px tall sits under the group header; typing a part of a lesson's name or idea (accents ignored, so 'reti' finds Réti) leaves exactly the lessons whose name or idea contains it, and a text no lesson contains says so and offers to clear the filter. (TC-S08a, TC-S08b)
- Every section of those lists shows its count, and the count equals the rows under it, filtered or not. (TC-S08c)

### US-HM-17 A player is never offered a test switch that turns Pro on for free
*Added #550, from docs/app-audit-2026-11-11 AUD-H14 (P1) and Kunal's answer a1 on questions/B10-Q1 (11 Nov 2026): "Hide it from players".*
As a player opening the Account sheet, I see the real ways to get Pro and nothing that turns it on without paying; a developer can still opt in on their own device.
- Signed out on a player's store, the Account sheet opened from Home shows its Pro plans and no "Unlock Pro (test mode)"; on a store opted in as a developer (ct_protest=1) the same sheet offers it. (TC-HM-058a, TC-HM-058b)

### US-HM-18 A locked skin tells me why it opened the Account sheet
*Added #550, AUD-H05 of docs/app-audit-2026-11-11 (P2).*
As a player who is not Pro, when I tap the Style button or a locked skin, the Account sheet that opens says that Playful and Medieval are Pro skins, naming the one I tapped, so it does not read as a wrong turn.
- From Home (Look and feel, Style) or from the menu, a locked style opens it naming that style as its first line, "Playful is a Pro style, and Pro is coming." (TC-HM-059a, TC-HM-059b; gate 439)

### US-OC-01 When I set up an online game I can choose any clock, and the sheet shows exactly one choice
- All eight live time controls can be chosen for an Online game, not only the day-per-move limits (R-OC-1).
- The correspondence row's three day limits can still be chosen (adding live clocks costs nothing that already worked).
- The live row and the day-limit row each have their own heading, and the two headings differ.
- EXACTLY ONE pill reads as selected, never two and never none (R-OC-1's other half).
- The "Live ticking clocks for online are still coming" notice is gone, because it stopped being true (R-OC-3).
- No pill is painted past the right edge of the screen. The sheet, not the document, scrolls to pay for the extra
  pills, and its action button can be reached by a finger (TC-OC-006e, registered under US-INV-05).

### US-OC-02 The clock I picked survives a switch to Online, and a day limit does not survive a switch away
- A live clock chosen under Computer is still the one chosen after I pick Online (R-OC-2).
- A day-per-move limit, which means nothing offline, is dropped when I switch from Online to Computer. The app's
  own summary line under Start stops advertising it, and exactly one pill stays selected.

## Cross-app invariants - specced 2026-09-15 by Kunal · invariants 2 and 3 executed #423 (26-invariants.js)

Every clause here is a RELATIONSHIP rather than a value, and that is the whole point of the section. Every other
assertion in this suite pins a number on one element (how many there are is the newest gate log's footer, not a number
typed here - this sentence said 1961, #422's figure, inside a section executed against #423); a property that ought to hold across the app had
no home in it, which is why no test found the inconsistent Review icons and why Kunal found them by hand. Flag
`build-the-invariant-gate` carries his commission and the reasoning.

### US-INV-01 Every control I can tap is big enough to tap
As a player using the app on my phone, every button is at least 44x44, because that is the size a finger needs.
- REPORTED, NOT ASSERTED as of #423. Measured on 8cd81ec across twelve screens and three geometries: 90
  distinct visible controls are under 44x44, against the six the commission named by hand. Part of that gap is
  population rather than defect (tappable move-strip tokens, grade-table cells, divs that are headers), so it is
  not pinned until the population is settled - a pin table over an unsettled population freezes the population
  into the suite. `jobs/invariant-1-tap-targets` owns it; the gate prints the list every run.
- ASSERTED SINCE #545, as a pin and not as a pass. The population is settled: move-strip tokens and the summary
  table's count cells are tappable but are not buttons in the sense of this clause, and are excluded by name. The
  rev-sheet category rows are counted as real tap targets, and so are pinned. Every other undersized control is pinned
  to its measured size, so a NEW undersized control, or one that changes size, goes red. The pinned controls still
  break this clause, and fixing each one is product work that retires its pin. (TC-INV-01b)

### US-INV-02 The icons in a row are all one size
As a player looking at a row of controls, the icons in it are the same size as each other, because a row of
mismatched glyphs looks broken whatever each individual size is.
- In any container whose direct children include two or more controls laid out side by side, every glyph box is
  the same height within 1px. Measured as 11-lesson.js measures a glyph: the SVG box where there is an SVG,
  otherwise a Range over the control's own contents. (TC-INV-02a)
- Six rows fail this today and each is pinned to its measured heights per geometry, so the suite is green now
  and goes red the day any of them moves in EITHER direction, a fix included. (TC-INV-02b)
- A RULE ABOUT THE SUITE, NOT A PROPERTY OF THE APP, split out of the bullet above at #549 item (77)
  (jobs/five-of-ten-423-spec-items-are-not-singular-2026-09-27): a pin is retired on purpose, in a commit that
  says why, rather than decaying into a permanent excuse. No gate can assert intent; what the suite asserts is
  the mechanism that forces it - a pin that moves is red (TC-INV-02b) and a pin that vanishes is red
  (TC-INV-02c) - so the only route to a green after a fix is editing the pin.
- The pinned failures must be found in exactly the states they were measured in: one that disappears is red,
  and one that appears on a new screen is red. (TC-INV-02c)

### US-INV-03 The app uses a short, deliberate set of icon sizes
As a player, the app looks like one app, because its icons come from a small set of sizes rather than from
whatever each screen happened to use.
- The commission's "at most four" is a PLACEHOLDER. Measured at #423: 11 distinct icon glyph heights at
  375x730 and 375x568, 12 at 320x568, 13 across the union. The measured set is pinned per geometry as a DRIFT
  GUARD, not a target - nothing here claims the current set is right, only that it cannot change without
  someone noticing. (TC-INV-03)
- When that set changes, the red names WHICH height appeared and which vanished, not merely that the set
  differs: the TC-INV-03 failure carries `added` and `gone` lists beside `want` and `got`. Split out of the
  bullet above at #549 item (77). (TC-INV-03)
- Which sizes survive is Kunal's choice, not a gate's: collapsing 11 into 4 moves ink on six screens.
  `jobs/invariant-3-icon-size-target-set` carries the measured list to him.
- AMENDED 2026-10-29 (#545, jobs/spec-clauses-record-a-measurement-not-a-pass-condition-2026-09-27), THE CONDITION A TEST
  DECIDES, which the bullets above describe without stating. At every width the invariant sweep covers (320 and 375),
  the set of distinct icon glyph heights equals the set pinned for that width in gates/regress/26-invariants.js
  (ICON_PIN). A height that appears is red, and a height that vanishes is red. A target set below the drift guard
  waits on Kunal's choice. The counts quoted above are #423's and are kept as the history of the pin; the pin
  itself is the current value. (TC-INV-03)
- AMENDED 2026-11-06 (#549 item (74), jobs/invariant-2-and-3-sheets-and-unswept-screens, part (3)), THE GUARD COVERS THE STATES
  THE WALK DOES NOT. The same condition holds over a second, named list of states the invariant walk does not stand on - the
  Play setup sheet, the first-lesson screen NEW HERE opens, the feedback sheet, the menu sheet at its top and its bottom, the
  Look picker, and the puzzle roadmap - against its own pinned set per width (ICON_PIN_EXTRA). An svg counts as an icon only
  when its box is at most 48 x 48, so an illustration is not an icon size. (TC-INV-03b)

### US-INV-04 Nothing on screen is cut without saying so
- 4a. No text's ink extends outside the box that clips it, at every screen and geometry in the invariant sweep, unless the cut is EXCUSED. TC-INV-04a names five excusals as EXAMPLES and, since #545 item (68), points at the gate for the set instead of claiming 'only' those five: a text-overflow ellipsis on the clipping box, a -webkit-line-clamp whose own arithmetic accounts for the cut, a finger-scrollable clipping ancestor, the 38x38 king-glyph case, and the pinned rev-best-ply30 residual. THE GATE'S OWN SET IS WIDER AND IS DELIBERATELY NOT REPRODUCED HERE, because a copy of it in this file is a copy that rots: read the classifier and clipper() of gates/regress/26-invariants.js before writing any assertion from this clause. One instance so the gap is not abstract: a cut the gate classifies OVERSHOOT - its box had no layout overflow on that axis - is excused and is on nobody's list of five. Corrected at #541 after four antagonist passes: the five-case wording this replaced was inherited verbatim from TC-INV-04a and is still in that row, and the first repair's own enumeration of the gate's skips was withdrawn for naming a GUARDED one - the rotated-ancestor skip is asserted to be zero at 26-invariants.js:1468, so it reddens the gate rather than hiding anything. (TC-INV-04a)
- 4b. No text's ink is painted outside its own box, onto a sibling. (TC-INV-04b) Amended 2026-10-27: until today this story's only body was "Shipped #404 and #413; see 26-invariants.js invariants 4a and 4b", with no criterion of its own; both criteria are read from that gate's own header and are executed there. 4b is narrower than this one sentence: the gate measures the inline axis only and skips a wrapping holder, a holder that clips its own text, and any spill of 1px or less, which is why the sentence is a clause and not a specification - read the gate. The sentence that stood here until #541's second repair said 4a's excusal list was "the gate's own five"; that is withdrawn [R18], it contradicted 4a one line above, and it was the half that licensed the understated assertion.
- 4c. **An ellipsis says a cut happened; it does not make a name readable.** A name I have to read to know what I am looking at is never cut short, with an ellipsis or without one. That is the rule on jobs/labels-truncate-in-shared-rows-2026-09-24. What the suite enforces today is narrower: an ellipsed text paints at least half of itself (READ_MIN 0.5, chosen at #545 and not yet agreed), unless it is a pinned known defect. Added at #545 from jobs/signalled-truncation-passes-as-green-2026-09-27, which found Kunal's own label truncations sitting under PASS 19 times in the #422 log. (TC-INV-04c) Since #549 item (100) four surfaces are held to the whole sentence, not the half-painted floor, each measured against the LONGEST real value in its content set rather than the fixture's: the lesson name (its own line above the moves panel, not a cell between the footer's controls), the More sheet's previous and next lesson buttons, Home's Daily 3 'Continue:' label, and the Review games list's opponent line and the line under it, which wrap. (TC-R152, TC-R153) Three of the four since batch 18 (24 Dec 2026, the finished screens beside his pictures): Home's label ends in three dots, because the whole name pushed Next to a line of its own and moved all of Home under it; the lesson the card opens says its name whole. (TC-HM11i)

### US-INV-05 No part of a control is put where I cannot reach it
As a player on a narrow or a short phone, no part of a button is painted outside the box that clips it, because a
button whose edge is cut cannot be fully seen or confidently tapped and no gesture brings it back.

WRITTEN AT #424, AND ITS ABSENCE IS PART OF THE FINDING. Flag `uat422-lesson-lines-overhang-320` said so in as
many words - "STORY CLAUSE: none exists ... the nearest is the general fit-to-screen dimension in R14, which is a
scoring dimension and not a story clause" - which is why this class could be fixed at #404, narrowed at #405 and
re-keyed at #406 and still come back twice: there was nothing for a case to hang off, so each pass fixed an
instance.

- A control's box is at or inside the right edge of ITS OWN containing row, not merely inside the viewport. These
  are two different boxes, and the whole reason this class survived three fixes with a green suite is that every
  assertion checked the second one. Measured on #424 before the fix: the lesson demo row's "Other lines" button
  ran 16.86px past its row at 320x568 and 375x568 while sitting 7.70px INSIDE the 320 viewport. (TC-INV-05a)
- And it is inside because the row can HOLD it - the row's RESOLVED TRACK SIZES plus the gaps fit the
  row - rather than because something was truncated to make it fit. Read from the browser's own
  `gridTemplateColumns` and not from a detached clone: measured at #424, a clone reads this button 2.00px under
  its own resolved track, which is four times the tolerance the assertion uses. A box-only clause is satisfied by an ellipsis,
  and #415 built exactly that (minWidth:0 plus textOverflow), measured it squeezing the button to 26.83px at
  320x520, and reverted it. Kunal's standing rule for this class is "shrink beats dropping content". (TC-INV-05b)
- No control's box extends past the VIEWPORT's right edge at any geometry in THE LESSON THREE (see THE
  GEOMETRY SETS, NAMED ONCE, above; this clause said "any supported geometry" until 2026-10-03 and that phrase
  named two different sets), because
  `document.documentElement.scrollWidth` equals the viewport there, so nothing scrolls it back. CLAUDE.md calls
  this the one unrecoverable kind of overflow. (TC-INV-05c)
- And in a LIVE GAME nothing at all sits past the right edge where no scroller can bring it back. The check asks the painted boxes, not a scroll range. Measured at #545: a player bar 60px wider than the board moved neither documentElement's scrollWidth (html and body are overflow:hidden) nor #root's (an overflow:hidden box inside it clips the spill). So the only reading that sees the spill is gate 35's painted-box predicate. The clause above rests on `document.documentElement.scrollWidth` in the same way and is NOT re-checked here: that is TC-INV-05c's own measurement to redo. (TC-INV-05g)
- Where a row genuinely cannot hold its content, the residual is PINNED at its own measured value per geometry and
  printed every run, never excused - and a pin is retired by a deliberate edit when it is fixed, not left to decay
  into a permanent exception. At #424 that is the lesson demo row at viewport height 520, where the board is 192px
  and the row is short by nearly twice everything Kunal's three-rung shrink ladder can free. (TC-INV-05d)
- And where a control starts below the fold of the landscape side column, the '▾ More below' chip that says so sits
  at the BOTTOM of that column, inside its clip, and one tap on it brings the control on screen. Measured at #549 on
  the landscape puzzle screen at 730x375: the chip painted at the TOP of the rail (30-55) while the Prev/Next pair sat
  clipped below it at 329.5. Whether the pair should fit at rest is a layout decision this clause does not take
  (jobs/landscape-puzzle-prev-next-unnamed-and-under-the-tab-bar-2026-11-03). (TC-PZ-LAND2)
- With the phone sideways on Puzzles, the tabs are a slim rail on the right edge, the board fills the height, and Roadmap, Hint,
  Show move, Reset, Prev and Next are all on screen with nothing to scroll (#550 answer a8, Option A). (TC-PZ-LAND3)

### US-INV-06 No screen that does not scroll leaves an empty band over 60px
On a screen that does not scroll, no empty vertical band is over 60px. This is certified at 375x761 with the real insets (51 top, 31 bottom), and the top 51px status area does not count. Other heights are reported, not asserted. A screen meets it by growing the board or by moving something useful into the gap, not by adding padding.

Kunal adopted this rule on 11 Oct 2026, on Decision Desk card empty-space-limit-per-screen-2026-10-10 ("Yes, adopt the 60px rule"). It was written at #545 for jobs/empty-band-cases-and-clause-at-375x761-report-only-first-2026-10-12.

- THIS CLAUSE NAMES ITS OWN GEOMETRY. It names 375x761 itself rather than a set. Since batch 18 (build #557, QA33) THE DRILL SEVEN and THE LESSON THREE both list 375x761 too (see THE GEOMETRY SETS, NAMED ONCE); from #545 to #556 both listed the gates' superseded 730-tall column instead, which is why this clause was written to stand on its own figure (#549, item (110)).
- EVERY CASE IS REPORT-ONLY TODAY. TC-S04 covers nine states across Discover, Puzzles and the Review move screen. TC-S05 covers Discover, and since #549 is asserted at 375x761 with the real insets. TC-S06 covers the Review move screen, and the drill when it is driven. The measurement is gates/regress/77-empty-bands.js.
- PROMOTION. A state becomes asserted in the same commit as the fix that brings it to 60px or under, or on a re-measure that finds it already there.
- OWNERS. The Review move screen is owned by jobs/eval-graph-into-the-band. Puzzles right after a solve is owned by jobs/puzzle-screen-celebration-overlaps-and-dead-space-2026-09-24. Discover goes to its own Desk card first and then its own build. The drill is owned by jobs/board-jumps-on-drill-verdict, then jobs/drill-empty-bands-at-375x761-once-the-float-has-landed-2026-10-12. The Puzzles rankup state has no owner.
- In a lesson on a phone the MOVES panel runs down to the lesson footer, with no blank band between them (0 to 10.5px; 9 measured). (TC-R339; #553)

### US-INV-07 On arrival, the action a screen exists for is on screen
As a player arriving at a screen, I can see the button that screen is for without scrolling, because a primary action
below the fold reads as missing.

WRITTEN AT #545 for jobs/bench-inner-scrollers-invisible-to-the-overflow-rule-2026-09-28, the clause that job proposed.
gates/lib.js's over() cannot see inside an inner scroller, so this clause had no instrument until L.innerScrollers() and
gate 78.

- On the Play setup sheet, "▶ Start game" is on screen on arrival, unscrolled, at every geometry of THE DRILL SEVEN.
  NOT MET TODAY at six of the seven. The distances are pinned (TC-INV-08b), not passed. The fix is the options-row build
  Kunal chose on 11 Oct 2026 (questions/play-setup-start-game-on-screen-2026-10-10), and that build retires the pins,
  applying the job's acceptance A to C (320x568 with real insets passes on "reachable by scroll").
- Below the fold is not unreachable: the button can always be scrolled into view and tapped (TC-INV-08c).
- On Discover -> Tactics, both tabs, the board is the thing the screen is for: at rest its bottom sits at or above the fixed
  tab bar's top at 375x761 and every geometry of THE DRILL SEVEN, as on Lessons and Puzzles (Kunal's default (5) on
  questions/B8-SMALL-DEFAULTS, 4 Nov 2026). The board shrinks to the room above the bar, never below 176px. That holds on
  EVERY card, not only the first, and the board is ONE size on every card of a tab: it never changes size or jumps as the
  player steps from card to card (a longer motif idea scrolls inside its two-line box). (TC-INV-08d, TC-INV-08e,
  TC-INV-08k; #549, jobs/tactics-landing-overflows-104px-and-sits-under-the-tab-bar-2026-09-28)
- And (#550 answer a26, AUD-L01 Option A, docs/mockup-l01-tactics-2026-11-11) nothing on that page scrolls: one bar at the top holds
  back, the two tabs and the menu, the page's own buttons (Hint, Show move, Next motif; Prev and Next) end above the tab bar on every
  card, with the answer showing too, and the answer text scrolls inside its own box under the board. (TC-INV-08l, TC-INV-08m)
- On Puzzles (the roadmap, fresh store) "▶ Start training", and on Review's import box "⚡ Analyze Game", are above the
  fold on arrival - the fold being the fixed tab bar's top - at 375x761 (Kunal's phone) and every geometry of THE DRILL SEVEN (TC-INV-08f to 08h).
  Q2 settled by the orchestrator's ruling of 4 Nov 2026 (decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-2026-11-04).
  MET with no stored games, and (#550 answer a12, Option A) MET with stored games: the paste row sits above Import, so
  "⚡ Analyze Game" is on screen at every geometry (TC-INV-08i, its REV_PIN retired). Before a12 it sat under the game list,
  28.5 to 373.5px below the fold. Reachable by scroll either way (TC-INV-08j).
- NOT COVERED YET: Home's primary action, which no ruling names.
- On Home, all four tiles are on screen without scrolling on his phone (375x761); at 320x568 two sit below the fold at a
  pinned distance (#550 AUD-H01, answer a18, the compact Home). (TC-INV-08n)

### US-INV-08 A check that passes was able to fail on the build it was guarding against

Written at #548 from the parked lane record of jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29
(Kunal's 'move-close' on questions/B8-LANE-JOBS). The lane reserved US-INV-07 and TC-INV-08a..c; both were taken on main by the
drill-setup invariant before the rows were written, so this story and its cases carry the next free ids instead.

- When a build adds an attribute to the app and, in the same build, writes an assertion that reads it, that assertion has never
  been run against a bundle where the thing it looks for is absent - so a green from it is a statement about the fix and not about
  the defect. (TC-INV-11a)
- I can ask, mechanically and with no browser, how many assertions are in that position, and the tool's own controls prove it
  reports what it should and declines what it should. (TC-INV-11b)
- A selector the app never emits as a literal is named rather than counted as coverage. (TC-INV-11c)
### US-INV-09 The app paints my whole screen, down to the home bar
As Kunal opening the app from its Home Screen icon, every page is painted to the bottom edge of my screen, with no plain strip
under the last row or under the tab bar, and the tab bar rests on the home bar rather than above it.

Written at #550 for jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11, from his report
of 11 Nov 2026 ("a blank space that we are not using ... in almost every page of the app").

- When the installed app is handed a page shorter than its screen by exactly the status bar (375x761 on his 375x812 phone), the
  app's shell, every full-screen layer and the tab bar take the screen's height, not the page's. (TC-INV-14a, TC-INV-14b,
  TC-INV-14c, TC-INV-14d)
- The home-bar inset is counted once: the tab bar's own inset padding sits at the screen's bottom edge, with nothing under it.
  (TC-INV-14d)
- Nothing changes anywhere that signature does not hold: a Safari tab, a page short by something else, or a page that already
  equals its screen. (TC-INV-14e)
- Whether iOS then paints those 51pt is his phone's to say: gallery card SCR, after the landing.
### US-R12 The drill board stays still when the app answers me
> **NOT TRUE ON main AS OF #500, AND THIS CLAUSE IS THE TARGET RATHER THAN THE RECORD.** The board still jumps:
> measured at #500 on bundle c37f70f2e989, at 375x730 it goes 339 -> 291 when the red verdict lands and
> 339 -> 265 on the hint. #500 built a fix that removes it (gates/pending/50-drill-verdict-no-jump.js, 98 pass /
> 0 fail against 84/14 on main) and stood down because the same change made the SOLVED state unreadable. The
> remainder is jobs/500-the-drill-reserve-is-measured-and-held-on-an-unreadable-solved-overlay-2026-10-08 and
> the refused tree is on gates/held-trees.tsv. Do not read the bullets below as shipped behaviour.
As a player practising my own mistakes or my own brilliancies, when the app tells me my move was not the one - or
gives me a hint, or tells me I found it - the board does not move or change size, so my eye stays on the position.
- **And when I find the move, nothing that celebrates it may cover, move or replace the text that tells me what I did, and nothing that explains it may disappear on a timer** - the same clause US-R17 carries for puzzles, added at #545 from jobs/suite-never-asserts-after-a-success-2026-09-27. (TC-DR-01, NOT YET EXECUTED: see that row.)
- Kunal reported this twice by hand: 2026-09-20 "Board jumps when the message in red comes up. Thought all of this
  had been tested already." and 2026-09-23 "the chess board just jumped again, I thought we had fixed it across the
  board." Both reports are this clause. (TC-R15)
- The verdict box reserves a CONSISTENT height that does not change between states, so the board's top edge, left
  edge and width are unchanged to within 0.6px when the red ✗ line appears and when the 💡 hint appears, at
  320x568, 360x640, 375x667, 375x730, 390x844, 414x896 and 440x956. (TC-R15)
- The red ✗ line is fully readable without scrolling at every one of those geometries: the box holds at least one
  full line of its own type, and the ✗ message fits inside it. (TC-R15)
- A message longer than the reserve is REACHED BY SCROLLING rather than lost: the box is a real scroller, not a
  silent clip, and scrolling it to the bottom paints the end of the message. This is Kunal's own ruling of
  2026-10-04 on this box - "Don't change the size just allow the player to scroll through the text" - and it is
  what makes a consistent height affordable. (TC-R15)
- Once the attempt is GRADED the goal card above the box has no job, so it yields its space to the explanation and
  the box expands over it, which is Kunal's own answer of 2026-09-22 for this screen. The total reserved height is
  identical in both states, so this costs the board nothing beyond the reserve itself. (TC-R15)
- NOT YET TRUE, and this clause does not claim it: on a SOLVE the board still shifts a few px, because the
  Hint/Show/Reset row collapses at the same moment (pz-bottom 104 -> 52). Measured at #500 as +4 / -4.5 / +5.5
  against +66 / +78 / +74 before the fix. That residual is a different cause and is carried by
  jobs/drill-solved-board-jumps-bottom-row-collapse.


### US-R13 The mistake drill says WHY the better move was better
As a player replaying a mistake from my own game, the drill explains why the move I missed was better than the
one I played, in a comparison, so I learn something from my own game rather than being congratulated.
- Every Mistake/Blunder/Miss captured from a reviewed game stores a `why` built from THAT position's own engine
  data (`out[i]` at the capture site), exactly as the Brilliant branch already does three lines below, and no
  two captured positions carry the same sentence. (TC-R16 A2, A7)
- The sentence names the better move AND the move I actually played, and translates the evaluation into words
  by naming the band, never centipawns and never a signed decimal. (TC-R16 A3, A4, A5, A6, B2, B3, B4)
- The evaluation is in MY frame, not White's: when I am Black and losing, the sentence says I am losing.
  (TC-R16 A8 - the assertion a White-frame implementation fails and nothing else in the gate catches)
- The hint shown before I solve VARIES WITH THE POSITION. (TC-R16 B5a, B10 - B10 asserts the N hints are all
  distinct and all real, which is the weaker proxy the gate's own note at :201 concedes it to be.)
- And the hint never tells me to look for a forcing move in a quiet position. A position is QUIET when its better
  move is not a check, a capture or a promotion (Kunal, Desk questions/B9-QUIET, 5 Nov 2026). (TC-R16 B5c, with its
  predicate held by TC-R16 B5c-PREDICATE; TC-R16 B5b still asserts the hint is not the fixed generic string. B5c bites
  only on a captured card whose better move is quiet, and gate 51's reference game captures none - e7b4 is a check
  and e6d7 a capture - so on that fixture the gate prints that B5c DID NOT RUN, never a PASS. A fixture with a quiet
  card is the remaining gate-side work, jobs/clauses-cite-assertions-that-do-not-assert-them-2026-09-28.)
- The whole explanation fits the verdict box HORIZONTALLY at every geometry in THE DRILL SEVEN, 320x568 through
  440x956 (see THE GEOMETRY SETS, NAMED ONCE, above). (TC-R16 B6 - verdict `scrollWidth <= clientWidth`)
- And the box does not grow to make it fit: the reserved parent's `scrollHeight` stays inside its `clientHeight`,
  the 74px cap. (TC-R16 B7)
- And the box's bottom stays on screen. (TC-R16 B8)
- And the board does not move while the explanation lands: its top, left and width each stay within 0.6px from
  just before the solving move to after the verdict renders, at every geometry in THE DRILL SEVEN. (TC-R16 B11b,
  with TC-R16 B11a asserting the before/after pair was really measured. Asserted from #549 item (113); until then
  it was asserted by nothing. Measured at #549 on HEAD 37f44ea: 0,0,0 at all 14 states, which #547's float is why.)
  (jobs/clauses-cite-assertions-that-do-not-assert-them-2026-09-28)
- **AND IT MUST BE RIGHT ON THE ENGINE BRANCH THE DEVICE CHOOSES, NOT ONLY ON THE ONE THE FIXTURE GETS.**
  Every clause above is a promise about a sentence, and the sentence is built from the review's engine output, so
  a clause satisfied on one branch is not satisfied on the other - and the player, not the test, is on the branch
  his phone chose. The two branches and the four fields that differ between them are stated once in THE ENGINE
  BRANCH, NAMED ONCE, at the head of this section; this clause does not restate them. A run that cannot say which
  branch produced its capture has not met this clause. (TC-R16 A0e in `51-drill-explain-why.js`, which asserts the
  capture came from the pooled Stockfish branch - located by its assertion id, not by a line number.)
  **WHAT A0e DOES AND DOES NOT GIVE US, because the difference is the whole clause.** A0e LABELS the branch; it
  does not assert the sentence is correct on the fallback branch, and the gate's own header says why it cannot:
  the fallback is reachable only by a worker that fails to ready, which no `ct_*` can arrange, so the branch is
  INSTRUMENTED rather than driven. The consequence to hold on to is that a GREEN gate 51 on a tree where A0e is
  RED is a green on uncovered code. MEASURED, and this is why the clause is written as a requirement rather than
  a note: on #473 (f3ae36a) at 375x730 with `engine='fallback'`, the drill told a BLACK player whose Mistake lost
  the game that it 'left you slightly better' - TC-R16 A8 red, `bands=['slightly better']` - which is the
  sentence class the #426 veto was raised over, live on the branch the device may choose. **NOT YET MEASURED ON
  THE COVERED BRANCH**: whether that same sentence ships on `sf` is unknown, because no run on a tree where A0e
  is green has been recorded. That run is the job's own next step and it needs a machine where Stockfish readies;
  this clause does not pre-judge it.
  **ONE NOTE ON CITATIONS, KEPT BECAUSE IT IS A MEASUREMENT AND NOT A STYLE POINT.** `gates/verify-log.sh
  --citations` arm (4) is a ratchet on line-number citations in `claude/stories/*.md`. MEASURED in one clone by
  stash and pop at main 97393a6: this clause's first draft took the count from 44 of a ceiling of 48 to 47 -
  three quarters of the remaining headroom for one clause - and all three resolved (0 dead, 0 past end of file),
  so the numbers were right and the instrument was still wrong, because a line number in a story file is the
  thing that goes stale. This job's own `3965` is the proof: true at #473, false by #490. So the line citations
  were replaced by quoted expressions, which grep finds wherever the code moves, and the only one left in this
  section is the single `chess.jsx` line in the named block above. The arm counts OCCURRENCES and not distinct
  targets - naming one citation twice counts twice - which is the right design for a ratchet and the wrong thing
  to be surprised by.

**NOT YET A CLAUSE, moved out of the acceptance list on 2026-10-03.** *Where the engine data does not support a
shape, the sentence says less rather than guessing: a plausible wrong explanation is worse than a short true one,
and the motif named is the BETTER move's own, never the one I played.* This was written as an acceptance bullet at
#426 and cited no case id - its only parenthesis was "(#426; Q1 in the lane record is still open with Kunal)". A
clause whose citation is an open question is not a pass condition, so it sits here, named and unenforced, until
Q1 is answered and a case id is allocated for it in `claude/stories/TEST-CASES.md`. It is NOT deleted: the
requirement is wanted. (jobs/clauses-cite-assertions-that-do-not-assert-them-2026-09-28)

### US-R16 A game I am in the middle of is not thrown away when I look at something else
As a player who taps the house mid-game to check the Daily 3 or a lesson, I can get back to the game I was
playing, and nothing takes it away from me without asking.
- Leaving the Play screen by the house (⌂) does not end the game: the position, the move list and whose turn
  it is are all still there when I come back. (TC-R19 E1)
- The screen I come back through SAYS a game is in progress and OFFERS me the way back into it. The app already
  does exactly this on the other side of the product - leaving a review and reselecting Review offers
  '‹ Back to your analysis' (TC-R24) - so this is the same rule applied to Play. (TC-R19 A, B, C)
- 'Start game' over a game I have not finished either keeps that game or asks me first, the way Resign asks me
  first (#375). One tap must not be able to destroy a game I am winning. (TC-R19 D)
- A difference the player cannot read is not a way back: a sheet that merely LOOKS different over a live game,
  with no control that offers the game and no words that name it, does not satisfy this story. (TC-R19 A vs B/C;
  this clause exists because negative control NC2 passes A alone.)
- **AND THE RULE IS ABOUT EVERY CONTROL THAT REPLACES THE GAME, NOT ABOUT ONE BUTTON. (TC-R45, added #471.)**
  Wherever I can reach it - the More sheet's 'New game', any Game-setup choice in the hamburger menu (who I am
  playing, the clock, my colour), or a lesson's 'Play this position vs Computer' - a control that would replace
  the game I am in: (5a) asks me first (TC-R45a); (5b) asks in the SAME WORDS at every such control, "Tap again to
  discard your game" (Kunal's B9C-CONFIRM-WORDS answer 'same-words', 10 Nov 2026), with a Game-setup choice I tapped
  still turning amber so I can see which one the second tap must be (TC-R45b); and (5c) the thing I must tap twice
  is the same thing both times (TC-R45c). SPLIT AT #550 item (75) [jobs/us-r16-clause-5-bundles-three-claims-under-one-
  case-2026-10-06]: the clause used to carry all three under the one id TC-R45, so a fix satisfying (5a) with four
  different wordings read as satisfying the clause.
  A game that has just FINISHED counts: it is still mine to review, and Review is only offered from the result
  screen, so discarding it discards the only route to it. AND A POSITION I HAVE LOADED BUT NOT YET MOVED IN
  COUNTS - one I sent over from a review, opened from a lesson, or PHOTOGRAPHED off a real board. It has no
  moves in it, so anything counting moves thinks there is nothing there; it is the one kind of game I cannot
  get back by replaying, which makes it the one that most needs asking about. Two things this clause deliberately does NOT ask for: a control that destroys nothing because
  there is no game yet still works on one tap, and Rematch still works on one tap, because the game is over and
  replacing it is what that button is for.
  WHY THE CLAUSE IS WRITTEN AT THE CLASS AND NOT AT THE BUTTON: the bullet above was satisfied by #469, which
  guarded 'Start game' and published the class as "2 found / 1 fixed / 1 left". One grep found at least eleven,
  two of them measured discarding a live game at 3 plies -> 0. A clause written about one control is a clause a
  fix to one control can close.
- **AND THE SCREEN MUST NOT OFFER ME A GAME THAT IS ALREADY GONE. (TC-R46, added #474.)**
  The way back into my game, and any warning about discarding it, are only honest if the game is still there.
  When something else has already replaced the board - a lesson I opened, a puzzle I started - the way back is
  not offered at all, and nothing warns me about discarding a game I no longer have. Measured on the shipped
  #473 build at 375x730: three moves into Pass & Play, then a lesson and back, the sheet read 'Resume your
  game in progress (2 moves played)' while the move row behind it was ALREADY EMPTY, and tapping the row gave
  me the starting position. A promise the app cannot keep is worse than the silence it replaced, because I act
  on it.
  WHY THIS CLAUSE IS ABOUT ONE QUANTITY AND NOT ABOUT ONE DOOR: the row was computed from `playHist` and the
  board from `game`, two different pieces of state, so they could disagree on screen nine pixels apart. A
  clause written door-by-door would need re-auditing every build, and the count below is the proof of that
  rather than a figure to rely on. What this story asks is that the screen read THE BOARD - the thing I can
  actually see.

  THE CENSUS THIS CLAUSE USED TO CARRY IS WITHDRAWN, AND NOT REPLACED [R18]. This register published "17 of
  this app's 21" and `chess.jsx` published "SIXTEEN of this file's 21"; #477 measured both wrong, published
  "17 of 22" in their place, and withdrew that too when both of its antagonists independently broke it. The
  figure has now been wrong three times in four builds, and the diagnosis is not carelessness.

  **NO INTEGER IS THE ANSWER, BECAUSE "REPLACES THE BOARD WITHOUT SETTING `playHist`" IS NOT A PROPERTY OF A
  CALL SITE.** `doMove` (`chess.jsx:4327-4453`) is one function body holding **seven** `setGame` sites
  against **one** `setPlayHist`, and the fallthrough commit two lines below that guard is reached with mode
  `learn` in demo and with analyze and `anaMode` off - paths on which the guard never fires. So one site
  both pairs and does not pair, depending on a mode the question does not fix. Scoped per statement the
  answer is 18; per enclosing function, which is what "in the same handler" literally says, 11; per
  reachable path, 18; and over only the sites that REPLACE the board rather than ADVANCE it by a ply - which
  is this clause's own wording - 11 of 14. Each is defensible, each is a different sentence, and a reader
  told to trust the command over the figure gets a different number from the one printed beside it.

  SO THE CLAUSE RESTS ON THE INVARIANT AND THE MECHANISM, WHICH NEED NO NUMBER: the row and the board were
  two pieces of state that could disagree, and the fix is that the screen reads THE BOARD. `chess.jsx`'s own
  comment gave the right reason not to make a census load-bearing - "it would rot as the app grows" - and
  then three builds proved it by rotting. The useful fact for a future reader is the mechanism, not the
  tally: **#475 added a board-replacing site (`loadExternalSolved`, `15bb881`) that sets no `playHist`, and
  nothing in this project noticed**, which is exactly why a door-by-door clause would need re-auditing every
  build and this one does not.

NOTE ON THE ID [#469]. US-R16 was reserved by the test-authoring lane on 2026-09-28, when the highest story
ON MAIN was US-R13; main has since reached US-R33, and US-R16 is still free there, so the reservation was
honoured rather than renumbered. `claude/stories/SUITE-AUDIT-2026-09-14.md` uses the id US-R16 for
something else entirely (the mate move line, against its own TC-R13). That is the two-id-space collision
this project already records as item 5 of the test-lane queue, not a duplicate introduced here: that file
is a frozen 2026-09-14 audit in the claude.ai project's id space, and no sentence of the form "US-R16
passed" is safe across the two until it is unwound. Said here so the next reader does not resolve it the
wrong way.

### US-R17 Once I solve a puzzle I can read the whole explanation
As a player who has just solved a puzzle, I can read the explanation of what I found in full, without any of it
being cut off, and the board does not move underneath me while I read it.
- **When I get something right, nothing that celebrates it may cover, move or replace the text that tells me what I did, and nothing that explains something may disappear on a timer.** Added at #545 from jobs/suite-never-asserts-after-a-success-2026-09-27, which measured that the suite took no assertion after a success - where four of Kunal's thirteen findings live. (TC-PZ-01 for the solved card; TC-PZ-02 for the RANK UP overlay on the 10th Novice solve.)
- **And before the RANK UP, nothing on the Puzzles screens names me by the rank it is about to award:** the roadmap heading and the puzzle header chip name the TIER and my progress into it ('Novice puzzles · 0 of 10', '🌱 Novice 0/10'), so 'you reached Novice' at the 10th solve is news (Kunal, questions/B8B-RANK-UP, wording; jobs/pz-rank-up-announces-a-rank-the-screen-already-showed-2026-09-28). (TC-PZ-TIER for the roadmap heading; TC-PZ-CHIP for the header chip.)
- The explanation WRAPS onto as many lines as it needs rather than being ellipsed on one line: on a phone the
  box holding it is not `white-space: nowrap` and not `text-overflow: ellipsis`. (TC-R20 B, C)
- Every character of the explanation is actually painted inside the box on screen. Not "the box is tall enough",
  which is true of the broken build at every geometry: the characters themselves are counted, and a character
  hidden behind an inner scroller counts as lost. (TC-R20 E - the only clause no partial fix satisfies)
- Nothing hides the rest of it in a scroller I cannot see: the reserved box's own scrollHeight is inside its
  clientHeight, so there is never more sentence below the fold of a 74px box on a tall phone. (TC-R20 D)
- The BOARD DOES NOT MOVE when the verdict appears. (TC-R20 A "board top and width unchanged across the solve",
  A2 "board width equals the value measured on #427 per geometry" - and NC2 is the naive fix that moves the board
  15px at 375x730 and 56.5px at 390x844)
- And nothing is pushed off the bottom of the screen. (TC-R20 F, `L.over() <= 0`)
- **And the room for it comes FROM THE GOAL CARD, which has done its job by the time I have solved the puzzle.** On a phone
  at least 700 tall the explanation box covers the hidden goal card's place, within 1px on every side (TC-R20 H3, #554); on a
  shorter phone the explanation goes over the board instead, which is his a42 pick (#550), and H3 is not asserted there.
  [R18, #554: this bullet read 'THIS CLAUSE IS ASSERTED BY NOTHING TODAY'; true until #554's H3, written on 2026-10-03.]
- **The goal card stays in its place, hidden, once the puzzle is solved:** it is HIDDEN (visibility:hidden) with its height held
  open, so its space goes to the explanation and nothing below it moves (TC-R20 H and H2). This is the route Kunal chose on 22 Sep
  2026 ('let the explanation take the goal card's space once a puzzle is solved', yes). [R18, #554: this bullet was the conditional
  'IF the goal card is still present, its goal line fits in full', written 2026-10-03 while the route was thought undecided, and
  TC-R20 H was the disjunction 'the goal card is absent OR its goal line fits', which both fix routes satisfied. The disjunction left
  TC-R20 H at #550 (item (118)); this clause now names the route, so deleting the card is a spec change, never a silent pass.]
  (jobs/two-of-us-r17s-clauses-are-decided-by-something-other-than-what-they-say-2026-09-29)
- While I am solving puzzles in a row, the box that counts them keeps my streak in sight, with a hint up or without: where the line is too narrow for all of it the
  rating goes first and the streak stays. His one word on it was "Streak". (TC-PZ-STREAKROOM; batch 18 PZ16)

### US-R18 The rating on my review summary is the rating the game carries
As a player reviewing a game whose PGN records what both players are rated, the summary shows me those ratings,
because a four-digit number beside my accuracy reads as my rating whatever label sits next to it - and the one the
app computes is wrong by hundreds of points in both directions on the same game. Kunal read it on 2026-09-23 and
concluded the app could not identify blunders. (Kunal's answer on Desk item q-est-rating-shown-at-all, 2026-09-28:
"show-header. Drop EST from the review summary and show the PGN header rating where the game carries one; show
nothing where it does not.")

- Where the PGN carries WhiteElo and BlackElo, the summary shows those values. Measured by THIS build on main at
  890b8eb (#428) with headers 1523 and 1487: the panel showed ~1945 and ~948 instead, +422 and -539. (TC-R21a)
- No computed rating is presented on the summary. The two errors have OPPOSITE SIGNS on one game, so this is not a
  calibration constant away from being right - which is the measured evidence against recalibrating it. (TC-R21b)
- Where the PGN carries no rating header, nothing is shown rather than a fallback. Measured on #428 with the headers
  stripped from the same game: the panel printed the same ~1945 and ~948, so the number never depended on them.
  (TC-R21c)
- Whatever is shown fits inside its own accuracy column, measured on the rendered spans and not on the flex row
  that clips them. This clause is why the label is `RATING` and not the `RATING (from PGN)` this job's own mockup
  proposed: measured, that label puts the White rating's own span at left -51.8 on a 320-wide phone, 84.8px outside
  its column and off the screen. (TC-R21d)

- The sentence under the panel never contradicts the number above it. Added on antagonist veto at #429: the
  first cut of this fix showed a real PGN rating under the words "Accuracy and rating are rough estimates from
  average centipawn loss, not official ratings" - the INVERSE of the defect being fixed, one string away from
  the line it edits, and invisible to a sweep over `.rating` because that string holds the word with no dot.
  (TC-R21e)
- And what the sentence says ABOUT the rating is true of the rating it shows: where a rating is shown, the
  sentence names the game's PGN as its source and calls no rating an estimate, however it is worded or ordered;
  and the sentence is never simply missing. (#545 item (79): the half the veto proved is the same requirement.
  TC-R21e's 21e-SOURCE and 21e-NONEMPTY lines.)
- Where only ONE side carries a rating header, that side shows its rating and the other invents nothing.
  (TC-R21f)
- The sentence under the panel describes exactly what is on the panel: it speaks of ONE rating when one side is
  rated (and says the game records none for the other player), of the ratings when both are, and of no rating when
  neither is. Before #549 item (94) it was chosen from one boolean and said "The ratings are" over a single number.
  (TC-R21g)
- With several games pasted at once, the rating shown is the analysed game's own: the first game's, because that is
  the game the review loads. Before #549 item (94) the header scan was last-write-wins over the whole paste, so the
  summary printed game 2's rating over game 1's accuracy. What the app does with games 2..n otherwise is not
  settled here. (TC-R56)

NOTE ON THE ID: this clause was handed over as US-R17 by test-authoring at 21:24Z and renumbered here, because
build #428 landed US-R17 (the puzzle explanation) at 22:53Z, 89 minutes later. The handover's id reasoning was
sound when written; it expired before it was applied.

### US-R34 Choosing an opponent on the New Game screen does not play a move in the game I am already in
As a player who is mid-game and opens the New Game screen to look at my options, nothing I touch there changes
the game behind it. The New Game screen is where I DECIDE; the game only changes when I say Start.
- Tapping an opponent tile (Online / Computer / Pass & Play) while a game is in progress plays NO move in that
  game. MEASURED on the build this clause was written against: a Pass & Play game of 1.f3 e5 2.g4, then the
  Computer tile and nothing else, moved the game from 3 plies to 4 and the move the engine played was Qh4# -
  checkmate. The player chose an opponent and lost the game they were playing. (TC-R44 A4)
- Nor does it score that game against anything. The same tap over a FINISHED Pass & Play game moved the
  computer's adaptive strength from 800 to 750 - a game the computer was never in - and said nothing, because
  the message that announces a strength change is painted behind the sheet. (TC-R44 B5)
- '▶ Resume your game in progress' gives me back the game I LEFT, not the game with whatever I tapped on the
  way past. If I tap Computer and then Resume, I am in my Pass & Play game again, with my opponent, my colour
  and my clock. (TC-R44 A6, A7)
- AND THIS CLAUSE EXISTS BECAUSE THE OBVIOUS FIX SATISFIES EVERY CLAUSE ABOVE AND STILL FAILS THIS STORY:
  blocking the move only WHILE the New Game screen is up hands it straight back on the Resume tap. Negative
  control NC2 of 69-setup-sheet-live-game.js is that build; it is green on clause 1 and red here. A guard that
  moves the moment to a different tap has not kept the game. (TC-R44 A6b vs A4a)
- The rule is about the DECISION, not about one tile: nothing on the New Game screen may act on the live game
  before Start. Clauses 1 and 2 are the two effects that were measured doing it; the story is the class.
- What this story does NOT say, named rather than left silent: it does not say the clock behind the screen must
  pause, and it does not say Start must stop asking. '▶ Start game' still arms over a live game (US-R16), and
  starting a new game still discards the old one once the player has confirmed - that is what Start is for.

### US-R15 A control's hit area is its own

As a player tapping a button on a lesson, the action I get is the action I aimed at, because a button whose
painted surface answers for a DIFFERENT button gives me the wrong result with no error to tell me it happened -
and I conclude the button is broken rather than that I missed it.

WRITTEN AT #428 FOR jobs/lesson-action-row-wraps-and-analyze-taps-fire-copy-moves-2026-09-28, AND ITS ABSENCE
IS PART OF THE FINDING. US-INV-05 covers the ROW box: a control fully painted, fully on screen, 43px tall and
unclipped satisfies every one of its bullets and every assertion in gate 48 - and on the shipped #427 a real
click 2px below the word "Analyze", still on its painted chip, at 320x520 raises "Copied!" (#428 measured the letters themselves ~1px clear of the boundary; what is lost is the bottom 4.00px of the 23px chip). The box was never the thing that was lost.

- Every painted pixel of a control - its chip, not only its letters - answers for that control. Measured as a hit test down the control's own
  centre line over its INK (a Range over its contents), not over its box, and run in BOTH directions over
  every pair of controls that can overlap - because a fix that raises one control's z-order moves the theft to
  the other and satisfies a one-way scan. (TC-R18 A2, A3)
- And there is no y inside a control's own box at which it stops answering for itself. This is the half that a
  lost-ink count alone does not carry: a partial fix can clear the ink and leave the invisible padding under
  the word still firing the neighbour. Measured by stepping the boundary at 0.125px, because Chromium snaps
  hit rects to LayoutUnits and an integer scan and a half-pixel scan disagree by one row at the edge.
  (TC-R18 D4 - the assertion NC2 is the control for, and the one the job's own agreed amendment did not ask for)
- Where a row of controls can wrap, the property holds on both sides of the wrap boundary, not only where the
  suite's existing columns happen to land. The wrap state itself is NOT the clause: a correct fix may make a
  row wrap at more geometries and is still correct if no control's ink is lost. (TC-R18 C2)

### US-R27 The MOVES row's two chips stay on one line
As a player in a lesson on a narrow phone, when I look at the MOVES row I want Analyze and Copy on the SAME line as the label, so that neither chip ever sits under the other and a tap lands on the control I aimed at. CHECKABLE: at every width the app supports, the two chips report the same top to within 1px (one line), the pair's width plus the row's gap plus the MOVES label is no wider than the row's content box, and the remaining slack is at least 8px - not merely non-negative, because the shipped build clears the boundary by 0.06px at 375x568 and a font fallback moves a label by more than that. Extends US-R15 (a control's hit area is its own): US-R15 says the hit areas must not overlap, this says the layout that creates the overlap must not occur.

NOTE ON BOTH IDS [#430]. US-R15 and US-R27 are free in THIS register and were checked against it before they
were written (grep of claude/stories/ and gates/ at 9087c28). They are NOT free in
claude/stories/SUITE-AUDIT-2026-09-14.md, which carries its own unrelated "US-R15 no console errors" and
"US-R27 play a position out and come back". That document is a separate, older id space and this register is
the real one (prompts/build-run: "the real id space of claude/stories/TEST-CASES.md"); the collision is
flags/suite-id-collision-tc-r, already open, and is not refiled here [R25]. Recorded so that the next reader
who greps the whole tree and finds two US-R15s knows which is which.

US-R25  The Review list offers every game the connected account has, bounded only by a limit the app STATES ON SCREEN, and the number of games it can show NEVER depends on which month it is. A player who has not played this month still sees their history. (Kunal, 2026-09-23: "Why are there only 47 games in review. There should be thousands." A cap is correct here - the public API serves one month per request, rows carry full PGNs, localStorage is about 5MB for the whole app - so the clause names BOTH halves: state the limit, and do not let the calendar set it.) Checkable: with 300 games in the months before this one and none in this one, the list is non-empty and holds rows dated outside this month; the stated limit is readable on the list; and what was fetched is still there after a reload.  #432 AND THE LIMIT IT STATES MUST BE THE LIMIT THAT ACTUALLY BOUND, which is the half of this clause #431 satisfied only by accident. There are TWO bounds in the code (ACCT_GMAX games, ACCT_GMONTHS months) and #431 printed the games one unconditionally, so a player with a THIN BUT LONG history - a few games a month for years, the ordinary shape - read "Showing up to 200 games per account." on a list that 6 months had stopped at 30 of their 120, with 90 unreachable by any interaction. "Bounded only by a limit the app STATES" is then false: it was bounded by one the app did not state. Also checkable: with 5 games in each of 24 months the list holds 30 rows and the screen names the SIX-MONTH window and does NOT name a games cap; and with 3 months of 5 nothing bounds the list, so NO limit sentence is on screen at all. And the clause binds ON THE LAUNCH AFTER AN UPGRADE, not only after a fetch: an account imported by an earlier build records no bound, so the app states the games cap when that account sits AT the cap (which is inferable) and states nothing when it sits below it (which is not) - it never names a limit it cannot know bound. #433 AND THE UNITS OF THAT LIMIT MUST BE UNITS THE APP POSSESSES. ACCT_GMONTHS bounds ARCHIVE INDEX ENTRIES and api.chess.com's index lists only the months in which the player HAS games, so "your last 6 months" is a CALENDAR claim the code never computes: antagonist B measured 8 entries spread over 28 calendar months - 4.7x - under that sentence, on rows whose dates carry no year to contradict it. The clause is not satisfied by a limit stated in the wrong unit any more than by the wrong limit. Also checkable: with archive entries at 2023-11, 2024-01, 2024-06, 2025-02, 2025-09, 2026-03, 2026-08 and 2026-09 the screen states a bound in MONTHS OF PLAY and makes no calendar claim smaller than the span of the games it is showing. AND A MONTH THE APP ASKED FOR AND DID NOT GET IS PART OF THE BOUND: if a month request fails mid-walk the games are missing, so the screen says so - rendering nothing there claims the whole history is present, which is the same defect as an unstated cap. Checkable: with three months of 5 games and the middle month answering 503, 10 rows are shown and the screen states that some months could not be loaded. AND A LIMIT THE APP CANNOT KNOW BOUND IS STILL NOT ONE IT MAY CLAIM, WHICH #433's OWN FIRST ATTEMPT BROKE: a store with no recorded bound was written by a build whose cap was one of the two this app has ever shipped, so it is evidence of a cut only when it sits exactly at one of them - a store of 137 rows is not a 137-game cap. Checkable: with 137 or 41 stored rows and no recorded bound, NO limit is on screen. And where accounts were stopped by different bounds, the cap named is the one that applies to the account with the largest cap, qualified for the older ones - naming the legacy cap of 40 over 70 rows on screen is the same defect as naming a cap that did not bind. And reaching the cap is not being cut by it: with exactly the cap's worth of games and the index exhausted, nothing was cut and no limit is stated. #549 item (31) [Amber: flags/amber-549-merged-list-limit-line], Kunal's merge-big on questions/B8B-MERGED-GAMES (4 Nov 2026): A REFRESH NEVER REMOVES A GAME ALREADY HELD. Fetching an account again MERGES what comes back into what the app holds, so a walk that half-fails, or a thin recent window, cannot shrink the list - and what is held survives a reload. The store holds thousands of games (2,000 per account), so the list can grow past what any one fetch returns. Because a merged list holds games older than any one fetch reaches, the stated limit names WHAT IS HELD: how far back each cut account's games go, by the date of its oldest held game ("Games back to Jun 1, 2024; older ones aren't loaded."), never the last fetch's month window or game cap; the store's own cap is named only for an account that sits at it. Games kept by an earlier version move to the larger storage without loss. And when the device has no room to keep an account, the list shows only what was kept and says which account could not be kept. Checkable: 200 games held, then a refresh with 5 of 6 months answering 503 - 200 or more are still listed after it and after a reload; the same refresh twice holds 200 with none twice; a refresh bringing 30 newer games lists 230; 50 games left in localStorage by an earlier build are all in the new store after one launch, and only then is the old copy removed. #549 item (32): AND A REFRESH ASKS ONLY FOR WHAT IT DOES NOT ALREADY HOLD. Opening Review fetches the account once per launch (not on every visit), and that fetch stops at the newest game already held instead of re-reading every month behind it - unless the list is known to be missing a month, which a full walk can fill. Checkable: with 200 games held and nothing new, the relaunch asks Chess.com for the game index and the newest month only and downloads less than half of a first fetch; with 10 games in a new month it asks for that month and the newest held month only, lists 210, and the stated limit reads as before; leaving Review and coming back asks for nothing. #549 item (78) [Amber: flags/amber-549-review-load-older-games]: AND EVERY GAME THE ACCOUNT HAS CAN BE REACHED, by an explicit tap and never by the calendar. Every fetch starts at the newest month, so the list could never reach further back than the first one did; at the end of the list a 'Load older games' control walks back from the oldest held game by one more fetch's worth and merges what it brings, and it is offered only while an account has older games the app does not hold and the store has room for them - so it disappears when the history is exhausted (and the limit line with it) or at the store's cap (which the line then names). And the list RENDERS ONE PAGE (200, one fetch's worth) with a control below it that says how many more it shows and how many are not shown, so a large store does not slow the screen; the count above the list still names every held game. Checkable: with 675 games over 15 listed months, 200 are held after the first fetch, each tap adds only games older than any held, and three taps hold all 675 with no control and no limit line left; with 2250 games the taps stop at the stated cap of 2,000 with the control gone; a launch with 2000 held shows 200 rows and 'Show 200 more games · 1,800 not shown'; a Lichess account pages back the same way. #549 (antagonist A round 5, A2-R5) AND WHAT IS HELD IS NEVER LOST TO A FAILURE THAT IS NOT ABOUT ROOM: only a storage-full (quota) failure may drop an account to make room, and the line then names it; any other failed write (a transient UnknownError, a lost connection) deletes nothing and does not claim there was no room. Checkable: with an older account held and one or two non-quota write failures on a refresh, the older account's games are all still held afterwards (TC-R143). (A3-R5) AND A STORE THAT COULD NOT BE READ IS NEVER SHOWN AS AN EMPTY ONE: on a launch where the saved games cannot be read the screen says so and that nothing was deleted, and an account removed on such a launch stays removed once the store reads again (TC-R144). #549 item (103), jobs/follow-a-player-not-reimport-2026-09-23 (Kunal, 23 Sep 2026: "I'd like to see his brilliant moves without actually having to keep importing them"): AN ACCOUNT ONCE IMPORTED IS FOLLOWED, NOT RE-IMPORTED. Besides the account in the username box, each launch refreshes at most ONE other stored account, the one fetched least recently, and only when its last fetch or try is more than a day old - so a watched player's new games arrive without being typed in again, and chess.com is asked politely. That refresh is quiet: it shows no progress or error, and a failure removes nothing. Checkable: three followed accounts last fetched 2h, 30h and 50h ago - the launch asks for the 50h one only and adds its new games to what it held; the next launch asks for the 30h one; when that one answers 503 no error is on screen and its games stay; the launch after asks for no followed account. #549 item (104), jobs/finished-chesscom-daily-games-come-into-review-by-username-when-each-ends-2026-11-03 (Kunal, 3 Nov 2026, "Both": a teacher and student go over each Chess.com daily game right after it ends): A CHESS.COM GAME COMES INTO REVIEW ONCE IT HAS ENDED AND NEVER WHILE IT IS BEING PLAYED. With a username set, a finished daily game is in the Review list on the first check after it ends, labelled Daily, with no manual import; a game still in progress (no end time, no result for either player, or a PGN Result of "*") is never stored, listed or analysed, and no request goes to chess.com's lists of games in progress - Chess.com's fair-play rules count outside help in a live game as a breach whatever the reason. Declining a game in progress is not a month that could not be loaded. Checkable: a month holding one daily game in progress beside a month of four finished games lists the four and nothing of it, holds nothing of it and states no gap; once it is served ended, the next launch lists it once as Daily beside the four (TC-R154, TC-R155).

### US-R35 In a drill I can go back to a position I have already passed, and it is as I left it
*Added #475, from jobs/drill-needs-a-previous-card-2026-09-23, which Kunal raised TWICE.*
Kunal, 2026-09-23: "I also want the ability to go backwards, not just forward, because sometimes I see a
position and I want to come back to it after four or five additional positions." Again on 2026-09-30: "if I
wanna practice something I've already been to".
- Any drill (Your mistakes and Your brilliant moves alike - they are two entry points over one renderer) offers
  a way back to the card before the current one, not only a way forward. MEASURED ABSENT on the shipped #437
  bundle by sit run 19 at 375x812 and 320x568: the complete button set was `['< Review','HINT','SHOW MOVE',
  'RESET','< Review','Next >']` and a regex for previous|prev|back over every visible button returned EMPTY at
  both geometries. Re-measured on #474 (md5 8b958354102b) by gate 72's negative control: still absent.
  (TC-R47 A1)
- Going back one card moves the counter by exactly one, in both directions, and the counter states the card the
  player is on. (TC-R47 A6, A9, A10a, A11a)
- **RETURNING TO A CARD SHOWS THE STATE IT WAS LEFT IN RATHER THAN ASKING IT AGAIN.** This half is not
  decoration: without it a Prev that re-asks a solved card satisfies the clause above and still throws away the
  work the player went back to look at. (TC-R47 A10b, A10c)
- At the FRONT of the queue the control is present and visibly inert, not absent - a control that disappears
  moves the row underneath the player's finger, and a row that can appear must reserve its space. Tapping it
  there does nothing at all and in particular does NOT leave the drill: Next falling off the END of the queue
  is a completion, so exiting is right there; falling off the front is not an event. (TC-R47 A2a-A2d, A4, A11b)
- The drill keeps EXACTLY ONE control that leaves it. Before #475 there were two, both spelled "< Review" and
  both doing the same thing - one in the header and one bottom-left - which is why this clause costs no board
  height to satisfy: the duplicate became the way back. (TC-R47 A3, A11c)
- The queue does not change length under the player mid-drill. (TC-R47 A11d)

AN ID NOTE, BECAUSE THE JOB CARRIES THE WRONG ONES. jobs/drill-needs-a-previous-card-2026-09-23 names its
clause "US-R27 (NEW)" and its case "TC-R37 (NEW)", written by spec-a__1790630194889 on 2026-09-28. BOTH WERE
ALREADY TAKEN in this register when that was written - US-R27 and TC-R37 are the Lesson MOVES row pair - so a
later run following the job verbatim would have created a second US-R27 and a second TC-R37, which is exactly
the one-id-two-meanings shape R45 exists to catch. #475 allocated US-R35 and TC-R47 instead, both beyond the
highest id in use, and filed the cause rather than only working around it.
- *Added #550 item (54), jobs/the-drill-nav-row-rests-under-the-tab-bar-at-320x568-on-main-2026-10-04:* at rest, with nothing scrolled, every
  button in the drill's bottom area (Hint, Show move, Reset, Prev, Next, and Analyse after a solve) is the thing under its own centre on
  every phone in THE DRILL SEVEN, in both drills: none rests under the tab bar waiting for a scroll. (TC-R181)

### US-PL-11 When a game ends, the screen keeps saying how it ended
*Added #434, from the #433 auditor's P1 (jobs/cpu-game-over-says-nothing-three-seconds-later-2026-09-29).*

As a player, when my game finishes — by resignation, checkmate, a flag fall or a draw, against the computer
or against someone sharing my phone — I want the screen to go on stating the outcome after the celebration
has gone, so that I can look at it ten seconds later, or come back to it, and still see that the game is over
and who won.

The clauses, each one measurable:
1. While the result card is up, the card states the outcome. (Already true; asserted so the rest is not vacuous.)
2. Once the card has faded, the outcome is still stated somewhere painted on screen.
3. What it says names the termination AND the outcome, in the terms the game had — not "you" in a two-player
   game, and not an outcome contradicting who actually won.
4. *Split into 4a and 4b on 2026-10-03
   (jobs/us-pl-11-clauses-4-and-6-bundle-two-claims-each-2026-09-30). The two halves are decided by two separate
   assertions in `gates/regress/16-cpu-result-line.js` and a build can satisfy either without the other, so
   "clause 4 passed" was not a statement anyone could make. The NUMBER is kept and the halves are lettered,
   because other documents cite clause numbers in this register and renumbering is not free.*
   - **4a.** Nothing about the transition moves the board. (A7/B7 in `16-cpu-result-line.js` - board geometry
     across the fade, tolerance 0.05px)
   - **4b.** Nothing in the line carrying it is cut without a signal. (A6/B6 in `16-cpu-result-line.js` -
     `nowrap` and `scrollWidth <= clientWidth + 1`. Asserted MORE STRICTLY than written: the gate requires the
     slot not to be cut at all, which satisfies "not cut without a signal" a fortiori. A build that dropped the
     ellipsis while still fitting the width would stay green - the predicate captures `textOverflow` in its
     evidence without asserting on it. Named here and deliberately NOT filed as a job, because no shipped
     behaviour depends on it today.)
5. **It is stated for EVERY opponent.** The adaptive-strength note that only a vs-computer game produces is a
   nicety; it may share the slot but it may never be the reason the outcome goes unstated.
6. *Split into 6a and 6b on 2026-10-03, same job and same shape as clause 4: the presence half and the geometry
   half are decided by different assertion blocks, and clause 7 - added one build later for the board alone - is
   the standing evidence that the geometry half was always a separate requirement. The number is kept and the
   halves are lettered.*
   - **6a. The outcome is stated in EVERY ORIENTATION.** (E1-E6 / F1-F6 - the presence half, and the half Kunal
     would actually notice, because a phone held sideways stating no outcome at all is the defect the clause was
     written for.)
   - **6b. And the board does not pay for it.** (E7/E8 / F7/F8 - board geometry.)

   *(Added #435, from
   jobs/landscape-drops-the-status-row-at-game-over-...-2026-09-29.)* Clauses 1-5 were written and gated at
   375x730 and 320x568 only, and were all GREEN on a build where a phone held sideways stated no outcome at
   all: chess.jsx:5616 did not render the carrier row when the game was over and `wide`, so at 730x375 the
   scan returned [] for every opponent. A clause that is true at the geometries someone happened to test is
   not the clause; holding the phone the other way is the same player in the same moment. And the board must
   not move as the outcome arrives - measured on #434, the board shrank 224.00 -> 192.00 at the instant the
   game ended in landscape, because the bottom tab bar returned and its 62px spacer was paid for out of the
   board. A row that can appear must reserve its space, in both orientations.
7. **The board's size in landscape is a property of the SCREEN, not of how the player got there.** *(Added
   #436, from jobs/landscape-board-shrinks-8px-on-a-rotation-round-trip-2026-09-29, found by #435's
   antagonist A.)* Clause 6 pinned the board across the game ENDING; this pins it across the player's ROUTE.
   A phone opened sideways and a phone rotated into landscape are the same phone on the same screen and must
   show the same board. MEASURED on the shipped #435 bundle, live game vs Pip: a fresh landscape launch gave
   224.00 at 730x375, 844x390 AND 667x375, while rotating out to portrait and back gave 216.00, 232.00 and
   216.00 - each screen's own analytic cap. One value across three screens whose correct answers differ is
   not a derivation, and that is what identified 224.00 as an artifact: a boardTrim written by the board-fit
   loop (chess.jsx:2763) from an unsettled first-paint frame, which survived because `over` - the only
   quantity that loop acts on - is exactly 0 in every SETTLED landscape state, so nothing could correct it.
   Note which way the harm ran: the NARROWER phone kept 8px it was not owed and the WIDER phone silently lost
   8px it was, so "the board is too small" and "the board is too big" were the same defect.
   **"224.00 AT EVERY WIDTH" IS WITHDRAWN AS A GENERAL CLAIM [R18], in the clause that carried it.** It is
   true of the three geometries above and false as a statement about landscape: swept by viewport HEIGHT,
   #435's fresh board reads 192 at vh 360 where its cap is 200 - there the loop SHRANK by 8 rather than
   growing - then 224 at vh 375 and 390, 248 at vh 414, 264 at vh 430. The artifact is roughly +/-8 AROUND
   the cap and geometry-dependent, not one wrong number. Both of #436's antagonists broke the generalisation
   independently, from different doors. The CLAUSE is unharmed by the correction, because what it asserts is
   that the fresh render must agree with the fitted one - not that either takes a particular value - and
   antagonist B measured #436's one-shot size equal to #435's post-nudge size at all twelve heights it swept.
8. **A game nobody can win ends as a draw, and says why - offline and online.** *(Added #549 item (92), from
   jobs/draws-insufficient-material-and-dead-positions: "the game ends in a draw when no mate is possible, offline and
   online".)* Insufficient material (K v K, K and one minor v K, bishops all on one colour; #547) and a dead position -
   kings and pawns only, every pawn blocked by a pawn, no capture on, no en-passant square, neither king able to reach an
   undefended enemy pawn - end a Pass & Play or vs Computer game with a card reading Draw and naming the rule. In an online
   game the player whose move makes it so pushes the draw with that move (endBy material or dead, as stalemate already
   was), and the card heads it Draw and names the rule rather than "Draw agreed". The dead-position rule is SOUND, NOT
   COMPLETE: a position it misses plays on (a dead position with pieces, or a fortress, is not called). Cases TC-PL-065,
   TC-PL-066, TC-PL-067 in `gates/regress/29-draws.js` blocks (H), (I), (J).

### US-PL-12 A finished game stays finished, whatever ply I am looking at
*Added #437, from jobs/the-control-row-is-keyed-to-the-ply-shown-not-to-whether-the-game-is-over-2026-09-29,
found by #436's auditor pass at 375x730 after interaction. US-PL-11 is about the screen going on STATING the
outcome; this is about the screen going on BEHAVING as though the game is over. They were one defect wearing
two faces and are two clauses because the fixes are in different places.*

As a player who has just been checkmated, I want to step back through the moves to see what happened, and I
want the screen to keep treating the game as finished while I do it — so that the controls under my thumb are
still the ones a finished game offers, and nothing invites me to act on a game that is already decided.

The clauses, each one measurable:
1. **The control row a finished game shows does not change when I step back through it.** Same controls, in the
   same order, at the same positions. MEASURED on the shipped #436 bundle at 375x730, Pass & Play, 1.f3 e5
   2.g4 Qh4# then Back twice: the row went from [Moves, Back, Forward, Review, Rematch, More] to
   [Moves, Back, Forward, Hint, Flip, More]. Review and Rematch left x=191 and x=254 and did not come back
   until the player stepped Forward to the end again — so the two things a player most wants after a loss, see
   the game and play again, were the two things stepping back took away.
2. **No control anywhere on a finished game is enabled and inert.** A control that cannot act is either absent
   or visibly disabled — the app's own idiom, which it already uses at a 0-move resignation where Review is
   disabled:true at opacity 0.6. That Hint had disabled:false and opacity 1 and did nothing at all: the
   64-square signature was byte-identical across the tap. The instrument was shown able to move before its
   stillness was believed, which is what this repository demands of an absence claim — and the ATTRIBUTION is
   stated rather than blurred, because a clause that borrows another pass's coverage is claiming coverage this
   suite does not have: the #436 AUDITOR measured the same tap moving that signature in THREE live states
   (vs-computer at 4 plies, Pass & Play stepped back one ply, Pass & Play live at the same 2-ply position);
   #437's own gate re-derives the instrument in ONE live state, at each of two geometries. Both are real, they
   are different measurements, and only the second one runs on every build.
3b. **AND THE SCREEN GOES ON STATING THE RESULT WHILE I STEP BACK, NOT ONLY OFFERING THE RIGHT CONTROLS.**
   *Added #473, from jobs/play-status-slot-loses-the-result-on-one-back-tap-2026-09-30, the
   uat-internal-challenger's P1. Case TC-PL-037.* The one status line a phone has
   (`[data-ct="play-opening"]`) is where the result lives once the result card has faded — #434 bought that
   slot for the result and #435 made the row render in every play state — and it was keyed to the previewed
   ply exactly as the control row was. MEASURED on the shipped #471 bundle (md5 40c8cdb1bcff) at 375x730,
   375x568 and 320x568, Pass & Play, 1.f3 e5 2.g4 Qh4#, +4.4s so the card has gone: the slot reads
   "Checkmate! · Black wins" and ONE tap on Back empties it, painted result-vocabulary hits 1 → 0. A player
   who has just been mated and taps Back once — the ordinary thing to do after a mate — is on a screen that
   states no result at all, which is #434's own zero-hit state restored on Kunal's geometry.
   **AND THE DISMISSED RESULT CARD MUST NOT COME BACK.** `_resultKey` was ply-keyed too, so Back reset the
   fade timers and Forward restarted them: measured on #471, the card re-opened over the board reading
   "Checkmate!Black wins" on every Back/Forward round trip, for ever. Neither half was in the job; the second
   was found by sweeping the class rather than by driving it.
   **WHY THIS CLAUSE EXISTS SEPARATELY FROM CLAUSE 1.** #437 wrote this story from the CONTROL ROW it had
   measured, and clause 4 names the cause correctly and in full — but the slot was not in view, so the sweep
   that closed the row left the row's own status line behind. Three builds and 2831 green assertions passed
   over it, because every input in the suite reached game over by RESIGNING, and `playEnd` is not ply-keyed,
   so the one arm that could never fail was the only arm anyone drove. A clause is only swept as wide as the
   surfaces its author had on screen.

3. **It holds in the bottom sheet too, not only in the row.** The More sheet offered **Resign** on a finished
   game stepped back — [New game · Resign · Analyze · Copy moves] — and `resign()` returns immediately on
   getStatus(game), so it was a second enabled-but-inert control of the same mechanism. Nobody had reported
   this one; it was found by COUNTING the class rather than by reading a grep, which is the only reason it is
   in the same build as the first.
4. **The cause is that the question was asked of the wrong object, and the clause is written against the cause.**
   `isOver` is getStatus(boardGame), and boardGame is playHist[pvIdx] while a preview is live, so it answers
   "is the position on the board terminal" — right for the board, wrong for the chrome. The chrome asks
   "is the GAME over", which is playEnd or getStatus(game). Note where this had already been discovered: the
   takeback block at chess.jsx:3940 carries a comment saying exactly this ("isOver is NOT usable here ... on a
   finished game it reads false as soon as he steps back a move") and worked around it for itself alone. A
   lesson filed as a fact about one call site does not travel; this clause is what it should have become.
5. **THE DEFECT WAS NARROWER THAN THE JOB ASSUMED ON ONE AXIS AND WIDER ON ANOTHER, and saying only
   "narrower" was itself a half-truth that #437's antagonist A corrected [R18].** Narrower in TERMINAL KINDS,
   as set out below. WIDER in LAYOUT BRANCHES and in SURFACES: the swap is `(!wide&&_gameOver)`, so a whole
   orientation was outside the diagnosis (clause 7), and the More sheet was outside it entirely until the
   class was counted (clause 3). The terminal-kind half: The old predicate was `(isOver||playEnd)`, so the playEnd term was already
   independent of the previewed ply: a game ended by RESIGNATION or by a DRAW was never broken. Only the
   getStatus half was, which means checkmate and stalemate. The case drives all three terminal kinds anyway,
   and that is exactly what discriminated them — every red on the #436 control is in the checkmate block.
   Anyone reading the job would have expected 3 of 3 to redden and 1 of 3 does.

6. **What the finished-game row gives up must be given up BY DECISION, not by accident — and this clause is
   written the way it is because #437 got it wrong in both directions before getting it right.** The row drops
   Flip when the game ends. The source comment at chess.jsx:6273 claimed the More sheet carried it; MEASURED on
   every bundle, it did not — the only "Flip board" item in the file belongs to the REVIEW sheet. So #437's
   antagonist B was right that fixing clause 1 closed the last route to flipping a finished game, and #437 then
   added Flip to the play sheet to restore it. **That was wrong, and the full suite caught it**: Kunal had
   already answered the question at #390 — `decisions/q-play-flip-gameover` (on the old Agent Metrics artifact 7UnnqXyJ5knRwB4t1qHaiN - not the tracker or the Desk; located at #547, item (177)), choice *"Flip a finished game in
   Review instead"*, with no holding note. So the route to flipping a finished game IS the Review screen, by his
   decision; this row is right to drop Flip, the play sheet is right not to carry it, and
   `gates/regress/46-play.js`'s assertion that Flip is nowhere after a game ends is ENDORSED rather than merely
   recorded (its own "NEEDS-KUNAL K-PL-4" label is stale by five builds and is filed separately). What clause 1
   removed was an ACCIDENTAL route that existed only through the defect — stepping back rebuilt the live row and
   Flip came back with it — and removing that is consistent with his answer rather than a regression against it.
   The measurable form: on a finished game, at the terminal ply and at every previewed ply, Flip is offered
   neither in the row nor in the play sheet, and the wrong source comment does not come back.

7. **The clause binds in every ORIENTATION, and #437 does NOT satisfy it — stated as a residual, with the
   number.** *(Added #437 from both its antagonists, who found this independently from different doors.)* The
   row's swap is `(!wide&&_gameOver)`; #437 fixed the second operand and left the first, and its gate is
   portrait at both geometries, so `wide` is false in every one of its browser sessions and this state is
   unreachable by it. MEASURED at 730x375, Pass & Play, at the TERMINAL PLY with no Back tap: the row is
   Moves · Back · Forward(disabled) · Hint · Flip · More — no Review, no Rematch — Hint is 27x51 at x=362
   y=216 with disabled:false, and tapping it leaves the 64-square signature byte-identical, with the
   instrument validated moving in the same session and geometry three taps earlier. Identical on #436, so it
   is pre-existing and not a regression; it is the same defect, unfixed, in the orientation the clause also
   covers. A second half comes with it: the side rail [233,26,494,216] has clientHeight 216 and scrollHeight
   241 at game over, so the bottom 25px of all six controls — half of a 51px row, their own centres included —
   is unpainted and not hit-testable, recoverable only by scrolling a rail that shows no affordance.
   `jobs/landscape-game-over-keeps-the-live-row-and-the-rail-clips-half-of-it-2026-09-30`.

### US-PL-13 When I finish a game holding the phone sideways, I get the same screen as when I hold it upright
*Added #438, from jobs/landscape-game-over-keeps-the-live-row-and-the-rail-clips-half-of-it-2026-09-30, which
BOTH of #437's antagonists found independently from different doors and which #437 handed over on the pen.
US-PL-12 is the same complaint one axis over: it made a finished game keep behaving as finished across a
STEP BACK, and this one makes it behave as finished across a ROTATION. TC-PL-034's own "NOT COVERED" list names
both gaps this closes - "vs-COMPUTER as the opponent" and "LANDSCAPE at any geometry" - so this is a named gap
closed rather than a new discovery.*

As a player who has just lost a game with the phone turned sideways, I want the controls a finished game offers
- see the game, play again - to be the ones under my thumb, all of them tappable, so that turning the phone
never costs me the two things I want most after a loss.

The clauses, each one measurable:
1. **A finished game offers Review and Rematch at every orientation.** The swap was written
   `(!wide&&_gameOver)`, so it happened only in portrait. MEASURED on the shipped #437 bundle at 730x375, 844x390
   and 667x375, by mating in portrait and rotating: the row read [Moves, Back, Forward, Hint, Flip, More] at all
   three - no Review and no Rematch anywhere on the screen, at the moment the player most wants both.
2. **Nothing a finished game offers is enabled and inert, at any orientation.** That landscape Hint had
   disabled:false and did nothing: a mouse click AND element.click() both left the 64-square signature
   byte-identical, against an instrument shown in the same session and the same geometry to MOVE it in a live
   landscape game. This is US-PL-12 clause 2 extended to the axis it did not cover.
3. **Every control in that row is tappable down its whole height, including its own centre.** MEASURED on the
   shipped #437 bundle by sampling every 4px down each control's 51px box: Pass & Play gave 6 of 12 points with
   the first dead point at dy=27, and **vs COMPUTER gave 0 of 12 on all six controls with every centre dead** -
   the row ran to y305.5 against a rail that stops painting at 242. So in the mode most games are played in, the
   entire control row was unreachable on a finished landscape game. A control that is painted but cannot be
   touched is worse than one that is absent, because the player keeps aiming at it.
4. **The finished-game chrome does not cost the player the controls.** The mechanism behind clause 3 is that the
   side rail is exactly as tall as the board and its content at game over was taller: the wide-only "Review this
   game" button (52px) and, vs the computer, the bot chip, the Elo pill and the Elo slider (39px together) are
   laid out ABOVE the control row and pushed it out of the painted window. Chrome that states something a second
   time must never displace a control that can only be in one place. The bot chip was a literal duplicate - the
   same probe read two "Pip" chips, one in the player bar and one below it - which is the finding #435 acted on
   when it removed a wide-only duplicate strength chip from this same screen.
5. **It survives a step back.** Stepping back through a finished landscape game keeps all of the above. This is
   not the same assertion as clause 1 in a second state: on the shipped bundle a MATED game un-clipped on a step
   back (the button unmounted, because `isOver` reads the previewed ply) while a RESIGNED game stayed clipped for
   the rest of the game (because `playEnd` does not), so the defect was intermittent for one ending and permanent
   for the other. #437's handover note said stepping back un-clips; that is true of checkmate only, and the
   correction was found by driving both terms of `_gameOver` rather than one.
5b. **"Landscape" here means the rail layout, and that is a WIDTH threshold, not an orientation.** Antagonist A
   made this precise and it matters for reading every clause above: `wide` is
   `vp.w>vp.h && (vp.w-RAIL-48)>=360` (chess.jsx:2761), so a 568x320 or 480x320 phone held sideways takes the
   PORTRAIT layout, has no side rail at all, and was therefore already correct before this build - the swap
   fired there on #437 through the `!wide` branch. The rail/stack breakpoint sits at or below 640px wide.
   So this story fixes every geometry that HAS the defect, which is not the same sentence as every landscape
   geometry, and the difference is worth keeping because a pass at 568x320 is not evidence for this fix and a
   failure there is not evidence against it. (That screen has its own, worse trouble, and it is not this
   build's: jobs/landscape-320-tall-is-unusable-and-a-mate-cannot-be-played-2026-09-30.)
6. **A LIVE landscape game is untouched.** It still offers Hint and Flip and neither Review nor Rematch, and it
   still hides the Elo chrome. This clause exists so that "make the finished screen right" can never be satisfied
   by making every screen the finished one - the cheap fix that would satisfy clauses 1 to 5 and break every game
   in progress.


ID NOTE, because this project has already paid for one id collision (flags/suite-id-collision-tc-r). US-PL-01
to US-PL-10 and TC-PL-001 to TC-PL-030 are cited by gates/regress/46-play.js as living in
`claude/stories/PLAY-LANE-2026-09-14.md`, and THAT FILE IS NOT IN THIS REPOSITORY — measured, `ls
claude/stories/` returns MENU-LANE-2026-09-15.md, README.md, SUITE-AUDIT-2026-09-14.md, TEST-CASES.md and
USER-STORIES.md and nothing else. So this id is allocated one past the highest number that file's own consumer
names, and it is recorded here, in a file that IS in the repository, rather than in a document no session can
open. jobs/story-and-case-ids-have-no-claim-register-2026-09-28 is the open item that would make this safe
rather than careful; this run did not fix it.

### US-PL-14 Once a game is over, it is over: nothing I do on the board can add a move to it
*Added #439, from jobs/a-pawn-can-be-promoted-into-a-game-that-already-ended-on-time-2026-09-30, found by #438's
auditor pass and measured by #438 as pre-existing on the #437 bundle. US-PL-12 and US-PL-13 are the same
predicate on two other axes - a finished game must keep behaving as finished across a STEP BACK, and across a
ROTATION. This one is the axis underneath both: a finished game must keep behaving as finished when the player
TOUCHES THE BOARD. The job that asked for it names only the promotion picker; the clauses below are wider than
that because the measurement was.*

As a player whose game has just ended - I resigned, or my clock ran out - I want the game to be finished, so that
the move list I then review is the game I actually played and nothing else.

The clauses, each one measurable:
1. **After any ending, the board accepts no further move.** The guard was `getStatus(game)` for checkmate and
   stalemate, which reads the BOARD and therefore misses every ending that is not on the board: resign, a clock
   flag, and the #414 auto-draws. MEASURED on the shipped #438 bundle at 375x730 and 320x568: a RESIGNED game
   accepted a legal move and wrote it into the move list, vs Computer (plies 4 -> 5, `3.Bc4`) and Pass & Play
   (1 -> 2, `1...e5`); a game lost on TIME did the same (4 -> 5). A MATED game correctly refused (4 -> 4), which
   is what locates the hole in `playEnd` rather than in the status check.
2. **A choice the game was waiting on is dropped when the game ends, not left live.** MEASURED at 375x730 with a
   1-minute clock: with the promotion picker open, White's clock flagged, the result card read `Time! Black wins`
   and the control row had correctly swapped to the finished-game set - and the picker was still up with four
   enabled 52x52 buttons. Tapping the queen appended `5.fxg8=Q` to a game that had already ended (8 plies -> 9)
   and took the captured-material readout from +2 to +13. The picker's buttons call the move committer directly,
   so clause 1's guard does not reach them: this is a second hole, not the same one twice.
3. **Dropping it means clearing it, not hiding it.** `fullReset` - what Rematch and New game call - resets the
   ending, the board, the clock and the move list, and never touched the pending promotion choice. So a fix that
   only stopped PAINTING the picker would leave the choice set and raise it over the NEXT game, holding the dead
   game's moves. MEASURED on a bundle built that way (md5 14905f6f0ce3): the reported defect is closed, every
   other assertion in gate 65 goes green, and Rematch raises a stale picker.
4. **And a live game is untouched.** A game in progress still accepts moves, still opens the picker on a
   promotion, and still completes it: measured at both geometries, a white queen stands on a8 afterwards and the
   move row reads `5.bxa8=Q`. Fixing clause 1 by refusing the board, or clause 2 by never painting the picker,
   would satisfy every clause above and break the app; gate 65's E block is that pair of controls.

5. **And "the board" means the board, not one way of touching it.** The first candidate for this story guarded
   the tap path and left the DRAG path open: a piece picked up while the game was live and released after the
   ending still committed. MEASURED at 375x730 with a 1-minute clock - the clock flagged with the piece held, the
   result card read `Time! White wins`, and releasing it appended `3...Nf6` with no error. The guard therefore
   sits on the move COMMITTER rather than on its callers, which is what makes clause 1 a property of the game
   rather than a property of however many input routes someone has remembered to enumerate.

Cases: TC-PL-036, and TC-PL-075 for the picker of clause 2 in a clocked game against the computer (#557). Gate: gates/regress/65-promotion-after-gameover.js.

*Clause 5, and the mode term in clause 4, were both added after the #439 antagonist pass vetoed the first
candidate. The story is stronger for them and neither was in the job that asked for this work.*

## US-R31 - a move is only called a sacrifice when it actually gave something up

*As a player who also reviews on chess.com, I want "!! Brilliant" to mean I gave up real material and it
worked, so that the one grade the app gives out most sparingly still means something when I see it.*

1. **Material given up is net, and it is not "what is standing on the square now."** A move that lands a piece
   on a square the opponent can win is a sacrifice only to the extent of what the exchange actually costs,
   after every recapture. MEASURED on the shipped #439: a pawn promoting onto a contested empty square scored
   the FULL value of the piece it became - `b8=Q` read `sac=9 isSac=true ok=true` on
   `2r4k/1P6/8/8/8/8/8/K7 w` - so a beginner who queened a pawn and lost it was congratulated for a brilliant
   nine-pawn queen sacrifice. Queening a pawn and losing it gives up A PAWN; the app now reads `sac=1`.
2. **And it is not a rule about promotions.** The same expression, with no promotion anywhere, scored
   `837883427478 37.Qf6+` at `sac=9 ok=true` - a queen trade offered with check, in a game chess.com records
   zero Brilliants in. Promotions and that queen check are ONE defect, so the app decides this by asking
   whether the landing square was empty, not by asking whether a pawn was promoted. A fix that special-cased
   promotions would have left the queen check exactly as it was.
3. **And en passant is a capture.** Its landing square is empty, so a rule written only around "was the square
   empty" routes it to the wrong arm. A pawn taking a pawn en passant gives up nothing and must read `sac=0`.
4. **And a real sacrifice is still a real sacrifice.** The two moves this project agrees with chess.com about
   must be untouched: `842181539640 19...Bxh3` (the one Kunal found by hand at #420) still reads `sac=2` and
   `848639339156 22...Qxc3` still reads `sac=8`, both still Brilliant. Clause 1 could be satisfied by a measure
   that returned 0 for everything, and clause 4 is what stops that: over all 697 plies of the nine-game answer
   key corpus the gate fires on EXACTLY those two, where #439 fired on three.

Case: TC-R41. Gate: gates/regress/68-brilliant-sac-empty-square.js.

*Clause 3 is in this story because nothing in the corpus could have found it: there are 0 promotions and 0
en-passant captures in all 697 plies, so the input class this whole story is about was absent from every
measurement that had ever been taken of this gate. Clause 4 exists because the first candidate built for
clause 1 - net the exchange on EVERY path, which is more principled - measured 19...Bxh3 at 1 and so lost the
reference brilliancy. Making that candidate work needs the sacrifice threshold moved from 2 to about 1, which
is Kunal's decision and not this lane's; it is routed with its numbers rather than taken.*

### US-GL-01 The gallery asks me only for what is still outstanding, and asks for it so I can act without a reply
*Added #451, from jobs/preview-gallery-flush-and-load-current-asks (priority 10). Kunal, 2026-09-22: "whatever you
need from me have it saved in the preview gallery first make sure that the preview gallery is flushed of everything
that you don't need anymore or that's already been provided just put the items that you need in there and exactly
how you need it so all I have to do is essentially record it and upload it to you". The gallery had no story clause
at all before this, which is part of why eight cards pinned to builds #366-#373 survived eleven builds: nothing said
what the list was FOR, so nothing said when an entry should leave it.*

As the person the fleet depends on for everything a sandbox cannot see - Apple emoji ink, iOS Safari, real touch,
real safe-area insets, signed-in state, engine timing on my own phone - I want the Preview gallery to hold exactly
the things still waiting on me, each written so I can record it and upload it without asking what was meant, so
that opening it costs me no triage.

The clauses, each one measurable:
1. **The list holds only outstanding asks.** An ask leaves the list when it has been provided, when it is no longer
   needed, or when it is not yet due. MEASURED at #451: of the four asks the job carries, one was already provided
   (Desk item flatlake-chesscom-review, choice "sent", 2026-09-22T21:30:50Z) and one is not due (it is added by the
   build that closes the last of three named drill jobs, all three still status "ready"), so the list holds two.
2. **A card states what to capture, the exact taps, and where to put it, and nothing else.** No card explains a
   build number or justifies itself to him; the reason a card exists belongs in the tracker, not on his screen.
3. **Nothing in the list is there for the test harness's benefit.** This is the clause the #451 flush exists for.
   The eight cards it removed were simultaneously Kunal's ask list AND the only route five gates had into the states
   they assert over, so the list could not shrink without taking the suite down with it - MEASURED, by doing it:
   deleting them took gates 10, 11, 12, 13 and 14 RED in one suite, every one on a `locator.waitFor` timeout for a
   card that no longer existed. Fixtures the harness drives are a separate list, under their own heading, labelled
   on screen as not an ask. A queue that cannot be emptied is not a queue.
4. **Every card fits the phone it is read on.** No card's box paints past the viewport and no card's ink is cut
   horizontally, at 320 wide and at 375 wide. Vertical scrolling of the list is correct and is not a cut: the list
   is its own scroller, and this project has filed two false P0s by reading a scroller's range as spill.
5. **A card that reports a measurement reports what the browser actually says.** Where a card exists so that one
   screenshot settles a number - card 1 exists because the record carries two different heights for his phone and
   names this card as the thing that decides - the figures it shows are asserted against the live browser values,
   not merely rendered. A readout that can be stale is worse than no readout, because a screenshot of it looks like
   evidence.
6. **A card says which of the two modes it is, and the screen's general instructions are derivable from the cards
   rather than contradicting them.** *Added #452, from jobs/the-gallery-ask-queue-states-three-different-deliverables-for-one-situation-2026-10-01.*
   There are exactly two kinds of ask: one the app can drive itself to the state for, and one that is a job on
   Kunal's own account which no recording can perform. The screen had ONE mode baked into the header and the
   Play-all button ("One recording is the whole test", "Each card drives itself", "Upload the clip") while the CARDS
   had two, so one screen stated three different deliverables for one situation and a reader could not tell whether
   to send a video or two stills. The mode is declared on the card, as data, and the header states both modes and
   devolves the deliverable to the card that knows it. This clause REFINES clause 2's "and nothing else": the mode
   is part of what to capture, not decoration.
7. **An instruction for a card he has to drive himself does not expire while he is still doing it.** *Added #452,
   from jobs/gallery-card-2-instruction-vanishes-before-its-task-can-start-2026-10-01.* MEASURED on the shipped #451
   bundle at 375x730: the manual card's instruction was first seen at 76ms and gone at 9154ms, while its own task -
   open a game, Analyze, open the summary, screenshot the grade rows for both players - takes 20 to 60 seconds by
   this repo's own gates/drive/review.js:5. So the instruction vanished two to seven times over before the first
   step could finish, leaving him on the Review list with the task text gone and the gallery closed behind him. A
   manual card's instruction now persists until he hides it, and the bar stays `pointerEvents:none` so it cannot eat
   the very taps it is asking for. A self-driving card still expires on its own hold, which is asserted separately
   so that "make it persist" cannot quietly become "make everything persist".
   **Its cost is bounded, and on purpose** (#549 item (88), jobs/a-held-gallery-instruction-hides-the-home-dev-row-for-an-unbounded-time-2026-10-01,
   the orchestrator's ruling of 4 Nov 2026): while any instruction is up, Home deliberately hides its dev row
   (Preview and feedback), because build-run 6d keeps that chrome out of a recording. The hide lasts only as long
   as the instruction: a timed one clears on its own single timer (one pending clear at a time, cleared before every
   new instruction, so an earlier card's timer cannot take down a later one), and a held one clears on the bar's
   own Hide or Back, after which the row is back on Home. TC-GL-012.

## US-R32 - what the Puzzles screen counts as a Lichess puzzle is a Lichess puzzle

*Added #460, from jobs/the-brilliant-drill-banks-online-puzzle-credit-without-bound-on-main-2026-10-02, which
antagonist A raised at #459's diff door as the generalisation of the defect it had been sent to audit.*

1. **A drill solve is not a Lichess solve.** The two drills built out of my own games - "Practice your
   mistakes" and "Your brilliant moves" - are positions from games I played, reached from Review. Solving one
   does not add to "Online puzzles (Lichess) - N solved", and does not put the card into the store that
   counter is computed from. MEASURED on the shipped #459 bundle at 375x730: solving one seeded brilliancy
   card took that counter to 1 and banked the id `lichess:mine:<fen>` beside real Lichess puzzles, for a
   player who had opened none. The cause is that `puzzleFromMistake` hands `_lichessObj` the id `'mine:'+fen`
   and `_lichessObj` prepends its own `'lichess:'`, so a drill card arrives downstream looking like one.

2. **Nothing I can repeat without limit may bank progress without limit.** The brilliancies drill never
   deletes its card - the delete effect keys on the drill being the MISTAKES one - so the same position can be
   solved again for as long as I like. MEASURED on #459, three solves of ONE retained card: streak 1, 2, 3;
   pzBest 1, 2, 3; XP 120, 123, 126; the daily puzzle goal bumped three times; and the online count stuck at 1
   the whole way, because the one guard that existed bounded the COUNT and nothing bounded the rest. A screen
   that says I have solved one puzzle while my streak says three is two readouts of one quantity disagreeing,
   which is the shape this project has shipped before.

3. **The credit is decided by what the card IS, not by how I answered it.** #459 closed the same leak on the
   mistakes drill by keying on how the accept was reached, and that could not reach the brilliancies drill at
   all, because on a brilliant card there is no grade to key off. The question "may this solve bank Lichess
   credit" is a question about the card's provenance, and it is asked in one place.

4. **And a real Lichess puzzle still counts.** This clause is a bound on what may be taken away as well as on
   what may be given: the daily puzzle and a pack puzzle still advance the count, the streak and the XP, and
   are still recorded so they are not counted twice. A change that stopped crediting everything would satisfy
   clauses 1 to 3 and break the feature, so TC-R42 asserts this on BOTH bundles.

*WHAT THIS CLAUSE DOES NOT SETTLE, and it is Kunal's:* whether drill work should earn puzzle XP and the daily
bump at all, bounded to once per card. #460 removed that credit along with the false attribution, because the
two came out of one call, and recorded the cost as an amber default on
flags/amber-460-drill-solves-stop-earning-puzzle-xp-and-the-daily-bump rather than deciding it. Stores written
before #460 keep their inflated numbers; no migration was shipped, on the #449 precedent that deleting a
player's recorded achievements is not a build default.

### US-R32 clause 5, ADDED IN THE SAME BUILD AFTER THE ANTAGONIST PASS - and it is a correction to clause 1 as much as an addition

**A drill neither builds nor breaks my Lichess puzzle progress.** Clauses 1 to 3 above say a drill solve must
not CREDIT the puzzle counters. They are silent on the other direction, and #460's first candidate shipped
that silence: `pzBreakStreak` (chess.jsx:3888, called from the miss branch of the solve handler) had no
provenance term either, so a wrong move in a drill still destroyed a streak built on real Lichess puzzles -
while clause 1's guard had just removed the only way drilling could rebuild it. MEASURED on that candidate at
375x730 with a live streak of 5: one fumble took it to 0 and solving the card left it at 0, where the shipped
bundle on main reads 5 -> 0 -> 1. So a fix written to stop a drill inflating my progress had made a drill able
to destroy it and nothing else, which is worse for that player than the defect being fixed.

The predicate is the same one, at the sibling site, and it is asserted as TC-R42 block E. The class is two
sites and not one: the credit at the solve branch and the debit at the miss branch. #460's own first published
`classSwept` of 1 found / 1 fixed is **withdrawn**; the sweep was counted over "call sites of `onlineSolved`",
which is the wrong predicate, rather than over "a place that decides whether a drill card moves Lichess
progress", which is the right one. Found by this build's antagonist A at the diff door.

## US-R20 - a grade count names a set of moves the player can reach, and the number equals that set
As a player reading my game review, when I look at the grade table and then at the moves themselves, I want
every number to name exactly the moves it counts, so that tapping a number takes me to one of them and counting
them by hand gives me back the number I tapped. CHECKABLE, two clauses with zero tolerance: (1) for every
rendered grade row, the displayed count equals the number of plies the MOVE SCREEN badges with that same grade
for that side, counted from the painted badges and never from a fixture constant; (2) for every rendered row
whose count is above zero and which is not disabled, a real click changes the view away from the summary AND
lands on a ply whose painted badge equals that row's label. A count that names no reachable move is not rendered
as an enabled control.

WHY A NEW CLAUSE AND NOT AN EXISTING ONE. The two visible consequences are different failures of one rule - a
count that disagrees with its moves, and a count that navigates nowhere - and no clause in this register ties a
NUMBER to the SET OF MOVES IT NAMES. Written for the class: it binds every grade row, not the Best row and not
the Book row. Measured on origin/main's shipped bundle c299c6a093cf at #464: on the Opera Game the Best row
reads 5 for White while the move screen badges 8 white moves Best, and the Book row's click leaves the view on
the summary every time, because 'Book' is never a cls.label while the counter reassigns book plies to it.

A CONSEQUENCE OF CLAUSE (1) WORTH STATING, because it is what the fix actually does: the grade a ply is
PRESENTED as has to be one rule, read by every element that presents it. #464 made that rule `effCls` and
pointed the counter, the summary jump, both verdict chips, the board square tint, the board badge and its label,
and the grade-coloured play-it-out button at it. What this clause does NOT require is that the same rule govern
BEHAVIOUR: a book ply that was objectively an inaccuracy may still offer the better move, and four call sites
are deliberately left reading the raw class for that reason.

NOTE ON THE ID [#464]. US-R20 is free in THIS register, checked by grep of claude/stories/ before it was
written. But the block the spec run reserved on 2026-09-28, "US-R20..US-R29", is NOT free: US-R27 is already
taken in this file (#430) and US-R31 and US-R32 are taken above it. So the reservation was made against a
register that had already moved past parts of it. Only US-R20 itself was verified free and used. Same shape as
the note under US-R27 and as flags/suite-id-collision-tc-r, which is already open and is not refiled here [R25].

US-BN-01  **As the build lane, when I ask whether a build number is free, I need the answer to be wrong in the safe direction only.**  The build number is the key the whole record hangs on — flags, gate logs, RUN-LOG rows, case results, the dashboard and every "shipped at #NNN" claim key off it — and `gates/build.sh` refuses to stamp only a number it can SEE on `gates/build-numbers.tsv`. So `issued` for a free number costs a gap, which costs nothing; `free` for a spent number costs a second tree under one name, which is the #416 defect that this project has never fully unwound and which cost a rebase at #375. **The register must therefore be able to answer that question about every number any commit in this repository names, and it must say what it measured over when it answers.**  NOT A PLAYER-FACING STORY: this is tooling and records, and it is written down because the definition of done requires a clause and because the alternative — a tool whose contract lives only in its own header — is how `check` came to be read as the stampability predicate it is not (#454). The clause it is held to: a number named by any commit TEXT on any ref - subject or body, in the `#NNN` form or the hashless `Build NNN` form this project's early history used - is `issued`, not `free`; and a measurement taken over a partial history (a shallow clone) is reported as partial rather than as clean.  **AND THE CLAUSE DELIBERATELY OVER-APPROXIMATES "SPENT", WHICH IS A POLICY CHOICE AND IS ARGUED RATHER THAN ASSUMED.** #454's own register row rejected an unanchored scan because it "also returns cross-references like '#125' in 'Friends: cloud functions (request/accept/list/remove) for #125', which was never a build number" - and that is true, and #465 records #125 anyway. The reason is the asymmetry this story opens with: a number recorded that nobody used costs a GAP, and the register's header says a gap costs nothing and must never be tidied away; a number left `free` that somebody used costs a second tree under one name. The two error directions are not comparable, so the cheap one is the one to take. What must NOT be claimed - and was, in this build's first draft, until antagonist A refused it with #454's own row - is that every number swept in is a genuine build number. Some are cross-references. Recording them is the point, not a defect.  CASE: TC-BN-001, run by `gates/buildnum-selftest.sh`.  WHAT IT DELIBERATELY DOES NOT CLAIM: that the register can see a number minted in another live container and not yet pushed. It cannot, by construction — the repository half is the half that works with no network — and that gap is tracker `docs/buildnumber`'s job, which is why neither half replaces the other.

US-P01  **As the closer, when I verify a job someone has marked fixed, I need every case id and story id that job cites to exist in the repository registers, or I cannot check the fix against anything.**  R08 makes every defect job carry a case id and a story clause; an id that resolves to no register line turns a fixed outcome into a claim nobody can check. Added at #545 with its case TC-R17 (jobs/story-and-case-register-frozen-at-380-2026-09-27). The ids are joined from the tracker side by `gates/audit/tracker-cited-ids.sh`, run by hand against an export, and the count of ids that resolve nowhere is a ceiling that may only fall.

US-P02  **As anyone reading a figure this project reports about itself, I need to re-derive it from rows stored beside it, and each row must say the build, the geometry and the concurrency it was read under.**  Two benchmark runs reported +453.0 and +519.6 as one mean and stored no rows, and the disagreement cost six days without settling; once rows were kept, the cause was that each reading depended on how many analyses ran at once (jobs/review-accuracy-and-grade-counts-depend-on-machine-load-2026-10-04). So: (1) a reported mean stores its rows, its N is their count, and the mean equals the mean over exactly those rows; (2) every row carries its build, geometry and concurrency, because a corpus with no concurrency recorded is as unauditable as a mean with no rows. Case TC-SUITE-267. Added #545 (item (53); jobs/tc-r16-a-reported-mean-must-be-re-derivable-from-stored-rows-2026-10-04). NOTE ON THE IDS: that job proposed case id TC-R16 and story US-R09. TC-R16 is already the US-R13 drill case in TEST-CASES.md, and US-R09 is "I get out the way I came in", a navigation story, so neither is used. US-P02 was checked free by grep over claude/stories/.

US-P03  **As anyone asking what has changed for a player lately, I need every build that shipped application code to have a row in the feature ledger, or to be named by a check as owing one.**  prompts/build-run procedure 1a-2026-09-19 requires a moved_NNN row in tracker jobs/feature-inventory-2026-09-15 on every feature state change; it was kept for five builds and then skipped for six (#432 to #437) with nothing noticing (jobs/the-feature-ledger-has-no-row-for-six-consecutive-builds-2026-09-30). NOT A PLAYER-FACING STORY: records. The clause: which builds moved application code is DERIVED from the shipped ref (a build gated and never pushed owes nothing), a build counts as accounted for by a moved, movedNote or movedIn row (a note saying nothing moved is an answer), and a reading that cannot see the whole history (a shallow clone) is NOT CHECKED, never clean. What it does not claim: that git can say what a feature became - that sentence is still the run's to write. Case TC-SUITE-381. Added #549, item (116).

US-P04  **As anyone asking which checks in this suite have never been shown able to fail, I need a command to answer that question from records kept beside each check, and every check that has once been shown able to fail must stay counted, or the build that loses it must be refused.**  Before this story, the acceptance criterion "a regression suite that must prove, on every build, that it still fails against a broken build" lived only in claude/process/PROCESS-REGISTER-2026-09-22.md (Testing, 12-13 September) and in no US- id. So R08's 'the story clause that says the app should behave that way' could not be satisfied for any gate (jobs/control-audit-exists-is-red-and-nothing-runs-it, its storyClause). NOT A PLAYER-FACING STORY: records. The clause:
- A gate's control is a CONTROL-RECORD line in the gate file, naming the commit, date, total, red count, scope and what was broken.
- `gates/control-audit.js` reads it and calls the gate covered only while the assertions that record ran are still in the gate.
- The gates it reads as covered are held as a binary by `gates/audit/control-floor.sh`, through gates/control-covered-floor.tsv on the door and the fast tier. A floor gate that stops reading covered is refused, whatever else rose.
- A covered count is a statement about the log it was read against: a gate that has grown past the newest accepted suite log cannot be covered until a newer log exists, and that is reported, never credited.

What it does not claim: that the whole audit is green. It is not, and most gates are still uncovered. Case TC-CTL-01. Added #550 by test-system helper B.

## US-R33

US-R33  **As a player who has just finished reviewing a game, when I ask to play on from a position, I need the app to refuse honestly if that position is already over rather than start me in a game I have already lost.**  The last ply is where every review of a decisive game ENDS, so "Play from here" there is one tap from the most common resting place in the app. Two clauses, and they are separate because they failed separately when measured:

(1) THE ROUTE MUST NOT START A GAME IN A POSITION THAT IS ALREADY OVER, and the screen must say why it will not. Before #466, at the last ply of 1.f3 e5 2.g4 Qh4# the route opened a real game reading "Checkmate! / You lose" with zero plies and Rematch already offered, and the setup sheet's own banner was BYTE-IDENTICAL to a non-terminal ply's — so nothing on screen distinguished "continue this position" from "start a position with no legal move". The refusal has to name the remedy (step back a move), because a refusal with no way forward is a dead end.

(2) A GAME ENDING THAT NOBODY PLAYED MUST NOT MOVE THE COMPUTER'S ADAPTIVE STRENGTH. Before #466 the instant checkmate wrote `ct_elo` down from 800 to 750 and PERSISTED it, so one tap at a finished review permanently made the bot easier. This clause is about what was EARNED, not about move count: a resign or a flag at move zero is a real player action and still counts, because those endings arrive through `playEnd` rather than through the board's own status.

WHAT THIS CLAUSE DOES NOT CLAIM. Clause (2) is currently unreachable from the UI while clause (1) holds, since the only routes that could start an already-over game are the ones clause (1) now refuses. It is kept as an independent guard for any future caller that bypasses the setup sheet, and it is proved live only by a negative control that reverts clause (1) alone. Said here rather than left to be discovered, which is the #449 inert-arm discipline.

NOTE ON THE ID [#466]. US-R33 was checked free by grep over `claude/stories/` and the whole repository before use. It deliberately sits above US-R32 rather than inside the "US-R20..US-R29" block a spec run once reserved, because the note under US-R20 records that that reservation was made against a register which had already moved past parts of it.

## US-R36

### US-R36 I can narrow the Review list to the games I am looking for, and the screen never lets a narrowed answer read as the whole truth

US-R36  **As a player with hundreds of imported games, when I go looking for the games where I played a brilliancy, or blundered, or that belong to one of my accounts, I need to find them without scrolling — and whenever the list is narrowed I need the screen to tell me it is narrowed, so an empty result reads as a filter and never as an empty archive.**  Asked by Kunal on 2026-09-23 and widened by him the same day (`jobs/review-list-filter-and-search-2026-09-23`): *"might be good to add the ability to filter, so if I want to filter for games where I have brilliancies, or if I want to filter for games that I have blunders, or by the usernames, because I was trying to see [peter-patzer's] games and I couldn't find any. It's a little hard to scroll through that list right now."* and *"I can't specifically filter for his right now. I think maybe there should be some filter on the overall review screen."*  The ask became urgent when #431 raised the per-account cap from 40 games to 200: a filter over 40 games is a nicety, a filter over 200 is what makes the screen usable.

Four clauses, separate because they fail separately:

(1) THE LIST CAN BE NARROWED BY WHAT THE PLAYER ACTUALLY ASKED FOR: by grade — a brilliancy, a blunder, a mistake — and by connected account. A player-name box already shipped before #476 and is unchanged by it; this clause is about the filters that did not exist.

(2) WHENEVER THE LIST IS NARROWED THE SCREEN STATES HOW MANY GAMES IT IS SHOWING, as one readout that changes shape rather than a second number beside the first. Before #476 the header read a bare "N loaded" — a count of what was fetched — and it said that over a list the existing name box had already emptied.

(3) AN EMPTY RESULT NAMES THE NARROWING THAT PRODUCED IT AND OFFERS A WAY BACK. This is the clause the report came from: he looked for one account's games, found nothing, and concluded the games were not there. A blank list under an unchanged count cannot be told apart from an empty archive, and the player has no reason to suspect the control they just used.

(4) A GRADE FILTER OVER A PARTLY COMPUTED TALLY STATES ITS OWN COVERAGE. **This clause exists because the obvious implementation of clause (1) reproduces the complaint that opened the job.** The per-game grade tally is not a stored property of a game; it is filled in by a background pass that walks the list one game at a time, 60ms apart, only while the Review screen is open, and pauses while a manual review computes. With 200 games per account that map is incomplete for minutes after a fetch. So a grade filter answers from however far that pass has got, and a filter that stays silent about it tells a player with brilliancies that they have none — the same false negative he reported, arriving this time from the feature built to fix it. The screen must therefore say how many of the games it is choosing from have been graded, and the denominator must be the set the filter is choosing from rather than the whole list, or the sentence is true of a set nobody is looking at.

WHAT THIS CLAUSE DELIBERATELY DOES NOT CLAIM. (a) It says nothing about the grade tally being CORRECT: the tally is a depth-2 estimate (`analyzeGameCounts` with `rankMoves(pos,2)`) and can disagree with the full review a player sees on opening the game, which is why the row already paints an EST tag and why `jobs/games-list-card-whose-game-and-layout` owns the agreement question. Filtering on the estimate is fine; presenting it as the review's own number is a different defect and is not this clause's. (b) It does not claim the coverage line DISAPPEARS as the pass finishes while the player watches — only that it is absent on a fully graded set. The gap between those two is named in `gates/regress/73-review-list-filter.js`'s header rather than left to be discovered. (c) Result and colour filters were drafted at #476 and REMOVED before the push as scope he did not ask for; they are not part of this clause and one commit adds them if he wants them.

(5) A GRADE FILTER NEVER ANSWERS FROM A TALLY GRADED UNDER A RULE THE APP NO LONGER USES. **Added at #503; clause (4)'s sibling, and it fails separately from it.** Clause (4) is about a tally that is INCOMPLETE - the background pass has not reached a game yet. This clause is about one that is COMPLETE AND WRONG: the tally is cached per game in `ct_gamestats` and the pass skips any game that already has one, which is the whole point of the cache until the GRADER changes. `decisions/brilliant-is-not-gated-by-who-is-winning-2026-09-23` is already decided in Kunal's own words - *"even if one is completely losing before or after, that kind of a brilliant move, it should not matter"* - and drops the `evBefore` condition from the brilliant gate; only its exact floor is still owed by `jobs/grading-convergence-index-2026-09-23`. The day that lands, every cached tally keeps serving counts computed under the old rule, and the brilliancy filter tells a player with brilliancies that they have none. That is the same false negative that opened this job, arriving for a third time: once from the missing filter, once from the partly computed tally in clause (4), and once from a stale one here. So a cached tally carries the grading version it was computed under, and one computed under any other version is recomputed rather than served.

(5b) AND A FILTER NEVER PRESENTS A DECAYING ANSWER AS A COMPLETE ONE. Clause (4) already requires a grade filter over a partly computed tally to state its own coverage. That requirement is about a game with NO tally; it must hold equally for a game whose tally exists and is no longer usable, because to the player the two are the same situation - the screen cannot yet answer for that game. Found by measurement, not by reading: with every entry stale at the real 200-game cap, the blunder filter answered "26 of 200" and decayed monotonically through 27 distinct counts to "0 of 200" over 23.9 seconds while the coverage line stayed ABSENT at all 57 samples, ending on the flat "No games match blunders." - the exact claim clause (3) and its case forbid while games are unanswered. One quantity feeds the coverage line and all three empty-state sentences, so the clause is satisfied by counting a game as unanswered when it has no USABLE tally rather than no tally at all.

WHAT THIS CLAUSE DELIBERATELY DOES NOT CLAIM. **(a) IT DOES NOT CLAIM THAT NOTHING IS STALE TODAY, AND THE FIRST VERSION OF THIS PARAGRAPH DID - WRONGLY [R18].** That version said every tally on a phone was written under the rule still in force, "because no grading change has shipped yet". FOUR HAVE, all on origin/main, each confirmed with `git merge-base --is-ancestor` and by reading its diff: `c30b7a9` (#440, `classify` re-banded onto `winDrop`, 2026-09-30), `8f4cb19` (#449, `brilliantGate`'s sacrifice credit), `996a4b4` (#491, `mateLadder` added inside `analyzeGameCounts`), `b84595e` (#494, `brilliantGate`'s ceiling). `ct_gamestats` has been written since #310, so the pre-#503 estimate population IS genuinely stale, and this build does not clear it. The stamp is kept at version 1 so that nothing is re-graded without a decision, and the decision is Kunal's because the price is real and measured: a full re-grade of 200 entries takes 23.9 seconds, during which the filter's answer moves. Routed as `jobs/bump-grade-ver-to-clear-the-four-shipped-grading-changes-2026-10-09`. What this build delivers is the mechanism, which must exist before the grading change Kunal has already ruled on can ship at all. **(b) It does NOT claim a stale REVIEWED tally is refreshed promptly.** The background pass can only produce a depth-2 estimate, so refreshing a reviewed game would replace better data with worse and flip the row's badge from `gstat-rev` to `gstat-est`; a reviewed tally is therefore left for the next full review of that game, which re-stamps it through the same writer. The consequence was measured and is stated rather than implied: three games with identical PGNs, cached as review+stale, estimate+stale and review+unstamped, paint "1 blunder", "0 blunders" and "1 blunder" on ONE screen after the pass, so the filter is not a function of the game. That is a named residual on the job, not a property this clause claims. **THE FIRST VERSION ALSO JUSTIFIED (a) WITH A HARM THAT CANNOT HAPPEN**, saying invalidation "would drop every REVIEWED game back to an estimate" - which the `src:'review'` exemption in (b) makes impossible, measured on a version-2 bundle where reviewed entries are skipped and no badge flips. Both halves of that justification were wrong and both are withdrawn here.

CASE: TC-R48 (clauses 1-4) and TC-R61 (clauses 5 and 5b), gate `gates/regress/73-review-list-filter.js`.

(6) THE CONTROLS IN THE FILTER HEADER RESERVE THEIR SPACE, SO NOTHING UNDER THEM MOVES WHEN ONE APPEARS. **Added at #507.** CLAUDE.md's standing rule is that a row which can appear must reserve its space, and this header has TWO controls that can appear: the Clear chip, which arrives the moment any filter goes on, and clause (4)'s coverage line, which arrives when a grade filter is on over a set with unanswered games. Both were conditionally rendered, so both moved the list underneath them.

THE TWO FAIL DIFFERENTLY AND THE SECOND IS THE WORSE ONE, which is why this clause names both rather than only the Clear chip. MEASURED on main's own bundle `ebb88c8f76f7` and on `6683fe5db924` with ONE probe across three geometries, so the two readings are comparable (`6683fe5db924` is a SUPERSEDED #507 bundle and is named here because it is what the probe ran on; the bundle that SHIPS is `28f1ff838440` over source `83610da7d7c0`, and these px figures are unaffected because neither later rebuild touched the chip row [#508, R18]): turning on a grade chip makes the Clear chip appear and the chip row wrap from 2 lines to 3, growing **94px to 144px at 320x568 ONLY** - at 375x730 and 375x761 it is 94px and 2 lines in BOTH states and does not move one pixel. The coverage line, by contrast, costs **34px at EVERY geometry including Kunal's own**, and its jump is the UNCOMMANDED one: `_ungr` decays to zero as clause (4)'s background pass walks the list, so the line vanishes on its own seconds after the player stopped touching anything, and the list jumps up under a finger already reaching for a row. #503 measured that decay running through 27 distinct counts over 23.9 seconds.

WHAT THIS CLAUSE REQUIRES. A control that can appear in this header occupies its space whenever the state that can summon it is live, and only its INK is conditional. The Clear chip is therefore always in the layout and is painted only when there is something to clear; the coverage line holds its box for as long as a grade filter is on and drops only its text. A reserved box must also be genuinely INERT - out of the tap path, out of the accessibility tree and out of the tab order - because a box the player cannot see but can press would clear a filter with no visible cause, which is a worse defect than the jump it replaces.

WHAT THIS CLAUSE DELIBERATELY DOES NOT CLAIM. **(a) It does not claim the reserve is free, and the cost is stated rather than implied.** At 320x568 the unfiltered chip row is now 144px where it was 94px, so 50px of a 568-tall screen is held for a control a player who never filters never sees. That is the trade CLAUDE.md's rule prescribes and it is a real cost on the shortest screen; it buys a list that does not move under the finger that is filtering it. **THE SENTENCE THAT FOLLOWED IS WITHDRAWN AS FALSE [#508, R18].** It read: *"At 375 the reserve costs nothing and buys nothing, because the row never wrapped there - so for Kunal's own phone this half of the clause is a no-op and clause (6)'s value to him is entirely in the coverage line."* BOTH HALVES ARE FALSE, AND THEY ARE FALSE AT KUNAL'S OWN GEOMETRY. The account chips share this row, so the NUMBER OF CONNECTED ACCOUNTS moves the wrap boundary exactly as the viewport width does, and #507's figure was taken at one account count. **MEASURED at #508 over three geometries x two account counts, on the shipped bundle `28f1ff838440` and on a one-change control (`00add5c76697`, the Clear chip returned to its conditional render):** with FOUR connected accounts at **375x730 and 375x761** the control grows the row 94px/2 lines -> 144px/3 lines on the tap - a **50px jump, the same 50px the 320x568 reading describes** - while the shipped bundle holds 144px/3 lines in both states. So at 375 the reserve **costs 50px at rest and buys a 50px jump removed at four accounts**.

**AND THE PRICE TAG THIS BUILD FIRST PUT ON THAT IS ITSELF WITHDRAWN, ON AN UPHELD ANTAGONIST FINDING, BEFORE IT REACHED ANYONE [#508, R18].** The withdrawn sentence read: *"it is 6.8% of his 730-tall viewport, spent permanently and also spent by a player who never filters … the boundary between those two counts is NOT measured - three accounts was not driven and no claim is made about it … the trade is Kunal's to settle, so it is routed to the Desk."* The error is not arithmetic — 50/730 is 6.849% — it is **that the figure is taken at an account count Kunal is not recorded as having, while the one he is was explicitly skipped.** `FEEDBACK-INBOX.md`'s #431 entry records his 47 games as played **across three accounts**. **MEASURED at three accounts at 375x730 and 375x761, on the shipping bundle AND on the no-reserve control: 94px / 2 lines at rest, jump 0, on both.** So at his own account count **the reserve costs nothing and buys nothing**, and #507's sentence that this clause set out to withdraw is TRUE there. That is CLAUDE.md's #375 rule — *a gate must exercise the configuration the USER has, not the one the fix was written for* — turned on this build's own framing.

**THE ACCURATE STATEMENT, and the variable is not the one this build first named.** What crosses the wrap boundary is the **total width of the chips**, not the account count; the count is only a proxy for it. Measured at 375x730 the relation is **not monotonic** in the count — 94px/2 lines at one, two and three accounts, 144px/3 at four — and an antagonist measured a four-account state with short labels (`al`, `be`, `ga`, `de`) that is 94px/2 lines, where the reserve costs nothing. The reserve does cost 50px at **one** account (94 against 44), which is the only count measured where that 50px costs a visible game row.

**SO NO DESK QUESTION IS RAISED FOR THIS AND THAT IS THE CORRECTION THAT MATTERS.** The trade as first framed would have spent Kunal's attention pricing a cost he does not currently pay. The measurements live on `jobs/review-list-filter-and-search-2026-09-23` for whoever next touches this row [R20/R32].

**WHAT IS A DEFECT RATHER THAN A TRADE, AND IS FILED:** at four accounts at 375x730 the painted Clear chip's box runs 688.9–732.9 against a fixed bottom tab bar starting at 674 on a 730 viewport, so the control is wholly covered or off-screen at the resting scroll position, `elementFromPoint` at its own centre returns the Home tab, and a real finger tap there does not clear the filter. Measured at one, two and three accounts the same tap works. It is **pre-existing on main** and not caused by this clause; the filter stays clearable by re-tapping a grade chip, which sits well above the bar. **(b) It does not claim every jump on this screen is gone.** The coverage sentence's own box is sized by its own text, and clause (3)'s narrowed wording is longer than the unnarrowed one, so at 320x568 toggling an account chip still moves that box 34px to 50px - a 16px residual, down from 34px, measured and named on the job rather than left for someone to find. **(c) It says nothing about the empty state's position.** A closer screen read the empty state's Clear button as sitting below the fold at scroll origin and proposed moving it; that was measured and WITHDRAWN as a false defect at #507 - the band from the filter row the player has just tapped to the bottom of that button is 291.6px against a 730 viewport and 341.6px against 568, so it fits every geometry, and the reading came from measuring at a scroll origin the player is never at. CLAUDE.md records two false P0s in one night from exactly that confusion and one of them was this screen.

(5) [#549 item (27)] THE FIRST GAME ON THE LIST IS ON SCREEN WHEN I ARRIVE, TALLIES AND ALL, on his phone (375x761) and on the shorter 375x679 column. A tallied row (EST badge, brilliant line, grade counts) is 124px, so what yields the height is the YOUR PROGRESS panel: by his answer on questions/B9-TALLIED-ROW ("collapse") it is one line at the top that opens in place on tap, showing the six tiles and the Achievements row. (TC-R104, TC-R110)

NOTE ON THE ID [#476]. US-R36 was checked free by grep over `claude/` and `gates/` before use; the only hits were this build's own gate file and its manifest row. It follows US-R35 (#475) and continues above the "US-R20..US-R29" block for the reason recorded under US-R20 and restated at US-R33.

US-R37  **As a player stepping through a review, when the position I land on is a forced mate, I need the evaluation readout to say so — never to report the mate as a number, and never to report one thing for the instant before the engine answers and another thing after.**  The review's eval readout has two sources for one quantity: the live full-strength search (`sfEval`), and the per-ply evaluation stored by the analysis pass (`review.analysis[].evalAfter`). The stored one is clamped to ±99 pawns where it is written (`chess.jsx:4015`), and a mated line scores ±99950 centipawns, so EVERY forced mate reaches the readout as exactly ±99. The live search is keyed on the displayed FEN, so it is unavailable by construction for at least one render after every ply change — which means the stored value is ALWAYS what paints first on a new ply, and is what keeps painting on every path where the search fails to answer at all (`sfBestLine` resolves null on five of them; see #389).

Two clauses, separate because they failed separately:

(1) A FORCED MATE IS NEVER PRINTED AS A NUMBER. Before #489 the stored path ran through `Math.max(-9.9,Math.min(9.9,…))`, so a position with mate on the board printed the string `+9.9` — a plausible-looking evaluation, in the same shape and the same monospace pill as a real one, with nothing distinguishing it from a genuine +9.9 advantage. MEASURED on the shipped #488 bundle at 375x730, 375x679 and 390x844: stepping through plies 30 to 33 of the Opera Game paints `+9.9` on all four, 9 to 14 times depending on geometry, before the live search overwrites it.

(2) THE TWO SOURCES AGREE ABOUT WHAT KIND OF THING THEY ARE REPORTING. The engine-line path has printed a mate LABEL for the same quantity since #375 (`chess.jsx:4757`), so before #489 the same position reported a mate one way and a number the other, and which one the player saw depended on a race they cannot see. The clause is about the KIND, not the digits: `M`, `M1` and `M2` are all acceptable readings of one position depending on how much search has happened, and a number is not. Requiring the two to agree digit-for-digit would be the #391 trap — an assertion whose verdict depends on which answer an engine happened to return.

WHAT THIS CLAUSE DOES NOT SAY: it does not promise the mate DISTANCE is exact before the search lands. The stored value carries no distance — the clamp destroyed it long before this readout — so the honest first paint is `M` where a mate exists and `M1` where one is available immediately, and the distance arrives with the search. Promising a distance would need the analysis pass to carry mate through, which is a larger change and is still open on `jobs/review-mate-label-not-plus9-9`.

(3) [#549 item (79)] A SHALLOWER SEARCH DOES NOT TALK THE READOUT OUT OF A MATE. The live probe paints every depth it reaches, so on a ply the stored analysis calls a forced mate its first depths arrive as numbers: MEASURED on the #549 trial bundle before the fix, Lasker v Thomas 1912 at ply 28 (14...Kf4, mate in 3) painted `M`, `+8.1`, `+9.7`, `M4` in turn, and plies 21 and 24 did the same. While the stored analysis says mate and the live search has not itself found one, the readout stays on the stored mate label; once the search reports a mate, its `M<n>` shows. And the converse holds: a REAL evaluation near +9.9 (measured +9.7 to +10.3) is printed as a number at every site and never as a mate. Amber: `flags/amber-549-review-mate-holds-over-shallow-cp`.

CASE: TC-R09c and TC-R09d, gate `gates/regress/20-review.js`.

NOTE ON THE ID [#489]. US-R37 was checked free by grep over `claude/` and `gates/` before use; there were no hits. It follows US-R36 (#476).

---

US-R38  **As a player promoting a pawn, I need the promotion picker to offer MY pieces — the same pieces, in the same colour and the same set, that my side is already wearing on the board.**  The picker is the one place in the app where a player chooses a piece rather than moves one, and until #496 it drew the choice in a way that contradicted the board eight pixels above it.

THE DEFECT THIS CLAUSE IS WRITTEN FROM, measured rather than described. `chess.jsx` chose the glyph SET correctly by side — `const col=promo.g.turn; const gl={w:{q:'♕',…},b:{q:'♛',…}}[col]` — and then painted whichever set it had chosen with a hard-coded `color:'#fff'`. The two Unicode sets differ in FILL and not in hue: `♕` is an outline and `♛` is a solid, so painting both white gave White a hollow white queen and Black a filled white one. A player promoting as Black was offered four white-coloured pieces while every black piece on the board beside them was a dark sprite. The #433 auditor measured it as bright(>170) 2.0% for White against 3.6% for Black over the identical 273x114 crop — the same ink, more of it — which is the number that says this is a colour defect and not a shape one.

Two clauses, separate because they can fail separately:

(1) THE PICKER SHOWS THE PROMOTING SIDE'S COLOUR. Black promotes, Black's pieces are offered. This is the half a player sees and the half the job was raised about.

(2) THE PICKER SHOWS THE PLAYER'S CHOSEN PIECE SET. The picker used text glyphs, so it ignored whichever of the four skins (`classic`, `merida`, `chessnut`, `spatial`) the player had selected, while the board honoured it. A picker that got the colour right and the set wrong would satisfy (1) and still be a screen that does not match the board under it.

WHY ONE CHANGE SATISFIES BOTH: the app already has a component whose whole job is "draw this piece, this colour, in the player's set" — `_Piece` at `chess.jsx:1621`, memoised as `Piece` at `:2446`, which the board itself uses at `:8532`. Rendering it in the picker takes `color` from the same `promo.g.turn` the old glyph map used, reads `_ACTIVE_PIECES` so the skin follows, and its own `useFallback` branch colours by side correctly (`#fff` against `#1a1a1a` with an inverted text-shadow) — **but only on a surface those two colours were calibrated for, which is why clause (3) exists.**

WHAT THIS CLAUSE DOES NOT SAY. It does not say the picker must use IMAGES: the `useFallback` branch legitimately draws text glyphs when the player has chosen the symbol set or when an image fails to load, and it is correct there because it colours them by side. The clause is about which side's pieces and which set, not about the drawing mechanism. It also says nothing about the picker's LAYOUT — the four 52x52 buttons and their placement are block H's subject, not this one's.

(3) THE PIECE IS LEGIBLE ON THE SURFACE IT IS DRAWN ON. A piece the player cannot see is not a piece they were offered, so clauses (1) and (2) are both satisfiable in a way that still fails the player.

**THIS CLAUSE WAS ADDED AFTER TWO UPHELD VETOES AGAINST MY OWN FIRST FIX, AND THE SENTENCE IT REPLACES IS WITHDRAWN [R18].** The first version of this story said the fallback branch "colours by side correctly … so even the symbol set comes out right". That was asserted, never measured, and false. With `ct_pieceSet='symbol'` — one of five chips in the look sheet, so an ordinary setting — `_Piece` draws Black's glyph in `#1a1a1a`, a colour calibrated for a board square. On the first fix's button face (`rgba(var(--acr),.14)` over the `#1f1f30` panel) that composites to **1.33:1**, against a WCAG floor of 3:1 for a graphical object. Before this build the same glyph was painted `#fff` there and read about **12.5:1**. So the first fix traded "legible but the wrong colour" for "the right colour and invisible" — and I looked at the render rather than only the ratio: the glyph's fill vanishes and only its 2px white halo survives, so a black piece reads as a faint WHITE outline, which is the original defect wearing a worse costume.

Both blind antagonists found it independently, from the diff door and from the shipped-surface door, in a pass where neither could see the other.

THE FIX IS THE SURFACE, NOT THE INK: each piece is drawn on the square colour a chess diagram would use, which is the opposite one — `background: col==='b'?TH.light:TH.dark`. Measured across all twelve themes rather than on the default alone, which is what caught the second draft: a flat `TH.dark` face cleared 3:1 on nine themes and failed on three (Dragonstone 1.90 and Royal 2.75 for black, Candy 2.86 for white). The opposite-square face gives **black a worst case of 10.52:1** and **white a worst case of 2.86:1** — Candy, the single cell under the floor, where the glyph carries its own `0 0 2px #000` outline and the sprite carries `#000` strokes, so the fill ratio understates it. That cell is named rather than rounded away.

(4) THE CHOICE HAS A NAME A SCREEN READER CAN SPEAK. Drawing the piece as an `<img alt="">` left the four buttons with no accessible name at all; before this build the text glyph *was* the name, so the change turned "Queen, button" into "button, button, button, button". Upheld veto, one expression: `aria-label` on each button. Recorded as a clause because the gate's J3 pins the empty-`innerText` state, so without it the suite would have required the unlabelled picker.

CASE: TC-R51, gate `gates/regress/65-promotion-after-gameover.js` blocks J and JS.

NOTE ON THE ID [#496]. US-R38 was checked free with `grep -r 'US-R38' .` over the whole repository (0 hits) and against the id list under `claude/stories/`, not one file — which is the mistake TEST-CASES.md records at TC-R22. It follows US-R37 (#489). US-R47 was deliberately NOT taken: it is reserved, un-written, by `jobs/rank-up-verdict-line-is-cut-mid-word-2026-09-28`, and reserved ids are invisible to grep because they live on the tracker and not in the tree.

## US-R50 — a control the app is telling the player to press is the control their finger lands on

**ARRIVED AT #497** for `jobs/the-lesson-cta-centre-hit-tests-to-the-lesson-footer-and-a-tap-closes-the-lesson-at-568-tall-2026-10-04` (band 16, P0). The job asked for this clause by name and said it does not exist: *"The clause that covers it does not exist: nothing in claude/stories/ says a control must be tappable at its own centre. That cross-app clause is part of this job."*

**THE CLAUSE.** When this app puts a dialog over the screen — a full-viewport overlay with a dimmed backdrop, which this app uses for the lesson intro card, the promotion picker and the puzzle celebration — then every control that dialog offers is reachable at its own centre. A tap at the middle of the button the dialog is asking the player to press reaches that button, and not a bar, a tab or any other chrome behind or in front of it.

**WHY THIS IS ABOUT HIT TESTING AND NOT ABOUT LAYOUT, which is the distinction that makes it checkable.** A control can be fully painted, fully inside the viewport, the right size, above the 44pt minimum and still be untappable, because something else is drawn over it and takes the tap. None of the clauses this register already carries can see that: they are about size (US-R15's tap targets), about overflow, and about truncation. This one is about *what the finger reaches*.

**AND IT IS NOT "NOTHING MAY EVER OVERLAP ANYTHING", which would be false and unmeasurable.** A dialog is *supposed* to cover the screen behind it, and the controls behind a dialog are *supposed* to be unreachable — that is what a modal is for. The clause is scoped to the dialog that is currently on top: its own controls must be its own. Measured consequence of getting that scoping wrong, recorded here because it is the whole difficulty: a probe that simply asks "does every button own its centre" reports **12 of 42 lesson states red on a correct build**, and **eleven of the twelve reds are the lesson's own buttons sitting legitimately behind the intro card or behind the ⋯ sheet.** #393 tried three versions of that probe and shipped none of them, correctly.

**WHAT WENT WRONG, so the clause has a measured instance behind it rather than only a principle.** The lesson intro card was a `position:fixed; inset:0` modal at `zIndex:120`. The lesson footer is a `position:fixed` bar at `zIndex:471`. So the footer painted *over the dialog* and won the hit test on whatever part of the card reached its band. On the shipped #496 bundle `01387f706cea` at 320x568:

| lesson | the CTA's box | footer top | what the centre actually hit |
|---|---|---|---|
| Italian Game | 466.20..510.20 | 507 | itself — **this lesson was clean, which is why it hid** |
| Four Knights Game | 487.89..531.89 | 507 | the footer bar; at 75%, `Forward a move` |
| Queen's Gambit | 495.56..539.56 | 507 | `Forward a move`; at 25%, already the bar |
| King's Gambit | 506.41..550.41 | 507 | at 25%, `Forward a move` |
| Petroff (Russian) Defense | 540.28..584.28 | 507 | runs **16px off the bottom of a 568-tall screen** |

A real tap at the CTA's own centre **left the card up**, because it went to the footer; on Queen's Gambit it stepped the demo; and at 375x568 on King's Gambit it hit `✕ Close lesson` and **the lesson closed** — the destructive outcome the job named, reproduced. Nothing scrolled it back: `#root` scrollHeight equals clientHeight at 568, and forcing every scroller to its end left the CTA at the same y, so this was unreachable and not merely below the fold.

**IT IS PER-LESSON, AND THAT IS WHY THIS CLAUSE HAS TO SAY "EVERY CONTROL" RATHER THAN NAME A POSITION.** The overlay is `alignItems:'center'`, so the CTA's y is a function of the card's height, which is a function of the lesson's own content — the idea block is capped at 40vh, the plans block at 26vh, and the Related-lessons row is present for some lessons only. Driven over **every** lesson row of all four groups at 320x568 on the broken bundle: **46 of 170 cards** had at least one of three sample points land off the CTA (Openings 8/97, Gambits 37/53, Endgames 1/20, Tactics 0/0). So there is no single y to pin and no one lesson to check.

**THE SCOPE OF THE FIX, counted rather than called minor [R06, R07].** 27 full-viewport fixed overlays exist in `chess.jsx`; 24 already sit at 470 or above and are clear of both bottom bars. The three below were the intro card (120), the puzzle celebration (`:8018`, 80) and the promotion picker (`:8052`, 60). **The other two were DRIVEN rather than assumed:** the picker reads 0 of 4 controls not-own at 320x568, 375x568 and 375x730, because no fixed bottom bar is on screen during a Pass & Play game at all; the celebration could not be reached and is reported as unmeasured rather than counted clean. Only the intro card is changed at #497. The clause covers all three, because a dialog below a chrome bar is latently wrong whether or not today's content reaches the bar.

**WHAT THIS CLAUSE DOES NOT SAY.** It says nothing about landscape, which is unmeasured. It says nothing about larger accessibility fonts, which would make every card taller and is the obvious way to turn a clean lesson into an affected one — named here as the next thing to measure rather than implied to be covered. It does not say a dialog may never be taller than the viewport; it says its controls must be reachable, and a dialog whose content scrolls satisfies that by scrolling.

CASE: TC-R60, gate `gates/regress/74-lesson-card-hit-area.js`.

**NOTE ON THE ID, AND A NEAR MISS WORTH MORE THAN THE ID [#497].** This clause was first written as **US-R39** and the case as **TC-R52**, and **both were already reserved**. `grep -rn 'US-R39' .` over the whole repository returned only my own new files, which is exactly the false clear TC-R51's note warns about: *"a reserved id is invisible to grep because it lives on the tracker and not in the tree."* Checked properly — against the `storyClause` and `case` fields of all 437 ready jobs — **US-R39 is reserved by `jobs/brilliant-drill-explanation-prints-the-eval-in-the-wrong-frame-2026-09-23` and TC-R52 by `jobs/bench-lesson-complete-has-nowhere-to-go-2026-09-28`**, which has a six-input spec written against it. Seventeen US ids and sixteen TC ids are in that state. US-R50 and TC-R60 are taken instead: one above the highest id known anywhere (US-R49 and TC-R59), rather than filling a low gap, because a gap may be a reservation whose job is closed or parked and therefore outside the 437 I could read. `US-R70` appears in `claude/stories/SUITE-AUDIT-2026-09-14.md` and is NOT a story id — it is a deliberately mutated gallery-card id in a negative-control table, and reading it as a ceiling would have sent the next clause to US-R71.

**NOTE ON THIS CLAUSE'S HEADING LEVEL, AND IT IS A DISCLOSURE RATHER THAN A DETAIL [#497].** This clause is written as `## US-R50`, with two hashes, and `gates/verify-log.sh --citations` arm (5) joins the registers on `### US-` headings with THREE. So **this clause is invisible to that join and is not counted by it**, and I am saying so rather than letting an unchanged number read as coverage. It is deliberate and the reason is arithmetic: arm (5) already reports **REGISTER SELF-CHECK RED on origin/main before this build touched anything** — 3 wrong-width rows against a committed ceiling of 2, measured in a detached worktree at 047256d, so pre-existing and not mine — and it counts **9 stories at zero cases against a ceiling of 9**. A `###` heading here would become the tenth, because TC-R60 is written as a `### TC-R60 (US-R50)` section and the join reads case TABLE ROWS, not case headings. So the convention that makes a clause visible would also push a second pre-existing ceiling over, and a build should not redden a push gate further in order to satisfy a formatting convention. MEASURED BOTH WAYS: with `##`, arm (5) reads identically on this tree and on 047256d — 57 case rows, 32 story headings, 9 at zero cases, 3 wrong-width — so this build moves none of its numbers.

**THE REAL FINDING UNDERNEATH IS NOT MINE AND IS NOT NEW: THE RECENT CLAUSES IN THIS FILE HAVE DRIFTED OUT OF THE JOIN ALTOGETHER.** `US-R38`, written at #496, has **no heading at all** — it was appended as body text — and `US-R20`, `US-R33` and `US-R36` carry `##`. Six clauses in this file use `##` and thirty-two use `###`, so the join's denominator of 32 story headings is not the number of clauses this file contains, and every clause outside it is unjoinable by construction. That is the same shape as #405's frozen denominator: a count that looks like coverage over a set that has quietly stopped being the whole set. Filed with the measurement rather than fixed here, because making all six joinable at once would take the zero-cases count from 9 to as many as 15 against a ceiling of 9 and redden a gate nothing in the push path currently runs — which is its own recorded job.

**CORRECTIONS TO US-R50, MADE BEFORE THE PUSH ON TWO UPHELD BLIND-ANTAGONIST VETOES [R18, #497].** Both vetoed independently and converged; the full list of twelve is on TC-R60. Three of them change what this clause says rather than how it was tested, so they are here.

**(i) THE TABLE'S LAST ROW IS NOT SATISFIED BY #497, AND THE CLAUSE SHOULD NOT HAVE IMPLIED IT WAS.** Petroff (Russian) Defense at 320x568 is in that table with "runs 16px off the bottom of a 568-tall screen", and that sentence is true BEFORE and AFTER this build. Measured on both bundles: the panel is **634.55px tall in a 568px viewport** (-33.27..601.28), the CTA is **540.28..584.28** and the close ✕ is **-23.27..6.73**. Z-index is paint, not layout, so the fix moves none of them. What it does move for that card is the hit test — own 25/50/75 from **false/false/false** to **true/true/(outside the viewport)** — so the button became tappable at its centre and the card still cannot be read in full. **THIS CLAUSE WAS THEREFORE SATISFIED ON 169 OF 170 CARDS AT 320x568 AND UNMET ON ONE — AND AT #498 IT IS SATISFIED ON 170 OF 170 [R18, the number is moved in the document that carried it].** #498 gave the card's panel `maxHeight:'100vh'` and `overflowY:'auto'`, which is the remedy this clause's own words prescribe. Re-swept over all 170 cards of all four groups at 320x568: cards with an UNREACHABLE control **1 -> 0**. Petroff measured `panel -33.27..601.28 h634.55` -> `0..568`; its close ✕ went from 6.73px of a 30px button on screen with zero user-scrollable ancestors to **fully on screen at rest**; its CTA is now below the fold with **one** finger-scrollable ancestor and comes fully into view when that ancestor is scrolled (the panel's full travel is 67px; the 58px figure an earlier version of this paragraph gave is the harness's own minimum scroll step — 49.55 of overrun plus an 8px overshoot — and not a property of the card [R18, antagonist A]), which this clause accepts in terms and which the sentence below already drew the line for. The reachability treatment behind both numbers is `gates/regress/40-reachability.js`'s: only ancestors a finger can scroll, scrolled for real, rect re-read, `scrollTop` restored, never `scrollIntoView`. Gate 74's B1b now asserts exactly that at a ceiling of zero, and #497's `fullyOnScreen` ceiling of 2 is withdrawn as unable to see its own fix — Petroff still has two controls below the fold on the FIXED bundle, so `2 <= 2` held on both trees. Case: TC-R62. The clause itself already draws the right line and is unchanged: "it does not say a dialog may never be taller than the viewport; it says its controls must be reachable, and a dialog whose content scrolls satisfies that by scrolling." Petroff's does not scroll. Filed as `jobs/the-lesson-intro-card-can-be-taller-than-the-viewport-and-nothing-scrolls-it-2026-10-08`.

**(ii) "A TAP CLOSES THE LESSON" BELONGS TO 375x568, NOT TO 320x568.** Counted over all 46 affected cards at 320x568, the centre hits the footer bar on 11, "Forward a move" on 11, a chevron on 5, and `✕ Close lesson` on **none**. The destructive outcome is measured twice, both at **375x568**: King's Gambit and Petroff. And the severity of the whole class is smaller than "46 cards" suggests: on **19** of the 46 the centre still hit the CTA, so the number of cards where the tap is actually lost is **27 of 170**. Both figures are now published together, because the stronger sentence is not supported by the stronger number.

**(iii) THE COST OF THE FIX WAS STATED WRONGLY IN THE SHIPPED COMMENT AND IS CORRECTED THERE AND HERE.** The comment said "nothing needs the transport controls before the demo has started". **The demo has already started.** `selectOpening` fires `setDemoPlaying(true)` three lines before `setIntroCard(true)`, and the build's own gate log records the footer's text as beginning with the ⏸ glyph, which renders only while `demoPlaying` is true. So raising the card above the footer costs a player one extra tap to reach Pause or the ✕ exit, for as long as the card is up — at most 4000ms, or until any tap dismisses it. That is a small and defensible price for a CTA that works, and it is the price; asserting "nothing needs them" without driving it is the same unmeasured-assertion-as-fact that both of #496's antagonists vetoed #496 for, in the one sentence carrying the trade-off.

**AND ONE THING THIS CLAUSE SHOULD RECORD THAT NEITHER THE JOB NOR THE FIX NOTICED.** The intro card has **no re-entry**: the only `setIntroCard(true)` outside `selectOpening` is an "about" button that sits inside a block whose contents are wrapped in `{!lessonFocus&&(...)}` while `lessonFocus` is the same predicate the block tests, so it never renders. The card is therefore only ever on screen in the first moments of a lesson — which is why (iii)'s cost is small, and which also means a player has no way back to the lesson's own idea text once it is gone. Argued from the source by antagonist A, not driven in a browser, and labelled as such. Recorded on the overflow job rather than filed separately, because it bounds that job's exposure.

- (4b) WIDENED AT #547 (item (67); Kunal chose "real-only"): the same principle holds for the whole Review screen, not only
  the filter. A count the screen prints as the games I REVIEWED - the Your progress panel's Games reviewed and Brilliancies, and
  the review badges (Self-Aware at one review, Analyst at ten) - counts only games I gave a full review. The background pass's
  estimates, and old entries that carry no source, are skims and never count as reviews; the panel itself still shows when
  any entry exists, so the Achievements route stays reachable. (TC-R49)

### US-R47 — a box that carries news shows the news, or does not carry it

**ARRIVED AT #502** for `jobs/rank-up-verdict-line-is-cut-mid-word-2026-09-28` (ship-list id 8, priority 13, finishFirst). The clause was drafted **verbatim** on that job by `spec-c__1790639770809` on 2026-09-28 and never written here; #496 recorded that it deliberately did not take the id because it was reserved by that job. This is that write, and the clause text is the job's own, unchanged.

**THE CLAUSE.** A box that carries an event announcement shows that announcement in full, or the announcement is not put in that box.

**WHAT AN EVENT ANNOUNCEMENT IS, because the clause is useless if it reads as "no text may ever be truncated".** An *event announcement* is news: a thing that just happened and will not happen again on this screen — a rank up, a rating change, a game ending. A *state sentence* describes the screen as it now is, and the screen will say it again next time. The app's reward moment concatenates one of each into a single box; in `chess.jsx`, search `Rank up: you reached`, the verdict is the party popper, then either `Solved! ` or the alt-mate line, then the puzzle's own `explain`, then the announcement appended **last** behind a conditional.

**WHY THE DISTINCTION IS THE CLAUSE.** A clipped state sentence costs the player a detail they can recover from the board. News clipped is not recoverable from anywhere on that screen, and because the announcement is appended **last** it is the first thing to fall out of a box that fills up. The defect this clause was written from is the #427 instance: a 593px string in a 362px `white-space:nowrap` box, reading `'. Solved! Mate in 2 - nicely done. . Ra...'`.

**THE STATE OF THE CLAUSE ON MAIN: UNMET, AND THE GOVERNING VARIABLE IS NOT THE LENGTH OF THE STRING.** Measured at #502 on bundle `958b5d4dc8d8` through real play — not injected text — on the rank-up to Master. **The verdict box is not a fixed cap. Its height is computed from the GOAL CARD above it**, so the exposed input is the one with the largest verdict *relative to its own goal card*, not the longest verdict in the app:

| puzzle (absolute index) | goal card, as pz-top | box | hidden | announcement ink | what the player sees of the news |
|---|---|---|---|---|---|
| curated `c7` "Smothered mate" (720), verdict 265 cp, at 375x761 | 161 | 109 / 137 | **28px** | **0 of 26** | nothing |
| the same, at 320x568 | 161 | 109 / 156 | **47px** | **0 of 26** | nothing |
| the same, at 390x844 | 205 | **153** / 178 | **25px** | **5 of 26** | `⬆Rank` |
| curated `c13` "Lasker Trap" (722), verdict 285 cp — **CONTROL** | 221 | 169 / 169 | **0px** | **26 of 26** | the whole announcement |

So a **longer** verdict is whole and a shorter one is cut, because `c13`'s two-line goal card reserves 169px and `c7`'s one-line goal card reserves 109px. The Master announcement is 36 code points: 26 ink and 10 whitespace.

**THREE CLAIMS THIS ENTRY MADE EARLIER TODAY ARE WITHDRAWN, AND THE WITHDRAWN VERSIONS ARE WORTH MORE THAN THE CORRECTION [R18].** Both blind antagonists vetoed the first version and both vetoes were upheld in full.

1. **"The worst reachable verdict is 307 code points, with the alt-mate prefix."** WITHDRAWN. `alt=isMate&&!matchesLine` (search `const alt=isMate`) fires only when the player delivers a checkmate that is *not* the scripted solution, so it is mutually exclusive with solving the puzzle as written, and it is unreachable on every long curated puzzle. The figure also mis-stated the arithmetic: `c13`'s real verdict is 285 cp, not 307.
2. **"The announcement is painted 10 of 41 code points."** WITHDRAWN, and this one was an instrument artefact rather than a slip. The probe credited **every whitespace code point as painted without constructing a Range for it**, and the clause contains exactly 10 spaces — so a clause that is entirely invisible reported "10 of 41". Measured ink is **0 of 26**. `gates/regress/57-pz-solved-explanation.js`'s assertion E carries the same whitespace floor and should be fixed in the same edit.
3. **"The player is shown `⬆ Rank up —` and no more."** WITHDRAWN as fabricated from that artefact. At 375x761 and 320x568 the player is shown **nothing** of the announcement; only at 390x844 do five ink characters survive.

**AND TWO THINGS THAT MAKE THIS LESS SEVERE THAN THE FIRST VERSION CLAIMED, recorded because overstating a defect spends the register's credibility.** The box is `overflow-y:auto` with a zero-width scrollbar, so the news is behind an undiscoverable drag rather than destroyed. And the celebration modal raised by the same solve **says the rank in full, at every geometry measured**, before the player dismisses it — so "the box is the only place the news is said" was false. What survives is the clause itself: once the modal is dismissed the box is the only carrier, and it shows none of it.

**THE CLASS HAS TWO MEMBERS IN THAT BOX AND EXACTLY ONE VIOLATION.** `chess.jsx`, search `Checkmate! That works too!`, prepends the same kind of news on the external and drill path into the same box — and the comment beneath it already records it overflowing at scrollHeight 91 / clientHeight 74 at 375x730. It **satisfies** this clause, because it puts the news FIRST and lets the explanation fall out instead. That is a shipped precedent for the remedy below, in the same element, and the first version of this sweep claimed the class had "exactly one live member" and missed it.

**WHAT THIS CLAUSE DOES NOT DECIDE.** Four changes satisfy it — put the news first (precedent above); cap the explanation; give the news its own row; or leave it to the modal and keep it out of the box — and they differ in what the player reads and what the screen costs. That is not a choice the run that found it may make [R45]. Routed with the measurement and a recommendation.

CASE: TC-R58, and the gate is owed by the test-authoring lane [R17].

### US-R72 The lesson board does not get smaller because something appeared for a moment
As a player working through a lesson on a short phone, the demo board is as large as the screen allows, and it
stays that size for the whole visit — it does not end up smaller than it started because a note, a label or a
font arrived a frame late.

- The board is maximised and must never jump (CLAUDE.md's first layout rule). This clause adds the half that
  rule does not state: a board that shrinks ONCE and never comes back is not a jump, it is a permanent loss,
  and it is invisible to any assertion that only compares two adjacent states.
- WHY THIS CLAUSE IS NEW RATHER THAN A REPOINTING, and the citation it replaces was FALSE. The gate for this
  defect was written at #510 citing a clause numbered **21**, and no story clause in this file has ever been
  numbered 21 — the ids run to US-R71. I am deliberately NOT writing that id out again here, because this
  paragraph would then be the only occurrence of it in the file and would falsify its own check: that is the
  recursion #506 recorded against itself, where "prose that quotes the defective form IS the defective form
  as far as a textual scan is concerned". The two nearest real clauses do not cover this screen either:
  **US-R04** ("The move screen fits the phone and the board never moves") is scoped to REVIEW and **US-R12**
  ("The drill board stays still when the app answers me") to the DRILL. Nothing here covered the LESSON
  board's stability, which is why the defect could sit for eleven days with its own job at band 16 and no
  clause to hold a fix to. Found by the #510 build against its own gate, before any antagonist read it.
- NOT TRUE ON main AS OF #510, AND THIS CLAUSE IS THE TARGET RATHER THAN THE RECORD. Measured on main's own
  bundle `227126b82b81`: after a transient 16px of in-flow content across one loop-dependency change at the
  lesson demo end, the board is **24.00px smaller at 320x540** and **16.00px smaller at 375x568**, for the
  rest of the visit, and nothing in the app can reclaim it. It recovers only by leaving and re-entering.
- **AND AT 320x540 IT COSTS MORE THAN BOARD WIDTH.** The latched board is 212.39, the exact pre-#430 value.
  `gates/regress/48-lesson-flow.js` publishes the arithmetic — the MOVES row's residual is its min-content
  (231.55px, geometry-independent) minus the board — so 231.55 − 212.39 = **19.16**, which is #424's PINNED
  residual at that height to the hundredth. The latch therefore RE-OPENS the "Other lines" button overflow
  that #430 closed and that gate 48 had pinned as a live unrecoverable defect. The clean board 236.39
  reproduces gate 48's own "−4.84, fits with 4.84px to spare". At 375x568 the residual stays negative.
- **IT HAPPENS ON KUNAL'S OWN PHONE, AND THE FIRST DRAFT OF THIS CLAUSE SAID IT DOES NOT [R18].** That draft
  measured 0px at 375x730 and 375x761 with a **16px** transient and withdrew the owning job's claim about his
  phone. The transient SIZE is an input axis and it drove one value of it. Measured on main's own bundle at
  the lesson demo end, injection alone, board read after the content is gone: 375x730 loses **0.00px at 16,
  56 and 64px** and **29.20px at 88px** (board 345.83); 375x761 loses **32.80px at 120px** (board 342.23).
  `chess.jsx`'s own #436 comment said so in a clause the draft dropped — *"the trim cannot move the board at
  all UNTIL IT EXCEEDS ~145px"*. So the withdrawal is withdrawn: the job's claim stands, and what it was
  missing is the THRESHOLD, which is new. (375x761 is his phone per R19; 730 is the legacy `lib.js` GEOS
  entry, and R19's own text calls 730 the figure to correct.)
- **AND THE APP PUTS A TRANSIENT OF THAT SIZE INTO THE FLOW FOR REAL, so this is not a synthetic worry.**
  `gates/regress/16-cpu-result-line.js:424` — a REQUIRED gate — measures a **62px** in-flow tab-bar spacer
  entering the flow at game over and trimming the board 224.00 → 192.00, with the irreversibility in its own
  figures: *"live 224.00 → card-up 192.00 → card-gone 192.00"*. 62px sits in the band that latches his phone.
- **THE LOSS SCALES WITH THE TRANSIENT, so "16–24px" was an artefact of a 16px probe.** At 375x568 an 88px
  transient lands the board on **192.00 — losing 78.88px, 29% of the board** — which is EXACTLY the floor
  `gates/regress/48-lesson-flow.js` records from the wild against a usual 270.88, "about 2 runs in 6". That
  is the only magnitude this project has ever observed in the field and it reproduces at one input size.
  A LIMIT ON THE SEVERITY, published beside it: repeated identical transients do NOT accumulate — 14
  inject/remove cycles moved the board once and 0 times after — so a single transient's size decides it.
- **THE CLASS IS FOUR SCREEN FAMILIES, NOT ONE.** `_fitScreen` spans compact review, play, puzzle
  browse/online and lesson, and the identical ratchet is measured on PLAY (272.00 → 256.00) and PUZZLE
  (259.03 → 235.03) at 375x568. Compact review did not reproduce with a ply-change trigger, which is NOT
  REPRODUCED and not immune. This clause is written for the lesson because that is where the gate drives;
  play and puzzle are measured-affected and uncovered, and that is owed work rather than a claim.
- **A PHONE GAME'S BOARD COMES BACK TOO (#549 run fix, 1029033 and its gate).** In Play against the computer the
  board, after a transient block of in-flow content has come and gone across one fit-loop dependency change (the
  Moves toggle), returns to within the loop's 8px step of its fresh-launch width. The mechanism there was not the
  lesson's: the two player bars and the moves panel grow into the room a shrink leaves and swallowed it back, so the
  loop read no overflow and no slack. Measured pre-fix (5a6c918bebaf) at 375x568: 296 -> 232 and stayed 232; fixed
  (8332d8e5c3a8): back to 296. COMPACT REVIEW HAD THE SAME DEFECT, ONE LEVEL WIDER, AND IS
  COVERED SINCE the #549 run fix fixr3e: the Review board, after a transient block across one ply change, returns to
  within the loop's 8px step of its fresh-launch width and never past it. There the whole board column is a flex filler,
  so the loop read no slack at any board size and the engine-row reservation lapsed with the trim; measured at 375x568,
  Opera Game ply 10, 264 -> 208 for good pre-fix, back to 264 fixed. AND WHERE THE PLAY BOARD IS ALREADY AT ITS WIDTH CAP
  (375x730, 375x761, 390x844) A SMALL OVERFLOW (20px or less) IS STILL TAKEN OUT WITHIN THE LOOP'S WAKE: the growth that
  brings the board back stops at the trim where the board meets its width cap, so the trim is never parked where no trim
  moves the board (#549 run fix fixr5a). AND THE PLAY BOARD COMES BACK TO ITS FRESH SIZE EXACTLY, NOT TO WITHIN A STEP:
  one state has one board size whatever its history. Measured on f462559 at 375x568 a transient left 304 against a fresh
  296 and at 320x540 268 against 276; since the #549 run fix fixr6b both return to fresh. AND THE PUZZLE TRAINER'S
  BOARD AT ITS WIDTH CAP (375x730, 375x761, 390x844) TAKES OUT AN OVERFLOW AFTER A PUZZLE MOVE AT ONCE: its growth stops
  at the width-cap trim as Play's does, so a launch never parks the trim at -480 (#549 run fix fixpz; measured on aba4af0 a
  100px block then Re8+ at 375x761 overflowed 17px for 10 to 13 frames, fixed 0). (TC-R64-D15, TC-R64-D16, TC-R64-D17,
  TC-R64-D18)
- THE MECHANISM IS ESTABLISHED AND THE TRIGGER IS NOT. The portrait fit loop (`chess.jsx`, search
  `boardTrim`) shrinks on a real overflow and can never grow back, for two independent reasons either of
  which alone is sufficient: the slack a single shrink leaves is `ceil(over/8)*8+8-over`, which lies in
  **[8,16)** for every possible `over>0` against a growth branch requiring `over<-24`; and `over` reads
  exactly 0 in every settled lesson state, because `#root` has one in-flow child whose height equals the
  viewport — which also means #364's growth branch, added for "Kunal's phone sat at board 319 with trim 0 and
  56px of slack nobody could claim", CANNOT FIRE ON ANY PORTRAIT SCREEN. That is a landed fix that never
  executes and it is a larger, separate item than this latch. The honest open question is NARROWER than
  "the trigger is unidentified", which the first draft wrote and which is true of the job and false of the
  repository: the trigger CLASS is measured in `gates/regress/16-cpu-result-line.js`, and what nobody knows
  is WHICH PORTRAIT SCREEN STILL PUTS MORE THAN ~60px INTO THE FLOW ON A CONTENT CHANGE.
- WHERE THE SLACK GOES **IS** KNOWN, and #510's first draft wrongly called it an open question: the MOVES
  PANEL absorbs it, +24.00px at 320x540 and +16.00px at 375x568, exactly the board lost, and `chess.jsx`'s
  own comment at the panel says it "ABSORBS THE SLACK". A probe looking for flex FREE SPACE cannot see that,
  because free space is identically 0 wherever a flex-grow child exists. So a measurement-based fix is NOT
  ruled out, which is the opposite of what that draft concluded.
- WHAT THIS CLAUSE DOES NOT DECIDE, and it is a product question rather than an implementation one: the
  surviving candidate fix is to stop re-deriving the trim from its current value on a content change, and
  #355's comment states the reason that behaviour exists ("or the board visibly jumps to full size and back
  on every single move, which is exactly what Kunal saw"). How big a residual jump is acceptable is Kunal's
  call, not this lane's.

CASE: TC-R64, gate `gates/pending/75-fit-loop-one-way-ratchet.js` (renamed from `75-lesson-demo-board-latch.js` during the run, because the same ratchet was measured on PLAY and PUZZLE) — in `pending/` and manifest-`absent`
because it reds on main by design, and it moves to `regress/` in the same commit as the fix.

- **Entering practice from a finished demo does not cost the board more than it already did.** The action row's own
  control takes the player from demo-end to practice; the board-width change across that step is held at or under the
  40px #428 started from (it measured 56 after #428's action-row fix), and the target is zero. (TC-R73; #547 item (59),
  from jobs/action-row-fix-widens-the-lesson-board-jump-2026-09-28, whose own TC-R41 / US-R31 were taken by #430.)

### US-R73 The practice row says "Try again" whenever the row has room for it
*Added #547, from jobs/practice-row-label-keyed-to-a-board-threshold-not-its-budget-2026-09-29.*
As a player practising a lesson line on a narrow phone, the button that restarts the line says "Try again" in
full whenever the row has room for it, and shortens only when it does not - Kunal's rule for narrow phones is to
shrink before dropping words (questions/R2-NARROW-LEVERS, icon-font-ls).
- The words follow the row's own budget, its width less the three fixed buttons and their gaps, not a board-width
  threshold. Where the budget holds the long label with a margin, the long label shows. (TC-LS-035)
- The long label is never shown where the budget cannot hold it - #384's ink over the button beside it. (gate 48's
  one-directional assertion, kept)
- The lesson lightbulb starts off, and before the first move one line says that using it means the run won't bank a
  day; a clean first run banks one. (TC-LS-037; #547 item (90), Kunal's 'warn-first' on lesson-hint-what-it-should-do)
- That line is there in the lessons that go in stages too, under the first stage's words (batch 18, #557). (TC-LS15l)
- When the practice line is complete the same slot offers the NEXT lesson of the group instead of Try again, named in
  full only where the slot is wide enough, and never cut; with no next lesson it stays Try again. (TC-LS-036; #547 item
  (82), jobs/build-lesson-next-button)

### US-PL-15 Two players sharing the phone can agree to a draw
*Added #547, from jobs/no-draw-offer-control-exists-anywhere-in-local-play-2026-09-30.*
As two players sharing one phone in Pass & Play, when the position is dead we can agree to a draw, so neither of us has
to resign a game we did not lose.
- The live game's More sheet offers "Agree to a draw". The first tap arms it ("Tap again to agree to a draw") and leaves the
  game live; the second ends it as a draw, and the result card says Draw and names the agreement. (TC-PL-041)
- Against the computer there is no such item: an offer to the bot needs a rule for when it accepts, and that rule is
  Kunal's to choose. (TC-PL-041)

### US-PL-16 The New Game sheet fits a short phone, and still says exactly which build it is
*Added #547, from gate 30 A-13 going red on this build's own CHECK round: item (1) lengthened the build stamp.*
As a player on a 640px-tall phone, I can see Start game and the build line on the New Game sheet without scrolling, and
the build line names the source it was built from, so a screenshot of it identifies the code.
- The build line is one line, nothing of it is cut, and it ends with the stamp's "(src <12 hex>)". (TC-PL-044)

### US-R75 A brilliancy card spends its space on the board, not on what every card says
*Added #547, from jobs/drill-card-boxes-earn-their-space-2026-09-23 (Kunal, 23 Sep 2026: "the box right on top ... is the same text everywhere in all of those brilliancies ... everybody knows it's a brilliant move").*
As a player replaying my own brilliant moves, I see the board as large as the screen allows, with only what differs from card to card above it.
- The goal box is one line naming the side to move; there is no motif or level chip, which on my own cards read the same on every one. (TC-R80)
- When I find the move, the verdict is that move's own explanation, with no line telling me it was brilliant; when there is nothing to explain, no message appears at all. (TC-R80)
- The board takes the full column width, and it does not move when the verdict appears. (TC-R80)

### US-R76 Once I have found the move, the drill shows me how good the position is
*Added #547, from jobs/eval-bar-on-the-drill-board-2026-09-23 (Kunal, 23 Sep 2026: "The bar that goes up and down, points wise ... you can use that space on top"), and his ruling in that job's theOneRuleToDecide: hidden on an unsolved card, shown once it is solved or the line is shown.*
As a player working through my drill, I see an evaluation bar once I have solved the card or asked to see the move, so it never gives the answer away, and it costs the board nothing.
- Before my first move on a card there is no bar at all. (TC-R81, TC-R267)
- Once the card is solved, or Show move is tapped, a bar appears in the drill's header row, beside "‹ Review"; the header, and the board's size and position, do not change. (TC-R81)
- The number and the light part count from White's side: a position where I am a queen up as Black reads negative. *Changed in batch 18 (PZ20): it counted from the player's side until his answer that every score is written from White's (RV47, Desk 243 B).* (TC-R81)
- *Added #553, from jobs/puzzles-the-advantage-bar-shows-before-and-after-your-move-2026-11-19 (Kunal's pick "Before and after", 19 Nov 2026; amber flags/amber-553-drill-bar-before-after).* After any move I play on the card, right or wrong, the bar shows where it was and where it is now ("+0.4 → +3.3"; from White's side since RV47, from my side until then): the value before my move, an arrow, and the value after it, both whole on the screen at every phone width and text size; after a wrong move it stays up while I try again and my next move updates the after value. A new card hides it again. (TC-R267)
- *Changed in batch 18 by RV47 (jobs/scores-always-written-from-whites-side-whichever-way-the-board-faces-2026-12-21; his pick B on Desk 243, 21 Dec 2026, "always write scores from White's side"; the orchestrator's red of 23 Dec on his game k050, where the mistakes drill's bar read -6.4 to -9.9 with White winning). It read: the number and the fill are from my side, a position where I am a queen up reads positive whether I am White or Black.* The numbers are written from White's side, as every score in the app is: a position where White is a queen up reads plus and one where Black is reads minus, whichever of them I am and whichever way the board faces. The bar's light part is White's share and stands on White's end of the bar: on the left with White at the bottom of the board, on the right with Black there. Its name for a screen reader says whose side the numbers are counted from. (TC-R81, TC-R267, TC-RV47g to TC-RV47m)
- *Added in batch 18 by RV47.* When I play on after a brilliant move and my move loses, the line that names the reply writes the engine's number from White's side too (it read "+2.3 for Black"). (TC-RV47g, TC-RV47n)
- *Added in batch 18 by RV47.* Every other place that writes a score was read once more, and the test holds each of them to White's side whichever way the board faces: the engine line's own number in Review, the move list's column and the comparison strip on a computer, and the best three moves and the engine's view of a kept coach game from a photo. None of them was wrong. (TC-RV47o-q)

### US-R77 A box that explains something stays until I have read it
*Added #547, from jobs/explanation-boxes-must-not-time-out-2026-09-24 (Kunal, 24 Sep 2026: "realistically it's not on long enough for me to fully read it"). The spec reserved US-R35 for this, but #475 had already used that id.*
As a player, a message that explains something stays on screen until I dismiss it or make my next move. Only messages that confirm something I just did (copied, saved, joining) go away by themselves.
- The rank-up card is still up ten seconds later and closes on Continue. (TC-R82)
- The online explanations ("Move not saved", "Game created. Send ... your invite code", "That position needs a fix", "Could not copy the link") have a close control and never time out; the acknowledgements still do. (TC-R82)

### US-R78 At the end of a game, the engine row says why it has no line
*Added #547, from jobs/terminal-ply-engine-line-bare-ellipsis-2026-09-27. The spec reserved US-R21, but that id is already in use.*
As a player reviewing a game that ended on the board, I see why the engine shows no line at the last move, so I never mistake a finished game for an engine that has stopped answering.
- At a stalemate the engine row reads "Stalemate — no legal move."; at a checkmate, "Checkmate — the game is over." The reason is fully visible and stays; there is no ellipsis. (TC-R83)
- At any position the game is not over, the row still shows the engine's line. (TC-R83)

### US-R79 A technique endgame lesson starts before the technique, not at its last move
*Added #547, from jobs/seven-endgame-lessons-start-after-the-idea-2026-09-28 and Kunal's 'all-six' answer on questions/q-seven-lessons-start-too-late (recorded 28 Sep 2026).*
As a player learning a basic mate, I start where the method is still to be used, so I play the driving and not only the final blow.
- King & Queen, King & Rook, Two Bishops, Rook & Knight and Bishop & Knight start with the lone king two squares from any edge, and the line drives it there and mates. (TC-LS-038)
- King & Pawn starts with my king on the 5th rank, so stepping in front of the pawn onto the 6th is my move. (TC-LS-038)
- Every line ends where the technique ends, in mate or the pawn queening, with a note for every move. Each new line was checked move by move: legal in chess.js, a forced mate by Stockfish depth 22 with the distance to mate falling by one each move, and 70 square claims in the notes checked against the board. That is not a tablebase, which this environment cannot reach. (TC-LS-038)
- Rook vs Pawn keeps its position, with the rook in front of a pawn on the 7th, and its plan now says why that is right there. (no case: one clause of text)

### US-R107 In the Two Bishops Mate trial, the defending king chooses its own moves
*Added #549, from jobs/bench-lesson-one-format-two-content-types-2026-09-28 and Kunal's 'one-first' answer on questions/endgame-lessons-should-the-defender-choose-2026-10-10 (11 Oct 2026). One lesson only, for him to judge before anything spreads; the calls his answer did not settle are flags/amber-549-two-bishops-free-defender.*
As a player practising the two-bishops mate, I play the method against a king that tries to escape, not a script, so any move that keeps the net counts and the king can run the other way.
- The demo still plays its line with its notes. In practice the king picks its own replies, and a first move off the line is accepted. (TC-LS-055)
- [RE-KEYED batch 18 LS24] What the king answers, which moves are refused and what the hints show is US-R313's now: the trial asked the engine, and a move that made the mate three moves longer was refused although it still won. (TC-LS-503f, TC-LS-503h)
- The run ends at checkmate, however many moves it took. A clean run banks a day as before; a run with a hint or a refused move does not. After 50 of my moves without mate it is a draw (the 50-move rule). (TC-LS-055, TC-LS-503h, TC-LS-503i, TC-LS-461j)
- The progress text counts my moves ("move 5") rather than out of a fixed total, and the line-length strip is not drawn. The lesson screen's sizes hold at 375x761, 320x568 and 390x844 from the first move to the mate: board, note box, footer, practice buttons 44, no page scroll. (TC-LS-055)
- The mate lessons with such a king are this one, King & Queen, Two-Rook, Rook & Knight and Bishop & Knight Mate (US-R278); every other lesson plays its line as before. (TC-LS-054)

### US-R278 In the four other mate lessons the king picks its own replies too, and any move that keeps the mate counts
*Added in batch 18 (#557, builder seat B9), jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23 (LS17): Kunal's pick A on question 264, 23 Dec 2026 - "The king picks its own replies and any move that keeps the win is accepted, as in Two Bishops Mate." Until then King & Queen Mate, Two-Rook Checkmate, Rook & Knight Mate and Bishop & Knight Mate each played one fixed line and refused every other move as "not the line", moves that mate just as fast included. It extends US-R107; each lesson has its own test. Two Bishops Mate asked the engine until LS24 (US-R313); these four answer from an exact table of the ending, which the app works out when practice opens, because the engine could not see the mate with bishop and knight, kept moves that lose a piece with rook and knight, and lit hints the lesson then refused.*
As a player practising a mate, I win it my own way against a king that defends as well as it can, and I am stopped only when a move gives the mate away.
- Any move that keeps the mate is accepted, however slow. With two rooks, and with rook and knight, a move that loses one piece can still win the game with the other, and it is refused: this mate needs both, and the lesson's plan says so. Kept are, for example, 1.Ra5+ with two rooks, 1.Qd5+ with the queen, 1.Rh6+ with rook and knight, 1.Kd4 with bishop and knight. The run ends in checkmate and counts as flawless. (TC-LS-458f, TC-LS-459f, TC-LS-460f, TC-LS-461f)
- After every move the note names the king's answer and says how far the mate is: "Mate in 4 now", "Still mate in 4" when it is as far away as it was, and "Mate in 6 now, it was 4" when it is further away. The demo's own notes show as long as I play the demo's moves; the king then gives the demo's answers. (TC-LS-458g, TC-LS-459g, TC-LS-460g, TC-LS-461g)
- A move is refused only when it gives the mate away, and the reason is true: a piece left to the king, with what the mate needs ("this mate needs both rooks", because one rook would still win); stalemate; a move after which the king attacks two pieces and one is lost; and a move after which the mate can no longer come within 50 moves. The board does not move. (TC-LS-458h, TC-LS-458j, TC-LS-459h, TC-LS-460h, TC-LS-461h, TC-LS-461j)
- A hint is always a quickest move and never one the lesson refuses; following the hints alone mates, from the first move and after leaving the book. (TC-LS-458d, TC-LS-458i, TC-LS-459d, TC-LS-459i, TC-LS-460d, TC-LS-460i, TC-LS-461d, TC-LS-461i)
- What the lesson knows is right in every position of the four endings. (TC-LS-458c, TC-LS-459c, TC-LS-460c, TC-LS-461c)
- With two pieces the table takes a second or so the first time practice opens; the note says "The king is getting ready" and the screen is never held. If it cannot be made, the lesson plays its one fixed line as before. A run I close and open again goes on where it was. (TC-LS-458e, TC-LS-459e, TC-LS-460e, TC-LS-461e, TC-LS-460j, TC-LS-461k, TC-LS-461l)
- A run that goes round in circles is called out: the second time a position comes up the note says so, and the third time it is a draw by repetition and the run ends, in the words of the lessons in stages. It holds for Two Bishops Mate too. (TC-LS-459k)
- Each lesson says and shows what goes wrong in the More sheet: the king takes a rook, stalemate in the corner, the rook left hanging, the knight left hanging. (TC-LS-458b, TC-LS-459b, TC-LS-460b, TC-LS-461b)
- Three demos changed. With two rooks the king walks up to them, and the demo shows what to do then: slide that rook to the far side of the same line. With rook and knight the demo is one move shorter. With bishop and knight the king defends as well as it can and runs for the wrong corner, and the demo drives it across, 22 moves. (TC-LS-458a, TC-LS-460a, TC-LS-461a)
- King & Queen Mate's demo is unchanged; its plan says what the old one got wrong: a queen a knight's move from the corner is stalemate. (TC-LS-459a, TC-LS-459j)

### US-R313 Two Bishops Mate accepts every move that still wins, and its first note is true
*Added in batch 18 (#557, builder seat B9), jobs/two-bishops-mate-plays-from-the-exact-table-and-its-first-note-is-true-2026-12-23 (LS24). The trial lesson of US-R107 was the last one on the engine: it refused every move that made the mate three moves longer than it was, which over positions taken at random about 18 of every 100 winning moves do, and its first note said that 1.Bc4+ mates faster than the demo's 1.Be5. It answers from the exact table of the ending now, as the four mates of US-R278 do, and by that table 1.Be5 is a quickest first move and 1.Bc4+ takes one move more. The two stages (Desk 194 B) and the demo's moves are as they were.*
As a player practising the two-bishops mate, I win it my own way against a king that defends as well as it can, and what the lesson tells me about it is true.
- Any move that keeps the win is accepted, however slow; the run ends in checkmate and counts as flawless. (TC-LS-503f)
- A move is refused only when it gives the win away, with a true reason, and the board does not move: a bishop left to the king ("the mate needs it"), stalemate, and the rare move after which a bishop shut in a corner by my own king is lost. (TC-LS-503d, TC-LS-503h, TC-LS-503j)
- After every move the note names the king's answer and says how far the mate is, as in US-R278. The first stage closes when the king is shut in a corner, the second at the mate. (TC-LS-503a, TC-LS-503g)
- A hint is always a quickest move and never one the lesson refuses; following the hints alone mates in 12 moves, the fewest there are. (TC-LS-503d, TC-LS-503i)
- What the lesson knows is right in every position of the ending. The table takes a second or so the first time practice opens, and the note says "The king is getting ready". (TC-LS-503c, TC-LS-503e)
- The first note, in the demo and in the line that shows what goes wrong, says what 1.Be5 does and nothing false: the bishop takes d6 and f6, my king holds d5, e5 and f5, and the king can only step back. No note says that another move mates faster when it does not. (TC-LS-503j, TC-R212o)
- The demo's king gives one weak answer, 2...Kc8; in practice the king plays 2...Kd8 there, two moves longer, and the run goes its own way with hints from the table. (TC-LS-503a, TC-LS-503i)

### US-R80 Stepping back from a tier's first puzzle keeps me in my tier
*Added #547, from jobs/puzzles-previous-from-the-first-puzzle-wraps-to-the-hardest-2026-09-28.*
As a beginner training in my tier, tapping Previous on its first puzzle never takes me to the hardest puzzle in the whole collection under my tier's name: I stay in my tier.
- Previous on the tier's first puzzle is switched off and stays on it (#554 item 117, his Q27; it used to land on the tier's last), and since batch 18 PZ14 Next on the tier's last puzzle is switched off too. (TC-R84, TC-PZ14b, TC-PZ14e)

### US-R81 When a solved puzzle's explanation is longer than its box, the box says there is more
*Added #547, from jobs/pz-solved-explanation-longest-curated-still-overruns-the-new-box-2026-09-28.*
As a player reading why a puzzle's answer works, I can tell when the explanation continues below what I can see, and reach the rest with one tap.
- [RE-KEYED batch 18 LY26, his picture H, 19 Dec 2026: what the app says after a move is in the white bubble over the card] While some of it is past the bubble's room its last line fades, and its own scroll reaches the rest. Where it fits, nothing fades. (TC-R85)
- At rest the bubble shows whole lines: no line of the explanation is painted cut through its glyphs at its bottom edge. (TC-R112)

### US-R82 A hint I asked for stays while I keep trying
*Added #547, from jobs/pz-one-message-slot-overwrites-the-hint-2026-09-28.*
As a player stuck on a puzzle, the hint I asked for stays on screen while I try moves, and a second wrong move tells me where to look next instead of repeating itself.
- [RE-KEYED batch 18 PZ13, his pick A on question 258, 23 Dec 2026: the hint opens in the white bubble above the board, with its close] After 💡 Hint, a wrong move shows its ✗ line in the white bubble and the hint stays under it, in the same bubble; it is still there after a second wrong move, until I close it or its move is played. (TC-R86, TC-PZ13k, TC-PZ13n, TC-PZ13o)
- The second wrong move on the same puzzle points at 👁 Show rather than printing the first sentence again. (TC-R86)
- [RE-KEYED batch 18 PZ13, his pick A on question 258, 23 Dec 2026: the hint opens in the white bubble above the board, with its close] The same holds with the phone turned sideways: the hint is in the bubble over the card in the right column, a wrong move does not take it away, and the board does not move. (TC-R86b, #549)
- [RE-KEYED batch 18 PZ13, his pick A on question 258, 23 Dec 2026: the hint opens in the white bubble above the board, with its close] The whole hint reads: on every phone of 700 tall and over and on every phone turned sideways each puzzle's hint is whole in the bubble, with nothing to scroll; on a shorter phone, where the hint carries the motif and level in front, a long one shows whole lines, fades the last and scrolls to its last word. No hint is ever cut behind an ellipsis. (TC-PZ-04b, TC-PZ-04c, TC-PZ-04d, TC-PZ-04e, TC-PZ13p; #550 item (139), #553 B3)
- The whole wrong-move line reads too, the second one's 'Tap 👁 to see the move.' included: [RE-KEYED batch 18 LY26, his picture H, 19 Dec 2026: what the app says after a move is in the white bubble over the card] on his phone (375x761) and at 320x568 it is whole in the bubble above the board until he closes it or the app says something else, and the board neither moves nor shrinks for it. (TC-R342, TC-R343, TC-R344)

### US-R267 What the app says after my move is in one white bubble on Tactics, Puzzles and the mistakes drill
*Added in batch 18 (#557, builder seat B14), jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20 (LY26): Kunal's "Yes, as drawn" on pictures H (upright) and H2 (sideways), Sat 19 Dec 2026, with the app audit's two items of 23 Dec 2026 (a finished Tactics card keeps its buttons; Show answer clears a wrong try's line).*
As a player who has just moved on Tactics, on a puzzle or on a drill card, I read why it worked or why it did not in the same white bubble as on Game review and lessons, pointing at my move, and I close it with its x.
- The task stays in its card; the bubble stands over the card and never over a square of the board, a button or the Previous, count, Next row; the board neither moves nor shrinks. (TC-LY26b, TC-LY26c, TC-LY26d, TC-LY26g, TC-LY26j, TC-LY26l)
- Its tail points at the move: upright down at the move's file, sideways left at the move's rank. (TC-LY26e)
- Its x is 44 by 44, closes it and brings the card back; after a solve the eye opens the words again. (TC-LY26f, TC-LY26m)
- On a finished Tactics card the row under the board is still there: Hint switched off, Show move opening the answer again, and Flip. (TC-LY26h)
- Show move clears a wrong try's line, and it does not come back when the answer is closed. (TC-LY26i)
- In the mistakes drill the row of mistake types hides behind the open bubble and comes back with its close, the same type chosen; the end card has no bubble over it. (TC-LY26n, TC-LY26o)

### US-R268 A puzzle's hint opens in the white bubble and leaves the top row alone
*Added in batch 18 (#557, builder seat B14), jobs/a-puzzle-hint-opens-in-the-white-bubble-2026-12-23 (PZ13): Kunal's pick A on question 258, 23 Dec 2026, 10:12am ET - "The white bubble: the top row stays whole, the hint opens in the white bubble just above the board with a close button, and a long hint grows upward over the task as Review's bubble does." Until then a tap on Hint upright put the hint in the top row: the title and the menu went, and nothing closed it (the app audit's A4-03).*
As a player who asks for a hint on a puzzle or a drill card, it opens in the white bubble just above the board, I can close it, and the rest of the screen stays as it was.
- The hint is in the white bubble, its bulb in front of the words, whole or scrolling inside itself; it is over no square of the board, no button and not the Previous, count, Next row, and its x is 44 by 44. (TC-PZ13b, TC-PZ13c, TC-PZ13d)
- The top row is whole while it is open: Back, the title and the menu are where they were and can be tapped. (TC-PZ13h)
- The screen names the puzzle's place once, in the count box under the buttons; the second count under the task (1 / 890 and the rating) is gone. (TC-PZ13i)
- The board does not move when it opens, when it closes or when a wrong move follows it; its x brings the task back. (TC-PZ13f, TC-PZ13g)
- A long hint grows upward over the task and reads to its last word. (TC-PZ13p)
- After a wrong move Hint puts the hint in place of the line that says why. (TC-PZ13m)
- The hint goes once its move is played: the next line has no hint in it. (TC-PZ13o)
- The mistakes drill's hint is the same bubble, and the row of mistake types hides behind it and comes back with its close. (TC-PZ13q)

### US-R83 Starting to practise a lesson moves nothing on screen
*Added #547, from jobs/lesson-moves-head-and-action-row-jump-12px-demo-to-practice-2026-09-29 (Kunal's N-lesson-3, 13 Sep 2026).*
As a player who taps "Now I'll try it", the board, the MOVES heading and the Analyze button stay exactly where they were, so my thumb does not miss.
- Across that tap the board's size and position, the MOVES head and the Analyze row are unchanged; the practice progress strip still shows, below the board. (TC-LS-039)

### US-R84 Copying the moves does not move Analyze
*Added #547, from jobs/copy-chip-flash-slides-analyze-under-the-finger-2026-09-29.*
As a player who has just copied the moves, Analyze is still exactly where my finger expects it, so a second tap does what I meant.
- While the copy acknowledgement shows, Analyze and the Copy chip keep their exact positions; the acknowledgement appears just above the chip. (TC-LS-040)

### US-R101 With no moves to copy, the Copy chip says so before I tap it
*Added #549, from jobs/copy-chip-flash-slides-analyze-under-the-finger-2026-09-29 (folded: jobs/copy-chip-is-a-live-control-that-does-nothing-with-no-moves-2026-09-29).*
As a player at the start of a lesson's practice, I can see that Copy has nothing to copy yet, rather than tapping a live-looking chip that does nothing.
- With no move played, the Copy chip is disabled and drawn dimmed, at its usual label and place, so the row does not move when the first move is played. (TC-LS-048)

### US-PL-17 In landscape, scrolling the side column never hides how the game ended
*Added #547, from jobs/the-landscape-result-line-lives-in-a-scroller-that-can-take-it-off-screen-2026-09-29.*
As a player who finishes a game holding the phone sideways and scrolls the side column to read further down, the line stating the result stays in view.
- After the game ends, the status row stays wholly inside the side column's visible window at every scroll position. (TC-PL-045)

### US-PL-18 The review of a game I just played says who I played and how it ended
*Added #547, from jobs/review-of-a-played-game-drops-the-result-and-the-opponent-2026-09-29.*
As a player who taps Review straight after a game, the summary names me and my opponent and states the result, as it does for a game I import.
- After resigning against the computer, the header reads "You vs <bot> · 0-1", not "White vs Black". (TC-PL-046)
- Under that header a line says how the game ended ("You resigned", "Checkmate", "Draw by threefold repetition"), and a game I resigned is not summed up as "a clean game". (TC-PL-063, #549)
- How it ended is the app's own note: the PGN I copy from the review, and the one put in the paste box, are plain PGN without it. (TC-PL-064, #549)

### US-R85 The review never calls a position level when it simply has no evaluation for it
*Added #547, from jobs/a-missing-eval-and-a-level-position-print-the-same-sentence-2026-09-29.*
As a player stepping through a review, "the position stays roughly level" means the position IS level, not that the app has no number for that move.
- A move with no stored evaluation gets no sentence about who stands better; a genuinely level position is still called level. (TC-R87)
- Stepping through a real review, the sentence's word for who stands better never disagrees in kind with the eval bar beside it: never 'about even' beside a clear edge, never the wrong side, never 'winning' beside a level bar. (TC-R399; #553 B3)
- A capture that is taken back is called a trade only when it is like for like; one that gives more than it gets says what it gives for what ('gives up the bishop for the pawn'), and an even trade of unlike pieces names both. (TC-R113)

### US-R86 When the best line plays, the board stops marking the move I did not make there
*Added #547, from jobs/best-line-preview-keeps-the-played-moves-verdict-badge-and-square-tint-2026-09-30.*
As a player watching the engine's better line in a review, the board shows only that line: the verdict badge and coloured squares of my own move leave the board while it plays.
- During the best-line replay there is no verdict badge, and the last-move tint is on the line's own move in the plain colour. (TC-R88)

### US-R87 A run with a wrong move is not flawless, even after Try again
*Added #547, from jobs/try-again-clears-the-wrong-try-so-a-flawless-day-banks-on-a-run-that-was-not-flawless-2026-10-06.*
As a player working towards Mastered, a flawless day means a run with no wrong move, so the badge cannot be earned by playing a wrong move and tapping Try again.
- A wrong move, then ↻ Try again, then the line to the end, is not called flawless and banks no learned day. (TC-LS-041)

### US-PL-19 I can find every computer opponent, even the ones off the edge
*Added #547, from jobs/bench-play-bot-row-hides-a-third-2026-09-28 (the spec's US-R45 id is used elsewhere).*
As a player choosing a computer opponent on a phone, I can tell there are more bots to the right and reach the strongest one.
- While a bot is hidden past the row's edge, a "›" chip shows in the row; tapping it scrolls the row until the last bot is fully in view, and then it goes. (TC-PL-047)

### US-PL-23 A number the app shows about the computer opponent is the number it is set to
*Added #549 item (39), from jobs/bench-the-player-bar-prints-the-stale-bot-label-for-every-live-game-2026-10-08 (Kunal chose "name-stays" on questions/bot-strength-shown-on-tile-and-bar-2026-10-10); it carries the tile half of jobs/bot-tile-advertises-the-nominal-rating-while-the-live-strength-is-elsewhere-and-off-screen-2026-09-29. US-R10 covers the review branch of the same player-bar line.*
As a player against a named computer character, every strength the app prints for it - the player bar in a game and the selected tile on the New Game sheet - is the strength the computer is set to, which moves by 50 after each result; the character's name and face stay its own.
- For each of the five characters at 375x761 and 320x568: at the start, after a resignation, and in the next game started without tapping the tile again, the computer's bar prints exactly the stored strength (ct_elo), and on the reopened sheet the selected tile prints it too (after one loss from Pip both read 450). (TC-PS-044)
- Tapping a character's tile sets its starting number again, and a slider move off the ladder clears the character, so no tile claims a number. (TC-PS-044)
- The character blurbs do not track strength (Kunal accepted Pip reading "just learning" at any number). Only a loss is driven; the ladder line is symmetric, so a win changes no reader.


### US-PL-24 A video call that nobody answers gives up, and I can refuse calls once
*Added #550 item (87), jobs/video-call-timeout-and-optout (Kunal's Desk answers of 19 Sep 2026: Q-VC-2 '20 seconds', Q-VC-3 'switch', Q-VC-1 'never' a relay server; moved into scope on his word of 10 Nov 2026).*
As a player in an online game, a call I place that does not connect gives up after 20 seconds and tells me honestly that the other side may not have picked up or the call may not have reached them; I can switch off 'Let opponents video call me' so calls are declined without ringing; and a friend's invite link opens on the game itself.
- A call not connected after 20 seconds is hung up and the words name both possibilities. (TC-PL-068a)
- With the switch off an incoming call never rings and is declined; switched back on it rings, and the ring stops when the caller hangs up. (TC-PL-068b, TC-PL-068c)

### US-PL-25 A game I play from a set-up position is copied and reviewed from that position
*Added #550 item (88), jobs/a-game-played-from-a-set-up-position-is-reviewed-and-copied-without-a-fen-header-so-review-fails-at-move-1-2026-11-07 (found by #549's job 66, play lane).*
As a player who starts a game from a scanned board or from a position in Review, Copy gives me moves I can paste anywhere, and Analyze and Review open the game, because the start position travels with the moves.
- The copied moves carry [SetUp "1"] [FEN "..."] and are numbered from the position's own move number. (TC-PL-069a)
- Analyze and Review of that game reach the review instead of failing at move 1, and the review's PGN carries the FEN. (TC-PL-069b, TC-PL-069c)
- From a position with Black to move, the copy numbers Black's first move '3... Nf6' and White's reply '4.', and the review's strip reads '3… Nf6'. (TC-R398; #553 B3)

### US-PL-26 An online game whose clock ran out ends by itself
*Added #550 item (101), jobs/online-clock-flag-fall-auto-end (Kunal's Desk answer 'it should be automatic', 22 Sep 2026; in scope on his word of 10 Nov 2026).*
As a player in an online game with a clock, when one side's time runs out and nobody taps Claim win, the game is recorded as a loss on time 15 seconds later by whichever phone has it open, so my games list never shows a finished game as still in progress.
- Opened by either player after the 15 seconds: the loss on time is written once; opened inside them: nothing is written until they pass. (TC-PL-070a, TC-PL-070b, TC-PL-070c)
### US-PL-27 A game turned sideways keeps the board the height of the screen
*Added #550 answer a23 (Kunal on the Desk, B10-Q23: "Option A: the board on the left, everything else on the right"; jobs/the-landscape-result-line-lives-in-a-scroller-that-can-take-it-off-screen-2026-09-29).*
As a player with the phone sideways, the board is the height of the screen and everything else - both players, the moves, the result and the buttons - sits on the right, so a finished game shows its result and its four buttons with nothing scrolled away.
- In a live game the board is at least 340 tall, both player bars sit on the right, and the right side does not scroll. (TC-PL-071a)
- At the end the board stays the same size and the right side shows the result (Checkmate, Black wins). (TC-PL-071b)
- Review, Rematch, New game and More are on screen, a thumb's size, and the bottom player is still on screen. (TC-PL-071c)
- No result card covers the board. (TC-PL-071d)

### US-PL-28 A clock that runs out against a side that cannot mate is a draw
*Added in batch 18 (#557, builder seat B11), jobs/out-of-time-against-a-side-that-cannot-mate-is-a-draw-2026-12-23. PL11, with PL5 (jobs/draws-insufficient-material-and-dead-positions): Kunal's pick of 23 Dec 2026, from the app audit (A2-02) - a queen against a lone king, his clock out, read "Time! You lose" and lowered the computer by 50.*
As a player whose time runs out when the other side has too little left to give mate, my game is a draw and the screen tells me why.
- A lone king, a king and one bishop and a king and one knight cannot win on time; a pawn, a rook, a queen, two knights, a knight and a bishop, or bishops on both colors can. Two knights are FIDE's rule (6.9) and lichess's; chess.com calls that a draw. (TC-PL11-01)
- The card and the line above the board say why, whole at every size, and the computer's strength stays where it was; against a side that can still mate it is a loss on time, 50 lower, as before. (TC-PL11-03, TC-PL11-04, TC-PL11-07)
- Pass and Play and the record of an online game follow the same rule, and the button inside the 15 seconds says Claim draw or Claim win. (TC-PL11-05, TC-PL11-06)
- The draw by insufficient material answers exactly as it did before it was built on the same test. (TC-PL11-02)
### US-PL-29 A game I am playing is never lost
*Added in batch 18 (#557, builder seat B11), jobs/a-game-in-progress-survives-closing-the-app-2026-12-23. PL10: Kunal's pick of 23 Dec 2026, bug 1 of 11 of the app audit (A2-01, A2-12) - "Save a game against the computer, and a Pass and Play game, on the phone after every move ... a row at the top of Home ... The clock holds while the app is closed."*
As a player in the middle of a game against the computer or in Pass and Play, I can close the app, or look at another screen, and find the game again.
- Home says "Game in progress, your move" first of all, with the time I have left when there is a clock; New game offers it too; either goes straight back to the same position, moves, sides, clocks, opponent and strength. (TC-PL10-01, TC-PL10-07)
- The clocks hold and the computer waits while I am away from the board or the app is closed; when I am back it moves once, if it is its move. (TC-PL10-03, TC-PL10-04)
- A game that has ended is never offered back, a record the app cannot trust is not offered at all, and nothing takes a kept game's place before I have said so. (TC-PL10-02, TC-PL10-05, TC-PL10-06)
- A lesson, a puzzle, a takeback, the promotion picker, a photo's game, Coach mode's notes and a second tab do not lose it or change it. (TC-PL10-08, TC-PL10-09, TC-PL10-10)
- It stays on this phone: it does not go to my other devices. (TC-PL10-11)
- Home opens, does not scroll and does not move with the row on it, from 320x568 to a computer window. (TC-PL10-07)
- My coach stays one tap away: where the row has taken the coach line's place on a full Home, a Coach button stands in Home's foot row and opens the same page. (TC-PL10-07, TC-LS27-04; #557, B11, 23 Dec 2026: until then that Home had no way to the coach's page while the game was kept)
### US-R342 A fallen flag ends the game, a rematch counts, and three small faults of playing are gone
*Added in batch 18 (#557, builder seat B4), jobs/five-small-faults-of-playing-online-and-from-a-lesson-2026-12-23. PL15: findings PA7, PA13, PA18, PA19 and PA20 of the batch's last read, 23 Dec 2026.*
As a player, the clock means the same on both phones, every game I finish counts, and the app loses nothing of mine.
- Online, once my time is out a move of mine is not played, with or without added seconds, and a mate is no exception: the game is lost on time, or drawn when the other side cannot mate, whichever phone says so first. A move made in time is played and gets its added seconds. (TC-PL15a, TC-PL15b, TC-PL15c)
- Every rematch counts in my rating, once. (TC-PL15d)
- Play this position from a lesson goes on with the lesson's move number: after 1.e4 e5 2.Nf3 Nc6 the next move is 3. (TC-PL15f)
- Held sideways, a line over the moves that is wider than its column stands whole, in smaller letters on its own line where that holds it and else on two lines, and nothing moves for it. (TC-PL15e)
- Online in the menu's Game setup keeps the game I was playing, as Online on New game does, and asks nothing, for nothing is lost; over a finished game it still asks. (TC-PL15g)
### US-PL-30 I can look at the analysis in the middle of a game and go back to it
*Added in batch 18 (#557, builder seat B11), jobs/analyze-during-a-live-game-keeps-the-game-2026-12-23. PL12: Kunal's pick B on question 253, 23 Dec 2026, from the app audit (A2-03) - "More then Analyze opens Game review of the moves so far and the game waits: the clock holds, and Back to your game (in the place of Back to games) returns to the board."*
As a player in the middle of a game against the computer, I can open the review of the moves so far and go back to my game as it was.
- Both ways back on the review say Back to your game, and the time I spend there is not taken off my clock. (TC-PL12-01, TC-PL12-02, TC-PL12-07)
- Leaving the review another way, or closing the app with it open, keeps the game on Home and on New game. (TC-PL12-03)
- A review that fails or that I stop takes me back to my game. (TC-PL12-04, TC-PL12-05)
- Pass and Play reviews as it did, and a review whose game has ended says Back to games. (TC-PL12-03, TC-PL12-06)
### US-R298 The welcome and Home fit small phones held sideways
*Added in batch 18 (#557, builder seat B11), jobs/first-open-and-home-fit-sideways-2026-12-23. HM13: Kunal's answer B on question 267, 23 Dec 2026, from the app audit (A1-07, A1-17) - "Held sideways, the welcome shows its title and all four buttons whole, clear of the home bar strip ... Home's tile captions are whole and its icons sit inside their squares; make room, do not reword."*
As a player who holds a small phone sideways, I see the whole welcome and the whole Home.
- Skip for now stands beside the title, the three levels are a little shorter, and all four clear the strip at the foot; upright nothing changes. (TC-HM13-01, TC-HM13-02)
- At 568x320 every tile's caption is whole in the words it had, every icon is inside its square, and Home does not scroll, with or without a game in progress; the coach line gives its place there, and a Coach button in the foot row opens my coach. (TC-HM13-03)
- The captions and icons are the same on larger phones held sideways. (TC-HM13-04)
### US-R299 A game with no moves is called off, a castle that checks says so, and a third repetition is called in time
*Added in batch 18 (#557, builder seat B11), jobs/called-off-games-castling-checks-and-threefold-2026-12-23. PL14: Kunal's answer B on question 267, 23 Dec 2026, from the app audit (A2-05, A2-09, A2-10) - "Game called off, no result and no change to the computer's strength; the button reads Leave game until the first move"; castling that gives check or mate is written with + or #; a repetition counts the en passant square only when a pawn could really make that capture.*
As a player, a game I never moved in costs nothing, the moves are written the way chess is written, and a draw comes when the rules say.
- Until my first move the More sheet says Leave game: the game is called off, nobody wins, and the computer keeps its strength; after it the row says Resign and counts as before. (TC-PL14-01, TC-PL14-02, TC-PL14-04)
- One tap is enough when nothing is on the board but the start; a move of the computer's or a position I set up asks for a second tap. (TC-PL14-01, TC-PL14-02, TC-PL14-05)
- If my time runs out before my first move the game is called off too, and the screen says why. (TC-PL14-03)
- Castling that gives check or mate has its + or #, in the moves and in the copied game, and every other move is written as before. (TC-PL14-06)
- A move that mates has its # wherever the app writes it as notation: in the move list, on the line cards and under the board, also when the other side has just moved a pawn two squares. (TC-PL14-06)
- After 1.e4 e5 and the knights out and back twice the draw comes after 5...Ng8, not a move later. (TC-PL14-07)
### US-R300 Analyze this line opens the board at the lesson's move, and goes back to it
*Added in batch 18 (#557, builder seat B11), jobs/analyze-from-a-lesson-with-a-way-back-2026-12-23. LS19: Kunal's answer B on question 267, 23 Dec 2026, from the app audit (A5-14) - "From a lesson, Analyze this line opens the move by move board straight on the current move, with no wait and no empty summary for a line that is all book. Its back arrow returns to the lesson at the same move."*
As a player in the middle of a lesson, I can try a move of my own on the board and come back to the lesson where I was.
- One tap opens Analysis on the position the lesson shows, with the moves that led to it, at once; there is no review of a line that is the book's. (TC-LS19-01, TC-LS19-04)
- The arrow at the top left and the button in the row say Back to the lesson and go to it at the same move, in the walkthrough and in practice, upright and sideways. (TC-LS19-01, TC-LS19-02)
- The book's answer that was on its way is not lost and not played twice. (TC-LS19-03)
- Leaving the board for another game closes the lesson, as it did; opened again it is at the move where I left it. (TC-LS19-05)
- A review I left working goes on behind the board, and I am told when it is ready once I am back at the lesson. (TC-LS19-06)
- A solved drill card's analysis, the same board, is as it was. (TC-LS19-07)
- In a lesson where the king answers for himself I come back to my own turn, and a mate I gave is still on the board. (TC-LS19-08)
- When I close the lesson, the list is where I tapped its row, also after I analyzed. (TC-LS19-09)
- With the phone held sideways every row of the analysis board fits the screen, the buttons at the foot whole. (TC-LS19-01)
- Stepping quickly through a lesson stops nothing else the app had timed, such as the book's answer. (TC-LS19-01)
- Whatever the lesson was waiting for when I left is there when I come back: the king getting ready, or the way out of a refused move. It never stays stuck. (TC-LS19-10)
- A finish the app is still playing out moves only its own lesson's board, not the analysis board and not a game I take up again, and goes on when I am back. (TC-LS19-11)
### US-R322 The Learned card goes by itself, a side line says its name, and the note follows the move I look back at
*Added in batch 18 (#557, builder seat B11), jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23. LS26: from the app audit (A5-16 and A5-17), his go-ahead on 23 Dec 2026 - "if there are jobs to be added, I would rather add them now". The last point is from the final read of the same day.*
As a player at the end of a lesson, or in one of its side lines, I can see what I am on and go on with one tap.
- LEARNED shows for 3 seconds and fades by itself; Next lesson and Practice again are then one tap away. MASTERED stays until I tap it. (TC-LS26-01, TC-LS26-02)
- While a side line plays or I practise it, the title says its name after the lesson's, on up to two lines, with dots if it is longer. (TC-LS26-03, TC-LS26-05)
- The count box then says Main line, and a tap goes back to the lesson's own line at its start; the board does not move. (TC-LS26-03, TC-LS26-04)
- Stepping back through a finished run, the note says the move on the board and the lesson's own words for it, not Complete! every time. (TC-LS26-06)
### US-R338 The coach's Run button starts the lesson it names
*Added in batch 18 (#557, builder seat B11), jobs/the-coachs-run-button-starts-the-lesson-it-names-2026-12-23. LS27: found by the lessons reader of the final read, 23 Dec 2026; the fault was live.*
As a player with a Mastery plan, I tap Practice beside a lesson and practise it at once. *(HM21: the button read Run. HM22, US-R394: a line I have never had open shows its moves first, and its button reads Learn.)*
- A Black opening opens with White's first move played and my move asked for, and runs to its end. (TC-LS27-01)
- A lesson whose main line I have learned opens at its next line, by name; one I have not learned opens at its main line. (TC-LS27-02, TC-LS27-03)
- From a game in progress the lesson opens too, and the game is still there afterwards: by the coach line where Home has room for it beside the game's row, by the bottom row's Coach button where it has not (Kunal's pick A on question 306, 24 Dec 2026: only there, 44 tall, Home no taller, nothing else moved, and held sideways in the same row). (TC-LS27-04)
- The words after my right moves are those of the line I am playing, whatever line of the lesson I looked at before. (TC-LS27-05, TC-LS27-06)
- "Continue where you left off" and "Coach's pick" on the coach's page open their lesson from wherever I was, and a game in progress is untouched by it. *(batch 18, B42: the last read of 24 Dec 2026; the fault was live.)* (TC-LS27-07)
- A move I make on any other board never goes to my online opponent. (TC-LS27-08)
### US-R339 Every word of a lesson note is true on the board beside it
*Added in batch 18 (#557, builder seat B11), jobs/older-lesson-notes-that-do-not-match-their-boards-are-corrected-2026-12-23. LS28: found by the lessons reader of the final read, 23 Dec 2026, and by reading all the notes with their lines after it.*
As a player learning an opening, what the note says is what I see on the board.
- A pin is a pin: behind the man stands his king, his queen or a dearer man, with nothing between. With his own pawn right behind him the note says hit, or pressure. (TC-LS28-02)
- A fork hits two men, a hit hits, a guard guards, and a man named on a square stands there. (TC-LS28-03, TC-LS28-04, TC-LS28-05)
- An open file has no pawn on it and a half-open one pawns of the other side only, and pawns up or down, the bishop pair and "developed" are counted right. *(LS43: an "open" file could hold the other side's pawn till a tap on the word said that it has none.)* (TC-LS28-06, TC-LS28-07)
- A move named in a note can be played there, with its right number; "forced" and "symmetrical" are true. (TC-LS28-08, TC-LS28-09)
- The first card and the plans keep to the same boards. (TC-LS28-10)
### US-R377 The words the second audit found untrue in the lesson notes are corrected
*Added in batch 18 (#557, builder seat B11), jobs/what-lesson-notes-say-is-true-on-the-board-2026-12-23. LS35: the second app audit of 23 Dec 2026, findings B2-04, B2-05, B2-06, B2-07 and B2-17, each checked by a second agent; one list with LS28's (claude/agents/LS35-557.md).*
As a player learning an opening, a note does not tell me what the board beside it does not show.
- A side is called developed only when none of its knights and bishops stands at home. (TC-LS35-02)
- A card that names a price in pawns, or an open or half-open file, has it right at the end of its own line. (TC-LS35-03, TC-LS35-04)
- A pawn given back or won back is given or won on the board, and a move called a retreat goes back. (TC-LS35-05, TC-LS35-06)
- A piece's move is written without a hyphen. (TC-LS35-07)
- None of the 81 places the audit found untrue carries the words it quoted; the five that stand are named with their ruling: four by the job's own, and the Englund card's "Black's ICBM", which is my own joke and no claim about the board. (TC-LS35-08)
- A note does not send a bishop's eye through its own knight, and equal, level or better is what the app's own engine says too. *(batch 18, B42: the last read of 24 Dec 2026.)* (TC-LS35-09, TC-LS35-10)
- At the mate of the Kieninger Trap the note says that the e2-pawn is pinned. (gate 526's pin reader, TC-LS28-02, reads that it is)
- No note is longer than it was, and the moves of the lessons are the same.
### US-R378 Five gambit lessons teach the right move and tell me the true score
*Added in batch 18 (#557, builder seat B11), jobs/five-gambit-lessons-teach-the-right-move-and-the-true-score-2026-12-23. LS36: the second app audit of 23 Dec 2026, findings B2-01, B2-02, B2-03 and B2-08, each checked by a second agent (docs/app-audit-2-lessons; claude/agents/LS36-557.md).*
As a player who learns a trap or a gambit, I am taught the move that wins, and told straight when I am behind.
- No lesson passes over a mate in one: the Fishing Pole Trap ends 8.f3 g3 and it is mate next move whatever White plays. (TC-LS36-02, TC-LS36-03)
- The lesson that shows the swallow's tail mate is called Swallow's Tail Mate, and a true Dovetail Mate (Cozio's) stands beside it on the Endgames page; each says which other name is its own. (TC-LS36-04, TC-LS36-06)
- In the Rousseau's 4.d4 line I am told to castle long, because the c4-bishop does not let me castle short. (TC-LS36-05)
- The Nakhmanson plays 9.Re1 and goes on to 11.Bg5, the Halloween's side line plays 7.Bc4 like its main line, the Rousseau's 4.Nc3 line ends 7...e4, and the Tennison says that 4.Bc4 is the sounder move. (TC-LS36-01, TC-LS36-07)
- Where a card or a note of these lessons says who is ahead and by how much, the engine at depth 18 agrees to half a pawn; and a move that costs more than 0.8 of a pawn is said to cost it. (TC-LS36-07, TC-LS36-08)
- The days I kept under Dovetail Mate, and in every line whose moves changed, are still there. (TC-LS36-06)
### US-R404 My main openings go on where my games begin, and a lesson tells me how my own games went
*Added in batch 18 (#557, builder seat B11), jobs/his-three-main-openings-go-on-where-his-games-begin-2026-12-23 (LS40). His answer A on question 286, 23 Dec 2026, with its picture; the second app audit's finding B2-09 and its recheck.*
As a player who plays the same few openings, I learn what to do against the replies I really meet, and I see where I lose.
- The Colle has three side lines more: against ...g6, against ...Bf5 or ...Bg4, and the e4 push with what follows; the Rosen Trap has 3.Bf4, 3.e4 and 5.Nc3; the Rousseau has 4.O-O. Each has a first text, a plan and a note under every move. (TC-LS40a, TC-LS40b)
- What a note says is what the board shows, and every move I am taught is within half a pawn of the engine's best, or its note says it is the gambit. (TC-LS40c, TC-LS40h, TC-LS40i)
- The first card of an opening lesson says how my own games in it went: how many, won, drawn and lost, and the reply I lose to most, when there is one. (TC-LS40e, TC-LS40f, TC-LS40g, TC-LS40j)
- It counts my games with the lesson's color only, in any order of moves, and says nothing under five. (TC-LS40e, TC-LS40m)
- The card's button is in view as the card comes up, and under it are the lesson's side lines, each a tap away. (TC-LS40k, TC-LS40l)
- A lesson I had opened before shows me the card once with my games, over the place where I left; after that the More sheet has them. It never covers a practice I come back to. (TC-LS40n, TC-LS40p)
- With no games nothing is different. (TC-LS40q)
- No review counts one Book move more or less because of the new lines. (TC-LS40d)
- A mark I have earned stays when a lesson gets more lines or becomes a line of another lesson: it is still Learned or Mastered, and its row and first card say how many lines are new. *(batch 18, B42: the last read of 24 Dec 2026.)* (TC-LS40t, TC-LS40u, TC-LS40v, TC-LS40w)
### US-R403 Six everyday replies have a lesson
*Added in batch 18 (#557, builder seats B22 and B11), jobs/six-lessons-that-are-missing-2026-12-23 (LS41). His answer A on question 286, 23 Dec 2026, with its picture; the second app audit's finding B2-12 and its recheck.*
As a player who has learned one opening, I find a simple, sound lesson for the replies I meet most.
- With White after 1.e4 there is a lesson against the Caro-Kann, the Scandinavian, the French and the Pirc; with Black there is one against the London System and one that stops the four move mate. (TC-LS41a)
- Each stands on the Openings page where I would look for it: White's four after 1.e4, Black's two under the defenses to 1.d4 and to 1.e4, right after the best known lessons; the tile, the page and each section count them. (TC-LS41g, TC-LS41j, TC-LS41k)
- Each has a first card, a plan, a note with a reason under every move and one or two side lines. (TC-LS41a, TC-LS41e, TC-LS41m, TC-LS41n)
- Every move is legal, and each line carries its opening's own name and code. (TC-LS41b, TC-LS41c)
- What a note says is what the board shows. (TC-LS41d, TC-LS41o)
- Every move I am taught is the engine's best or within half a pawn of it, and where a card says who stands better the engine agrees. (TC-LS41h, TC-LS41i)
- None of the six only repeats another lesson. (TC-LS41f)
- I can watch each one and practice it: the taught move is taken and another is refused. (TC-LS41o, TC-LS41p)
### US-R405 No lesson only repeats another, and nothing I learned is lost
*Added in batch 18 (#557, builder seat B9), jobs/six-known-lessons-go-deeper-and-the-rest-fold-in-2026-12-23 (LS42). His answer A on question 286, 23 Dec 2026, part 3 of its picture; the second app audit's finding B2-14 and its recheck. 21 lessons played only moves that another lesson plays. The lead settled two of them on 24 Dec 2026: the Falkbeer Counter-Gambit, Black's only answer to the King's Gambit, stays and goes deeper as a seventh, and Ruy Lopez: Closed went into White's own Ruy López. Every reading is in claude/agents/LS42-557.md.*
As a player who opens a new lesson, I get moves I do not know yet, and what I learned before is still mine.
- The Najdorf, the Dragon, the Berlin, the Exchange Ruy López, the French Advance, the Two Knights and the Falkbeer go four to six moves past the point where the other lesson stops, each with a plan from there. (TC-LS42)
- No lesson's moves are all in one other lesson: fourteen lessons are a side line, or the main line, of the lesson that already had them. The library has 159 lessons: 88 openings, 49 gambits, 22 endgames, and every page, tile and "Lesson N of M" counts them. (TC-LS42)
- The clean runs I had on any of the 21 are there: under the lesson's own name, or on the line it is now, together with the runs I had on that line. So are the trainer's marks, my place in the lesson, Home's Continue and my coach's plan, on this phone and through my account from an older one. (TC-LS42)
- I type the old name in the list's filter and find it: the lesson's row says which of its lines it is, and opens the lesson on that line. (TC-LS42)
- Every move I am taught is the engine's best or within half a pawn of it, and what a note says is what the board shows. One move is a real gift, the Falkbeer's 3...e4, which is that opening; its plan says that White is a little better. (TC-LS42)
- The Book moves of my old reviews do not change. (TC-LS42)
### US-R344 A lesson I come back to agrees with itself, and what I play right counts
*Added in batch 18 (#557, builder seat B11), jobs/four-small-faults-of-practising-a-lesson-2026-12-23. LS29: found by the lessons reader of the final read, 23 Dec 2026.*
As a player practising a lesson over more than one day, I can trust what it says and what it counts.
- After two misses the note says a piece is lit, and it still is when I close the lesson, or the app, and open it again. (TC-LS29-01)
- A wrong try of an earlier day does not spoil the run I start over today: played clean, it banks its day. (TC-LS29-02)
- A wrong try in the same run, or before Try again in the same sitting, still counts. (TC-LS29-03)
- A mate the book does not play ends the lesson like the book's own, and counts. (TC-LS29-04)
- In the list behind the count box every lesson's name is whole, on two lines where it needs them. (TC-LS29-05)
### US-R352 I find Train your openings where my openings are
*Added in batch 18 (#557, builder seat B11), jobs/train-your-openings-has-a-way-in-from-discover-2026-12-23. LS32: run question q27, the orchestrator's answer A of 23 Dec 2026; the coach page, its only way in, locks after three looks.*
As a player who has learned a line, I open the openings trainer from the Openings in Discover.
- Once I have learned a line of an opening or a gambit, a row Train your openings stands at the top of the Openings, and a tap opens the trainer. (TC-LS32-02)
- Until then the page is as it was. (TC-LS32-01)
- With the row, everything under it stands lower by the row and by nothing else, and typing in the filter moves nothing. (TC-LS32-03)
- The trainer's own arrow takes me back to the Openings when I opened it from there, as the browser's Back does, and one more Back shows Discover, not the trainer again; opened from the coach's page the arrow leads to Discover, as before. (TC-LS32-05; the second part, asked by the seat and answered yes on 23 Dec 2026)
### US-R362 I see the finish I am told to watch, and a note reads as it should after a colon
*Added in batch 18 (#557, builder seat B11), jobs/a-lessons-finish-plays-in-the-clear-and-a-note-keeps-its-capital-2026-12-23. LS33: from B9's reading of the merged lessons, 23 Dec 2026; both older than the batch.*
As a player at the end of a lesson, or after a right move in practice, I can follow what the app shows and says.
- "Watch how it finishes": the moves to the mate start when the message of my run has gone, never under it. (TC-LS33-01)
- After "correct:" and "The move here is", a move and a name keep their capital: Bxf7+, Scotch Gambit, Black. (TC-LS33-02, TC-LS33-03)
### US-R88 The grade table's White and Black headers sit over their own numbers
*Added #547, from jobs/review-grade-table-header-and-colour (part 1; the Excellent colour, part 2, is an amber product change left for the Desk route).*
As a player reading the grade table, each column's header is directly above its numbers.
- The White and Black headers are centred over the first row's digits, within 1px. (TC-R89)

### US-R89 The Layout readout's "screen" figure is the screen
*Added #547, from jobs/bench-the-layout-readout-row-labelled-screen-prints-the-inner-viewport-2026-10-07.*
As Kunal checking a layout dispute from a screenshot of the readout, the row labelled "screen" gives the device screen and the "inner" row gives the viewport the app lays out in, so the two numbers that started the 730-vs-761 argument are no longer the same number twice.
- Over a 375x812 screen with a 375x730 viewport, the readout prints "screen 375x812" and "inner 375x730". (TC-MN-048)

### US-R90 Signing in on another device never loses the games this one has reviewed
*Added #547, from jobs/the-cloud-sync-pull-writes-ct-gamestats-past-the-stamp-2026-10-09.*
As a player signed in on two devices, my reviewed-game tallies are combined when my progress syncs, not replaced by whichever copy happens to be longer.
- After a cloud pull, every game either copy held is kept, and where both hold a game, this device's entry wins. (TC-R90)

### US-R91 A lesson's intro card waits for me, and the demo waits with it
*Added #547, from jobs/lesson-intro-sheet-clears-itself-while-the-demo-plays-behind-it-2026-09-28.*
As a player opening a lesson, I can read its introduction at my own pace, and the demonstration does not start playing behind it.
- Untouched, the intro card is still up after six seconds and no demo move has been played; "Got it" closes it and the demo starts. (TC-LS-042; the card staying after a scroll or a drag is gate 74's F1 and F2)

### US-R92 A lesson tells me how far through it I am
*Added #547, from jobs/bench-lesson-no-progress-indicator-2026-09-28 (the spec's US-R4x ids are taken).*
As a learner part-way through a lesson, I can see which of my moves I am on and how many there are.
- Every practice note before the last move ends with "N of M", counting only my own moves, from the lesson's own start position. (TC-LS-043)

### US-R93 When importing from Chess.com fails, the app says why, and only blames the network when the network failed
*Added #547, from jobs/review-fetch-blames-the-network-for-an-empty-month-2026-09-28 (the job's TC-R36 id is taken).*
As a player importing my games, I am told the real reason nothing arrived: no such account, no games in the months searched, a Chess.com error, or no connection.
- Those four outcomes produce four different sentences; the no-games one does not mention the network or a sandbox; a real connection failure still says the app could not reach Chess.com. (TC-R91)

### US-R94 Finishing a drill is a moment, not an exit
*Added #547, from jobs/drill-past-the-last-mistake-drops-you-on-the-review-landing-with-nothing-said-2026-09-29.*
As a player who has just worked through my mistakes, Next on the last one tells me I am done and how many I fixed, and offers to go again or go back.
- Next from the last card keeps me in the drill with an end card saying "fixed X of N" (N the set I started with); Go again returns to card 1. (TC-R92)
- The end card is never over the board: where the full card would reach it (320x568) it is one line, "All N done: you fixed X", over its two buttons, in the room between the top row and the board. (TC-LY24e, gate 433; batch 18 LY24, the lead's ruling of 23 Dec 2026)

### US-PL-20 A double tap cannot resign my game
*Added #547, from jobs/resign-double-tap-defeats-its-own-two-tap-guard-2026-09-29.*
As a player, resigning takes two separate taps; an accidental double tap on Resign only arms it.
- Two clicks 100ms apart on Resign do not resign; a second tap 700ms after the first does. Agree to a draw has the same guard. (TC-PL-048)

### US-PL-21 Black pieces stand out from dark squares as designed
*Added #547, from the job on --pcfilter resolving to 'none' (item (160)).*
As a player, black pieces carry the faint light outline the app gives them, so they separate from the dark squares.
- Every black piece computes both white drop-shadows its style declares. (TC-PL-049)
- That holds on every surface a black piece is drawn on (the board and the captured-pieces bar), in every image piece set, and in the Medieval board skin, whose own dark shadow combines with the two white ones rather than replacing them. (TC-PL-049b, TC-PL-049c)


### US-PL-22 On a phone, Home and the menu sit in a top row of their own above the game

Kunal, 13 and 14 September 2026, then 'everywhere' on questions/play-top-row-home-and-menu-2026-10-10 and 'ship' on
questions/B8-CHROME-ROW (jobs/chrome-row-still-unbuilt-2026-09-28). Built at #548.

- On every phone, in a live and a finished game, Pass and Play and vs Computer, the Home and Menu controls are in a row of
  their own at the top - not inside the top player bar - each at least 44px wide and the element under its own centre. (TC-PL-057)
- The middle of that row is the screen's one status line: the app name, then the opening once it is named, 'thinking',
  'Check!' or the result - so nothing on the screen says the opening twice and no blank band sits under the row.
- The move list is painted in exactly one place, the Moves box below the board; the strip that repeated the last moves under
  the board is gone. In landscape the side rail is unchanged.
- The Moves box's MOVES label keeps a gutter from the screen edge - at least 11px, as vs Computer - in Pass and Play too, where
  the board and so the Moves box run edge to edge (#549, from the #547 auditor's P2). (TC-PL-060)
### US-R95 The verdict word on the board is never covered by its own badge
*Added #547, from the job on the round verdict chip painting over the word pill (item (170)).*
As a player stepping through a review, "Blunder" and "Brilliant" on the board read in full.
- At every ply where the board shows both the round badge and the word pill, they do not overlap. (TC-R93)

### US-R96 On the analysis board the engine's line is numbered from the position I am looking at
*Added #547, from the job on the analysis engine line keeping the entry ply's move number (item (171)).*
As a player trying moves on the analysis board, the engine's suggested line carries the right move numbers for the position on the board.
- After 1.e4 e5 played on the analysis board from the start, the line begins "2. ...". (TC-R94)

### US-R97 While my games are fetched, the Review screen says what it is doing
*Added #547, from jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29 (item (166), direction (a)).*
As a player opening Review with an account connected, I see what the fetch is doing while it runs, and not only a collapsed button.
- While Chess.com months are read, a status line names the month being read, of how many at most, and the games found so far. It
  is gone when the walk ends. Lichess shows a single line for its one request. (TC-R95)

### US-R98 The drill card tells me only true things
*Added #547, from jobs/drill-small-truths-solved-before-and-missing-played-2026-09-28 (item (164)), with the folded-in
solved-before-chip-paints-on-a-first-solve-2026-10-02.*
As a player drilling puzzles and my own mistakes, nothing on the card is false.
- A puzzle I have never solved shows no "solved before" chip, before or after I solve it this time. (TC-R96)
- When my mistake was saved without the move I played, the goal line reads "your move here was a blunder", not "you played
  here, a blunder". (TC-R96)
- When the best move is an en-passant capture, the hint says there is material to take, not that there is no tactic. (TC-R96)


### US-R99 From a drill card I have solved, I can take over the board and work the position out myself
*Added #548, from jobs/analyze-this-position-from-the-drill-2026-09-23 and Kunal's answer 'analyse (Let Review analyse it)' on questions/B8B-DRILL-POSITION (4 Nov 2026).*
As a player who has just found the move, I can open that card's position on the review's analysis board, try the move I was
actually considering, see what the engine says, take it back, and come back to the same card without losing my place.
- Only a solved card offers it; on an unsolved card it would hand me the answer. (TC-R106)
- It opens on exactly the card's position, the same side to move, with the engine on; I can move either side, take back, and reset to the card's position. (TC-R106)
- The way back lands on the same card, the same number out of the same total, still solved. (TC-R106)
### US-R100 When my mistakes list is full, nothing I have not yet seen goes first
*Added #549, from jobs/mistakes-pool-evicts-the-tail-the-drill-starts-at-the-head-2026-09-28 and Kunal's default on questions/B8-SMALL-DEFAULTS (2), 4 Nov 2026: when the list is full it drops ones already practised first, then the oldest.*
As a player who reviews more games than I drill, my mistakes list holds at most 150 positions, and when it is full the ones the drill has already shown me go first, then the oldest, so a mistake is not lost before I have seen it while a practised one could go instead.
- Every position the drill shows me counts as practised, the first card of a session included. (TC-R108)
- The 150 limit holds however the list arrives - from a review, or already stored over the limit by an earlier build - by the same rule. (TC-R108)
- The count I am offered is the positions the drill can play; a saved position it cannot play is kept, not deleted, and when none can be played the card and a tap on it say so and why. (TC-R177)
### US-R102 A figure the app prints about itself is the figure the device reports
*Added #549 item (59), from jobs/bench-no-gate-asserts-any-figure-the-layout-readout-prints-2026-10-07: the general clause that job drafted as TC-MN-041. US-R89 (the screen row) and US-PL-23 (the opponent's strength) are instances of it.*
As Kunal settling a layout or strength question from a screenshot, every number the app prints about the device, the page or itself is the number the device or the app's own configuration holds at that moment, so a screenshot of a readout can be believed without re-measuring it.
- The Layout readout's screen, vw, dpr, inner, visual-viewport and safe-inset figures each equal the page's own value read at the same moment, its board, square and gap agree with each other and with vw, and its build equals the stamp on the served bundle, at 375x761, 375x730 and 320x568. (TC-MN-042)
- A figure with no independent truth on the screen that prints it (the tile-ink ratios, which measure an unpinned font; the mode and eval rows) is excluded by name and says why, rather than counted as checked. (TC-MN-042)
### US-R103 Each opening is taught once, and what I studied under an old name stays mine
*Added #549 item (65), from jobs/the-openings-list-carries-petrov-and-petroff-as-two-adjacent-lessons-2026-10-04, built to the orchestrator's ruling of 4 Nov 2026 (Petroff survives, progress migrates). A clause about the lesson REGISTRY, not the list's rendering, as the job asked.*
As a learner browsing the openings, I see each opening as one lesson, and nothing I banked on a lesson that was merged into another is lost.
- The Openings list offers the Petrov/Petroff opening once, as "Petroff (Russian) Defense". (TC-LS-049)
- Days banked and drill records kept under the removed name move onto the survivor with no day lost, and the last lesson I opened still opens the same lesson. (TC-LS-050)
- That holds on a new phone too: a last lesson pulled from my account, saved by a build that still had both lessons, opens the same lesson there, and one saved by this build is not moved twice. (TC-LS-052)
- The same holds for the four other pairs that taught one line twice (#550 answer a13, the orchestrator's ruling a13): "Closed Sicilian", "Sicilian Dragon", "Sveshnikov Sicilian" and "Marshall Attack" are each taught once, "Sicilian: Closed", "Sicilian: Dragon", "Sicilian: Sveshnikov" and "Ruy Lopez: Marshall Attack" are gone, and what I banked under them moved with them, on this phone and on a new one. (TC-LS-049, TC-LS-050, TC-LS-052)

### US-R104 The review transport row's icons are the buttons, and every one is still a thumb-sized target
*Added #549 item (68), from jobs/transport-row-icon-only. Kunal, 2026-09-19: "do we need the outline, or can we just make the icons look like buttons themselves to save space".*
As a player stepping through a review on my phone, the first, play, last and key-moment controls under the board are bare icons on a flat tint, with no outline, gradient or shadow, and each is still at least 44 x 44 so my thumb lands on it; the board is not made smaller to pay for it.
- At 375x761, 320x568, 375x730 and 390x844 every control is at least 44 x 44, carries no border, gradient or shadow, hit-tests to itself at its centre, and the board keeps its width. (TC-R114)
### US-R105 A move is Brilliant by one rule, the reason names what I gave, and no stored verdict changes behind my back
*Added #549 item (28), from jobs/one-brilliant-rule-with-its-sentence-replaces-twelve-items-2026-11-03 (Kunal: the needed test at about +7, 4 Nov 2026; "recompute (Grade them again, show me the changes first)", 4 Nov 2026). Shipped switched OFF (BRIL_RULE_DEFAULT 1) until he has seen the 124 Brilliants it adds across his 196 chess.com games; flags/amber-549-one-brilliant-rule-ships-off.*
As a player who also reviews on chess.com, a move of mine is Brilliant when it is sound, gives up real material (the piece I moved or one I leave hanging), leaves me no worse than about a pawn down, and was needed (the next best move would not already have won easily, at +7); the reason says which piece I gave and for what; and when the rule changes, the app shows me every Brilliant that comes or goes before it changes any.
- A piece left en prise elsewhere is a sacrifice, unless I was answering check. (TC-R122, TC-R123)
- The needed test is +7 in the mover's own frame, both colours, and a move with no second choice is needed. (TC-R124)
- About -1 after the move is the floor; who was winning before the move does not gate it; the soundness cap is unchanged. (TC-R125)
- The reason names the piece and what it took or where it stood, never calls it a trade, reads in my own frame, says mate in words, and names both targets of a fork. (TC-R126)
- The thirteen Brilliants chess.com found in my games are Brilliant on the app's own engine. (TC-R127)
- A stored review graded by an older rule is graded again from its own engine output, and every change is listed game by game and move by move in a "Grading changed" sheet; Update applies them and Not now keeps everything; a game with no stored engine output waits for its next review. (TC-R128, TC-R129, TC-R130)

### US-R106 The review shows me where a brilliant move was there and I did not play it, and Show me plays it
*Added #549 item (29), from jobs/show-where-a-brilliant-move-was-available-and-the-player-did-not-play-it-2026-10-11 (Kunal, 11 Oct 2026; his answer on questions/B9-MISSED-BRILLIANTS, 5 Nov 2026: "A marker, and Show me plays it"). Shipped switched OFF (MISSED_BRIL_DEFAULT false) until he has seen the list of every missed brilliant it would mark across his games (the job's missedBrilliantsList_549); flags/amber-549-missed-brilliant-marker-ships-off.*
As a player reviewing my own game, at a move of mine where the engine's best move would itself have been Brilliant and I played something else, the review says so on that move and lets me watch the brilliant line, so I learn the sacrifice I walked past.
- A missed brilliant is the engine's best move graded by the same Brilliant rule the app grades every played move by, as if I had played it (loss 0, the position's own eval, the second line as the next best); a move I found, or a different Brilliant I played instead, is not a miss; the needed test applies. (TC-R133, TC-R134, TC-R135)
- On that move the move line carries "!! missed <move> >" in the place of the best-move button, and a tap plays the brilliant line on the board; the move strip marks the move (!!) and the eval graph rings it. (TC-R136)
- My opponent's moves carry no mark, under rule 1 nothing that only rule 2 calls Brilliant is marked, and with the switch off nothing is marked. (TC-R137)
- *#550 item (18):* the marker is on by default with its switch on the New features section, and marks only a clear miss, half a pawn or more; every position where I had a Brilliant and played something else goes into the brilliant-moves drill, asking me to find it. (TC-R137, TC-R195)

### US-R108 My mistakes drill grades the move I play, and says which kind of move it was
*Added #549 item (97), from jobs/drill-accepts-one-move-only (Kunal, 2026-09-20: "there can only be one best move"; his design the same day: "tell them what category it is in ... this is the absolute best move in the position, or this is better but there is an even better move, can you find it. And we should explain why"). Rebuilt from #459's held tree (67ca361), with the review's win-percentage ladder and the float-and-scroll verdict box.*
As a player drilling my own mistakes, any legal move I play is graded by the review's own ladder against the best move of the same search: a move as good as the stored one solves the card, and the answer says which kind of move it was and why; a Good move is told there is more here and asked to find it without being shown the answer; a worse move is told its grade and where it leaves me, never the stored move; and a Lichess puzzle still has its one intended line.
- An equal alternative is accepted with its grade and a reason, keeps the card in my list, and a real solve still removes it; three different wrong moves get three different sentences; a sub-Excellent move neither reveals nor solves. (TC-R147)
- The grade is honest: both sides of the comparison come from one ranking, so no move is Best because of a clamp; a card whose stored move that search cannot recognise, and the move I played in the game, fall back to the plain answer; a forced-mate card names the mate. (TC-R146, TC-R147)
- The verdict never moves the board and is always readable, scrolling inside its box when long, at Kunal's phone and THE DRILL SEVEN. (TC-R147)
- Until Kunal turns it on, the grading is switched off (#549, after job (106) measured the shallow grade disagreeing with the review on 84.8% of 132 cards): by default the drill accepts only the stored move and answers any other move with the same "isn't it" sentence it always gave, on the first and the second try, and keeps the card; the local switch ct_drill_grade set to 1 turns the grading above on. (TC-R146, TC-R147)
- *Added #550 item (51), Kunal's B9C-DRILL-GRADE answer 'review-two' ("Also accept the review's second move when it is nearly as good") and B10-SHIP-ON:* with the quick grade still off, a card from my own game also accepts the move the review ranked second there, when the review itself rated it Excellent or better; the answer names its band and the review's first choice, the card stays in my list so the first choice is still drilled, and its own switch in New features turns it off. A Lichess puzzle still rejects every move it does not store. (TC-R179)

### US-R109 The same game gets the same review on any phone, however busy it is
*Added #549 item (30), from jobs/review-accuracy-and-grade-counts-depend-on-machine-load-2026-10-04 (the job's storyClause: "the review's accuracy, grade counts and any rating derived from them are determined by the game alone, and are identical for the same PGN on any device and under any load").*
As a player who reviews a game, perhaps on a slow or busy phone, the accuracy, every grade and every count I am shown depend only on the game: the same PGN gives the same review whatever else the phone is doing, however many engine workers it has, and whether or not the engine was quick to load.
- A review asked for while the engine is still loading waits for it and is graded by it, never by a different engine because it was slow. (TC-R148)
- A search the engine has not finished is searched again, never graded from its partial answer, and a search that is slow but still working is waited for. (TC-R149, TC-R150)
- With no review-pool worker, the review on the one remaining engine worker is the same review. (TC-R151)
- A phone with no Stockfish at all is graded by the built-in engine; that is a different grader, and this story does not cover it.

### US-R112 Each brilliant move is named by the kind of sacrifice it is, so I can learn a kind I have not played
*Added #549 item (35), from jobs/brilliancy-library-and-motif-coverage-2026-09-23 (Kunal, 23 and 30 Sep 2026: his brilliant moves are "pretty much similar stuff ... create a battery with the bishop and then sac the bishop on the pawn", and he wants to pick "two or three different kinds of brilliance"). Work items 1, 3 and 4 only: the tagger and the measurement on his own recorded games. Nothing on screen shows a motif yet; the library, its store and its chooser wait on his word on the measurement.*
As a player who keeps finding the same brilliant move, every Brilliant move is named by its kind - a greek gift (a bishop taken on a pawn next to my opponent's king), a queen or exchange sacrifice, a quiet sacrifice, an underpromotion, a fork, a discovered check, and a smothered, back-rank or other mating attack when the line ends in mate - each with how sure the name is, and a move no rule fits is called a plain sacrifice rather than a guess.
- One fixture per kind, and a bishop on a pawn two squares from the king (his Bxh6, Bxg6, Bxh3) is the greek-gift family at medium. (TC-R169, TC-R170, TC-R171)
- A plain good move earns no name, a bishop for a pawn far from the king is not a greek gift, a capture that gives nothing away is not one either, and a line that does not end in mate is never a mating attack. (TC-R172)
- Over his 196 recorded chess.com games since 1 Sep 2026, under the rule the app grades by his 20 brilliants span 4 kinds and 9 are the greek gift; under the one rule (off) his 81 span 6 and 17% are. (TC-R173)

### US-R110 My review calls an opening move Book when it is a known opening, by position, however I got there
*Added #549 item (98), from jobs/opening-book-coverage-gap (Kunal, decisions/desk-round-1-2026-09-19 d05: "Widen the opening table, KEYED BY POSITION rather than by move prefix, so it survives transpositions").*
As a player reviewing a game (with the opening list switched on), the opening moves that reach a known, named opening position are marked Book and left out of my accuracy, whichever move order got me there, including openings the lessons do not teach such as 1.b3.
- Book is the larger of the lesson lines' move prefix and the last of the first 24 positions that ends a named line of the vendored opening list (lichess-org/chess-openings, CC0), keyed by board, side to move and castling. (TC-R156, TC-R157, TC-R159)
- On the seven answer-key games my Book count is within one ply of chess.com's on at least five, never more than one ply longer, and never shorter than the lessons alone gave. (TC-R158, TC-R161)
- It ships OFF until Kunal has seen what it does to accuracy (the #549 cut-line ruling): with no switch set Book is the lesson lines alone, exactly as before, and ct_book_table='1' turns the list on. (TC-R160, TC-R161)

### US-GL-02 The Preview gallery's controls are big enough to hit, its exit above all
*Added #547, from jobs/gallery-sub-44px-controls-including-its-only-exit-2026-10-01 (item (174)).*
As the person asked to record from the Preview gallery on a real phone, I can hit every one of its controls with a thumb, and
above all the one way out of it.
- The gallery's close control is at least 44x44, and every full-width action button on it is at least 44 tall, at 320x568,
  375x730 and 375x568. The header row does not grow to pay for it. (TC-GL-004)

### US-GL-08 Every check that waits on my look plays itself in the gallery, captioned, to its end
*Added #554 (B2, jobs/spec-docs-frozen-at-373, its standing check: `verify-log.sh --citations` arm (8) read gate 250 quoting US-GL-08,
defined nowhere). The id is the one gate 250's author chose at #554 (B3, batch 15 n26); US-GL-03 to US-GL-07 are not used. The words
come from gate 250's own header and Kunal's rule of 16 Nov 2026 that anything he needs to check is set up in the Preview gallery
first, so all he does is record.*
As the person who checks on my own phone what a sandbox cannot see, I open one card in the Preview gallery for a part of the app and
it plays every check that waits on me, one step at a time, with the bar at the top naming each check as it plays, so a recording I
send shows each check under its own caption and nothing is left for me to set up.
- Every step's caption shows, in the card's order, with words that name its check. (TC-R557gal-b, TC-R557gal-d; TC-GL-021 until #557)
- The recording runs to its end and says RECORDING COMPLETE. (TC-R557gal-d; TC-GL-022 until #557)
- The screen under each caption is the screen that check is about, with nothing over it. (TC-R557gal-b; TC-GL-023 until #557)
- Every change that waits on my look has a card, or a line in the hands-on list where only my hands can look. (TC-R557gal-m; TC-GL-020 until #557)

### US-R280 The Preview gallery plays on example games, and leaves everything of mine alone
*Added in batch 18 (#557, builder seat B7), jobs/the-next-preview-gallery-set-one-press-per-device-and-orientation-the-app-makes-every-move-2026-12-20 (QA47) with
jobs/gallery-analysis-wait-steps-skip-on-his-phone-2026-12-15 (QA36). Until then the cards ran on the phone's own storage: a step that shows a review being made showed
nothing on a phone that had already reviewed that game, and a card that solved a puzzle needed a switch so the solve was not written as mine.*
As the person who records the gallery on his own phone, I press one button and put the phone down, and nothing of mine is read, changed or sent.
- One press plays every card to RECORDING COMPLETE: the app makes every move, upright and sideways. (TC-R557gal-d, TC-R557qa47f)
- The games and the account in it are examples. My storage and my imported games read the same, byte for byte, after every card, and nothing is asked of another site or of my
  account. (TC-R557gal-e, TC-R557gal-g)
- The bar is on the screen the whole time, whole, and moves out of the way of what the step is about. (TC-R557gal-c, TC-R557gal-f)
- At the end, or when I tap Stop, the app starts again on my own storage, in the gallery, and the next thing I change is saved. Closing the page half way does no harm either.
  (TC-R557gal-h, TC-R557gal-i, TC-R557gal-j)
- Where a browser will not hold the examples, the recording does not start, and says so. (TC-R557gal-k)
- The step that shows a review being made shows it on a phone that has already reviewed that game, also when its storage is full. (TC-R557qa36a to TC-R557qa36e)

### US-R74 Only my own accounts feed my drills
*Added #547, from jobs/games-list-card-whose-game-and-layout-2026-09-21 and Kunal's Desk answer 'per-account' on drill-own-games-only (22 Sep 2026).*
As a player who imports other people's games to look at, I mark which imported accounts are mine, and only mine feed my
mistakes drill and my brilliant moves - so the drill never asks me to find a move in a game I did not play.
- Each imported account carries a switch reading "mine" or "not mine". Every account starts as mine - the app cannot tell
  my accounts from anyone else's - and one tap flips it. (TC-R74)
- Reviewing a game from an account marked not mine adds nothing to either pool; the same game from an account marked mine
  does. (TC-R74)
- With more than one account imported, each game card names the account it came from, in the slot the site name used, at
  no extra height.


US-SC-01  **As a player who photographs a real board, I need it never set up the wrong way round.**
*Added #549, from jobs/scan-orientation-double-check (item (67)) and Kunal's Desk answer "double" (decisions/desk-round-1-2026-09-19). Amber: flags/amber-549-scan-ask-which-side. Its cases live only in gates/regress/28-scan-client.js, the TC-SC space having no register rows (claude/stories/README.md).*
I get the position that was in front of me - not its mirror, which is just as
legal and which nothing downstream can catch when the photo was taken from the other side.
- The app reads the photo twice, once as shot and once turned 180 degrees, so one photo is two reads. (TC-SC-014, TC-SC-039)
- When both reads give the same position it is set up at once. (TC-SC-040)
- When they disagree, or only one of them reads, nothing is set up until I say which side of the board the camera was on,
  White's or Black's; my answer sets up that reading, and the question then goes. (TC-SC-041 to TC-SC-047)
- When neither reads, I am told why, as before, and asked nothing. (TC-SC-048)
- When the first read fails outright but the turned one reads, I am not told it failed: I am asked which side the camera was on, as when they disagree. (TC-SC-049)
- *Changed in batch 13 by US-R171 (his Desk pick Q30):* "set up" in the clauses above now means the reading opens Check the board, turned the way the photo shows it (White at the bottom for a camera on White's side, Black for Black's); it no longer lands on the New Game sheet with a side chosen for me. (TC-SC-027 to TC-SC-029b, TC-SC-044, TC-SC-047, TC-SC-049, TC-R244c)
- *Replaced in batch 18 by US-R395 (jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23):* no service reads a photo any more, so there are no two reads to compare. The phone reads it once, as it stands in the picture, tells from the pieces which side is at the bottom, and asks where they do not say. The cases TC-SC-013 to TC-SC-051 went from gate 28 with the service; what is left there is the scan card itself, TC-SC-001 to TC-SC-012 and TC-SC-060 to TC-SC-066. (TC-SC5i, TC-SC5n)

### US-R113 On Review, Next is never under my thumb when I reach for the star
*Added #550 item (2), from jobs/review-star-button-sits-on-the-next-move-arrow-so-next-taps-hit-the-star-2026-11-11 (Kunal, 11 Nov 2026: "I keep trying to hit next move and end up hitting the star button").*
As a player stepping through a reviewed game, the move strip's next arrow and the next key moment star are far apart, because the move's explanation sits between the button row and the move strip, so a tap on next moves one move.
- The order is the button row, then the move line with its explanation, then the move strip, and the star and the next arrow are at least 40pt apart. (TC-R176a, TC-R176b)
- A tap at the centre of the next arrow lands on it and moves the board exactly one move, at 375x761 and 320x568. (TC-R176c)

### US-R114 In a drill I can go straight to a card by its number
*Added #550 item (22), from jobs/the-brilliant-moves-drill-jumps-to-a-number-from-its-counter-2026-11-11 (Kunal, 11 Nov 2026: "a way to jump to a specific number so we don't have to hit next next next 50 times"), the scope added on 30 Sep to jobs/drill-needs-a-previous-card-2026-09-23 and dropped when it closed.*
As a player with dozens of cards in the brilliant moves drill or the mistakes drill, I tap the counter ('8 of 36'), choose a number, and the drill shows that card; Prev and Next work on from there.
- In both drills, at 375x761 and 320x568, the counter opens a chooser with every number at least 44 by 44, choosing the last shows it, and Prev steps back one. (TC-R178)
- With 18 cards (since #553, the 15 Nov checker's gap): the chooser offers exactly 1 to 18 and nothing to type into, every number a whole 44 by 44 target on screen; choosing 18 puts card 18 on the BOARD, choosing 2 again puts card 2 there, and Prev and Next step from it; typing a number outside 1 to 18 into the open chooser, or tapping outside it, leaves the card as it was. (TC-R324, TC-R325)

### US-R115 A game I have reviewed opens again without a second engine pass
*Added #550 item (79), jobs/precompute-reviews-while-the-app-is-open-2026-09-23 part (2) (Kunal, 23 Sep 2026, on reviewing his pulled-in games: the job's step 1, "cache every review he actually runs").*
As a player who reviews many games, every review I run is kept on this phone, so reopening an older one is instant instead of a fresh engine pass; only when the phone's storage is full do the reviews I have not touched for longest make room, and never the one I just ran.
- With 30 older reviews cached, a new review leaves all 31 cached (it used to keep 24). (TC-R182a)
- With storage full and fewer than 24 reviews cached, the review just run is kept and the least recently touched ones are evicted to make room. (TC-R182b)

### US-R116 An old drill card gives a hint about its own position
*Added #550 item (89), jobs/a-legacy-drill-card-with-no-stored-hint-shows-a-generic-look-for-the-most-forcing-line-that-misdirects-on-quiet-cards-2026-11-07.*
As a player drilling mistakes saved before hints were stored, the Hint on such a card names the shape of its own position, as a newly saved card does, and never sends me looking for a tactic on a quiet card.
- A legacy card with no stored hint: quiet - "No tactic to spot here"; forcing - the line "ends the game"; never "Look for the most forcing or solid option". (TC-R183a, TC-R183b)

### US-R117 While a review waits for the engine, the screen says so
*Added #550 item (90), jobs/a-review-can-wait-up-to-120s-for-stockfish-with-no-visible-waiting-state-2026-11-07 (#549 antagonist B's B3).*
As a player starting a review on a busy phone, when the review waits for Stockfish to load (up to two minutes, so every move is graded by the same engine) the screen tells me it is loading the engine and counts the seconds, instead of a progress line frozen at 0%.
- While the engine loads, the analysing panel reads "Loading the Stockfish engine… Ns" and the count rises; once the engine is served the review completes. (TC-R184a, TC-R184b)

### US-R46 Where the app holds a rating for a game, its review shows it
*Added #550 item (93), jobs/played-game-review-shows-no-rating-though-the-app-holds-one-2026-09-28 (the clause spec-c reserved on 28 Sep 2026; it extends US-R18 and does not contradict Kunal's 'show nothing where it does not carry one').*
As a player reviewing an online game I just played, the review summary shows the ratings the player bars showed for the same game; for a game against the computer or Pass & Play, which carry no rating that means anything, what to show is Kunal's call and is not part of this clause.
- An online game's review summary shows the White and Black ratings the player bars printed, side for side. (TC-R57)

### US-R118 On the review summary my side is always the left column
*Added #550 item (94), jobs/the-review-summary-puts-kunal-on-the-left-whichever-colour-he-played-2026-11-11 (Kunal, 11 Nov 2026: "I should always be on the left respect of whether or not it's black or white"; AUD-R08).*
As a player reviewing a game I played as Black, my accuracy card, my count column and my Skills column are on the left, as they are when I play White; a game with no side marked mine keeps White then Black.
- Reviewed as White: White's card and columns first; reviewed as Black: Black's first. (TC-R185a, TC-R185b)

### US-R276 A count on the review summary steps through its moves
*Added in batch 18 (#557, builder seat B13), jobs/a-grade-count-steps-through-its-moves-2026-12-23 (RV56): idea 4 of the seven Kunal picked on 23 Dec 2026, from the app audit's finding A3-15 - "A tap on a count (White's 3 Brilliants) opens the first of them and shows Brilliant 1 of 3 beside the move, with a next arrow that stays inside that grade and that player. It works for every grade." Until then the tap opened the first one every time and nothing on the screen said there were more. It goes on from US-R20 (a count names moves I can reach). The Skills line is the same job's, the lead's addition of the same day.*
As a player reading my game's summary, I tap a number in the grade table and go through exactly those moves, one after another.
- The tap opens the first of that player's moves of that grade, and beside the move the screen says the grade and 1 of 3. (TC-RV56b)
- The arrow beside it goes to the next of them, in the order they were played, and to no other move; on the last one it is switched off. (TC-RV56c)
- It works for all ten grades and for both players. (TC-RV56a, TC-RV56b)
- Any other step ends it - forward, back, a tap on a move or on the graph, the star - and it does not come back by itself. (TC-RV56d)
- The board, the rows and the buttons stay where they are; only the list of moves gives up some of its width. (TC-RV56e, TC-RV56f)
- The arrow is the app's "next one" symbol, the hollow triangle with a bar: not the star, not a step triangle. (TC-RV56g)
- With the phone sideways the summary's Skills line names as many skills as fit whole and says how many more there are, or only how many where none fits; its tap opens the full panel as before. (TC-RV56h)

### US-R119 Stepping fast through a review never crashes the engine
*Added #550 item (97), jobs/the-main-engine-worker-still-posts-go-before-the-stopped-search-answers-in-the-eval-bar-and-play-2026-11-07 (#549 antagonist A, A2-R3).*
As a player tapping quickly through my moves, every engine waits for its last search to answer before it is asked again, so the engine never traps and the eval bar keeps working.
- No worker is sent 'go' while its last search has not answered, on a fast Review walk and in Play, and no engine traps. (TC-R186)

### US-R120 Each game on my games list shows Brilliant, Best, Great and Blunder
*Added #550 item (73), jobs/opponent-brilliancies-on-the-games-list-2026-09-30 (Kunal's answer a9 on build__1794388896663-q9, 11 Nov 2026: "Four numbers. Each game row shows four separate counts, Brilliant, Best, Great and Blunder, each matching the game summary, with Brilliant kept below Won").*
As a player looking down my games list, each reviewed game shows its Brilliant count in the pill below the result, then its Best, Great and Blunder counts, each the number the game's summary shows for my side.
- A reviewed game's four counts are the summary's own, book moves kept out as the summary keeps them, and the row prints them. (TC-R187a)
- The counts are ★ Best, ! Great and ?? Blunder on one line, with no Mistake count, at 375x761 and 320x568. (TC-R187b)
- A game counted before the split shows one combined ★! count until it is graded again, never a guessed split. (TC-R187c)
- *Added #550 item (74), jobs/games-list-card-whose-game-and-layout (second pass):* every card names the account that played it - also when only one account is imported - with a colour square for the side it played, its time control, and its date at the end of the name line; nothing on line 2 or the counts line is cut at 375x761 or 320x568, and no card is taller than before. (TC-R187e-h, k)
- A game from an account I marked not mine says "not mine" at the head of its counts line, tallied or not. (TC-R187i)
- The card spends no width on the word "Review": the whole card is the button and a chevron marks it. (TC-R187j)
- *Changed in batch 13 by US-R170 (the three row card he approved on 15 Nov 2026):* the Brilliant count is the first of four move boxes in the card's third row, under the result box and exactly as wide, not a pill; a game counted before the split shows a dash for Best and for Great; "not mine" follows the account name on the name line; there is no chevron; and the card is 122px tall (106 on a short phone), not 85.7. TC-R187a-k are re-keyed to that card in gate 106.

### US-R121 When I import an account I am asked once whether it is mine
*Added #550 answer a19, jobs/follow-a-player-not-reimport-2026-09-23 (Kunal on build__1794388896663-q19, 11 Nov 2026: "Ask once when an account is imported whether it is his").*
As a player who imports a friend's account as well as my own, I am asked once, when it is imported, whether the account is mine, so a friend's games never feed my mistakes drill or my brilliant moves unless I say they are mine.
- A newly imported account is asked about under the Import box, with Yes and No at a thumb's size, at 375x761 and 320x568. (TC-R188a)
- No switches it off, as its chip's switch does, and Yes keeps it mine; either way the question goes and a re-import does not ask again. (TC-R188b, TC-R188c)
- An account imported before this question existed is never asked. (TC-R188c)

### US-R122 The lesson's Analyze and Copy are small icon buttons I can still tap easily
*Added #550 answer a6, jobs/copy-chip-flash-slides-analyze-under-the-finger-2026-09-29 (Kunal in chat, 11 Nov 2026: "Analyze and Copy become small icon-only buttons that keep a full-size tap area (44 points)"; where they sit waits on run question q34).*
As a player at a lesson's moves row, Analyze and Copy are small icons rather than worded pills, so the row stays quiet, and each still takes a full-size tap without stealing the other's.
- Each draws an icon and no words, and says what it is to a screen reader, at 375x761 and 320x568. (TC-R189a)
- Each tap area is at least 44 by 44 while the visible chip is at most 32 wide. (TC-R189b)
- The two tap areas do not overlap. (TC-R189c)

### US-R239 A tap on the move list is the move list's, never Analyze's or Copy's
*Added in batch 14 (#553, builder seat B2), jobs/copy-chip-flash-slides-analyze-under-the-finger-2026-09-29, the folded job moves-chip-padding-band-covers-the-move-list-2026-09-29: the two buttons' 44-point tap areas reached 10.5px down over the move list, and a tap on Kh8 at 320x568 opened the analysis board. Kunal's comment on the question (Desk B10-Q6) chose no trade; the run's pick is built. Amber: flags/amber-553-moves-chips-leave-the-list. It narrows US-R122's tap area: the part of it over the move list belongs to the list.*
As a player in a lesson with the move list under the Analyze and Copy buttons, touching a move never opens the analysis board or copies the moves, and the two buttons still take a tap anywhere on their icons and anywhere in their tap areas above the list.
- No point of any move I can see, and no point of the list's own box, is taken by Analyze or Copy, on my phone at a lesson's demo end and at 320x568 at an endgame lesson's demo end. (TC-R392, TC-R393)
- Every point of each button's icon, and every point of its tap area above the list, still answers for that button, and each tap area is still at least 44 wide; nothing on screen moves. (TC-R394)

### US-R240 Home on my phone fits the screen and spreads evenly down to its foot, the colours and style row last
*Added in batch 14 (#553, builder seat B2), jobs/home-spread-down-to-the-tab-bar-with-a-board-and-play-sign-as-the-play-icon-2026-11-18. Kunal, FB-06 (17 Nov 2026): "spread it evenly"; Desk card 86, his pick A (docs/run-answers orchestrator-B14-Q13-2026-11-24): the colours and style row stays the last item, spaced like everything else, and the 320x568 overflow is fixed first. Amber: flags/amber-553-home-phone-fit-and-spread.*
As a player opening the app, Home fills my phone's screen top to bottom with even gaps, and on a small phone it fits without scrolling.
- On a 320x568 phone a returning player's Home does not scroll; a brand-new player's Home is scaled no smaller than 85 percent and its last row is reached by scrolling Home. (TC-R413)
- On my phone (375x761), on 375x812 and on 390x844 Home does not scroll, the colours and style row is the last item and ends at the foot of the screen, no gap is smaller than it was, and where the free space allows the gaps are within 8 points of each other. (TC-R414)

### US-R250 When a sideways game ends, on time or by resigning, everything in the side rail is on screen at first paint
*Added in batch 14 (#553, builder seat B2), jobs/the-landscape-result-line-lives-in-a-scroller-that-can-take-it-off-screen-2026-09-29 and its folded lead jobs/a-landscape-time-loss-paints-the-whole-moves-panel-below-the-rails-visible-window-2026-10-07: #495 and #549 measured a time loss vs the computer at 730x375 painting the whole moves panel below the rail's window. #550's Option A (Kunal's pick on B10-Q23, US-PL-27) rebuilt the sideways game; this clause holds the rail's clip box for the endings the lead job named.*
As a player who loses a game vs the computer with my phone sideways, I see the result, the last moves, the four buttons and the strength pill without scrolling, whether I lost on time or resigned.
- At 730x375, 761x375 and 730x350, after a real one-minute flag and after a resign at the same ply count, every text in the side rail lies inside the rail's clip box and the rail does not scroll; at 360 tall or more the move strip shows its moves, and under 360 tall only the move strip is hidden, on purpose, as a live log. (TC-R415)
- The time ending costs no height the resign ending does not: the result card and the four buttons sit at the same height after either. (TC-R431)

### US-R123 When a review cannot finish, it says so and lets me try again
*Added #550 answer a32 (Kunal on build__1794388896663, 11 Nov 2026: "a short message with Try again and Back to games when a review's analysis fails, as in your mockup (550-136-k14-2)").*
As a player whose review's engine stops answering partway, I am told the review stopped and that it was not my doing, with Try again and Back to games, instead of a progress screen that never ends or a review graded from nothing.
- The panel says "The review stopped before it finished." and "The engine stopped answering. Nothing you did caused it.", and no review summary is shown. (TC-R190a)
- Try again and Back to games are on screen and a thumb's size, and the progress line is gone. (TC-R190b)
- Try again reviews the same game again from the start. (TC-R190c)
- Back to games returns to the Review screen. (TC-R190d)

### US-R124 Finishing another lesson lets me bank a lesson again today, and a clean hints-on run offers to bank it
*Added #550 answer a33 (Kunal on build__1794388896663-q33, 11 Nov 2026: "build both. Finishing a different lesson can bank the day, and after a clean run with hints on a line suggests a hint-free run to bank it"; FEEDBACK-INBOX 12 Sep 2026).*
As a player practising lessons, a lesson I banked today banks again once I have finished a different lesson since, instead of waiting for tomorrow; and after a run with no mistakes but the hint on, Complete! offers to bank it with the hint off.
- With no other lesson finished since today's bank, the line does not bank again and the message says to finish a different lesson first. (TC-R191a)
- With another lesson finished after today's bank, the line banks another day today, which counts toward Mastered; each later bank needs another lesson finished in between. (TC-R191b)
- A bank stored before this change waits for tomorrow, as it did. (TC-R191c)
- A clean hints-on run offers "Bank it" in the lesson row; it restarts the line with the hint off, and a clean run then banks. (TC-R191d)
- A line that the app plays on to mate after my last move is counted once, as any other: a run with a wrong try or with hints banks nothing, and a clean first run is not called banked already. (TC-R191e, batch 18)

### US-R125 On my phone the review is the streamlined view: the board edge to edge and the move list right under it
*Added #550 answer a21 (Kunal on the Desk, B10-Q21: "Option B: the move list under the board"; jobs/a-streamlined-board-view-like-chesscoms-2026-11-11).*
As a player reviewing a game on my phone, the board is as wide as the screen with the eval bar above it, the move list sits right under the board, then the move's explanation, and Back, Key move, Analyze and Forward are at the bottom, like the chess.com view I asked for.
- The eval bar is above the board and the board is the screen's full width on my phone. (TC-R192a)
- The move strip is straight under the board's bottom player bar, and the explanation under the strip. (TC-R192b)
- The bottom toolbar is Back, Key move, Analyze and Forward, each a thumb's size, with the star never beside Forward. (TC-R192c)
- A header with back, Game Review and more is there when the screen is tall enough; on a short screen they stay in the top player bar. (TC-R192d)
- The board does not move between moves or in and out of analysis; switching the engine line off puts it back exactly. (TC-R192e)
- On the game screens too (against the computer and Pass & Play, upright on a phone) the move list sits straight under the board's bottom bar and the button row at the foot of the screen; the board keeps its size and place. (TC-R227; Kunal's answer q48, Option B)

### US-R126 When a drill's explanation is longer than its box, I can tell, and I can read the rest
*Added #550, AUD-R13 of the app audit (P1); Kunal's ruling on this box: "Don't change the size just allow the player to scroll through the text".*
As a player who solved a drill card, a long explanation keeps its box's size but shows that there is more, and one tap scrolls to it, so I never read a sentence cut off with no sign of the rest.
- [RE-KEYED batch 18 LY26, his picture H, 19 Dec 2026: what the app says after a move is in the white bubble over the card] An explanation longer than the bubble's room shows whole lines and fades the last. (TC-R193a)
- All of it can be read by scrolling the bubble. (TC-R193b)
- Solving the card does not move the board, and the bubble is over none of it. (TC-R193c)
- On his phone (375x761) as at 320x568, a long Brilliant explanation shows whole lines, the close over none of them, every word of it can be scrolled to, and the close shows the card again. (TC-R338)

### US-R127 The app calls a move Brilliant when chess.com would, and misses none of chess.com's
*Added #550, item (17), jobs/one-brilliant-rule-with-its-sentence-replaces-twelve-items-2026-11-03; Kunal's answers B9C-BRIL-RULE2 "on" (on now, then trim: miss none, few extras) and B10-SHIP-ON "on"; rule 3 of docs/brilliant-rule-3-design-2026-11-10 at its recommended dial.*
As a player reviewing my games, a sacrifice that is sound and leaves me not worse is Brilliant, whether I gave the piece on the square I moved to or left one hanging elsewhere, so the app finds the Brilliants chess.com finds; and a move that only looks like one is not.
- Rule 3 is the app's rule by default, and the menu's New features section has its switch. (TC-R194a, TC-R194k)
- A move that costs an Inaccuracy's worth of win chance is never Brilliant. (TC-R194b)
- A piece left hanging while I rescue another that was attacked is not a sacrifice. (TC-R194c)
- The third move in a row that leaves the same piece is not a new sacrifice. (TC-R194d, TC-R194i)
- Nothing given while answering a check counts, except a counter-capture under a forking check that is clearly the best move. (TC-R194e, TC-R194g)
- A piece that was already lost counts only when the move is clearly the best. (TC-R194f)
- The thirteen named chess.com Brilliants stay Brilliant. (TC-R194h)

### US-R128 My moves are graded the way chess.com grades them
*Added #550, item (20), jobs/reconcile-flatlake-review-vs-chesscom; Kunal's answers B9C-GRADE-BEST ("what does chess.com do? Align wiht them"), B9C-GRADE-GREAT "narrow" ("match to chess.com"), B10-SHIP-ON "on"; the rules of docs/grade-boundaries-design-2026-11-10.*
As a player comparing my review with chess.com's, Best means the engine's own move, Great means the only good move, Miss means I let my opponent's mistake go, Forced means I had no choice, and the other grades follow chess.com's bands, so the two reviews tell the same story.
- The grades are on by default, with a switch on the menu's New features section, and stored reviews are graded again. (TC-R196a, TC-R196h)
- A move that is not the engine's is Excellent at best, and the bands are 3, 6, 10 and 25 points of winning chances. (TC-R196b)
- A move with no alternative is Forced, even in the opening book. (TC-R196c)
- Great needs the second-best move to be clearly worse, and a plain recapture is never Great. (TC-R196d)
- Miss needs the opponent's previous move to have been an error and mine to have let it go while I am not lost. (TC-R196e, TC-R196f)

### US-R129 I practise my Brilliants by kind, the ones I played and the ones I missed
*Added #550, item (21), jobs/brilliancy-library-and-motif-coverage-2026-09-23; Kunal's answer B9C-BRIL-LIBRARY "now" (his chat words: "figure out the styles of the brilliant that it identifies"; on practising them by kind with the ones he missed, "Yes, I would like to see those") and B10-SHIP-ON "on".*
As a player who keeps finding the same Brilliant, I see my Brilliants and my missed Brilliants grouped by kind and practise two or three kinds at a time, so the drill stretches me instead of repeating the move I already know.
- The tile counts the Brilliants I found and the ones I missed apart. (TC-R197a)
- It opens a library of two shelves, each listing its kinds with their counts, every kind a 44px chip. (TC-R197b, TC-R197c)
- I can choose up to three kinds, and tap one off again; the button says how many cards I will practise. (TC-R197d)
- The drill then runs on the chosen kinds only. (TC-R197e)
- With one kind on one shelf, or with the switch off, the drill starts at once as before. (TC-R197f)

### US-R130 Against the computer my board is edge to edge, with the eval bar above it
*Added #550, item (64) move 1, jobs/board-is-too-small-against-chesscom-2026-09-23; Kunal's answer B9C-BOARD-SIZE "all-three: also move the eval bar above the board". The job reserved US-R38 and TC-R48, both taken long before (#496, #476), so the ids are new.*
As a player in a game against the computer, I see the board as wide as my phone, as chess.com shows it, because the eval bar sits above the board instead of taking a strip beside it.
- On a fresh store the bar is above the board and the board is the full width, at 375x761, 375x730 and 430x932. (TC-R198a)
- A store that kept the bar beside before #550 has it above once, and its board is edge to edge. (TC-R198b)
- The menu's Eval bar row still puts it beside, and that choice stands. (TC-R198c)
- On a short portrait screen (320x568, 375x667), where above would make the board smaller, the bar stays beside and the board keeps its width: his final answer a35. (TC-R198d)
- In landscape the bar is upright on the board's right, never above. (TC-R198e)

### US-R131 In both drills the five controls share one row, so the board takes the height
*Added #550, item (66), jobs/the-mistakes-drill-board-is-not-full-size-2026-11-11 (the audit's AUD-R12); Kunal: the mistakes drill board edge to edge, as in the brilliant moves drill.*
As a player practising my mistakes or my Brilliants on a small phone, I see the board as large as the screen allows, because Hint, Show move, Reset, Prev and Next sit on one row under it instead of stacking.
- The five controls sit on one row in both drills, at 375x761 and 320x568. (TC-R199a)
- Each is a 44pt tap target, on screen, takes a tap at its centre, and shows no cut label; under 430 wide Hint, Show move and Reset show their icon only, under the same accessible names. (TC-R199b)
- The board is 375 wide at 375x761 in both drills; at 320x568 the brilliant drill's is 320 (edge to edge) and the mistakes drill's 288, fitted to height under its three-line goal, where it was 192. (TC-R199c; superseded at #553 below)
- *#553, batch 14 item 3 of jobs/short-upright-boards-sized-to-height-2026-11-12 (the same piece as jobs/the-mistakes-drill-board-is-not-full-size-2026-11-11; amber flags/amber-553-mistakes-drill-short-fit):* both drill boards are edge to edge at 375x761, 320x568, 375x667 and in the Home Screen app (375x812 with real insets 51/31): 375, 320, 375 and 375. At 320x568 the mistakes drill's was 302 (288 before the formatting audit): the board's reserve now counts the column as it is laid out, and under 700 tall the gap under the top row is 4, as on Puzzles. Its three-line goal keeps its reserve, and no text changes. (TC-R199c)
- After a wrong move, a Reset, and the right move with its verdict up, the board keeps that width and does not move, the five controls end above the tab bar, and the page does not scroll, at each of those four sizes. (TC-R199d, TC-R199e)

### US-R132 A wrong move on Puzzles or in the drill says why it was worse
*Added #550, item (24), jobs/pz-one-message-slot-overwrites-the-hint-2026-09-28 and its folded lead jobs/wrong-move-line-says-why-instead-of-isnt-it-try-again-2026-10-13; Kunal's Desk answer say-why, 13 Oct 2026.*
As a player who has just played a wrong move, I am told in one short line what the move allows, so the next try is better informed than the last.
- From the board alone: the reply that mates, the moved piece left en prise, or another piece left en prise, each named with the capture that takes it ("Re7 hangs the rook (Rxe7)"). (TC-R200a)
- Otherwise from the engine's reply, described by what the board proves after it or by the engine's own score in the drill's band words; the two benchmark positions read differently ("cxb5 allows Bxb5+ and then you are losing", "Nxd7 allows mate in 2 (Qb8+)"). (TC-R200b, TC-R200d)
- On Puzzles the line fits its one-line row. (TC-R200c)
- Where no reason exists the line stays as it was; a miss is never blank. (TC-R200e)

### US-R133 After something passing overflows the screen, the board comes back to its size
*Added #550, item (91), jobs/a-transient-overflow-that-ends-without-a-re-render-leaves-the-board-shrunk-on-tall-phones-2026-11-07 (#549's antagonist A residual A4-F).*
As a player in a game, a review or a puzzle, I see the board shrink only while something actually needs the room, and grow back when it has gone, even if nothing else on the screen changed.
- On Play, the review move screen and a library puzzle, at 375x761 and 375x667, a transient that shrank the board and then left with no re-render is followed by the board returning to at least its fresh width within 3.5 s. (TC-R201a)
- Nothing overflows where it lands. (TC-R201b)
- A board nothing disturbed does not move at rest. (TC-R201c)
- The same holds on the smallest phone, 320x568. (TC-R401; #553 B3)

### US-R134 The board-scan server function exists in the repository and answers the client's contract
*Added #550, item (32), jobs/scan-orientation-double-check and jobs/build-spec-board-scan-server (decisions scan-in-scope: "Build it properly"). Not deployed: the vision key is Kunal's.*
As a player who photographs a board, I get the position back, an honest reason when it cannot be read, or a refusal of an impossible board, and a photo of unclear orientation is read so that the app can ask me which side the camera was on.
- scanBoard is a callable in us-central1 beside the feedback relay. (TC-R202a)
- A signed-out call fails with 'unauthenticated'; a call with no image is refused. (TC-R202b)
- A confident read returns the position with the unseeable fields repaired by fen.js; the photo goes to the reader unaltered. (TC-R202c)
- An unknown orientation is read as White at the bottom, not refused, so the client's two readings can disagree and ask. (TC-R202d)
- An honest refusal carries its reason; an impossible board is refused as invalid-position. (TC-R202e)
- The functions are declared to run on Node.js 24 (22 until batch 18 AC24, jobs/the-server-part-runs-on-node-24-2026-12-24), which Google looks after until 30 April 2028 and deploys until 31 October 2028, so a deploy from main does not stop on a retired runtime. The README and Kunal's steps name the same Node, the deploy tool that knows it, and for each function whether it goes along. (TC-R202h, TC-AC24)
- *Changed in batch 18 by US-R395:* nothing in the app calls the function any more, and it goes from the repository once Kunal has deleted the deployed one (functions/README.md). (TC-R202i)

### US-R135 In landscape the eval graph uses the right-hand space, on Review and against the computer
*Added #550, jobs/landscape-eval-graph-in-the-right-hand-space-2026-11-12, Kunal's answer run-answers build__1794388896663-a36 (11 Nov: "I like option B, but I don't want you to remove everything ... You just make them fit better").*
As a player holding the phone sideways, I see how the game has gone at a glance: in Review the graph sits under the move's explanation and a tap jumps to that move; against the computer it grows under the toolbar as we play, and nothing else is taken away to make room.
- Review: the graph is in the right-hand column under the explanation, drawn at the column's width, with no scrolling. (TC-R203a)
- A tap on the graph goes to that move: in Review it jumps there, against the computer it previews that move as Back does, and its last point is the live position. (TC-R203b)
- Against the computer the graph sits under the toolbar and above the MOVES row, one point per move played, from the evaluations the bar showed. (TC-R203c)
- Every row is kept and on screen (the move strip, the six toolbar buttons at 44 or more, the MOVES row, both player bars), nothing scrolls, and the board keeps its size. (TC-R203d)
- Never in a game against a person, and not when the player has turned the eval bar off. (TC-R203e)

### US-R136 The board is as big as the screen allows, sideways on every screen and on the online game upright
*Added #550, run-answers build__1794388896663-a38 and docs/board-size-audit-2026-11-12; Kunal, 11 Nov: "The prime guidance on every screen is to maximize the chessboard size." (decisions/the-board-is-as-big-as-the-screen-allows-on-every-screen-2026-11-11).*
As a player, whatever I am doing and however I hold the phone, the board is the biggest thing the screen can hold; everything else moves beside it, gets shorter or narrower, or goes behind a button first, and nothing I asked to keep is taken away.
- Sideways, the board takes the screen's height on every screen with a board - Review, Review analysis, Puzzles, Tactics & Strategy, lessons, a game against the computer, Pass and Play and the online game - down to the smallest phone, 568 by 320. (TC-R204a; *widened in batch 18, WB6, builder seat B5, from the orchestrator's reading of 24 Dec 2026 beside Kunal's approved pictures: at 667 by 375 a game's board was 327 and at 568 by 320 the boards were 228, 276, 278 and 312*)
- *Batch 18 WB6:* the column beside the board gives way instead, and nothing in it is cut, under 12 points or under 44 to a finger. At 568 by 320 a game's row of buttons is five: against the computer without Moves, for the list always stands there, and against a person without the dimmed Hint. Review's title stands over its move count. The online game's five actions are one row, Chat among them. (TC-R204a, TC-R204c, TC-RV42a, TC-PL9)
- In a game against the computer with the graph on, Moves puts the list of moves in the graph's place and brings the graph back, and my phone remembers which I left; at 568 by 320 a switch in that place does it. (TC-WB6q)
- In Review the three best moves and their scores are never under 12 points: where a card is too narrow for both on one line the score stands under its move. (TC-RV42r)
- Upright on my phone the online game's board is the screen's width. (TC-R204b)
- No page scrolls and no button sits off the screen outside a scroller. (TC-R204c)
- The online game's four actions are one row and chat and video call open from one button. (TC-R204d)
- On a short phone, where each player's bar in a game is a third shorter, the picture in it stands inside the bar. (TC-R204i)

### US-R137 The Tactics and Strategy cards show chess that is true
*Added #550, run-answers build__1794388896663-a37 and -hold-landing; docs/hint-audit-2026-11-12 HEX-T-10 and HEX-T-11; Kunal, 12 Nov: "All of it in this batch", the wrong chess first.*
As a player learning a pattern, the position on the card does what the card says, so I learn the idea and not a mistake.
- Every Tactics card's answer is the engine's best move, or within half a pawn of it, and does not leave me worse. (TC-R205a)
- No Strategy position about a slow plan hides a mate in one for the side to move. (TC-R205b)
- "The opposition" is a win for White, as its text says. (TC-R205c)
- *Added in batch 13 by US-R172:* the invasion "Put rooks on open files" promises is the engine's best move or within half a pawn of it, and "The bishop pair" is a small edge for White, not a won game. (TC-R205d, TC-R205e)

### US-R138 The Play hint is the best move, says why, and is not offered against a person
*Added #550, docs/hint-audit-2026-11-12 HEX-R-10; jobs/play-hint-best-move-and-words-2026-11-12; Kunal, 12 Nov: "All of it in this batch".*
As a player asking the computer for help, the hint points at the best move - never away from a mate the eval bar already shows - and one line above the board says what is there; in a game against a person there is no hint at all.
- The lit squares are a best move: the engine's, or a mate in one found exactly. (TC-R206a)
- The status slot above the board says why in one line, naming the piece and square. (TC-R206b)
- In Pass and Play the Hint button is disabled; online it is absent. (TC-R206c)
- After the computer's reply the status slot says, in one line that fits, what the reply left on the board: a piece of theirs that can be taken (back), a piece of mine they now attack, the piece giving check, or a mate they threaten; nothing when there is nothing to say. (TC-R206d; HEX-R-11)
- A checkmate against the computer names the mating move: 'Rxf8 is mate. You win!' (TC-R206e; HEX-R-12)

### US-R139 The game accuracy reads near chess.com's
*Added #550 item (44), run-answers build__1794388896663-a39; Kunal, 12 Nov: "Change the formula".*
As a player comparing my review with chess.com's, one blunder does not drag a good game's accuracy far under theirs.
- Over the 388 sides of his reviewed games, our number is at most 3.3 points from chess.com's on average (5.5 until RV66, #557). (TC-R207a)
- At least 310 of the 388 are within 5 points. (TC-R207b)
- No side is more than 19 points away. (TC-R207c)

### US-R323 The accuracy says how well I played, in one rule I can be told
*Added in batch 18 (#557, builder seat B6), jobs/game-accuracy-reads-closer-to-chesscoms-2026-12-23 (RV66).*
As a player reading my summary, the accuracy is close to the one chess.com gives me, and it moves the way I expect.
- It is 100, less nine times what my moves cost on average. A move costs the winning chances it lost, 18 at most, and half a point more; a move that lost nothing costs nothing. A book move cost nothing, a forced move is not counted. (TC-RV66d)
- A game in which my moves lost nothing reads 99.5, and one where each lost next to nothing still 95 or more. (TC-RV66e)
- A move that loses more never raises the number, wherever in the game it is, in the opening too. (TC-RV66f)
- The summary shows the same number upright and sideways, for a review made now, one stored before (nothing is searched again) and one made on the server. (TC-RV66g, TC-RV66h)
- A side whose every move was the only legal one has no accuracy: it shows a dash. (TC-RV66i)

### US-R140 The mistakes drill's hint and verdict say what is in the position, and a solved card keeps Reset
*Added #550, run-answers build__1794388896663-a37; docs/hint-audit-2026-11-12 HEX-T-01 and HEX-T-02; Kunal, 12 Nov: "they left the queen hanging take it with the bishop"; "give me the option to reset the board even after I get the answer right".*
As a player working through my own mistakes, the hint tells me what is concretely there, the verdict says what the better move does, and after solving a card I can set it back and play it again.
- The hint names the piece, the square and the attacker or the threat - on the cards I already have, not only new ones. (TC-R208a)
- After the solve the verdict says what the move does, not "was stronger". (TC-R208b)
- A solved card keeps a 44pt Reset on screen, and it puts the card back unsolved. (TC-R208c, TC-R208d)

### US-R141 Hints and explanations read the position
*Added #550, docs/hint-audit-2026-11-12 HEX-T-01, -04, -05, -07; Kunal, 12 Nov: "All of it in this batch".*
As a player asking for help anywhere in training, the words describe this position - a hanging piece, a threat, a mate - and not a template.
- The reading names what is there on the audit's own positions. (TC-R209a)
- Most generated puzzles get a hint of their own, in hundreds of distinct sentences. (TC-R209b)
- The line after a solve is read from the stored line. (TC-R209c)
- The Brilliant drill's hint names what can be given or left. (TC-R209d)

### US-R142 The cards already in the drill are re-checked by win chance
*Added #550, run-answers build__1794388896663-a41; Kunal, 12 Nov: "Ship, re-check my cards".*
As a player with a deck built before the drill took only Blunders and Mistakes, the throwaway cards leave now, not only when their game is reviewed again.
- A card that still grades Blunder or Mistake by win chance stays, with its re-grade recorded. (TC-R210a)
- A card that does not - his move was in fact the best, or the drop is small - leaves the deck. (TC-R210b)
- The deck size before and after is recorded. (TC-R210c)

### US-R146 His usernames follow his account, and his games arrive on a new device
*Added #550, run-answers build__1794388896663-hold-landing, his report (a); Kunal, 12 Nov: "I'm signed in. Why is it asking me to pull in my games again?"*
As a signed-in player opening the app on another device, the chess.com and Lichess names I gave on my phone are already there and my games are pulled without asking.
- The account's username fills an empty username box on this device. (TC-R214a)
- His games are pulled at once, also when he is already on Review. (TC-R214b)
- What a device saves back never carries an empty name over the account's. (TC-R214c)
- A name already typed on this device is kept. (TC-R214d)

### US-R397 The app tells me when a friend moves, challenges me or sends a request, and only when I have asked it to
*Added in batch 18 (#557, builder seat B19), jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23 (ON6), his answer A to question 279 on the Desk (3:43pm ET, Wed 23 Dec 2026, with its picture). NOT LIVE: the Alerts page is hidden (chess.jsx ALERTS_DEFAULT false) and the functions send nothing (their ALERTS parameter is 'off') until he has made the Web Push key pair, published the rules and deployed them. His steps are in functions/README.md under "Alerts"; what works on which phone, the calls a month and the words nobody picked are in claude/agents/ON6-alerts-557.md.*
As a player in a game over days, I hear that it is my move without opening the app, and nothing reaches my phone that I did not turn on.
- Until the alerts are switched on, no screen names them: the menu is as it was and there is no Alerts page. (TC-ON6-15)
- With them on, Alerts sits beside Sign out in the menu, which is no taller for it, and opens a page with one switch for each kind, all off; the page fits and reads on a small phone. (TC-ON6-16, TC-ON6-17)
- My phone asks for its permission only when I turn a switch on, once, in that tap; a second kind asks nothing more. If the phone refuses, or the app is in a browser tab on an iPhone, the switch stays off and one line says why. (TC-ON6-18, TC-ON6-21)
- "Your move" names my friend's move and the days I have left, on each of my phones that has it on. The mover gets none, a live game sends none, and neither does a move I am looking at. (TC-ON6-01, TC-ON6-02, TC-ON6-03, TC-ON6-04, TC-ON6-25)
- The move that ends a game says Game over, not Your move. (TC-ON6-05)
- "Sam challenges you" comes for a game a friend made for me from Friends, with its clock and my colour; a friend request says who sent it. (TC-ON6-06, TC-ON6-07, TC-ON6-26)
- At most one alert a game waits on my phone: a newer one takes its place. (TC-ON6-11)
- A tap opens that game, or Friends with the request, whether the app was closed or open. The game I had in hand is kept, and a live game whose clock is running is not left. (TC-ON6-13, TC-ON6-23, TC-ON6-24)
- A switch turned off, a sign-out and a deleted account each end the alerts on this phone, and my other phone keeps its own switches. An alert for an account that has signed out of this phone is not shown on it. (TC-ON6-12, TC-ON6-19, TC-ON6-20, TC-ON6-22)
- Nobody else can read or change where my alerts go, or say for me that my screen is open. (TC-ON6-14)
- Nobody can flood me: one account is sent at most 60 alerts a day and causes at most 20 challenges and requests a day, a phone the push service no longer knows is dropped, and with the server's switch off nothing is read or sent. (TC-ON6-08, TC-ON6-09, TC-ON6-10)

### US-R398 On an evening when today is still empty, the app tells me once that my streak would end
*Added in batch 18 (#557, builder seat B6), jobs/an-evening-alert-that-keeps-your-streak-2026-12-23 (ON7), the third kind of his answer A to question 279 on the Desk (3:43pm ET, Wed 23 Dec 2026) and the third row of its picture. NOT LIVE: it stands on US-R397 and is switched off with it (chess.jsx ALERTS_DEFAULT false, the functions' ALERTS parameter 'off'). His steps are in functions/README.md under "Alerts"; how it finds whose evening it is, the calls a month and what it cannot know are in claude/agents/ON6-alerts-557.md, section 6.*
As a player who keeps a day streak, I do not lose it on an evening when I forgot, and I am not spoken to on any other.
- With the switch on, at half past seven in the evening by my own clock, wherever I am, one alert says "Keep your streak" and "Day 12. One puzzle keeps it going." on each of my phones that has it on. (TC-ON7-01, TC-ON7-06, TC-ON7-10)
- The number is the one Home shows. (TC-ON7-17)
- None on a day that is done, for a streak of one, for one that has already ended, or with the switch off. (TC-ON7-02, TC-ON7-17)
- A day is done by Home's own rule, and the alert knows it at once, even when I close the app right after the puzzle. (TC-ON7-21, TC-ON7-22)
- Never twice in one of my days, not even when I travel west that evening; never at nine or later. (TC-ON7-03, TC-ON7-04)
- None when the app is in front of me just then: Home already says it. (TC-ON7-05, TC-ON7-11, TC-ON7-16)
- A tap opens Home from wherever I am. A game in hand is kept, a review is closed and kept, and a live game whose clock is running is not left. (TC-ON7-13, TC-ON7-18, TC-ON7-19)
- The switch is the third row of the Alerts page, "Keep your streak / One in the evening, if today is empty", off until I turn it on; each of my phones has its own. (TC-ON7-09, TC-ON7-15)
- Nobody else can turn it on for me, move my clock or keep the alert from me; nobody's streak is told on a phone that has signed out; and with the server's switch off nothing is read or sent. (TC-ON7-07, TC-ON7-08, TC-ON7-11, TC-ON7-12, TC-ON7-13, TC-ON7-14)
### US-R148 A message appearing or going moves nothing, and the short phones' puzzle board is full width
*Added #550, run-answers build__1794388896663-a42; Kunal, 12 Nov: "We can do the overlays ... make sure the board is maximized and there are no jumps on the page."*
As a player on a short phone, the puzzle board fills the width, and a hint, a wrong-move note or the explanation after a solve never moves anything on the page.
- The board and every button stay where they were through hint, wrong move, step, solve and the note closing, on Puzzles and in the mistakes drill. (TC-R216a)
- Nothing scrolls in any of those states. (TC-R216b)
- At 320x568 and 375x667 the Puzzles board is the full width. (TC-R216c)
- The wrong-move note is the white bubble above the board; it stays until its close or the next thing the app says (batch 18 LY26; it was an overlay that faded), and the motif and level live behind the Hint, in its bubble. (TC-R216d)

### US-R407 On an iPad held upright the pages without a board fill the screen
*Added in batch 18 (#557, builder seats B20 and B7), jobs/ipad-upright-pages-without-a-board-fill-the-screen-2026-12-23 (LY38), his answer A on question 283 of Wed 23 Dec 2026 ("yes, the pages without a board fill an upright iPad"), on the picture the Desk holds for that question. These pages kept their phone size, so half of the iPad stayed empty and the words were small.*
As a player with an iPad held upright, I see Home, Discover, New game, every list and every sheet as large as the screen lets them be.
- A page keeps its order and its look and is drawn larger, up to half as large again (New game 60 percent); no word on it is under 14 points. (TC-LY38a, TC-LY38b, TC-LY38f)
- It uses at least 80 percent of the height of the screen, or everything it has is in view; nothing scrolls that did not scroll before. (TC-LY38c, TC-LY38d)
- What I read is never wider than 680 points. (TC-LY38e)
- On Home the streak card and the blue card under it do not touch. (TC-LY38g)
- Discover's four pictures are half as large again, or as large as four of them fit, with even gaps. (TC-LY38h)
- New game's top row spans the screen, as large as it is everywhere. (TC-LY38i)
- Puzzles' map fills the width. (TC-LY38k)
- Openings, Gambits and Endgames are drawn at one size, with their sections shut and open, and opening a section does not change the size of a word. (TC-LY38l)
- A list that gets its games late is drawn as large as one that had them at once, and once I have touched it its size stays. Back from a list, Discover is as it was. (TC-LY38m, TC-LY38n)
- On my phone nothing changes. (TC-LY38j)
### US-R149 Home is one centred column at every window size
*Added #550, run-answers build__1794388896663-hold-landing (desktop check, DSK-01/02); Kunal, 12 Nov: "It should continue to look like that ... when I expand the screen ... it looks messy and loses all alignment."*
As a player on a computer, Home looks like the single centred column I like at any window size, and fits the window without scrolling.
- The four tiles are one 2x2 grid in one column centred on the window. (TC-R217a)
- The column is at most 660 wide; on an iPad held upright it is drawn larger, up to the screen less 20 (US-R407). (TC-R217b)
- Home fits the window height: scaled down to 85 percent, then the compact column, which scales too. (TC-R217c)
- His phone is unchanged. (TC-R217d)
- Discover takes the upright layout on a computer window, its tiles filling down to the tab bar (DSK-06). (TC-R217e)
- The tab bar's five tabs sit in the centred 660 column on any window wider than that. (TC-R217f)
- The lists without a board (Openings, the Puzzles roadmap) are the same centred 660 column on a computer window (DSK-08). (TC-R217g)

### US-R150 Play setup fits a laptop window with Start game on screen
*Added #550, run-answers build__1794388896663-hold-landing (desktop check, DSK-09).*
As a player on a computer, the new-game page fits my window: Start game is on screen without scrolling.
- Start game is wholly on screen and nothing scrolls on a window wider than tall. (TC-R218a)
- There the sections sit in two halves of one centred column at most 660 wide. (TC-R218b)
- His phone keeps the one 420 column. (TC-R218c)
### US-R145 Pro is paid for, an account can be deleted, and signing out leaves nothing behind
*Added #550, docs/security-privacy-2026-11-12 SEC-01, SEC-13, SEC-15; Kunal, 12 Nov: "All 20, serious first".*
As the owner selling Pro, and as a player on a shared phone, Pro comes only from a real subscription, a player can delete their account from inside the app, and the next person to sign in on the phone never inherits the last one's data.
- Nothing typed into the browser's storage (ct_pro, ct_protest) turns Pro on, and the test unlock buttons are gone. (TC-R213a, TC-R213b, TC-R213c)
- Account has Delete account, behind a confirm; confirming deletes the account and clears the device. (TC-R213d)
- The deletion removes every document keyed to the player, scrubs their seat and chat in played games, confirms identity first and deletes the sign-in account last. (TC-R213e)
- Sign out offers to remove the player's data from the device, on by default; a different account signing in on a device that belonged to someone else starts clean. (TC-R213f, TC-R213g, TC-R213h)
- The page declares a content security policy: scripts only from the site itself, the Firebase SDK host and the sign-in helper host, no plugins, no base override - and a script from anywhere else does not run. (TC-R213i; SEC-19)
### US-R144 The lessons and puzzles teach chess the engine agrees with
*Added #550, docs/chess-correctness-2026-11-12 CHS-01..CHS-23; Kunal, 12 Nov: "Batch 10, wrong first".*
As a player learning from a lesson, a card or a puzzle, the move I am taught is a good move and the words about it are true of the position.
- The Légal Trap lesson and its puzzle teach Nxe5 only where it works (Légal's own 4...g6?), and the line mates. (TC-R212a, TC-R212b)
- "Passed pawns must be pushed" shows a pawn whose push wins. (TC-R212c)
- The Vienna 3.Bc4 Nxe4 line ends level, and says so. (TC-R212d)
- The Lasker Trap names the legal saving move, 6.fxe3. (TC-R212e)
- Move numbers, check marks and the words "forced", "only legal move", "in front of the pawn" and "long diagonal" match the board; a weaker taught move is replaced or marked; a card's praised side is not a pawn down; a puzzle's goal is true, its equally good moves are accepted, and a draw is not labelled a win. (TC-R212f..w)
### US-R143 The Review board keeps one size when he steps through the moves
*Added #550; Kunal, 12 Nov, Review on his computer: "Every time I click on the next move button at the bottom right, the board keeps shaking for a few seconds".*
As a player stepping through a reviewed game, the board stays the size it is when I press Next move - on a computer window as on the phone.
- After each Next move the board holds one size for the next 3 seconds, the eval graph on. (TC-R211a)
- It is the size it was before the tap. (TC-R211b)
- A taller window never gets a smaller board than a shorter one. (TC-R211c)
- The same on his phone (375x761). (TC-R211d)
### US-R147 One top row, one title, one button height, and the board where it was
*Added #550, docs/formatting-audit-2026-11-12 P1 findings FMT-A-01, A-02, A-03, A-05, A-06, B-01, B-02, B-03; Kunal, 12 Nov: "All in this batch, top first", and "I prefer it being center aligned on the screen titles"; run-answers a42 (his board rule).*
As a player moving between screens, the back and menu buttons are always in the same corners at the same size, the title always reads the same way in the middle of the top row, and the board never jumps or shrinks for a button or a box.
- Back is top-left and the menu top-right, both at least 44x44, 8 from the screen edge, one fill and one corner radius (12); Home's menu is the same square button beside the account button; sideways the fixed menu is 44x44 at 8 from the right. (TC-R215a)
- The screen title is centred on the screen (within 2pt), 18pt weight 800, in one typeface on every screen. (TC-R215b)
- Tactics and Strategy action buttons (Hint, Show move, Next motif, Prev, Next) are 44 high. (TC-R215c)
- The Tactics and Strategy boards sit at one top and one size, the screen width at 375x761, 375x667 and 320x568, with no page scroll. (TC-R215d)
- The Tactics answer opens in the white bubble over the card, over no square of the board (batch 18 LY26; it was over the board's foot); showing it moves and shrinks nothing. While it is open it can stand over the two tabs, Tactics and Strategy; its x puts it away and they are there to tap. (TC-R215e, TC-R215c)
- In a lesson the close X is the bar's first button and ⋯ its last, in the demo and in practice, with one ⋯ on screen. (TC-R215f)
- On a short upright phone (under 700 tall) the lesson's rows under the board fold into the bar - Now I'll try it is a bar button, the practice row sits in the bar, Other lines is in the ⋯ sheet - and the board is the screen width at 320x568. (TC-R215g)
- At an online game's end the board stays the screen width on his phone and the page does not scroll; the panel is rows of 44pt buttons. (TC-R215h)
- *The rest of the audit, same build (FMT-A-02, A-04, A-06 to A-14, B-04 to B-08; Kunal's pick 12 Nov, "All in this batch, top first").* Puzzle training, free play and both drills carry the same corners - back 44x44 at 8 with its words ("Back to Roadmap", "Back to Review") in its accessible name, and the menu - and no board is smaller than before; a hint takes no one's place in that row: until batch 18 PZ13 it took the menu's and the counters', now it opens in the white bubble above the board. (TC-R215i, TC-PZ13h)
- The top row starts at one height (2 under the safe area) on every upright screen, so it never moves between screens or with a prompt's length; the puzzle pages' spare height goes below the controls. (TC-R215j)
- Every sheet (Menu, Look and feel, Account, the lesson intro card, the gallery) has one header: an 18 point title in the heading font and light blue, and a 44x44 close X top-right. (TC-R215l)
- The online game's actions use the one secondary button style (Resign in red text) with at most one filled button, 44 high, radius 12. (TC-R215m)
- Pages with no board keep their content 12 from each screen edge. (TC-R215n)
- Lesson list rows have the one card radius (12), and a Gambits row is the same height as an Openings row. (TC-R215o)
- Section labels (Play setup, Puzzles, a lesson's MOVES) share one style. (TC-R215p)
- The tabs, the drill's card counter and the unlock code box are 44pt targets. (TC-R215q)
- The main buttons (Start review, Back to games, Start game) are 44 high with radius 12. (TC-R215r)
- Online puzzles with none up (no connection, or still loading) keeps the board's place as an empty outline, also held sideways, on an iPad and on a computer: the way back, the title and what went wrong stand beside it. (TC-R562a, TC-R562b, TC-R562e)

### US-R155 Review, the drill and Home stay fast with his data on a slow phone
*Added #550, run-answers build__1794388896663-hold-landing (THE SPEED CHECK, SPD-01..03: three regressions of this batch, fixed before landing).*
As a player with hundreds of reviewed games and a full drill deck, opening Review, the drill and the app itself is as quick as before this batch.
- The Review list is on screen at once and nothing blocks the page after it. (TC-R223a)
- The drill opens within a second. (TC-R223b)
- Next card answers in under 100 ms. (TC-R223c)
- Home starts within two seconds on a 4x-throttled phone. (TC-R223d)
### US-R153 My accounts, cards and streak follow me to every device, and the newer change wins
*Added #550, docs/accounts-devices-check-2026-11-12 SYN-01..SYN-05; Kunal, 12 Nov: "Batch 10, serious first".*
As a player signed in on my phone and my computer, the accounts I follow, my drill cards, brilliant moves, streak and rating are the same on both, the newer change wins, and nothing I removed comes back.
- The accounts I follow and which of them are mine go up with my progress, and a new device fetches each one as soon as it signs in, on whatever screen. (TC-R221a, TC-R221b, TC-R221c)
- What the account brings is on screen at once, with no reload, and the next backup carries it rather than the device's empty start. (TC-R221d, TC-R221e)
- A fresh device's untouched defaults never replace the account's values; a newer streak or setting beats an older one, whatever its length. (TC-R221f, TC-R221g, TC-R221h)
- Drill cards and brilliant moves merge as a union; a card or followed account removed on one device leaves the other too. (TC-R221i, TC-R221j, TC-R221k)
- A different account signing in on the same device starts clean. (TC-R221l)

### US-R154 When something fails or I am offline, the app says what happened and what to do
*Added #550, docs/errors-offline-check-2026-11-12 ERR-01..ERR-05, ERR-07; Kunal, 12 Nov: "Batch 10, serious first".*
As a player on a slow or missing connection, I am told when a review was graded without Stockfish and can grade it again, the engine works offline after one visit, and every failure message is true where I use the app and never asks me to set anything up.
- A review graded without Stockfish says so on its summary and offers to grade it again; with Stockfish working there is no such notice. (TC-R222a, TC-R222b, TC-R222c)
- After one visit the engine is already in the offline cache. (TC-R222d)
- A failed fetch from chess.com or Lichess says whether I am offline, the site answered with an error, or it could not be reached. (TC-R222e)
- Signing in while offline says it needs a connection. (TC-R222f)
- When this browser cannot save (storage blocked or full) the app says so. (TC-R222g, TC-R222h)
- No message mentions Firebase setup, database rules or a preview sandbox. (TC-R222i)
- Going offline, the words that say so never sit over a control or its words - not even a see-through one such as the New game sheet's Time menu - at 375x761 or 320x568; where no free place exists only the thin line along the top shows. (TC-R222k, TC-R341; #553, Amber: flags/amber-553-offline-words-clear-the-time-control)
### US-R151 Nothing on the Review screen moves unless he moves it
*Added #550, docs/movement-check-2026-11-12 MOV-01..MOV-04; Kunal, 12 Nov: "Fix the cause, keep the loop from flipping between two trims whatever the cause, and gate it in a real scaled window at his size".*
As a player stepping through a reviewed game on a computer at 125% or 150% display scale, the board stays one size after every move, and sideways the buttons and rows beside it stay where they are.
- In a real scaled window (1063x1267 and 1025x1261 at 150%, 1230x1510, 1511 and 1512 at 125%) the board holds one size for 3 seconds after each Next move. (TC-R219a)
- It is the size the window allows (820 there): a reading under one pixel is never an overflow, and the fit loop never grows straight back to a trim it has just left on the same reading. (TC-R219b)
- Sideways, the toolbar buttons keep their place and width when the move counter gains a digit, and the counter keeps its box. (TC-R219c, TC-R219d)
- Sideways, the explanation box keeps one height from the start position on, so the eval graph and move strip under it do not move. (TC-R219e)
- At 960x971 at 150% the board is not trimmed 16px for a third of a pixel (667, not 651). (TC-R219f)
### US-R152 Everything I read on the board screens reads in every theme, and the small controls can be hit
*Added #550, docs/readability-check-2026-11-12 A11Y-01, -02, -03, -05, -06, -07, -10, -11, -15, -16, -17; Kunal's pick 12 Nov, "Batch 10, serious first" (his screenshot: "T on top on the white background with white text is very hard to see").*
As a player on any colour theme or skin, the words on the accent buttons, the clocks and the player bars are readable, a graph mark says what it is without relying on colour, and the small controls can be tapped and reached by keyboard.
- The text on every accent-filled button reads at least 4.5 to 1 against the button as painted, in all twelve colour themes and in the Playful and Medieval skins. (TC-R220a, TC-R220b)
- The clocks read at least 4.5 to 1 on both player bars: the running clock on the cream bar, and its amber and red low-time bands there. (TC-R220c)
- A flag's two-letter code, if the picture cannot load, is drawn in the bar's own ink, and the rating on the cream bar is not faded. (TC-R220d)
- Each grade mark on the eval graph has its own shape, is a named button the keyboard can reach and Enter, and has a 24px hit area; every move on the strip is keyboard-reachable. (TC-R220e)
- On his phone and at 320x568 the tab bar buttons, the scan buttons, the menu sheet's close (now named "Close") and Review's back and more have 44px tap areas, without any box moving; a strip move's tap area is the strip's full height. (TC-R220f)
- The menu's legal links (Privacy, Terms, Refunds, Delete account) each have a 44px tap area on his phone and at 320x568, while the menu still fits one screen and its foot button keeps its own 44. (TC-MN-057)
- No app errors on any of it. (TC-R220g)

### US-R156 A player sees no developer tools and no developer words; the owner keeps them on his own account
*Added #550, docs/wording-check-2026-11-12 TXT-05 to TXT-13 and TXT-15; Kunal, 12 Nov: "Only you" for the developer tools, "Batch 10" for the rest.*
As a player, I never see the preview gallery, the layout readouts, the internal feature switches, the brilliant-gate numbers, the build stamp or the Puzzles unlock code, and no message tells me about server setup or a preview. As the owner, I still have every one of those tools on my own signed-in account, switched on by a field on my account document that the app cannot set.
- With no developer flag, Home, the Menu, the Account sheet, Play setup, Puzzles, Review and its More sheet carry none of the developer tools or words. (TC-R224b to TC-R224h)
- The Menu foot shows one quiet "Version NNN" line instead of the build stamp. (TC-R224d)
- The setup-error, preview and deploy sentences and the stale Correspondence line are gone from the app. (TC-R224a)
- With the developer flag the tools are all reachable, whether it comes from the gate harness or from the account document. (TC-R224i, TC-R224j)
- An account document whose flag is false shows none of them. (TC-R224k)
- One name and one spelling per thing: the Mistakes drill, brilliant move (Brilliant only as the grade), Board colors and Style, Journey and rank on Puzzles, Tactics & strategy, sentence case on buttons and titles, and no engine internals on the analysing screen. (TC-R224l; docs/wording-check-2026-11-12 TXT-21, 22, 23, 27, 29, 32, 35, 37)
- US spelling everywhere (center, defense, maneuver, favorite, centralized; the lesson names too), one spelling each of Petroff, Maróczy and fianchettoes, and no em or en dash in any player-facing text, the page title included. (TC-R224m, TC-R224n; TXT-36, TXT-40, Kunal's answers q46 and q47)
- On a phone, Home's Discover caption reads "Openings, tactics, endgames" wherever those words fit on its one line (his phone, 375 wide, and wider) and "Openings & endgames" where they do not (320 wide); it is never cut, nor is any of the four with larger text on a small phone, where it may reach into the gap beside it; it follows the width when the window changes, and it costs Home no height. The phone puzzle row's Show button keeps its short word and is named "Show move", the name every other Show button carries. (TC-R224o; batch 13, the two items #550 held for layout)

### US-R157 On my computer the board pages are one tidy group that fits the window
*Added #550, docs/desktop-check-2026-11-12 DSK-05, DSK-10, DSK-11, DSK-12 and the corner-button slot; Kunal, 12 Nov: "when I expand the screen, it looks like this and it looks messy and loses all alignment", and he accepted the rule (board pages wider than tall: the board the window's height, one column beside it capped at 520, the group centred).*
As a player on a laptop or a monitor, a board page fits my window without scrolling the column beside the board, its panels are the same width as on every other board page, nothing overlaps, and dragging the window's edge past square does not make the page jump between its two layouts.
- Tactics & strategy's panel is at most 520 wide and sits with the board in the middle of the window. (TC-R225a)
- A lesson's column does not scroll on a laptop height; its branch chips fold behind one button, which opens them. (TC-R225b, TC-R225c)
- The lesson footer sits under the column, not under the board. (TC-R225d)
- The Review More sheet fits the window and is two columns wide. (TC-R225e)
- The anchored Home and menu buttons never sit on the top player bar. (TC-R225f)
- Within a few percent of square the layout keeps whichever it had. (TC-R225g)
- His phone is unchanged. (TC-R225h)

*Additions at #550 to earlier stories (their sections above are not reworded):*
- US-R151, docs/movement-check-2026-11-12 MOV-05/06/07: sideways, a lesson's practice buttons, the Play rail's bottom player bar and the puzzle top panel hold their place after a move, a Moves toggle, a checkmate and a hint. (TC-R219g, TC-R219h, TC-R219i)
- US-R153, docs/accounts-devices-check-2026-11-12 SYN-06/07/11: the piece set, board depth, eval on/off, eval graph, sound and chosen opponent follow the account (a fresh device's defaults never win); coming back to an open app pulls the account first; rated online games, puzzles shown and lessons finished are unions. (TC-R221m to TC-R221q)
- US-R154, docs/errors-offline-check-2026-11-12 ERR-06/08/11/13 (and ERR-09 in sw.js): an opponent meant for Stockfish says when the built-in engine plays instead; offline shows a notice that moves nothing; a pasted game looks names up only on its own site; a render error shows a page with Reload. (TC-R222j to TC-R222m)

### US-R158 Under test the engine plays the same line every time; on a real device it is unchanged
*Added #551 (batch 12), jobs/the-engine-plays-the-same-line-every-time-under-test-2026-11-15.*
As the person who reads this project's gates, I get the same verdict on the same build whether the machine is quiet or busy, because a gate that reads the engine's line reads the same line every run; and as a player my engine is exactly what it was.
- With ct_engdet = 1 (seeded by the gate harness only) a timed search is a node-count search on a cleared table, a clock is dropped from a depth search, and the built-in engine has no jitter. (TC-R228b, TC-R228f)
- The same position searched in five fresh browsers on a quiet machine gives the same line, and five more beside a fully busy machine give the same line again. (TC-R228c, TC-R228d)
- What the player reads at that ply is byte-identical in all ten. (TC-R228e)
- A real device (no ct_engdet) still searches by the clock: 'go movetime', never 'go nodes'. (TC-R228a, TC-R228f)

### US-R159 Gate 21 checks every refutation line it cares about on every run, and any other legal line by the rule
*Added #551 (batch 12), jobs/gate-21-plays-every-line-it-cares-about-on-purpose-2026-11-15.*
As the person who reads gate 21, a legal line the engine has not chosen before does not turn a healthy build red, and a line the app renders wrongly still does.
- Each named ply-25 line (Bxe7 Bxd7+, Bxe7 Rd1, Kxe7 Bxd7, Kxe7 Qa3+, and a quiet-middle Bxe7 a6 Bxd7 that must trim to one ply) is forced into the engine's answer and its sentence is exactly the natural one with that line. (TC-R229b)
- An unlisted line passes only by the rule: the named capture takes the played rook, every move is legal in turn, one or three plies with every later ply forcing, in one of the two sentence openings. (TC-R229a, TC-R229c)

### US-R160 The owner's own account has Pro without paying, granted only from the Firebase console
*Added #551 (batch 12), jobs/kunals-own-account-gets-pro-without-paying-2026-11-17 (decisions/kunals-own-account-gets-pro-without-paying-2026-11-17).*
As the owner, once I add my grant in the Firebase console, my account opens the Pro features and no longer shows the Pro offer; as a player, nothing I can do in the app turns Pro on.
- Pro is the OR of an active or trialing subscription and a grant ownerGrants/{uid} whose pro is exactly true; anything else is no grant. (TC-R230a, TC-R230b, TC-R230c)
- It follows the grant as it is added or taken away, and signing out stops both listeners. (TC-R230d, TC-R230e)
- No client code writes a grant, the app itself never names one, and no browser key or address turns Pro on. (TC-R230f)
- The rules let the signed-in owner read their own grant and no client list, create, change or delete one, proven on the Firestore emulator. (TC-R230g, rules-test 'ownerGrants: ...')

### US-R161 A job's gate is graded against broken copies of the code and in every situation, with no model reading anything
*Added #551 (batch 12), jobs/build-the-grading-machine-2026-11-15 (decisions/batch-12-adopts-break-it-again-testing-2026-11-15).*
As the orchestrator checking a job, I can run one command that tries the job's gate on the real code in every situation and on two or three copies broken on purpose, and read BLIND, OVER STRICT or CHECKED with a short report of anything unexpected.
- The machine's own test catches a blind pair, an over-strict situation and a caught break, and its short report carries a cause printed before the failure; reversing any expectation turns it red. (TC-R231)
- The worked example, the Tactics board on gate 78, reads CHECKED: each break fails the gate and the real code passes in all eight situations. (TC-R232)

*Additions at #551 to earlier stories (their sections above are not reworded):*
- US-R134, jobs/the-board-scan-asks-for-gemini-3-8-flash-2026-11-17: the scan asks Google for gemini-3.8-flash with no sampling setting and a 50 second budget, and reads the reply from every answer part, skipping thought parts. (TC-R202f, TC-R202g)
- US-R107, jobs/gate-84-holds-on-a-busy-machine-2026-11-15: gate 84's run in the lesson where the king picks its own replies is the same on every machine. Until batch 18 (LS24) the gate foresaw the app's engine to get there; the king answers from the exact table now. (TC-LS-055)

### US-R162 I see the kinds of Brilliant I have never played, and practise them from famous games
*Added in batch 13, jobs/brilliancy-library-and-motif-coverage-2026-09-23 (the remainder: seeding source 3 and the kinds that read the line). Kunal, 23 Sep 2026: "we might also want to give a whole set of brilliant moves that people might be able to learn from. Because I think I learned one brilliant move and I keep playing that again and again"; 30 Sep: "if somebody wants to see like two or three different kinds of brilliance then they can like click on those"; 10 Nov, on the library: "now". It extends US-R129, whose section above is not reworded except as its own note says.*
As a player whose Brilliants are nearly all one kind, I open my brilliant moves and see how many kinds I have played and which kinds I have not, and I practise a small deck of any of those kinds from famous games, so I learn a Brilliant I do not already play.
- The library opens for me even when all my Brilliants are one kind, and it carries a famous-games shelf that says how many moves it holds. (TC-R233h)
- A line says how many Brilliants I have played, of how many kinds, and how many more kinds are new to me. (TC-R233i)
- Every kind on the shelf is a 44px chip with its count; the kinds I have not played come first and say so; the shelf scrolls and the Practice button stays on screen. (TC-R233j, TC-R233k)
- I choose up to three kinds across my shelves and the famous one together; a famous move I already hold as my own is not offered twice; with the library switched off there is no shelf. (TC-R233l)
- A famous card says whose move it was, never calls it mine, shows an explanation written for it once solved, leaves the board where it was, and is never saved into my own list. (TC-R233m)
- Every move on the shelf is one this app's own engine and rule grade Brilliant, from a game whose every move replays. (TC-R233a, TC-R233b)
- The kinds read from the moves that followed - king hunt, drawing the king out, deflection, interference, clearance, positional sacrifice - are right on named famous games, and a card with no moves stored reads as it did before. (TC-R233c to TC-R233g)

*Addition in batch 13 to an earlier story (its section above is not reworded):*
- US-R129, same job: its last clause read "With one kind on one shelf, or with the switch off, the drill starts at once as before." Since the famous-games shelf, a store of one kind opens the library too (there is something to choose) and Practice all starts the drill; with the switch off the drill still starts at once. (TC-R197f, re-pinned)

### US-R163 The Review tells me what a move does on the board, in the line, the engine line and the summary
*Added in batch 13, jobs/review-sentences-name-what-the-moves-do-2026-11-12 (the remainder after batch 10: docs/hint-audit-2026-11-12 HEX-R-02, -06, -07, -08, and the residuals A2, A3, A6, B6, B7 of docs/review-text-design-2026-11-14). Kunal, 12 Nov 2026: "we have a few places we are giving hints explanations. We should check all of those."*
As a player reading the review of my game, I am told what each move concretely does where the board proves it, and nothing the board does not prove, so that I learn the point of the move and not only its grade.
- A good move that takes a piece away from an attacker that was winning it says so, with the attacker and its square. (TC-R234a)
- A good move that threatens mate in one names the mating move with its move number; a good move that stops my opponent's mate in one names the mate it stops. (TC-R234b, TC-R234c)
- "Backs up" is said only of a piece my opponent attacks, and a move that answers a check does not "let a bishop out". (TC-R234d)
- My only legal move says what it does about the check: the king steps out, a piece blocks it, or the checking piece is taken. (TC-R234e)
- With no reply to look at (the last move of a game), a slip keeps its verdict and claims nothing about what is lost. (TC-R234f)
- A sacrifice that forces mate in two says so at once, with the moves, and the sentence does not change while I look at it. (TC-R234g)
- ~~A move that gives check is written with its check sign, in a run of moves and in a sentence. (TC-R234h)~~ Superseded by Kunal's Desk answer q7 (19 Nov 2026): see US-R177, TC-R251a.
- The why button's words spell a pawn move as the move is written ("e4", never "E4"). (TC-R234i)
- In the engine line in words, a capture that takes back is not "wins", a check is called a check, a king that steps out of check says so, and the only legal move says so. (TC-R234j, TC-R234k)
- The summary's Coach's take names my costliest move with its move number and, where the board proves it, what the move lost; since RV85 (US-R380) that is its first line. (TC-R234l, TC-R234n)
- All of this reads the same on my phone and at 320x568, after stepping to the move. (TC-R234m, TC-R234n)

### US-R287 Review sentences name what matters: a mate missed or forced, nothing said twice, no old pawn called new
*Added in batch 18 (#557, builder seat B4), jobs/review-sentences-name-what-matters-2026-12-23 (RV58): Kunal's answers to questions 266 and 267, 23 Dec 2026, from five findings of the app audit (A8-06, A8-07, A8-08, A8-11, A8-17). Until then 22...Qxb8 took a queen with mate in one on the board and the review said only "It wins White's queen"; a double check with mate next move read "It lets White's d1 rook out"; a pawn that was passed already "makes a passed pawn" at every step; and under the grade Excellent stood "good move".*
As a player reading the review of my game, the sentence under a good move says the thing that matters most about it, once, in words that match its grade.
- When I had mate at once or in two and played something slower, the sentence names the mate, whatever the grade: "It wins White's queen, but 22...Qd2 was mate at once." (TC-RV58a, TC-RV58i)
- When my move forces mate within five moves it says so, after the one large thing the move does and without the small ones: "It is double check, and mate comes next move whatever Black plays." A check from two pieces is called double check. (TC-RV58c, TC-RV58i)
- Nothing is said twice in one sentence, and "backs up" is said only of a piece that has a guard more than before; one saved another way is "saved". (TC-RV58b, TC-RV58g)
- "Makes a passed pawn" is said only of a pawn that was not passed before the move; of one that was, how far it has to go: "The passed pawn is one step from a queen." A rook is put on an open file only when it comes from another one. (TC-RV58d, TC-RV58e)
- The opening words follow the grade: "The best move.", "An excellent move.", "A good move.", and in the review of someone else's game "White's excellent move." (TC-RV58f)
- No grade changes, and each sentence can be read whole on my phone, at 320x568 and sideways. (TC-RV58h, TC-RV58j)
- The same holds over my own 40 games. (TC-RV58k)

### US-R288 The why sheet stays off the board on short phones, its sentence wraps, and buttons that can do nothing are faded
*Added in batch 18 (#557, builder seat B4), jobs/why-sheet-stays-off-the-board-and-its-sentence-wraps-2026-12-23 (RV61): Kunal's answer to question 267, 23 Dec 2026, from three findings of the app audit (A3-12, A3-08, A3-05). His rules: the board is never covered, and long text scrolls inside. Until then the sheet behind Review's why chip grew over the board's bottom rank at 320x568 and over two ranks at his phone's 375x761, its play-out sentence was one line cut mid-word at the edge ("wins the pawn, w"), and First, Previous, Next, Last and the star looked live where they do nothing.*
As a player reading why a move got its grade, I see the whole board while I read, I can read every word, and a button that does nothing does not look as if it would.
- The sheet stands between the board and the buttons and never covers the board, whatever it holds; the buttons under it still take my taps. (TC-RV61a, TC-RV61b, TC-RV61k)
- The move, its grade and the cross stay in the sheet's first line; the first lines of the sentence are in view when it opens, and what does not fit scrolls inside, with a fade at the foot while there is more. (TC-RV61c, TC-RV61d, TC-RV61e)
- The play-out sentence wraps; only the engine's moves run on one line that scrolls sideways, and its right edge fades while there is more that way. (TC-RV61f, TC-RV61g)
- At the start First and Previous are switched off, at the last move Next and Last are, and in a game with no key moment the star is; a screen reader is told so too. (TC-RV61h, TC-RV61i, TC-RV61j)
- On my phone held sideways the move's sentence stands whole in its bubble, and the same buttons are switched off at the two ends. (TC-RV61l, TC-RV61h, TC-RV61i)
- Since RV64 (US-R311) the sheet is a white bubble under the board; everything above holds of the bubble. (TC-RV61a to TC-RV61g, TC-RV61k)

### US-R311 Upright, why opens in a white bubble that points at the move
*Added in batch 18 (#557, builder seat B4), jobs/upright-reviews-why-opens-in-the-white-bubble-2026-12-23 (RV64): Kunal's answer A, "white bubble", to question 274, Wed 23 Dec 2026, from the app audit's finding A3-12. Until then Review spoke in two boxes: the best moves' lines and sideways Review in a white bubble with a tail at the move, and upright "why" in a dark sheet with no tail, its two small pills in the first line and a second dark sheet for the rest of the text.*
As a player reading why a move got its grade on my upright phone, I see one bubble under the board that points at the move, with the words, Play it out and Ask why in it.
- The bubble is white, its tail is under the board in the file of the move I am on, and it never covers the board, whatever it holds; the board does not move. (TC-RV64a, TC-RV64b)
- It holds the move, its grade in words, how far in the game I am and the sentence, all easy to read. (TC-RV64c)
- Play it out (at a slip the best move) and Ask why are full-size buttons in it: the first plays the line on the board and says what it does, the second opens the question box. (TC-RV64d)
- The rest of a long explanation, and what the engine's line means, open inside the bubble; no dark sheet comes up. (TC-RV64e)
- It stays up while I step through the game, its tail goes to each move, also with the board turned; the cross closes it and "why" opens it. (TC-RV64f)
- Only one white bubble is on the screen: with a best move's line open, "why" closes that line. (TC-RV64g)
- It lies over nothing I open: while the menu, Look and feel, Style or any other sheet is up it is away, and it is back when that closes. (TC-RV64j) [batch 18, B46: the second reader's finding 3]
- When I close it, what stood under it is free to tap again: the three best moves, also on a short phone. (TC-RV64l) [batch 18, B46]
- While I type a question to Ask why, the arrow keys move in the box and the game stays on the move I ask about. (TC-RV64k) [batch 18, B46: the second reader's finding 9]
- Where the phone has the room I see the sentence and both buttons at once; on a shorter one the text scrolls inside, with a fade while there is more. (TC-RV64h, TC-RV61c, TC-RV61d, TC-RV61e)
- Held sideways nothing changes: the sentence is in the bubble beside the board. (TC-RV64i)

### US-R164 Coach mode: a game against the app with a teacher's notes, hints, takebacks and the engine's view when I ask
*Added in batch 13, jobs/coach-mode-a-game-against-the-app-with-a-teachers-notes-hints-takebacks-and-the-engine-on-request-2026-11-03. Kunal, 31 Oct 2026: coaching inside a live game, "as a training exercise with a teacher"; his answer to questions/CHESSCOM-GAMES, 3 Nov 2026: "Both" (coach mode on the app's own games, and finished games in Review). Coach mode is for the app's own games against its own computer and nothing else: no game in progress on Chess.com or any other site is brought into the app, followed or analysed (Chess.com's fair play rules count outside help in a live game as a breach whatever the reason; commitments open[109]).*
As a player learning with a teacher beside me, I can play the app's computer at the level I choose in a coach game, so that we can stop on any move, write down what to remember, ask for help, try a move again, and read it all back in the review afterwards.
- On the New Game sheet, with Computer chosen, a Coach mode button sits beside White and Black; it is off until I tap it and it starts the game as a coach game at the level I picked. The sheet is no taller for it. (TC-R235a, TC-R235b) [Since his q10, 19 Nov: a full-width row of its own under White and Black - US-R178.]
- In a coach game, More has Note on a move: a sheet with every move played and a text box, hanging from the top of the screen so the keyboard does not cover it. A move with a note is underlined in the move list, and a tap on a move opens its note. (TC-R235c)
- Hint is the game's own hint, and Take back a move is the game's own; a coach game remembers that each was asked for. A note on a move that is taken back goes with the move. (TC-R235d, TC-R235f)
- More has Engine's view: the engine's evaluation and best move for the position in front of me, in the status line above the board, only when I ask, and gone when the position changes. (TC-R235e) [Since his q12, 19 Nov: on a card floating over the board, not the status line - US-R178.]
- None of these moves the board or changes its size. (TC-R235c, TC-R235d, TC-R235e, TC-R235f)
- The game is saved on my phone as I play it, with its notes and what was asked for. (TC-R235g)
- Review opens it with them: the summary says it is a coach game and how many notes it has, the line under the board leads with the note at its move, a tap shows all of it, and a move a hint, a takeback or the engine's view was asked before says so. The Review board does not move for a note. (TC-R235h)
- More > Saved coach games lists the coach games kept on this phone, and a tap opens one in Review. The PGN I copy keeps my notes as comments and nothing private to the app. (TC-R235i) [Since his q14, 19 Nov: they follow the account to his other devices - US-R178.]
- There is no coach control on a game between two people, on the Online sheet or screen, or on a computer game started with Coach mode off; such a game is never saved as a coach game. (TC-R235j)

### US-R165 Sign in with Google from the Home Screen icon finishes, or says why it did not
*Added in batch 13, jobs/sign-in-with-google-does-nothing-from-the-ipad-home-screen-icon-2026-11-18. Kunal, Mon 16 Nov 2026: "I'm trying to sign in on my ipad using the google accout. it doesn't do anything"; he opens the app from the Home Screen icon (his pick, Wed 18 Nov). The iPad layout itself stays parked; this story is the sign-in path only.*
As a player who opens the app from its Home Screen icon on my iPhone or iPad, when I tap Sign in with Google I am signed in, or the app tells me what happened and what to tap next; a tap never ends with nothing changed.
- From the Home Screen icon the first tap goes to Google's page in the app and comes back, as it does on my iPhone today. (TC-R236a)
- If it comes back without signing me in, the sign-in line says so and the next tap opens Google's sign-in window instead, which signs me in. (TC-R236b, TC-R236c, TC-R236d, TC-R236e)
- If it comes back with an error, the sign-in line says sign-in did not finish and names the error, so a screenshot says which one. (TC-R236f)
- If that window closes before I finish, the line says so. (TC-R236h)
- When it comes back signed in, nothing else is said and no window opens. In a Safari tab sign-in works as before: Google's window first, and Google's page when the window cannot open. (TC-R236g, TC-R236i, TC-R236j)
### US-R167 Gate 20 finishes well inside its limit on a quiet machine and a busy one, with every one of its checks run
*Added in batch 13, jobs/gate-20-is-killed-at-its-900-second-limit-in-3-of-4-runs-on-551-make-it-finish-well-inside-it-2026-11-18 (decisions/batch-13-avoids-wasted-full-suite-reruns-2026-11-18, part 3: the two flaky gates fixed first; his pick C, the slowest gates made faster).*
As the person who runs the full suite, gate 20 (the Review screen) is never killed at its 900 second limit, so a red there is a real fault and never the clock; and every case it ran before still runs, with every line it had.
- The Opera Game is analysed from nothing by the three main walks (whose TC-R01 times a fresh import), and every later launch that only needs a reviewed Opera Game is given that stored analysis and is graded from it, not by a second engine pass. (TC-R238a)
- All 35 of the gate's case runs run, each lane in its order, and a case dropped from a loop is a red line. (TC-R238b)
- The whole gate finishes inside 600 seconds, two thirds of its limit, quiet and with one core busy. (TC-R238c)

### US-R169 A full suite killed by a container restart resumes from its first unfinished gate, and the joined log still has to pass verify-log
*Added in batch 13, jobs/the-full-suite-resumes-after-a-container-restart-from-the-first-unfinished-gate-2026-11-18 (decisions/batch-13-avoids-wasted-full-suite-reruns-2026-11-18, part 2: his pick "All three (Recommended)"). Design: claude/agents/SUITE-RESUME-DESIGN.md, to be reviewed before use.*
As the person who runs the six-hour full suite, a container restart in the middle of it costs only the gate it was in, not the gates already finished; and a resumed suite can never authorise a push it would not have authorised unbroken.
- A suite launched with CT_RESUMABLE=1 records each finished gate; one launched with CT_RESUME=<that record> on the same tree, bundle and options copies the finished gates' sections unchanged and runs the rest, and the joined log holds every gate once with the same PASS and FAIL lines as an unbroken run. (TC-R241a)
- A resume on another bundle, another HEAD or tree, a moved working tree, another roster, other options or another build number, from a finished run, or from a record or log that was edited, has a gap or a repeat, is refused before any gate runs. (TC-R241b)
- gates/verify-log.sh accepts a joined log only when every gate is there once and in order, every part ran on the one bundle, HEAD and tree the log names, and no section was changed after it was written. (TC-R241c)
- Without either variable the suite and verify-log behave exactly as they did. (TC-R241d)
- A joined log can be laid beside an unbroken run of the same head: the same bundle, the same gates once each in the same order, and per gate the same verdict, PASS and FAIL counts and assertion words; only numbers may differ, and a word-level difference is excused only on a gate that already differs between two unbroken runs. A missing, doubled or reordered gate is never excused. (batch 13; TC-R254b)

### US-R168 On Review, the eval graph never covers a move's explanation
*Added batch 13, jobs/gate-26-goes-red-at-ply-31-on-the-small-phone-while-the-explanation-is-still-coming-2026-11-18.*

- On the Review move screen, the eval graph never sits over a move's explanation, not even for a frame: while the
  explanation is still coming (a Brilliant or Great move waiting for the engine's refutation) its box is kept whole for
  the text that is coming, and when the text changes the graph moves in that same frame. So a tap on the explanation
  always lands on the explanation, never on the graph that would jump the review to another move. A one-line final
  reason still gives its empty lines to the graph. (batch 13, jobs/gate-26-goes-red-at-ply-31-on-the-small-phone-while-the-explanation-is-still-coming-2026-11-18; TC-R239)


### US-R166 Every button row is icons only, in one style, with one arrow for moves and another for the next item
*Added in batch 13, jobs/every-button-row-is-icons-only-in-one-style-with-two-kinds-of-arrows-2026-11-18. Kunal's pick on questions/Q24, 11:15pm EST Tue 17 Nov 2026: "A: icons only"; on FB-13: "none of the buttons should actually have something written on them"; in chat the same evening: "whatever is applicable across the board".*
As a player moving between Play, Puzzles, the drills, Tactics and Strategy, the lessons and the menu, I see every row of buttons drawn the same way, so I read each screen at a glance and the same icon always does the same thing.
- A row's buttons show an icon and no words; each button's name is read out by a screen reader and shown on a long press. The only buttons with words are a screen's one start button (Now I'll try it in a lesson) and, since 24 December 2026, the menu's Share, which says Share the app beside its icon as every other row of the menu has words, and the developer's Feedback beside it, which says Feedback. (TC-R237b)
- The buttons in a row are one size, at least 44 by 44 points, with the same face: the same shape, background and icon weight. (TC-R237c, TC-R237d)
- White arrows step through the moves of a game, a puzzle or a lesson; blue triangles go to the previous or next puzzle, card, lesson, motif or idea. One is never drawn where the other belongs. (TC-R237e)
- The board does not get smaller or move when the words go. (TC-R237a, gate 46 and gate 26's board pins)
### US-R170 Each game on my Review list is a three row card, and I pick how deep its review goes
*Added in batch 13, jobs/review-depth-per-game-on-the-new-game-card-2026-11-15 (decisions/review-depth-is-picked-per-game-with-a-chip-and-a-row-in-the-review-sheet-2026-11-15, decisions/the-game-card-has-three-rows-and-the-games-list-gets-search-and-filter-2026-11-15, decisions/your-games-gets-its-own-section-under-import-2026-11-18). Kunal, 15 Nov 2026, on the round-6 card: "Yes, this is good. Thanks."; and on the engine: "I wouldn't mind if our engines ran on a deeper value too". The row and the progress line inside a review (the job's part 4) are on the game-review screen and are not built yet.*
As a player looking down my games on the Review screen, each game is one card I can read at a glance, and each card has a button that says how deep that game's review goes and lets me pick a deeper one.
- Your games is its own section under the Import box, and its cards are as wide as the page (351px on my phone, 296 on a 320 wide one). (TC-R242a)
- The card has three rows on four equal columns: the two names (opponent, "vs", my account in its colour); the result box, the side I played, the time control and the date, and the depth button; then four move boxes, brilliant, best, great and blunder. The result box sits exactly over the brilliant box and the button's right edge is the blunder box's right edge. (TC-R242b)
- Nothing is cut except a long opponent's name, which ends in an ellipsis, and no text is under 15px. On a 320 wide phone the date sits at the end of the name row, where it fits. (TC-R242c, TC-R242d)
- Each move box shows its count; a zero is dimmed; a count the app does not have yet reads as a dash. The dashed "brilliant?" pill and the approximate mark are gone. (TC-R242e)
- The button reads the game's depth, Quick, Deep, Deeper or Deepest, and looks like Fetch. Tapping it opens only its menu, under it (over it when there is no room below): "Review depth", then the four levels with their rough times, mine ticked. A tap outside closes it. Tapping the card anywhere else opens the review as before. (TC-R242e, TC-R242f, TC-R242g)
- Picking a level sets that game's depth and runs its review at that depth: Quick searches every position to depth 16 as reviews always have, Deep to 18, Deeper to 20, Deepest to 22, so a level gives the same result every time. Back in the list the card's counts are that review's. (TC-R242g)
- The pick is kept for that game across a reload, and the counts and labels come from the deepest pass that has finished: with a Deep pass done, picking Quick again opens the review from the Deep pass. (TC-R242h)

### US-R200 Inside a review I can go deeper on that game without leaving it
*Added in batch 14 (#553), jobs/review-depth-per-game-on-the-new-game-card-2026-11-15 part (4) (decisions/review-depth-is-picked-per-game-with-a-chip-and-a-row-in-the-review-sheet-2026-11-15). His design: "INSIDE A REVIEW: one compact row in the review sheet, 'Review depth: Quick' with a down arrow, goes deeper on that game without leaving; while it runs, a slim progress line sits under the Game review title ('Going deeper: Deeper, 14 of 33'); the board and the explanation do not move." Amber: flags/amber-553-review-depth-in-review.*
As a player reading a review, I can ask for a deeper review of the same game from the More sheet and keep reading while it runs.
- The More sheet says "Review depth: Quick" (the level this review was graded at) with a down arrow, on the opening's line at its top; its tap box is 44 tall; the opening's name beside it is not cut; and the sheet still fits my phone and a 320x568 one without scrolling. (TC-R280)
- Tapping it opens the same depth menu as the game card, my level ticked. Picking a deeper level closes the sheet and leaves me where I was, on the same move and view with the board turned as I had it; a line "Going deeper: Deep, 7 of 17" shows, in moves, under the Game review title (on a short phone, where the moves view has no title row, in the bottom player bar's second line), and the board and the explanation do not move. (TC-R281)
- Every position of that pass is searched at the picked level's depth (Deep 18, Deeper 20, Deepest 22); when it ends the grades, counts and summary switch to it in one step, I am still on the same move, and the pick is kept for that game and follows my account. (TC-R282)
- The engine line ("Show the engine's line") of a deeper review searches at that review's depth. (TC-R283)
- Leaving the review, or opening another game, stops the pass, and nothing it had not finished is kept. (TC-R284)
- Not yet: the per-level times on his phone (his to measure).

### US-R201 The game card says the depth its grades were made at
*Added in batch 14 (#553), jobs/picking-quick-after-a-deeper-review-keeps-the-deeper-grades-under-the-quick-label-2026-11-20 (from flags/antagonist-a-552 finding 4). Amber: flags/amber-553-card-shows-the-depth-held. classSwept {found: 5, fixed: 3, left: 0}: the places that say a game's depth are the card button's face, its aria-label and title, the card's menu tick (all three now read the held depth) and the review sheet's row and its menu tick (already read the review's own level).*
As a player who reviewed a game deeper and then picked Quick, I am not told Quick on the card while the review shows the deeper grades.
- The game card's depth button reads the depth the stored grades were made at, never a shallower last pick; after Deep then Quick it reads Deep, the same word the review's More sheet shows, and a game never reviewed deeper still reads its pick. (TC-R286)
- Its title and aria-label say the shallower pick was set aside and the deeper grades kept; the card's menu ticks the held depth once. (TC-R286, TC-R287)
- The button keeps its size and the card its height. (TC-R288)

### US-R171 After a scan I check the board first, then say who moves and which side I am, then Play or Analyze
*Added in batch 13, jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18. Kunal's pick on the Decision Desk, questions/Q30, 11:24pm EST Tue 17 Nov 2026: "Accept as shown", built from his four scan answers of that evening: FB-16 (the board the way the photo shows it, and "from a picture is not always possible to tell which side I am interested in playing so you should also ask that question like you do today just ask it after you set it up like this are you black or are you white right?"), FB-17 (a Check the board screen first), FB-18 (the best three moves under the board) and FB-19 (Analyze, to move both sides). Proven on recorded scan answers; a real photo waits for the deploy of the scan function (his Q32).*
As a player who has photographed a board, I see what the app read before anything is decided, fix what it got wrong, say whose move it is and which side is mine, and then either play it out against the computer or move both sides myself.
- A scan opens a screen titled Check the board: the board that was read, turned the way my photo shows it, with the line "Tap a square to fix it." It does not open the New Game sheet and it does not choose a side for me. (TC-R244a, TC-R244b, TC-R244c)
- A tap on a square marks it and the line asks what stands there; the row of pieces under the board puts any piece on it or empties it. A board without exactly one king a side, or with a pawn on the first or last row, cannot be accepted, and the line says why. (TC-R244d, TC-R244u)
- The next step asks two things, "Who moves next?" and "Which side are you?", White or Black each, with neither answered for me. The board stays where it was, at the same size. (TC-R244e)
- Play and Analyze keep their words and do nothing until both questions are answered. If the side I say moves next cannot be right (the other king could be taken) or the position is already checkmate or stalemate, the line says so and neither starts. (TC-R244f, TC-R244u; gate 55 A1 to A9)
- Play starts a game against the computer from the checked board as the side I said, at the strength and clock the New Game sheet shows; the computer moves first only when I said the other side moves next. (TC-R244g)
- Analyze puts the same board up with both sides mine to move: nothing moves by itself, and the board does not turn to the side to move. (TC-R244m)
- In both, the board stays the way my photo shows it whichever side I am, and the Flip icon turns it and it stays turned. (TC-R244h, TC-R244k)
- The three best moves sit under the board, headed BEST, each with its score from White's side, and they are asked again after every move (against the computer, when it is my move). With no engine available the app ranks them itself. The board is the size it is in any other game and does not move. (TC-R244i, TC-R244j, TC-R244n)
- With the phone on its side, or on a desktop, Check the board puts the board on the left at nearly the full height of the screen and the title, the line, the pieces or the two questions and the buttons in one column on its right: nothing scrolls, nothing leaves the screen, and the board stays put between the two steps. *(Batch 14, the job's remainder. Until then it stacked as on an upright phone, which left a 160px board and a screen that scrolled at 761x375.)* (TC-R244s)

### US-R172 What Tactics and Strategy tell me is true of the board in front of me, and a wrong try gets a reason
*Added in batch 13, jobs/tactics-strategy-wrong-chess-and-messages-2026-11-12 (Kunal, 12 Nov 2026: "we have a few places we are giving hints explanations. We should check all of those."). The independent checker's gap of 15 Nov 2026: a wrong move on Tactics read one fixed line on 213 of 238 moves; the open-file card promised an invasion that lost; the bishop pair stood on one colour; the 7th-rank card pinned a king that could leave.*
As a player learning a pattern, every sentence on a Tactics or Strategy card is true of the position it sits under, and when I try the wrong move the card tells me something about the position instead of only "no".
- On Tactics, any wrong move gets a line of its own: the mate it allows, the piece it hangs, or "Not <my move>." and one sentence about the position that only the right move satisfies, which never names the move. A tap that is no legal move says "That piece cannot move there." and the same sentence. The bare "Not the key move. Try again." is gone. (TC-R246a)
- That line is whole inside its box on my phone and on a short one, and after any number of wrong tries the right move is still accepted and explained. (TC-R246a)
- Each chess claim in a Tactics card's idea, hint, explanation and wrong-try sentence holds on its board: "the king must move", "Kh7 is forced", "then it is mate", "nothing defends it", and where a sentence says one move does something, exactly one legal move does. (TC-R246b)
- Each Strategy card's look line and text holds on its board: the bishops stand on both colours, the 7th-rank rook attacks a pawn only the king defends, the passed pawn really outruns the king on h8 and not a king on g8, the rook can invade down its open file without losing. (TC-R246c)
- What I read and the board I see are the card's own, on both screens. (TC-R246d)
- With the phone turned sideways, the line for a wrong try moves neither the board nor the buttons; a long line scrolls inside its own slot. (TC-R246e)
- The line I read is the one the app's own rule for it (tacWrongLine) gives, and that rule is checked on every legal wrong move of every card, not only the ones a screen run happens to play: where my move allows a mate, the line names the mate before anything else. *(Batch 14, the job's remainder: the rule is in the engine extractor.)* (TC-R246f, TC-R246g)

### US-R173 With a developer switch on, I open a chess.com game that is still being played and its review grows as the moves arrive
*Added in batch 13, jobs/review-a-chess-com-game-while-it-is-being-played-kept-private-2026-11-16 (Kunal, 16 Nov 2026: review chess.com games while they are being played, for commentary and coaching, "developed first and kept private, then he decides"). It is the one exception to US-R25's rule that a game in progress is never listed, and it exists only behind his developer tools.*
As the developer, with the "Review games in progress" switch on (Menu, New features; it ships off), Review lists the Daily games still being played on the Chess.com accounts I follow, and one I open is reviewed as far as it has gone and grows when a new move is played.
- With the switch off, which is how the app ships, nothing of it shows and chess.com's list of games in progress is never asked for. (TC-R247a)
- A player has no developer tools, so even with the switch's key set by hand in the browser nothing shows and nothing is asked. (TC-R247b)
- With it on, the games in progress are listed above my finished games (since batch 14 at the top of the games box, scrolling with them), each by its players' names, with how many moves have been played and whose move it is. Only what chess.com publishes is read: the one list of a player's current Daily games; a live blitz or rapid game is published only once it has ended. No chess.com page is read. (TC-R247c)
- **A game one of my own accounts plays in is reviewed live too, exactly as a followed account's is** (Kunal's Desk answer to run-question q24 call (1), 11:22pm EST Thu 19 Nov 2026, "Review my own games live as well", option own-live): its row reads like any game in progress, with no wait line, and a tap opens its review, which the engine grades as far as it has gone; nothing of it is kept. This holds whichever followed account's list the game came in on, and it is still only behind the developer switch, which ships off. A followed account counts as mine unless I marked it not mine, and there is no delay. Once it ends it comes into my games as any finished game does (US-R25). *(Until that answer the lead's rule held: the row said "Your game. Its review opens when it ends." and a tap opened nothing. One constant, LIVE_OWN_GAMES_WAIT, now false, would put it back.)* (TC-R247d, TC-R261)
- A game nobody of mine plays in opens as a review: the summary names the players and says "In progress" and how many moves so far. Nothing of it is kept: no stored game, no tally, no drill card. (TC-R247e)
- While that review is open it grows by itself: when a new move has been played the summary's count and grades take it in, and on the move screen at the last move the board follows to the new one without moving or changing size; anywhere else I stay on the move I was reading. (TC-R247f)
- It asks politely: one account at a time, never twice about one account within 45 seconds, only while that review is open and the page is on screen, and not at all once I close it. (TC-R247g)
- The list fits my phone and a short one: rows 44px or taller, no text under 13.5px, nothing cut without an ellipsis. (TC-R247h)
- **Turning it on does not squeeze my games** (batch 14, the job's listed limit "the games box is squeezed"): the games in progress are the top of the games box and scroll with my games, so the box starts where it does with the switch off (until US-R202 the box also kept its height and the page did not scroll; since then the page scrolls as one). (TC-R247i)
- **The review's in-progress words are never split** (batch 14, the job's listed limit "the summary line wraps at 375"): the moves so far sit on one line and the time it was last checked on the next, each whole, and the two lines keep their height as the review grows. (TC-R247j)

### US-R174 Every screen stays clean at every phone width and every text size
*Added in batch 13, jobs/every-screen-stays-clean-at-every-phone-width-and-text-size-2026-11-19 (Kunal, 19 Nov 2026: "once I make the size smaller, it starts getting messy but that shouldn't happen ... Every setting should be, and it should work on every setting. It should be clean."), built with jobs/short-upright-boards-sized-to-height-2026-11-12 (the board half; FB-07 "Yes, full width"). PART 1, the gate, is what this clause covers so far: the faults it finds on today's screens are listed and pinned (gates/fixtures/177-layout-pins.json), and each fix that follows removes its pins. The app has no text-size setting of its own; a phone's text size reaches it as the page zoom, a bigger or smaller sheet of CSS pixels.*
As a player on any phone from 320 to 430 points wide, with my text size anywhere from the smallest (50%) to larger than the default (125%), every screen is laid out cleanly.
- No text or control overlaps another, and no text or pill sits hard against its neighbour. (TC-R248a)
- No text is cut off without an ellipsis, and no placeholder or chosen option is wider than its field. (TC-R248b)
- No text or control spills out of its box or off the edge of the screen. (TC-R248c)
- *Batch 18 WB6:* at 125% my phone is 300 points wide and a small one 256, and there the words that did not fit take a second line instead of running out: the line under a lesson's first card, the menu's five coaches (three over two), its eval bar's three words and Share beside Feedback, Review's box for a username (the site stands above it), its games count and a player's rating in the summary. The summary's way back says Games there, and in Review's top bar the pieces taken give way before the rating is cut. (TC-R248a, b, c)
- Nothing scrolls sideways. (TC-R248d)
- The board fills the width of the screen on every board screen. (TC-R248e)
- In the drills at a larger text size the board keeps the screen's width: it is given back the room the row above it had taken, and where there is none the rows give way - the mistake's task folds to one line with its more tap, then on the shortest phone the card count goes into the top row. (TC-R248e at the drill's 32 cells; batch 18 LY24)
- **In Review, Review analysis and Analysis from a drill card the rows give way before the board narrows** (FB-07, "Yes, full width"; jobs/short-upright-boards-sized-to-height-2026-11-12). On a screen too short for every row and a full-width board, in this order: the header row goes (back and more sit in the top player bar, as on a short phone); the two player bars go to 38; the explanation's box goes to two lines and then one, the rest scrolling inside it behind its fade; the gaps round the move strip and the buttons close. Only past all of that does the height cap the board, and then it sits centred. So the board is the full width at 375x667, 360x640 and 320x568, and on my own phone in the Home Screen app, where the header row used to take 43pt from it and leave it flush left. Nothing is removed: the header's two buttons and every line of the explanation are still there. (TC-R253a, b) On my own phone in the Home Screen app, where the page is laid out in the 812 the app paints and not the 761 iOS reports, Review's board is as wide as Play's at every move (it was 343 of 375, centred, with about 100pt empty under the explanation, Kunal's picture of 22 Nov 2026 on Version 552) (batch 14; TC-R263a-c).
- **In a game against the computer on an upright phone the eval bar is above the board and the board is the full width, the rows giving way first, live and after the game ends** (batch 13, jobs/short-upright-boards-sized-to-height-2026-11-12, the Play part; Kunal's answer to run-question q29, about 3:01-3:05pm EST Fri 20 Nov 2026, "The run's picks"). THIS REVERSES HIS 11 NOV 2026 PICK a35 (on short portrait screens the bar stayed beside the board), on his own word; the boards were 353, 338 and 298 wide at 375x667, 360x640 and 320x568, 20px from the left and 2px from the right. In this order: the two player bars go to 32; the gaps round the move list and the button row close; on 320x568 the move list goes behind its Moves button, as a sheet over the foot of the board that the Moves button opens and closes, and the board does not move when it does; after a scan the BEST row there closes and opens with that sheet, and nothing is painted over the board while it is closed. His 375x761 and every taller phone are unchanged. With the menu's Eval bar row set to beside or off, his own choice, nothing here changes. Pass & Play and online games are not changed. (TC-R260a-f)
- At a small text size (a wider sheet of CSS pixels) the bar goes above the board wherever above gives the bigger board, and a phone-shaped sheet is not held to the 820px desktop cap, so the board fills the width there too. (TC-R253c)
- Where the height does cap the board (larger text on a small phone) it is centred and no narrower than the gate records. (TC-R253d)
- *The Review list's faults at the normal text size (the games box stopping short of the tab bar, the username and PGN placeholders cut) are on the fix list and are job 13's (jobs/review-list-the-search-box-on-the-your-games-line-and-the-final-layout-2026-11-18), not this story's.*
- Every card is centred and fills the width, and no list hides rows while the screen under it is empty. (TC-R248f)

### US-R175 A build run's token use is counted from its own transcripts
*Added in batch 13, jobs/the-fleet-has-no-token-or-cost-instrumentation-at-all-2026-10-06 (Kunal, 19 Nov 2026: "Yes, and a bake-off").*
As the project owner comparing which model does a job best, I can see how many tokens each job, part and model used in a build run, counted from the run's own session transcripts and not from any reported total.
- Every model call is counted once, however many times its usage was repeated while it streamed. (TC-R249a)
- The weight is input + 1.25 x cache writes + 0.1 x cache reads + 5 x output, to the token. (TC-R249b)
- A transcript with no model calls reports zero and does not crash. (TC-R249c)
- A time window over one transcript gives one block of numbers for a work-log entry. (TC-R249d)
- A mapping file turns transcripts into one list per job, with a per-job summary of weighted tokens per estimate hour. (TC-R249e)
- Every full suite runs the counter's selftest as a unit layer, so a full suite cannot go green with the counter broken or its selftest deleted. (batch 13; TC-R254a)
### US-R177 The Review says "with check" in words, and the summary's bubble points at what is on the screen
*Added in batch 13, jobs/review-sentences-name-what-the-moves-do-2026-11-12, Kunal's Decision Desk answers of 19 Nov 2026: q7 BUILD ("'with check' in words": docs/review-text-design-2026-11-14 rule P5) and q9 BUILD ("the bubble points at the tiles and the toughest moment"). q9 also closes jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19. q8 (the size in brackets on Coach's take) stands as built.*
As a player reading my game's review, I read moves in sentences as words rather than notation marks, and the summary sends me to things that are actually on the screen, so that nothing I read points at something I cannot find.
- A move a Review sentence quotes (the line under the board, its "more", a run of moves, a refutation, the Coach's take, the why button's words) has no + or # sign. A move that gives check is followed by "with check"; a mate is said by the sentence ("17.Rd8 mate"), and a sentence that says who mates ends with the move ("Black mates at once: ...Qh4."). (Coach's take leaves a check out since RV85, so that its first line keeps to two lines; the move's own screen says it.) The move strip, the best chip and the engine line's notation keep their signs: they are notation, not sentences. (TC-R251a)
- *(Since RV69, US-R337, these words are part of Coach's take; there is no speech bubble.)* The summary's speech bubble never says "below" of a list of key moments, because the summary does not show one. A blunder sentence sends me to the Blunder count in the table under it (a tap on the count opens that move); a lost game with no blunder names the count of the move Coach's take opens with; a lost game whose moves were all from the opening book says so and sends me to Start review. Coach's take no longer says "The key moments below show where it turned." either. (TC-R251b, TC-R251c)
### US-R176 Everyone finds the brilliant moves on Review, and I practise the brilliant moves of the players I follow
*Added in batch 13, jobs/brilliancy-library-and-motif-coverage-2026-09-23, on Kunal's Desk answers of 19 Nov 2026 to run-questions build__1795066268355-q2 ("the Brilliant tile for everyone": it shows for everyone on Review, reading "Famous brilliant moves" until the player has a brilliant move of his own, then its usual label; since batch 18, question 309, the box is called Brilliant moves for everyone and its count tells the two apart) and -q4 ("a shelf of the players he follows": their brilliant moves as their own shelf in the library, labelled by player). His words, 23 Sep 2026: "I'd like to see his brilliant moves without actually having to keep importing them". q1 (the tile opens the library) stands as built under US-R162; q3 (the shelf) is a separate job.*
As a player with no brilliant move of my own yet, I see a Brilliant moves box on Review that says "50 famous" and practise the famous ones; and as a player who follows other players' accounts, I practise their brilliant moves from a shelf of their own, named for them, without importing their games again.
- With no brilliant move of my own, Review shows one Brilliant tile, "Brilliant moves", with "50 famous" under the name; a tap opens the library on the famous moves and Practice all takes every one of them, none saved as mine. (TC-R250d, TC-R250e)
- With my games listed, that tile is one compact card in the practice row above the Import box (since US-R184; it was the games box's first row), so the box still shows a whole game (and, until US-R202 made the Review list scroll as one page, the page did not scroll). (TC-R250f)
- Once a brilliant move is mine the tile counts mine, "1 found"; with the library switched off and none of my own there is no tile. (TC-R250g)
- When I review a game of an account I follow and marked not mine, that player's brilliant moves - and only his - are kept for his shelf, each sentence written in his name and never "you". (TC-R250a, TC-R250b, TC-R250c, TC-R250j, TC-R250k)
- The library shows one shelf per followed player, headed "From <player> · N", by kind; an account I stopped following or marked mine has no shelf. The drill names him in its header and goal, the card solves, the board holds still, and nothing goes into my own list. (TC-R250h, TC-R250i)
- When I am signed in, the followed players' brilliant moves follow my account (batch 14): a move kept on one device is on the other's followed shelf at sign-in with no reload, both devices keep the moves each kept, one I solved away on one leaves the other, and the account keeps at most as many as a device does. (TC-R250l, TC-R250m, TC-R250n)
### US-R178 Coach mode as Kunal placed it: its own row on the New game sheet, the engine's view on a card over the board, and saved coach games on every device I sign in on
*Added in batch 13, jobs/coach-mode-a-game-against-the-app-with-a-teachers-notes-hints-takebacks-and-the-engine-on-request-2026-11-03, from his Decision Desk answers of Thu 19 Nov 2026 to run-questions build__1795066268355-q10, q12 and q14 (q13 and q15 stand as US-R164 built them). It changes three clauses of US-R164: where the switch sits, where the engine's view shows, and that saved coach games stayed on one phone.*
As a player learning with a teacher beside me, I find Coach mode where I can see it, read the engine's view without losing my place on the screen, and find my coach games and their notes on any device I sign in on.
- On the New game sheet, with Computer chosen, Coach mode is a full-width row of its own under White and Black, off until I tap it. On a small phone (320x568) every row of the sheet is still on screen without scrolling and Start game answers a tap; the sheet's rows sit closer together there to make room, and none is removed. (TC-R252a)
- In a coach game, More > Engine's view shows the evaluation and best move on a card floating over the top of the board; nothing else on the screen moves, the board keeps its size, and the status line does not carry it. The card goes when the position changes or when I tap it. (TC-R252b, TC-R235e)
- When I am signed in, my saved coach games, with their notes, follow my account: a game saved on one device is listed under More > Saved coach games on another, opens in Review there with its notes, and a coach game saved on either device is kept by both. (TC-R252c)

### US-R183 The full suite can be split across two or three test machines at once, and the joined log is proved like a resumed one
*Added in batch 13, jobs/the-full-suite-is-split-across-two-or-three-test-machines-and-the-joined-log-is-proved-2026-11-18 (decisions/batch-13-avoids-wasted-full-suite-reruns-2026-11-18, his pick "B: split across machines (Recommended)"). Builds on US-R169. Measured first by the rule in claude/agents/b13-split-suite-rule.md; if that measurement says SPLIT MOVES RESULTS the suite stays serial.*
As the person who runs the full suite, I can run it as two or three parts on separate test machines at the same time, and the one log they make can authorise a push only when it is the same proof a single run would have been.
- Each machine with a clone at the same sha runs part K of N (CT_PART=K/N); the gates each part runs are fixed by the tree (contiguous blocks, balanced by recorded gate seconds when the tree has them), every gate is in exactly one part, and a part's log can never say GATES GREEN. (TC-R257a, TC-R257b, TC-R257d)
- The parts are joined on one machine and that joining run copies every gate from the part that ran it; its log holds every gate once, in order, with the same PASS and FAIL lines a serial run gives, and gates/verify-log.sh reads it as N parts. (TC-R257b)
- A part from another bundle, HEAD, tree or toolchain, a gate run on two machines, a part missing, given twice or unfinished, a reordered gate, an edited section, a row moved to the wrong machine, or parts out of order are each refused by name. (TC-R257c)

### US-R181 The slowest gates take less time and still make every check they made
*Added in batch 13, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18, Kunal's pick C of decisions/batch-13-avoids-wasted-full-suite-reruns-2026-11-18 ("the slowest gates made faster (analysed games shared between gates, duplicate checks trimmed), each change itself proved by the grading machine").*
As the person waiting on a full suite, I get the same verdict sooner: a gate that analyses the same game again and again analyses it once, and it still makes every check it made before, so no check is lost to the speed-up.
- A game a gate only stands on is analysed once and the later launches are seeded with that analysis. The key is the bundle, the game and the engine settings, so another build or setting never reuses it, and a gate run alone with nothing stored analyses from nothing, as before. (TC-R255a)
- A changed gate makes the same assertions as before: the same PASS count, the same assertion texts, no threshold or limit moved. (TC-R255b)
- Its seconds before and after are measured on the same bundle with the load written beside them, and the grading machine shows that a seeded launch still catches the defects its block exists for. (TC-R255c)
### US-R184 The Review list as Kunal picked it in Q25: the search box on the Your games line, the practice cards side by side, Back as an icon, and three games above the tab bar
*Added in batch 13, jobs/review-list-the-search-box-on-the-your-games-line-and-the-final-layout-2026-11-18, from his pick of Q25 B (about 11:33pm EST Tue 17 Nov 2026: "the search box on the Your games line"), his earlier picks FB-02 ("don't say back to your analysis. It's too big just say back and game review should be centered"), FB-03 and FB-05, and decisions/your-games-gets-its-own-section-under-import-2026-11-18. Changes US-R176's clause on where the Famous tile sits.*
As a player opening Review on my phone, I see my games without scrolling: the page's top half says only what it must, and the search for a player sits on the line that heads my games.
- The top row is the back icon (when there is an analysis to go back to), "Game review" centred on the screen, and the menu; no "Back to your analysis" words and no "Review any game, from anywhere" line. The back icon opens that analysis again. (TC-R258b, TC-R258l)
- Under YOUR PROGRESS, the PGN box carries its two icons (the how-to and Analyze); then Practice mistakes, Brilliant moves and, since batch 18, Trouble spots side by side, each showing its name and one short count, "2 due" (US-R270, US-R381; their sentences are kept for a screen reader); then the Import box with its one import row - site, username and the fetch icon. (TC-R258c, TC-R258d, TC-R258e, TC-R258f)
- Your games is its own section under the Import box, its cards the full content width; its first line is the player name search box, the filter icon and the count. With Filter open the chips sit above the search box (on a small phone too, since US-R202; until #553 they sat at the top of the games box under it); the search filters by name as before. (TC-R258g, TC-R258h, TC-R258j, TC-R258k)
- On my phone (375x761) the third game card starts above the tab bar with ten games loaded; on a small phone (320x568) the first game shows whole above the tab bar, also after YOUR PROGRESS is opened and closed. (Until #553 the games box ran down to the tab bar and scrolled on its own; since US-R202 the page scrolls instead.) (TC-R258i)

### US-R202 The Review list scrolls as one page, and keeps my place
*Added in batch 14 (#553, builder seat B1), jobs/the-review-list-scrolls-the-whole-page-or-the-list-under-a-fixed-top-decided-on-the-desk-with-pictures-first-2026-11-22, from his words "I think this page needs to be able to scroll. There's a lot of issues of not noticing with it right now." (about 12:12pm EST Sun 22 Nov 2026) and his pick 'whole-page' on Desk card 69 (4:08pm EST Mon 23 Nov 2026; "Scroll the page. I already answered this on desk"). It sets the no page scroll rule aside for this screen only, and replaces #550's q45 fixed page (gate 164's old rule). Amber: flags/amber-553-review-list-page-scrolls.*
As a player with hundreds of games, I scroll the Review list like any page: everything above my games scrolls away with them, and there is no small box scrolling inside a fixed top.
- The page is the one thing that scrolls: the games box has no height of its own and never scrolls by itself, on my phone, on a small phone and on a phone turned sideways. (TC-R311)
- Your games stays right under the Import box. (TC-R312)
- Scrolling to the end shows my last game and the button for more games, each where I can tap it; scrolling back to the top puts everything where it started. (TC-R313, TC-R314)
- With Filter open the chips sit above the player name box at every size. (TC-R315)
- When I open a game from the list and come back from its review, the list is where I left it. (TC-R317)
- Measured with his 465 games at 375x761, 320x568 and 844x390. (TC-R310, TC-R316)

### US-R203 In the grade table I can tell Best, Excellent and Good apart by their dots
*Added in batch 14 (#553, builder seat B1), jobs/review-grade-table-header-and-colour part 2, from antagonist B's #422 finding excellent-dot-indistinguishable ("three shades of one green", dE about 8). The colours are the Desk default taken at #553 (Amber: flags/amber-553-grade-dot-colours): the classifier colours already on main since #547 item 84 - Best #6fd66f, Excellent #9fcf6f, Good #c9d06a - which the move badges share. Completes US-R88.*
As a player scanning the ten-row grade table, each green row has a dot I can tell from its neighbours without reading the word.
- The painted Best, Excellent and Good dots differ from each other by at least dE76 15 (measured 18.7, 34.9 and 16.9) and from every other grade's dot by at least 10, on my phone and on a 320x568 screen. (TC-R321, TC-R322)
- The White and Black headers stay over their digits. (TC-R323, with US-R88's TC-R89)

### US-R217 The board's letters stay readable under a highlight, at the colours I kept
*Added in batch 14 (#553, builder seat B1), jobs/a-file-label-under-a-highlight-falls-to-1-58-to-1-contrast-2026-10-04: the 'e' under a puzzle's Show square read 1.58:1 (#477); #548 gave each letter an opaque chip of its own square's colour on Kunal's default questions/B8-SMALL-DEFAULTS (3). The letters' own colours stay as they are by his answer "Keep today's letter colours" (questions/B9C-COORD-CONTRAST, 10 Nov 2026; DECISIONS-LOG.md): WCAG AA 4.5:1 is not their target.*
As a player looking at a highlighted square, its file or rank letter reads exactly as the letters on the other squares do.
- Every board letter is painted on an opaque chip of its square's colour, in the other square's colour, so highlighted or not it reads the theme's own pair (3.37:1 on the default board) - on a puzzle's Show square and on a flipped board with a piece selected, on my phone and on a 320x568 screen. (TC-R326)
- On a highlighted square the letter is painted above the highlight. (TC-R327)

### US-R218 Against the computer the board never sits on a player bar
*Added in batch 14 (#553, builder seat B1), jobs/at-375x568-the-board-overlaps-the-top-of-the-bottom-player-bar-against-the-bot-2026-11-07: #549's run notes read an overlap of about 6px into the bottom 'You' bar at 375x568 off one screenshot; #550 and #553 measured none (2px clear; the pieces' 1.06 paint reaches 1.3px past the board). This holds that.*
As a player in a game against the computer on a short phone, the board sits between the two player bars and nothing on it is drawn over either bar.
- The board's box ends at or above the bottom bar and starts at or below the top bar, at move 0 and after moves, at 375x568, 320x568 and on my phone. (TC-R328)
- No piece, drawn a little larger than its square, paints onto either bar. (TC-R329)

### US-R219 On a 360x640 phone the engine line moves nothing on the Review board, and leaving analysis turns it off
*Added in batch 14 (#553, builder seat B1), jobs/exiting-analysis-leaves-the-engine-line-on-for-the-rest-of-the-review-2026-09-30: the remainder #549 and #550 left at 360x640 (switching the line on shrank the board 334 -> 320 there, and reserving its row would have cost 14px for good, a trade left for Kunal). Measured at #553: since batch 13's short-upright layout the board is the full 360 wide and does not move on the toggle, so nothing waits on that trade.*
As a player on a 360x640 phone, switching the engine line on or off leaves the board exactly where it was, and closing analysis puts the line back off.
- With the engine line switched on and off at a mid-game ply, the board's top and width do not move, and it is the screen's full width. (TC-R333)
- After Exit analysis the engine line row is gone. (TC-R334)

### US-R224 In lesson practice with hints on, the hint is read whole without a tap after every move
*Added in batch 14 (#553, builder seat B1), jobs/lesson-practice-hint-words-sit-below-the-note-box-edge-2026-11-13, the orchestrator's GAP of 15 Nov 2026: at kunal761 the Italian Game hint after c3 needed a third line and was clamped at two ('...the old d4 is...' and 'more'); at 320x568 four of five states were. Amber: flags/amber-553-hint-takes-the-third-line.*
As a player practising a lesson line with hints on, the words saying what my next move is for are on screen whole after every move I make, and the board does not move.
- After every own move of the line the hint words are not clamped and every line of them is inside the note box as it shows; where they need the box's third line they take it, and the confirm of the move just made steps behind the 'more' chip. (TC-R346)
- At move 1 the line saying hints cost the day keeps its place; there the hint is whole, or clamped at two lines with the 'more' chip. (TC-R346)
- The board's top and width do not change, and after a move the confirm is on screen or one tap away behind 'more'. (TC-R347)

### US-R225 I can narrow my games by result and by time control, and the list says how many it shows
*Added in batch 14 (#553, builder seat B1), jobs/search-and-filter-your-games-2026-11-15. Kunal's pick at about 9:59am EST Tue 17 Nov 2026, "Keep only the missing bits": #550's Filter panel stays as it is and gains a Result group and a Time control group. Amber (placement in the panel, Lichess time classes): flags/amber-553-games-filter-result-and-time-rows.*
As a player looking through my imported games, I can open Filter and pick Won, Draw or Lost, and Bullet, Blitz, Rapid or Daily, and see only those games.
- Each Result chip (Won, Draw, Lost: the outcome for my account) and each Time control chip (Bullet, Blitz, Rapid, Daily: the game's time class; Lichess's ultraBullet is Bullet and correspondence is Daily; a game with none of them matches none) alone shows exactly its games; each chip is 44px tall or more. (TC-R348)
- Picks inside one group widen the list; the groups narrow each other, the brilliant/blunder/mistake chips, the account chip and the player-name box. (TC-R349)
- While anything is on, the Your games line reads "N of M"; Clear clears the new chips too and the line goes back to "M games". (TC-R348, TC-R350)

### US-R227 The puzzle Prev and Next are named, in reach at rest and do what they say, sideways and upright
*Added in batch 14 (#553, builder seat B2), jobs/landscape-puzzle-prev-next-unnamed-and-under-the-tab-bar-2026-11-03: #548 named the sideways pair and #550 (Kunal's Option A, answer a8) moved the tabs to a rail, so the pair is clear of them. Measured at #553 by a real tap: sideways, Next on an unsolved training puzzle re-loaded the same puzzle (the #373 A-10 defect, fixed upright then and never sideways); fixed here.*
As a player solving puzzles with my phone upright or turned sideways, the Previous and Next buttons are on screen without scrolling, nothing covers them, a screen reader names them, and Next shows another puzzle even before I solve this one.
- Each is named "Previous puzzle" / "Next puzzle" once, on the buttons painted as the pair. (TC-R354)
- At rest each is wholly on screen, 44px or taller, clear of the tab bar or rail, and owns its centre, at 730x375, 844x390, 667x375, 761x375, my phone and 320x568. (TC-R353, TC-R355a)
- A real tap on Next shows another puzzle and a real tap on Prev brings the first back. (TC-R355b)

### US-R228 The menu closes from outside and every setting in it is in reach, sideways and upright, with the game over
*Added in batch 14 (#553, builder seat B2), jobs/landscape-menu-sheet-cannot-be-dismissed-by-an-outside-tap-2026-09-30: US-MN-01 (close it without changing anything) and US-MN-03 (reach the settings at the bottom) of claude/stories/MENU-LANE-2026-09-15.md, held at the sizes the job did not reach. #547 and #550 made the fix; #553 measured it at 844x390, his phone and 320x568 as well as 730x375.*
As a player who opens the menu at the end of a game, with my phone upright or sideways, a tap outside the sheet or Escape closes it, and every setting in it can be brought on screen with my finger.
- With the game over, a tap outside the sheet closes it, and so does Escape, at 730x375, 844x390, my phone and 320x568. (TC-R356)
- Every button, link and Game setup pill in the sheet can be brought wholly inside it by finger drags and taken at its centre; where the sheet fits, every one is there at rest. (TC-R356)

### US-R229 A puzzle I finish after Show tells me exactly what it paid, and pays exactly that
*Added in batch 14 (#553, builder seat B2), jobs/puzzle-finished-with-answer-shown-pays-streak-and-xp-2026-11-03: Kunal's show-no-rank (#547 item (66)) as the orchestrator applied it in a10 (11 Nov 2026) - a revealed finish keeps the streak and the XP and earns no rank, and the line says so. If he answers q10 'neither', this story changes with it.*
As a player who taps Show and then plays the answer, the closing line tells me in full that the answer was shown, that it earns no rank and that it still counts for points and my streak, without praising me, and my progress moves exactly that way.
- The whole line says the answer was shown, does not count toward my rank, and keeps my streak; it never says Solved!, "not counted" or "nicely done", at my phone and 320x568. (TC-R358, TC-R359)
- My solved count does not move, my streak rises by one, and I get the same points an unaided solve of that puzzle pays. (TC-R360)

### US-R230 A case row that publishes a counted result is right about the count
*Added in batch 14 (#553, builder seat B2), jobs/tc-inv-case-rows-cite-a-result-that-is-not-in-the-log-2026-09-27: the TC-INV rows were re-cited in a counted form at #548 and #550; the 14 Nov checker found nothing checked the counts themselves, only that the id occurs in the log.*
As Kunal reading the test register, when a row says how many PASS and FAIL lines name its case in a log, that log carries exactly those lines, so a published result can be traced and is never a number someone typed.
- Every counted row's log resolves to a committed file, and there is at least one such row. (TC-R361)
- Each counted row's PASS and FAIL numbers equal the lines in its cited log that begin PASS or FAIL and name its id. (TC-R362)

### US-R231 With the engine line on, I see its number at once and its moves soon, on any position
*Added in batch 14 (#553, builder seat B2), jobs/the-moves-view-engine-line-searches-to-depth-16-so-on-a-phone-the-line-takes-longer-than-main-2026-11-07: #549 made the Moves-view line search to the review's own depth (16 on Quick); its antagonist feared a slower line on a phone. Measured in the container it is not slower to show; on his phone the search time is device-only.*
As a player stepping through a reviewed game with the engine line on, the evaluation is on screen the moment I land on a move, and the engine's moves follow, on the game's own positions and on one I set up on the analysis board.
- The row shows its number within a fifth of a second of each step, never an empty row or "not loaded". (TC-R363, TC-R364)
- The row shows the engine's moves within ten seconds, so a search that never finishes cannot hide. (TC-R365)

### US-R235 Each navigation symbol means one thing on every screen
*Added in batch 14 (#553, builder seat B1), jobs/one-set-of-navigation-symbols-means-one-thing-everywhere-in-the-app-2026-11-23. Kunal's picks on card 70, Mon 23 Nov 2026 ("1: Circled Play"; "Please make sure you use these buttons across the app consistently"), and his words at about 7:35am EST Tue 24 Nov (docs/run-answers orchestrator-B14-BUTTONS-NOW-2026-11-24). Amber (first and last move, pause, the lesson Play's face, white item triangles): flags/amber-553-nav-symbols.*
As a player, the same triangle never means "next puzzle" on one screen and "next move" on another: I can tell what a button will do by its shape alone.
- Going to the previous or next puzzle, drill card, lesson, motif or idea is a hollow triangle with a bar at its outer end, on every screen. (TC-R378)
- Stepping through the moves of a game, a review, a card's line or a lesson is a solid triangle; the first and last move are that triangle with a bar. (TC-R377)
- Playing a line is a solid triangle inside a circle, and it is the only blue symbol; reset and retry are the curled arrow, not blue. (TC-R379)
- No button anywhere uses one of these symbols for another meaning, and no navigation button draws an old text triangle. (TC-R380, TC-R376)
- The worded start buttons say their words without a play sign - Start game, Continue, Watch the moves, Play this position (and its vs Computer form), Start training and Solve the next puzzle, the review's why chip and the gallery's Play - so the play sign means only playing a line. (Kunal's pick A on card 87, run-answers orchestrator-B14-Q14-2026-11-24; added at #553 by seat B2.) (TC-R411, TC-R380)
### US-R238 While a long review runs, the screen says what is happening, how long is left, and lets me do something else or stop it
*Added in batch 14 (#553, builder seat B2), jobs/long-reviews-keep-running-in-the-app-and-say-plainly-that-the-app-must-stay-open-with-the-real-time-a-puzzle-while-waiting-and-a-ready-banner-2026-11-22. Kunal, 22 Nov 2026: a Deeper review sat at 38% while he was in another app, and the screen said "This takes a few seconds." His picks: card 71 "build-as-shown" (docs/run-answers orchestrator-B14-PREP3-2026-11-23), card 75 option 3 "board" for its progress (orchestrator-B14-PREP6-2026-11-24), and his "cross out of it" (orchestrator-B14-CANCEL-REVIEW-2026-11-23). Amber: flags/amber-553-review-waiting-screen. The server review (Pro) is a separate job and not part of this clause.*
As a player waiting for my game's review, I watch the board step through my game as each move is checked, I am told the real time left and that the app must stay open, I am offered today's puzzle, I can stop the review without losing what it has checked, and I am told when it is ready wherever I am in the app.
- The board steps through the game's positions as they are checked, with a thin strip under it that fills as the review goes. (TC-R386)
- The words say which move is being checked of how many and the percentage, the review's level and the real time left (the level's usual time until there is a pace to measure), and never "a few seconds". (TC-R387)
- A box says to keep the app open and why; today's puzzle is offered with a Try it button; everything, Stop included, can be reached above the tab bar, on my phone and at 320x568. (TC-R388)
- Stop asks once, Stop review or Keep going; Keep going leaves it running; Stop review goes straight back to my games list and no review arrives after it. (TC-R389)
- The moves already checked are kept, so starting the same review again picks up where it stopped and finishes. (TC-R390)
- The review keeps running while I use another screen, and a "Your review is ready" banner appears there; its Open takes me to the finished review. (TC-R391)
- When I have gone Home meanwhile, Home stays where it is under that card, and Later leaves me on Home. (TC-R557rr10)

### US-R437 While a review runs the board is as wide as my screen
*Added in batch 18 (#557, builder seat B33), jobs/the-board-is-full-width-while-a-review-runs-2026-12-24 (RV87): Kunal's answer A on question 322, Thu 24 Dec 2026, "yes, full width", picked on a picture. The waiting screen gives its board the room its words leave, and two of its sentences took three lines and two: the board was 289 of 375 in the app on his phone, 226 at 375x667 and 127 at 320x568. The rest of this screen is US-R238.*
As a player waiting for my game's review, I watch it on a board as wide as the screen, and the board stands still.
- On my phone the board is 355 wide or more of 375, in the browser and from the Home Screen icon; on a smaller phone it is 290 or more at 375x667 and 175 or more at 320x568; sideways it is as it was. (TC-RV87b)
- It has one place and one size from the first frame to the last - while the engine loads, while the moves are read, when I ask to stop, in the second look - and the page has nothing to scroll. (TC-RV87c)
- Two short sentences say what I need to know: "This can take a minute on a busy phone." and "Keep the app open or the review waits." (TC-RV87d)
- No word is cut, under the tabs or smaller than 12 points. (TC-RV87e)
- Stop asks where the puzzle and Stop stand, and Keep going brings them back. (TC-RV87f)
- When another review of mine waits half done, the box says at which move, and the board is just as wide on my phone. (TC-RV87g)

### US-R236 On a small phone opened from its Home Screen icon, Review's button row is thin so the board is bigger
*Added in batch 14 (#553, builder seat B1), jobs/short-upright-boards-sized-to-height-2026-11-12. Kunal's pick C on Desk card 74, about 7:29am EST Tue 24 Nov 2026 (docs/run-answers orchestrator-B14-Q2-2026-11-24): "make the buttons thinner and make them consistent with the icons that we're using as of yesterday". Amber (32 tall, icons only, only at the last step): flags/amber-553-review-thin-row-small-phone.*
As a player reviewing a game on a 320x568 phone from its Home Screen icon, the buttons under the board give up height so the board is as big as it can be.
- There the board is at least 313 wide and centred (it was 301), and the four buttons (previous move, key move, Analyze, next move) are 32 tall, at least 44 wide, icons only, the move arrows the solid triangles, ending on screen. (TC-R382, TC-R383)
- Every other phone, including 320x568 in Safari and my own phone, keeps the 44 tall row and a full-width board. (TC-R384, TC-R381)

### US-R305 On an iPad, Review has the phone's button row
*Added in batch 18 (#557, builder seat B13), jobs/ipad-review-has-the-phones-button-row-2026-12-23 (RV63): one of the app audit's other fixes Kunal picked on question 267, 23 Dec 2026, from its finding A3-13 - "Upright on an iPad the row under the board is the phone's: First, Previous, the star, Analyze, Flip, Next, Last, each at least 44 points, with Auto-play in the More sheet as on the phone. Today Previous and Next are two 26 point arrows at the bottom corners."*
As a player reviewing a game on an iPad, the buttons I use most are in the row under the board, in the same order as on my phone.
- First, Previous, the star, Analyze, Flip, Next and Last stand in one row, 44 points or more each, held upright and sideways. (TC-RV63b, TC-RV63d)
- There is one of each: the two small arrows at the ends of the moves strip and the round Analyze button are gone. (TC-RV63c)
- Auto-play is in the More sheet, as on the phone. (TC-RV63e)
- The board is where it was and as big. (TC-RV63f)
- Where the column beside a sideways board is too narrow for seven buttons, as on a phone held sideways or a small iPad, it keeps its four. (TC-RV63g)

### US-R249 At 125% text the puzzle, drill and lesson boards still fit the screen
*Added in batch 14 (#553, builder seat B1), jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06, the part gate 205 named as not covered. His bar for text size: orchestrator-B13-Q25-2026-11-19 part 2 ("125 percent (Recommended)") and orchestrator-B13-TEXT-FIXED-2026-11-19 (the Home Screen app keeps its text fixed; 125% for Safari users). The job's own x1.6 and x2.4 predate those picks.*
As a player reading the app at 125% text, the board on the Puzzles screen, the mistakes drill and a lesson is still wholly on screen and nothing makes me scroll.
- At text x1 and x1.25 the board's right edge is inside the screen, it ends above the tab bar (in a lesson, above the lesson's bar), it does not move between two looks, and the screen holds its content without scrolling: the puzzle board at 360x640, 390x844, 414x896 and 440x956; the drill and lesson boards at 320x568, 375x667 and my phone. (TC-R430)
- The larger text really reaches the screen in each case: the text grows and, where the board is sized from the text, the board moves or shrinks. (TC-R429)

### US-R188 A wrong try on Tactics gets a longer, friendlier line that still fits my screen
*Added in batch 13, jobs/tactics-strategy-wrong-chess-and-messages-2026-11-12. Kunal's Desk answer to run-question q23, 11:20pm EST Thu 19 Nov 2026: "Longer, friendlier wrong try lines" (the option that said it "needs a taller box or smaller text on short phones"). It widens US-R172's wrong-try clause.*
As a player who just tried the wrong move, the card tells me warmly what to look for, in one or two sentences, and the screen around it stays still.
- Each of the 13 Tactics cards' lines is the longer one: it names what the right move does ("one knight jump checks the king and hits the queen at the same time") and is still true of the board, clause by clause. (TC-R262, TC-R246b)
- While the line shows, the board, the card box and the buttons stay where they were and the page does not scroll, on my phone and on a short one. (TC-R262)
- The line is drawn at the card's own text size on every phone, and the whole of what is drawn is inside the box. (Until #553 a short phone drew it smaller, down to 11.5px; his Q68 pick replaced that with US-R207.) (TC-R262, TC-R246a)

### US-R189 My review never calls a losing move Book, even when a lesson shows it
*Added in batch 14 (#553), jobs/a-lesson-library-book-move-that-allows-mate-is-graded-book-and-praised-2026-11-19, from antagonist B's shipped-surface pass on #551: the Scholar's Mate game reviewed 3...Nf6??, which allows 4.Qxf7# mate in one, as Book ("An opening move (Scholar's Mate)") and left Black not scored, because the lesson library teaches the trap and its lines counted as theory. Amber: flags/amber-553-book-ends-at-a-blunder.*
As a player reviewing a game, a move that the engine grades a Mistake, a Blunder or a Miss is shown with that grade and its own words, never as Book, even if a lesson line or a named opening reaches it; the opening book ends at that move.
- The Book prefix (lesson lines and named positions) ends at the first move the review grades Mistake, Blunder or Miss; that move shows its grade and every move after it is graded as an ordinary move. Every move that allows a forced mate is one of these. Inaccuracies inside the book stay Book. No grade or threshold changes. (TC-R270)
- In the Scholar's Mate game 1.e4 e5 2.Bc4 Nc6 3.Qh5 stay Book, 3...Nf6 is a Blunder and is not called an opening move, 4.Qxf7# is graded as a move, and the summary counts Black's Blunder and scores Black, on my phone and on a 320x568 screen. (TC-R270, TC-R30)
- A sound book line, such as the Italian to 3...Bc5, stays Book on every move, and so does every lesson line with no such move in it. (TC-R270)

### US-R205 When a puzzle card says mate in N, I can play that mate on the board, one move at a time
*Added in batch 14 (#553), jobs/when-the-app-says-mate-in-n-show-the-moves-on-the-board-2026-11-19. Kunal, about 7:50pm EST Thu 19 Nov 2026, on a Puzzles card reading "You gave up the knight on g5. If Kxg5, Qd2+ and it is mate in 4.": "you should also then show me if it's made in 4, how it's made in 4, because now I don't know." Amber: flags/amber-553-mate-line-player.*
As a player solving my brilliant moves or my mistakes in Puzzles, when the solved card's words claim a mate in N, I can tap Play and step that mate onto the board, forward and back, with each move named, and return to the position after my move.
- A line is shown only when the engine's line from the board passes one check: every move legal, no mate before the last move, the last move mate, and the mating side's moves exactly N (after the reply the words name, such as Kxg5). A claim the check refuses shows no Play. Checked over 411 engine lines (every mate puzzle of the app's pool, in two shapes, and his card). (TC-R290, TC-R293)
- On the solved card Play (a blue solid triangle in a circle) sits beside Analyze and Reset; Play plays the first move, the white solid triangles step one move back or forward, and the curled arrow (not blue) returns to the position after my move. The box names the move on the board first ("3 of 8: 3.Qh6+, check."), the defender's moves as the best defense and the last as checkmate, then the numbered line with that move marked; a move in the line can be tapped. (TC-R291, TC-R292)
- The board, the button row and the message box do not move or change size while the line plays, on my phone and on a 320x568 screen. (TC-R293)
- Not yet: the Review's notes and Coach (the job names them too), and the defender's other tries (2...Kg4 3.f3#).
### US-R190 The best line and the analysis board say what the moves do
*Added in batch 14, jobs/review-sentences-name-what-the-moves-do-2026-11-12, the remainder docs/hint-audit-2026-11-12 HEX-R-05 and HEX-R-09. Kunal, 12 Nov 2026: "we have a few places we are giving hints explanations. We should check all of those." Amber: flags/amber-553-review-best-and-analysis-sentences.*
As a player looking at the better move in my review, or trying a move of my own on the analysis board, I read in words what that line or that move does, so that the moves on the board are not left for me to work out.
- With the best line showing, the sentence row says what the line does: its first move's reading, then how it ends - in mate ("The line ends in mate: Rxf1 mate."), or the queens coming off and the material it wins or gives up, counted over the moves shown - and nothing about material when the line stops mid-exchange. The played move's sentence is one tap away on that row. (TC-R264a, TC-R264b, TC-R264d)
- On the analysis board the same row, at the same height, says what the move I just tried does: that it is checkmate or stalemate, that it allows a mate in one (named), that it lets the other side win material with a named capture (said "for nothing" only when nothing can take back), that it takes a piece and can be taken back, or else what the move does; after Undo the row is empty. Entering analysis and playing a move do not move the board. (TC-R264c, TC-R264e, TC-R264f)
### US-R210 Every grade mark on the Review graph is whole and tappable, the last move's included
*Added in batch 14 (#553), jobs/the-review-graphs-last-ply-marker-is-clipped-to-a-sliver-by-the-svg-edge-2026-11-19. Antagonist B on #551, 375x761, Scholar's Mate: the Great mark for move 4 (the mate) showed 6x16 px of its 24x24 button.*
As a player looking at the Review's evaluation graph, I can see and tap the mark for the first and the last move as well as every other, because no mark is cut by the graph's edge.
- Every grade mark's 24px tap circle and its painted shape lie wholly inside the graph's box, on my phone (375x761), on a 320x568 screen and sideways at 844x390; the graph shrinks to the box it is given instead of being cut. (TC-R300)
- A tap on the last mark's centre reaches that mark, and tapping elsewhere on the graph still jumps to the nearest move. (TC-R300)
- The board's size is unchanged.
### US-R211 A review of a game that never left the opening book says so, whoever won
*Added in batch 14 (#553), jobs/a-review-of-a-book-only-game-says-the-key-moments-below-show-where-it-turned-and-there-are-none-2026-11-19. Antagonist B on #551. Amber: flags/amber-553-book-only-bubble-not-lost.*
As a player reviewing a game in which none of my moves was graded (every move was opening book), the speech bubble on the summary says my moves were all book and that none was graded, and never sends me to key moments that are not there or calls the game accurate, whether I lost, won or drew.
- Lost, won or drawn: "Nothing to score yet: the game never left the opening book. Start the review to step through the game." (TC-R301, TC-R251c; since RV69, US-R337, said once, in Coach's take - it stood in a speech bubble beside it)
- When all my own moves are from the book and the other side has moves that are scored, it says "Your moves are all from the opening book so far. Start the review to step through the game."; a pasted game that is nobody's is read as any other then. (TC-RV85)
- A game with a graded move never reads this way. A book move graded Mistake, Blunder or Miss ends the book, so only a game of sound book moves is a book-only game. (TC-R301)
### US-R212 A wrong move's reason names what the reply captures or checks before anything else
*Added in batch 14 (#553), jobs/drill-reply-description-leads-with-a-side-effect-not-the-capture-2026-11-13 and jobs/drill-reply-capture-with-check-described-by-its-side-effect-2026-11-13. Checker GAP, 15 Nov: "allows Qxg5, a fork" for a queen taking a knight. Amber: flags/amber-553-drill-reply-capture-before-fork.*
As a player who played a wrong move in the Mistakes drill or on Puzzles, the reason that describes the opponent's reply says what the reply takes, and that it gives check, before it says what else the reply threatens.
- A reply that takes a knight or more, or trades even, reads "taking your knight, a fork" / "taking your knight, a check and a fork" / "trading queens, a fork"; a pawn capture keeps its fork wording. (TC-R302)
- A reply that gives check with a side-effect clause says "check". (TC-R303)
- Every capture phrase names the piece really taken, and "check" is said only of a check. (TC-R304)
- The drill's "lets them ..." line describes a capture, a check, or a capture with check by exactly that, and a quiet reply by "get away" or "guard". (TC-R305)

### US-R206 Every move list keeps the newest move in view, and on a drill card's analysis board the box lists the moves I play
*Added in batch 14 (#553), jobs/every-move-list-keeps-the-newest-move-in-view-and-drill-analysis-lists-your-moves-2026-11-19. Kunal, Thu 19 Nov 2026, on Analysis opened from a drill card: "Why is there this empty black bar at the bottom of the board?", and "when I do play a move the move list just stays where it is ... the older moves should start scrolling out towards the left of the screen to accommodate the new moves on the right." His pick (about 9:04pm EST): "Box lists my moves (Recommended)". Amber: flags/amber-553-drill-analysis-moves.*
As a player, in every move list - Play, Pass & Play, Review, and the analysis board opened from a drill card - the newest move (or the current one when I step through) is always fully in view, with older moves scrolling off to the left, even in a long game.
- On the analysis board opened from a drill card, the box under the board lists the moves I play there, numbered from the card's move; the one on the board is marked and kept in view. Before my first move the box is invisible but keeps its place, so the board and the rows under it never move when it fills. (TC-R294)
- A tap on a move in that box puts the board back on it; the later moves stay in the box, dimmed, and a tap on one goes forward again. Undo steps back one the same way; playing the next move again takes it forward, any other move replaces the dimmed ones. (TC-R295)
- The engine's line under it is captioned "Engine's best line" and wraps onto more lines rather than running off the right edge On an upright phone, the sentence saying what my move does makes room for the caption and the line (two lines on my phone where it had three); where that cuts it, it ends in "..." and a tap shows it whole. Amber: flags/amber-553-analysis-sentence-two-lines-with-the-engine-line. (TC-R296)
- In Pass & Play and Review, on a 42-move game, the newest or current move is fully inside its list after every move or step, on my phone, on a 320x568 screen and sideways. (TC-R297)
- Not yet: Review analysis (from a reviewed game) keeps the game's moves in its box and does not list the moves I try there; the drill Analysis board's 43pt gap on the right at 375 (named in the job's evidence, not in its close condition).

### US-R207 On a short phone a long wrong-try line on Tactics shows what fits and a more button opens the rest
*Added in batch 14 (#553), jobs/tactics-strategy-wrong-chess-and-messages-2026-11-12, on Kunal's Desk Q68 pick (6:06pm EST Mon 23 Nov 2026, "A more button"; docs/run-answers orchestrator-B14-Q68-2026-11-23): "on short phones the lines stay at full size and the same text; the box shows what fits, and a more button opens the rest, as the puzzle explanation box does today; no 11.5px text and no faded sliver." Amber: flags/amber-553-tactics-wrong-more. It replaces US-R188's smaller-text clause.*
As a player on a short phone who just tried the wrong move, I read the card's line at the same size and in the same words as on a tall phone, and I can open the part that does not fit.
- [RE-KEYED batch 18 LY26, his picture H, 19 Dec 2026: what the app says after a move is in the white bubble over the card] On my phone (375x761) every wrong-try line is whole in the bubble, nothing to scroll. (TC-R298, TC-R262)
- When the line is longer than the room over the board at its full size (320x568), the bubble takes that room and its words scroll inside it to the last one; it is over no square of the board. (TC-R298)
- Its close shows the card again; the board, the card and the buttons do not move. (TC-R262, TC-LY26f)
- While a wrong-try line shows, the card does not fade and nothing in it shows as a part-line. (TC-R299)
- [Batch 18, B14, 24 Dec 2026] A card as it opens shows whole lines only as well, on Tactics and on Strategy: where a short window leaves its box 56 points (320x520), one line stands whole under the switch with the more tap at its end, and the board gives nothing up for it. (TC-R299)
- The card's own task shows whole lines only at 320x568, with a more tap that opens all of it in the bubble; the tap's room is kept only on the line it ends (Kunal's pick B on card 80, which TC-R412 read on the wrong-try line until that line left the card). (TC-LY21g3a to d, gate 433)
- The count box under the board has all the room the words Previous and Next leave it, the same on every motif and idea, so a Strategy idea's title stands on one line under its count wherever it fits: 8 of 18 in this computer's wide letters at his size, about 14 of 18 in his phone's own. The longest keep two lines; no title is cut, none is under 12 points, and no word beside it goes for it. (Batch 18 B14, 24 Dec 2026, the orchestrator's look at the finished screens.) (TC-R555j3h, gate 346)

### US-R269 On Tactics, Hint shows the hint after a wrong move
*Added in batch 18 (#557, builder seat B14), jobs/a-tactics-hint-shows-after-a-wrong-move-2026-12-23 (TS5), one of the app audit's plain bugs (A6-01): "After a wrong move a tap on Hint puts the hint in place of the wrong-move line. Today the button lights and nothing shows until a piece is tapped, on all 13 motifs."*
As a player who has just tried the wrong move on a Tactics card, I tap Hint and the hint is there.
- On every one of the 13 motifs, upright and sideways, a tap on Hint after a wrong move shows that motif's hint in the white bubble, in place of the wrong-move line, and the button is lit while it is up. (TC-TS5m)
- It is over no square of the board, it cuts no line of text round it, and the board does not move. (TC-TS5n, TC-TS5q)
- A second tap, or the bubble's x, puts the hint away and the light goes out. (TC-TS5o)
- A wrong move with the hint open says why and keeps the hint under the line, in the one bubble. (TC-TS5p)
### US-R270 A mistake I answered right comes back once, a few days later
*Added in batch 18 (#557, builder seat B8), jobs/a-fixed-mistake-comes-back-once-2026-12-23 (DR7): Kunal's pick of 23 Dec 2026, one of the app audit's ideas (A4-11) - "A mistake answered right stays in the drill for one more showing 3 to 7 days later and goes after that second right answer; a wrong answer then starts it again. Review's drill row says how many are due (2 due today). Cards already cleared stay cleared." Until then one right answer, minutes after I had seen the card, took it off my phone for good. The Brilliant cards are not part of it: they were never taken off by a right answer.*
As a player drilling my own mistakes, a mistake I have just answered right is asked once more a few days later before it goes, and Review tells me how many are due today.
- Answered right, a card leaves the drill for that day and is still saved; it comes back 3 to 7 days later, the same day on both of my devices. (TC-DR7a, TC-DR7g, TC-DR7h, TC-DR7j)
- Answered right on its return it goes for good; answered wrong, or finished with the answer shown, it starts again. (TC-DR7b, TC-DR7k, TC-DR7l, TC-DR7m, TC-DR7n)
- Review's drill row says how many the drill will deal, "2 due today", whole at every size, and the coach's plan on Home says the same number; with nothing due the row is not there. (TC-DR7h, TC-DR7i, TC-DR7q)
- The end of the set tells me that the ones I fixed come back once, in 3 to 7 days, and the end card still covers no part of the board. (TC-DR7i)
- The day is my phone's own. A clock set back does not lose a card and does not keep it away: it is due, and a right answer starts its days by the clock as it stands. An app left open on Review counts the new day's cards when I come back to it. (TC-DR7c, TC-DR7d, TC-DR7o)
- A device on an older version of the app does not wipe where a card stands, and of two devices' answers the later one counts. (TC-DR7e)
- When my list is full, a card I have answered right once gives way before one I have not solved. (TC-DR7f)
- A card I finished with the review's second move is still due, as it was, also after I have looked back at it. (TC-DR7p)
### US-R271 Next stops at the last puzzle, and Tactics and Strategy stop at both ends
*Added in batch 18 (#557, builder seat B8), jobs/next-stops-at-the-last-puzzle-2026-12-23 (PZ14): Kunal's pick A on question 259, 23 Dec 2026, from two findings of the app audit (A4-05, A6-08) - "Next opens the next puzzle ahead that is not solved; with none ahead, the next puzzle; on the last puzzle of a tier, and of Free play, it is switched off, as Previous is on the first. Tactics and Strategy follow the same rule: Previous switched off on number 1 and Next on the last." Until then Next went round from 111 of 111 to 1 without a word, turned back to a puzzle I had left behind, and Tactics and Strategy went round at both ends.*
As a player going through puzzles, motifs or ideas, Next always goes forward and tells me when I am at the end.
- Next goes to the next puzzle ahead that I have not solved, in a tier and in Free play; with only solved ones ahead it goes to the next one, never back. (TC-PZ14a, TC-PZ14c, TC-PZ14d)
- On the last puzzle of a tier, and of Free play, Next is switched off, drawn as Previous is on the first, and a tap on it changes nothing. (TC-PZ14b, TC-PZ14e, TC-PZ14f)
- On Tactics and on Strategy Previous is switched off on number 1 and Next on the last, with the same faded look. (TC-PZ14g, TC-PZ14h)
- The board and the row stay where they are from the first to the last. (TC-PZ14i)
### US-R275 The only move that holds is not called a slip, and a doubtful score is checked before it blames a move
*Added in batch 18 (#557, builder seat B6), jobs/a-forced-reply-carries-its-score-back-before-a-move-is-called-a-slip-2026-12-23 (RV52): bug 6 of the 11 Kunal went through in chat on 23 Dec 2026, the app audit's A8-04. In Hamppe v Meitner, Vienna 1872, 14...b6+ is the only move that draws; a Quick review called it an Inaccuracy, showed 14...bxc6, which loses, as best, and the bar fell from +4.2 to 0.0 on 15.Kb5, White's only legal move.*
As a player reading my review, a move that saved the game is not called a slip, and the bar does not jump on a move that was forced.
- A position with one legal move takes the score found after that move, in the grade, on the graph and on the bar, whichever way I step over it. (TC-RV445c, TC-RV445i)
- When a check leaves one reply and the score after it is half a pawn or more better than the review knew, the check is the best move: 14...b6+ reads Good or better at Quick, Deep and Deeper (Deepest is not measured), no sentence names a better move, and it is the first of the three cards where it was there to play. (TC-RV445b, TC-RV445h, TC-RV445j)
- When the scores on both sides of a move say the same side is winning and the score between them says 1.5 pawns or more less, that score is searched again, deeper, before the two moves beside it are called slips. Each takes the deeper score where it gives a milder grade: 42...Qg3+ of one of my own games, called a Mistake, is no slip. No other move changes. (TC-RV445d, TC-RV445e, TC-RV445f)
- For the last part of a review the waiting screen says "Checking mistakes again" and the bar keeps moving to the end; the words come only when they will stand long enough to read, and the percent never goes back. (TC-RV445g)
- A Quick review on my phone takes no longer than it did: the engines share what used to run on one of them. (measured, claude/agents/RV52-forced-reply-557.md; gate 294)
- A review I already have opens with the forced replies put right, with no new search. Its doubtful slips stay as they were: whether it is looked at again is a question for me (claude/agents/shots/557-q-looked-again-375x761.png). (TC-RV445k)
### US-R347 The last move of a game is judged like any other
*Added in batch 18 (#557, builder seat B6), jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23 (RV73), its first half: the final read of the batch, RW3. A game in progress opens on its last move, and there 14...b6+ of Hamppe v Meitner read Inaccuracy, "You are losing", beside a bar at 0.0; one move later it read Great.*
As a player whose game is still going, or has just ended, the grade of its last move does not change when the next one is played.
- When the last move leaves one legal reply, the score is the one after that reply, found by one search more. (TC-RV73b, TC-RV73c, TC-RV73g)
- When the last move seems to give away a pawn and a half of a winning lead, its score is looked at again, deeper, before it is called a slip: 42...Qg3+ of one of my own games is no Mistake while it is the last move either. (TC-RV73d)
- A game that is over is not looked past, and a last slip from a position that was not winning stays as it is. (TC-RV73e)
- A review made on the server says the same. (TC-RV73f)
- It takes no time to speak of: of my 42 reviewed games two ask for one search each; of the moves of a game in progress 1 in 60 leaves one reply and 1 in 20 is such a slip, one search of about three seconds on my phone. (measured, claude/agents/RV52-forced-reply-557.md)

### US-R324 The same game gets the same grades every time it is reviewed
*Added in batch 18 (#557, builder seat B6), jobs/a-second-review-of-the-same-game-gives-the-same-grades-2026-12-23 (RV68); the app audit's A8-15.*
As a player with a second phone, or a friend who opens my game, the review says the same of every move.
- Reviewed on four engines, on one, or on a phone that cannot start the pool, a game gets the same score at every position, the same grade on every move and the same accuracy. (TC-RV68b, TC-RV68c)
- They are the numbers the server's reviewer gets, on another machine and another day. (TC-RV68d)
- A slow phone, or one I lock while it works, gets the same grades: a search that is lost is asked again until an engine finishes it. (TC-RV68f, TC-RV68h, TC-RV68i, TC-RV68k)
- If one still is missing when the review comes up, the next time I open that game it is asked for, and the grade follows. (TC-RV68j, TC-RV68l)
*Its second half, batch 18 (#557, seat B6), his answer A to question 290 on Wed 23 Dec 2026: look again when he opens an old review, the grade, the counts and the drill card follow, and one line says what changed. The final read of the batch, RW4: 42...Qg3+ of one of his own games was still a Mistake in the review his phone kept, Excellent in a new review of the same game, and its drill card stayed.*
As a player with reviews from before the second look, I get it for each of them once, when I open it, without waiting for it and without being asked.
- The review comes up at once as it was. Where its numbers ask for a second look, the title says "Checking mistakes again" while the same searches a new review makes are made behind it, and then the review takes the new grades in one step, whichever screen of it I am on. (TC-RV73i, TC-RV73m, TC-RV73n)
- Only a milder grade comes of it: no move reads worse than before. (TC-RV73l, TC-RV73n)
- One line on the summary says what changed, my own move first: "Looked again: 42...Qg3+ is Excellent, not a Mistake." Two moves are named at the most and the rest are counted ("..., and 2 more."); when only the other side's grades changed it names theirs; where nothing changed there is no line. (TC-RV73j, TC-RV73n)
- That line is never more than three lines tall on my phone: where two names would take a fourth line it names one and counts the others, and no word of it is cut. (TC-RV73n, TC-RV73q)
- The counts on the summary and the game's stored counts follow, and the saved card of a move that is no slip any more leaves my mistakes drill; a card whose move is still a Mistake takes its new grade and words and keeps its place in the drill. (TC-RV73k, TC-RV73o)
- It happens once. The answers are kept with the review, the next opening searches nothing, and a review whose numbers ask nothing is left exactly as it is. A look I walk away from is made the next time. (TC-RV73i, TC-RV73p)
- Not for a game in progress, whose review is searched again as it grows.
- It takes a few seconds, once, and I do not wait for it: looked at in the test container on 24 Dec, my own game's review was up after 1.6 seconds and its three searches took 7.3 seconds behind it (gate 534 line p prints the time on every run; on my phone it is not measured yet). Of my 42 reviewed games the look asks 58 searches, 1.4 a game. (measured; claude/agents/RV52-forced-reply-557.md for the count)

### US-R272 Tactics and Strategy reopen where I left off
*Added in batch 18 (#557, builder seat B14), jobs/tactics-and-strategy-reopen-where-you-left-off-2026-12-23 (TS7), idea 5 of Kunal's 7 picks of Wed 23 Dec 2026 (the app audit's A6-12): "Both remember the last motif and the last idea on the phone and reopen there. If that motif is already solved, Tactics opens the next unsolved one." Until then the page opened on motif 1 and idea 1 every time; idea 12 was 11 taps away, for Strategy had no list then either.*
As a player who leaves Tactics or Strategy half way, I come back to the tab, the motif and the idea I was on.
- After Back and Discover, and after the app is closed and opened, the page is on the tab I left, my motif and my idea. (TC-TS7b, TC-TS7c, TC-TS7d)
- When the motif I left on is solved, the next one I have not solved opens, round to the start; with every motif solved, the one I left on. (TC-TS7e, TC-TS7g)
- The ticks on the motifs I have solved are not changed by it. (TC-TS7f)
- A gallery card that opens the page does not move my place. (TC-TS7h, TC-TS7i)
- A kept place that cannot be read opens the first motif and the first idea. (TC-TS7j)

### US-R273 Tactics plays the win out, not just one move
*Added in batch 18 (#557, builder seat B14), jobs/tactics-plays-the-win-out-2026-12-23 (TS6), idea 1 of Kunal's 7 picks of Wed 23 Dec 2026 (the app audit's A6-11): "On the 7 motifs whose gain comes a move later, the right move is followed by the forced reply and the player plays the follow-up (takes the queen, gives the mate); then the explanation shows. The other 6 motifs stay at one move." Until then the card ended after its first move, while its text described two more.*
As a player who has found the right first move, I see Black's reply on the board and win the piece, or give the mate, myself.
- On Fork, Skewer, Double attack, Pawn fork, Double check, Deflection and Decoy, the right move is answered on the board by itself, and the white bubble says it was good and what to do next. (TC-TS6a, TC-TS6b, TC-TS6c)
- The explanation comes after my follow-up, and only then is the motif ticked. (TC-TS6d, TC-TS6g, TC-TS6h)
- A wrong follow-up is handled as a wrong first move is, and Hint gives the follow-up's own hint. (TC-TS6e, TC-TS6f)
- The other six motifs finish on their one move, as before. (TC-TS6i)
- Leaving a card before Black's reply plays nothing on the next one. (TC-TS6j)
- Show move shows the move I am on: the first, or the follow-up. (TC-TS6k)
- Each reply is the best Black has and each follow-up the best White has, by the engine. (TC-TS6n, TC-TS6o)

### US-R321 The Fork and Pawn fork examples end in a win
*Added in batch 18 (#557, builder seat B9), jobs/the-fork-and-pawn-fork-examples-end-in-a-win-2026-12-23 (TS10), from the app audit of 22 Dec 2026 (A6-15). After the fork the engine called both positions level: a lone knight against two pawns, and two pawns against a knight. White has a rook more on both cards now, and the Pawn fork card a few pawns on each side; the move to find, Black's reply, the follow-up and every word are as they were.*
As a player learning the fork, I win a piece and the game with it.
- After the line the card plays out, White is at least four pawns ahead on both cards, by the engine. (TC-TS10b)
- The fork is still the only good move: the next best is at least two pawns behind it. (TC-TS10a)
- What the two cards say is still true of the board. (TC-R246, TC-R205a, TC-TS6l)
### US-R309 I have one daily goal, and every screen gives it the same number
*Added in batch 18 (#557, builder seat B13), jobs/one-daily-goal-puzzles-and-the-coach-show-the-daily-3-2026-12-23 (PZ16): Kunal's answer A to question 270, 23 Dec 2026, one goal, from the app audit's finding A1-01 - "Take the 5 a day Puzzle goal off the screens. Puzzles' top card shows the day's Daily 3 in its place, from the same count Home reads, with the same number (1 of 3) and the bar a third full for each step done; the coach screen says the same in place of 'Solve 5 more puzzles to finish today's goal'." Until then one finished lesson read 1 of 3 on Home and 1 / 5 on Puzzles, where it had counted as a puzzle.*
As a player with a few minutes a day, I have one goal for the day - a lesson and two puzzles - and wherever I look it says how far I am.
- Home, Puzzles, the coach and the screen that waits for a review say the same number of 3. (TC-PZ16b, TC-PZ16i)
- On Puzzles the bar is a third full for each of the three I have done. (TC-PZ16e)
- The coach says what is left in words, with a button that goes there; when the three are done it says so. (TC-PZ16d)
- My day streak is one number on all of them. (TC-PZ16c)
- A lesson counts as the lesson and never as a puzzle, and no screen counts to five any more. (TC-PZ16b, TC-PZ16f, TC-PZ16h)

### US-R310 A puzzle counts once a day, and playing it again is practice
*Added in batch 18 (#557, builder seat B13), jobs/a-solved-puzzle-counts-once-a-day-2026-12-23 (PZ17): Kunal's answer A to question 271, 23 Dec 2026, once a day, from the app audit's finding A4-04 - "Each puzzle counts once a day toward the in a row streak, Daily 3 and the badges. Playing it again the same day (Reset, or opening a solved puzzle) still plays to the end, adds nothing, XP included, and says 'Practice run: already counted today.' in the place the result is shown. The first finish of the day keeps his 10 Oct rule for a puzzle finished with the answer shown: no rank, but its XP and streak stay." Until then one puzzle solved ten times was a streak of ten, a badge and ten solves' XP.*
As a player who likes to play a puzzle again, I can do it as often as I want, and my numbers stay honest.
- The first time I finish a puzzle on a day it counts, for my streak, my day and my points. (TC-PZ17a)
- Played again that day, by Reset or by opening it once more, it goes to its end, says it is a practice run and adds nothing; a wrong move in it takes nothing away. (TC-PZ17b, TC-PZ17c, TC-PZ17e)
- Every different puzzle counts, in training, in Free play and online. (TC-PZ17d, TC-PZ17h)
- An online puzzle I finish after Show move counts for nothing, and its line says so: "You saw the answer, so this one does not count." If I open it again and solve it by myself, it counts. (TC-PZ17l)
- After my own midnight the same puzzle counts again. (TC-PZ17f)
- A puzzle I finished with the answer shown earns no rank and keeps its points and streak, as before. If I solve it by myself later that day it joins my solved puzzles, says so, and gives no second points or streak. (TC-PZ17g)
- My phones share the day: what one has counted the other knows, and knows whether I solved it or only saw the answer. A puzzle I solved on one phone is practice on the other; one I only finished with the answer shown still counts as solved when I solve it by myself on the other. (TC-PZ17i)

### US-R306 A puzzle's hint is about the move I have to find now
*Added in batch 18 (#557, builder seat B14), jobs/a-puzzle-hint-is-about-the-move-now-needed-2026-12-23 (PZ15), one of the audit's 47 other fixes Kunal picked on Wed 23 Dec 2026 (question 267, his B; the app audit's A4-02): "The hint clears when its move has been played. On a later move, Hint writes a new one from the position on the board, by the same reading the app makes for the first move. If none can be written it says 'Good. Now finish it: look for the next forcing move.'" Until then each puzzle had one hint, for its first move: on the second it still said "mate in two" with mate in one left, or named a piece already taken. 799 of the 890 puzzles have two or more moves to find.*
As a player who has found the first move of a puzzle, I tap Hint and it helps me with the second.
- Once a hint's move is played the hint is gone. (TC-PZ15h)
- Hint on a later move says something new, read from the position on the board then: the piece to take, the check to look for, how far the mate is. (TC-PZ15b, TC-PZ15f, TC-PZ15i)
- Over every later move of every puzzle, no hint names a piece that is gone or a mate that is nearer than it says. (TC-PZ15c, TC-PZ15d)
- No hint sends me to another piece while the move is a capture, a check, a new queen or a way out of check. (TC-PZ15e)
- A wrong move on the way keeps that hint under the line that says why. (TC-PZ15j)
- Where there is nothing to read, it says "Good. Now finish it: look for the next forcing move." (TC-PZ15k)

### US-R307 Every Tactics card asks me for a move, and the Deflection card shows a deflection
*Added in batch 18 (#557, builder seat B14), jobs/pin-asks-for-a-move-and-deflection-shows-one-2026-12-23 (TS8), one of the audit's 47 other fixes Kunal picked on Wed 23 Dec 2026 (question 267, his B; the app audit's A6-05 and A8-13): "(1) Pin: 'White to play. The black knight is pinned to its king and cannot run. Win it with your cheapest piece.' The why stays for the hint and the answer. (2) Deflection: a new position in which a sacrifice drags a defender off the square or piece it guards, with its answer reworded to match." Until then the Pin card asked "Why?", which no move answers, and the Deflection card was a trade on the back rank, the same idea as the Back-rank mate card.*
As a player on the Tactics page, I am always asked for a move, and each card shows the idea it is named after.
- Each of the 13 tasks asks for a move; the Pin card's is his sentence, and the why is in its hint and its answer. (TC-TS8b, TC-TS8c, TC-TS8g)
- On the Deflection card one black piece stops the mate; my rook drags it to another square, and the mate it stopped is there. (TC-TS8d, TC-TS8h, TC-TS8j)
- Whatever Black answers is mate at once, and no other first move wins. (TC-TS8e, TC-TS8f)
- A rook move on the Pin card that keeps the pin is told why it is not the one. (TC-TS8i)
### US-R314 A Strategy lesson opens whole on each idea
*Added in batch 18 (#557, builder seat B14), jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23 (TS9), the app audit's A6-02; his pick A on question 273, Wed 23 Dec 2026: "It opens by itself on each idea, and the x folds it to one line". Until then all 18 lessons sat in the small card over the board: about one line showed and the rest was a scroll inside it.*
As a player reading a Strategy idea on my phone, I see the whole lesson beside its board without a scroll, and I can put it away.
- On each of the 18 ideas the whole lesson is open in the white bubble over its card: nothing scrolls on his phone, upright or sideways, and on a shorter phone it scrolls inside the bubble. (TC-TS9b)
- The bubble is never over the top row, the board, the buttons or the count row, and none of them moves when it opens or closes. (TC-TS9c, TC-TS9d)
- Its x folds it: the card shows the blue eyes line whole and one line of the lesson that ends in more, and more opens it again. (TC-TS9f, TC-TS9g)
- The next idea opens by itself, and the folded one opens again when I come back to it. (TC-TS9h)
- On an iPad and a computer the card holds the whole lesson, as it did. (TC-TS9j)
### US-R357 Each tactic has ten more of its kind to practise
*Added in batch 18 (#557, builder seat B14), jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23 (TS11): Kunal chose A on question 276 ("Each of the 13 tactics has one example, and once you solve it there is nothing more to practice. Should each get its own set of ten?") at 3:05pm ET, Wed 23 Dec 2026; the option reads "Yes: after the example, a button opens ten more of the same kind", and its picture shows an example solved with the button under it and the third puzzle of a set.*
As a player who has just solved the example of a tactic, I can go on with ten more puzzles of that same tactic, and each of them really shows it.
- When the example is solved, a button 44 points tall offers its set by name ("Practice 10 forks"). It stands under the count row where the screen has the room and is the last line of the white bubble where it has not; the board and every other control stay where they were. (TC-TS11l, TC-TS11m, TC-TS11n, TC-TS11o)
- The set opens on the Puzzles screen, whose board is in the same place and of the same size: the title names the tactic, the count reads "Fork 3 of 10" and the line under it "2 solved". (TC-TS11p, TC-TS11q)
- Every one of the ten shows its tactic on the board at its key move, the easiest first. A set is not filled by a label: where the library has fewer than ten, positions of our own stand in it, each with one clearly best move by the engine. (TC-TS11a, TC-TS11b, TC-TS11c, TC-TS11d, TC-TS11e, TC-TS11f, TC-TS11g, TC-TS11h, TC-TS11i, TC-TS11j, TC-TS11k)
- A puzzle solved in a set is solved in Puzzles too, and solving it again the same day adds nothing. (TC-TS11r, TC-TS11t, TC-TS11u)
- Back returns me to the tactic's example as I left it, and the button takes me to the first puzzle of its set that I have not solved. (TC-TS11s)
- When a set is finished the app says so and offers the next tactic whose set is not done; a finished set opened again says so too. (TC-TS11v, TC-TS11w, TC-TS11x)
- All 13 tactics have their set. (TC-TS11y)
### US-R400 An idea of Strategy ends with my turn
*Added in batch 18 (#557, builder seats B21 and B14), jobs/strategy-your-turn-the-first-five-ideas-2026-12-23 (TS12): Kunal chose A on question 278 ("Strategy you play, not only read") at 3:49pm ET, Wed 23 Dec 2026: yes, all 18 ideas end with your turn. This job makes the turn itself and the first five: passed pawns, open files, knight outposts, the opposition, and trading when ahead. TS13 and TS14 are the other ideas.*
As a player who has just read an idea of Strategy, I play it on the board against the app, so that I can do it and not only recognise it.
- The lesson's bubble ends with Your turn. A tap on it, or closing the bubble, puts a position on the board where this idea wins; the bubble says the task, one line in the card says the goal ("Make a queen", "Get your rook to the seventh"), and Hint and Show me fill the two places left of Flip, where Tactics has its two. (TC-TS12a, TC-TS12h, TC-TS12i)
- Every move that keeps the goal is taken, not only the app's own, and the other side answers within a second, as well as it can. Nothing of it needs the internet. (TC-TS12b, TC-TS12d, TC-TS12g, TC-TS12l)
- A move that lets it slip is not played: one sentence says what the other side does now, it is true of the board, and I try again from the same position. (TC-TS12c, TC-TS12e, TC-TS12k)
- What the words of a turn say of its position is so on the board. (TC-TS12f)
- At the goal the bubble says that I reached it and what it is worth. The idea is ticked in the list and counts as one of the day's puzzles, once; a turn finished after Show me is not ticked. (TC-TS12l, TC-TS12m, TC-TS12n)
- The board, the count and every control stand where they stood while I read, at his size, on shorter phones and sideways; on a tablet the card holds the words. (TC-TS12j, TC-TS12p, TC-TS12t)
- When I leave in the middle I find the turn as I left it. (TC-TS12o)
- In the count box of Tactics and of Strategy the small word stands clear of the dotted line over it. (TC-TS12u)
- Your turn is a proper button on all 18 ideas, on every device: its words on one line with room round them, 44 tall to the tap, and the lesson's words run round it, clear of it. No lesson loses a word or a line to it: on my phone and sideways each is whole as it opens. (Batch 18 B14, 24 Dec 2026: it was 34 by 30 at his size and its two lines touched its edges.) (TC-TS12v, TC-TS12h, TC-TS12t)
### US-R401 Seven more ideas of Strategy end with my turn
*Added in batch 18 (#557, builder seat B14), jobs/strategy-your-turn-seven-more-ideas-2026-12-23 (TS13), on the turn US-R400 made: Kunal's answer A on question 278 at 3:49pm ET, Wed 23 Dec 2026: yes, all 18 ideas end with your turn. The seven: develop and castle early, king safety first, rooks on the seventh rank, the queen stays home early, rooks behind passed pawns, connected passed pawns, and the active king.*
As a player who has just read one of these ideas, I play it on the board against the app, in a position where the idea wins and the plan I would try first does not.
- Each of the seven has a start, one line that says the goal, a hint, and words at the goal; every sentence that says something of the board is so. (TC-TS13a, TC-TS13f)
- Each can be won in more than one way, and every good way is taken; a move that lets it slip is told in one sentence what the other side does now. (TC-TS13b, TC-TS13c, TC-TS13d, TC-TS13e)
- The engine holds the moves the app takes as the best, by a pawn or more over the next, and the other side's answers as good as it has. (TC-TS13g)
- On the screen the turn is the one the first five ideas have: the board and the buttons stand still, the reply comes within a second, a finished idea is ticked and counts once for the day, and leaving in the middle keeps my place. (TC-TS13h, TC-TS13i, TC-TS13j, TC-TS13k, TC-TS13l, TC-TS13m, TC-TS13n, TC-TS13o, TC-TS13p, TC-TS13t)
- Where the goal is to castle, I may tap my king and then my own rook, as on every other board. (TC-TS13x, TC-TS13y)
### US-R402 The last six ideas of Strategy end with my turn
*Added in batch 18 (#557, builder seat B10), jobs/strategy-your-turn-the-last-six-ideas-2026-12-23 (TS14), on the turn US-R400 made: Kunal's answer A on question 278 at 3:49pm ET, Wed 23 Dec 2026: yes, all 18 ideas end with your turn. The six: the center, the bishop pair, doubled pawns, a knight on the rim, good and bad bishops, and space. In a real game they win slowly, so each goal is the first thing the idea wins; doubled pawns (which piece takes back), good and bad bishops (which square for the queen) and space (which pawn move) are one good decision each.*
As a player who has just read one of these ideas, I play it once on the board, in a position where the idea wins something I can see, so that I know what it is good for.
- Each of the six has a start, one line that says the goal ("Win a piece", "Take back, no doubled pawns", "Threaten mate on g7"), a hint, and words at the goal; every sentence that says something of the board is so. (TC-TS14a, TC-TS14f)
- Each can be won in more than one way, and every good way is taken; a move that lets it slip is told in one sentence what the other side does now. (TC-TS14b, TC-TS14c, TC-TS14d, TC-TS14e)
- The engine holds the moves the app takes as the best, by a pawn or more over the next, and the other side's answers as good as it has. (TC-TS14g)
- On the screen the turn is the one the first five ideas have: the board and the buttons stand still, the reply comes within a second, a finished idea is ticked and counts once for the day, and leaving in the middle keeps my place. (TC-TS14h, TC-TS14i, TC-TS14j, TC-TS14k, TC-TS14l, TC-TS14m, TC-TS14n, TC-TS14o, TC-TS14p, TC-TS14t)
### US-R292 What a lesson says is true of the board, and Gambits & Traps has one name
*Added in batch 18 (#557, builder seat B6), jobs/two-lesson-notes-and-one-name-for-gambits-2026-12-23 (LS21): Kunal's answer B on question 267, 23 Dec 2026 (all the app audit's other fixes), from two of its findings (A8-12, A5-13). The Caro-Kann: Classical lesson said "Recapture toward the center." at 3.Nc3, before anything had been taken, and the Marshall Gambit said 9.Bd6 stops castling long, where the bishop covers f8 and stops castling short. Discover's tile read Gambits, and the page it opens and a lesson's count box Gambits & Traps.*
As a player going through a lesson, the note under a move is true of the board I am looking at, and a group of lessons has one name wherever I meet it.
- A note that begins with "Recapture" or "Take" is on a move that takes something, over every note of every lesson. (TC-LS21b)
- A castling side a note names is the side the board allows: a side that will castle still can, and a move said to stop castling hits a square the king would cross. (TC-LS21c)
- The Caro-Kann: Classical says "Defend e4 and develop." at 3.Nc3; the Marshall Gambit says at 9.Bd6 that Black cannot castle short. (TC-LS21f, TC-LS21g)
- Discover's tile, the page it opens and a lesson's count box all say Gambits & Traps, and the tile holds the whole name at every size. (TC-LS21d, TC-LS21e)
### US-R274 Coach's take names the move that really cost the game
*Added in batch 18 (#557, builder seat B12), jobs/coachs-take-picks-the-real-toughest-moment-2026-12-23 (RV53), one of the app audit's bugs he picked on Wed 23 Dec 2026 (finding A8-03): the summary of a lost endgame named 62...h5 "a game-deciding swing", a move the review grades Excellent with Black already winning.*
As a player reading the summary of a reviewed game, the toughest moment Coach's take names is the slip that cost the most, so it is the move worth looking at first.
- It is always a move graded Inaccuracy, Mistake, Blunder or Miss, and of those the one that cost the most winning chances. In a game already won or lost no move is the toughest by the size of its score alone. (TC-RV53)
- That a move let a winning game go, or turned a game into a losing one, is said only where the scores before and after it were that. (TC-RV53; until RV85 the words were "a game-deciding swing")
- A game that ended in stalemate says so first: the move that gave it, and the mate or the win it let go; to the side with no move left, that it was saved. (TC-RV53, TC-RV85i)
- Since RV85 (US-R380) the take opens with that move; a game I won opens with my best moment instead. (TC-RV53, TC-RV85e)
- The words are the same upright and sideways. (TC-RV53)
### US-R379 Coach's take reads the part of the game off the board
*Added in batch 18 (#557, builder seat B12), jobs/coachs-take-reads-the-part-of-the-game-off-the-board-2026-12-23 (RV84), from the second app audit of 23 Dec 2026 (finding B1-11, his "Go" on its clear findings): the take counted moves, so it said "Most trouble came in the endgame" of an attack with queens, rooks and bishops on, and "the middlegame" of a rook and bishop ending that began at move 14.*
*(Since RV85, US-R380, the part of the game is one of the things the take's second line may say my slips had in common, with the count: "Four of your five mistakes and blunders came in the middlegame.")*
As a player reading the coach's words on a review, the part of the game they name is the part my mistakes were really made in, so I know what to study.
- The endgame is a board with six pieces or fewer besides kings and pawns, whatever the move number. Queens off alone is not an endgame. (TC-RV84)
- The opening lasts while both sides are still bringing their pieces out; the middlegame is what lies between. A part that is over does not come back. (TC-RV84)
- When my mistakes are spread over the game no part is named. (TC-RV84)
- The count beside it is right: how many of how many, by the names they are graded. (TC-RV84)
- A game set up from a position is read the same way, from its own board. (TC-RV84)
### US-R380 Coach's take leads with the move that mattered
*Added in batch 18 (#557, builder seat B12), jobs/coachs-take-leads-with-the-move-that-mattered-2026-12-23 (RV85): Kunal's pick A on question 294, 23 Dec 2026 ("Yes: the move and its cost, what your slips had in common, one thing to do"), from the second app audit's finding B1-12 - the take opened "Most of your trouble came in the middlegame" in 23 of 31 of his games, ended with one and the same advice in 9, and the two lines his phone shows stopped before the move that mattered.*
As a player opening the review of my game, the two lines I see first tell me the move that mattered and what it cost; one tap behind them stand what my mistakes had in common and one thing to do about it.
- Closed, the box holds the move and what it cost, whole, in its two lines on my phone: "40.Qf4 lost your queen to ...Bxf4." (TC-RV85b, TC-RV85j, TC-RV85m)
- The move is the one that cost me the most winning chances, and what the take says it cost is what the engine's line shows. (TC-RV85c, TC-RV85d)
- Of a game I won it is my best moment; a move "won the game" only when the review calls it Best, Great or Brilliant. A game I won although the board was not won says so: "You won, but ...". (TC-RV85e)
- "More" shows three things, each on a line of its own, and "less" folds them away. (TC-RV85k)
- What my slips had in common is counted, twice or more, and said only where it is so: the same move of my opponent's left open, with what it takes or hits, the same move of mine passed up, the same kind of loss, or the same part of the game. (TC-RV85f)
- The one thing to do goes with it: a card in Tactics or Strategy, Practice your mistakes, a count on this page, or one habit before each move. It names only what is there. (TC-RV85g)
- Two games in a row are not told the same, no advice comes back more than one time in four, and "a few puzzles a day" is gone. (TC-RV85h)
- Won, lost, drawn, stalemate and pasted games, a game read only part of the way and one from the book alone each read as what they are. (TC-RV85i)
- A move is never parted over two lines: its number, its piece and its square stay together. (TC-RV85l)
- What it says the game did, the game did. A piece is "lost" or "won" only where it was taken on the board; what only the engine's line takes reads "could have lost", "could lose" while the game goes on, and "would have lost" on the last move of a game that is over. When my move takes back, what had just been taken from me is counted with it. (TC-RV85o)
- It knows how a game ended where the board says otherwise: "Drawn by repetition while you were winning.", "You ran out of time while winning." A game still going on is not a clean game yet. (TC-RV85p)
- Of a game of an account I only follow it sends me to no practice cards: nothing of that game is put there. (TC-RV85q)
### US-R277 After a rank up I start the next rank's puzzles with one tap, or stay
*Added in batch 18 (#557, builder seat B13), jobs/the-rank-up-card-offers-the-next-tier-2026-12-23 (PZ12): Kunal's pick A on question 254, 23 Dec 2026, from the app audit's finding A4-01 - "The Rank up card's main button becomes Start Apprentice puzzles (the next tier's name each time) and opens that tier at its first unsolved puzzle; a quieter Stay in Novice under it goes on as today. On the last tier the card keeps Continue." Until then the card said the next rank was ten solves away, its one button was Continue, and Next then served puzzle 11 of the rank I had just finished, which counted for nothing it had promised.*
As a player who has just reached a new rank, I go on to the next rank's puzzles with one tap, or stay where I am.
- The main button names the next rank, Start Apprentice puzzles, and opens that rank at its first puzzle I have not solved. (TC-PZ12b, TC-PZ12c, TC-PZ12d)
- Under it, quieter, Stay in Novice closes the card and leaves me on the puzzle I solved; in Free play it reads Stay in free play. (TC-PZ12b, TC-PZ12e, TC-PZ12f)
- On the last rank there is no next one: the card keeps its one button, Continue. (TC-PZ12g)

### US-R293 A tap on a mark of the review graph opens that mark's own move
*Added in batch 18 (#557, builder seat B8), jobs/graph-tap-goes-to-the-nearest-mark-2026-12-23 (RV59): Kunal's answer B on question 267, 23 Dec 2026 (all 47 of the app audit's other fixes), from its finding A3-01 - a tap on the middle of the red mark of 15...Nxd7 opened 16.Qb8+, because every mark had a round target 24 points across, the marks of two moves in a row stand 10 points apart and the later one lay on top: 3 of the reference game's 11 marks opened the move after them. The graph takes the tap as one surface now (graphTapMark).*
As a player looking at the graph of a reviewed game, I tap a mark and get that move, however close the next mark is.
- A tap on the middle of any mark opens that mark's own move, upright, in the More sheet of a short phone, sideways and on a laptop; a missed Brilliant's hollow ring is a mark too. (TC-RV59c, TC-RV59h)
- Between two marks closer than 24 points the tap goes to the nearer one. (TC-RV59a, TC-RV59d)
- Away from every mark it goes to the move under my finger, read where the finger came up and not where the browser moved the tap to, and drawing a finger along the graph changes no move, as before. (TC-RV59e, TC-RV59f)
- With a keyboard or a screen reader each mark is still a button named by its grade and move, and opens its own move. (TC-RV59g)
### US-R294 The drill's words fit one card, and a solved card keeps an even row of buttons
*Added in batch 18 (#557, builder seat B8), jobs/drill-words-for-one-card-and-an-even-button-row-2026-12-23 (DR8): Kunal's answer B on question 267, 23 Dec 2026, from two findings of the app audit - A4-08 (a run of one Brilliant began at "Practice these 1" and ended "That's all 1 brilliant moves: you found 0 of 1." behind a party popper, in the green of a win) and A4-09 (after a solve the drill's row was Analyze, Reset, a hole 100 points wide, Flip). The words are one function (drillEndTxt); in the row Analyze takes Hint's place, Show and Reset keep theirs.*
As a player practising one card, I read words written for one card, and I am only congratulated when I found something.
- The button reads "Practice this one"; for more cards it counts them. (TC-DR8b)
- The end of a run of one card says "That was the only card: you found it." or "That was the only card: not this time."; on a short phone "Only card: you found it". (TC-DR8a, TC-DR8c, TC-DR8d)
- The party popper and the green card come only when at least one card was found. (TC-DR8a, TC-DR8c)
- After a solve the row keeps four filled places where they were - Analyze, Show switched off, Reset, Flip - upright, sideways and on a laptop; with the bubble closed Show is the eye that opens the explanation again. (TC-DR8f, TC-DR8g)
- On a card that ends in mate the play button is in Show's place, and the place is never empty while the line is worked out. (TC-DR8h)
- The board does not move, and the end card covers no part of it. (TC-DR8e, TC-DR8j)
### US-R295 The review's wait line counts moves, a long name stays on the screen, and the engine's line has the right move numbers
*Added in batch 18 (#557, builder seat B8), jobs/review-wait-line-long-names-and-engine-line-numbers-2026-12-23 (RV62): Kunal's answer B on question 267, 23 Dec 2026, from three findings of the app audit - A3-06 (a 17-move game read "Analyzing move 1 of 33", and every length was promised "about 20 seconds in all"), A3-07 (a 40-letter name with no space ran 200 points past the summary's right edge with no dots) and A8-10 (at 18...Bb7+ of a drawn game the engine's line read "17. Kb5", because the same position after 16...Bb7+ had been looked at first).*
As a player reading a review, the numbers and names I am shown are the ones of my game.
- While a review runs the line counts moves, "Analyzing move 9 of 17", and its first promise of time goes by the game's length until the app has measured its own pace. (TC-RV62a, TC-RV62b, TC-RV62c)
- On the summary each player's name is on one line, cut with dots where it does not fit, with the result beside it; two ordinary names read as they did. (TC-RV62d, TC-RV62e, TC-RV62f)
- The engine's line and the best three lines are numbered from the move on the board, also where the same position came up earlier in the game. (TC-RV62g, TC-RV62h, TC-RV62i)
### US-R318 Practice mistakes is on Review from the first day
*Added in batch 18 (#557, builder seat B8), jobs/practice-your-mistakes-shows-before-the-first-mistake-2026-12-23 (DR10), from the app audit's A4-10; put in the batch on 23 Dec 2026. Review had no Practice your mistakes row until a review saved a card, and it vanished again after the last one was fixed. Called Practice mistakes since his answer to question 309 (24 Dec 2026).*
As a player on Review, I always see where the moves I missed go, also before I have any and after I have fixed them all.
- With no card yet the card stands in its place, faded, and says "None yet"; a tap says "Review a game and the moves you missed land here." and opens nothing. (TC-DR10a, TC-DR10b)
- After the last one is fixed it says "All fixed"; a tap says "All fixed. Review another game to add more." (TC-DR10e)
- While the ones I fixed wait for their day it says "None due today", and a tap says when the next one comes back. (TC-DR10f)
- With cards to practise it is as it was: the count, and a tap opens the drill. (TC-DR10d)
- It never comes and goes, so nothing under it moves. (TC-DR10c)
### US-R409 On an iPad held sideways and a computer, a review fills the screen and covers nothing
*Added in batch 18 (#557, builder seats B20 and B7), jobs/review-on-ipad-sideways-and-computer-2026-12-23 (LY40), his answer A on question 285 of Wed 23 Dec 2026 ("yes, the graph and the key moments fill the summary, and the bubble gets its own place"), on the picture the Desk holds for that question. More than half of the summary was empty; on the moves the white bubble covered the other player's name and the three best moves, and the moves stood on the page twice.*
As a player reading a review on an iPad held sideways or at a computer, I see the whole game at once and nothing hides anything.
- Under the summary's table stand the game's graph and its key moments: a move, its grade and one short sentence, as many as fit, with the count of all of them. (TC-LY40a, TC-LY40b, TC-LY40c, TC-LY40d)
- A tap on a key moment, or on the graph, opens that move; a tap on the count opens the list of all of them. (TC-LY40d, TC-LY40e, TC-LY40f)
- On an iPad held upright the same stands below today's summary, and a tap on the count opens the rest of the moves there. (TC-LY40b, TC-LY40d, TC-LY40e) [batch 18, B46: the second reader's finding 14]
- On the moves the white bubble has a place of its own under the other player's bar, on every move of the game. It covers neither the bar nor the three best moves, and as I step nothing moves. (TC-LY40g, TC-LY40k)
- A sentence too long for its place scrolls in it, and shows that it goes on. (TC-LY40h)
- Its tail is one short point toward the move's square; no line runs beside the board. (TC-LY40i)
- The moves are written once, in the list. (TC-LY40j)
- The last row ends 12 over the edge. (TC-LY40l)
- When I close the bubble it folds to one line with the move, which opens it again. (TC-LY40m)
- With a keyboard the left and right arrows are Previous and Next on the moves. On the analysis board, and with a sheet open, they leave the game and the moves I tried as they are. (TC-LY40p) [batch 18, B46: the second reader's finding 9]
- On my phone, held either way, nothing changes: sideways the bubble opens over the three best moves, as I picked. (TC-LY40n)

### US-R337 The summary of my own game fits my screen, and says what it has to say once
*Added in batch 18 (#557, builder seat B8), jobs/the-summary-of-his-own-games-fits-as-the-others-do-2026-12-23 (RV69): the final read of batch 18, 23 Dec 2026. When the app knew which side I played, which is every game of my own, the summary drew one box more between the names and the grades: on my phone held sideways the Skills row and its two buttons fell under the screen's foot, and upright I saw four whole grade rows and not the six I had picked. Every test and every picture had read a pasted game, which has no side.*
As a player opening the review of a game I played, I see the same summary as for any other game, with nothing pushed off the screen, and the coach says in one place what it saw.
- Held sideways the whole summary, down to Skills and the two buttons beside it, is on one screen with nothing to scroll, won or lost, as White or as Black. (TC-RV69b, TC-R557st6)
- Upright six whole grade rows stand on my first screen, as for any other game. (TC-RV69f, TC-RV69g, TC-R557su4)
- Coach's take opens with what matters most: the move that mattered and what it cost, or my best moment in a game I won (since RV85, US-R380). The rest is behind "more", and nothing is said twice. (TC-RV69c, TC-R251b)
- The way to that move is one tap: the take names the count to tap, and the count goes there. (TC-RV69d, TC-R251c)
### US-R399 I can send a move, or a whole review, to a friend as a picture
*Added in batch 18 (#557, builder seat B20), jobs/share-a-move-or-a-review-as-a-picture-2026-12-23 (RV80), his answer A on question 280 of Wed 23 Dec 2026 ("both: one move, or the whole review with both accuracies"), on the picture the Desk holds for that question. Share sent the app's address and nothing else. The picture is drawn on the phone, 1080 by 1350; nothing is uploaded and nothing is fetched to make it.*
As a player looking at a review, I can send the move I am on, or the whole review, to a friend as one picture, and my name is not in it unless I put it there.
- In Review's More sheet, Share a picture stands beside Copy this game, and More still fits my phone with nothing to scroll. It opens a sheet with Share this move, Share the whole review and a switch Add names. Every button is 44 or more tall, every word 12 or more, and the board does not move. (TC-RV80b, TC-RV80c)
- A tap makes the picture at once and opens my phone's share list with it, as a file, with the app's name, its address and the move in words. Nothing is sent or fetched while it is made. (TC-RV80e, TC-RV80f)
- A move's picture says the grade and the move, then the review's own line about it, with "White" or "Black" for the side and never "You". Under it is the board as it is on my screen: my way round, my colours and my pieces, the move's two squares marked, the square it went to framed with the grade's sign, a king in check on red. (TC-RV80g, TC-RV80h, TC-RV80i)
- It reads whole whatever the move: a mate, Black's move, a promotion, the longest line the review can say, the longest move there can be. Nothing in a picture is smaller than 12 points when the picture is as wide as my phone. (TC-RV80a, TC-RV80k, TC-RV80p)
- The whole review's picture has the result in figures and words, the opening, both accuracies, the graph from White's side whoever I was, and each grade's count for both sides. (TC-RV80l)
- When the app could read a game only part of the way, the picture says so where the result would stand: "Not read past move 4". (TC-RV80s) [batch 18, B46: the second reader's finding 15]
- Add names is off every time the sheet opens. Off, no player's name is in the picture, in the file's name or in the words that go with it; on, both names are in the picture, whole. (TC-RV80d, TC-RV80j)
- At the foot are the app's icon, the app's name as the app's settings have it when the picture is made, written as text, and "Review your own games, free". (TC-RV80g, TC-RV80n)
- Where a browser cannot share a file the picture is saved instead, and one line says so. If the share list does not open, one line says so and my next tap saves the picture; if I close the list myself, nothing happens. (TC-RV80m)
- With the symbol pieces the picture's board is drawn in those signs, and the picture is the same one at every screen size, upright or sideways. (TC-RV80o, TC-RV80q)
### US-R435 A friend who taps my shared picture's link sees the game at once
*Added in batch 18 (#557, helper B32), jobs/a-shared-game-opens-with-one-tap-2026-12-24 (RV86), his answer A on question 319 of Thu 24 Dec 2026 ("yes, as drawn"), on the picture the Desk holds for that question. A shared picture went out with the app's plain address, so the friend who tapped it landed on Home. The moves travel in the link now, about one letter each, behind the #, which no browser sends to a server.*
As a player who shares a move or a review, I send a link that opens the game itself; as the friend who gets it, I see the game with one tap, with no account and nothing to install.
- The share sheet ends in "The link that goes with it opens this game. Nothing is uploaded." With one move the link opens the game at that move, my way round; with the whole review it opens at the start. (TC-RV86g, TC-RV86h)
- No name is in the link unless I switched Add names on for this picture. (TC-RV86e, TC-RV86g)
- My friend sees the game on Review's own moves screen: the board as it was on mine, the grade on the move, a white bubble "A friend sent you this move." with one line on what the move did, and "Review the whole game". (TC-RV86i)
- On that board a gold arrow shows the best answer of the other side, as in Review. It goes when my friend walks on and is there again at the move I sent. (TC-RV86q)
- If the phone loads the page again while the game is up, as an iPhone does when my friend comes back from the chat, the game is still there. (TC-RV86i)
- The arrows go through the whole game. The other moves have no grade, because nobody has reviewed the game on that phone, and away from the move that was sent the bubble names it. Nothing jumps. (TC-RV86j)
- The board is as large as the screen allows, the sentence stands whole in its bubble, no word is cut or under 12 points and every button takes a tap of 44, on his phone, on a small, a short and a tall one, sideways and on an iPad. (TC-RV86k)
- Nobody but the two of them has the game: it goes to no server, and no error report holds it. (TC-RV86l)
- Looking changes nothing of my friend's own: no account, no saved game, no streak. Back leads to Home and the address is clean again. A game, a drill or a lesson that was under way is still there. (TC-RV86n, TC-RV86o)
- "Review the whole game" runs the review on that phone, and from then on the game is a pasted game in Your games, which can be removed there. (TC-RV86o)
- A link that is cut or damaged says so in one line and opens Home, and nothing on the phone has changed. (TC-RV86d, TC-RV86m)
- A link sent today opens in five years: the way the moves are written is fixed, and links of the first day are kept and opened again on every test. (TC-RV86a, TC-RV86b, TC-RV86c)
### US-R406 On an iPad held upright every screen with a board looks the same
*Added in batch 18 (#557, builder seat B20), jobs/ipad-upright-one-rule-for-the-screens-with-a-board-2026-12-23 (LY37), his answer A on question 282 of Wed 23 Dec 2026 ("yes, one rule for every screen with a board on an upright iPad"), on the picture the Desk holds for that question. Each screen had its own widths: Puzzles' card and buttons were 440 wide under a board of 820, Tactics' task stood at the top of an empty box, and Review had Back and More in the opponent's bar and its board at 78, where every other board starts at 226.*
As a player with an iPad held upright, I find the board, the card and the buttons in the same place on every screen.
- Lessons and practice, Tactics, Strategy, Puzzles, the mistakes and Brilliant drills, games, Pass & Play, online games, Review and its analysis board all follow it, on every iPad from the smallest to the largest. (TC-LY37a)
- The buttons under the board are as wide as the board and 52 tall; where a smaller iPad has less room they are as tall as it leaves them, never under 44, and the last row is whole over the foot of the screen. (TC-LY37b, TC-LY37c)
- The task card or the white bubble is as wide as the board and rests on it. (TC-LY37d)
- The board starts at one height and has one size on all of them, as large as the screen lets it be, and nothing scrolls. (TC-LY37e, TC-LY37k)
- What I read is 17 to 20 points; every other word is 13 or more. (TC-LY37f)
- In a game the names stand in the middle of their bars. (TC-LY37g)
- The board's letters have one color and its pieces one size everywhere. (TC-LY37h)
- Review has its own top row, with Back, its title, More and the menu, and its sentence opens in the white bubble over the board. (TC-LY37i)
- On my phone nothing changes. (TC-LY37j)
- On every iPad, the 13-inch one too, and each time I turn it, the page comes to rest at once and the board lies on nothing. (TC-LY37m, TC-LY37n)
- While the app says something in the white bubble - a hint, what my move was, the solved line - the task stands over it, under the top row, and I can read both; the board does not move. On the shortest iPads the board has most of that room: a hint leaves the task to be read there, a long line may lie on it until I close it. (TC-LY37o)
- With the engine on, its best line on the analysis board and the three best moves in Review can be read on every iPad. On the two shortest they stand over the other player's bar while the engine is on, and the board does not move. (TC-LY37p)
- Look twice, 3 minutes, In your head, the great games and the wins that got away, which came on 24 December, keep the same rule. (TC-LY37q)
- On the two shorter iPads (810 by 1080 and 768 by 1024) the card of Tactics and Strategy has no room for the row with their two names, so the two stand in the top row in place of the title, the one I am in lit, at the same place on both pages. Every lesson, goal and task of Strategy's 18 ideas can be read whole there, in words of 15 to 18 points, in the browser and from the Home Screen, and the board stands where it stood. (TC-TS12w, TC-TS13w, TC-TS14w; his answer A on question 324, Thu 24 Dec 2026)
- In Safari, whose bars take about 70 points more of these two iPads, the count with its arrows stands in the top row, and the two names stand there beside it, left of it. Every lesson, goal and task of the 18 ideas can be read whole there too, and the board stands where it stood. (TC-TS12x, TC-TS13v, TC-TS14x; question 48, answered on 24 Dec 2026: take it as drawn)
### US-R408 On an iPad held sideways and on a computer every board has the same right column
*Added in batch 18 (#557, builder seat B20), jobs/ipad-sideways-and-computer-one-right-column-2026-12-23 (LY39), his answer A on question 284 of Wed 23 Dec 2026 ("yes, one right column on every screen with a board, with a full list of moves in games and Review"), on the picture the Desk holds for that question. Puzzles still had its old word buttons there, a game's graph filled the column and its moves had one line, and the last row touched the edge of the window.*
As a player with an iPad held sideways, or at a computer, I find the title, the task and the buttons in the same place beside every board.
- The title line is 8 from the top: the way back at the left, the title in the middle, the menu at the right, on one line on every screen. (TC-LY39a, TC-LY39b)
- Under it stands the task card, the white bubble or the other player's bar, as wide as the column. (TC-LY39c)
- At the foot are the two rows my phone has, the icons and then Previous, the count and Next, 50 tall, and the last one ends 12 over the edge. A game, Review, 3 minutes and In your head have one row; Look twice has its count there, under its two answers. (TC-LY39d)
- Puzzles and the drills have the icons, no buttons with words. (TC-LY39e)
- What I read is 17 to 20 points; every other word is 13 or more. (TC-LY39f)
- In a game the graph is smaller and the moves are a list in two columns. It scrolls by itself so the move on the board is always in sight, also in a game of 60 moves; a tap on a move shows the board after it, and Live brings me back. (TC-LY39g, TC-LY39h, TC-LY39i)
- The board is as large as the page lets it be, also when I open the app from its icon: then it starts under the clock and nothing of it is cut. The page does not scroll, and on a wide computer window the column takes the width it has, up to 520. (TC-LY39j, TC-LY39n)
- New game has two halves: the opponents at the left; White or Black, Coach mode and Time at the right. Both start and end on one line. (TC-LY39k)
- Home's small pieces are drawn whole for as long as I can see them. (TC-LY39l)
- Each player's name is whole in its bar, also beside a clock: where the column is narrow the pieces taken stand under the name, as on a phone held sideways. (TC-LY39o)
- On my phone, held either way, nothing changes. (TC-LY39m)
### US-R348 Ten sentences of a review say what is true
*Added in batch 18 (#557, builder seat B4), jobs/eleven-sentences-of-a-review-say-what-is-true-2026-12-23 (RV74): findings RW5, RW7, RW8, RW10, RW11 and RW13 to RW17 of the batch's last read, 23 Dec 2026, each found at one move of a game or in a made position. The eleventh, "is where it turned" with nothing tested, left with the summary's second box (US-R337).*
As a player reading a review, what it says is true also in the rare positions.
- Coach's take sends me to Practice mistakes only for moves that are kept there. (TC-RV74a)
- In a game still being played, a swap at its last move is called a swap, not a piece won. (TC-RV74b)
- A Brilliant card of mine as Black says how I stand from my own side, and carries no number that could differ from the bar's (no number at all since US-R355), cards I already have too. (TC-RV74c)
- "The only good move" is said where there was no other; where a second move still wins it is "The best move by far". (TC-RV74d, TC-RV58k)
- In a game from a set-up position or a photo the trouble is laid to the right part of the game, and the graph's marks carry the game's own move numbers. (TC-RV74e, TC-RV74j)
- The mistakes drill lays a pawn won en passant to that capture, and a knight lost for a pawn is called that. (TC-RV74f)
- A slip that loses a piece to a fork names the piece. (TC-RV74g)
- When my only move takes the checking pawn en passant, it says so. (TC-RV74h)
- A slip that passed up much more than it loses, a queen for a knight, says that first. (TC-RV74k, TC-R209p)
- When a review stops half way, it says that the moves already checked are kept, and they are. (TC-RV74i)
### US-R319 What Puzzles tells me is so
*Added in batch 18 (#557, builder seat B8), jobs/puzzle-words-hint-wrong-move-shown-finish-and-journey-end-2026-12-23 (PZ19), from the app audit's A8-09, A8-14, A4-13 and A4-14; put in the batch on 23 Dec 2026.*
As a player working through the puzzles, I can trust each thing the screen tells me: the hint, the reason a move was wrong, whether I solved it, and what is next.
- A hint tells me to look after a piece only when the answer does. When the answer is a check, takes something or gets me out of check, the hint says that. (TC-PZ19b, TC-PZ19c, TC-PZ15e)
- When my wrong capture is taken back by the same kind of piece, the line says which one: "Bxd4 hangs the bishop: the bishop on a7 takes back." (TC-PZ19e, TC-PZ19f)
- A puzzle I finished after Show does not look like one I solved: it is blue, its count stays white, and no confetti falls. A card of the mistakes drill too. (TC-PZ19h, TC-PZ19j)
- When I have solved all 890, the Journey offers "Practice again" and opens Free play. With one left anywhere, "Solve the next puzzle" opens that one. (TC-PZ19l, TC-PZ19m, TC-PZ19n)
### US-R354 Show me plays the brilliant move I missed where I can see it, at once, and leaves the board as it was
*Added in batch 18 (#557, builder seat B4), jobs/show-me-plays-where-he-can-see-it-and-leaves-nothing-behind-2026-12-23 (RV76): run question q27, item 8, the orchestrator's answer A of 23 Dec 2026. Show me played the line behind the sheet of words, waited a second for a search of its own although the review holds the line, and left the best move's green arrow on the board, there and on every later move.*
As a player looking at a move where I missed a brilliant one, a tap on Show me shows me how it goes.
- The line plays on the open board; the words stand in the bubble under it, or beside it when I hold the phone sideways. (TC-RV76a)
- It is the line the review already has, and it starts at once. A review from before the lines were kept asks the engine first. (TC-RV76b, TC-RV76e)
- When it has played, or when I go on to another move in the middle, my game's position is back and no arrow is left; the row under the move still names the line. (TC-RV76c, TC-RV76d)
- What Best or Play it out shows me - the green arrow, the engine's line - is for that move: on the next one, and in the next game I open, it is gone. What I switch on in More stays until I switch it off. (TC-RV76g, TC-RV76h, TC-RV83f) [batch 18, B46: the second reader's finding 2]
- When a best move's line closes, by its cross or by something I open over it, the board is my game's again. (TC-RV76f, TC-RV83g) [batch 18, B46: the second reader's finding 1]
- When I leave the moves while the game plays by itself, it stops, and no move is heard behind another screen. A Brilliant's own sound comes once each time I come to the move. (TC-RV76i, TC-RV76j) [batch 18, B46: the second reader's finding 8 and 17]
- The review's analysis board is as I left it when I come back from a game I played from there, or from any other screen. (TC-RV76k) [batch 18, B46]
### US-R368 A tap on a grade tells me what it means
*Added in batch 18 (#557, builder seat B8), jobs/each-grade-explains-itself-on-a-tap-2026-12-23 (RV77), from the second app audit of 23 Dec 2026 (docs/app-audit-2-words, finding B4-01, checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. The summary of every review listed ten grades and nothing said what one meant.*
As a player reading a review, I tap a word I do not know and read one plain line about it.
- On the summary each of the ten names opens its line in the white bubble, upright and sideways, on a phone, an iPad and a computer. The dots under a name say it can be tapped. (TC-RV77h)
- Each line is true of the way the app grades: a Blunder threw away a quarter or more of the chances to win, or let the other side force mate; a Miss comes only after a slip of the other side; Great is the engine's choice where every other move was clearly worse, not the only good one. (TC-RV77b, TC-RV77c, TC-RV77d, TC-RV77e, TC-RV77f, TC-RV77g)
- Under Best stands the line for Forced, the only legal move, which no count holds. (TC-RV77c, TC-RV77h)
- A name answers in a square of 44, nothing on the summary moves, and the counts keep their own tap. (TC-RV77i, TC-RV77j, TC-RV77k)
- In the games list a small ? beside Your games explains the four marks on a card: !!, the star, ! and ??. (TC-RV77l)
### US-R369 My first visit to Game review tells me what it does
*Added in batch 18 (#557, builder seat B8), jobs/the-first-visit-to-review-says-what-it-does-2026-12-23 (RV78), from the second app audit of 23 Dec 2026 (docs/app-audit-2-words, finding B4-06, checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. A new player saw boxes and icons over an empty half of the screen, 395 points on his phone, and not one sentence.*
As a player who opens Review for the first time, I read what a review shows me and how I get my first one.
- Until my first game is there, three lines stand in the room under the boxes: "See where your games turned, move by move.", "Play the computer, then tap the magnifier when the game ends." and "Or type your Chess.com or Lichess name above." (TC-RV78a)
- On his phone they fill that room down to the tab bar: nothing scrolls, and no empty band is over 60 points (US-INV-06). (TC-RV78b)
- They go with the first game and do not come back; a player with games never sees them. (TC-RV78e, TC-RV78f)
- The boxes say Chess.com, Username and Paste a game, whole. (TC-RV78c)
- The ? names Chess.com and Lichess and says that a PGN is a game's moves written as text. (TC-RV78d)
### US-R370 The reason for a slip is true and says what it cost
*Added in batch 18 (#557, builder seat B4), jobs/the-reason-for-a-slip-is-true-and-says-what-it-cost-2026-12-23 (RV81): the second app audit's B1-01, B1-02, B1-05, B1-09 and B1-13 of 23 Dec 2026, read over 31 of his games (1,966 sentences) and each repeated by a second reader. A blunder that lost the queen read "Nothing is lost at once"; one threat sentence in three named the wrong piece or a threat that is simply taken; a Miss never said what was missed; the worst blunders read "A blunder." and nothing more; a capture was set against a better capture with no word on why.*
As a player reading the review of a game, the sentence on a mistake tells me what the mistake cost, and what it says is on the board.
- A Mistake, a Miss or a Blunder never says that nothing is lost, or that there is nothing to win. Where the app can name no reason it names the best reply, on my slips and on my opponent's, with what that reply takes, trades, pins or attacks, and what the slip came to: "A mistake. Your opponent's best reply is 8.Bxf6: it takes your knight and you take back, and they are clearly better." A loss that comes behind a quiet reply is named with its moves: "Your opponent could win a queen for a rook: ...Ba6 15.Qd2 Rxd2 16.Kxd2." A small slip may still say that nothing is lost at once. (TC-RV81b, TC-RV81c, TC-RV81j)
- A threat is named only when the best answer does not simply take the piece that threatens, and the piece it is said to win is the piece the threatening move takes: "...Qe2, threatening 31...Qxf3, which wins your knight", "which wins their queen for a rook"; where the line gives as much back it only says what the move takes. (TC-RV81d)
- A Miss opens with the move I missed and what it wins or does: "You missed 10.Nxf5, which wins their bishop.", "You missed 13.Nd4: it attacks their queen on c6.", "You missed a mate in three that starts 18...Rxd4 with check." My opponent's reply is behind the more tap. An opponent's Miss that gave the whole lead away says "and let the win go". What a move is said to win is what the engine's line leaves at its end, like for like taken away: a bishop that takes a knight, is taken, and wins two pawns after it wins two pawns. A better move that wins something, or is worth a pawn and a half, is never called the steadier move. (TC-RV81e)
- No Mistake, Miss or Blunder is a verdict and nothing more: a forced mate or an engine line too long for the card says "It allows a forced mate in five, starting ...hxg3 with check." and the whole line is behind the more tap. (TC-RV81f)
- When the move I played took something and a better capture was there, the two are set side by side: what I took, what the reply takes, and the count of the pieces. When both take the same piece, or a piece of the same kind, that is said in one line: "Taking your rook with the queen was better: 14.Qxf3.", "Taking the other rook was better: 21...Qxb6." (TC-RV81g)
- When the best reply attacks a piece that can be won, the sentence names that piece ("27.Rfd1, attacking your queen on d3"), and two pieces attacked at once are both named. A quiet threat is named only where I can see what it attacks. A pin is one the move itself makes, and an open file is a reason only while most files are closed. (TC-RV81c, TC-RV81d, TC-RV81k)
- When my opponent's small slip attacks a piece of mine, I am told that and my best reply, and not that there is nothing to win. (TC-RV81c)
- The words are plain: a pawn won is "a pawn", a knight and a bishop taken for a bishop is "a piece", and the cost reads "This move cost about 5.3 pawns by the engine's count." (TC-RV81j, TC-RV81k)
- When I pass up a move whose threat was named on the slip before it, my Miss names that threat too: "You missed 29...Rad8, threatening 30...Rd2 with check, which wins a queen for a rook." (TC-RV81m)
- A small slip whose best reply takes a man for good says what it takes, "in return" where my move had taken as much, and never that nothing is lost at once. On the last move of a game still going on it names the best reply too, and is not its verdict alone. (TC-RV81o, TC-RV81r)
- A piece that is taken back for as much is not called lost, castling is called castling, and where I took a piece the wrong way my Miss says so: "You missed 22.axb7 with check, taking their rook with the pawn." (TC-RV81p, TC-RV81q, TC-RV81t)
- In the rows of the summary on an iPad and a computer the sentence gives the reason, not the verdict alone. (TC-RV81s)
- No grade changes, every sentence fits its place, and no sentence says a thing the test cannot check. (TC-RV81h, TC-RV81i, TC-RV81k)
### US-R371 The reason for a good move says what it does
*Added in batch 18 (#557, builder seat B4), jobs/the-reason-for-a-good-move-says-what-it-does-2026-12-23 (RV82), from the second app audit of 23 Dec 2026 (docs/app-audit-2-review, findings B1-03, B1-06, B1-07, B1-08 and B1-10, each checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. Over 31 of his games no good move was ever called a fork, though the summaries counted 115; a move that took the queen read "The only good move. If 41.exf4, a5."; and a check was said to back up a pawn.*
As a player reading the review of a move I played well, I am told the main thing it did, first.
- A fork that wins something is called one, with both pieces and what I get: "It forks their king on g6 and queen on f7 with check, and wins a queen for a knight." (TC-RV82c, TC-RV82l)
- "So it has to move" is said only of a piece that really has to: not in check, not pinned, and moved by the best answer. (TC-RV82b)
- A check is called a check, with what it does: "It gives check, and their king has to go to e7." (TC-RV82d)
- What the move takes comes first, also in a Great move, and "If they take, ..." follows only when that line ends in a capture, a check or mate. (TC-RV82e)
- When the sentence on the slip before named what this move threatens or attacks, the move itself says it too: "It threatens 23.Rxh3, which wins their queen.", "It attacks your queen on d3 and knight on f3 at once". A swap on two squares is called one: "It takes their queen in return." (TC-RV82f, TC-RV82l)
- No filler: nothing "backs up" a piece that was in no danger, the bishop comes out before the queen, and a move that clears the way to castle says that. The one that guards is the one named: "backs up" is the piece that moved, and where it opened a line for another it reads "lets your queen guard your pawn on g2". (TC-RV82g)
- With nothing better to say, a move that answers a check says so ("It takes your king out of check.") and a knight that comes to the middle says that ("It puts a knight in the center."). With nothing to say at all, the sentence stops after the verdict. (TC-RV82g)
- "The only good move" is said when it is the only one; else "The best move by far" or "A great move". (TC-RV82h)
- My grades stay as they were. (TC-RV82i)
### US-R355 A brilliant card says what the sacrifice wins
*Added in batch 18 (#557, builder seat B6), jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23 (BR15): run question q27, item 9, the orchestrator's answer A of 23 Dec 2026. 32 of his 33 missed cards ended on the same words, "and the position still read +1.2 for you. Hard to see, and it holds." The review already holds the engine's line for each of them; the approved sentences are in claude/agents/br15/list.md.*
As a player practising my brilliant moves, the ones I missed and the ones I played, I read what the sacrifice wins in that position.
- The card names it from the line the review found: a mate with its moves, the piece back and what comes with it, what I win for what, the pawns I get, a king left open. Every man it names is one the line takes. (TC-BR15a, TC-BR15d, TC-BR15e, TC-BR15g, TC-BR15h, TC-BR15i)
- Where the line shows none of these, it says how I stand, in words: I am winning, I keep a clear edge, I hold, I stay in the game. No card carries the engine's number, and none says "Hard to see". (TC-BR15b, TC-BR15i, TC-BR15k)
- When the other side does best to leave the piece alone, it says so. (TC-BR15f)
- Solved, the card plays that line on the board at once, a long mate too, with no wait for the engine. (TC-BR15h, TC-BR15s, TC-BR15t)
- A card I had before loses the old number and ending. It gets its new words and its line when Review goes through my stored reviews, once, or when I open that game again; on two phones the copy that has them stands. (TC-BR15n, TC-BR15p, TC-BR15v, TC-BR15x)
- A followed player's card says the same of him, by name. (TC-BR15m, TC-BR15o)
### US-R372 A sentence in a review never carries a line from the game I looked at before
*Added in batch 18 (#557, builder seat B4), jobs/a-review-line-never-comes-from-the-game-before-2026-12-23 (RV83): the second app audit's B1-04 of 23 Dec 2026, confirmed by its second reader with two of his games (k127 at 22.Rh4, then k183 at 22.Ne5: "If ...Qxh4, 23.gxh4", with nothing on h4). The second sentence of a Great or Brilliant move was kept by the place of the move in the list and read for whatever game was open.*
As a player who opens one review after another, every sentence is about the game on the board.
- After a game whose great move had a line "If they take, this follows", the next game I open shows nothing of that line at the same move: when I step to it from the start, when I jump to it, and when I swipe to it from another game in progress. (TC-RV83b, TC-RV83c, TC-RV83e)
- The first game has its own line again when I go back to it. (TC-RV83d)
- Nor do the words of a line I had played out go with me into the next game. (TC-RV83h) [batch 18, B46: the second reader's finding 2]
- Two games are one game only when they are the same moves from the same start, whatever the names and the number of moves. (TC-RV83a)
### US-R349 The same missed chance is asked once, however old the cards are
*Added in batch 18 (#557, builder seat B8), jobs/older-mistake-cards-of-one-chance-become-one-2026-12-23 (DR11), from the final read of batch 18: "Mistake cards saved before build 549 carry no move number, so three cards of the same missed chance stay three." One card for a chance is his pick (Desk 225 A, one card per chance, gate 386). In his 40 recorded games eight chances stay open for two or three of his moves.*
As a player whose phone holds mistakes from before November 2026, I meet a missed chance once in Practice mistakes, not once for every move it was there.
- Three cards of one chance become one card, the first one, and the card says "This was there for 3 moves in a row." (TC-DR11b, TC-DR11c, TC-DR11e, TC-DR11i, TC-DR11j)
- Two chances of one game stay two cards. (TC-DR11d)
- Cards that carry a number are read as they were. (TC-DR11f, TC-DR11g)
- A full list of old cards does not hold up the app's start. (TC-DR11h)
### US-R381 My trouble spots are found in my own games
*Added in batch 18 (#557, builder seat B13), jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23 (DR12), his idea of 4:20pm ET on 23 Dec 2026 on question 293, answered A at 4:42pm: "This is the kind of thing we should bring up and ask people to kind of practice these lines since we can actually see where they are struggling." Its door is the third of three boxes over my games on Review's first page, his answer to question 309 at 11:40am ET on 24 Dec 2026: "B, and you can remove the word your because it's there in all 3 boxes, and that will give you some space for a picture or something, or maybe just make the boxes smaller." (the question: claude/agents/shots/557-DR12-door-question.png; built: claude/agents/shots/557-DR12-three-boxes.png). What to do about a spot is US-R382, and what came of it US-R383.*
As a player with games in the app, I am shown where I lose most in my own games, and where each of those games slips.
- Over my games on Review stand three boxes of one size, each with its picture, its name and one short count: Practice mistakes ("3 due"), Brilliant moves ("12 found", or "50 famous" while none is mine) and Trouble spots ("3 found", or "2 due" while positions I practiced are back). The whole box is the button. The third count comes when my games have been looked through, and nothing moves when it does; the row is 8 points lower than the two boxes before, and those points are the games'. At 320 wide the pictures go and the names stay whole. (TC-DR12w, TC-DR12x, TC-DR12y, TC-DR14p)
- The page Trouble spots names at most three, the worst first: a set-up, an opening or a position that came in six games of mine or more, with a result at least 15 in 100 under what I usually score with that color, or where I am a pawn or more behind after 10 moves. Whatever the order of moves, a Colle is a Colle, and the same games never fill two spots. A whole repertoire, more than a quarter of my games with that color, is no spot: the line in it that goes wrong is. (TC-DR12i, TC-DR12j, TC-DR12l, TC-DR12q)
- Each spot says its name, my color, how many I won, drew and lost, and one line: behind after 10 moves; fine after 10 and behind after 20; and the move I miss most, or the miss that costs me most, when I missed the same best move by 0.7 of a pawn or more in three games or more. A move that makes the game my opening is never called a miss, unless a free man stood to be taken. Where one early move of the other side makes the spot, as 1...e5 against my Colle, my next move counts already. (TC-DR12o, TC-DR12q)
- Only my own games count. Those of an account I was asked about and have not answered for wait until I say that it is mine, as they do for Practice mistakes and Brilliant moves. A game of another kind than chess, King of the Hill for one, is in no count. (TC-DR12q, TC-DR12z)
- No figure is a guess: a tap shows the games behind it, what was read of each, and one more tap opens a game's review. (TC-DR12s)
- With fewer than six games of anything the page says so and shows no spot. (TC-DR12m, TC-DR12r)
- Each game is read once. The reading never runs while I play, practice or review, and never before I have opened the page. (TC-DR12k, TC-DR12n, TC-DR12t)
- As the developer, every page that counts my games asks one question: how many I won, drew and lost with a color, in an opening by its name, with a set-up whatever the order of moves, from an exact position, or against one early move of the other side. Every figure names the games behind it, newest first. (TC-DR12a, TC-DR12b, TC-DR12c, TC-DR12d, TC-DR12e, TC-DR12f, TC-DR12g)
- As the developer, a game is played out once, a few at a time, so no page waits for it. (TC-DR12h)
### US-R422 My games are counted the same everywhere
*Added in batch 18 (#557, builder seat B11), jobs/from-your-games-names-an-opening-however-its-moves-came-2026-12-24 (DR17), found by the build on 24 Dec 2026 while it built LS40: the Train page did not know a Colle with an early c3.*
As a player whose games are in the app, I read one number for an opening, wherever I look.
- From your games on Train your openings lists my openings however their moves came: a Colle with an early c3, one begun with 1.Nf3 and one in the lesson's own order are one row. (TC-DR17b, TC-DR17c)
- That row, the box Your games on the lesson's first card and Trouble spots count the same games, won, drawn and lost; with more than 500 games Trouble spots looks at the newest 500, what I played before them says little about now. A tap on the row opens my games of it on the board (US-R442), and from there the lesson, whose card says the number I tapped. (TC-DR17d, TC-DR17e, TC-DR17j)
- A game goes under the lesson for the side I had: my Sicilian stays my Sicilian when White plays 2.c3, and where the other side chose the opening the row is "Against the French", a lesson that plays my color. An opening I have had with both colors is two rows, each with the king of my color. (TC-DR17b, TC-DR17c, TC-DR17h, TC-DR17m, TC-DR17n)
- The page counts my own games: not those of a friend I follow, nor one set up from a position. (TC-DR17h)
- The weak spot over the list is the first of my trouble spots, with its name and its figure there, and a tap opens its opening's lesson. Where I have no trouble spot it is the opening I score lowest in over five games or more, if that is under what I usually score with that color; otherwise the line says where to start next. (TC-DR17l, TC-DR17i)
- With 500 games the page opens as fast as before. (TC-DR17g)

### US-R442 I walk through my own openings, move by move, on the board
*Added in batch 18 (#557, builder seat B40), jobs/your-openings-move-by-move-2026-12-24 (DR22): his yes, as drawn, to the picture on question 325, 5:11pm ET on 24 Dec 2026. The names of my openings are US-R422's, the trouble spots US-R381's.*
As a player whose games are in the app, I see at every move of my openings what was played, how often, and how those games ended, and I go on from there.
- The board has the full width under the top row, my side at the bottom. Under it stand one move back, a box with the moves so far, how many of my games came here and how they ended, and the other color. Then come the moves, the most played first, each with its number, its results in words and in a bar. (TC-DR22k, TC-DR22l, TC-DR22b)
- The position counts, not the order of the moves: two orders that meet are one, however late they meet, and a game counts once. The rows add up to the count above them, and the games that ended there are said. (TC-DR22c, TC-DR22d, TC-DR22e, TC-DR22n)
- I tap a move to go on, or I move the piece on the board. A move none of my games made stays where it was, and the page says so. (TC-DR22n)
- The other color shows the same position with my games of that color, or the last one on the way that I had with it. A second tap brings me back. (TC-DR22o)
- The map goes as far as three of my games go together. Under that it says so and shows the games, and a tap opens a game's review. (TC-DR22r)
- A tap on the box shows those games in the list of Review, with the moves in a chip over the list. Back leads to the page where I left it, by the arrow and on Android. (TC-DR22p)
- A move that leads to one of my trouble spots says so. (TC-DR22g, TC-DR22k)
- Where the app has a lesson or a side line for the position, its button stands under the moves; the lesson's arrow leads back to the page. (TC-DR22h, TC-DR22q)
- One or two lines say in plain words how I stood after ten moves in these games and which move the engine likes. Nothing waits for them, they have their own place, and the engine is not asked while a review runs. (TC-DR22i, TC-DR22u)
- I come here from a row of From your games on Train your openings, at that opening, and from a card on Trouble spots, at its position. (TC-DR22f, TC-DR22k, TC-DR22s)
- Sideways, on an iPad and on a computer the moves stand beside the board. The board never moves or changes its size, and nothing is cut. (TC-DR22l, TC-DR22m)
- With no games and with three the page says what is so, and with 500 it is there in half a second. (TC-DR22t, TC-DR22j)
- The page works without a connection and keeps nothing on the phone, so the next player on it finds nothing of mine there. (TC-DR22o, TC-DR22k)

### US-R446 I see how my games with one opponent go, and where they turn
*Added in batch 18 (#557, builder seat B55), jobs/you-and-one-opponent-2026-12-24 (RV88): his yes, as drawn, to the picture on question 328, 6:29pm ET on 24 Dec 2026, from the games played with them. The trouble spots are US-R381's, the map of openings is US-R442's, Look twice US-R441's.*
As a player who meets the same person again and again, I see on one page the score, how I do with each color, what they play against me, and where my games with them turn.
- Anybody I have met three times or more has the page, out of the games the app has: from Chess.com, from Lichess, pasted, and played online in the app. Capital letters in a name make no difference; the same name on two sites is two people; the computer is nobody. (TC-RV88a, TC-RV88c, TC-RV88d)
- In the list of my games the number of games stands beside the names, "26 games", and a tap opens the page. It has a line of its own only where the two names leave it no room. A finger has 44 points for it and opens nothing else beside it. (TC-RV88m)
- More in a review has the same door, and so has a friend in the list of friends, and the three dots beside the name of somebody I am playing. Back leads where I came from. (TC-RV88n, TC-RV88q, TC-RV88r)
- The page says how many games and since when, the score in a bar and in words, and the last ten as small squares, the oldest on the left; then each color; then what they open with and what they answer to the first move I play most, each move from two games up with its results. (TC-RV88b, TC-RV88j, TC-RV88n)
- Under that stands where it turns: the opening I stand worst in after ten moves against them, or, where I am behind in none, the way I lose most often. Nothing is said that fewer than five games carry, and nothing before every game it needs is read. (TC-RV88e, TC-RV88f, TC-RV88g, TC-RV88h, TC-RV88s)
- Its button opens the practice of that trouble spot, the map of my openings at that place, Look twice or the wins that got away, and Back leads to the page. (TC-RV88p)
- While I play somebody the page counts only the games that are over. No engine looks at anything for it, nothing on it is about the position on the board, and where it turns waits until the game is over, also for a game by days that I have not opened on this phone. (TC-RV88i, TC-RV88r)
- No name and no word is cut, on a small phone, sideways and on an iPad, and what stands on the page does not move while my games are read. (TC-RV88n, TC-RV88o, TC-RV88s)
- It works without a connection, and the other player's name goes nowhere. (TC-RV88n)

### US-R382 I practice a trouble spot from my own positions
*Added in batch 18 (#557, builder seat B13), jobs/a-trouble-spot-is-practiced-from-your-own-positions-2026-12-23 (DR13), the second screen of the picture on question 293, answered A at 4:42pm ET on 23 Dec 2026: "find the spots, practice them, bring them back, show if it helped". The spots are US-R381; what came of the practice is US-R383.*
As a player who was shown where he loses, I practice exactly those positions, out of my own games.
- Practice this on a spot's card opens up to eight positions of my own games, the ones I missed most often first. A position two of my games reached comes once and says so. The same right move is never asked twice in a row. A game that was lost anyway, or a move nobody could give me a reason for, comes only where there are fewer than eight others. (TC-DR13a, TC-DR13k, TC-DR13h, TC-DR13j, TC-DR13p)
- Each position says what is so on the board where the right move is about it, how often I missed it and which game it is from: "The bishop on g4 pins your knight. In 5 of your games you missed the right move. What is it?" (TC-DR13e, TC-DR13g, TC-DR13q)
- The engine has looked at every position to depth 16 before I am asked, and on my first visit the first spot is ready while the other games are still being read. A phone that locks meanwhile loses nothing: the reading goes on where it was. Any move within 0.3 of the best is right; a move nobody thought of is looked at while it stands on the board. Where the engine does not answer, the move goes back and says so, and it is no miss. (TC-DR13b, TC-DR13d, TC-DR13t, TC-DR13x, TC-DR13y)
- After my move the other side answers as my opponents did, the most common answer first, and the bubble says in how many of my games; where nobody I met played on, the engine answers, and I am asked again only while there is one right move to find. (TC-DR13c, TC-DR13d, TC-DR13r)
- A wrong move goes back with its reason, and Hint, Show move, Reset and Flip work as in the mistakes drill. (TC-DR13s)
- At the end one sentence says what the move does, read off the board: "When a bishop pins your knight on f3, h3 asks it to decide." Where no rule fits, the move is named and nothing is claimed. (TC-DR13e, TC-DR13f, TC-DR13r)
- I can leave and come back: it goes on at the first position I have not solved, on my other phone too. The end says how many I found at the first try and how many come back; a wrong move counts until the position is solved, also when I left in between. (TC-DR13h, TC-DR13i, TC-DR13u, TC-DR13z)
- The board keeps its place and its full size from the first position to the last. (TC-DR13q)
### US-R383 A trouble spot comes back, and shows if it helped
*Added in batch 18 (#557, builder seat B13), jobs/a-trouble-spot-comes-back-and-shows-if-it-helped-2026-12-23 (DR14), the third screen of the picture on question 293, answered A at 4:42pm ET on 23 Dec 2026: "find the spots, practice them, bring them back, show if it helped". The spots are US-R381, the practice US-R382. The count on Review's own row comes with the door to the page, which is his pick (asked on 24 Dec 2026).*
As a player who has practiced a trouble spot, I see what I missed once more, and whether my games got better.
- A position I missed comes back once, 3 to 7 days later, on its own; found then, it is done with. The page says how many are due today, and the spot's door too. So it does after I signed out and in again, on a new phone, and on my other phone. (TC-DR14a, TC-DR14p, TC-DR14r, TC-DR14s)
- The games I play afterwards are counted apart: "Since you practiced: 3 won of 5", in green when they score higher than the ones before, plain when not, a draw said, and nothing under three games. (TC-DR14b, TC-DR14p)
- Home names a new spot once, in the coach's line and never over the page: "You lose most against g6 in the Colle. Practice it". A tap opens the page. It never says it twice, not on my other phone either, and never two on one day; where the line has no room it waits, and so it does while a review of mine runs. A finished review I put off does not stand in the way. (TC-DR14c, TC-DR14d, TC-DR14q)
- A spot whose last ten games are back at my usual score is marked as mended and makes room for the next. Until then a spot I practice keeps its place, so the line that says it helps does not go the day it begins to. (TC-DR14e, TC-DR14f, TC-DR14p)
- No engine works for me before I have opened the page: my results alone are enough for Home to name one. (TC-DR14q)
### US-R425 Ten quick looks: did they slip, and is my move safe
*Added in batch 18 (#557, builder seat B24), jobs/look-twice-ten-quick-looks-2026-12-24 (DR18), the picture on question 316, his answer at 12:47pm ET on 24 Dec 2026: yes, as drawn. Where its door stands in Review is his pick (asked on 24 Dec 2026: claude/agents/shots/557-DR18-door-question.png); until then it opens from the Puzzles page.*
As a player whose games turn on one move that nobody looked at twice, I practice looking twice.
- A row on the Puzzles page opens a round of ten looks on the drill's own screen, a few seconds each. (TC-DR18p)
- Did they slip: the other side's last move is marked on the board and said in words, and I answer "Yes, a slip" or "No, it is fine". Is it safe: an arrow shows the move I want to play, and I answer "Safe" or "Not safe". (TC-DR18e, TC-DR18q)
- I cannot answer without looking. The two buttons look the same, four to six moves of every ten are fine and look like slips, and no two rounds have the same order of answers. (TC-DR18g, TC-DR18q)
- Then the board shows why with one arrow and one sentence, and the sentence is true on the board: "The knight on g5 takes the pawn on f7 and hits the queen on d8 and the rook on h8 at once." "If the bishop takes the pawn on a6, your pawn on b7 takes the bishop." Where no such sentence is true I am not asked. (TC-DR18b, TC-DR18c, TC-DR18d, TC-DR18r)
- After a right "Yes, a slip" I play the move that makes use of it. A wrong move goes back with its reason, and Show me plays it for me; either way the look comes back. (TC-DR18s)
- The looks come from my own reviewed games: a slip gives away 2.5 or more, a fine move costs 0.3 at the most, and a game that was lost or won anyway is left alone. A round holds as many of my own as the other rules allow, from the first round on; a ready one takes only a place that is left, and the row says "Reading your games" where that takes longer than a moment. With no reviewed game sixty-four ready ones come, each read by the engine at depth 18, and they need no connection. (TC-DR18a, TC-DR18f, TC-DR18h, TC-DR18v)
- The ones I missed come back in the very next round, as many as it holds and the others in the one after, and a round counts as one of the day's puzzles. (TC-DR18g, TC-DR18u)
- The board keeps its place and its full size from the first look to the last. (TC-DR18q, TC-DR18t)
### US-R441 What I let through: why I should look twice, and where I practice it
*Added in batch 18 (#557, builder seat B39), jobs/what-you-let-through-opens-look-twice-2026-12-24 (DR21), his answer C to question 320, take 2, at 5:09pm ET on 24 Dec 2026: a card on Trouble spots with his own numbers. The round it opens is US-R425's, the page US-R381's.*
As a player who loses most of his games by one move, I see in how many of them that move let the other side win something at once, and the button under the number is the training for it.
- The first card of Trouble spots, in Look twice's purple, is called What you let through. It says in how many of my games a move of mine let the other side win something at once, how those games ended, in the bar and in words, and "A piece for nothing, a mate or a fork that you did not see coming." (TC-DR21e, TC-DR21p)
- Such a move cost me ten of a hundred chances to win or more, and the best answer to it wins at once: a piece that nothing guards, worth two pawns or more beyond what my move took; or a mate in three at the most; or a fork, a pin, a skewer, a double or a discovered attack. A plain trade, a guarded piece and a move I had no choice about do not count, and it counts whether the other side saw it or not. (TC-DR21a, TC-DR21b, TC-DR21c)
- The numbers come out of the reading this page does of my games anyway: a stored review where there is one, else the quick look of the phone's own engine, once for each game, never beside a review or a game. Nothing on the page waits for it, and nothing under the card moves when the numbers come. (TC-DR21d, TC-DR21i, TC-DR21q, TC-DR21u)
- A tap on the numbers opens the games behind them, each with the move and what it let through ("4...g6 let through Nxf7, a fork."), and a game opens on that move. (TC-DR21f, TC-DR21r)
- "Look twice: ten quick looks" opens a round that takes these moves of mine first and asks "Is it safe?" about them, each position once however many of my games came to it. Its sentence says what the answer does on the board, and is true there. The ready ones take only the places that are left. Back leads to the same page. (TC-DR21g, TC-DR21h, TC-DR21t)
- With fewer than three such games, or with no game at all, the card is a small one: Look twice, "Did they slip? Is your move safe?" and the button, which works. The row on the Puzzles page stays as it was. (TC-DR21s, TC-DR21t)
### US-R423 Wins that got away are counted from my own games
*Added in batch 18 (#557, builder seat B22), jobs/wins-that-got-away-are-counted-from-your-own-games-2026-12-24 (DR15), the first screen of the picture on question 308, his yes at 11:37am ET on 24 Dec 2026: as drawn, the card that counts them and the practice where he wins them. The practice is US-R424; the page it stands on is US-R381's.*
As a player who often had the game in hand, I see how many of those games I won, and which ones got away.
- On top of Trouble spots stands a card, Wins that got away: the games in which I was three pawns ahead, how many of them I won, drew and lost, and how many of the lost ones went on the clock; and one line that compares: "You win 56 in 100 of them, the players you meet 77." (TC-DR15b, TC-DR15i, TC-DR15p, TC-DR15s)
- A tap on it opens the games behind every number, mine and theirs, each with the move that let the win go or the moment my time ran out, and a tap on a game opens its review on that move. My phone's Back closes the list and leaves the page. (TC-DR15q, TC-DR15r, TC-DR15t, TC-DR15u, TC-DR15z)
- A first loss of less than a pawn is not blamed where a later move that cost me more took my lead under a pawn. (TC-DR15c, TC-DR15r)
- A game I won in the end never counts as got away, and a win on the clock is a win. (TC-DR15h)
- The card needs ten such games and three that got away. While my games are still being read its place is kept, so nothing under it moves when it comes. (TC-DR15o, TC-DR15v, TC-DR15x)
- My phone reads each game to its end once, a few at a time, only while I am on Review's list or on this page, and stops for a review or a game. (TC-DR15l, TC-DR15w, TC-DR15x)
### US-R424 A win that got away is won again, to the end
*Added in batch 18 (#557, builder seat B23), jobs/a-win-that-got-away-is-won-again-to-the-end-2026-12-24 (DR16), the second and the third screen of the picture on question 308, his yes at 11:37am ET on 24 Dec 2026: as drawn, the card that counts them and the practice where he wins them. The card and the list are US-R423's; the same screen plays the level endings of US-R426.*
As a player who had the game in hand and did not win it, I play it on from one step before the slip, and win it.
- Win them now opens ten of my own games, the newest first, none twice: "Win 3 of 10", on the screen of my mistakes, with its Hint, Show, Reset, Flip, Previous and Next. The bubble says what became of it then: "You are winning here. In your game you took the pawn on f4 and the win was gone. Win it now: play it to the end." Where the move left a pawn or more it says that most or part of my lead was gone. Where no move is to blame it says my time ran out, or that the game ended there. (TC-DR16f, TC-DR16h, TC-DR16p, TC-DR16u, TC-DR16x)
- I play it to the end, and the app answers every move as well as it can, the same way each time, about a second a move. After each answer it says in words how I stand, and warns me when a move cost me something. No clock, no rating. (TC-DR16a, TC-DR16i, TC-DR16q)
- It is won by mate, by a queen more than I began with, or by six pawns ahead for six half-moves in a row. Then the bubble says what it took, and what the move of my game did, in whole sentences: "It unguards f6: only gxf6 meets Nxf6+, and then the rook on e8 falls." (TC-DR16b, TC-DR16j, TC-DR16q)
- When less than a pawn of the lead is left, the try stops: the bubble names the move that did it and why, and Try again starts one move before it. The reason comes from the rules that explain my wrong moves everywhere else; where none fits the move is named and nothing is claimed. (TC-DR16c, TC-DR16e, TC-DR16j, TC-DR16r)
- Stalemate, the same position a third time, too few pieces and fifty quiet moves end it as not won, and it says which. (TC-DR16d, TC-DR16s)
- A win that needed no second try and no shown answer is done with. The others come back once, 3 to 7 days later, on their own. (TC-DR16g, TC-DR16r, TC-DR16u)
- I can leave and come back, on my other phone too: it goes on at the first one I have not won. A set I began while my games were still being read fills up to ten. (TC-DR16f, TC-DR16t)
- A closer look is taken at every start while I think. Where it finds no win after all, the app says so and that one is not asked again, and the card after the last one counts none of those. (TC-DR16f, TC-DR16l)
- A win I threw away and then won needed a second try, whether I tapped Try again, went Next and Previous, or left and came back. (TC-DR16r, TC-DR16n)
- What Review and the page call due is what the buttons open: nothing is due of a game that is no longer mine or no longer there. (TC-DR16z)
- The board keeps its place and its full size from the question to the end, on my phone, on small ones and sideways. (TC-DR16p, TC-DR16q)
- Hint and Show answer from the first second on, also while the engine is still busy with the board. With no engine to answer, my move goes back and the bubble says so. (TC-DR16v, TC-DR16y)
### US-R426 My level endings are played again
*Added in batch 18 (#557, builder seats B22, the count and the card, and B23, the practice), jobs/level-endings-are-played-again-2026-12-24 (DR19), the picture on question 317, his yes at 12:53pm ET on 24 Dec 2026: as drawn. The screen it is played on is US-R424's.*
As a player whose games come to an ending about level, I see what became of them, and play the ones I lost or drew again.
- At the foot of Trouble spots stands a card, Level endings: the endings that began with neither side two pawns ahead, how many I won, drew and lost, and in words how large a part was lost. It needs five of them. (TC-DR19b, TC-DR19c, TC-DR19j, TC-DR19s)
- A tap on it opens the games behind every number, each with the move its ending began at and the two moves that cost most, and a tap on a game opens its review on the worst of them. (TC-DR19d, TC-DR19k, TC-DR19t)
- Play them again opens the ones I lost, then the ones I drew, newest first: "Ending 3 of 14", on the screen of US-R424. The bubble says "This ending was level, and you lost it. Play it again. A draw is good, a win is better." Where the other side had the move, the app makes it first, also when it is the first one of all, and whatever I tap meanwhile; where no engine answers it says so and offers the ending again. (TC-DR19m, TC-DR19n, TC-DR19p, TC-DR19u, TC-DR19w)
- I hold it with a draw by any rule, or when neither side is more than a pawn ahead after thirty more moves; I win it as a win that got away is won. Either one is done, and comes back once 3 to 7 days later. (TC-DR19l, TC-DR19m, TC-DR19q, TC-DR19r)
- When I am three pawns or more behind the try stops: the bubble names the move that did it and why, and Try again starts one move before it. (TC-DR19l, TC-DR19n, TC-DR19r)
- At the end the board shows where it slipped in my own game, my move with a red arrow and the better one with a green one, and the bubble says what my move did, in the words the app has for a wrong move. (TC-DR19n, TC-DR19q)
- The board keeps its place and its full size, on my phone, on small ones, sideways and on a tablet. (TC-DR19p, TC-DR19q)
### US-R433 The moves I made too fast are counted, and I practice them slowly
*Added in batch 18 (#557, builder seats B30, the clock, Review and the practice, and B22, the card), jobs/the-moves-made-too-fast-are-counted-and-practiced-2026-12-24 (DR20), the picture on question 318, his yes at 1:18pm ET on 24 Dec 2026: as drawn. The drill's screen is US-R382's, the page US-R381's, Coach's take US-R380's.*
As a player who loses games with minutes left on the clock, I see which of my slips took seconds, and look at those positions again without a clock.
- The app reads the clock that Chess.com and Lichess write after every move. A move made too fast is my own Mistake, Miss or Blunder that took under ten seconds, cost me fifteen of a hundred chances to win or more, and left me a third of my time or more. (TC-DR20b, TC-DR20c, TC-DR20d, TC-DR20g)
- In Review, when the move that Coach's take names is one, a line under it says so: "You took 3 seconds, with 4:13 left." The bubble of such a move ends with the same words, whole and never in the shade at its foot, however long the sentence over them is. The take keeps its two lines, and the grades stay where they were on the first screen. (TC-DR20h, TC-DR20i, TC-DR20w, TC-DR20x)
- A game over days, a pasted game without times and a game with a gap in its times say nothing of the kind. (TC-DR20e, TC-DR20f, TC-DR20y)
- On Trouble spots a card, Moves made too fast, counts my lost games that have times and says how long the move that cost the game took in the middle of them, and how much time I had. It needs five such games, and opens the games behind its number, each at that move. (TC-DR20j, TC-DR20l, TC-DR20m, TC-DR20r, TC-DR20s)
- Practice them slowly gives me those positions, the newest first and each once, for both colors: "In your game you took 3 seconds here and lost. Take your time. What is best? Look at every check and capture first." No clock, no lock, and no connection is needed. (TC-DR20n, TC-DR20t, TC-DR20v)
- One I miss comes back once, three to seven days later, and the page tells me when it is back. (TC-DR20o, TC-DR20u)
### US-R360 Puzzles and the drill say what is so in the small places too
*Added in batch 18 (#557, builder seat B8), jobs/eight-small-faults-of-puzzles-and-the-drill-2026-12-23 (PZ20), from the final read of batch 18 (the puzzles reader) and the close read of DR9. The record's first fault, a puzzle finished with the answer shown that could not be solved for real the same day, is US-R310's.*
As a player working through puzzles and my own mistakes, I can believe every small line on the screen.
- Where the answer is a quiet move the hint says so and names the piece: "Start with a quiet king move, not a check or a capture." It never sends me looking for a check or a capture that is not the answer. (TC-PZ20b, TC-PZ20c, TC-PZ20d, TC-PZ20e)
- On a short phone the puzzle's name stands before the first hint only, so the second never reads "Mate in 2: There is mate in one." (TC-PZ20f)
- If I look at the answer, go to another puzzle and come back, the puzzle still counts as shown; solved by myself after that, it counts. (TC-PZ20g, TC-PZ20h)
- The drill congratulates me only for cards I found myself, in the run I just made. (TC-PZ20i, TC-PZ20k)
- While the drill's last words are up, the board waits: no move is taken and nothing is saved behind them; Reset gives the card back. (TC-PZ20j)
- Every brilliant move I find carries its "!!", also after I played on from the one before and jumped to another card. (TC-PZ20m)
- The faded chip at the end of the kinds says "none yet" only where I have no card of any of them; where the cards of one wait for their day it says "none due". (TC-PZ20l, TC-DR9j)
- Online puzzles has the title every screen has; how many I solved stands on the Daily button. (TC-PZ20n)
- The drill's evaluation bar counts from White's side, as every score in the app does. (TC-PZ20o, TC-PZ20p)
### US-R365 A wrong move in a puzzle gets its true reason
*Added in batch 18 (#557, builder seat B4), jobs/a-wrong-move-gets-its-true-reason-2026-12-23 (PZ22), from the second app audit of 23 Dec 2026 (docs/app-audit-2-puzzles, findings B3-03, B3-04 and B3-10, each checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. A fair queen trade was told "hangs the queen"; a bishop was said to hang where taking it allows mate; and a move that lets the win go read only "isn't it. Try again" on the first try.*
As a player who tries a wrong move in a puzzle, I am told the real reason it fails, the first time.
- An even trade says so: "Qxg3 only trades queens." It says it only where I stand about level after it; where the trade loses, it says that: "allows the rook on d8 to take back, trading rooks: you are losing". A piece given up for less names what I get for it: "gives up the queen for a rook". A move that has won something is not told it lost it. (TC-PZ22b, TC-PZ22c, TC-PZ22j)
- When the line names a capture, it is one they would make. Where taking my piece lets me mate, or leaves my answer standing, no piece is said to hang. (TC-PZ22d, TC-PZ22j)
- No piece is said to hang that I win back at once, on whatever square: after "Nxc3" they take my queen and I take theirs, so the line says that the lead is gone and how I stand. What is really lost still says so. A pawn that has just become a queen and is taken is a pawn: "f8=Q+ loses the pawn (Rxf8)". (TC-PZ22o, TC-PZ22p)
- When the engine names the reply, a piece taken back is a trade or "taking back", never "winning the queen"; a pawn that becomes a queen is called a new queen; a check that also hits a piece names the piece: "allows Qc7+, a check that also hits your rook on d8". (TC-PZ22e)
- A move that lets the win go says that, with their best reply and how I stand after it: "Bh6 lets the mate go: after O-O you are clearly worse." (TC-PZ22f, TC-PZ22m)
- The first wrong move already gets a reason. Only a move that is as good as the answer to within half a pawn still reads "isn't it". (TC-PZ22g)
- The second try says something new and whose piece it is about: "misses their queen on f6". (TC-PZ22h, TC-PZ22n)
- Tactics, the lessons and the mistakes drill read the same reasons. (TC-PZ22j, TC-PZ22k)
- The line is one line or two in the white bubble on my phone. (TC-PZ22l)
### US-R364 A hint fits the move it is about
*Added in batch 18 (#557, builder seat B13), jobs/puzzle-hints-fit-the-move-they-are-about-2026-12-23 (PZ21), from the second app audit of 23 Dec 2026 (B3-01, 02, 06, 07, 08, 09, 12 and 13): the hint named the first thing the app met on the board, whatever the answer did. The sentence he agreed to on question 267, "Good. Now finish it: look for the next forcing move.", stood 119 times of 120 before a move that is not forcing; those moves are called what they are since PZ20.*
As a player who asks for a hint, in Puzzles, in my mistakes, on a famous game or in a game of my own, what I read helps me to the move I am looking for.
- When I am in check, the hint says so first, and how to end it: "You are in check. Find the right square for the king.", "... Put a piece in the way.", or the piece that gives it and what takes it. The line after a solved card says the same: "Kh8 gets out of check." (TC-PZ21d, TC-PZ21l)
- When the answer is a check of my own, no threat of theirs is named first. (TC-PZ21c)
- When one of my pieces steps aside and the one behind it gives the check, the hint says that: "Move your pawn: the queen behind it gives check, and the pawn hits the queen on d1." (TC-PZ21e)
- When the task says mate in one, the hint does not say it again. It tells me about their king, "Their king on h8 can still go to g8. Look for a check that takes that square away.", or which of my pieces gives the mate. It is never the whole answer. (TC-PZ21f, TC-PZ21g, TC-PZ21h)
- A queen with three guards is not "short of defenders". She "can be attacked by a smaller piece". (TC-PZ21i)
- In my mistakes, a quiet answer is a pawn move, a king move or a better place for my worst piece, and the hint says which. Cards I saved long ago get the new words too. (TC-PZ21j, TC-PZ21l)
- On a famous game or a followed player's card nobody has found anything yet: "There is something better than saving it." (TC-PZ21k)
- No check or capture is promised where the answer is none. (TC-PZ21b)
- The point comes first: "Their queen on f6 can be taken. Take it with the queen.", and not what that check also hits; "Your pawn can attack the knight on c6 and the bishop on e6 at once.", and not another pawn to look after. (TC-PZ21q)
### US-R366 The solved line says what I won, and each label says what it means
*Added in batch 18 (#557, builder seat B1), jobs/the-solved-line-says-what-you-won-and-labels-explain-themselves-2026-12-23 (PZ23), from the second app audit of 23 Dec 2026 (docs/app-audit-2-puzzles, findings B3-05 and B3-15, each checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. 166 of the 876 sentences after a solve ended in "... follows", 17 of them on a new queen, and in others the gain in the middle was left out: a queen won, and the line spoke of a bishop. 41 labels stood over the puzzles, and nothing said what one means.*
As a player who has just solved a puzzle, I read why it worked, and what the idea on its label is called and means.
- The line names what I won: "Ne2 forks the king and the queen, Kh2 is the reply, and Nxc3 wins the queen.", with its price where it had one: "... wins the queen for the knight." Where it is more than one piece the line adds them up: "That wins a queen and a pawn for a bishop." (TC-PZ23c, TC-PZ23f)
- Where another piece of mine can be taken on that last board, the sum counts it: "Rxf1 takes the rook. That wins a rook for a knight." Where a fork or a trap of theirs wins something back, the line says that too: "Then Rxf6 takes the queen, but their Bd8 wins a rook back." (TC-PZ23n, TC-PZ23g)
- When my pawn becomes a queen, it says so. (TC-PZ23d)
- When nothing is won on the board yet, it says why the last move is good: "a4 leaves no way to stop the pawn." No line ends in "follows". (TC-PZ23b, TC-PZ23e, TC-PZ23g, TC-PZ23h, TC-PZ23i)
- Under it stands the label with one plain line: "Pin: A piece cannot leave, because the king or a bigger piece stands behind it." The seven lines I had agreed to in the Brilliant library are the same here. The fourteen puzzles written by hand explain their idea themselves. (TC-PZ23j, TC-PZ23k, TC-PZ23p, TC-PZ23r)
- Before I have solved it, a tap on the label opens that line in the white bubble. It says what the word means and not which move it is, and the bubble never covers the board. (TC-PZ23j, TC-PZ23o)
- Where one of the 13 tactics teaches the idea, a button there ("Learn about forks") opens its card, and after the solve a tap on the underlined name does. Back brings me to my puzzle as I left it. (TC-PZ23l, TC-PZ23q)
- "Winning tactic" stands only where the board shows no better name: 74 of those 123 puzzles have a truer one, such as Passed pawn, Hanging piece or Extra attacker. "Quiet move" is "Calm move" here too, as in my mistakes. (TC-PZ23m)
- The Daily puzzle and the online ones say what I won as well, where their moves show it. (TC-PZ23s)
### US-R393 The first puzzles I get are the simplest boards
*Added in batch 18 (#557, builder seat B8), jobs/novice-opens-with-the-simplest-boards-2026-12-23 (PZ24), from the second app audit of 23 Dec 2026 (docs/app-audit-2-puzzles, finding B3-11, checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. Ten solves open the next rank, and the 14 puzzles written by hand stood at 96 to 723 of 890, so a player on the road never met one.*
As a player new to puzzles, I start with the basic pictures every other puzzle builds on, each with a hint and an explanation somebody wrote for it.
- Novice opens with eight boards: the two-rook ladder, king and queen mate, two back-rank mates, queen and bishop mate, Scholar's Mate, the knight fork and the skewer. (TC-PZ24b, TC-PZ24i)
- The famous opening traps and the smothered mate are the first puzzles of the rank they belong to. (TC-PZ24c)
- After them the puzzles get harder by their number, and of two with the same number the shorter comes first. No rank's puzzles are shorter on average than those of the rank before. (TC-PZ24d, TC-PZ24e)
- Whatever I had solved is still solved, and the rank I had is still mine. (TC-PZ24g, TC-PZ24k, TC-PZ24l)
- For a new player each puzzle counts in the rank it stands in, and in no other. (TC-PZ24f, TC-PZ24h)
- The tenth solve opens the next rank, as before. (TC-PZ24j)
- When a puzzle says I win the queen, what I have left is enough to win the game. (TC-PZ24n)
### US-R430 In your head: I follow moves I do not see and play the next one
*Added in batch 18 (#557, builder seat B28), jobs/see-the-board-in-your-head-2026-12-24 (PZ26), from question 313 with its picture and Kunal's answer of 12:07pm ET, 24 Dec 2026: "yes, as drawn". Seeing two moves ahead is what most games turn on, and nothing in the app trained it.*
As a player who can solve puzzles on a board, I learn to see the board when the pieces have moved in my head only.
- A row "In your head", with "Follow moves you do not see" under it, stands on the Puzzles page, under the tiles, once I have solved twenty puzzles. Until then I do not see it. (TC-PZ26l)
- The board stands still. The white bubble says the moves in words, one a line - "White: rook e1 to e8, check", "Black: rook f7 to f8" - and asks: "Now play the mate." The board keeps its full size, the bubble never covers it, and nothing of a board I had open before stands on the page. (TC-PZ26b, TC-PZ26m, TC-PZ26n, TC-PZ26o, TC-PZ26x)
- I tap the square the piece stands on now, also where the board shows nothing, and then the square it goes to. Both are framed, and nothing on the board changes until I have answered. (TC-PZ26p)
- When I am right the moves run on the board and one line says why it works: "The rook on f8 cannot be taken and the king has no square." (TC-PZ26d, TC-PZ26q)
- When I am wrong the bubble names the square I have wrong and what stands there now - "Nothing stands on e1 now: your rook went to e8." - and the moves stay where I can read them. Every such sentence is true of the board I should have in my head. (TC-PZ26e, TC-PZ26f, TC-PZ26g, TC-PZ26h, TC-PZ26r)
- Show me plays the moves, once; then I play mine on the board I see. A line I looked at does not count toward the ten. Pressed again, it lights the two squares of the answer. (TC-PZ26s)
- It begins two moves ahead. Ten right without a look open three, and so on up to six; the count box then lets me choose. A step I have opened is open on my other phone as well. (TC-PZ26i, TC-PZ26k, TC-PZ26t, TC-PZ26u)
- Ten a set, and every move I am asked for is clear: it mates, or it wins a piece and is the one move that does. The lines are the app's own puzzles. (TC-PZ26a, TC-PZ26c)
- A line I find is one of the two puzzles of my day, once a day. It gives no points and moves no rank. (TC-PZ26j, TC-PZ26v)
### US-R429 Three minutes: how many puzzles can I solve?
*Added in batch 18 (#557, builder seat B27), jobs/three-minutes-how-many-puzzles-can-you-solve-2026-12-24 (PZ25), from question 312 with its picture; his answer in chat at 12:05pm ET on Thu 24 Dec 2026: yes, as drawn. Puzzles taught, but nothing in it was quick and gave a number to beat.*
As a player with a few minutes, I solve as many puzzles as I can in three minutes and try to beat my best.
- On Puzzles a third small tile, 3 minutes, shows my best; one tap opens the run. (TC-PZ25p)
- The clock stands at 3:00 while I look, and starts with my first move. (TC-PZ25e, TC-PZ25r)
- One puzzle follows the other with no pause. The first are easy, and they get harder as I solve. No puzzle comes twice in a week, and each has one clear first move. (TC-PZ25a, TC-PZ25b, TC-PZ25c, TC-PZ25d, TC-PZ25r)
- A wrong move or Skip puts a red mark, and the next puzzle is there at once. The third one ends the run; so do 0:00, in the middle of a move too, and Stop. (TC-PZ25f, TC-PZ25g, TC-PZ25s, TC-PZ25t)
- The board stands where it stands on Puzzles, as large. Over it are the task, the clock, my misses and my count; no hint, no answer, no rating. (TC-PZ25q, TC-PZ25r)
- At the end the board shows my number and whether it is my best, with Again and a button for the ones I missed. (TC-PZ25j, TC-PZ25s)
- The ones I missed open on the mistakes drill's screen, with hints and answers and no clock. (TC-PZ25v)
- A puzzle I solve in a run counts once a day, for the day's goal and my solves in a row, as any other. (TC-PZ25w)
- When I leave the app my clock stops, and I can go on once. (TC-PZ25h, TC-PZ25u)
- My best and its day follow my account; of two phones the higher one stands. (TC-PZ25i)
- A pawn that has just gone two squares is lit where my answer takes it in passing, so I can know that I may. (TC-PZ25bb)
- Nothing lies over the board while my clock runs: a review that ends meanwhile is told when the run is over. The same in a game with a clock. (TC-PZ25aa, TC-R557rr9)
- On the card above the tiles a count is never broken over two lines and no line begins or ends with a dot, on any phone and with any rank. (TC-PZ25m, TC-PZ25y)

### US-R447 Three minutes against a friend
*Added in batch 18 (#557, helper B59), jobs/three-minutes-against-a-friend-2026-12-24 (PZ27), from question 329 with its picture; his answer in chat at 6:30pm ET on Thu 24 Dec 2026: "Yes, as drawn." A run of 3 minutes was a game against my own best. Now it is one with a friend too, and it shows the app to somebody new, who plays before he makes an account. Everything is in the link: no server, no account, nothing about me.*
As a player who has just solved 14, I send a friend the same puzzles and my score to beat. As the friend, I play at once and send it back.
- At the end of a run Send to a friend stands under Again. It hands my phone's share list one line, "I solved 14 in 3 minutes. Same puzzles, your turn.", and a link. (TC-PZ27p, TC-PZ27q)
- The link holds the puzzles I was shown, in their order, thirty more that get harder, my score and my clock. No name is in it. It is about 200 letters long and never 400. (TC-PZ27a, TC-PZ27b, TC-PZ27q)
- My friend sees the first puzzle under "14 to beat" and Start. The clock starts with his first move, as always. (TC-PZ27h, TC-PZ27r, TC-PZ27t)
- Somebody who has never been here plays at once, and nothing lies over the run. What he solves before Home has greeted him counts for nothing on Puzzles, so he is shown the way in afterwards like anybody new. (TC-PZ27t, TC-PZ27v)
- At the end one line says who won: "You beat your friend's 14.", "A draw. You both solved 14." or "Your friend won with 16." Send it back sends my friend's own score with the same puzzles, and Again starts a run with new ones. (TC-PZ27f, TC-PZ27g, TC-PZ27r, TC-PZ27v, TC-PZ27w)
- My best is made in runs with new puzzles only, so a friend's run never changes it. What I solve in it counts on Puzzles as any puzzle does, once a day. (TC-PZ27w)
- A run in which nothing was solved is not sent: there is nothing to beat. (TC-PZ27b, TC-PZ27g)
- A link that is cut, changed or claims what cannot be opens Puzzles and says "This link is cut or damaged." (TC-PZ27d, TC-PZ27y)
- A puzzle my app does not have, or has changed since, is left out, and it is not in the link I send back. (TC-PZ27e)
- A game, a drill or a lesson I had open is still there after the run. While my clock runs the link waits, and one line says so. (TC-PZ27x)
- If the phone loads the page again before the end, the run is offered again from its start. (TC-PZ27u)
- Where a browser has no share list the line and the link are copied, and one line says so. (TC-PZ27y)
- The board stands where it stands on Puzzles, as large, and the pop-up with its three buttons fits on it: on my phone, a small one, sideways and on an iPad. (TC-PZ27p, TC-PZ27s)
- A link sent today opens in five years: the way it is written is fixed, and links of the first day are opened on every test. (TC-PZ27c)

### US-R394 My coach picks a lesson for my level, and my Mastery plan says what still counts
*Added in batch 18 (#557, builder seat B8), jobs/the-coach-picks-by-level-and-the-plan-says-its-real-rule-2026-12-23 (HM22), from the second app audit of 23 Dec 2026 (docs/app-audit-2-lessons, findings B2-10 and B2-11, and docs/app-audit-2-words, B4-09, each checked by a second agent) and Kunal's "Go" on that audit, 23 Dec 2026. That every line of a lesson counts is his choice in build 141 and stays.*
As a player with a coach, I am offered the lesson that comes next for me, and the plan tells me at every step what I have done and what is left.
- The coach's pick is the first lesson I have not learned of a short list for my level: checkmates first for a beginner, sound openings from 1000, gambits from 1500. It stays until I have learned it. With my list done the next level's comes, then the ones before. (TC-HM22b, TC-HM22c, TC-HM22e)
- The plan counts lines, because every line of a lesson counts: "0/5 learned at this level, 3 of 15 lines", and on each lesson "3 of 4 lines learned". (TC-HM22f)
- A lesson keeps its button while a line of it is left, also after one of them today. (TC-HM22f, TC-HM22h)
- A line I have never had open shows its moves first (the button reads Learn); one I have seen asks me for them (Practice). (TC-HM22f, TC-HM22h, TC-HM22i)
- With every line of all five lessons played clean the level is complete, and not before. (TC-HM22f, TC-HM22i)
- When I let the app choose my lessons I get five sound openings, not gambits. (TC-HM22d, TC-HM22j)
- When my three free looks are used, the app says what is locked, and that Coach mode in New game and my reviews stay free. (TC-HM22k)
- New game says in one line what Coach mode does, where the phone has the room for it, in line with the clock's line under it; everything stays on the screen. (TC-HM22l, TC-HM22m)
### US-R315 In the mistakes drill the kinds are easy to tap, and the empty ones are out of the way
*Added in batch 18 (#557, builder seat B8), jobs/the-drills-kinds-are-44-tall-and-the-empty-ones-fold-2026-12-23 (DR9): Kunal's answer A on question 272, 23 Dec 2026, "44 tall, empties folded", from the app audit's A4-06. On his phone the kinds over the board were 31 points tall, and the eight he had no card of stood in the row as chips that did nothing, 878 points long on a screen of 375.*
As a player going through my own mistakes, I pick one kind of mistake with a thumb, and see only the kinds I have.
- Each kind over the board is 44 points tall where the column has the room: on his phone, at 375 by 667, and at 360 by 640, where the task box gives the row its last two points. On the smallest phone (320 by 568) it stays 32: the board keeps its place and its full size first. (TC-DR9b, TC-DR9e)
- The kinds I have no card of are one faded chip at the end that says how many: "7 more: none yet". (TC-DR9c, TC-DR9h)
- With two kinds filled the whole row is on the screen, also when the cards of a third wait for their day. (TC-DR9d, TC-DR9j)
- The task above it is whole, in a box without spare room. (TC-DR9f)
- A tap on a kind deals only its cards; nothing else moves. (TC-DR9g)
### US-R286 Every button takes a thumb, on the screens the audit named
*Added in batch 18 (#557, builder seat B8), jobs/every-control-reaches-44-points-2026-12-23 (LY31): Kunal's answer B on question 267, 23 Dec 2026, from the app audit's A1-10, A2-08, A2-11, A3-10, A5-10 and A7-13 - "Raise the touch height to 44 points, keeping the drawn size where that is enough". On those screens the smallest was 16 points tall: the Strength slider, and each move of the moves row in a Coach mode game. With them the small buttons of Friends, Play nearby and Tournaments, found by builder seat B2 in this batch.*
As a player, I hit the button I aim at the first time, with a thumb, however I hold the phone.
- Home's Look and feel and the coach line, on an iPad, on a computer and on a phone held sideways. (TC-LY31a) On an iPad and a computer the coach line is drawn 44 tall too, and nothing else of Home moved for it. (TC-LY31n)
- New game: the two scan buttons, and a Strength slider with a handle I can take hold of. (TC-LY31b, TC-LY31c)
- In a Coach mode game a tap anywhere on the moves row opens Note on a move, and a tap on a move opens it on that move. (TC-LY31d)
- Review held sideways and on an iPad: the move's name, which brings its sentence back, and the pill beside it. (TC-LY31e)
- The strip of moves in Review, on an iPad both ways round, sideways and on my phone: a tap a little over or under a move still goes to that move. (TC-LY34a, TC-LY34b, TC-LY34c; nothing in the app had to change, the strip took 47 to 53 points already)
- Lessons: the lines under "Other ways this can go", the Tactics and Strategy tabs, and Keep going on the Learned card. (TC-LY31f, TC-LY31g, TC-LY31h)
- The privacy, terms, refund and delete account pages: Back to app and the links at the foot. (TC-LY31i)
- Friends, Play nearby and Tournaments: every button, and every box I type in. (TC-LY31j)
- None of it moves the board or makes it smaller, and no words are cut. (TC-LY31k)
### US-R283 The Account sheet fits every screen, and its title and Close stay put
*Added in batch 18 (#557, builder seat B2), jobs/the-account-sheet-fits-sideways-with-44-point-buttons-2026-12-23 (AC9): Kunal's pick B on question 267, 23 Dec 2026 (all 47 of the app audit's other fixes in this batch), from findings A7-06 and A7-09 - "The Account sheet is never taller than the screen less its safe areas: it scrolls inside, with its title and Close fixed at the top, signed in, signed out, on the sign out step and on the delete step", and "Manage subscription, Sign out, Delete account and the sign out step's two buttons are 44 points tall." Until then, held sideways, the delete step ran from 43 points above the screen to 43 below it with 9 of the Close's 44 points showing, and the five buttons were 38 tall.*
As a player opening the Account sheet, however I hold the phone, I can always read its title, reach its Close and get to its last button.
- The sheet stays inside the screen and clear of the notch and the home bar; what does not fit scrolls inside it, under the title and the Close. (TC-AC9b, TC-AC9c, TC-AC9d)
- Sign out and Delete account open their step at its top, so its question is the first thing I read. (TC-AC9e)
- Every button on the sheet is 44 points tall or more. (TC-AC9f)
- The Close closes it from every step, and nothing is signed out or deleted by it. (TC-AC9g, TC-AC9h)
### US-R281 Nothing saved on my phone can stop the app from opening
*Added in batch 18 (#557, builder seat B1), jobs/a-bad-stored-value-cannot-stop-the-app-2026-12-23 (HM12): Kunal's answer B on question 267, 23 Dec 2026, all of the app audit's other fixes; the finding is A7-01. With the mistakes list holding the word null, or the badges or the followed accounts holding a number, the app said "Something went wrong" at every start, and Reload brought the same screen back, because the value was still there. A player could be locked out for good, and most of these values follow the account to a second device.*
As a player, whatever has gone wrong in what the app saved, it opens, and nothing I have that is still good is lost.
- Any one saved value of the wrong kind, or cut off in the middle, and Home opens; that part starts empty. (TC-HM12a, TC-HM12b, TC-HM12c, TC-HM12e)
- A list with one bad entry keeps all its good ones, my imported games too. (TC-HM12d, TC-HM12m)
- What was bad is not thrown away: it is kept as it was, under another name, in a full store as well. Signing out takes it away with the rest. (TC-HM12d, TC-HM12e, TC-HM12i, TC-HM12j)
- What is good is not touched: not one letter of it changes when the app starts. (TC-HM12f, TC-HM12g, TC-HM12h)
- A bad value in my account is not taken over the good one on this phone. (TC-HM12k, TC-HM12l)
- If the app stops at the same screen twice in a row, that screen offers to reset this device's data. It asks first, it is never there the first time, my look and sound settings stay, and signed in my progress comes back from my account. (TC-HM12n, TC-HM12o, TC-HM12p, TC-HM12q, TC-HM12r)
### US-R328 Every screen fits my Android phone, and Back works
*Added in batch 18 (#557, builder seat B5), jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23 (WB6), for his order of 19 Dec 2026 (question 217): the website, then Google Play, then the App Store. In Chrome a 640 tall phone leaves the app 512, and 280 when it is held sideways; there a game's button row was cut, Puzzles' rows were off the foot, and a game's board was 304 of 360.*
As a player on an Android phone, a foldable or a tablet, I see every screen whole, with the board as big as my screen allows, and the phone's Back takes me one step back.
- On a small, a tall, a wide phone, an open foldable and a tablet, upright and sideways, nothing is cut, covered or off the screen. (TC-WB6a, TC-WB6b)
- Every word is 12 points or more as it is drawn, and every button takes a tap over 44 points. (TC-WB6c, TC-WB6d)
- The board takes the full width upright and the full height sideways; where a very short screen has no room for that, the names, the gaps and the counts give way before the board does. (TC-WB6e)
- *Batch 18, builder seat B50, from the final read of 24 Dec 2026:* a game's board has the full width on the shortest pages too - a small phone in Chrome, an iPhone SE in Safari, half the screen of an iPad - and on an open fold it is as large as the page allows. The line that names Pass and Play goes up into the top row, the moves go behind their button and the two names stand on one line each before the board gives up anything. It is drawn at that size and in that place from the first moment. (TC-WB6r, TC-WB6s, TC-WB6t)
- *The same, his answer of 8:37pm ET on 24 Dec 2026 ("the main thing is that the board is always full size"):* there an online game puts its list of moves behind the Moves button too, and the top row says whose move it is, with the time left of a game over days. The clocks, the pieces taken and the names stay. On every page with the room the list stands where it stood. In no online game held upright does the board move or shrink, from my first move to the end and a rematch: when the turn changes, a draw is offered or refused, I am asked whether I resign, the other's time runs out or the game is over. The words stand over the board, where "Your move" does, and their buttons in the place of the row; in a game over days the line under the board says "You can close the app" while the other thinks, and how it ended when it is over. (TC-WB6u, TC-WB6v, TC-WB6w)
- *The same:* on an open fold and a small tablet Discover shows all seven of its pictures with their words above the tab bar, Puzzles is as wide as my screen and no wider, the rows round a puzzle's board give way before the board does, and New game held sideways on a small tablet has its two halves at full size. (TC-WB6b, TC-WB6c, TC-WB6d, TC-WB6e)
- Back closes the sheet I opened, then goes back one screen at a time to Home, and then leaves the app. (TC-WB6f, TC-WB6g, TC-WB6h)
- When I fold or open my phone I am where I was: the same game, lesson, puzzle or review, the same words, the whole board. (TC-WB6n, TC-WB6o, TC-WB6p)
- *The same:* when I turn my phone, or the browser's bar comes or goes, the page I am on stays, whichever it is; Read chess notation ended in "Something went wrong". (TC-WB6a, TC-WB6m)
- An entry of the app's icon can open New game, Puzzles, Review or Discover at once. (TC-WB6i to TC-WB6l)
- On a short phone Home shows everything without small print: the pawns at the top and the gaps make the room, and the four pictures keep their size. (TC-LY27b)
- Held sideways, Home and the row of my game in progress stay clear of the camera strip and of the two corner buttons. (TC-R555hs-h)

### US-R282 The browser's Back goes back one screen
*Added in batch 18 (#557, builder seat B1), jobs/the-browsers-back-goes-back-one-screen-2026-12-23 (HM16): Kunal's answer B on question 267, 23 Dec 2026, all of the app audit's other fixes; the finding is A1-03. "Each screen and each sheet is a step in the browser's history: Back closes an open sheet, then goes back one screen, and leaves the app only from Home. It matters for the website, for any phone browser and for the Back button and gesture on Android, which come next. Never lose a game in progress on Back: ask first, as Analyze does." Until then Back left the site from wherever he was, a lesson or a sheet included.*
As a player in a browser, I press Back and I am one screen back, as on any other site, and nothing I was doing is lost.
- From a lesson with its More sheet open, Back closes the sheet, then the lesson, then goes to Openings, Discover and Home, one press each; from Home it leaves the app. Forward shows nothing wrong. (TC-HM16a, TC-HM16b, TC-HM16c, TC-HM16d)
- Any sheet I opened is closed by one press, and what was under it is there again. A card that came by itself goes away first. (TC-HM16f, TC-HM16i)
- The screens I came through by the tab bar come back in turn, a drill goes back to Review, a review's moves to its summary. (TC-HM16g, TC-HM16h, TC-HM16s)
- When I go back by the app's own arrows, no dead press is left behind. (TC-HM16e)
- A game against the computer or between two players waits for me on Home as I left it, its analysis goes back to the game. An online game whose clock is running, and moves I tried on an analysis board, are asked about first. A running review asks, as Stop does. (TC-HM16l, TC-HM16m, TC-HM16n, TC-HM16o, TC-HM16q, TC-HM16r)
- A reload in the middle keeps working. (TC-HM16j)
- In the app on my iPhone's Home Screen nothing changes: no swipe from the edge, beside the board, goes back. (TC-HM16k)
- The Back button of a real browser jumps over a step a page adds without a tap, so none is ever added without one. (TC-HM16p)
### US-R296 A game card's first numbers look like the guess they are
*Added in batch 18 (#557, builder seat B10), jobs/game-card-first-guess-looks-like-a-guess-2026-12-23 (RV60): Kunal's answer B on question 267, 23 Dec 2026, from the app audit's finding A3-04 - "Until a game has a real review, its card's four counts are drawn plainly fainter than reviewed ones, and the mark that says the opponent played a Brilliant is not shown." Until then a card filled itself with a quick pass's counts in full colour, a red blunder and the opponent's mark among them, and the game's own review then said otherwise.*
As a player looking down my games, I can see at a glance which cards a review has counted and which only guess.
- Until a game is reviewed its four counts are grey, in hollow boxes and a lighter weight, and a count nobody knows yet looks the same. (TC-RV60)
- After its review the card shows the review's own counts, the summary's, each above 0 in its grade's colour. (TC-RV60)
- The mark that says my opponent played a Brilliant is on a card only when a review found one. (TC-RV60)
- Nothing else on the card moves when the review lands, and both looks read at 4.5 to 1 or better. (TC-RV60)
### US-R301 With no network the legal links open their pages
*Added in batch 18 (#557, builder seat B12), jobs/legal-links-open-with-no-network-2026-12-23 (HM15), one of the app audit's fixes he took on Wed 23 Dec 2026 (finding A7-08): offline, Privacy, Terms, Refunds and Delete account each opened a second copy of the app instead of the page.*
As a player with no network, I tap a legal link in the Menu and read the page it names.
- The four pages open from the copies kept on the device. They are kept again with every new build, and a page opened with a network is the network's. (TC-HM15)
- Any other address of the app says "No connection", with a button to try again and one that opens the app; it is never the app itself. (TC-HM15)
- The app still opens with no network, as before. (TC-HM15)
### US-R302 The second tap of a double tap does not fall through to the next screen
*Added in batch 18 (#557, builder seat B12), jobs/a-second-quick-tap-does-not-fall-through-2026-12-23 (HM14), one of the app audit's fixes he took on Wed 23 Dec 2026 (finding A1-08): a double tap on Home's Discover ended in the Openings list, and one on the menu button opened the menu and closed it.*
As a player who taps twice by habit, I end on the screen I tapped, not on whatever came up under my finger.
- A second tap within a third of a second at the same spot does nothing when what I pressed first is gone or covered: Discover stays Discover, the menu stays open. It holds on every screen and sheet. (TC-HM14)
- Stepping through moves is as quick as before: ten quick taps on Next step ten moves. A board never holds a tap back. (TC-HM14)
- A tap anywhere else on the new screen counts at once. (TC-HM14)
### US-R303 A screen that is covered cannot be reached by the Tab key or a screen reader
*Added in batch 18 (#557, builder seat B12), jobs/covered-screens-cannot-be-reached-by-the-tab-key-2026-12-23 (HM17), one of the app audit's fixes he took on Wed 23 Dec 2026 (finding A1-09): on a computer Tab walked from Home into five controls of the Discover page drawn under it.*
As a player using the keyboard or a screen reader, I meet only what is on the screen.
- While Home, the welcome or a sheet covers a page, Tab stops only on its own controls, and the covered page is not read out. (TC-HM17)
- When a sheet closes, the focus is back on the control it was on. (TC-HM17)
- What shows over a layer stays usable: the tab bar over the lessons notice, a lesson's foot over its sheet. (TC-HM17)
- A screen never stays dead: once a sheet is closed, or hidden in any way, everything under it answers a tap again. (TC-HM17)
### US-R329 One file holds the app's name, its address and who sells it
*Added in batch 18 (#557, builder seat B3), jobs/one-place-holds-the-apps-name-address-and-seller-2026-12-23 (WB1): his question 217 of 19 Dec 2026 (the website, then Google Play, then the App Store) and question 219, the name; he picked it on 24 Dec 2026 (question 321), with a short one for the place under the icon. The name itself stands in app-settings.json and in what is written from it. The name stood in ten places of the app and on six pages, the address in three files.*
As the owner, I change the name, the address, the seller, the support email or the package name in one small file, build, and every place says the new one.
- app-settings.json holds the values. Building writes them into the app, its pages, the manifest and the functions, and a check names any file that is out of date. (TC-WB1a, TC-WB1b, TC-WB1c, TC-WB1e, TC-WB1h)
- A name or an address typed by hand anywhere in the app is found. (TC-WB1f, TC-WB1i)
- What I have not given yet is a marked gap on the pages, and nobody makes one up. (TC-WB1g)
- Until the company exists the pages name the maker, by my word of 23 Dec 2026; the day it exists one value changes and every place says the company. No sentence says that the app is made by itself. (TC-WB1g, TC-WB1q)
- A link the app hands out today opens today: Share the app, the invite, a shared move or review, three minutes against a friend and an alert all lead to the address the app has now. The address I bought on 24 Dec 2026 stands only in what is prepared for the stores and for the day of the move, and the two cannot be mixed up. (TC-WB1u, TC-WB1s)
- No page is a draft any more: the terms name the law of New Jersey, United States, the refunds page its 14 days, by my answer of 24 Dec 2026, and the menu's line about drafts has gone. (TC-WB1t)
- With another name, Home's title, the menu's Share, the invite link, the Account sheet, the four legal pages, the browser's tab, the Home Screen icon and a shared link all say it, and a longer name still fits. (TC-WB1j to TC-WB1n)
- A phone or a computer that has opened the app before takes the new name and the new icon for its Home Screen after the next build it opens. An icon that stands on a Home Screen already keeps its name: that is the phone's. (TC-WB1r)
- The picture a shared link shows carries the app's own name, and no address: a message app writes the right one under it by itself. (TC-WB1d, TC-WB1o; the address went with WB17, US-R452)
- With today's values nothing on a screen is different from before.
### US-R330 A front page for the website, in the look and with the words I picked
*Added in batch 18 (#557, builder seat B3), jobs/a-front-page-for-the-website-2026-12-23 (WB2): his question 217 of 19 Dec 2026 (the website first), his answer 298 A (look A: dark, with the app in front) and 297 A (the words the stores show). It lives in site/, the app does not link to it, and it asks not to be listed, until he has an address for it. Its top is his own picture since WB17 (question 335, US-R452).*
As somebody who gets the address, I see what the app does, in a few words and in pictures of the app itself, and one button opens it.
- The headline is "Learn chess. Understand why." and the first sentence "Learn openings, solve puzzles, and see why a move in your game was a mistake."; the review of your own games comes right after. (TC-WB2p)
- One large button opens the app, on Home. (TC-WB2f, TC-WB2m)
- The pictures are the app's own screens with an example game and example names, made by one command, and no real person's name is in one. (TC-WB2c, TC-WB2d)
- What the page says in numbers is what the app says. (TC-WB2e)
- It asks no other site for anything, it is under 400 KB with its pictures, and on a slow phone line the first screen is drawn in under a second. (TC-WB2b, TC-WB2c, TC-WB2n, TC-WB2o)
- On a phone, an iPad and a computer nothing runs off the side, every word is readable and every link is large enough to tap; Privacy, Terms, Support and Delete account answer. (TC-WB2f, TC-WB2h, TC-WB2i, TC-WB2l, TC-WB2r)
- The name is the one of app-settings.json. (TC-WB2g)
- The two store buttons are out of sight until they have an address. (TC-WB2j)
- Nothing in the app links to it, and it asks not to be listed. (TC-WB2a)
### US-R336 One command makes every picture the stores ask for, and a shared link shows the same look
*Added in batch 18 (#557, builder seat B3), jobs/store-pictures-made-by-script-2026-12-23 (WB10): his question 217 of 19 Dec 2026 (the website, then Google Play, then the App Store) and his answer 298 A: the share picture and the store pictures take the front page's dark look and its headline. The banner and the share picture are cut from his own picture since WB17 (question 335, US-R452). The name is not final, so no picture is drawn by hand: each takes the name from app-settings.json when it is made.*
*Added in batch 18 (#557, builder seat B3), jobs/store-pictures-made-by-script-2026-12-23 (WB10): his question 217 of 19 Dec 2026 (the website, then Google Play, then the App Store) and his answer 298 A: the share picture and the store pictures take the front page's dark look and its headline. The name can change, so no picture is drawn by hand: each takes the name from app-settings.json when it is made.*
As the owner, I run one command after a change to a screen, a new name or a new icon, and every picture both stores ask for is made again from the app itself.
- The sizes are the ones the two stores ask for, read on their own pages, with the pages and the day written beside them. (TC-WB10a)
- Each picture is a real screen of the app with an example game, under one short line of words from the store texts. (TC-WB10b, TC-WB10e, TC-WB10f)
- The banner and the picture a shared link shows carry the app's name and the front page's headline. (TC-WB10c, TC-WB10h, TC-WB1d, TC-WB1o)
- The icons are made at the two stores' sizes, each of the kind its store takes. (TC-WB10g)
- No real person's name is in a picture: a screen that shows one is not drawn. (TC-WB10i)
- Every picture is listed with its size, its line, the name it was made for and the words that stood on its screen, and a picture made for an older name is found. (TC-WB10d, TC-WB10j)
- A picture that does not come after a minute stops the command, and the command says which one it was. (TC-WB10l, TC-WB10m)
### US-R308 What I change is backed up a few seconds later, every time I use the app
*Added in batch 18 (#557, builder seat B2), jobs/progress-is-backed-up-after-every-open-not-only-the-first-2026-12-23 (AC11), found by seat B7 while it built the preview gallery. The app has been meant to do this since #310; it did it only on the first open of a browser profile, because its "already done" mark was kept in the phone's store and was found there again at the next open.*
As a signed-in player, whatever I change reaches my account within seconds while the app is open, on the first open and on every one after it.
- A changed setting gets its time at once and is in my account a few seconds later, without my closing the app. (TC-AC11e)
- A mistake I cleared, or an account I took off the list, is gone from my account too and does not come back when I open the app again. (TC-AC11f, TC-AC11g, TC-AC11h)
- Between two phones the newer change wins, and opening the app, or taking down the other phone's change, does not count as a change. (TC-AC11c, TC-AC11d, TC-AC11i)
- If my saved cards cannot be read when the app opens, my account gives them back instead of losing them too. (TC-AC11l)
- When the phone is full and a change cannot be saved, the app says so. (TC-AC11j)
- Nothing I have saved is changed by the repair; the one item the old versions left in the store is taken out. (TC-AC11b, TC-AC11c)
*Extended in the same batch, jobs/the-account-sync-comes-to-rest-and-never-changes-a-game-in-front-of-him-2026-12-23 (AC12), from the run's final read: with every change sent and every send reading the account first, the app could go round for ever on its own, and a change from the other phone could land in the middle of a game. The rules are in claude/agents/ACCOUNT-MERGE-RULES.md.*
- Left alone, the app looks at my account once and is quiet; whatever goes wrong, it stops after four backups until I touch it, and what waited goes up when I open it again. (TC-AC12b, TC-AC12h, TC-AC12j, TC-AC12k)
- My phone and my account hold the same, and where both changed something the later change stands, a thing I took away included. (TC-AC12c, TC-AC12d, TC-AC12f, TC-AC12i)
- I follow at most eight accounts, the same eight on both my phones, and my own is never the one that goes. (TC-AC12e)
- A setting or a plan that cannot be read when the app opens comes back from my account. (TC-AC12g)
- A change from my other phone never moves the game, the drill or the list in front of me; it is there when I leave that screen, or come back to the app. (TC-AC12m, TC-AC12o, TC-AC12t, TC-AC12u to x)
- A game keeps its own opponent and strength; the level I reached stays mine, on both phones. (TC-AC12m, TC-AC12n, TC-AC12p, TC-AC12q, TC-AC12s)
- A username box I have emptied stays empty until I type. (TC-AC12y)
### US-R284 Signing out leaves my phone's own settings as they are
*Added in batch 18 (#557, builder seat B2), jobs/signing-out-keeps-the-devices-own-settings-2026-12-23 (AC10): Kunal's pick B on question 267, 23 Dec 2026 (all 47 of the app audit's other fixes in this batch), from findings A7-07 and A7-14 - "Where the evaluation bar sits, the size of the evaluation graph and the coach's look stay through Sign out, Delete account and a change of account, as sound, colours, pieces and style do. The style picker ticks the style the app is drawing." Until then the three went back to how the app comes, and two of them are kept on the phone alone, so they never came back.*
As a player signing out, deleting my account or letting someone else sign in on my phone, the way the app looks and sounds stays as I set it, and only what belongs to my account goes.
- The evaluation bar's place, the evaluation graph's size and the Coach look stay, like sound, colours, pieces and style, and the Menu says so. (TC-AC10b, TC-AC10c, TC-AC10e)
- My lessons, rating, mistakes, linked names, followed accounts and puzzles are cleared from the phone all the same. (TC-AC10d)
- The style picker's tick is on the style I am looking at: Classic when a Pro style is stored and I have no Pro, the Pro style when I have. (TC-AC10f, TC-AC10g)
*Extended in the same batch, jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23 (AC13), from the run's final read: "Remove my data" also removed what no account holds, and what had not been sent yet, without a word.*
- Before I tap Sign out, the sheet names what nothing brings back - my pasted games that are older than the newest 20 (those are in my account since AC16, US-R356), my game in progress - and only what there is; the privacy page lists both. (TC-AC13a, TC-AC13b, TC-AC13c, TC-AC13d)
- My ticks in Tactics & Strategy are in my account, from every phone, and are back when I sign in. (TC-AC13e)
- What I did last is sent before the phone is cleared; if my account cannot be reached I am asked, and nothing is cleared until I answer. (TC-AC13g, TC-AC13h, TC-AC13i, TC-AC13j)
- The opponent I chose goes with my level, and comes back with it. (TC-AC13f)
- Closing the sheet while it is still sending takes the sign-out back. (TC-AC13l)
- Signing out works offline too. (TC-AC13k)
### US-R325 I can delete my account from the menu, and I am not charged for it afterwards
*Added in batch 18 (#557, builder seat B2), jobs/delete-account-opens-the-delete-step-and-pro-is-cancelled-first-2026-12-23 (AC14), from findings A7-10 and A7-11 of the app audit, which both stores ask about too. Until then Delete account in the menu opened a page of text also for a signed-in player, its second step named a button that is not there, and with Pro the question said "cancel it first" while the button deleted the account all the same: the subscription would have gone on.*
As a player who wants to leave, one tap in the menu brings me to the question, and the app does not let me delete an account that is still being charged.
- Signed in, Delete account in the menu opens the Account sheet at its delete question; signed out it opens the page that says how. (TC-AC14a, TC-AC14b)
- With a running subscription, or one whose payment failed, Manage subscription comes first, and Delete my account is off and says why. (TC-AC14c, TC-AC14e)
- Once I have cancelled it, Delete my account works, also while the time I paid for still runs. (TC-AC14d)
- Until the app knows whether I have a subscription it says that it is checking. A Pro I was given has nothing to cancel. (TC-AC14f, TC-AC14g)
- The page's steps use the names I see in the app. (TC-AC14i)
- In the online games I played my seat reads "Deleted player", with no user ID any more once the new database rules are published. (TC-R213e)
- Signed in, no message tells me to sign in. (TC-AC14j, TC-AC14k)
### US-R343 Two phones, or two tabs, never lose each other's part
*Added in batch 18 (#557, builder seat B2), jobs/two-phones-and-two-tabs-keep-both-their-parts-2026-12-23 (AC15), from the run's play and account reader (PA11, PA12, PA14, PA16, PA21). Until then some values were taken whole from the phone that changed them last, two tabs each wrote their own copy over the other's, and a device that was still open wrote a deleted account back.*
As a player with two phones, or with the app open twice, whatever I did on one of them is still there afterwards.
- The accounts I marked "not mine" keep their mark, whichever phone I marked them on, and an account I have not answered about yet is asked about on each phone and feeds no drill. (TC-AC15a, TC-AC15e, TC-AC15f)
- The coach plan with more tiers cleared stands, with its openings; a lesson's training is the later one; a streak is the days of both phones. (TC-AC15b, TC-AC15c, TC-AC15d)
- A friend whose chess.com name has a hyphen is found when I type it that way. (TC-AC15g)
- Colours and a style I pick without a connection stay, and reach my account later. (TC-AC15h, TC-AC15i)
- A mistake, a solved puzzle or a pasted game saved in one tab is in the other at once, and nothing drops it. (TC-AC15j)
- When I sign out in one tab and remove my data, the other tab starts again and puts nothing back. (TC-AC15k)
- When I delete my account on one device, another one that is still open writes nothing back, signs me out, tells me, and offers to remove what is left on it. (TC-AC15l, TC-AC15m, TC-AC15n, TC-AC15o)
### US-R297 An opening is named only once the game has reached it
*Added in batch 18 (#557, builder seat B10), jobs/an-opening-is-named-only-once-it-is-reached-2026-12-23 (PL13): Kunal's answer B on question 267, 23 Dec 2026, from the app audit's finding A2-04 - "The line above the board names an opening only when the game has reached the position that defines it ... Before that it shows the family name or nothing." Until then the name was that of the first lesson sharing four half-moves with the game: a Petrov read "Stafford Gambit: Mating Trap", and 3.Be2 still "Italian Game". The names now come from the 3,865 line opening list, by position, in the lessons' own words; the five trap lessons are named where their line sets the trap.*
As a player, the name I read over the board, or in my game's review, is the opening I am in, and never one I have not reached.
- 1.e4 e5 2.Nf3 Nf6 reads as the Petroff, 3.Nc3 Nc6 as the Four Knights, and nothing reads as the Italian before 3.Bc4. (TC-PL13)
- Every opening lesson's own line gets its lesson's name at the move that makes it that opening, not before. (TC-PL13)
- An opening reached by another order of moves has the same name. (TC-PL13)
- In Review the summary and the sheet name the game, the words of a move name the opening only from the move that reached it, and "Train this opening" opens that opening's lesson. (TC-PL13)
### US-R285 Learning the squares' names is done on the same board as everything else
*Added in batch 18 (#557, builder seat B2), jobs/notation-trainer-on-the-standard-board-2026-12-23 (LS20): Kunal's pick B on question 267, 23 Dec 2026 (all 47 of the app audit's other fixes in this batch), from finding A5-09 - "The trainer is drawn on the standard board: full width, starting at 226, with letters at the usual size. Its three tabs and the quiz answers are 44 points tall. A wrong tap names the square that was tapped." Until then the board was 300 wide of 375 and started 369 from the top, and a wrong tap only flashed red. A round from Black's side is not part of it.*
As a player learning to read chess notation, I tap squares on a board as big as the app's other boards, and when I tap the wrong one I learn its name.
- The board is the Tactics page's board: the same place and size at every screen, upright and sideways, with its letters the same size. (TC-LS20b, TC-LS20c)
- A wrong tap says which square it was, "That is c4.", and I am still asked for the same one; the right tap asks for another, and the board never moves. (TC-LS20e, TC-LS20f)
- Squares, Pieces and Symbols, the quiz's three answers and its Next are 44 points tall and in reach. (TC-LS20d, TC-LS20h)
- Every word on the three tabs can be read, in whole lines, at 12 points or more. The fourth tab, Words, is US-R375's. (TC-LS20g, TC-LS20h, TC-LS20j)
- The page has one Back, to Discover, and one menu, and no tab bar, as every page with a board. (TC-LS20i)
### US-R358 Somebody who has never played learns how the pieces move, by tapping and moving
*Added in batch 18 (#557, builder seat B9), jobs/first-steps-lessons-one-to-five-2026-12-23 (LS30): Kunal's pick A on question 277, Wed 23 Dec 2026, "Yes, ten short lessons where you learn by moving the pieces". Nothing in the app taught how a piece moves: New to chess opened the Italian Game. The words of the ten lessons are in claude/agents/first-steps/first-steps.md, as they were read. This story is the page and lessons 1 to 5 (the board and the squares; rook, bishop and queen; the king; the knight; the pawn, and becoming a queen); US-R359 is lessons 6 to 10 and the way in.*
As somebody who has never played chess, I open First steps and learn each piece by tapping the squares it can reach and by moving it to a marked square, two minutes at a time.
- The page is the Tactics page's: one line at the top, the words in the white bubble over a board that stands where Tactics' board stands and never moves, then the bulb, the eye and Flip, then Previous, "Lesson 4 of 10" and Next. It is so on my phone, at 375 by 667, at 320 by 568, sideways and on an iPad. (TC-LS30)
- Every step says what to do in plain words, and every chess word is explained the first time it is used. The words on the screen are the ones that were approved. (TC-LS30)
- Which squares and moves are right comes from the app's own move rules, and so does the count ("3 of 8 found") and the fewest moves; nothing of it is typed by hand. (TC-LS30)
- A wrong tap costs nothing and gets one kind line that says why; no wrong tap is met with silence. A wrong move is shown and taken back. (TC-LS30)
- The eye lights what is right and I still tap it myself; the bulb gives one line of help. (TC-LS30)
- When a step is done the bubble says so; a line worth reading waits for Go on, which stands in the row under the board, and the other steps go on by themselves. (TC-LS30)
- The words are 14 points and whole, no word of the page is under 12, and every button is 44. (TC-LS30)
- It reopens where I left it, and a lesson I finished stays ticked in the list that the count opens. A title there uses its whole row, and no word of it stands alone on a second line. (TC-LS30)
- A finished lesson is the day's lesson in Daily 3, once a day. (TC-LS30)
### US-R359 The other five first lessons, and the way in for a brand new player
*Added in batch 18 (#557, builder seat B9), jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23 (LS31), the second half of his pick A on question 277: lessons 6 to 10 (taking, and what each piece is worth; check and the three ways out of it; checkmate and stalemate; castling and en passant; a first mate with king and queen), and how a brand new player is led to the course. "Brand new" is the blue New here card's own rule, and nothing that says he knows how the pieces move. A player who told the welcome that he plays ("I play sometimes", "I'm a strong player") was promised an opening there and keeps today's card: that is this seat's reading, for him to confirm. Since 24 Dec 2026 a linked Chess.com or Lichess account with games and a finished game here say so as well (the orchestrator's finding).*
As a brand new player, I am led from Home to First steps and, when I have finished it or said that I know the moves, on to my first opening.
- Lessons 6 to 10 are walked as lessons 1 to 5 are: the same page, the same rules for what is right, the approved words, a line for every wrong tap. (TC-LS31)
- In lesson 10 I win a king and queen ending against the app's own king, which holds out as long as it can. Any move that still wins is kept; a move that leaves the king no move, or lets it take my queen, says what happened and is taken back, so I try again. (TC-LS31)
- The welcome's first answer, New to chess, says that I start with First steps: how the pieces move (it promised the Italian Game, which now follows the course). (TC-LS31)
- On a brand new phone Home's blue card says "First steps: how the pieces move" and opens the course; the Today card's Next opens the lesson the course is on. The course's Back then comes back to Home. (TC-LS31)
- Lesson 1 has one small line, "I know how the pieces move": it opens my first opening, and Home offers that opening from then on. (TC-LS31)
- After lesson 10 the Italian Game is next, from the lesson's last screen and from Home. (TC-LS31)
- When my own Chess.com or Lichess account is linked and has games, or I have finished a game here, the app takes it that I know how the pieces move: Home's blue card and Next offer my first opening, also before my first lesson or puzzle. An account that I said is somebody else's says nothing of me. (TC-LS31)
- With any progress saved, Home is what it was: no New here card, and the same box by box whatever my place in the course. With one puzzle solved and no lesson started, Next still opens my first lesson (US-R345). (TC-LS31)
- A course I have begun is my next lesson until it is done, by Next on Home and by Learn in the coach's plan, whatever else I have done meanwhile. *(batch 18, B42: the last read of 24 Dec 2026.)* (TC-LS31)
- A lesson is ticked and counts for the day with my last right move, also when I leave before I tap Go on. *(batch 18, B42.)* (TC-LS31)
- The course can be opened from Discover, where First steps stands beside Read chess notation; sideways the tiles are one row, seven since Great games stands there too (US-R427). (TC-LS30, gates 108, 158, 440)
### US-R419 My place in First steps is the same on every phone
*Added in batch 18 (#557, builder seat B9), jobs/the-ticks-of-first-steps-follow-the-account-2026-12-24 (LS44): the build's note of 9:20am ET and the orchestrator's yes of 9:58am ET, Thu 24 Dec 2026. The course kept its place and its ticks on one device (US-R358), and Sign out ended them, while the ticks in Tactics follow the account.*
As a new player with two phones, I go on in First steps on either of them.
- Signed in, I find the lessons I finished ticked on my other phone, and the course opens where I left it on the phone I used last. (TC-LS44)
- A lesson I finished is never lost when the two phones meet, whichever was used last; that I know how the pieces move stays said. (TC-LS44)
- While I am in the course my place does not move, whatever my other phone does. (TC-LS44)
- Sign out with "Remove my data" clears them on this phone, and signing in brings them back. (TC-LS44)
- The privacy page names them under what goes into my account. (TC-AC6b, TC-AC6e, TC-WB3)
### US-R390 The app's codes are explained, and a first card speaks plainly
*Added in batch 18 (#557, builder seat B9), jobs/read-chess-notation-explains-three-more-signs-2026-12-23 (LS39), from the second app audit (B2-13, B4-10): Read chess notation left out three signs the lessons use most, and the first cards of the lessons are written in move codes. The best known lessons are 21: the Italian Game and twenty more, named in gate 575. Thirteen of them had a code in the first paragraph.*
As a player who cannot read chess notation yet, I find every sign the lessons use explained on one page, and the first card of a well known opening tells me in plain words what it is about.
- Symbols also explains the three dots of a Black move, the marks ! and ? on a move, and the letter that says which piece goes (Nbd2), each with an example. (TC-LS39)
- Where the signs do not fit on my screen they scroll under a fade; Back and the tabs stay, and the quiz under them stands still when I answer. (TC-LS39)
- The first paragraph of the 21 best known lessons holds no move code; "What we're trying to do" keeps them. (TC-LS39)
- Until I have opened the notation page once, a first card with codes on it ends in one line, "New to these codes? Two minutes here". It opens the page over the lesson, and Back returns to that card. After that no card says it again. (TC-LS39)
### US-R326 The app works with no connection, and says plainly what needs one
*Added in batch 18 (#557, builder seat B12), jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23 (WB12), a job of the new area Website and stores he asked for on Wed 23 Dec 2026: store reviewers and train rides both test this.*
As a player on a train, I open the app and play, learn and review as ever; what cannot work without a connection tells me so at once.
- After one open with a connection everything opens with none: Home, every lesson, every puzzle, the drills, a game against the computer, and the review of a pasted or a stored game, graded by the real engine. (TC-WB12)
- Fetching games, friends, online games, a scan and signing in each say in one line that they need a connection, with Try again. Nothing waits for ever, also when the phone shows a signal and nothing comes through. (TC-WB12)
- Back online I open nothing again: the line goes, my new games come, I am signed in, and Try again opens what I had tapped. (TC-WB12)
- A first visit on a slow line keeps the app as soon as the app itself is in; the engine follows behind it. When the line breaks in the middle, the app is asked for again by itself, and Loading never stands there for ever. (TC-WB12)
- The page, the app and the lessons I get are always of one build, never the new page beside the old app or the reverse: the new build when all of it is in within three seconds, else the one on my phone, whole, and the new one the next time I open the app. What the app asks for later, like its lessons, is of the build I opened. The same when I open it again in the same tab, however soon. (TC-WB12p-x) *Added by the lead's order of 23 Dec 2026 on the landing; the same tab on 24 Dec.*
- The pages of text I read with no connection, the privacy page first, are of the app I have, from the first opening after an update; and a phone whose clock was wrong for a while gets the next builds like any other. (TC-WB12s, TC-WB12y) *From the final read of 24 Dec 2026, SS1 and SS5.*
- Where a network shows a page of its own instead of a file, as a hotel's sign in page does, nothing of it takes a file's place on my phone: on a good line again the app, its engine and the photo reader are there. (TC-WB12aa, TC-SC-062)
- On a line that hangs the app's words are true: a tournament I send twice is one tournament; Play nearby is off when the app says so (US-R331); Delete my account ends, says that my account is not deleted yet, and finishes at the next tap; and what did not work with a friend is said. (TC-WB12z, TC-WB12o) *From the final read, SS7.*
### US-R388 A phone that could not reach my account never writes over it, and a full phone loses nothing
*Added in batch 18 (#557, builder seat B2), jobs/an-offline-start-never-writes-the-phones-old-copy-over-the-account-2026-12-23 (AC17), from the batch's final read (findings ACCOUNT2-1 and ACCOUNT2-2, claude/agents/handover-557/account2.md). On a line that carries nothing the account was read from the phone's own cache, which held only the one small save that was waiting to go up; the app took that for the whole account and sent the phone's old copy over it. And on a phone whose store is full, a signed-in player's new progress was kept nowhere. What was tried is in claude/agents/AC17-offline-start-557.md.*
As a player with two phones, what one of them did is never undone by the other because it was offline for a while, or full.
- When my account cannot be reached, nothing of this phone's goes up: not my progress, not the board colours, not my puzzles. I keep using what is on the phone. (TC-AC17a, TC-AC17c, TC-AC17d, TC-AC17k)
- When the line is back the two copies are put together by the usual rules, both ways: what my other phone did stays, and what I changed last on this one goes up. (TC-AC17e, TC-AC17f, TC-AC17g, TC-AC17h, TC-AC17l, TC-AC17m)
- The board colours and my puzzles' points and solved puzzles follow the same rule: the account's are taken in before this phone's go up. (TC-AC17i)
- With no connection at all I am not signed in, I still have my phone's progress, and when I am back online, with nothing opened again, I am signed in and both copies are put together. (TC-AC17n, TC-AC17o)
- On a full phone, signed in, my new progress goes to my account within seconds, with its time, and the phone tells me so in words that are true for a signed-in player. (TC-AC17p, TC-AC17q, TC-AC17r)
- If that progress has not reached my account yet, Sign out with "Remove my data" asks me first, and clears nothing. Opened again with room, the phone has it back from my account. (TC-AC17s, TC-AC17t)
- A puzzle my other phone solved today is solved here after this phone's next backup, and playing it here is a practice run. One my other phone only finished with the answer shown is not made a solved one. (TC-AC17u, TC-AC17v, TC-AC17w, TC-AC17x)
- The app reads my account from the server only: an answer from the phone's own cache is a failed read, tried again later. (TC-AC17b, TC-AC17y)
### US-R411 When I delete my account, nothing of mine comes back into it, and nothing is deleted unless all of it can be
*Added in batch 18 (#557, builder seat B2), jobs/a-deletion-that-stops-half-way-puts-nothing-back-into-the-account-2026-12-23 (AC19), from the batch's final read (finding ACCOUNT3-1, claude/agents/handover-557/account3.md). Where Google's confirmation window could not be asked, the deletion went on all the same: every document was removed, and then the sign-in account itself could not be, because the sign-in was older than the few minutes the service allows. He was still signed in and the backup still ran, so seconds later all his progress and his chess.com name were back in the account he had been told was removed. What was tried is in claude/agents/AC19-deletion-half-way-557.md.*
As a player who taps Delete my account, either all of it goes, or I am told plainly what went and what did not, and nothing I deleted is ever written back.
- When Google cannot confirm it is me and I signed in a while ago, nothing is deleted, and the app says so and how to get there: sign out, sign in again, and delete within a few minutes. Signed in under four minutes ago, the deletion goes through without Google's window. (TC-AC19b, TC-AC19c, TC-AC19x, TC-AC19w)
- When I close Google's window, or a step is refused, nothing of my progress is deleted, the app says so, and my backup goes on as before. (TC-AC19d, TC-AC19h, TC-AC19i, TC-AC19x)
- When the deletion stops at the very last step (Google wants a fresh sign-in after all, or the line drops), my data is gone from the account and stays gone: coming back to the app, marking a lesson, a free look at the Coach, a hint choice, a sign-in that answers again and a username claim write nothing. (TC-AC19e, TC-AC19f, TC-AC19m, TC-AC19n, TC-AC19s, TC-AC19t, TC-AC19u)
- The words after such a stop say what is removed (my data in the account) and what is not (the sign-in account itself, and this phone's copy), and what to do. A second try that I close says the same, and still writes nothing; a later try finishes it. (TC-AC19l, TC-AC19r, TC-AC19o, TC-AC19g)
- If I open the app again after such a stop, I am signed out and told why, nothing is written, and what is on the phone stays until I remove it or sign in. The Account sheet says that signing in again removes it and starts a new, empty account, and that is what happens. (TC-AC19p, TC-AC19q)
- Signing out after such a stop does not ask me about a backup that could not be sent, and writes nothing either. (TC-AC19v)
- When the last step succeeds, every document that names me is gone, the phone is cleared and I am signed out; signing in afterwards starts a fresh, empty account. (TC-AC19j, TC-AC19y)
### US-R384 Nothing of mine goes to Google's Gemini
*Added in batch 18 (#557, builder seat B15), jobs/gemini-serves-the-owners-account-only-2026-12-23 (SC4), his answers 281 A and 292 A of Wed 23 Dec 2026: Google's terms do not allow Gemini in an app that people under 18 are likely to use, and until this job every signed-in player reached it through Photo to board. The owner's account is the one whose own document carries the developer mark, set in the Firebase console and writable by no client. Changed in the same batch by SC5 (US-R395): the phone reads a photo itself, so the scan buttons are everybody's again and no photo goes anywhere, the owner's neither.*
As a player, signed in or not, I am shown no button that would send a photo or a question of mine to Gemini, and I am never refused.
- A photo of a board is read on the phone, whoever I am, and my account is asked for nothing. New game has its two scan buttons against the computer, in Pass & Play and online, clear of everything else, upright, sideways and on a computer. (TC-SC4d, TC-SC4e, TC-SC4f)
- Review's why bubble has no Ask why, and no empty row where it stood. On the owner's account it is there. (TC-SC4d, TC-SC4e)
- The function that asks Gemini refuses every other account in one plain sentence, before it reads the request, counts it or sends anything, so a call sent past the screen gets nothing. Ask why does not ask Gemini at all since SC7 (US-R386). (TC-SC4a, TC-SC4b)
- The privacy page says the same: a photo is read on my own device and sent to nobody, Ask why is on the developer's own account only, and Gemini is named in the past. (TC-SC4c)
### US-R395 My phone reads a picture of a board itself, for free, with no connection, and the picture never leaves it
*Added in batch 18 (#557, builder seat B18), jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23 (SC5), his answer 281 A of Wed 23 Dec 2026 with its picture: "Read on the phone in a second or two, offline, at any age. Screenshots, book diagrams and photos of a screen first, wooden boards later." The reader is a small network of our own (board-reader-1.js), trained on this machine on pictures made by gates/board-reader/make.py from pieces this repository draws itself and from sets anybody may use (gates/board-reader/SETS.tsv names each with its license and its maker). It took the place of the outside reading the day it met the bar; until then a switch in chess.jsx held it back and Photo to board stayed as US-R384 had left it.*
As a player, signed in or not, I give the app a screenshot, a printed diagram or a photo of a screen, and I play on from that position.
- New game has Scan with camera and Upload a photo again, for everybody. Nobody asks me to sign in. (TC-SC5g, TC-SC5q)
- Find the board shows my picture with a frame on the board. Where the frame is wrong I drag a corner; near its place it goes there by itself. (TC-SC5e, TC-SC5h, TC-SC5l, TC-SC5r)
- Read the board takes 2 seconds or less on my phone and opens Check the board, with the squares the reader is least sure of marked. (TC-SC5d, TC-SC5i, TC-SC5k, TC-SC5r)
- The board stands the way my picture shows it. Which side is at the bottom comes from the pieces; where they do not tell, I am asked. (TC-SC5d, TC-SC5i, TC-SC5n)
- My picture goes nowhere. The app fetches the reader once, at my first scan and not before; after that a scan makes no request and works with no connection. A first scan with no connection tells me so in one line, and one that comes in after I left New game opens nothing over what I am doing. (TC-SC5a, TC-SC5f, TC-SC5j, TC-SC5o, TC-SC5p, TC-SC5t)
- On pieces it has never seen the reader gets at least 99 of 100 squares right on screenshots and 97 on photos of a screen and on printed diagrams. A reader that has not been measured so is not let in. (TC-SC5b, TC-SC5c)
- What it cannot read it says plainly: wooden boards cannot be read yet. Then I can set the board up by hand. A picture with no board in it, a grey wall say, gives me no made up position. (TC-SC5m, TC-SC5u)
- A photo that lies on its side or upside down, as a phone held flat over a book stores it, is read like the upright one. (TC-SC5v)
- Held sideways, my picture and its buttons keep clear of the phone's two side strips. (TC-SC5r, TC-SC5w)
### US-R386 I can ask why a move was good or bad and get an answer, if I say that I am 18 or older
*Added in batch 18 (#557, builder seat B15), jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23 (SC7), his own idea of 3:50pm ET and his answer A to question 292 of Wed 23 Dec 2026, with its picture: Claude in place of Gemini, for players who say they are 18 or older. Built and not open: no player sees Ask why until the function is deployed and has answered (his steps: claude/agents/sc7/his-steps.md). Not done on the day it was built, because no build run may ask Claude: the twenty questions about his stored games, each read against the engine, and what a real question costs. The tool for both is claude/agents/sc7/twenty.js.*
As a player I ask a question of my own about a move in my review, and I know who answers it and what goes there.
- Before my first question one window says that Claude, an AI made by Anthropic, answers, that my question and this game go there, and that it is for players of 18 and over. I say "I am 18 or older" or "Not now". Nothing is sent before I have said it, by the app or past it. (TC-SC7a, TC-SC7h)
- I am asked once. My yes is in my account and holds on my other phones. (TC-SC7h, TC-SC7i)
- Under More settings a switch shows my yes and takes it back. The next question is then refused, on every phone, and nothing goes to Claude. (TC-SC7f, TC-SC7j)
- Claude gets my question, the position, the move and the game's moves, and never a player's name, a clock time or a note, however the game I pasted is written. (TC-SC7b, TC-SC7h, TC-SC7q)
- I may ask 20 questions a day, and the whole app 200. When a limit is reached, also the one for the month, I am told in one plain sentence and my question stays in the box. (TC-SC7d, TC-SC7k)
- The twenty are mine as a person: who deletes his account and makes it anew with the same Google or Apple sign-in has no new ones that day, so nobody uses up the questions of the others. (TC-AC23t, TC-AC23u)
- When no answer comes I am told in one plain sentence, and with no connection I still read this game's earlier answers. (TC-SC7c, TC-SC7e, TC-SC7l)
- Signed out I am asked to sign in first, by the same small window the other parts use. (TC-SC7n)
- The window and the switch are whole on a small phone, on a phone held sideways and on a computer. (TC-SC7o)
- The privacy page says all of this, and that Ask why is not open to players yet. Today no player sees it. (TC-SC7g, TC-SC7m)
### US-R316 A quick tap never breaks a puzzle, and a move that waited is played on its own board
*Added in batch 18 (#557, builder seat B10), jobs/a-quick-next-never-breaks-a-puzzle-2026-12-23 (PZ18), from the final read of the batch on 23 Dec 2026: Start training, a right first move, Next puzzle within half a second, and the app stopped on "Something went wrong"; Reset in that time left a board on which no move was possible. The reply had been played on whatever board was up by then. The whole family was read: the reply, the win that plays itself out, a drill card's line, an online puzzle that comes late, the opponent's move in an online game, and what the last puzzle leaves behind.*
As a player who taps on before the last move has been drawn, I always have the board I asked for, whole, and I can move on it.
- Next, Previous, Reset, Back, a tab, a new game, Flip, Hint or a step back while the app is about to move: the right board, no error, and a move is possible. (TC-PZ18)
- Hint and Show in that moment are about the move I need next. (TC-PZ18)
- A drill opened after a step back in a puzzle, or after another drill's end card, starts clean: I can move, and Hint and my moves get their words. (TC-PZ18)
- An online puzzle that comes after I have gone on to something else is let go, and one I left for a game starts again when I come back. (TC-PZ18)
- My opponent's move in an online game never touches the puzzle, lesson or game I am on. When my clock is running I am told at once, over the board I am on: "Your move in the online game", what was played, Go to the game or Later. (TC-PZ18)
### US-R350 No switched-off piece is left in the code by batch 18
*Added in batch 18 (#557, builder seat B14), LY35, after LY28 deleted four pieces that sat behind false&& (Desk 235 A). Two new ones had come in the same batch: the more chip of the lesson's old note box (LS13 moved the note to the white bubble) and the house beside the menu on sideways pages (LY24, his yes on q3). Nothing could switch either on: each stood behind a literal false. The built app is the same without them but for two empty children that draw nothing. Two older ones of the lesson went with them: the sheet its note opened in until LS13 (nothing opened it since) and the one-row foot, drawn for a lesson neither upright nor sideways, which none is. The built app is the same but for their own text.*
As a player I see no difference; as a builder I read only code that can run.
- The lesson's note is in the bubble and no second more chip stands under it, with Hints on or off. (TC-LY35a)
- Sideways there is no house beside the menu: none on Home or on a lesson, and one on a game, at the left of its own top row. (TC-LY35b)
- A tap on the lesson's note leaves it in its bubble: no sheet comes over the board. (TC-LY35c)
- A lesson has one row of buttons at its foot, upright and sideways. (TC-LY35d)
- Home has no card headed Your coach or Continue: the coach's line and the Today card say it, as they did. The two were built and never drawn since #550. (TC-LY35e)
### US-R327 The app can move to a new address, and what I have saved moves with me
*Added in batch 18 (#557, builder seat B12), jobs/moving-to-a-new-address-keeps-saved-progress-2026-12-23 (WB4), a job of the new area Website and stores he asked for on Wed 23 Dec 2026: a phone keeps what the app has saved under the address it was saved at, so a new address would open empty. Off until a new address is set.*
As a player with months of lessons, puzzles and games at the old address, I open the new one and find all of it there.
- The old address says once that we have a new home. One tap opens it with everything: lessons, streaks, puzzles, games, reviews and settings. The menu, under More settings, has the way again. (TC-WB4)
- Nothing is deleted at the old address, so a move that breaks off costs me nothing: I tap again. (TC-WB4)
- When I have used both, a second move brings what is new at the old one and leaves what is newer at the new one. (TC-WB4)
- When the accounts I follow at the two addresses are more than the app keeps, my own stays, and the app says which one left the list, as it does between two phones. (TC-WB4)
- The icon on my iPhone's Home Screen keeps opening the old address. It tells me so, and three steps with a file take me to a new icon. (TC-WB4)
- Signed in, my lessons, ratings and lists also come from my account. (the account's own stories)
### US-R361 While I wait for an online game, or for a move in one, I can play something else
*Added in batch 18 (#557, builder seat B10), jobs/four-faults-of-online-play-beside-another-game-2026-12-23 (PL16), from the close read of PZ18 on 23 Dec 2026. A match found while I played the computer put the start position on that game's board, and my next move there was written over the game. "Computer thinking..." stayed over the whole next game when I left before the reply. A premove I had set waited until I came back, while my clock ran. After Later, a rematch's first move came without a word.*
As a player who is waiting for someone online, I play a puzzle or the computer meanwhile, lose nothing of it, and am told when it is my turn.
- Leaving while an opponent is looked for, I read once that the search goes on. (TC-PL16)
- When the match is found, the game I am playing stays as it is and is kept; a card says "Match found", who I play and with which side, with Go to the game and Later, on a puzzle too, with clocks or without. (TC-PL16)
- My premove is sent when the reply comes, wherever I am; if the reply has made it impossible, the card tells me that it is my move. (TC-PL16)
- "Computer thinking" goes with the game it belongs to. (TC-PL16)
- A rematch is a new game to the card: Later in the last one does not silence it. (TC-PL16)
### US-R341 What I paste is kept, or the app says what was not
*Added in batch 18 (#557, builder seat B10), jobs/pasted-games-keep-everything-he-pastes-and-say-what-they-cannot-2026-12-23 (RV71), from the final read of the batch on 23 Dec 2026. On a phone full of kept reviews the app said "This device is out of storage space, so new progress is not being saved" though the oldest reviews made room and all of it was kept. Of several games in one paste only the first was read. A pasted game that my account also holds kept its grey first guess after its review. On a small screen the card had no room for Black's name.*
As a player who pastes games, I find every one of them in Your games, or I read what could not be kept.
- The line about storage comes only when something of mine really could not be saved; the oldest kept reviews make room first. (TC-RV71)
- Several games in one paste are all read: the first is reviewed, the others are in Your games, and a line says how many could not be read. (TC-RV71)
- A result written only after the moves is the game's result; a game typed in long notation (e2e4, Bb5xc6) is the same game; a half-read game is replaced by its own corrected text and by no other game. (TC-RV71)
- However else its moves are written it is the same game too: Nbd2 where Nd2 is enough, a capture without its x, a check without its +. (TC-RV71) [batch 18, B46: the second reader's finding 11]
- Two games pasted as plain moves, one under the other with no result between them, are two games. Where the second begins in the middle of a line the app says that move 1 is there twice. (TC-RV71) [batch 18, B46: the second reader's finding 10]
- Your games keeps 200 pasted games, and says which one went when a new one takes its place. (TC-RV71)
- A pasted game that my account holds has one card, with its review's counts for my side. (TC-RV71)
- When that account goes off my list, the game's pasted card is back with its counts. (TC-RV71) [batch 18, B46: the second reader's finding 12]
- The card shows both names and the date, whole, on every phone; a grade filter does not wait for a pasted game nobody has reviewed. (TC-RV71)
### US-R367 After a game every door opens the same review
*Added in batch 18 (#557, builder seat B10), jobs/after-a-game-every-door-opens-the-same-review-2026-12-23 (PL17), from the second app audit's finding B4-02, 23 Dec 2026. A finished game had two doors to its review: the magnifier said "You vs Pip, 0-1" and "You resigned", marked my side and kept my mistake for practice; the row Analyze in the More sheet said "White vs Black", marked nobody and kept nothing.*
As a player who has just finished a game, I get the same review whatever I tap.
- The row in the More sheet is called Review this game, in the middle of a game and after it. Analyze is the name of the free board only. (TC-PL17)
- By either door the review names both players, says the result and how the game ended, marks YOU on my side, and keeps the same moves of mine for practice. (TC-PL17)
- In the middle of a game against the computer the review knows my side too, and Back to your game gives me the game as I left it. (TC-PL17)
- Online the button at the end and the magnifier beside the moves open the same review as well, with both ratings, however short the game was. (TC-PL17)
- While a game with a person online runs there is no magnifier and nothing else that asks the engine, on my phone and on another phone of mine that has the game open. The moment it is over both are there, and nothing else on the row has moved. (TC-PL17)
- On a phone held sideways the row under an online game's moves says LIVE only while the game runs; when it is over it says which move is on the board. On an iPad held sideways the way from an earlier move to the last one says LIVE while the game runs, and Last move when it is over. (TC-PL17)
- Before there is anything to review the row is dimmed, and a game without a result shows no star for one. (TC-PL17)
### US-R376 The games I play here are kept in Your games
*Added in batch 18 (#557, builder seat B10), jobs/games-played-here-are-kept-in-reviews-list-2026-12-23 (RV79), from the second app audit's lead B4-lead-1, 23 Dec 2026. A game played here against the computer or on one device was not kept: after Back to games the list had no row for it, Play opened a new game, and there was no way back to its review, though a pasted game (RV57) is kept.*
As a player who plays here, I find the games I have finished in Your games, with their reviews.
- A finished game of ten half moves or more is one card in Your games, under the words Played here: against the computer, on one device, online. (TC-RV79)
- The card names the other side and says Won, Lost or Draw from my side; a game on one device shows both names and the bare result. (TC-RV79)
- The card of a game on one device counts the moves of both players, as a pasted game's does. (TC-RV79) [batch 18, B46: the second reader's finding 16]
- Review from the game's last screen is that card's review, and the card carries its counts when I am back at the list; after I close the app the card is still there, and a tap opens the stored review with nothing analysed again. (TC-RV79)
- The list keeps my last 30 games played here, apart from the 200 pasted ones. (TC-RV79)
- The bin on the card asks first and removes it for good; an online game is kept once, and one I removed does not come back. (TC-RV79)
- No game is shown twice: one that my account's list holds itself has that account's card alone. Filter has Played here beside Pasted and my accounts, and the name box finds these games by the words. (TC-RV79)
### US-R213 A move that loses to mate in one is never praised with a fork, pin, threat or attack reading
*Added in batch 14 (#553), jobs/fork-reading-fires-on-a-move-that-is-mated-2026-11-13. Found by the checker on t173: Nc6 read as a fork of queen and rook while Rb1 mates. classSwept {found: 1, fixed: 1, left: 0}: the one place a reading for a move is decided is `concreteRead` (every hint, drill and Review sentence takes it from there); its guard sits above every positive branch (mate2, forkcheck, threat, take, save, matethreat, fork, pin, attack), so none can fire on a mated move. No player-visible wording changes in this build, which only proves the guard (landed #550) over 150 library positions.*
As a player asking for a hint or reading a reason, I am never told a move forks, pins, threatens or wins something when the opponent has a mate in one against it.
- Over every legal move of 150 library positions and the job's fixtures, a move that allows mate in one has no concreteRead reading at all. (TC-R306)
- The guard does not silence real readings: unmated moves still read, and the real fork Nc7 still reads "Your knight can attack the rook on a8 and the rook on e8 at once." (TC-R306, TC-R307)
### US-R214 The blue buttons read white on a deeper blue
*Added in batch 14 (#553), jobs/primary-blue-buttons-get-white-text-on-a-deeper-blue-2026-11-15. Kunal's pick in chat (option D of six): "Yeah, white text on a deep blue. I think that's the best one. Go for it." No amber call: the colour is his. classSwept {found: 43, fixed: 43, left: 1}: every place a button paints the accent as its fill and takes --acInk for its ink (42 lines in chess.jsx, found by listing every line that names acInk) now paints the new fill token --acf; the tokens are set once on the app root from the theme's `fill` (Ocean #2b65a8; no other theme has one, so their fill is their accent and their ink stays the dark ink of A11Y-02). Left: the faint text shadow is on the three shared button styles (btn, the footer button style, navBtn) and not on the hand-styled accent buttons, which keep the plain white.*
As a player on the default blue theme, the blue buttons (Analyze game, Fetch, and every button sharing their style) show white text on a deeper blue, readable at 4.5 to 1 or better, and no other button changes.
- Ocean's primary buttons are filled #2b65a8 under the same gradient, white ink with a faint shadow (0 1px 1px, black 25%), at kunal761 and 320x568. (TC-R308)
- The accent #5b9bd5 stays the accent: borders, ticks and highlights do not change; the eleven other themes keep their accent fill and dark ink. (TC-R309)
### US-R215 The puzzle board stays on screen and above the tab bar when the text is larger
*Added in batch 14 (#553), jobs/the-suite-varies-seven-geometries-and-exactly-one-font-so-no-gate-covers-a-larger-accessibility-font-2026-10-06. Covered in spirit by "the board is sacred" (a larger font is a row growing). classSwept {found: 1, fixed: 0, left: 5}: the suite had no larger-text input at all; this adds one (gates/drive/textscale.js) and one screen (Puzzles trainer). Left: the other screens that size the board from text above and below it (Tactics is width-bound and does not move, measured; Play, Review, the Mistakes drill, lessons), the other four of the drill seven geometries, and the job's control-row budget.*
As a player who has set a larger text size, the puzzle board is still fully on screen, ends above the tab bar, and does not change size once settled.
- At 320x568, 375x667 and 375x761, with the text 1.6 and 2.4 times its size, the board's right edge is inside the viewport, its bottom is above the tab bar, and the screen needs no scrolling. (TC-R319)
- The larger text really moved the screen (text height up, the board pushed down) before any of this is read. (TC-R318)

### US-R233 Puzzles in a half-width computer window use the phone layout
*Added in batch 14 (#553, builder seat B3), jobs/puzzles-in-a-computer-window-at-half-width-switch-to-the-phone-layout-below-a-set-width-2026-11-18; Kunal's pick on questions/FB-15 (9:22pm EST Tue 17 Nov 2026): "Below a set width, switch to the phone layout". The set width is the window's height: the app's one layout switch (DSK-12) takes the two-sided layout only when the window is wider than tall, with a 4 percent dead band at square.*
As a player doing puzzles in a computer browser made half the screen wide, I get the board on top and the buttons under it, as on my phone; in a wide window I keep the board beside the panel; and dragging the window's edge does not make the page flicker.
- At 960x1080, 840x1050 and 720x900 (and on my phone) every puzzle control is under the board, on screen, overlapping nothing, and the page does not scroll. (TC-R368)
- At 1280x800 and 1920x1080 every control is beside the board. (TC-R369)
- Walking a window across square changes the layout once each way, and a 10px drag either side of square never changes it. (TC-R370)

### US-R242 On the smallest phones a Best button in the game's row opens the best moves
*Added #553 B3, jobs/short-upright-boards-sized-to-height-2026-11-12, his pick (1) on Desk card 82 (run-answers orchestrator-B14-PREP7B-2026-11-24). Amber: flags/amber-553-play-best-button.*
As a player in a game from a scanned board on a phone where the move list is a closed sheet, one tap on Best shows me the three best moves, and closing the sheet puts them away, with no bubble and no popup over the board.
- The bottom row carries a Best moves button (a white star) after Forward, and all seven buttons are 44 by 44 and inside the screen; where the move list is not a sheet the row is as it was. (TC-R402)
- A tap on Best opens the Moves sheet with the BEST row on screen, the button shows pressed, and the board does not move. (TC-R403)
- A second tap closes the sheet and the BEST row goes. (TC-R404)

### US-R244 In the Home Screen app a lesson's board is as wide as the phone
*Added #553 B3, jobs/the-lesson-board-shrinks-to-half-width-in-the-home-screen-app-because-fit-measures-against-761-not-812-2026-11-24 (P1, his report of 24 Nov 2026: "the screen is horribly distorted").*
As a player using the app from its Home Screen icon, every lesson shows its board at the width of the phone, as it does in the browser, from the intro to practice.
- In the Home Screen shell (a layout viewport short by the top inset under a page as tall as the screen), every lesson state's board is at least 90% of the screen's width at 375x812, 320x568, 390x844 and 430x932. (TC-R416, TC-R417)
- The Puzzles board in the same shell is at least 90% of the width too. (TC-R418)

### US-R304 On an iPad the lesson board fills the width, and Tactics' pieces fill their squares
*Added in batch 18 (#557, builder seat B13), jobs/ipad-lesson-board-and-tactics-pieces-fill-their-room-2026-12-23 (LY33): one of the app audit's other fixes Kunal picked on question 267, 23 Dec 2026, from its findings A5-08 and A6-10 - "The lesson board on tablets is sized as Tactics' is, from the room really left under its two rows: 820 wide, not 763. Tactics and Strategy size each piece from its square, without the 37 point cap, so the pieces grow with the board as in Puzzles." Until then an iPad's lesson left 89 points empty under its rows, and a piece on Tactics was a third of its square.*
As a player on an iPad, a lesson's board is as big as the screen allows, and the pieces on Tactics and Strategy are as big as their squares.
- Upright, the lesson's board is the screen's width, as Tactics' is, with both rows under it whole on the screen and no scrolling, in the browser and from the Home Screen icon. (TC-LY33b, TC-LY33c, TC-LY33e)
- Going from a lesson to Tactics the board does not jump: the two start at one height, and on a phone Tactics' board starts where Puzzles' does. (TC-LY33e, TC-LY33i)
- It stays the same size in the same place from the demo to the end of practice. (TC-LY33d)
- On Tactics and Strategy a piece has the size it has on every other board, its square drawn 1.06, on every device. Batch 18 B14, 24 Dec 2026: the orchestrator laid the finished screens beside the pictures Kunal approved, and on his phone the pieces were 37 wide in a square of 46.9, where Puzzles, lessons, games and Review draw them 49.7. The turns and First steps follow the same rule. (TC-LY33f, TC-LY37h, TC-TS12i, TC-LS30)
- On a phone they are as wide as Puzzles' on the same screen, and the lesson's board is the screen's width as it was. (TC-LY33g)

### US-R245 In lesson practice a right move's line starts with my place in the lesson
*Added #553 B3, jobs/lesson-practice-small-defects-2026-11-13, his pick A on Desk card 83 (run-answers orchestrator-B14-Q10-2026-11-24).*
As a player practising a lesson line on my phone, after a right move I always see where I am, because the count comes before the move and its note, which may be cut short.
- A right move's confirm line reads '<N> of <M> · ✓ <move>, correct: <note>', the count first; the prompt before a move, a miss and a free run's 'move N' keep the count where it was. (TC-R419)

### US-R246 The review holds on every move of my own games, not just one famous game
*Added #553 B3, jobs/widen-the-input-space Part 1 and Part 2 (the corpus: docs/fixtures-kunal-40, settled 18 Sep 2026).*
As a player reviewing my own games, every explanation is right about the move I actually played, on every move of every game, because the review is checked over forty of my own games and not only the Opera Game.
- No move's explanation offers the move I played as the other try. (TC-R421)
- Every move an explanation names is a legal move where it is named. (TC-R422)
- The explanation's word for who is better agrees with the engine's number. (TC-R423)
- Each side's grade counts add up to the moves that side played (a move with one legal choice is left out, as chess.com does). (TC-R424)
- The check runs on his recorded games, and any game whose review cannot be made is named, not dropped. (TC-R420)

### US-R247 The Home card's label and every text box's edge are readable
*Added #553 B3, jobs/readability-check-2026-11-12 (A11Y-14 and A11Y-08 of docs/readability-check-2026-11-12, his pick 'Batch 10, serious first'). Amber: flags/amber-553-new-here-label-ink, flags/amber-553-text-box-edges.*
As a player, I can read the 'New here? Start here' label on Home and see where every text box and picker begins and ends.
- The 'New here? Start here' label reads at least 4.5:1 on its card. (TC-R425a)
- Every text box and picker edge reads at least 3:1 against the card behind it, with no box changing size. (TC-R425b)

### US-R252 A screen I leave alone stops animating
*Added #553 B3, jobs/speed-check-regressions-2026-11-12 (SPD-10 of docs/speed-check-2026-11-12). Amber: flags/amber-553-roadmap-glow-stops.*
As a player who leaves the Puzzles roadmap open, the active tier's glow pulses a few times on arrival and then rests, so the phone is not kept busy.
- The glow repeats at most four times and has stopped 11 seconds after the roadmap opens. (TC-R436)
- The app does not fetch the chess engine while I sit on Home after opening it; it starts when I go anywhere else, or after a few seconds on Home. (TC-R438; amber flags/amber-553-engine-starts-after-home)

### US-R253 Opening Review answers at once, however many games I hold
*Added #553 B3, jobs/speed-check-regressions-2026-11-12 (SPD-06 of docs/speed-check-2026-11-12). Amber: flags/amber-553-games-list-draws-in-steps.*
As a player with hundreds of stored games, tapping Review shows the list straight away; the rows further down are drawn a moment later, before I can scroll to them, and every row, the search, the filters and both more-games buttons stay where they were.
- The first frame with games draws at most 50 rows and the whole first page of 200 is drawn within 3 seconds, with Show more games under it. (TC-R437)

### US-R255 A mistake a review saves to my drill is still there when I come to drill it
*Added #553 B2, jobs/a-mistakes-card-stored-with-its-played-move-can-be-dropped-by-the-home-screens-regrade-2026-11-24. Amber: flags/amber-553-review-cards-keep-their-grade.*
As a player who reviews a game and then goes back to Home, every Mistake and Blunder the review saved to the Mistakes drill is still in the deck; only the cards chosen by the old grading are re-checked, as I asked on 12 Nov.
- Every card my reviewed games capture is still in the deck after Home, in the session and after reopening the app. (TC-R442, TC-R443)
- An old card where I played the best move still leaves the deck, and an old real blunder stays, re-graded. (TC-R444)

### US-R256 The lowest buttons on Play and Review are clear of the home indicator
*Added #553 B2, jobs/play-and-review-bottom-rows-sit-inside-the-home-indicator-band-2026-11-23 and jobs/landscape-review-controls-cross-the-bottom-inset-and-two-buttons-are-30-tall-2026-11-23. Amber: flags/amber-553-bottom-rows-clear-the-home-indicator.*
As a player using the app from my Home Screen, every button in the bottom row of Play (against the computer, Pass and Play, during a game and after it) and of Review ends above the home indicator, upright and sideways, so a tap never lands on it; the board is as big as before.
- The checks see the insets my phone reports and find each row's buttons. (TC-R445)
- Every button in the row ends at or above the safe bottom, at 375x812 in the app and in Review sideways at 812x375. (TC-R446)
- The board is no smaller, and Review's Back and More still take a tap over 44 of height. (TC-R447)

### US-R257 A review of a long game finishes, however long its endgame thinks
*Added #553 B2, jobs/one-of-his-games-never-finishes-its-review-it-stalls-at-move-68-of-103-2026-11-24. Amber: flags/amber-553-a-silent-search-is-asked-before-it-is-dropped.*
As a player reviewing one of my long games, the review reaches its summary even when the engine thinks silently for a long time over an endgame position; only an engine that has really stopped answering is given up on.
- The check holds one engine search silent for longer than the app's limit, and the review still reaches its summary. (TC-R448)
- A search that is silent but still answering is waited for, not searched again. (TC-R449)
- An engine that answers nothing is still given up on at the limit. (TC-R450)
- His long endgame game (chess.com 815423510804, 103 plies) is reviewed with a bounded amount of engine work: every review worker has the 64 MB table his q10 answer B chose, the whole game costs at most 240 M nodes and its costliest position at most 81 M. Added #554 B3 (jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25); the time is reported, the work is what is checked. (TC-R535)
### US-R254 Starting a new review while another is open never shrinks the board on the way
*Added #553 B1, jobs/the-lesson-board-paints-half-width-for-its-first-half-second-on-entry-2026-11-25 (re-titled: Review's analysis-wait flash at the board floor). Amber: flags/amber-553-review-fit-loop-off-while-analysing.*
As a player who reviews a game and then starts another analysis, the waiting screen shows its board at its own size and the review's board comes in at its own size; no frame in between paints a board smaller than the waiting screen's, however the new analysis was started.
- From the moment the second import starts to the settled review, no frame paints a board narrower than the waiting screen's own size at 375x679 and 375x812. (TC-R441)


### US-R345 Until I have started a lesson, Start a streak opens my first one
*Added in batch 18 (#557, builder seat B13), jobs/start-a-streak-never-lands-in-discover-for-somebody-who-has-no-lesson-yet-2026-12-23 (HM19), from the review screens reader's finding 14 - "A player who solved one puzzle, or has one mistake card, and never started a lesson still lands in Discover from Start a streak. The test in the code is the New here card's own, not 'no lesson started'." It goes on from HM11, which did this for a player who is new to the app.*
As a player who began with puzzles or with my own games, the day's lesson is one tap away the first time too.
- With a solved puzzle or a mistake card and no lesson started, the streak card opens my first lesson, the one I would have got when I was new; closing it brings me Home. (TC-HM19b, TC-HM19c, TC-HM19d)
- The coach's Learn, when only the lesson is left of the day, goes the same way. (TC-PZ16d)
- Once I have started a lesson nothing changes. (TC-HM19e)

### US-R346 One review runs at a time, and one I left half done can be finished later
*Added in batch 18 (#557, builder seat B13), jobs/two-reviews-never-run-on-the-same-engines-at-once-2026-12-23 (RV72), from the review words reader's findings RW1, RW2, RW9 and RW12 - "He starts a review, plays a short game while he waits, and taps Review at its end. Both reviews then search on the same engines and write the same progress line: it climbs to 50 percent, falls to 14, climbs to 37, reaches 84 and falls to 37 again, and the second review opens after 106 seconds where about 36 were due. The first game's 'Your review is ready' can never come." The rule taken: the review asked for last runs, and the one before it is ended with what it had finished kept.*
As a player who plays on while a review runs, I get the review I asked for last without waiting for the other, and lose nothing of the other.
- When I start a second review the first one stops, and the waiting screen tells me at which move it waits. Its count is the second game's and only goes up. (TC-RV72a, TC-RV72b, TC-RV72c)
- The first game's card says how far its review came, "Reviewed 23 of 79 moves", and a tap goes on from there. The same after I stop a review myself, or the app is closed. (TC-RV72d, TC-RV72e, TC-RV72h)
- When it is done, "Your review is ready" comes for it as for any other. (TC-RV72f, TC-RV72g)
- That card never comes up under a sheet I have open; it waits until I close the sheet. (TC-RV72p)
- A game I played here gets a card in Your games, "Played here", when its review did not finish. (TC-RV72h)
- A review I already have stops nothing: it opens over the one that runs, which goes on under it. Back leads to that one's waiting screen, and when it is done the card "Your review is ready" comes over the review I am reading, which stays until I tap Open the review. (TC-RV72q, TC-RV72r, TC-RV72s, TC-RV72t)
- When I pick a deeper level in a review that stands over a running one, that one stops, and a note says where it waits: "Your other review waits at move 23 of 79." (TC-RV72u)
- Stop review leads to my games list, and so does Back to games when a review has failed, also when another game's review was still open when I asked for this one. (TC-RV72v) [batch 18, B46: the second reader's finding 4]
- As the developer, a game in progress that I reviewed at Deep stays at Deep when a move comes in, its new moves are counted in moves, as the list counts them, and they stop being added when I leave it and go on when I am back. (TC-RV72i, TC-RV72j, TC-RV72k, TC-RV72l, TC-RV72m, TC-RV72o)
### US-R351 A day streak that has ended is not shown as if I still had it
*Added in batch 18 (#557, builder seat B13), jobs/a-streak-that-has-ended-is-not-shown-as-if-it-went-on-2026-12-23 (HM20), seen while the one daily goal was built (PZ16): two days after my last lesson or puzzle Home said "7-day streak" and "any one keeps your streak", Puzzles and the coach said it too, and the next puzzle made it "1-day streak".*
As a player with a day streak, I see it while I can still keep it, and not after.
- On a day that has its lesson or puzzle, and on the day after, Home, Puzzles and the coach show my streak; on the day after Home also says it is at risk. (TC-HM20a, TC-HM20b)
- From the second day on it is gone from all three, and Home's card says "Start a streak". (TC-HM20c, TC-HM20d, TC-HM20f)
- My next lesson or puzzle starts a new one, at 1. (TC-HM20e)

### US-R420 On a new player's Home the cards do not touch
*Added in batch 18 (#557, builder seat B8), jobs/a-gap-between-the-today-card-and-the-new-here-card-on-home-2026-12-24 (HM23): the build's note of 9:20am ET and the orchestrator's yes of 9:58am ET, Thu 24 Dec 2026. The Today card and the blue New here card stood against each other.*
As a new player, I see two cards on Home, not one of two colours.
- Between the Today card and the New here card is the gap that other cards have. (TC-HM23)
- Home is no taller for it, and nothing else on it has moved. (TC-R413, TC-R414, TC-HM-008)

### US-R320 Home's coach line says what it opens, and a player with no games starts with a lesson
*Added in batch 18 (#557, builder seat B13), jobs/homes-coach-line-says-what-it-opens-2026-12-23 (HM18), from the app audit's finding A1-12 - "The line names a lesson ('New to chess? Lock in the endgame basics') but opens Your coach, where that lesson is the sixth row. He chose that it opens the coach (25 Nov), so the words change, not the door: 'Your coach: today's plan'. On the coach screen a player with no games gets the plan in the order lesson, puzzles, then import a game."*
As a player on Home, the line about my coach tells me where it goes, and if I have no games yet the plan starts with something I can do.
- The line reads "Your coach: today's plan", whatever my strength, and the screen it opens has those two headings. (TC-HM18a, TC-HM18b)
- With no games the plan is a lesson, then the day's puzzles, and the import comes last. (TC-HM18c)
- When my streak is at risk the line says so first, as before. (TC-HM-045)

### US-R258 Tapping the slim coach line on Home opens the Mastery plan
*Added #553 B3, jobs/the-mastery-plan-sheet-cannot-be-opened-since-the-home-coach-card-stopped-rendering-2026-11-25; his q28 pick A, 25 Nov 2026. Amber: flags/amber-553-coach-line-opens-the-plan. Related: US-HM-09 (the coach line's one row and its at-risk wording, unchanged).*
As a player on Home, tapping the coach line opens my coach's plan - Today's plan, the training rows and the Mastery plan with its Run rows - over Home, and the suggested lesson is one tap further, as the plan's Coach's pick.
- From Home at his phone, the small phone and the shorter column, a tap on the coach line opens the plan sheet, and its Run rows can be scrolled to and tapped. (TC-R451)
- Where Home has no room for the coach line - a game in progress on a full Home, a phone held sideways with a game, the smallest phone held sideways - a Coach button in the foot row opens the same plan by the same rule. (TC-PL10-07, TC-HM13-03, TC-LS27-04; batch 18, #557, B11)


### US-R259 The lesson note's "more" chip is easy to hit
*Added #554 B2, jobs/the-lesson-complete-more-control-is-a-62x22-tap-target-2026-11-27 (the #553 auditor's finding).*
As a player reading a lesson note that does not fit its box, a tap on the small "more" chip - and anywhere in the 44-point square round it - opens the whole note.
- At his phone, the small phone and the shorter column, the 44 square round the chip lies inside the note box and a tap on its bottom edge opens the note; the board does not move. (TC-R470a..c)

### US-R289 After practice a lesson keeps its own move buttons
*Added in batch 18 (#557, builder seat B5), jobs/one-set-of-move-buttons-in-lessons-2026-12-23 (LS22): one of the 47 audit fixes Kunal picked on question 267, 23 Dec 2026 (A5-11). Until then practice on a phone held sideways and on a computer drew a second row in the column - first, back, LIVE, forward, last, thin and 36 tall - and that row was the only way to step back once practice was over.*
As a player who has just finished a lesson's line, I step back through it with the same two triangles I used in the demo.
- Before, during and after practice there is one set of move buttons and no LIVE, upright, sideways and on a computer. (TC-LS22b)
- When practice is over Back a move stands at the left end of the lesson's row and Forward a move at the right end, solid triangles of 44, and they step the whole run one move at a time, each switched off at its own end. (TC-LS22c, TC-LS22d, TC-LS22e)
- The board does not change size or place while I step, and upright the moves line keeps every move, with the one on the board marked. (TC-LS22f, TC-LS22g)
- A run that ended another way - a mate that is not the lesson's, or a line that plays on to its mate - steps through what was played. (TC-LS22h)
- Playing Black, the line that says what the bulb costs is there before my first move, and switching the bulb on and off before that move costs me nothing. (TC-LS22i)

### US-R290 Lessons keep my place: the list comes back where it was, and a lesson opens where I stopped
*Added in batch 18 (#557, builder seat B5), jobs/lessons-keep-your-place-2026-12-23 (LS18): one of the 47 audit fixes Kunal picked on question 267, 23 Dec 2026 (A5-06, A5-07). Until then closing the 41st opening put the list back at its top, about four screens away, and Home's Continue opened a lesson I had left at move 3 of 5 with its intro card and the demo at its start.*
As a player who leaves a lesson half way, I find the list and the lesson as I left them, also tomorrow.
- Closing a lesson brings the list back at its row, whole and where I tapped it, marked for a moment; the open sections and the words in the filter are as they were. (TC-LS18c, TC-LS18d, TC-LS18e, TC-LS18f)
- If I went on with Next, the row of the lesson I leave is the one on the screen. (TC-LS18g)
- A lesson opened again - from its row, from Home's Continue, after the app was closed - is at the demo or practice move where I left it, with the same note and position; the demo stands still until I press Play. (TC-LS18i, TC-LS18j, TC-LS18m)
- The same in one of a lesson's other lines, with that line's own words, and in an ending where the king picks its own replies. (TC-LS18k, TC-LS18l)
- In such an ending the bulb has a move for me wherever I come back, also off the demo's line when I left before the king had answered. (TC-LS18q)
- The intro card is for my first visit to a lesson. A lesson I finished opens at its demo, without the card. (TC-LS18h, TC-LS18n, TC-LS18o)

### US-R291 Sideways, Look and feel shows the board and the choices together
*Added in batch 18 (#557, builder seat B5), jobs/look-and-feel-sideways-in-two-columns-2026-12-23 (LY32): one of the 47 audit fixes Kunal picked on question 267, 23 Dec 2026 (A1-04). Until then the sideways sheet was the upright one: no colour showed when it opened, and with the last colours in view less than half of the board did.*
As a player holding the phone sideways, I pick a colour or a piece set and see it on the whole board at once.
- The board stands at the left, as high as the sheet; the twelve colours, the four piece sets, the four carved sets (US-R451) and the two rows are at its right, all on the screen, and nothing scrolls. (TC-LY32b, TC-LY32c)
- Each choice is 44 points or more both ways, and nothing of the sheet is in a side strip or under the home bar. (TC-LY32d)
- A tap on a colour or a piece set changes the board at once, and the line over the choices names it. (TC-LY32e, TC-LY32f)
- On the smallest phone the board stays whole while the choices scroll beside it. (TC-LY32h)
- Upright the sheet is as it was. (TC-LY32i)

### US-R363 Sideways, Review uses the whole screen
*Added in batch 18 (#557, builder seat B7), jobs/reviews-list-and-waiting-screen-use-the-width-held-sideways-2026-12-23 (LY36): Kunal's answer A on question 307, Thu 24 Dec 2026, picked on a
picture. Until then the list of games and the screen that shows while a review runs stood in a column 302 wide in the middle of 761: names were cut, and the waiting board was 112 wide with Stop
under the fold.*
As a player holding the phone sideways, I read my games and watch a review run without anything cut or out of sight.
- The list is as wide as the screen, up to the menu button, and none of its words is cut, with Add games closed or open. (TC-LY36b, TC-LY36c)
- Nothing of it is under the tabs, the menu button or in a side strip. (TC-LY36d)
- While a review runs the board stands at the left, as tall as the screen, with Stop, the count, Keep the app open and the puzzle beside it, and nothing scrolls. (TC-LY36e, TC-LY36f)
- Stop asks in place: the board and the count do not move, and Keep going brings back what stood there. (TC-LY36h)
- The board never changes its box while the review runs. (TC-LY36i)
- Upright, on an iPad and in a computer's window nothing is different. (TC-LY36j)

### US-R312 Sideways, New game shows every choice at full size
*Added in batch 18 (#557, builder seats B3 and B5), jobs/smallest-text-is-12-points-board-letters-grow-with-the-board-2026-12-21 (LY27, its gap of 23 Dec): Kunal's answer A on question 268, "two halves", picked on pictures. Until then the sheet was one narrow column shrunk to 75 to 86 in a hundred, so its words were 9 to 10.4 points on the glass and its buttons 33 to 38.*
As a player holding the phone sideways, I set up a game without peering at small words, and Start game is always under my thumb.
- The six opponents and the two scan buttons are at the left; White or Black, Coach mode, Time and Start game are at the right. (TC-LY27n)
- Every word is 12 points or more and every button 44 or more, and nothing is shrunk. (TC-LY27l, TC-LY27m)
- Nothing scrolls and no words are cut. On the smallest phone the choices alone may scroll when a long note or the way back to a game takes a line. (TC-LY27o)
- Start game stays in one place whichever opponent I pick, on the opponent screen, over a game I have not finished and from Review. (TC-LY27q)
- Nothing is in a side strip or under the home bar. (TC-LY27p)
- Upright, and in a computer window, the sheet is as it was. (TC-LY27r)

### US-R260 The Play moves panel's step buttons are easy to hit when the phone is sideways
*Added #554 B2, jobs/sideways-play-moves-panel-transport-buttons-are-30-tall-with-a-30-tap-2026-11-25 (filed by #553 seat B2).*
As a player with the phone sideways, a tap on or just beside the First, Previous, Next or Last move buttons under the move list steps the game; each takes a tap over at least 44 points of height though it is drawn 30 tall, and the rail and the board do not move.
- At 812x375, 730x375, 844x390 and 667x375, in a game against the computer and in Pass & Play, each of the four buttons takes a tap over at least 44, and a tap just above or below one steps. (TC-R471a..c)


### US-R261 Review shows the best three lines and the idea behind each, as cards
*Added #554 B3, jobs/review-shows-the-best-three-lines-and-their-ideas-as-line-cards-2026-12-01 (his card 100, pick A). Built in the reading that removes nothing, pending his word: the cards come with the engine line, under it in the review band.*
As a player reviewing a game with the engine line on, I see the engine's best three lines of the position on screen as cards - each with its rank, its first move and score, the line, and one sentence on its idea read off the line - and the board shows their first moves as numbered arrows; a tap plays a line on the board, and the solid triangles step it with a note at each move. The board does not shrink or move.
- With the engine line off, no cards and no numbered arrows. (TC-R538a)
- With it on, three cards ranked 1-3, each with a score, a line of four to six moves and an idea that starts with its own first move. (TC-R538b)
- Three numbered arrows on the board. (TC-R538c)
- The board's width and top are unchanged. (TC-R538d)
- A tap plays line 1; the triangles step it on and back, a note per move. (TC-R538e)

### US-R262 While a move's explanation is still coming, a button shows the eval graph in its place
*Added #554 B2, jobs/review-a-small-switch-shows-the-eval-graph-in-place-of-a-coming-explanation-2026-11-20 (his comment on Q50; q4; q12 A, 1 Dec 2026).*
As a player reviewing a game, when a Brilliant or Great move's explanation is still coming, I can tap a graph button to see the eval graph in the explanation's box instead, and tap it again for the words; the words stay the default. The button is on the bottom row where seven buttons fit at 44 wide (364 wide and up), and in the explanation box's corner below that; it goes when the explanation is final.
- The button is there while the explanation is coming: on the bottom row as one of seven, 44 wide or more, 6 apart (364 and up), or in the box's corner (under 364). (TC-R540a)
- Before any tap, the words. (TC-R540b)
- One tap: the graph in the box, the words hidden, the review not jumped. (TC-R540c)
- Another tap: the words again. (TC-R540d)
- Once the explanation is final, the button is gone and the row is six again. (TC-R540e)

### US-R263 I can send a long review to the server (Pro), close the app, and open it when I am told it is ready
*Added #555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22 (Kunal's card 71 of 23 Nov 2026, "build-as-shown", and his word of 23 Nov 7:30pm on stopping). NOT LIVE: SRV_REVIEW_DEFAULT is off until he agrees the costs and the daily cap (claude/agents/555-long-reviews-server-cost.md).*
As a player opening a game whose review is not done yet, I choose: review it here (free, keep the app open, the level's real time) or on the server (Pro: I can close the app and I am told when it is ready). A server review shows its progress, stops when I stop it, and opens as the app's own review, with the same grades, however I come back to it - in the app, after reopening the app, or from the notification on any of my devices.
- With the switch off, tapping a game starts its review at once, as before. (TC-R555ss0)
- Tapping a game not yet reviewed opens the start sheet and starts nothing: Review here (Free, the time, keep the app open) and Review on the server (Pro, close the app), both 44 tall and on screen. (TC-R555ss1)
- Review here runs the review in the app with its "Keep the app open" waiting screen. (TC-R555ss2)
- Without Pro, the server choice opens the Pro panel with its sentence and sends nothing. (TC-R555ss3)
- With Pro, the notification is asked for first, then the game is queued once; the waiting screen says I can close the app and shows the server's progress. (TC-R555ss4, TC-R555ss5)
- Stop, then Stop review, stops the server job and my games list is back at once; the Stop ask's buttons take a tap where they are drawn. (TC-R555ss6, TC-R555ss9)
- A finished job opens from the cache with no search, graded move for move as the server graded it; the same game again opens at once. (TC-R555ss7, TC-R555ss8)
- After the app is closed and opened again, a server review this device started opens when it is done, with the ready banner, and is forgotten. (TC-R555ss10)
- Tapping the notification opens the review exactly as one started in the app (my colour, so my side at the bottom, the account, the game, the level) on this device or another, only once I am signed in, and the address loses ?review=. (TC-R555ss11)

### US-R264 A review on the server is the app's own review, and only I can see mine
*Added #555 B2, the same job. NOT LIVE: the functions' SERVER_REVIEW parameter defaults to 'off'.*
As a Pro player, a review the server makes for me uses the app's own engine and grading, so it gives the same numbers and the same grades; the server starts one only for Pro, only when switched on and within a daily cap, picks up a stopped one where it stopped, and keeps it to me: nobody else can read my review jobs or my devices' notification tokens, and nobody can write a review job from the app.
- The server's review code is what chess.jsx generates today. (TC-R555sr1)
- The server's engine output is the app's recorded output number for number, and the grades agree. (TC-R555sr2, TC-R555sr3)
- The queue refuses signed out, switched off, not Pro, unreadable and over-long games; Pro is queued; the eleventh new review of a day is refused; the same game again picks up its job. (TC-R555sr4)
- A run finishes with the review's entry and one ready notification; a stop ends it before the next search and keeps what it finished; a run out of time queues the next leg; a sixth leg is the last. (TC-R555sr5, TC-R555sr6, TC-R555sr7)
- The functions are exported with the right triggers and limits and the switch defaults to off. (TC-R555sr8)
- The job keeps the app's colour, account and game key, and nothing else in their place. (TC-R555sr9)
- The rules (a static check of their text, not an emulator test): my review jobs are readable by me only and writable by no client; my push tokens are mine only, in the app's shape; nothing else opens either; and the app stays inside them. (TC-R555fr1, TC-R555fr2, TC-R555fr3, TC-R555fr4)

### US-R317 A game I played is mine, and what its review finds waits for my answer
*Added in batch 18 (#557, builder seat B1), jobs/a-game-is-his-when-one-of-its-players-is-him-and-its-drill-cards-wait-for-his-yes-2026-12-23 (RV65), from the final read of the batch. Two accounts on the list can hold the same game, his own and one he follows, and the app took the copy of whichever name comes first in the alphabet: his win read as someone else's loss, "(not mine)", was missing under his own name and under Won, its review said YOU of the other player, and nothing of it reached his drill. And a game reviewed while "Is X your account?" stood open gave no drill card, nor did his Yes afterwards.*
As a player who follows others, I see my own games as mine, and nothing a review of them found is lost because I had not answered a question yet.
- A game between my account and one I follow is my game: my result, my colour, my name on the card, and the same when I open the app again. (TC-RV65a, TC-RV65b)
- It is under my name and under Won, and under the other player's name too, because he played it. (TC-RV65c)
- Its review is mine: YOU on my side, its words about my game, my Brilliants and mistakes in my drill. (TC-RV65d)
- A review an older version counted for the other player comes right by itself, its cards in my drill included; until then its card shows no count rather than his. (TC-RV65e, TC-RV65f)
- While the app still asks whether an account is mine, its reviews put nothing in my drill, but what they found waits, also when I close the app. Yes brings it in at once; No drops it. (TC-RV65g, TC-RV65h, TC-RV65i, TC-RV65j)
- That holds for a review made on the server, for Brilliants a new grading finds, and for an answer I give on my other phone. (TC-RV65k, TC-RV65l, TC-RV65m)

### US-R331 The privacy, delete and support pages say what the app really does
*Added in batch 18 (#557, builder seat B15), jobs/support-and-legal-pages-ready-for-both-stores-2026-12-23 (WB3): his question 217 of 19 Dec 2026, the website, then Google Play, then the App Store. Both stores read these pages before they take an app. The privacy page said that our copy of a subscription goes with the account (it does not), that Chess.com and Lichess are asked only when games are fetched (Review asks them each time it opens), and it named neither the photos that come from Google nor how long Google keeps what Gemini is sent. There was no support page.*
As a player, or as somebody at a store, I can read what the app keeps, why, where, for how long and how I remove it, and it is true.
- Every sentence of the three pages names what makes it true: a line of the code, a service's own page, or a word that is the owner's to give. When the sentence or the line changes, a check is red until somebody has read both again. (TC-WB3a, TC-WB3b, TC-WB3c, TC-WB3d, TC-WB3e, TC-WB3f, TC-WB3g)
- Every address the app talks to is named on the privacy page, and each kind of data gets the same five answers. (TC-WB3h, TC-WB3i)
- A button is named as the app names it. (TC-WB3j)
- What Apple and Google ask of these pages is one list, each point with its page, its day and the sentence that answers it. (TC-WB3k, TC-WB3l)
- The pages read well on my phone, on a small one, sideways and on a laptop, and after one visit they open with no connection. (TC-WB3m, TC-WB3n, TC-WB3o, TC-WB3p, TC-WB3q, TC-WB3r)
- What only the owner can give, his address first of all, is a marked gap; nobody makes one up. (TC-WB3k)
- The privacy page says who made the chess engine and the three drawn styles of pieces, each with its license and the way to its source. (TC-WB3d, TC-WB3e)
- The licenses of other people's work stand in the app word for word, and open with no connection. (TC-WB3s)
- It says where my phone's address for alerts will be kept, and for how long, before any alert is switched on. (TC-WB3e)
- Play nearby (the final read's SS6 and SS7, 24 Dec 2026: closed and opened again it had no Stop, and others went on seeing my name and area): Stop is there whenever I am on the list, also after the app was closed, and ends it for everybody; the app never says that I am off the list, or that I could not get on it, when it is not so; and an entry I forget goes by itself after 14 days. (TC-WB3t, TC-WB3u, TC-WB3v, TC-WB3w, TC-WB3x, TC-WB3z)
- Of my postcode only the first part is kept, whatever the country. (TC-WB3y)

### US-R335 The stores get true answers, and texts that say only what the app does
*Added in batch 18 (#557, builder seat B15), jobs/the-answers-for-both-stores-forms-2026-12-23 (WB9) and jobs/the-store-texts-2026-12-23 (WB11): his question 217 of 19 Dec 2026, and his word of 23 Dec to add now what can be built now. Both stores ask what an app keeps, sends and shows, and both take a false answer as a reason to remove it. The answers and the texts existed nowhere.*
As the owner, I fill in both stores' forms by copying, and I can stand behind every answer.
- Every answer names the line of code, or the sentence of our own pages, that makes it true, and it turns red when that line changes. (TC-WB9a, TC-WB9b, TC-WB9c, TC-WB9i)
- The answers and the privacy page say the same, both ways, and both stores get the same answer about the same data. (TC-WB9d, TC-WB9e, TC-WB9f)
- What still needs my word is one line each, in a short list at the top; what I have said stands beside it with its day, and each answer that rests on it says so. (TC-WB9g)
- I open one page on my phone or my laptop and copy: the addresses lead to our pages and the notes for the reviewers name the app's own buttons. (TC-WB9h, TC-WB9j, TC-WB9m, TC-WB9n, TC-WB9o, TC-WB9p, TC-WB9r)
- A reviewer can see every part: most of the app signed out, and the parts that need an account in pictures from the app itself. What only the developer's own account has is offered to no reviewer. (TC-WB9k, TC-WB9l, TC-WB9q, TC-WB9s)
- The name line, subtitle, short and full description, keywords, the first what is new and the line over each picture exist in two versions that fit both stores, in plain words, whatever name of up to 16 letters the app gets; the one I picked comes first. (TC-WB11a, TC-WB11e, TC-WB11f, TC-WB11g, TC-WB11i)
- Every claim in them can be seen on a screen of the app, every number is counted from the app, and Chess.com and Lichess are named only where the app reads a player's games from them. (TC-WB11b, TC-WB11c, TC-WB11d, TC-WB11h)
- What the app got since I picked the text has its line in both versions and on the front page: First steps, 3 minutes against the clock, twelve great games, Trouble spots, and a photo of a board in a book or on a screen to play on from. *(WB16, batch 18, builder seat B58, jobs/the-store-text-names-what-is-new-2026-12-24; his question 332, yes at 6:41pm ET on 24 Dec 2026.)* (TC-WB16a, TC-WB16b, TC-WB16d)
- That question's own words for the photo, "A real board", are in no text while the app says itself that it cannot read a wooden board. They wait whole beside the line that stands in their place (the orchestrator's yes, 8:19pm ET that day); the day the app can, one word changes the two in both texts and on the front page. (TC-WB16c)
### US-R340 My own account stays on the list, and new games are there when I look
*Added in batch 18 (#557, builder seat B1), jobs/his-own-account-never-drops-out-and-new-games-come-when-he-comes-back-2026-12-23 (RV70), from the final read of the batch. With eight accounts listed a ninth took the first one off, his own, with all its games and without a word. New games were asked for only when Review was opened, not when he came back to the app with the list open, and a check that failed counted as done. The download button on the folded Add games row opened the whole panel, the accounts changed places while they were refreshed, and a game opened far down the list and closed left the list higher than it was.*
As a player who plays on Chess.com and looks at my games here, I find my games, my accounts and my place as I left them, and what I have just played on top.
- Eight accounts is the most. A ninth is not added, no account is taken off for it, and the screen says so and takes me to the list where I can remove one. (TC-RV70a, TC-RV70b, TC-RV70c)
- When my two phones hold more than eight between them, my own stays, and the ones that left are named until I have read it. (TC-RV70l, TC-RV70m)
- New games are asked for whenever the list comes up: from Home, from a review I close, and when I come back to the app with it open. Within five minutes of an answer nothing is asked twice; a check that failed does not count. (TC-RV70d, TC-RV70e, TC-RV70f, TC-RV70g, TC-RV70n, TC-RV70o)
- The download button on the Add games row fetches, and the row stays as it is. (TC-RV70h, TC-RV70i)
- My accounts keep their order while they are refreshed. (TC-RV70j)
- A game I open far down the list and close leaves me where I was. (TC-RV70k)
- A row I opened in Add games is folded when I come back, and the game I was reading further down still stands where I left it, from Home and from another tab. (TC-RV57c)

### US-R353 The list of my games never stands still under my finger, and says what went wrong where I tapped
*Added in batch 18 (#557, builder seat B1), jobs/five-small-faults-of-the-review-list-2026-12-23 (RV75), from the orchestrator's answer A to run question 27; the five were found while RV48 was built. The games a check brings in are counted at once for the four numbers on their cards, and the list stood still for up to a quarter of a second at a time, forty times over, while forty of them were. Every check of a Lichess account downloaded its newest 200 games again. What Load older games could not do was said at the top of the page, far above the button. The line under Add games was cut on a small phone. The fifth, the accounts changing places, was mended with RV70 (US-R340).*
As a player who opens the list to look at my last games, I can scroll and tap at once, and a tap that cannot do its work tells me so there.
- While new games are counted the page answers me: no piece of the count holds it for longer than a tenth of a second, and the numbers are the ones it gave before. (TC-RV75a, TC-RV75b, TC-RV75c, TC-RV75e)
- When the list looks by itself, Lichess is asked only for what is new since my newest game there, and for all of them once a week, or once a day while I have a daily game there. An answer with nothing new says nothing and takes nothing away. (TC-RV75d, TC-RV75f, TC-RV75g, TC-RV75h, TC-RV75i)
- When I ask myself, by the download button, Lichess is asked for all my newest games: a daily game that began weeks ago is there on the day it ends. (TC-RV75o) [batch 18, B46: the second reader's finding 6]
- When older games cannot be loaded the button I tapped says so, and tells me when I am offline; I tap it again to try again. No card moves. (TC-RV75j, TC-RV75k, TC-RV75l)
- A game of the list that cannot be reviewed says so over the list, in plain words. (TC-RV75m)
- Such a game is not said to be waiting for its grades when I use a grade filter. (TC-RV75p) [batch 18, B46: the second reader's finding 13]
- The line under Add games is whole on my phone and on a small phone, with three accounts. (TC-RV75n)

### US-R389 My own account stays on the list on both my phones
*Added in batch 18 (#557, builder seat B1), jobs/his-own-account-stays-in-the-list-on-both-phones-2026-12-23 (AC18), from the final read of the batch (finding ACCOUNT2-5, tried in node). When my two phones' lists added up to more than eight, the rule that keeps eight knew two kinds of account, marked as someone else's or not. On a phone whose box held a friend's name my own account stood with the friends I had not been asked about, and being followed first it was the one put out, also when I had said it is mine. The mark then took it off my other phone too, with its games, though its name stood in the box there.*
As a player with two phones and a list of friends I follow, my own account is the last to leave the list, on both phones, whichever of them opens first.
- An account I have said is mine stays before the ones I have not been asked about, with its name in no box at all. (TC-AC18b, TC-AC18d)
- A phone that has a name in its own box keeps that account: when the count on my other phone put it out, it is back on both phones after one more look at the account from each, both hold the same eight, and one other account went instead. (TC-AC18a, TC-AC18h)
- A friend I said is not mine is still the first to go. (TC-AC18c)
- Two phones with different names in their boxes keep both names, and the lists come to rest. (TC-AC18e, TC-AC18g)
- An account I took off the list myself stays off. (TC-AC18f)
- The line that names what was taken off a phone names only what is still off it. (TC-AC18i)

### US-R373 A lesson's note shows whole on my phone
*Added in batch 18 (#557, builder seat B5), jobs/a-lessons-note-shows-whole-on-his-phone-2026-12-23 (LS34, P1), from the orchestrator's read of LS13 and LS14 at his phone's size on 23 Dec 2026. In the Home Screen app (375 by 761, insets 51 and 31) the white bubble over an upright lesson was 66 tall and its text had 32, so every note of two lines or more was cut under the fade with no more tap, while 21 points stood empty between the top row and the bubble. He had approved the bubble with the whole note in it (LS13, picture B).*
As a player reading a lesson on my phone, I read the whole note, or I am told there is more and one tap shows it.
- A note of up to three lines stands whole in its bubble. The bubble may grow up to 4 under the top row, and its lines close up as far as that takes, never nearer than 16 for its 14.5 text; a note that fits as it is keeps its 19. (TC-LS34b)
- A longer note shows three whole lines and ends in more with a small arrow: no line is drawn as a strip at the edge. (TC-LS34c)
- More takes a finger, 44 by 44, never reaches the moves line, and the close keeps its own tap. (TC-LS34d)
- A tap on more shows the rest, over the top row at most and never over the moves line or the board; less closes it again, and the next move's note is not opened. (TC-LS34e, TC-LS34f)
- The board and the moves line do not move by a pixel, whatever the note says and whether it is open. (TC-LS34g)
- Nothing in the bubble is under 12 points. (TC-LS34h)
- In practice the prompt, the line after a right move and the line after a wrong one are whole, or whole lines and more. (TC-LS34j)
- This holds for every note of every lesson, at my phone's size, at 375 by 667 and at 320 by 568. (TC-LS34a, TC-LS34k)
### US-R392 The endgames go from easy to hard, and every gambit has a plan
*Added in batch 18 (#557, builder seat B5), jobs/endgames-in-teaching-order-and-plans-for-seven-gambits-2026-12-23 (LS38), from the second app audit of 23 Dec 2026 (B2-15). The 21 endgames stood in the order they were added, in one list: Two Bishops Mate, twelve moves and very rare, came fourth, Back-Rank Mate sixth, the two rook endings every player needs tenth and eleventh, Fool's Mate twentieth, and Queen Mate: the Box Method, which teaches the first lesson's method, last. A beginner goes down the page or taps Next. And seven gambits opened with a card that had no plan.*
As a player who learns the endgames one after the other, I go from the easy mates to the hard ones, and every gambit tells me what to do once its moves are played.
- The Endgames page has three sections, First mates, Pawns and rooks, Mating pictures, closed with their counts like the other lists. (TC-LS38b)
- Inside them the lessons go from easy to hard; Lesson N of M, Previous, Next and the list under the count go the same way. (TC-LS38b, TC-LS38c, TC-LS38d)
- What I have saved stays with its lesson: my place in it, my days and stars, and the last lesson I opened. (TC-LS38e)
- The filter still finds an endgame by its name. (TC-LS38f)
- The seven gambits' first cards and More sheets have a plan of one or two sentences. (TC-LS38a, TC-LS38g)
- A plan says only what its board shows. (TC-LS38h)

### US-R387 Where my state asks for it, the store app knows my age group, and keeps it to itself
- Some US states make the app stores tell an app the age group of its user. The Android app and the iPhone app ask their store first whether such a rule holds for me. Where none does, nothing is asked and nothing changes; on the website it never comes. (TC-WB13b, TC-WB13c, TC-WB13h)
- If I am under 13, or a parent has not said yes, or the store does not know my age where it has to, I have no account there: the menu, the Account sheet, the small window and Play online say why in plain words and what to do. Lessons, puzzles and games against the computer go on. (TC-WB13f, TC-WB13g)
- What to do is said for the phone I hold: the Android app sends me to Google Play, the iPhone app to my iPhone's Settings or a parent's iPhone, and neither names the other's store. (TC-WB13l)
- If I am signed in when that comes, I am signed out and told where the reason stands; what I did stays on my phone. (TC-WB13i)
- Under 18 there is no Ask why; all else is as it was. (TC-WB13j)
- My age group is in the open app and nowhere else: not saved, not sent, not in a log. The privacy page says so. (TC-WB13d, TC-WB13e)
- With no network, or a store that gives no answer, the app opens as always. (TC-WB13b, TC-WB13c)
- Both apps have this part switched off until they are made for the stores. (TC-WB13e)

### US-R417 No screen of mine stops because the app uses a name that is not there
*Added in batch 18 (#557, builder seat B5), the lead's order of 24 Dec 2026. The box "We have a new home" (WB4) used the name of a shadow that was defined inside another part of the app. The bundler built it without a word, no test had opened the box in a browser, and showing it would have stopped the whole app on the day of the move to the new address.*
As a player I open any box or screen, also one that is shown for the first time, and the app does not stop.
- Every name the app uses is defined in it, or is one of the language's or the browser's own, named one by one. (TC-UN1a, TC-UN1b, TC-UN1c)
- The same holds for the page's own scripts, the lessons and the part that works with no network. (TC-UN1d, TC-UN1e)

### US-R374 One name for one thing, and words a newcomer knows
*Added in batch 18 (#557, builder seat B8), jobs/one-name-for-one-thing-and-words-a-newcomer-knows-2026-12-23 (HM21), from the second app audit of 23 Dec 2026 (docs/app-audit-2-words: findings B4-03, B4-04, B4-07, B4-08, B4-11 and B4-13, and its table of 120 exact word changes, each checked by a second agent), his "Go" on that audit in chat about 2:30pm ET, and his answer A to question 291 at 4:44pm ET that day: the app says clean run in place of bank a day and flawless, and tier becomes level on the coach's plan. One thing went by two to five names, a number of the puzzle's or the computer's read as the player's own, lessons spoke a private language, and two messages were not true. The lead's word of 24 Dec: a game's More sheet says Review this game during the game too, because Analyze is the name of the free board only. The orchestrator's word: a card of the mistakes drill finished after Show move has no party popper.*
As somebody new to chess, I understand every word I meet, and a thing I have learned the name of has that name everywhere.
- Whose number it is stands beside it: under a puzzle's count "level 600", and after a game against the computer "Pip is now 450, a little easier", "a little harder" after my win, "Draw: Pip stays at 500". (TC-HM21a, TC-HM21f, TC-HM21l)
- A screen is titled with the words on the button that opened it: Practice mistakes, Brilliant moves, Trouble spots, Pass & Play, Train your openings; my online games are Your online games, and games are added, by whatever way. (TC-HM21a, TC-HM21c)
- A lesson speaks of clean runs: played with no hints and no wrong moves. Ten of them make it Mastered. It says before I start that a try with a hint does not count, and at the end why one did not and what to do. The rule is the one of 11 November 2026: another lesson in between lets the same lesson count again the same day. (TC-HM21a, TC-HM21c, TC-R191a-e)
- The coach's plan has levels, and its button says Practice; no word of a lesson's name is broken beside it. (TC-HM21a, TC-HM21c, TC-HM21i)
- A drawn game says what happened: too few pieces left to checkmate, nobody can checkmate any more, the same position three times, 50 moves with no capture or pawn move. (TC-HM21a, TC-PL-066, TC-PL-067)
- A message is true and says what to do next. (TC-HM21a, TC-R222a-l)
- None of the old words is painted on a screen I meet, nothing is cut, and a wording that stands on one line is on one line, at my phone's size, at 320 by 568 and sideways. (TC-HM21d, TC-HM21e, TC-HM21g)
- The trainer's rows add up to the count at its top: the gambits have their row. (TC-HM21h)
- After Show move in the mistakes drill the line begins with the eye, and nothing about it looks like a win. (TC-HM21j)
- *Left as they are:* Motif, which came with a layout he picked, and the names only a screen reader speaks. Older lines of this file and of TEST-CASES.md that quote a changed wording mean the new one.
### US-R375 I tap a chess word and see what it means
*Added in batch 18 (#557, builder seat B3), jobs/tap-a-chess-word-to-see-what-it-means-2026-12-23 (LS43), from the second app audit of 23 Dec 2026 (finding B4-12) and Kunal's answer A to question 288 at 4:43pm ET that day, "yes, in the lessons and in a Words tab", with its picture. Fianchetto stood in 85 lesson texts, tempo in 47 and the initiative in 20, and no page said what any of them is.*
As somebody new to chess, I find out what a chess word means where I meet it, without leaving what I am reading.
- 27 words have dots under them in lesson notes, a lesson's first card and its plan, Strategy and Coach's take. A word is marked wherever it is used, and only as that word: a name (King's Gambit), an act (break the pin) and "stronger opposition" are not. (TC-LS43a, TC-LS43b, TC-LS43c, TC-LS43e, TC-LS43f)
- A tap on one puts its line in the same white bubble, in place of the note: one plain sentence or two, under 90 letters. The x or a second tap brings the note back. On a dark card the line opens in a white bubble over it. (TC-LS43h, TC-LS43i, TC-LS43l, TC-LS43o, TC-LS43p)
- The tap is 44 by 44, though the word is small, and a tap beside a word is what it was. It never plays or skips a move: a line that is playing waits. (TC-LS43g, TC-LS43j)
- No text moves for the dots, and the board and the moves line stay where they are. (TC-LS43h, TC-LS43k)
- A word that one of Strategy's ideas explains (the bishop pair, doubled pawns, a good or bad bishop, open files, the opposition, outposts, passed pawns) ends with the way there. The idea opens over what I was reading, and Back returns me to it; my own place in Strategy does not move. (TC-LS43d, TC-LS43m, TC-LS43n)
- Read chess notation has a fourth tab, Words, with the whole list from A to Z. (TC-LS43n)
- *Left as it is:* develop, a verb in every second note, and Tactics, whose cards explain their own word. Coach's take prints none of the 27 today (861 of its sentences over 46 stored games read, 24 Dec 2026); its words are marked the day one of them does.
### US-R445 The coach reads the white bubble aloud
*Added in batch 18 (#557, builder seat B49), jobs/the-coach-reads-aloud-2026-12-24 (LS47), from question 330 with its picture and Kunal's answer of 6:38pm ET, 24 Dec 2026: "Build it, off until he has heard it". The app speaks in short sentences in one white bubble, and nobody could listen to them. OFF FOR EVERYBODY: only the preview gallery has it, until he has heard it there.*
As a player who looks at the board and not at the text, I let the coach read his sentence to me.
- A small speaker stands in the white bubble wherever it holds a sentence: Review, lessons, First steps, Tactics, Strategy, puzzles, the drills, the great games. A tap reads it, a second tap stops it, and it is lit while it reads. (TC-LS47n)
- It costs nothing: no line of the text moves for it, the bubble is as tall as before, and it is 44 by 44 for my finger and lies on no word, no other button and no part of the board. (TC-LS47l, TC-LS47m)
- I hear moves in words: "queen to b3", "bishop takes f7, check", "castles", "pawn to e8 and becomes a queen", "knight from b to d2". No signs, no numbers in brackets, no letters where a word belongs, and grades by their names. (TC-LS47a, TC-LS47b, TC-LS47c, TC-LS47d, TC-LS47e)
- It is my phone's own voice, in English, a little slower than usual. Nothing is sent anywhere: a voice that would send the words to a server is not used. (TC-LS47g)
- The menu has a row Coach's voice under Sound, with On tap, Always and Off. Always reads each new bubble once as it comes up. My choice stays on this phone. (TC-LS47s, TC-LS47q)
- The next bubble, a move, a sound of the app, another screen, the app in the background and a call stop it. Nothing is read twice, and nothing of the bubble before. (TC-LS47o, TC-LS47q)
- With Always, a line that plays by itself waits until its sentence is read. (TC-LS47q)
- On an iPhone nothing may speak before I have touched the page, so Always begins with my first tap. (TC-LS47p)
- Where the phone has no voice, or it stays silent for two seconds, the speaker is gone and nothing else has changed. With a screen reader on there is no speaker, from its first press on: it reads the bubble itself. (TC-LS47i, TC-LS47r, TC-LS47u)
- A screen reader hears the same words for a move as the coach's voice says. (TC-LS47t)
- NOT PROVEN HERE: how his iPhone's own voice sounds. That is for his ear, in the gallery.
### US-R391 A side line tells me what it is before it plays
*Added in batch 18 (#557, builder seat B5), jobs/side-lines-show-their-introduction-2026-12-23 (LS37), from the second app audit of 23 Dec 2026 (B2-18). All 49 side lines have an introduction in the lesson file, and a phone held upright never showed one: a line I picked began to play at once, and the More sheet had its plan only. And the heading over the lines asked "How does White reply?" in all 25 lessons, which was true of 8: in the other 17 at least one of the lines is Black's choice.*
As a player who opens one of a lesson's other lines, I read what it is and what I am trying to do in it before it plays.
- The first time I open a side line the lesson's first card comes up for it: the lesson's name and the line's, its introduction, its plan and Watch the moves. (TC-LS37b)
- The card never covers the top row, which says both names; the button is under my finger as the card comes up, and what does not fit scrolls. (TC-LS37c)
- The line waits behind the card and plays when I press the button. (TC-LS37d)
- It comes once. After that the More sheet has the introduction, under the line's button. (TC-LS37e, TC-LS37g)
- The heading over the lines is "Other ways this can go". (TC-LS37f)
- The lesson's own first card is as it was, and a line that shows what goes wrong opens no card. (TC-LS37h)
- A side line I had left half way before the app had this card shows it once, over the place I left. (TC-LS37i)
### US-R412 My username never changes by itself
*Added in batch 18 (#557, builder seat B1), jobs/his-username-never-changes-by-itself-2026-12-23 (ON9), from the final read of the batch (finding ACCOUNT3-4, tried by the reader with the real service code on a dead line and with the app's own bridge on a store in memory). Each time Friends opened, the app asked my account which username is mine and, when the answer was none, claimed its suggestion for me. On a connection that had just dropped the service's own code did not fail that question: it answered it from its empty memory. The claim then went through when the line was back and deleted the username I had chosen, without a word; a friend who typed my old username read that no player has it, and anyone could take it. The same kind of answer made the sheet say "No friends yet" to a player who has friends and requests.*
As a signed-in player who chose a username, I keep it until I change it myself, whatever my connection does, and Friends never tells me I have no friends when it has not been able to ask.
- An answer that comes from the service's own memory is not taken as my account's answer: the app keeps the username it shows and my friends' usernames, and claims nothing. (TC-ON9b, TC-ON9c, TC-ON9h, TC-ON9q)
- A claim the app makes by itself never frees a username my account still holds: it gets that one as its answer. Only my own Change renames me. (TC-ON9d, TC-ON9e, TC-ON9r, TC-ON9s)
- The first time I open Friends a username is still claimed for me, with a digit when the suggestion is taken. (TC-ON9f, TC-ON9g)
- Until my account itself has answered, the sheet says it is getting my friends and requests, or that they cannot be reached right now. When the answer comes they show, and "No friends yet" is said only when my account says so, also when I have none. (TC-ON9i, TC-ON9j, TC-ON9k, TC-ON9l, TC-ON9m, TC-ON9t, TC-ON9u)
- The two new lines are whole on my phone and on a small phone. (TC-ON9v)
- NOT PROVEN HERE: how often a phone is in that state while the claim gets through. To see it on my own phone, signed in with a username I chose that is not the suggestion: open the app, switch to aeroplane mode for ten seconds and back, open Play and Friends within half a minute, and look whether "Your username" still shows mine; and with a friend added, open the app in aeroplane mode and look at Friends: it says my friends cannot be reached, not "No friends yet".

### US-R413 My friends add me by a short username
*Added in batch 18 (#557, builder seat B1), jobs/friends-add-each-other-by-a-username-not-the-long-id-2026-12-20 (ON4), from Kunal on 20 Dec 2026: "We should be able to add friends with our user ids, not this long code", and his pick A on Desk 228, adding "I think we can also suggest they use the same username as chess.com or another chess site". Two players who wanted to be friends had to send each other a code of 28 letters and digits. Written down with ON10: gate 428 and its proof file have held these nine cases since ON4 was built, and no story or case row did.*
As a signed-in player, I have one short @username, my friends type it to add me, and I can change it.
- The first time I open Friends I am given a username of 3 to 20 small letters, digits or _: my chess.com name, else my Lichess name, else my first name from Google. The long code is nowhere on the sheet. (TC-ON4-01, TC-ON4-07)
- Copy copies it with its @, and a friend's username stands under the friend's name. (TC-ON4-01)
- Change gives me another one and frees the old one. When the one I want is taken nothing changes, the sheet says so and offers the same name with digits. (TC-ON4-03, TC-ON4-06)
- I add a friend by username, with or without the @, in capital or small letters, and the request goes to that player's account. A username nobody has, my own, and a thing that is no username send nothing, and the sheet says why. (TC-ON4-04)
- The long ID still works when it is pasted. (TC-ON4-05)
- Every username is whole and nothing runs past the side of the screen, on my phone and on a small phone, also with the Change field open, with a username of 20 letters and with an error showing; no text is under 12 points. (TC-ON4-02)
- Until the service has the rules for usernames, the sheet shows the ID box as before, with one line that says so. (TC-ON4-08)
- The rules let a username be claimed once, under the player's own account, and let nobody else free it. (TC-ON4-09)

### US-R414 A friend is my friend once
*Added in batch 18 (#557, builder seat B1), jobs/two-friends-who-both-tap-accept-are-friends-once-2026-12-23 (ON10), from the final read of the batch (finding ACCOUNT3-3, tried with the app's own bridge on a store in memory) and the builder's reading while mending ON9. Two players who typed each other's username and both tapped Accept were each other's friend twice; one Remove left the other row; and after the first Accept the other player was still asked to accept a friend he had. A request looked at two lists first, and on a connection that had just dropped both lists came empty from the service's own memory, so a request could be sent a second time, or to a friend.*
As a player who adds a friend, I have each friend once, and I am asked once.
- When we have both asked and both tap Accept, in either order or in the same moment, each has the other once and no request is left. (TC-ON10a, TC-ON10b, TC-ON10c, TC-ON10e)
- When I type the username of a player who has already asked me we are friends at once, and the sheet says "Peter had already asked you. You are now friends." (TC-ON10d, TC-ON10n, TC-ON10o)
- A request is sent once, also when I tap Add twice or on two phones. (TC-ON10f, TC-ON10u)
- On a connection that has dropped nothing is sent, now or later. (TC-ON10g)
- A friend I have twice from before shows once, Remove takes him off both our lists, and the next time I add, accept or remove anybody the second entry is gone. (TC-ON10h, TC-ON10i, TC-ON10j)
- A player who asked me twice shows as one request, and Accept and Decline both leave none. (TC-ON10k, TC-ON10l, TC-ON10t)
- A request that the older app left between two friends is not shown, and does not come up when the friendship ends. (TC-ON10s)
- Nobody else can stand between two players who add each other. (TC-ON10r)
- The rules the service enforces did not change. (TC-ON10m, TC-ON10q)
- NOT PROVEN HERE: the real service with two phones. To see it, two accounts on two phones: each types the other's username and taps Add, then both tap Accept. Each list shows the other once.
### US-R418 With my alerts off my account does not keep where to reach my phone
*Added in batch 18 (#557, builder seat B2), jobs/turning-both-alerts-off-drops-the-phones-address-at-once-2026-12-24 (AC22), from the build's note of 9:20am ET and the orchestrator's yes of 9:58am ET, both 24 Dec 2026. The address alerts reach a phone by goes into the account when a player turns an alert on. With the alerts turned off again it stayed there until he signed out or deleted his account. The job says both alerts; ON7 made them three on the same day, and the rule is the last one off. The alerts themselves are not live yet (US-R397).*
As a player who turns my alerts off, I know that the app keeps nothing it does not need.
- With the last alert turned off my account holds no address of this phone, at once; my other phone keeps its own. (TC-AC22c)
- With the evening alert on it also keeps how far my phone's clock is from UTC and when I last had the app open around half past seven in the evening; turned off, neither. (TC-AC22m)
- With one alert left on the address stays. (TC-AC22b)
- With no connection I can turn them off all the same: the switches read off, a line says that my account is told as soon as there is a connection, and the app does it by itself. (TC-AC22e, TC-AC22f, TC-AC22g, TC-AC22h, TC-AC22j)
- With no connection a switch that is on reads on. (TC-AC22j)
- An alert that was on its way is not shown; the phone says once that alerts are off here. (TC-AC22l)
- Turned on again, they work as before. (TC-AC22d, TC-AC22i)
- The privacy page says how long the address is kept. (TC-AC22k)
### US-R385 I can report or block another player
*Added in batch 18 (#557, builder seat B2), jobs/report-and-block-beside-the-other-players-name-2026-12-23 (ON8), his answer A to question 289 on the Desk, 3:48pm ET Wed 23 Dec 2026, with its four pictures (claude/agents/shots/557-q-a-*.png). Two players could write to each other and call each other, and nobody could report or block anybody. Apple and Google both ask for that before they take an app in which players write to each other.*
As a player, I can end all contact with another player, and tell the people who run the app about him.
- Beside the other player's name in the chat, and beside each name in Friends, three dots open a small card with Report and Block; in Friends it also has Remove friend, which was a cross. (TC-ON8p, TC-ON8w, TC-ON8x)
- Report asks what is wrong, one of four, and sends it with who, about whom, when, and the last messages of the game. The other player is not told. Five a day go through. (TC-ON8l, TC-ON8s)
- After Block neither of us can write to the other, call, challenge, ask for a rematch, join the other's game, send a friend request or be paired in Quick match, also past the screen. The friendship and any request end. The game we are in can be finished. (TC-ON8c, TC-ON8d, TC-ON8e, TC-ON8f, TC-ON8i)
- He is not told. A message of his says that it was not sent, and no more. (TC-ON8g, TC-ON8r)
- The players I blocked are at the end of Friends, with Unblock. A block I make without a connection counts here at once and reaches my account later. (TC-ON8h, TC-ON8o, TC-ON8t, TC-ON8w)
- Before I write to anybody for the first time the rules of the chat come up: I agree once, for all my phones, or I go on reading. (TC-ON8q, TC-ON8u)
- A message with a word of the list is not sent; it stays in the box and a line says why. A harmless word that holds such a word inside it goes through. (TC-ON8n, TC-ON8r)
- A username and a tournament's name, which other players read, go by the same list: "This name has a word that is not allowed here." The app does not take or suggest such a name for me either. (TC-ON8y)
- Only friends can call each other. A stranger from Quick match has a chat and no video button, and his call does not ring. (TC-ON8v, TC-PL-068)
- When I delete my account the players I blocked go with it. (TC-ON8m)
- Taken along from the final read of the batch: two players who tap Quick match in the same moment get one game (ACCOUNT3-6, TC-ON8j); a game nobody played cannot be written with me in it as its loser (the rules' half of ACCOUNT3-5, TC-ON8k).
- NOT PROVEN HERE: the service itself. The rules hold for everybody once he has published firestore.rules (OP16); until then a block holds on the phone of the one who made it, and a report cannot be sent.
### US-R356 The games I paste and the games I play here are on both my phones
*Added in batch 18 (#557, builder seat B2), jobs/his-pasted-games-are-kept-in-the-account-2026-12-23 (AC16), from question q27 of the batch (answer A, the orchestrator, 23 Dec 2026). A game pasted into Review was only on the phone it was pasted on, and "Sign out" with "Remove my data" deleted it for good. Since RV79 the games played here are rows of the same list, so they were lost the same way.*
As a player with an account, I find the games I pasted and the ones I played here on every phone I sign in on.
- A game I paste on one phone, or finish there, is on the other after both have been opened, once and with the counts of its review. (TC-AC16a, TC-AC16e, TC-AC16f)
- A game I remove is removed on both, and stays removed until I paste it again; an online game's own record does not bring it back. (TC-AC16b, TC-AC16g, TC-AC16h, TC-AC16p)
- After "Sign out" with "Remove my data" and signing in again they are back, with their reviews. (TC-AC16i)
- My account keeps the newest 20 games I pasted and the last 30 I played here, with their reviews while there is room. Your games tells me how many older ones are on this device only, and the Sign out sheet names them before I tap. (TC-AC16c, TC-AC16j, TC-AC16l; TC-AC13c, TC-AC13d)
- These games never push my lessons, ratings, mistakes or coach games out of my account: near its limit the reviews stay on the phone first, then the oldest of these games. (TC-AC16d, TC-AC16m, TC-AC16n, TC-AC16o)
- A change of something else does not send all these games again. (TC-AC16k)
- The privacy page says what is kept where, and the page on deleting an account that these games go with it. (TC-AC6b, TC-AC6d, TC-AC13b; gate 518)
- NOT PROVEN HERE: the real service with two phones. To see it: paste a game on one phone, open Review on the other a few seconds later, and find it in Your games.
### US-R416 A review I made on one phone is a review on my other phone
*Added in batch 18 (#557, builder seat B2), jobs/a-real-review-is-never-replaced-by-the-other-phones-guess-2026-12-24 (AC21), from the batch's final read (finding ACCOUNT3-8, claude/agents/handover-557/account3.md). The app guesses the grade counts of every listed game on each phone. When I had reviewed a game on one phone, the other kept its guess over the review's counts, and its next backup took the review's counts out of my account.*
As a player with two phones, I review a game on one of them and find its real counts on the other.
- When the account brings the review of a game this phone has only guessed, the guess gives way at once, also on the list I have open. (TC-AC21a, TC-AC21f, TC-AC21g, TC-AC21i)
- My account never loses a review because the other phone has only guessed the game: its backup sends every review the account has, also when this phone cannot store it. (TC-AC21c, TC-AC21h, TC-AC21k)
- A game I reviewed on both phones keeps, on each, the review made there, as before. (TC-AC21a, TC-AC21j)
- Counts made for the other player's moves are not taken for mine. (TC-AC21b)
- When I move to the app's new address the same holds, and a game I pasted or played here brings its review's counts along. (TC-AC21d, TC-AC21e)
### US-R434 When I delete my account, what only the server keeps under my ID goes too
*Added in batch 18 (#557, builder seat B2), jobs/what-a-deleted-account-leaves-behind-goes-by-itself-2026-12-24 (AC23), behind Kunal's answer 302 A of 23 Dec 2026: a deleted account leaves nothing behind. My daily counts, what the payments wrote about my subscription and a note that gave me Pro stayed, because only the server may remove them. Firebase's tool "Delete User Data" was to do it; Google shuts the service it is installed with on 31 March 2027, and its list missed five of the eight counts.*
As a player who deletes his account, I leave nothing behind that nobody told me of.
- One tap on "Delete my account" removes it all: the app asks our server for the rest, for my own account and no other. (TC-AC23a, TC-AC23c, TC-AC23d, TC-AC23k, TC-AC23o)
- It never holds me up. Where the server does not answer within ten seconds, the deletion goes on. (TC-AC23p, TC-AC23q)
- I am told that it is done, and nothing more than is so: "Your account and its data are deleted.", or, where the server did not answer, "Your account and your progress are deleted." It stands in the sheet, and once more when the app has started again. (TC-AC23s)
- Nobody can have another player's things removed, signed out nobody can ask at all, and nobody can set his own daily limits back that way. (TC-AC23b, TC-AC23c, TC-AC23f)
- A daily count that is added later goes with the account too: there is one list, and the counters take their names from it. (TC-AC23h, TC-AC23i, TC-AC23j, TC-AC23l)
- The numbers of that same day go by themselves within three days, or a day's limit could be begun anew by deleting. Nobody's numbers are kept longer than that, with or without an account. (TC-AC23h, TC-AC23t, TC-AC23v)
- The privacy page and the page on deleting an account say what is asked of the server and what happens when it does not answer. When I write because I cannot sign in, my account is deleted by hand from a list that names every place. (TC-AC23m, TC-AC23n; gates 518 and 522)
- NOT PROVEN HERE: the real service. To see it: claude/agents/wb-b15/console-steps.md, step 2.
### US-R415 On a shared phone I start with my own settings and my own free looks
*Added in batch 18 (#557, builder seat B2), jobs/on-a-shared-phone-the-next-player-does-not-take-the-last-players-settings-2026-12-23 (AC20), from the batch's final read (findings ACCOUNT3-2 and ACCOUNT3-7, claude/agents/handover-557/account3.md). The last player's sound, pieces, evaluation bar, graph, board depth and Coach look went into my account when I signed in on his phone, and from there to my own phone; and my account was charged with his three free looks at the Coach.*
As a player who signs in on a phone somebody else has signed out of, I get what is mine and nothing of his.
- Nothing he had set goes into my account, and nothing of it comes to my own phone. (TC-AC20d, TC-AC20f, TC-AC20g, TC-AC20h, TC-AC20j)
- On his phone I see my own settings as my account has them. In a new account of mine there are none yet, and the phone keeps the look it had until I change it. (TC-AC20e, TC-AC20g, TC-AC20h)
- What I then set myself goes into my account, also when it is the same as he had. (TC-AC20i)
- I have my own three free looks at the Coach. Signed out again, the phone hands nobody three more. (TC-AC20k, TC-AC20l)
- While nobody is signed in the phone looks and sounds as before; when he signs in again his settings are back, his hint choices too. (TC-AC20c, TC-AC20m, TC-AC20o)
- What I chose and used before I made my account goes into it, as before. (TC-AC20n)
- What a cleared phone keeps is one list, and each thing in it is either the phone's own or a player's. (TC-AC20a)
- When he signs out with "Remove my data", the app starts again from nothing, every time: also when the browser is taking a step back at that moment, or the page comes slowly. So nothing of his is left in memory for my new account, and what I change is kept. (TC-AC20p, TC-AC20q, TC-AC20r, TC-AC20s)
- Every other way to clear the phone does it in the same way: my sign-in over his data, a finished deletion, "Remove it from this device", the other open tab, and the reset on the error screen. (TC-AC20t)

## Feature stories - the 24 features of FEATURE-COVERAGE-550.md that had no story · written batch 18 (B3, QA8; jobs/coverage-count-features)

WHAT THIS SECTION IS, SAID PLAINLY. FEATURE-COVERAGE-550.md section 2 joins 55 features to stories, and 24 of them mapped to no story id at all
(`fmap`: "the other 25: none", 24 after video-call), so no case row could ever count toward them. These are those 24 stories, one per feature, ids
`US-FT-01` .. `US-FT-24` in the feature table's order (`US-FT-nn` = feature stories; register row in README.md). Each opens with a STATE line that
was read off `chess.jsx` at `ba5c086f` (batch 18 main 135b2e43 plus the batch's merges), NOT copied from the inventory of 15 Sep, whose states are
eight weeks old: four have moved since (play-opening-id and offline now exist, lesson-notation is reachable, the Coach sheet has an opener again).
A story whose STATE says NOT LIVE describes what the owner's own record says the feature is for; it is not a promise that anything is built.
NO CASE ROW EXISTS FOR 20 OF THESE 24 (the other four, US-FT-11, 17, 18 and 20, are cited by the four TC-FC rows at batch 17). The cases are a
gate seat's work: the list is in FEATURE-COVERAGE-550.md section 8. These headings use `##`, so `verify-log.sh --citations` arm (5), which counts
`### US-` headings, does not count them as stories at zero cases; that is a property of the heading level, not an exemption anyone granted, and
section 8 says so for the lead to rule on.

## US-FT-01 - review-key-moments: jump straight to my worst moves
STATE: NOT LIVE (dead in code). `chess.jsx` `{false&&moments.map(...)}` in the Review summary; the `moments` list is still computed, only the render is switched off.
As a player on the Review summary, I see my worst moves as a short list and one tap takes me to the move on the board.
- The list names the game's worst moves (the code colours a Blunder red and the others amber), in game order.
- A tap lands the move screen on that ply, with the board where it was and nothing jumping.
- With no such move, no list and no empty box.

## US-FT-02 - review-smaller-board: a smaller board on the review screen
STATE: NOT LIVE (committed, never built; waiting on Kunal's decision per the inventory's own row). The board is sacred, so nothing here may ship without his word.
As a player on the Review move screen, I can choose a smaller board to make room for the explanation.
- It is a choice I make, remembered, and the default stays the largest board that fits.
- The board never jumps when I change it, and nothing else on the screen resizes with it.

## US-FT-03 - play-captured-pieces: see what has been taken
STATE: NOT LIVE (dead in code). `chess.jsx` `{false&&mode==='play'&&(()=>{const md=materialDiff(game.board);...})}`. The report about it was stalled on a screenshot.
As a player in a game, I see the pieces each side has lost and the material difference.
- Shown for both sides, in the play context, with no change to the board's size or position.
- Updates on a capture, a takeback and a new game.

### US-FT-04 - play-opening-id: tell me what opening we are in, live
STATE: SHIPPED, in the one `play-opening` line. The line sits in the play context row; its text swaps with the app name by OPACITY ONLY, the middle being a fixed 20px box, so the board does not move (the comment at `chess.jsx` 15225 records the 14 Sep double-print and 33px blank band this replaced). The inbox asked for a box for each side; what shipped is the one line.
As a player in a game, I read the name of the opening we are in as the moves are played.
- The name appears when the moves reach a known opening and the line shows it exactly once.
- 'thinking', 'Check!' and the result take the same line; none of them moves the board.
- Before any named position the line shows the app's name, not a blank gap.

### US-FT-05 - online-quick-match: find me somebody to play
STATE: PARTIAL. The button `⚡ Quick match` is on the Online screen of the New Game setup (`onlineQuickMatch`, `mmSearching`, `C.mmFind`, `C.mmCancel`). It needs the cloud, which a headless run replaces with a stand-in; whether live matchmaking works on his phone is his to confirm.
As a signed-in player on the Online screen, one tap searches for an opponent, and I can stop the search.
- Signed out, the Online screen offers 'Sign in with Google' and shows no Quick match button, so nothing can be searched. (WITHDRAWN, batch 18 B3: this line read "Signed out, the tap says 'Sign in first: open menu, Account.' and searches nothing." - that sentence is in `onlineQuickMatch`, but signed out the button that calls it is not rendered, so no player sees it; measured by gate 425 block C.)
- Searching shows that it is searching, with a way to cancel; cancelling ends it at once.
- A match starts the game with my colour set and the board reset; a failed search says 'Quick match is not available right now. You can still play a friend with an invite code.'

### US-FT-06 - friends: add a friend and play them
STATE: PARTIAL. The Friends sheet opens from the Play More sheet (`friendsOpen`); signed out, the tap opens the small sign-in pop-up under 'Sign in to add friends' (batch 18 AC8; gates 425 and 439). Its Firestore rules were Kunal's to publish (`HANDOFF`), so the signed-in half is not shown to work on a real account.
As a signed-in player, I can send a friend request, accept one, and start an online game with a friend.
- The sheet opens and closes by tap.
- Starting a game from it leaves the sheet and opens the Online screen with my colour unset until matched.

### US-FT-07 - nearby-players: find players near me
STATE: PARTIAL. The Nearby sheet opens from Play More (`nearbyOpen`); signed out the small sign-in pop-up asks 'Sign in to play nearby' (batch 18 AC8; gates 425 and 439). It uses geolocation with a ZIP fallback (`nearbyJoin`, `nearbyJoinZip`).
As a signed-in player, I can list players near me, by location or by ZIP, and challenge one.
- Declining location offers the ZIP entry instead of an error.
- I can end it whenever I like, also after I closed the app: the page says that others can see me, with Stop (US-R331, TC-WB3u).
- Nobody nearby shows an empty state that says so.

### US-FT-08 - tournaments: run or join a tournament
STATE: BUILT since batch 18 (PL19): US-R450 says what a tournament does, gate 634 plays it. Signed out the small sign-in pop-up asks 'Sign in to join tournaments' (batch 18 AC8; gates 425 and 439).
As a signed-in player, I can create a tournament, see the list, join one, play it to its end and see its table.

## US-FT-09 - puzzles-paywall: Puzzles are not behind Pro
STATE: NOT LIVE as a paywall, and that is the decision. `chess.jsx` `{false&&(...)}` (the full-screen paywall layer) is residue; the Puzzles tile is `pro:false`.
As a player, I can open Puzzles without Pro.
- Tapping Puzzles opens the roadmap, never a paywall.
- No upgrade layer is reachable from the Puzzles tile or from solving a puzzle.

### US-FT-10 - lesson-notation: learn to read and write moves
STATE: SHIPPED and reachable. Home's Coach line opens the Coach's plan sheet (batch 14, his pick A of 25 Nov; gate 248 opens it by a tap); that sheet's row 'Read chess notation - Squares, pieces & move symbols' opens the Discover notation group. Since batch 18 HM10 (his pick B on Desk question 255) Discover has its own tile for it, so it stays reachable when the Coach shuts. The FEATURE-COVERAGE-550.md section 7 finding that nothing could open the sheet was true at batch 17's tree and is out of date.
As a beginner, I can find the notation lessons from Home without knowing their name.
- The Coach line opens the sheet; for a free player the first three opens are free and each says which it is ('Free look 2 of 3'), after the third the line ends in PRO and opens the Account sheet, whose first line says why (gates 440, 439, 425).
- Discover's tile 'Read chess notation' opens the same lessons, whether the Coach is open or shut (gate 440).
- 'Read chess notation' takes the sheet down, takes Home down and lands on the notation lessons.

### US-FT-11 - lesson-auto-finish: play out the payoff after I solve it
STATE: SHIPPED (#358, narrowed: only a forced mate is played out). Registered by TC-FC-375a (gate 375 block b).
As a player who has solved a puzzle, when the line ends and a forced mate remains, the app plays that mate out for me.
- The payoff plays with no input and ends on checkmate.
- A puzzle whose line leaves no forced mate is left alone.

## US-FT-12 - lesson-plans-box: the plan behind the position
STATE: NOT LIVE on a portrait phone, live in the landscape rail. `chess.jsx` `{false&&learnPlansBox}` at the lesson screen; `{railed&&learnPlansBox}` elsewhere keeps it in the rail. The upright decision (the lesson text block) is Kunal's.
As a learner in a lesson, I can read the plan behind the position, folded away until I ask.
- Landscape: a folded box in the rail that opens on a tap.
- Portrait: absent, and nothing reserves its space.

## US-FT-13 - lesson-info-header: what is this opening
STATE: NOT LIVE (unreachable). `infoOpen` is set only to false (`setInfoOpen(true` has 0 occurrences at `ba5c086f`).
As a learner, I can open a short 'what is this opening' header from a lesson.
- A tap opens it and a tap closes it, with the board unmoved.

## US-FT-14 - tactics-auto-demo: watch the tactic play itself first
STATE: NOT LIVE (unreachable). `trainerDemo` is set only to false (`setTrainerDemo(true` has 0 occurrences at `ba5c086f`).
As a learner on a tactic, I can watch it play through once before I try it.
- The demo starts only when I ask and can be stopped by a tap.

## US-FT-15 - gambit-cross-links: show me this gambit from the other side
STATE: NOT LIVE (approved in the supervisor's pass of 12 Sep and never started; `grep` finds no cross-link code).
As a learner in Gambits and Traps, I can jump from a gambit to the related gambit or trap played with the other colour.
- The link is on the lesson, names the other side, and opens that lesson.

## US-FT-16 - hint-cooldown-fix: a hint does not lock me out
STATE: NOT LIVE. The word cooldown has 0 occurrences in `chess.jsx` at `ba5c086f`: the reported behaviour (a hint blocking the next move and a ten-minute lockout) was never located; this is the behaviour wanted, not a description of a fix.
As a learner, taking a hint never stops me making the next move and never locks the lesson.
- After a hint, my next legal move is accepted at once.
- When a hint costs my flawless-day, the screen says so before I take it, and says I can bank a flawless day another time.

### US-FT-17 - achievements: badges for what I have done
STATE: SHIPPED. Ten badges (`ACHV`: First Solve, Sharp Eye, Tactician, On a Roll, Habit Forming, Student, Theorist, Self-Aware, Analyst, Brilliant!), stored in `ct_achv`, opened from the Progress block (`setAchvOpen(true)`). Registered by TC-FC-ACH (gate 73's TC-R49).
As a player, I earn a badge when I do the thing it names and I can see all ten, earned and not.
- Self-Aware unlocks when a game has been reviewed and Analyst at ten, and not before.
- A badge once earned stays, and syncs with the account.
- The sheet opens and closes by tap.

### US-FT-18 - rating: a rating that moves when I play
STATE: SHIPPED. Starts at 400, floor 100 (`RATING_START`, `RATING_FLOOR`), changes when an online game settles, shown once as `rating-change` (for example +28). Registered by TC-FC-375b (gate 375 block c).
As an online player, my rating changes by the result of the game and I am told by how much.
- A win against an equal rating raises it; a loss lowers it; it never goes below 100.
- The change is shown once, on the result, and matches the stored rating.

### US-FT-19 - pro-subscription: pay for Pro
STATE: PARTIAL. The account sheet carries the upgrade and the portal ('Opening secure checkout...', 'Opening your subscription...', 'Could not open the subscription portal. Please try again.'); the Stripe prices and the checkout test were Kunal's. A browser build can not switch Pro on for a player (gates 104 and 137).
As a player, I can see what Pro adds and start the upgrade from the account sheet.
- Until Pro is on sale (PRO_ON_SALE in chess.jsx, batch 18 AC7) the card says 'Pro is coming. Nothing to buy yet.', no plan button is there and nothing can start a payment; someone who already has Pro keeps Manage subscription. (gate 438)
- The day it is on sale: both plans with their prices; signed out, 'Sign in first to upgrade.' and nothing opens.
- A Pro-only action (the Coach beyond three free looks, a locked style, a review on the server) says why first, and that Pro is coming; it never silently does nothing and never asks for a payment that cannot be made. (gates 439, 357)

### US-FT-20 - feedback: tell the team something
STATE: SHIPPED. The Feedback sheet (`fbOpen`) takes a note, can share a picture of the screen and offers 'Copy for Claude'; notes are kept on the device (50 at most) and sent to the team behind a flag. Registered by TC-FC-FBK (gates 258, 266, 298).
As a player, I can send a note about the app with a picture of what I was looking at.
- The sheet opens from Home and the menu, and its buttons are 44 tall.
- The note is kept on the device if it cannot be sent.

### US-FT-21 - offline: use the app without a signal
STATE: PARTIAL. There is now one offline flag (`netOn`, from `navigator.onLine` and its two events, #550 ERR-08): a 2px `offline-edge` bar says 'You are offline. Lessons, puzzles and saved games still work.', and a failed back-up says progress is saved on the device and backs up on reconnect. Online play, the cloud and the engine's remote parts are not offline features.
As a player with no signal, the app tells me I am offline and what still works, and loses nothing.
- Going offline shows the bar; coming back removes it and clears the note after 5 seconds.
- Lessons, puzzles and saved games open; progress is kept and syncs later.

### US-FT-22 - font-sweep: make the text bigger everywhere
STATE: PARTIAL. Closed in part at #352 (tile subtitles 9.5-11.5px to 12.5-15px); the app-wide sweep is not complete and the iPad is parked (CLAUDE.md, Parked).
As a player on my phone, no text is too small to read and larger system text makes the app larger without breaking a screen.
- No text on a screen under the app-wide floor the invariants gate names.
- At larger text sizes nothing is cut without an ellipsis and nothing is unreachable.

## US-FT-23 - generated-piece-art: better-looking pieces and boards
STATE: NOT LIVE (roadmap, never started). Today's pieces are the sets and skins the Look and Skins sheets offer.
As a player, I can choose generated piece and board art.
- It is an extra choice; the existing sets and skins stay.

## US-FT-24 - cc-lichess-design-pass: make it look like the apps I already use
STATE: NOT LIVE (research done: `claude/agents/BENCHMARK-REFERENCE.md`; build not started).
As a player coming from chess.com or Lichess, the review and play screens use the layout I already know.
- No change to the board's size, its place or what the buttons do.

### US-R332 The app for Google Play is ready to build, and nothing of it is in the app I use
*Added in batch 18 (#557, builder seat B16), jobs/google-play-project-ready-to-build-2026-12-23. WB5: his question 217 (the website, then Google Play, then the App Store) and his words of 23 Dec 2026 - "Is there anything else we can front load for the run to build, since we have a ton of usage?"*
As the owner, I can put the app on Google Play when I am ready, without anyone building anything first.
- The folder android/ holds the whole project: the shell that opens the web app full screen, its icons in every shape a phone cuts, its start screen, the four entries of a long press and the ownership file for the website. (TC-WB5a)
- The name, the address and the package name come from the one settings file; with other values the project is right for them at once. (TC-WB5a, TC-WB5b)
- One tap on GitHub builds a test app on their free machine. It starts only when I start it, has no key and sends nothing to a store. (TC-WB5a)
- A page I can read on my phone says every step, what it costs, how long it takes and what is not finished. (TC-WB5d, TC-WB5e, TC-WB5f)
- The page is written for what I answered on 23 Dec 2026: a company's account, the United States first; and for the word under the icon that I picked on 24 Dec. The test with 12 people for 14 days is no step of mine; it is named once, as what a personal account would need. (TC-WB5e)
- The app I use does not change and does not get larger. (TC-WB5c)

### US-R432 Nobody I played against is named in the repository
*Added in batch 18 (#557, builder seat B19), jobs/names-of-other-players-leave-the-repository-2026-12-24. QA52: my answer A to question 315, 24 Dec 2026.*
As the owner, I keep my games in the repository and nobody I played against finds himself in it.
- Every other player has an invented name, the same one in every file: the games the tests read, the tables, the reports and the logs of old runs. The moves, results and ratings are the real ones. (TC-QA52a, TC-QA52d)
- A new game that comes in with another name in its header is refused, and the test that refuses it does not write the name out. (TC-QA52b, TC-QA52c, TC-QA52e, TC-QA52f, TC-QA52g)
- In the logs of old runs and in my own papers nothing but those names changed, and the check that keeps them whole lets in these edits and no other. (TC-QA52h)
- The history of the repository still holds the old files, because nothing in it is rewritten. Whether the code becomes private is my other answer to the same question.

### US-R333 The app for the App Store is ready to build, with the whole app inside it
*Added in batch 18 (#557, builder seat B16), jobs/iphone-app-shell-ready-to-build-2026-12-23. WB7: his question 217 (the website, then Google Play, then the App Store) and his words of 23 Dec 2026 - "Is there anything else we can front load for the run to build, since we have a ton of usage?"*
As the owner, I can put the app into the App Store when I am ready, and pay Apple only when it is ready to be looked at.
- The folder ios/ holds the whole project for iPhone and iPad. The app inside it is the website's, file for file, with the same build number, and it opens with no network. (TC-WB7a, TC-WB7b, TC-WB7e)
- Everything stands where it stands in the app on my Home Screen, and nothing in it speaks of a browser or of adding it to the Home Screen. (TC-WB7f, TC-WB7g)
- A link opens in the phone's own browser sheet and Done brings me back; privacy and terms open inside the app. (TC-WB7h, TC-WB7i)
- Signing in with Google goes through the phone's own sheet. It is switched off until my account at Apple exists. (TC-WB7k)
- One tap on GitHub builds it on their free Mac and shows me pictures of the main screens. It has no Apple account and sends nothing to Apple. (TC-WB7a, TC-WB7l)
- Two pages I can read on my phone say every step with its cost, and Apple's rules one by one: met, missing, or mine to answer. The steps are written for a company's account and the United States first; the word under the icon is the same one value as on Google Play and on the website. (TC-WB7a, TC-WB7m)
- The app I use does not change and does not get larger. (TC-WB7d)

### US-R334 I can sign in with Apple as well as with Google, once my account at Apple exists
*Added in batch 18 (#557, builder seat B16), jobs/sign-in-with-apple-beside-google-2026-12-23. WB8: his question 217 (the website, then Google Play, then the App Store) and his words of 23 Dec 2026 - "Is there anything else we can front load for the run to build, since we have a ton of usage?" Apple asks for its own sign in wherever Google's is offered in an iPhone app (its rule 4.8).*
STATE: BUILT, SWITCHED OFF. One switch, appleSignIn in index.html, turns it on for the website and both store apps together. It stays off until his account at Apple exists, Apple is set up as a way to sign in, and Apple's own logo file stands beside the icons (it could not be fetched while this was built).
As a player, I can sign in with Apple, and everything after it is as it is with Google.
- Switched off, no screen and no word changes, and nothing of it runs. (TC-WB8a, TC-WB8j, TC-WB8k)
- Switched on, the account sheet has both buttons, the same size, 44 points tall or more, and Apple's has the look Apple asks for. No other place offers one of them alone: there one button, Sign in, opens that sheet. (TC-WB8l, TC-WB8m, TC-WB8n)
- The first time, my name comes with it. If I hide my email, the app says so and never shows the address Apple made up for me. On a second device I am in the same account, with my name. (TC-WB8b, TC-WB8c, TC-WB8d, TC-WB8o, TC-WB8s)
- If my email already has an account opened the other way, I am told which button opens it, and from then on both do. I can also add the other way from my account. Two accounts are never joined into one. (TC-WB8f, TC-WB8g, TC-WB8h, TC-WB8p, TC-WB8q)
- Signing out and deleting my account go as they do with Google. When the account goes, Apple's token is taken back; where that fails the account is deleted all the same and I am told where to remove the app at Apple myself. (TC-WB8e, TC-WB8i, TC-WB8r, TC-WB8t)

### US-R421 One style of pieces is gone, and I have Classic without doing anything
*Added in batch 18 (#557, builder seat B15), jobs/merida-leaves-the-piece-styles-and-classic-names-its-freer-license-2026-12-24. LY41: his answer A to question 310, 24 Dec 2026 - the engine stays, Merida goes, and Classic names its freer license.*
STATE: Merida is out. Classic's license still reads as before: the twelve pages that name the freer one could not be opened from where this was built (claude/agents/LY41-557.md).
As a player who had Merida, I find Classic on my boards and nothing asks me about it.
- Look and feel has four styles: Classic, Chessnut, Spatial and Symbol, in one row that fills its width at every size. (TC-LY41j, TC-LY41m)
- My phone changes by itself as the app starts, and my account does not bring the old style back. (TC-LY41d, TC-LY41e, TC-LY41i, TC-LY41k, TC-LY41l)
- A style I picked later on another phone stands. (TC-LY41f, TC-LY41g, TC-LY41h)
- No file of the app holds one of its drawings. (TC-LY41a, TC-LY41b, TC-LY41c)
### US-R431 The app is served from its own place, and nobody else can read what is behind it
*Added in batch 18 (#557, builder seat B29), jobs/the-app-is-served-from-its-own-place-and-the-code-goes-private-2026-12-24 (WB15), his answer A to question 315, Thu 24 Dec 2026: private, together with the new address. Until then the app is a page of the project itself, so whoever opens the project reads the code, the notes and his games. Off until a new address is set.*
As the one whose app it is, I give it an address of its own and close the project, and whoever uses the app notices nothing but the new address.
- What goes to the host is one folder with what a phone loads and nothing else: every file stands on a list with its size, and no note, no game of mine and no test is in it. (TC-WB15a, TC-WB15b, TC-WB15c, TC-WB15d)
- The app from there opens, opens with no connection, finds a new version and lets me sign in, as today. (TC-WB15e, TC-WB15f, TC-WB15g, TC-WB15h, TC-WB15i, TC-WB15n, TC-WB15o, TC-WB15p)
- Today's address goes on working when the project is closed: a small project holds the finished app, says that we have a new home, and is filled by one command. Everything saved comes along by one tap. (TC-WB15k, TC-WB15q)
- A page gives me the steps in order, one button each, 15 to 20 minutes of mine. After every step the app opens somewhere, and beside every step stands the way back. (TC-WB15l, TC-WB15r)
- Until the address is mine nothing of it shows, not in the app and not on its pages, and nothing of ours says that the code is open to all. (TC-WB15j, TC-WB15m)

### US-R436 An update never takes anything from me
*Added in batch 18 (#557, builder seat B29), jobs/an-update-never-loses-what-a-player-has-2026-12-24 (QA53): the orchestrator's trial by hand of 24 Dec 2026, made a test that stands before every landing.*
As somebody who has used the app for a while, I open it after an update and find everything as I left it.
- My streak, my count of today, my puzzles and my rank, my reviews, my mistakes, my board and its men are what they were, on the screens and not only in the store. (TC-QA53a, TC-QA53b, TC-QA53c, TC-QA53d, TC-QA53e, TC-QA53f, TC-QA53i)
- A review I had opens at once, with no engine and no connection, and a game I left standing goes on. (TC-QA53g, TC-QA53h)
- The new version comes whole or not at all: never its page beside the old app, not when I open the app again in the same tab right after the update, and not when one of its files does not come. (TC-QA53j, TC-QA53k, TC-QA53l, TC-QA53m)

### US-R427 I find the moves of a famous game
*Added in batch 18 (#557, builder seat B25), jobs/great-games-the-screen-and-six-classics-2026-12-24 (LS45): his yes to question 311 at 12:03pm ET, Thu 24 Dec 2026, with its picture ("Play the great games yourself, with a shelf of India's"): twelve games. The games themselves are US-R428. One list since his word of 7:14pm ET the same day (batch 18, B42): the app is international, no text names a country for its look or its order.*
As a player who likes famous games, I take the winner's side in one and find the moves myself.
- Great games has a door in Discover beside Read chess notation. The page is one list of twelve games by year, the oldest first, with no title over a part of it; held sideways it stands in two columns, by year down the left one and then the right. Each row says the game's name, the players and the year, and how many moves there are to find. (TC-LS45g, TC-LS45p)
- A game opens where it gets sharp, never in the opening. The white bubble tells me who I am and what is going on, and asks: What did he play? The box under the board counts the moves and how many I found. (TC-LS45a, TC-LS45q)
- The move that was played is right, and so is one the engine finds as good; if mine is stronger, it says so. The game goes on with the move that was played, and the moves between play by themselves, one at a time. (TC-LS45b, TC-LS45d, TC-LS45q, TC-LS45r)
- A wrong move goes back with its true reason, and I try again. Hint says what is going on first; Show me names the move, and then it does not count as found; Next goes on without me. (TC-LS45r, TC-LS45s)
- At the end I read how many I found and why the game is famous, and Play it through runs the whole game on the board. (TC-LS45q, TC-LS45t)
- I leave and come back at the same move, on my other phone too; a finished game says on its row how many I found, and stays finished. (TC-LS45e, TC-LS45t, TC-AC12)
- It works with no connection, and somebody who never opens the page downloads nothing before the app is there. (TC-LS45f, TC-LS45p, TC-LS45u)
- The board keeps its place and its full size from the first question to the end, on my phone, on small ones, sideways and on an iPad. (TC-LS45q)

### US-R428 The great games are the ones that were played, and what is said of them is so
*Added in batch 18 (#557, builder seat B26), jobs/great-games-six-of-indias-2026-12-24 (LS46), with the six classics of LS45: his yes to question 311 at 12:03pm ET, Thu 24 Dec 2026: twelve games. The page and the screen are US-R427.*
As a player who learns from famous games, I can trust the game on the board and every sentence beside it.
- The twelve games, by year: the Immortal Game (1851), the Evergreen Game (1852), the Opera Game (1858), Rotlewi against Rubinstein (1907), Sultan Khan against Capablanca (1930), Byrne against Fischer (1956), Kasparov against Topalov (1999), Aronian against Anand (2013), Humpy against Gunina (2020), Praggnanandhaa against Carlsen, Divya against Abdinova and the last game of Ding against Gukesh (all 2024). (TC-LS46a)
- Every score is the same, move for move, in two sources, and each game's entry names both. (TC-LS46b)
- I find 6 to 12 of the winner's moves in each, from the point where the game gets sharp; the moves between play by themselves, never a long stretch of them. (TC-LS46c)
- Before each move one sentence says what is going on, after it one says why the move works, in plain words, and every square and every man they name is as they say on the board I see. (TC-LS46d, TC-LS46r)
- A move I am asked for is the engine's best, or within 0.3 of it. A move that only a computer would find plays by itself. (TC-LS46e)
- The winners are named as they write their own names, and British India stands beside Sultan Khan. There are no photographs and no flags, and nothing says that a player has to do with the app. (TC-LS46f)
- The bubble speaks to me as the winner, and the sentence before a move never writes the move down. (TC-LS46g)
- The line at the end says why the game is famous; it is true, and its source is on the record. (TC-LS46h)
### US-R443 I can report a problem from where I am, and the screen goes along
*Added in batch 18 (#557, builder seat B47), jobs/a-player-reports-a-problem-2026-12-24 (HM26), question 327 on the Desk with its picture, his answer A at 6:23pm ET on 24 Dec 2026: "As drawn: in the menu of every screen and at the foot of Home". The other half, his list of the notes and the function that takes them, is HM27's. It takes the place of the developer's Send feedback (#554).*
As a player who finds something wrong while the app is new, I say so in one place, in my own words, without explaining where I was.
- Report a problem stands in the menu beside Share the app on every screen, and at the foot of Home beside Look and feel. (TC-HM26f)
- The sheet asks for nothing: four kinds (Something is broken, The chess is wrong, Hard to follow, An idea), words, a small picture of the screen I was on before the menu, and whether I want an answer. I can send it with none of them touched. (TC-HM26a, TC-HM26c)
- What goes along is what the last line says and nothing more: the picture, the screen and its words, the position with its moves, the app's version, the size of my screen. No names, no list of my games, and my address only if I tick it. With the picture's tick out no picture leaves. (TC-HM26b, TC-HM26c)
- The position that arrives is the one on my board: in a review with the move and its grade, in a lesson with its step, in a puzzle with its number. (TC-HM26b)
- Without a connection my note waits on the device, also over a restart, and goes once when the line is back. The sheet says so. (TC-HM26d)
- Five notes a day; the sixth is refused before I write it, with a kind line. (TC-HM26e)
- When the app shows Something went wrong I can report it there with one tap; the error's text goes along. (TC-HM26h)
- The menu opens as fast as before, and a picture I do not send is thrown away. (TC-HM26i)
- Until the server's part is there I see no button and nothing is sent; only his own account sees it, and there the sheet shares the note. (TC-HM26g)
- When I sign out, or delete my account, a note that still waits goes from the device; I am told before. (TC-HM26j)
### US-R444 The notes players send come to a list in my app, for my account alone
*Added in batch 18 (#557, builder seat B48), jobs/his-list-of-the-players-notes-2026-12-24 (HM27), question 327 on the Desk with its picture, his answer A at 6:23pm ET on 24 Dec 2026. It is the other half of US-R443: where the notes arrive, who reads them, and when they go.*
As the one who makes the app, I read what players send on my own phone, a few minutes after they sent it, and do with it what is right: fix it, answer it, or set it to done.
- Feedback stands in my menu, with the number of new notes on it. No other account sees it, and the server gives the notes to no other account, whatever it asks. (TC-HM27k, TC-HM27r, TC-HM27z)
- The list is one line of kind, the words, the screen and the time, and a small picture; New first, and All with the ones that are done. Forty of them scroll without a stutter, and a picture is fetched when its row comes on the screen. (TC-HM27r, TC-HM27s, TC-HM27w)
- When there is nothing, or no answer, the page says so in one line. (TC-HM27x)
- A note I open shows its whole words, what went along and the large picture. A position opens on the analysis board, and from there I go back to the note. (TC-HM27u, TC-HM27z)
- Share hands the note over with its picture, Copy for Claude hands over the words; what the player wrote stands between two lines that say it is a player's, and his address is not in it. Answer opens my mail app, only where he asked for an answer. (TC-HM27u, TC-HM27v)
- What a player writes is words to the app: no markup, no link and no order in it does anything. (TC-HM27t, TC-HM27v)
- Every note comes in by one door on the server, which holds it to the one shape and to 2 MB for the picture, takes five a day from one player and two hundred an hour from everybody, and writes the same note once however often it comes. (TC-HM27b to TC-HM27j)
- A new note can ring my phone, once an hour at the most, and says only its kind. (TC-HM27o)
- As a player, my notes and their pictures go when I delete my account, also the ones this phone sent with nobody signed in; and every note goes after twelve months. (TC-HM27m, TC-HM27n, TC-HM27p)
- When I sign out, a note that still waits is sent first; where that cannot be done I am told that it goes with the rest. Deleting my account takes it from the device too. (TC-HM26j)

### US-R439 My drills and the new trainings count for the day and the streak
*Added in batch 18 (#557, builder seat B38), jobs/the-drills-and-the-new-trainings-count-for-the-day-2026-12-24 (HM24), the picture on question 323, his answer at 5:09pm ET on 24 Dec 2026: yes, they all count. The day's goal is US-R309's, one puzzle once a day US-R310's, the evening alert US-R398's.*
As a player who spends an evening on my own mistakes, I have done something for the day, and my streak goes on.
- Five cards of Practice mistakes, of Brilliant moves, of Practice them slowly or of a trouble spot's practice are one of the day's three on Home; so are one win taken in Win them now, one level ending held in Play them again and one great game read to its end. (TC-HM24d, TC-HM24e, TC-HM24g, TC-HM24h)
- A card counts when I have answered it, right or wrong, and one card answered twice is one card. I can leave after three and do the other two later the same day. (TC-HM24d, TC-HM24e)
- Each of these counts once a day. The goal stays three, and a lesson and two puzzles are a whole day as before. (TC-HM24f, TC-HM24k)
- My streak goes on after a day with only drills, and no alert comes that evening. (TC-HM24i, TC-HM24j)
- Home and the coach name everything that counts: a lesson, a puzzle or a drill. (TC-HM24l)
- What I did on my other phone and in another tab today counts with it: three cards there and two here are five. (TC-HM24a, TC-HM24n, TC-HM24o)
- The day is the one my phone shows when I answer, also in an app I left open over midnight. (TC-HM24m)

### US-R438 An online game is decided on the board, not by a phone line
*Added in batch 18 (#557, builder seat B34), jobs/online-play-stays-fair-when-a-line-drops-2026-12-24, from the second part of the batch's final read (read2/out/account-online.md, tried there with the app's own bridge on a store in memory). The live app has all of these faults. A move waits in the phone until its line is back, and both phones counted the other's clock from the moment it was tapped: a player lost on time to a move he had not seen. A phone that woke up read the game from before it slept and wrote that the other had lost on time, though he had moved long ago. A mate played with no line went over the loss on time that stood.*
As a player of an online game with a clock, I win or lose it by what we play.
- My clock starts when my phone shows me the move, and the other player's when his move, or mine, has reached the server. That our phones' clocks differ by some seconds costs neither of us time. (TC-PL18b, TC-PL18g)
- When my line drops, or my phone sleeps, it is my own time: 15 seconds of it in a whole game are given, the rest comes off my clock. So nobody gains more than 15 seconds by pulling the line. (TC-PL18b, TC-PL18e, TC-PL18h)
- When I have moved and lock my phone, nothing is written over the other player's answer when I am back. (TC-PL18e)
- When the other player really has gone, the game ends 15 seconds after his clock is empty, also when I slept or had no line meanwhile. (TC-PL18f)
- A result stands. A move or a mate that arrives after it changes nothing, on neither phone, and I am told "Your move came too late. The game was over." (TC-PL18c, TC-PL18r) A mate that is back in time counts. (TC-PL18d)
- While my move has no line the app says "No connection. Your move is sent when it is back.", and the other player's clock stands still. (TC-PL18q)
- I send an invite from another app and my friend is in before I am back: my clock starts when I see the game. (TC-PL18l)
- What I offer and leave does not begin without me: Cancel takes an invite back, Leave takes a rematch back, also when my line comes back later; where my friend was quicker I am shown the game. (TC-PL18m, TC-PL18n, TC-PL18u)
- What I offered and then closed the app on ends by itself: a rematch after five minutes, an invite to a game with a clock after an hour ("No game found with code ..."). An invite to a game over days stays. A rematch is taken up only while it is still offered, and only with a line. (TC-PL18m, TC-PL18n, TC-PL18i)
- A game in which one of us never made a move leaves both ratings as they are. (TC-PL18n, TC-PL18t)
- Against a player who still has the older app a game goes to its end as before, my late move does not cost him his clock, and once the new rules are published his app cannot write over a result or take a move away. (TC-PL18j, TC-PL18k)
- (Tournaments: US-R450. "Start tournament now", which had never started one, is gone with the old page.)
- Cancel ends a Quick match at whatever moment I tap it, and nobody is paired with me afterwards. Where another player was quicker there is a game with both of us in it, and I am shown it; if I have begun a game with a friend meanwhile, the other one is given up at once, so nobody waits for me in it. (TC-PL18y, TC-PL18aa)
- Quick match pairs me with a player who is there. Whoever has closed the app, or whose phone sleeps, is out of the queue after a minute and a half; when he is back he is in it again. An entry of the older app counts for ten minutes. (TC-PL18z)
- I closed the app in a running game with a clock: opened again, the app is in it. The card says when it is my move, my clock has lost the time I was away, and my move counts. If the game has ended meanwhile I read it in one line ("Your online game with Sam is over. You lost on time."), and it is counted in my rating, once. The same for an invite of mine that a friend takes up while the app is closed. (TC-PL18ab, TC-PL18ad)
- When my online games cannot be loaded, the panel says "Your games could not be loaded." and offers Try again; it showed nothing. (TC-PL18ab, TC-PL18ac)
- Whatever another player's app writes into a game or a tournament, mine goes on: a name is read as a text, a move as a move, a list as a list, and a tournament that is not of the form the app writes is left out of the list. The new rules refuse such a write, and anything that does not read like a move. (TC-PL18ae)
- With the alerts on: I tap the alert of one game over days while another is open, and the tapped game's board stands under its names, also when both have as many moves. A premove I had set in the first is not played in the second. (TC-PL18af)
- What is written in a game's chat stays as it was written. Neither of us can take a line out, the other's or his own; whoever deletes his account takes his own lines along. So a report can be looked up. (TC-PL18ag)
- When an opponent is found, or it is my move and my clock runs, a card tells me on whatever page of the app I am: on Friends, Play nearby, Tournaments and Alerts too, and over the menu when that is open. Go to the game brings the board, with nothing over it. (TC-PL18ai)
- The list of my online games shows every game that runs, and shows them first: those in which it is my move, then the others. After them come invites, then what is over. An evening of tournaments or quick games pushes none of my games over days out of it. (TC-PL18ak, TC-PL18al)
- The button Friend at the end of an online game says what happened, in the Friends sheet's words: "Sam had already asked you. You are now friends." where he had. (TC-PL18ah)
- WHAT A CHEATER CAN STILL WIN: 15 seconds in a game with the app as it is. With a changed app he can write any result into his own game, as before (firestore.rules, SEC-17). What an older app sends in one go when its line is back, its late move and the other's loss on time right behind it, still counts until that player has the new version.
- NOT PROVEN HERE: the real service and two real phones. To see it: two phones, a 1 minute game; one moves and is at once in airplane mode for 20 seconds; the other's clock does not run until the move arrives.
- Found on the way: a tournament ended at its first list of pairings. It is built now, as one kind: US-R450.

### US-R450 A tournament in which everybody plays everybody once
*Added in batch 18 (#557, builder seat B56), jobs/a-tournament-that-works-2026-12-24, Kunal's answer to question 338, 7:25pm ET Thu 24 Dec 2026: "Build them now, one kind: everybody plays everybody." Until then a tournament ended at Start: no game opened, no result counted, there was no table and no end; and two of its three kinds, knockout and Swiss, had no second round. Those two are gone from the page.*
As a signed-in player, I make a tournament or join one, play one game against every other player, and see who won.
- THE LIST has Create, my own tournaments, and those that wait for players. I give a name and pick the clock for every game: the clocks an online game has. (TC-PL19s, TC-PL19x)
- THE ROOM shows who is in it and what is still needed. From three players on the host sees Start; eight is the most. After the start nobody else can join. (TC-PL19s, TC-PL19m)
- THE RUNNING ROUND shows my game with Play, the table, and the round's games. A game is an ordinary online game: a line that drops, a clock that runs out, a closed app and a resignation count in it as in every other one (US-R438). When both of us are there the board comes up by itself. (TC-PL19s, TC-PL19x)
- I have five minutes to come to my game. Who does not come loses it, and the point goes to who was there; where nobody came nobody gets a point. What the page says I have left is the server's time, also on a phone whose clock is wrong. (TC-PL19f, TC-PL19i, TC-PL19j)
- With an odd number of players one has no game in a round, and the page says so. (TC-PL19a, TC-PL19s)
- The next round opens for everybody with the last result of the round. Nobody has to start it, and no host is needed: when he leaves before the start the next player is the host, and when his phone sleeps any of us can start it after ten minutes. (TC-PL19g)
- A round opens while I am somewhere else in the app: a card says whom I meet and how long there is, and brings me there. While a clock of mine runs in another game it covers nothing: a line at the edge tells me, and again in the last minute. On the card with the result of my last game the next round is one line of it. With the alerts on, my phone tells me when my opponent waits in our game. (TC-PL19v, TC-PL19ab, TC-PL19x, TC-PL19aa)
- The card lies over whatever page I am on, Friends, Play nearby, Alerts and the menu among them. My opponent comes while I wait: on the page of the tournaments, its list too, the board comes up by itself; anywhere else a card says that my game has begun. (TC-PL19ae, TC-PL19af)
- One online game at a time: while another one runs the round's Play says so, and while my opponent is awaited in the tournament no other online game begins. (TC-PL19ac)
- One tournament at a time: I leave the one I am in before I make or join another. One that nobody has started for a day holds nobody. (TC-PL19ad)
- THE TABLE: points, then the result between the two, then wins; who is equal in all three shares the place. (TC-PL19c)
- I can leave in the middle: what I had not finished counts as lost, what I had played stands, and the others go on. When I delete my account my place reads "Deleted player". (TC-PL19f, TC-PL19q)
- No result is lost or counted twice, whatever a line does; and nobody can write one that is not his game's, the next round before its time, or the end of a game for the other player. (TC-PL19h, TC-PL19l, TC-PL19m)
- THE END names the winner; the table stays, with every game. In place of Rematch a finished game leads back to the tournament. (TC-PL19s, TC-PL19x, TC-PL19y)
- A tournament's name goes by the list of insults; I can report it, and hide the tournament. Those of a player I blocked are not shown, and I cannot join one in which somebody has blocked me. (TC-PL19u, TC-PL19m)
- Until the server's part is there the page says "Tournaments open soon.", and nothing else; from the day it is, everything works without another version of the app. (TC-PL19t, TC-PL19n)
- WHAT IT COSTS: a tournament of eight (28 games) is about 380 readings, 165 writings and 110 readings by the rules, beside the moves, which cost what every online game's cost. (TC-PL19p)
- WHAT A CHEATER CAN STILL DO: with a changed app, claim a draw by the position (stalemate, too little left to mate) in his own game, as in every online game; only a replay of the moves on the server could tell.
- NOT PROVEN HERE: the service itself and real phones. To see it, once the rules are published: three phones, a tournament with 1 minute; one of them goes into airplane mode during round 2.

### US-R448 My carved icons are the signs of the app
*Added in batch 18 (#557, builder seat B53), jobs/his-carved-icons-in-the-app-2026-12-24 (HM28), question 333 with its picture, his answer at 6:51pm ET on 24 Dec 2026: "so much better", yes, and the other sheets in the same style. The pictures are his own. The eight sheets are in: Home, Discover (two), the trainings, the ranks, the badges, the opponents and New game. The same evening, on question 344 and its second picture, his answers from 8:15pm to 8:19pm ET: the coach and the player without a photo have portraits of their own, his page is of one style, and the bullseye goes everywhere.*
As a player I see the carved pictures wherever the app drew a sign for the same thing, and nothing else of the screen has moved for them.
- Home's four tiles, the coach's row and page, the streak card and the days in a row, the cards of Discover, the trainings on Review and Puzzles, the ranks, the badges, the opponents and the six ways of New game show their picture, whole and sharp, on a phone upright and sideways, an iPad and a computer. (TC-HM28d)
- Where I choose my opponent the portraits are large, 88 points on my phone, three and two, each with name and strength, and Start game is still in sight on the smallest phone, whoever I choose. (TC-HM28n)
- On the road of Puzzles a rank I have reached is its medal, one I have not reached is the same medal in grey, and the one I am in has its ring. (TC-HM28o)
- On Achievements each badge is large, and one I have not earned is the same badge in grey instead of a lock. (TC-HM28p)
- Every tile, row and word stands where it stood. A picture fills its tile; in a row it stands over the middle of the sign that was there. The coach's row and the streak card are as on the picture I said yes to: their picture is larger, and their words begin a little further right. (TC-HM28e)
- No picture has a second frame, and nowhere does the old sign stand beside the new one for the same thing. (TC-HM28f, TC-HM28g)
- A screen reader reads the names it read. (TC-HM28h)
- The app opens as fast as before: Home is drawn before the pictures are there, each tile in the color of its picture, and no old sign flashes up. (TC-HM28j)
- A picture that does not come leaves the sign that was there, and takes its place when it comes after all. (TC-HM28i)
- Once I have opened the app with a connection all of them are there without one. (TC-HM28b, TC-HM28k)
- They are in each of the three styles. (TC-HM28l)
- The coach is the elephant. In the menu, Coach look, I choose one of five carved portraits, each with its name whole under it: Elephant, Professor, Teacher, Trainer, Owl. Whoever had one of the four drawn men has the elephant, and whoever had the owl has the owl. What I choose goes with my account. (TC-HM28m, TC-HM28q)
- The coach's page is of one style. My coach stands on top and once more beside his pick, the mastery plan has the medal of its level, and every row and every line of today's plan has its carved picture, with room before the words. (TC-HM28r)
- Where I have no photo of my own I am the pawn in its gold ring: on the door to my account, in my account and in the menu. So are my friends, the players of a tournament and whoever I play online. Signed out, the door keeps its waving hand. (TC-HM28s)
- The bullseye is nowhere. A goal and a task are said in words. (TC-HM28t)
- Where a tile is drawn large, on an iPad, a computer or on Discover, it shows a larger cut of the same picture, so it is as sharp as a small one. A phone asks for that cut only where it needs it. (TC-HM28u)
- A picture I change is a new file with the next number, so no phone goes on showing the old one. (TC-HM28a)
- NOT PROVEN HERE: how the pictures look on a real phone's screen.

### US-R455 My small signs take the place of the last emoji
*Added in batch 18 (#557, builder seat B63), jobs/his-small-signs-in-place-of-the-last-emoji-2026-12-24 (HM31), question 343 with its picture, his answer at 9:24pm ET on 24 Dec 2026: "The new set from ChatGPT". 48 pictures of his own (docs/icons-small), each for one emoji. Question 346: the buttons keep the face they have. Question 347: his carved target stays on Practice mistakes.*
As a player I see one hand's drawings everywhere, and no emoji of my phone.
- Wherever a button, a head, a list or a sentence had an emoji, my picture of the same thing stands in its place: the house of every page, the wave of Home, the bulb of a hint, the popper when a puzzle is solved, the crown of Pro, the bolt of Quick match, the hourglass of a game of days. (TC-HM31d, TC-HM31e, TC-HM31f)
- A picture is 1.3 times as tall as the letters beside it, never over 32 points, sharp, whole, and in the middle of the room the emoji had. (TC-HM31f)
- Nothing moves, on any size of screen: the emoji keeps its room, unseen. (TC-HM31g)
- A goal has the mountain with a flag before it, where the bullseye stood; a lesson learned has the laurel, a mastered one the medal; when a rank is done it rains poppers, sparks, stars and medals. (TC-HM31f, TC-HM31m)
- A sentence that names a button (Tap Hint) shows that button's own white sign. (TC-HM31i)
- What a player types in the chat stays as he typed it, and so do the chess pieces in moves, the marks of the grades, the tick and the cross. (TC-HM31e, TC-HM31j)
- A screen reader says what it said, and moves I copy, a notification and a shared game are plain text as before: only what the app paints has the pictures. (TC-HM31h, TC-HM31n)
- After the first start the pictures are there without a connection. One that does not come leaves the emoji, and takes its place when it comes after all. (TC-HM31k, TC-HM31l)
- A new message needs nothing: the app draws my picture for its sign by itself, and a sign without a picture is a red test. (TC-HM31c)

### US-R453 At the start the elephant knocks out the pawns
*Added in batch 18 (#557, builder seat B62), jobs/the-elephant-knocks-out-the-pawns-2026-12-24 (HM30), questions 339 and 340: his idea, his drawings of the elephant and the pawn, and his answer A at 9:07pm ET on 24 Dec 2026, on the scene in motion on his own Home.*
As a player I see the elephant when I open the app: it walks in from the right, faster and faster, knocks three pawns away and stops in the middle; the fourth pawn falls over by itself, the elephant lifts its trunk, a soft light comes up, and it stays.
- It is the scene I said yes to, part by part and moment by moment. (TC-HM30a, TC-HM30b)
- It plays whenever Home opens, and again when I tap it. (TC-HM30d, TC-HM30g)
- It never keeps me waiting: whatever I tap does its work at once, and the scene ends with that tap. (TC-HM30d)
- Nothing else of Home moves for it. (TC-HM30c)
- It is as large as the room allows, on my phone, an iPad and a computer, and never cut. (TC-HM30i, TC-HM30j)
- It runs smoothly on a slow phone. If the app is still busy with its start the elephant waits until the phone has time for it; on a phone that is too slow for it, it just stands there. When it has ended nothing of it costs anything any more. (TC-HM30e)
- If I have asked my phone for less motion, the elephant just stands there, too. (TC-HM30f)
- Home does not wait for the pictures. If they are not there in two seconds the queen plays as before, and the elephant comes the next time. (TC-HM30g)
- Once I have opened the app with a connection it plays without one, too. (TC-HM30m)
- A new player sees it when the welcome is gone, not under it. (TC-HM30k)
- NOT PROVEN HERE: how it looks and runs on a real phone.
### US-R449 My own picture is the app's icon, everywhere
*Added in batch 18 (#557, builder seat B54), jobs/the-new-icon-2026-12-23 (WB14), question 305 and his own picture of 23 Dec 2026: the head of an ivory elephant in front of a golden fort that is a rook, on red. He made it himself and sent the file on 24 Dec. It takes the place of a white pawn on blue.*
As the one whose app it is, I see my picture wherever the app shows its icon, and nothing of the old one.
- The Home Screen of an iPhone, an iPad and an Android phone, the tab of a browser, an alert, the foot of a picture shared from a review, and the two store projects all show it. (TC-WB14b, TC-WB14d, TC-WB14e, TC-WB14f, TC-WB14m, TC-RV80g)
- The elephant is never drawn again or changed: every size is my picture made smaller, by one script from my one file. (TC-WB14a, TC-WB14g)
- An Android phone cuts its own shape out of an icon, round on many. There the piece stands a little smaller on the same red, so no ear, no battlement and no step of the foot is cut. (TC-WB14h, TC-WB14i)
- Where a phone draws its icons in one colour, and in the small sign of an alert, the elephant is parted from the fort by a thin gap, so I see its ears, tusks and trunk. (TC-WB14d, TC-WB14j)
- My picture is large and the app stays quick: the file itself is never loaded by a player, and the first visit waits for one small size of it. (TC-WB14a, TC-WB14k)
- An icon already on a Home Screen stays the old one until it is taken off and added again. That is how phones do it. After that the new one comes at once, because each picture has an address of its own. (TC-WB14c)
- Nothing the old icon was is left. (TC-WB14l)
- NOT HERE: the top of the website, the picture of a shared link and Google Play's banner have a picture of their own (WB17).
### US-R440 My week on one page says whether it gets better
*Added in batch 18 (#557, builder seat B38), jobs/your-week-on-one-page-2026-12-24 (HM25), the picture on question 326, his yes at 5:11pm ET on 24 Dec 2026: as drawn. What it counts are US-R423's wins that got away, US-R426's level endings, US-R433's moves made too fast, US-R441's moves that let something through and US-R381's trouble spots.*
As a player who practices to get better, I want one page a week that tells me how the week went, what improved and what still costs me games, in words my own games bear out.
- The line Your progress on Review opens the page Your week. It shows the last whole week, Monday to Sunday by my phone's clock, beside the week before it; until I have one it shows the days so far and says so. (TC-HM25b, TC-HM25c, TC-HM25d)
- My games: how many, how they ended, and the same of the week before. (TC-HM25a, TC-HM25p)
- One card says what got better: the thing whose share went up most, with five games or more behind it in both weeks. One says what is still there: what cost me most games, with the button of the training made for it. (TC-HM25f, TC-HM25g, TC-HM25s)
- With fewer than five games in either week neither card stands, and the page says how many it needs. (TC-HM25e, TC-HM25q)
- No sentence says that something changed unless its own numbers show it: each card gives both weeks' counts. Nothing on the page is unkind. (TC-HM25f, TC-HM25g, TC-HM25h)
- What I practiced: the seven days, how many puzzles, lessons and drills, and what comes back this week. (TC-HM25k, TC-HM25l, TC-HM25u)
- My totals and my badges, which that line opened before, stand under the week. (TC-HM25p, TC-HM25v)
- From Monday on the line says that my week is ready, until I have opened it. No alert, no mail, and nothing of it leaves the phone. (TC-HM25m, TC-HM25t, TC-HM25u)

### US-R451 Four carved sets, pieces and board together, are extra choices
*Added in batch 18 (#557, builder seat B57), jobs/four-carved-sets-in-look-and-feel-2026-12-24 (HM29), question 336 with its picture, his answer A at 7:17pm ET on 24 Dec 2026: The Fort is free, the other three come with Pro. And at 7:16pm: he likes the look the app has now, and it stays what everybody sees until they pick something else. He made the pictures himself.*
As a player I can put on a carved set, its pieces and its board together, and as long as I pick none nothing about my app is different.
- Whoever picks nothing sees what he saw, to the pixel, and his phone fetches no picture of a set. (TC-HM29c)
- Look and feel has a row Carved sets right under the small board: The Fort, Royal Court, Wood and Marble, each with its white knight on its own squares and its name. The sheet still stands on one screen: its last row holds Raised squares and Style side by side. (TC-HM29d)
- A tap puts on the pieces and the board, and the small board shows them. A tap in Board colors or in Pieces changes that half alone, so I can have a carved board under the pieces of today, or the other way round. Only a whole set is marked as a set. (TC-HM29e, TC-HM29f)
- Every board of the app has them: play, puzzles, lessons, Review, the drills, Tactics, Strategy, First steps, Read chess notation, In your head, Your openings, a scanned board, the board while a game is analyzed, the choice of a promotion, the pieces taken and the picture I share. (TC-HM29g, TC-HM29p)
- The board is one picture: no seam between two squares, no blur, and a light square at my right hand, also when it is turned. (TC-HM29g, TC-HM29h)
- Every piece stands out from both squares, and I see the last move, the square I tapped, the dots, an arrow, a check and a grade's mark as well as on the boards of today. (TC-HM29i, TC-HM29j)
- Until all the pictures are there I play with the pieces of today on the set's two colors, never with an empty square; then the board changes over at once. If one does not come it stays like that until the connection is back. (TC-HM29k)
- Without a connection the set I had on is there. (TC-HM29b, TC-HM29l)
- The Fort is free. Royal Court, Wood and Marble have a gold PRO on their chip. Without Pro a tap shows one on the small board alone, with one line that it comes with Pro and that Pro is coming; nothing is kept, and no other board ever shows it, whatever my phone, my account or another tab have stored. When Pro ends, the look of today is back. (TC-HM29m, TC-HM29n)
- Dragging a piece and playing out a line are as smooth as with the pieces of today. (TC-HM29q)

### US-R452 The website opens with my own picture
*Added in batch 18 (#557, builder seat B58), jobs/the-front-page-gets-his-elephant-at-the-top-2026-12-24 (WB17): his question 335, answered at 7:13pm ET on 24 Dec 2026: "Your fort and the elephant on a chessboard". He made the picture himself. The page is the one of US-R330, with its words; only its top and its colors changed.*
As the owner, I want the front page to open with my picture, a fort at sunset and an elephant on a chessboard, in the colors of the app icon, so that somebody who gets the address remembers it, and still reads at once what the app does.
- My picture fills the top. No phone stands beside it, and the app's own screen, a game under review, comes right below. (TC-WB17d, TC-WB17e, TC-WB17j)
- On a computer the words stand on the picture's dark side and end before the elephant begins. On a phone and an iPad held upright the picture stands under the words, and not one line lies on it. Nothing of the elephant is cut off. (TC-WB17e)
- Every word reads, at every point of the picture behind it. (TC-WB17f)
- The ground is dark from the start. The words are there before the picture has come, on a slow line too, and nothing jumps when it comes. If it does not come, the page still reads. (TC-WB17a, TC-WB17g, TC-WB17h, TC-WB17l)
- Nothing is cut on the smallest phone, no letter is under 12 points, and every button is 44 or more. (TC-WB17i)
- The page and the picture's description say a fort at sunset and an elephant on a chessboard. No text names a country: the app is for everybody. (TC-WB17b)
- The colors are the icon's: a ground almost black, brown panels, cream words, a golden button. (TC-WB17c)
- Google Play's banner and the picture a shared link shows are cut from the same picture, with the app's name and one line. One command draws both when the name is final: node store/pictures.js --set banner,share. (TC-WB17m, TC-WB17n)

### US-R454 One quiet line to support the app
*Added in batch 18 (#557, builder seat B61), jobs/support-the-app-one-quiet-line-2026-12-24 (AC25): his idea of 7:44pm ET on 24 Dec 2026, question 342 with its picture, his answer at 8:22pm ET: "One quiet line in the menu and at the foot of the website, switched on when the company can take money." His word at 8:21pm ET: "no ads" is true today, and nothing promises that there never will be any.*
As a player whom the app helps, I can pay a little for it if I want to, in one place, and nobody ever asks me.
- Until the company can take money there is nothing of it anywhere: no row, no sheet, no line on the website, and not a point of any screen or page differs. The switch is four payment links in app-settings.json, all four or none. (TC-AC25a, TC-AC25b, TC-AC25g)
- Support the app stands in the menu under Share the app, in the same size, with a heart drawn as a line. The other rows stay where they are. (TC-AC25g)
- A tap opens a small sheet over the menu, as in his picture: the app's icon, "Free lessons, and no ads.", why, 5, 10 and 25 dollars or another amount, paid once, and that it is no gift to a charity and not tax deductible. (TC-AC25h, TC-AC25f)
- An amount opens a page of Stripe's beside the app, and the app stays as I left it. The app sees no card, asks no server and keeps nothing; no money and no amount passes through our own functions or database. With no connection it says so. (TC-AC25d, TC-AC25i, TC-AC25m)
- After the payment Stripe brings me to Home, where one line says thank you and goes by itself. (TC-AC25j)
- At the foot of the website one small line leads to the same sheet. (TC-AC25k)
- It unlocks nothing, and it never comes up by itself. (TC-AC25d, TC-AC25h)
- In the two store apps it does not show, for the stores want their own way of paying: the iPhone app is made without the links, and the Android app is known by its window. An age group comes from those apps alone, so nobody the app knows to be under 18 is asked for money. (TC-AC25e, TC-AC25l)
- The refunds page says in one sentence what happens when somebody paid by mistake, and the privacy page who sees a payer; both come and go with the links. (TC-AC25b, TC-AC25c)
