# BR1: which Brilliant rule comes closest to chess.com (measurement only, no app change)

Job: jobs/measure-which-brilliant-rule-comes-closest-to-chess-com-2026-12-14 (batch 17, seat B5). Decision: decisions/the-brilliant-rule-is-whichever-comes-closest-to-chess-com-2026-12-13. The test, as he set it: keep every chess.com Brilliant, then the fewest extras.

## What was measured, and on what
- Same games and denominators as the 8 Dec table (555-step7-q117.txt): his 196 chess.com games since 1 Sep 2026 (tracker docs/chesscom-reviewed-games-<his account>-since-2026-09-01), 594 candidate plies, the 42 with a saved chess.com review (docs/chesscom-saved-reviews-<his account>-2026-11-10) holding **33 chess.com Brilliants**; the engine numbers are the kept ones in claude/agents/brilliant/555-step7-engine.json (stockfish-18-lite-single depth 16, MultiPV 2).
- Tree: chess.jsx e6440973823c (this branch). **Control: rules D, A and C reproduce the 8 Dec figures exactly** (D 125 fires, 33 hits, 16 extras; A 106, 33, 9; C 96, 33, 7), so the best-move rows are on the same ground.
- Rules (each a string edit of the shipped rule 3, same as the step-7 script's A and C):
  - D = today's rule 3: sound sacrifice, clause A (loss under 8.2096 win percent).
  - A = Desk answer A on question 117: clause A's line cut to 3.6754 (the top of the Excellent band).
  - C = A plus clause E without the safe-square question (a piece that could be won where it stood never counts on the landing arm).
  - M0 = the played move IS the engine's best. M1 = best or within 1 win percent of it. M2 = best or within 2. (A is the same family at 3.6754: best or within 3.6754.)
- Run: `CT_BR1=1 node gates/measure-brilliant-step7.js --report <196 pgns> <reviews.json> br1.txt` (the flag only adds M0, M1, M2; without it the script is unchanged), and `node gates/measure-brilliant-br1-famous.js <repo> <scratch>` for the famous games. Full output kept in claude/agents/brilliant/br1-rules-d-a-c-best-move.txt.

## The table

| rule | his 196 games: fires | chess.com Brilliants kept, of 33 | extras (in the 42 reviews) | famous-game moves kept, of 54 named | Brilliant in the 28 famous games (extras beyond the named) |
|---|---|---|---|---|---|
| D (today) | 125 | 33 | 16 | 54 | 84 (30) |
| **A** | 106 | **33** | **9** | 50 | 77 (27) |
| C | 96 | 33 | **7** | 47 | 67 (20) |
| M0 best move only | 81 | 27 | 6 | 50 | 74 (24) |
| M1 best or within 1 | 85 | 28 | 6 | 50 | 76 (26) |
| M2 best or within 2 | 95 | 28 | 9 | 50 | 77 (27) |

"Famous-game moves": the 54 moves named in the "why" lists of gates/fixtures/brilliancy-classics-games.json (the 28 games); that is what "kept" means there, a definition of this report. 25.Bb2: see below.

## Which rule is closest
- **Rules that keep all 33: D, A, C.** Among them the fewest extras is **C (7)**, then A (9), then D (16). C costs 3 more famous-game moves than A (47 of 54 against 50: Paulsen-Morphy 17...Qxf3, Spassky-Bronstein 16.Nxf7 and Zukertort 28.Qb4 go as well as the four A already loses).
- **A best-move rule does not keep all 33.** M0 keeps 27 and drops six chess.com Brilliants, all of them played moves that are not the engine's first choice: calmwarmtempo5 30.Rae1 (3.39 win percent down), newt3 33.Reg6+ (2.91), sandycalmlake9 18.Nf6+ (0.78), lowelm9 19.Nf1 (3.40), DryLake 18.Rxe4 (2.27), AmberTempo6 20.Bxa6 (2.28). Widening it to "within 1" or "within 2" win percent (which brings Nf6+ back) keeps only 28; **the margin has to reach about 3.4 to keep the last of the 33, and a best-move rule with that margin is rule A.** So on his test the best-move idea has no setting that beats A: below 3.4 it loses chess.com Brilliants and above it it is A.
- On the extras count alone M0 and M1 (6) are one under A's 9 and one under C's 7 only at the cost of 5 to 6 missed chess.com Brilliants, so by his order of tests (keep everything first) they lose.

**The rule the numbers pick: C (all 33 kept, 7 extras), with A (all 33, 9 extras) as the safer choice for the famous games.** That is one orchestrator-level choice between a stricter rule and the 3 famous moves; it is for the question 117 confirm, not made here. Brilliant building stays parked.

## 25.Bb2
The game is Kunal against fernhil6 from Sun 13 Dec. It is **not in this set**: the 196 games end on 4 Nov and the 42 saved reviews on 10 Nov, and no game in either holds a 25.Bb2 (grepped all 196 PGNs for " 25. Bb2" and "25.Bb2": none). So its row cannot be in this table. To add it, the game's PGN and its engine numbers are needed (`node gates/measure-brilliant-step7.js --engine <dir>` over a directory that includes it); then the same `--report` gives its verdict under D, A, C and M0 to M2. By the decision's own text, a sound sacrifice that loses more than best (25.Bxb5 scored higher) is exactly what A, C and M0 to M2 remove and D lets through.

## Caveats
- The 42 reviews are only 42 of his 196 games and chess.com re-reviews drift (docs record: FT01 17.Bxh7+ was a Brilliant on record and no longer is); the 33 is the 10 Nov reading.
- Extras are counted among the 42 saved reviews (chess.com's other grades there); over all 196 games D fires 125 and A 106, C 96, M0 81 with no chess.com grade to say which are extras for the other 154 games.
- Rules were applied to the same candidate plies as the 8 Dec run (a sacrifice term of 2 or more, or clause K's in-check capture); a Brilliant outside them is unreachable by any of these rules.
