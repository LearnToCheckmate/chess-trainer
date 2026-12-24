# DR15 and the first half of DR19: the wins that got away and the level endings, and how to count them over his own games (#557, batch 18, seat B22)

Jobs: `jobs/wins-that-got-away-are-counted-from-your-own-games-2026-12-24` (gate 606, story US-R423) and `jobs/level-endings-are-played-again-2026-12-24` (gate 609, story US-R426; its practice is B23's).

His games and the figures over them are not in this repository and stay out of it. The gates stand on games made up for them.

## The one line that prints both cards from a .pgn file

```
node gates/trouble-spots.js <his games>.pgn --wins
```

It runs the app's own functions, read out of `chess.jsx` by `gates/engine-extract.js`, and the app's own engine; no browser, no server, and nothing is written. `--me name,name` says which player he is where that is
not the name that stands in most games; `--games` adds one line for every game; `--reviews <file>` takes the numbers from stored reviews in the shape of `gates/fixtures/kunal/kunal-40-evals.json` and asks the engine
nothing. What it prints:

| line | what it is |
|---|---|
| `he:` | the games he was winning, won, drawn, lost, in 100, and how many of the lost ones went on the clock while he was still 2.0 or more ahead |
| `they:` | the same for the players he met, in the same games |
| `lost on time after he had been winning` | all of those, whatever the end was worth, so that a different line for "still ahead" can be read off |
| `THE ONES THAT GOT AWAY` | each with the slip, or the clock, or the end, and the position he had to move in: what the second reader reads |
| `LEVEL ENDINGS` | how many games came to an ending, how many of those began level, won, drawn, lost, and each with its first position and his two slips |

## The rules, and where the job's words left a choice

- **Winning**: three pawns ahead or more for three half-moves in a row (`AWAY_LEAD`, `AWAY_RUN`). A mate counts as ten pawns.
- **The slip** is his own move after that, from a position worth 2.0 or more (`AWAY_HOLD`) to one worth less. "Lost most" is measured in winning chances, the app's own measure of a move (`winPct`): from ten pawns ahead to
  five costs little, from three to nothing is the game. What a move left is the lower of the next two readings, because a light search often sees what a move did only after the answer.
- **A slip of less than a pawn gives way** (`AWAY_SMALL`; the second reader, 24 Dec 2026). It leaves a pawn or more, so the win was not gone with it. Of his later moves the one that took the lead under a pawn is blamed instead:
  of 2.2 to 1.5 and, later on, 1.5 to 0.3 it is the second. Only where that later move cost more: a lead that melts by tenths does not blame 1.1 to 0.9 for the whole game. The counts do not change, only the move: the list, the
  game that opens and the practice (DR16) take it from here.
- **The clock**: his time ran out and the last position was still worth 2.0 or more to him. With less than that the win had gone before, by a move, and that move is the slip.
- **The end** (a third word the job does not name): the game stopped with the win still there and no clock did it - given up or left, a draw agreed, the same position three times. No move is blamed for it.
- **A game's text says that the clock ended it** in Chess.com's words (`won on time`, `timeout vs`), in Lichess's (`Time forfeit`) or in the app's own (`ran out of time`).
- **No slip is named on a light number**: the position before it and the two after it are looked at deeper first, with the best move there; where that says it was no slip after all, the next one is taken.
- **Level** is under 2.0 for either side in the first position of the ending; his slips there are the two of his own moves that cost most, 0.7 or more, made while he was not three pawns behind yet.

## What it reads, and what that costs

A game's stored review answers where there is one (depth 16 or more). Otherwise it is the light search of the trouble spots (`SPOT_DEPTH` 12, at most `SPOT_NODES`), and within a pawn of a line that decides something the position is
asked for once more, at depth 16 (`AWAY_NEAR`): a light search says 2.8 where a review says 3.1.

Measured in Node in this container on 24 Dec 2026 (four cores, the one-minute load between 3 and 7), over 18 whole games of the repository by the line above:

| what | how much |
|---|---|
| positions of a game that the engine is asked for | 28 of 54: 24 at the light depth and 4 a second time at depth 16 |
| one position | about 27 ms at the light depth, about 0.4 s at depth 16 |
| one game | 2.1 s in the middle of things, the longest 7.9 s; so 200 games are about 7 minutes of ONE engine, once |
| beside the engine | playing a game's moves out: 17 ms, the longest 33 ms, done in steps of 8 ms so that the page stays smooth |

Not measured on his phone. The engine is one worker of its own, not the page's thread, and the same build of it as here. A second visit asks it for nothing: over a store with everything read the page made no search (seen in the
no-browser tool; gate 606 holds it as TC-DR15w).

**The card Moves made too fast (DR20)** asks for the move that cost each lost game most. It is read right behind the end of that game with the same asker, so what the engine has said is not asked for again: 21 more positions
at the light depth and 1 or 2 at depth 16, about one second more for a lost game that has clock times, nothing for any other game. Read by itself it would be 40 and 2.

Over the 40 games of the repository the light search alone missed three of the games that their stored reviews count; with the second look near a line it counts the same games.

What is kept of a game is 26 letters where nothing happened and under 200 where a win got away, 58 in the middle, beside the readings of the trouble spots on the phone (`ct_spots`, field `w`): about 20,000 letters for 200
games. It does not go to the account. A game is read once.
Nothing is read for a player who has never opened the page. It runs only while Review's list or the page itself is on the screen, stops the moment he goes elsewhere (`spotHush`, which also frees the engine for a
review), and on the list it reads four games and then rests twenty seconds. So a review or a game never shares the phone with it: while either is up it does not run.
