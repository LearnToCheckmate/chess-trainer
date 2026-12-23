# RV3: what moves chess.com's Blunder count on a stored review

Batch 18, seat B6, build #557. Job `bench-blunder-drift-investigate`. A measurement and a note: nothing in the app and nothing under `gates/` is changed. Dates are New York days, so the tracker's "27 Sep re-harvest" is the evening of 26 Sep here and the "10 Nov" reading is 8:45pm that evening. A "re-grade" below means chess.com showing different grades for the same finished game.

## In short

1. **We hold far more than the one game the flag names.** 73 games have a chess.com reading, 41 have two or more complete ones (all ten grades, both sides), which gives 81 back-to-back pairs between 18 Sep and 15 Dec.
2. **It is chess.com re-grading the game, not the way we read the page.** In 81 of 81 pairs the ten counts add up to the same number of moves per side at both ends. Where a reading also shows every move's grade (43 readings), the panel and the moves agree on 860 of 860 counts. And 13 pairs are identical on all twenty counts and both accuracies.
3. **The Blunder count never moves alone.** In all 27 pairs where it moved, the accuracy moved too; a re-grade moves a median of 9 of the 20 counts. Per side, a re-grade leaves the Blunder count where it was 76% of the time (104 of 136), moves it by one 19% (26), by two 4% (5) and by four once.
4. **What moves it is chess.com running the whole game again; the moves that change are, as far as the data can show, the ones near its Blunder line.** That line is a loss of about a fifth of the winning chance, and it shows cleanly in his games: among moves that walk into a forced mate, all 21 graded Blunder had the mover no worse than 4.39 pawns down before the move, and all 14 graded Mistake had the mover 4.91 down or worse. Sides with many moves near that line are the ones whose count moves.
5. **Not determinable from what we hold:** which moves changed in any of the 32 changed counts (chess.com showed the moves once per game, on 10 Nov), what starts a re-grade, and whether the new run differs by depth, time or engine. One more move-by-move sitting on 11 named games would name the moves (section 8).
6. **For the app's comparison:** keep Blunder as a band of one either way per side per game. The comparison script still guards it as exact.

## 1. What we hold

| source | what it is | games |
|---|---|---|
| tracker collection `answerkey` (67 documents) | the review page's summary panel, read by the weekly harvester in his Chrome; later readings of a game are kept beside the first (`priorReading`, `secondReading_2026_11_24`, `reading_2026_12_01`, `_12_08`, `_12_15`) | 67 |
| tracker `docs/chesscom-saved-reviews-kunal2023-2026-11-10` | 42 saved reviews read on 10 Nov: the panel and every move's grade | 42 |
| tracker `docs/chesscom-review-185163502752-read-2026-11-04` | one game read move by move on 4 Nov, with chess.com's evaluation after each move | 1 |
| flags `bench-chesscom-review-page-drifts-across-time-2026-09-18`, `bench-fifth-reading-blunder-moved-2026-09-19` | the founding game's readings of 18 Sep, some only in prose | 1 |

Together: 73 games, 158 readings, 154 of them complete. Complete readings by day: 18 Sep 9, 22 Sep 2, 26 Sep 16, 3 Oct 5, 26 Oct 12, 4 Nov 1, 10 Nov 42, 16 Nov 11, 24 Nov 4, 1 Dec 21, 8 Dec 20, 15 Dec 11. Games by number of complete readings: one 32, two 19, three 12, four 6, six 4. The 41 games with two or more are listed at the end; every count of every reading is in `rv3/out/games.txt`.

## 2. The reading or chess.com?

chess.com. Three checks, all from `rv3/out/summary.txt` and `rv3/out/moves.txt`:

- **The moves are all still there.** In 81 of 81 pairs the ten counts sum to the same number of moves per side before and after, which a half-built page would not do. And in 0 of 81 would swapping White and Black in one reading bring the two closer, so it is not a column mix-up.
- **The panel is the moves.** In the 43 readings that show each move's grade, the panel's twenty counts equal the tally of the moves on 860 of 860. Forced moves (45 in the 42 games) have their own grade and sit in none of the ten rows.
- **When chess.com has not re-graded, we read the same thing twice.** 13 pairs are identical on all twenty counts and both accuracies.

