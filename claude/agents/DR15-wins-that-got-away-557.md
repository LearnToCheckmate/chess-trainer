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
- **The clock**: his time ran out and the last position was still worth 2.0 or more to him. With less than that the win had gone before, by a move, and that move is the slip.
- **The end** (a third word the job does not name): the game stopped with the win still there and no clock did it - given up or left, a draw agreed, the same position three times. No move is blamed for it.
- **A game's text says that the clock ended it** in Chess.com's words (`won on time`, `timeout vs`), in Lichess's (`Time forfeit`) or in the app's own (`ran out of time`).
- **Level** is under 2.0 for either side in the first position of the ending; his slips there are the two of his own moves that cost most, 0.7 or more, made while he was not three pawns behind yet.

## What it reads, and what that costs

A game's stored review answers where there is one (depth 16). Otherwise it is the light search of the trouble spots (`SPOT_DEPTH` 12, at most `SPOT_NODES`), and within a pawn of a line that decides something the position is
asked for once more, at depth 16 (`AWAY_NEAR`): a light search says 2.8 where a review says 3.1.

COSTS_HERE

What is kept of a game is 26 letters where nothing happened and under 200 where a win got away, beside the readings of the trouble spots on the phone (`ct_spots`, field `w`); it does not go to the account. A game is read once.
Nothing is read for a player who has never opened the page. It runs only while Review's list or the page itself is on the screen, stops the moment he goes elsewhere (`spotHush`, which also frees the engine for a
review), and on the list it reads four games and then rests twenty seconds.
