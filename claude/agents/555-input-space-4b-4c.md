# #555 B2: widen the input space, parts 4b and 4c

Job: `jobs/widen-the-input-space`, part (f). Part 4a (an INPUT SPACE block on ten review gates: 19, 20, 21, 22, 169, 187, 239, 257, 260, 323) is in those gates' headers, in the same commit as this file.

Written Thu 10 Dec 2026, about 4:15am EST, by build run build__1796689671409, seat B2. Read only from the tracker; nothing was written to it.

**What this covers, and what it does not.** "Everything he found in the last 30 days" was read from the tracker's job records created on or after 10 Nov 2026 that carry his own words (`kunalWords`) and are about the app rather than the process: 17 jobs, of which 8 are findings (something wrong he saw). The other 9 are asks for new things, so they have no "why did the suite miss it". The tracker's `feedback` collection has no entry after September, so it adds nothing. Findings he gave only in chat and that never became a job are not here.

## 4b. For each finding: a property, or only an instance?

A property is a check that would catch the same kind of fault on any input (any game, any screen, any size). An instance check is pinned to the place where he found it.

| finding (his words, date) | gate that closed it | property or instance | what is still open |
|---|---|---|---|
| A blank 51-point strip at the bottom of almost every page (11 Nov) | gate 26 sweeps every screen at kunal761 since job 53 (e); his phone's geometry is now the default (`kunal761`) | **property** at his geometry: invariants 1-3 over every screen gate 26 reaches | other phones' insets (none of the other named sizes carries an inset) |
| Board shrinking on Puzzles (329) and Review (313) (4 Dec) | gate 344 (one board height on every board screen, 226 at kunal761) | **partial property**: one height across board screens is held; "the board is as wide as the screen allows" is not asserted across screens | a property that every board screen's board is the largest the screen allows (his rule of 9 Dec), not a pinned number per screen |
| Every review score should count from the side at the bottom (4 Dec) | gate 331, flipped and unflipped, on one game | **instance**: one game, the cards and the bar | a property that every number on a board screen (bar, line cards, sentence, graph) has the same sign as the bar, flipped or not, over the corpus |
| Brilliant on a knight move that only trades, 8.Ne5 vs kvigchess (4 Dec) | none yet; gate 271 checks Brilliant claims over the kunal-40 corpus | **property exists, but his game is not in its input** | add that game to the corpus (or a second corpus), so gate 271's property sees the case he found |
| Hints and explanations must be concrete (12 Nov) | gate 133 (named positions) and gate 318 (every ply of kunal-40 against recorded engine facts) | **property** over the corpus (318) | games outside the corpus; the hint on a puzzle that is not from a game |
| Really faint text (17 Nov) | gate 338 (contrast over the screens it reaches) | **property** over the reached screens | screens gate 338 does not reach (the same 9-screen list as job 12) |
| The move sheet's cross takes a whole row (4 Dec) | gate 324 | **instance** | a property that no lone control sits on a row of its own where the row above has room (the class: wasted rows) |
| Accounts and devices (12 Nov) | gate 145 TC-R221 | **instance** (two devices, one merge order) | sync of every stored list (the merge rule over each key in SYNC_KEYS), not only the ones 145 seeds |

Three of the eight have a property, two have a partial or misplaced one, and three are instances. The open classes are the right-hand column.

## 4c. Why the suite missed each one (one paragraph each)

**The 51-point strip.** The suite measured the app at 375x730 and 375x679 with no inset, so the bottom 31 points of his phone (the home indicator) and the 51 at the top were never part of any measurement. A blank band at the bottom is invisible to a check that does not know the band is there. Class: *the instrument's geometry is not the user's*. Property that would have caught it: every gate runs his geometry by default (done since R19 and job 53 (e)).

**The board shrinking on Puzzles and Review.** Each screen's board was pinned to the number measured on that screen, so a smaller board was simply the new pin. No check compared one screen's board with another's, or with what the screen could hold. Class: *a pin to the current value cannot see a value that is wrong from the start*. Property: the board on every board screen equals the largest board the screen allows, measured from the screen, not copied from the build.

**Scores from the bottom side.** Every score check ran with the board unflipped, where "White's view" and "the bottom's view" are the same thing, so the two readings could never disagree in the input the suite used. Class: *an input that makes two rules coincide*. Property: every displayed number agrees in sign with the bar in both orientations, on more than one game.

**Brilliant on a trade.** Gate 271's Brilliant property is real, but its input is the forty games of the corpus, and the game where he saw it is not one of them. Class: *a property is only as wide as its corpus*. Fix: grow the corpus from every game he reports, so each finding widens the input for good.

**Hints not concrete.** The hint and explanation checks asserted that a sentence existed and had a shape, on a handful of positions, not that what it said was true of the board. Class: *a shape is not a value* (CLAUDE.md). Property: each sentence checked against the engine's facts on every ply of the corpus (gate 318).

**Faint text.** No check read colour at all; text was checked for being present and inside the screen. Class: *absence of a dimension* - the suite had no instrument for contrast. Property: contrast of every text node on every reached screen (gate 338).

**The cross on its own row.** Layout checks asked whether things fit and did not overlap; a row holding one small button fits perfectly. Class: *waste is not a failure any containment check can see*. Property: a row's content width against the row's width, flagged when one control sits alone under a row with room.

**Accounts and devices.** The sync checks seeded a few keys in one order. Class: *one path through a merge*. Property: for every key the app syncs, two devices' lists merge to the same result in either order.