Two slips in our own records, neither touching a count: `gates/fixtures/chesscom-panels.json` carries the 26 Sep counts on 10 of its 32 rows under the earlier reading's `readAt` (3.4 to 8.3 days off, `rv3/out/fixture-check.txt`); and the 19 Sep flag prints the founding game's Miss as 3/4 where the answer key and the 18 Sep flag both have 4/3.

## 3. When a review comes back different

| gap between two readings of one game | pairs | identical | moved | pairs where a Blunder count moved |
|---|---|---|---|---|
| same evening | 2 | 1 | 1 | 1 |
| 4 to 8 days | 27 | 12 | 15 | 6 |
| 9 to 21 days | 31 | 0 | 31 | 15 |
| 22 to 60 days | 21 | 0 | 21 | 5 |
| all | 81 | 13 | 68 | 27 |

By the calendar it is sharper than by the gap. **Of the 68 pairs that start before 24 Nov, 67 differ**, including every short one (two hours, 4 days, 6 days, 8 days); the one identical pair is 36 minutes apart. **Of the 13 that start on 24 Nov or later, all of them weekly re-reads of the same five games, 12 are identical.** Nothing we hold says why. The 4 Nov document says opening that review "made chess.com run it again"; the weekly harvester has also seen a progress figure on first open and then read numbers identical to the week before. So a review can be re-run and come back the same, or come back different, and we cannot yet tell which from outside.

## 4. What a re-grade does to each grade

Over the 68 pairs that moved (136 sides):

| grade | sides where its count changed | moves changed per 100 of that grade (a floor) |
|---|---|---|
| Book | 0 | 0 |
| Brilliant | 5 (4%) | 10 |
| Great | 33 (24%) | 23 |
| **Blunder** | **32 (24%)** | **36** |
| Miss | 54 (40%) | 30 |
| Mistake | 70 (51%) | 26 |
| Inaccuracy | 89 (65%) | 41 |
| Best | 99 (73%) | 18 |
| Excellent, Good | 105 each (77%) | 28, 31 |

So Blunder changes on fewer sides only because there are few Blunders (0.8 a side). Move for move it is one of the less steady grades, not one of the steady ones. Book is the only row that never moved. Brilliant is close but not fixed: 5 sides, and 17.Bxh7+ (174386847848), a Brilliant on 18 and 26 Sep, was Good on 10 Nov.

The Blunder count itself, per side per re-grade: unchanged 104, by one 26, by two 5, by four 1. Up 24 times, down 8. Over every reading of a game, 57 of 82 sides show the same count each time, 18 a spread of one, 7 a spread of two or more.

What moves with it: Mistake goes the opposite way on 17 of the 32, the same way on 6; Miss the opposite way on 9, the same way on 10. So the usual trade is Blunder for Mistake, but far from always. The side's accuracy moved the opposite way on 19 and the same way on 13. All 32 are listed in `rv3/out/summary.txt`, section 5.

## 5. The moves we can actually see

- **One game read move by move twice** (185163502752, 4 Nov and 10 Nov): 9 of 62 moves changed grade, every one a single step in the middle of the ladder (Excellent, Good, Best, Inaccuracy). Both Blunders, 28.Qh6 and 30.Qh3, stayed. The accuracy moved 3.1 points on each side.
- **Twelve move cards from his 22 Sep recording** (184179360928) against 10 Nov: 9 match a played move; 7 kept their grade, 2 changed (11.Nb3 Good to Excellent, 21...e4 Miss to Mistake). The Blunder, 37...Rxf2+, stayed.
- **Six Brilliants on record before 10 Nov:** five still Brilliant on 10 Nov, one not (17.Bxh7+).

All three Blunders we can follow lose far more than the line asks (two walk into mate from a better position, the third drops 43 points), and all three stayed. No game has two move-by-move readings with a different Blunder count, so no changed Blunder can be named.

## 6. Where chess.com's Blunder line sits

Measured on the 10 Nov grades with the app's own Quick numbers for the same moves (`rv3/out/moves.txt`, E4 and E8). chess.com's evaluations and the app's are close: on the 55 positions of the 4 Nov read they differ by a median of 0.11 pawns.

- **Every one of the 65 Blunders loses at least 16.6 points of winning chance** on the app's scale; 60 lose 20 or more. Going the other way it is not clean: 34 Mistakes and 47 Misses also lose 20 or more. A Miss is mostly the reply to an opponent's error (86 of 119 follow a Mistake, Miss or Blunder) that still leaves the mover standing.
- **The clean view is the 45 moves that walk into a forced mate.** After such a move the mover has nothing, so the loss is exactly what the mover had before. Sorted by that: Blunder 21 moves, the mover at 16.6 or more (4.39 pawns down or better); Mistake 14 moves, 14.1 or less (4.91 down or worse); Inaccuracy 5 moves, 4.3 or less (8.44 down or worse). No Blunder below a Mistake, no Mistake above a Blunder.
- **That matches chess.com's own table**, which as I recall it (the help page BR11 quotes, article 8572705; it cannot be opened from this machine) grades by winning chance lost, on a scale that depends on the player's rating: Inaccuracy from 0.05, Mistake from 0.10, Blunder from 0.20. Read against that table, his games say the scale is flatter than the app's: a side 4.6 pawns down still counts as about a fifth, where the app gives it 15% (inferred from the 35 moves above). One flatter curve of that kind splits the 272 Blunders and Mistakes wrongly on 26, against 38 for the app's curve at the same cut and 31 for the app's own line of 25 points.

About 1.2 error moves a side lose between 15 and 25 points, the stretch where chess.com's Blunders begin (100 moves graded Blunder, Mistake or Miss, over 84 sides). A side's Blunder count moves 0.29 per re-grade (40 over 136 sides).

## 7. So what moves the count

**Shown.** A changed Blunder count always comes with a re-grade of the whole game: chess.com has run the game again and the evaluations came back different (accuracy moved on 132 of 136 sides, median 3.5 points).

**Fits the data, not seen directly.** Each move is graded again against the same lines, and a move whose loss is near the Blunder line lands on the other side, usually trading with Mistake. The sides whose count moves are the ones with such moves:

| the side's Blunder count over its readings | sides | moves made from 3.5 to 6 pawns down | error moves losing 15 to 25 |
|---|---|---|---|
| the same every time | 49 | 2.3 | 0.9 |
| moved by one | 16 | 3.4 | 1.6 |
| moved by two or more | 7 | 7.7 | 2.3 |

A lean, not a proof: 72 sides, and the games read more often had more chances to move. Three cases:

- **185721181566, White (4, then 5, then 3).** All five Blunders of 10 Nov walk into mate; two of them from just above the line (the mover at 16.6 and 22.9 before).
- **174540842570, his side (0, 0, 0, then 4 on 1 Dec), the largest change we hold.** A lost rook ending: 25 of his moves were made from 3.5 to 6 pawns down, where the score keeps switching between a number and a forced mate. Each king move the engine reads as letting mate in is a Blunder if he stood better than about 4.4 down and a Mistake if worse than 4.9.
- **184024052818, the founding game (White 2, 2, 0, 1, 1, 2).** Here the line does not explain it. On 10 Nov White's Blunder was 32.Rxf2, a loss of 54 points, nowhere near the line, yet the 9:05pm reading of 18 Sep had no Blunder at all. That run graded the whole game more mildly (accuracy up 2.9 and 2.6, Miss down, Mistake up), so a re-run can differ by much more than a nudge.

**Not shown.** Which moves changed, in any of the 32 cases. What starts a re-grade. Whether the new run is deeper, shorter or a different engine: the page does not say, and no two readings of one game carry chess.com's own evaluations.

**Ruled out as the cause:** the panel disagreeing with the moves (0 of 860), the harvester's read (81 of 81 sums hold), and a rule that only touches Blunder (it never moves alone).

## 8. The reading that would settle it

Needs his computer and Chrome; this machine cannot do it.

1. **To name the moves: one more move-by-move sitting, read exactly as on 10 Nov** (review page, the grade of each ply off the eval graph, the panel, nothing pressed), on the 11 games (of the 18 read again since) whose latest panel shows a Blunder count different from 10 Nov: 174137371866, 174540842570, 180000436342, 184024052818, 184179360928, 184222697658, 185163502752, 185721181566, 185762944264, 186035936376, 186134847868. Record chess.com's evaluation after each Blunder, Mistake and Miss, as the 4 Nov read did. Set against the 10 Nov grades this names every move behind 15 changed counts (and if chess.com has re-graded a game again by then, the same comparison still names every move that changed since 10 Nov). If only one game: 174540842570. By the weekly harvester, or the orchestrator's session that did the 10 Nov read (42 games in one sitting).
2. **To find what starts a re-grade:** on one of the five weekly games, right after the weekly panel read, open the review move by move, then read the panel again an hour later and the next week. Three reads of one game.

## 9. For the app's side

- **Keep Blunder as a band: one either way per side per game.** That is what chess.com needs against itself: within one on 130 of 136 sides (96%), exact on 104 (76%). `gates/measure-grading-convergence.js` still holds Blunder to exact (`TIER1` is Brilliant, Blunder, Book: a side whose Blunder difference grows by one breaks the guard). Book can stay exact (0 of 136 moved) and Brilliant nearly (5 of 136). Not changed here.
- **The band should not hide that the app runs high.** On the 42 games, today's app at Quick calls 99 moves Blunder, chess.com 65, the same move 55 times (the tracker's 10 Nov comparison, on the app as it then was, had 73 and 40). 53 of the 54 disagreements are Blunder against Mistake or Miss. Per side the app is equal on 46 of 84, off by one on 31, by more on 7.
- **One rule accounts for 12 of the app's 44 extras.** A move that lets a forced mate in is a Blunder in the app from 7.00 pawns down or better (`mateLadder` in `chess.jsx`); chess.com's line sits between 4.39 and 4.91 down. All 12 were played from 4.91 to 6.67 pawns down. That is a difference in the rule, not drift, so it is a Desk matter and nothing is built here.

## The 41 games with two or more complete readings

Blunder count White/Black at each reading. Full counts: `rv3/out/games.txt`.

| game | White v Black | readings |
|---|---|---|
| 1030379640 | kvigchess v Kunal2023 | 26 Sep 2/0, 10 Nov 2/0 |
| 1034559274 | Kunal2023 v kvigchess | 3 Oct 0/1, 10 Nov 0/1 |
| 1035735492 | kvigchess v Kunal2023 | 3 Oct 0/0, 10 Nov 0/0 |
| 1035761290 | kvigchess v Kunal2023 | 3 Oct 0/1, 10 Nov 0/1 |
| 174087094684 | Kunal2023 v bono2 | 26 Sep 0/2, 10 Nov 0/3, 1 Dec 0/3 **moved** |
| 174137371866 | XxBrainzxX v Kunal2023 | 26 Sep 1/0, 10 Nov 1/0, 1 Dec 1/1 **moved** |
| 174294340246 | Kunal2023 v gomdz | 26 Sep 0/4, 10 Nov 0/4, 1 Dec 0/4 |
| 174331795882 | Kunal2023 v KyokaSuigetsu_0 | 18 Sep 2/1, 26 Sep 0/1, 10 Nov 0/1 **moved** |
| 174386847848 | Kunal2023 v madefrom_WAR | 18 Sep 0/1, 26 Sep 0/0, 10 Nov 0/1 **moved** |
| 174431023868 | jpmarriott v Kunal2023 | 18 Sep 1/0, 26 Sep 1/0, 10 Nov 1/0 |
| 174433078044 | Kunal2023 v gentel1310 | 18 Sep 0/0, 26 Sep 0/0, 10 Nov 0/0 |
| 174540842570 | Eggy93 v Kunal2023 | 18 Sep 0/0, 26 Sep 0/0, 10 Nov 0/0, 1 Dec 1/4 **moved** |
| 180000436342 | edsonsidney1 v Kunal2023 | 18 Sep 0/1, 26 Sep 0/0, 10 Nov 0/1, 1 Dec 1/2 **moved** |
| 184024052818 | Astojke v Kunal2023 | 18 Sep 6:24pm 2/0, 18 Sep 7:00pm 2/0, 18 Sep 9:05pm 0/0, 26 Sep 1/0, 10 Nov 1/0, 1 Dec 2/2 **moved** |
| 184116683632 | Alcides1958 v Kunal2023 | 26 Sep 1/0, 10 Nov 1/1 **moved** |
| 184179360928 | Kunal2023 v Kevitsch | 22 Sep 0/1, 26 Sep 0/1, 10 Nov 0/1, 1 Dec 0/2 **moved** |
| 184222697658 | tolleredgnget v Kunal2023 | 22 Sep 2/0, 26 Sep 2/0, 10 Nov 2/0, 1 Dec 2/1 **moved** |
| 184267782076 | Kunal2023 v Bloodyfloor | 26 Sep 0/2, 10 Nov 0/2 |
| 184422899706 | AndreyGoncharen v Kunal2023 | 26 Sep 0/0, 10 Nov 0/0 |
| 184628225358 | abdallah050195 v Kunal2023 | 3 Oct 2/1, 10 Nov 2/1 |
| 184766858946 | Kunal2023 v homfran | 3 Oct 0/1, 26 Oct 0/2, 10 Nov 0/1 **moved** |
| 184869895938 | Valdnei-CS v Kunal2023 | 26 Oct 2/0, 10 Nov 1/0 **moved** |
| 184924183572 | Kunal2023 v plevalevente | 26 Oct 0/0, 10 Nov 0/0 |
| 185124478280 | peer1958 v Kunal2023 | 26 Oct 1/1, 10 Nov 2/1 **moved** |
| 185163502752 | Kunal2023 v ZvhnHsJ | 26 Oct 2/0, 4 Nov 2/0, 10 Nov 2/0, 1 Dec 2/1 **moved** |
| 185267153616 | Kunal2023 v chesssqueen87237 | 26 Oct 0/1, 10 Nov 0/2 **moved** |
| 185328827408 | Kunal2023 v korbanbann3d | 26 Oct 0/0, 10 Nov 0/0 |
| 185445195262 | Kunal2023 v Vidarigi | 26 Oct 1/1, 10 Nov 1/1, 24 Nov 1/1, 1 Dec 1/1, 8 Dec 1/1, 15 Dec 1/1 |
| 185721181566 | MMStar2207 v Kunal2023 | 26 Oct 4/0, 10 Nov 5/0, 24 Nov 3/0, 1 Dec 3/0, 8 Dec 3/0, 15 Dec 3/0 **moved** |
| 185762944264 | Zippothecat v Kunal2023 | 26 Oct 3/0, 10 Nov 3/0, 24 Nov 3/1, 1 Dec 3/1, 8 Dec 3/1, 15 Dec 3/1 **moved** |
| 185887758904 | koup09 v Kunal2023 | 26 Oct 1/0, 10 Nov 1/0, 1 Dec 1/0 |
| 185937251266 | the_legendary_saiyan v Kunal2023 | 24 Nov 1/1, 1 Dec 1/1, 8 Dec 1/1, 15 Dec 1/1 |
| 185958880758 | scowill v Kunal2023 | 26 Oct 1/0, 10 Nov 1/0, 1 Dec 1/0 |
| 186035936376 | Kunal2023 v MKarthill | 10 Nov 0/0, 16 Nov 0/2 **moved** |
| 186134847868 | AlemioCu v Kunal2023 | 10 Nov 2/1, 16 Nov 3/2, 1 Dec 3/2 **moved** |
| 186232561236 | gsharenkapov v Kunal2023 | 10 Nov 0/0, 16 Nov 0/0 |
| 186474370120 | Kunal2023 v WataGwaan76 | 10 Nov 0/0, 16 Nov 0/0, 1 Dec 0/0 |
| 186557099162 | Kunal2023 v joshuayuu | 16 Nov 0/1, 1 Dec 0/1 |
| 187093197564 | j0oong v Kunal2023 | 16 Nov 2/2, 1 Dec 3/1 **moved** |
| 187336446698 | harrysinclair v Kunal2023 | 16 Nov 0/0, 1 Dec 0/0 |
| 188165378402 | Turat_1984 v Kunal2023 | 8 Dec 1/0, 15 Dec 1/0 |

The Blunder count moved on 20 of the 41.

## Where the numbers come from

Everything is in `claude/agents/rv3/`; nothing here runs an engine or a browser.

- `extract.js` reads a read-only snapshot of the tracker (artifact 5326ERvZCZ5tEYRkPavPTF: the whole `answerkey` collection, 67 documents, and the two docs in section 1, taken 23 Dec 2026 at 3:19am ET) and writes `readings.json`, every reading of every game. The founding game's prose-only readings are typed in from the two flags it names.
- `moves42.js` writes `moves42.tsv`: the 42 saved-review games move by move, chess.com's 10 Nov grade beside the app's Quick numbers, from BR11's search of those games on the app's own cadence (`claude/agents/brilliant/br11/out/app16.jsonl`, graded by the shipped `sfGradePly`, `chess.jsx` md5 `90b6edc098ae`).
- `node tables.js` (under a second) writes `out/summary.txt` (sections 1 to 4, 8 and 9 above), `out/moves.txt` (sections 5 to 7 and 9), `out/games.txt`, `out/pairs.tsv`, `out/fixture-check.txt` and `out/appendix-games.txt` (the table above).
