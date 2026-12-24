# DR12: your trouble spots, and how to read them over his own games (#557, batch 18, seat B13)

Job: `jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23`. Gate 566, story US-R381.

His games are not in this repository and stay out of it (only the 40 of September in `gates/fixtures/kunal`). So the three
figures of question 293 are not proven by a gate: whoever holds his PGN file runs the lines below over it. They run the app's
own functions, read out of `chess.jsx` by `gates/engine-extract.js`. No browser, no server, and nothing is written.

## The short way

```
node gates/trouble-spots.js <his games>.pgn                      # the three figures and the finder, by results alone: seconds
node gates/trouble-spots.js <his games>.pgn --engine             # the same with the engine's figures: about 1 to 2 s a game
node gates/trouble-spots.js <his games>.pgn --engine --games     # and the games behind each spot, one a line
```

His name is the one that stands in most games of the file; `--me name,name` says it where that is not so. The keys it prints
(`k000`, `k001` and so on) are the order of the file, the first game being `k000`.

**What to put on the record:** the lines under "THE THREE FIGURES", the lines that start with `SPOT`, and the list "strongest
groups" of the `--engine` run. If a spot of his is missing or another one stands in its place, that list says why: it has each
group's games, how far it is under his usual, and the cost the order goes by.

## DR13: the positions he practices, for the record and for the second reader

```
node gates/trouble-spots.js <his games>.pgn --engine --practice            # the positions of each spot: about 5 s a position, eight to a spot
node gates/trouble-spots.js <his games>.pgn --engine --practice --only 1   # the first spot alone
```

It makes them as the app does (`spotDeal`, `spotProve`, `spotRun`: the app's own engine, depth 16, two lines) and prints for each:

- the position, the games it is from by key and date, what he played there and what it cost;
- the question over the board and the small line under it;
- his moves with the engine's number, what else is as good, and after each the answer of the other side: "played in 2 of his games" with
  their keys, or "the engine's";
- **the sentence at the end**, with the rule it comes from. That is what the second reader reads against the board (point 2 of the
  close). A sentence that is wrong or misleading: send the position and the sentence, the rule is mended for every player;
- under each spot, the positions that were left out and why: no slip at that depth, a game that was lost anyway (`SPOT_LOST`: even the best move
  leaves him 2.5 or more behind), or a move no rule finds a reason for (`spotPoor`). The last two are used only where fewer than eight others hold,
  and then the card says so. They came with the second reading of 24 Dec 2026, as did the rule that no piece is said to be looked after when
  what attacks it is worth less.

What his practice has on the record: positions, moves and keys, no names. The lines stay with whoever holds his games.

What the app does with them, beyond what the job says, so that nobody has to look for it:

- the positions are made ready on the page itself, eight to a spot, and kept on the phone. On a first visit a spot's own games are read first and its
  practice is ready then, while the others are still being read; before that the card says how far it is;
- a set stays as it is until it is finished. The next one takes the positions he has not been through first; those he missed come back on their day, alone;
- a move the card does not know stands on the board while the engine looks at it, to the same depth; within 0.3 of the best it is right;
- where the bubble has room for three lines only (320 by 568) the question is a shorter one, so that all of it is seen;
- what he practiced follows the account (`ct_spotwork`); what was read of his games does not (`ct_spots`).

## Which function gives which figure

| what question 293 shows him | function | how it is asked |
|---|---|---|
| his Colle against an early g6: games, won, drawn, lost | `gamesAsk(rows, q)` | `q = {side:'w', has:['Pd4','Pe3','Nf3'], reply:'g6'}` |
| the same, as the page counts it | `spotFind(rows, reads, OPENINGS)`, its group `w\|reply\|Colle System\|g6` | the same men, and no other lesson's set-up before them |
| level or better after move 10, in how many of them | `spotSlip(group.rows, reads, OPENINGS)`: `.ok` of `.of` | `reads[k] = await spotRead(row, true, ask)` for each game |
| where he stands after move 10 and after move 20 | the same answer's `.a` and `.b` (the middle game, hundredths of a pawn, his side) | the same |
| h3 missed, how often, in how many games, and with the bishop on g4 | the same answer's `.miss`: `{san, times, loss, games, on, ons}` | a miss counts from 0.7 of a pawn up, and the move whose misses cost him most leads |
| as Black against 3.Bb5, where White takes on c6 and then on e5 | `spotFind`, its group `b\|takes\|Ruy López (Spanish)\|c6,e5` | two captures in that order among White's first eight moves; no single position and no single early move holds them all, so `gamesAsk` has no question for it |
| 1.d4 e5 2.dxe5 | `gamesAsk(rows, q)`, two answers added | `q = {side:'b', op:'Englund Gambit', reply:'dxe5'}` and the same with `op:'Englund Gambit: Rosen Trap'` (the lesson of the trap names those games) |
| where he stands there after move 10 | `spotSlip(...).a` of the group `b\|reply\|Englund Gambit\|dxe5` | as above |

His own numbers are not written here: they are his, and this repository is public. The orchestrator ran the lines over his full set on 24 Dec 2026 and keeps the
answer on its side. Two rules below come from that reading: a whole repertoire is no spot, and a miss counts from 0.7 of a pawn up.

`ask(fen, i)` answers `{cp, best}` for the position after half-move `i`: hundredths of a pawn from White's side and the best move
as the engine writes it. In the app it is the game's stored review, or else a light search (`SPOT_DEPTH`, `SPOT_NODES`); in the
tool it is the same engine in node.

## How a PGN file becomes rows

`gamesRow({pgn, date}, key, side, res, OPENINGS)` makes one row `{k, side, res, at, sans, op}`:

- `side` is `'w'` or `'b'`, his color; `res` is `'win'`, `'draw'` or `'loss'` from his side; `date` is a number, newer is larger;
- `OPENINGS` is `CTLESSONS.OPENINGS` of `lessons.js`, the lessons' names;
- a game that starts from a set-up position (`[FEN "..."]`) is left out, and so is one that is not his.

## The same without the tool: one node line

From the top of the repository, with his file and his name at the end:

```
node -e '
const fs=require("fs"),vm=require("vm"),E=require("./gates/engine-extract.js"),c={window:{}};vm.runInNewContext(fs.readFileSync("lessons.js","utf8"),c);const O=c.window.CTLESSONS.OPENINGS;
const [FILE,ME]=process.argv.slice(1),tag=(p,k)=>(new RegExp("\\["+k+" \"([^\"]*)\"").exec(p)||[])[1]||"";
const rows=fs.readFileSync(FILE,"utf8").split(/\n(?=\[Event )/).filter(p=>/\[White /.test(p)&&!/\[FEN /.test(p)&&[tag(p,"White"),tag(p,"Black")].some(n=>n.toLowerCase()===ME.toLowerCase())).map((p,i)=>{
  const side=tag(p,"White").toLowerCase()===ME.toLowerCase()?"w":"b",R=tag(p,"Result");
  return E.gamesRow({pgn:p,date:i},"k"+String(i).padStart(3,"0"),side,R==="1/2-1/2"?"draw":(R==="1-0")===(side==="w")?"win":"loss",O);});
const say=(a)=>a.n+" games, "+a.w+" won, "+a.d+" drawn, "+a.l+" lost",group=(id)=>{const g=E.spotGroups(rows,O).G.find(g=>g.id===id);return g?say(E.spotTally(g.rows)):"fewer than six";};
console.log("rows",rows.length);
console.log("1 Colle, early g6     ",say(E.gamesAsk(rows,{side:"w",has:["Pd4","Pe3","Nf3"],reply:"g6"})));
console.log("2 3.Bb5, c6 then e5   ",group("b|takes|Ruy L\u00f3pez (Spanish)|c6,e5"));
console.log("3 1.d4 e5 2.dxe5      ",say(E.gamesAsk(rows,{side:"b",op:"Englund Gambit",reply:"dxe5"})),"+",say(E.gamesAsk(rows,{side:"b",op:"Englund Gambit: Rosen Trap",reply:"dxe5"})));
' <his games>.pgn <his name>
```

Over the 40 games of the repository it prints `rows 40`, `0 games`, `fewer than six`, and `2 games, 2 won, 0 drawn, 0 lost + 1 games,
0 won, 0 drawn, 1 lost`; the tool prints the same.

## What the rule is

- A **spot** is six games or more with one color that share a set-up or opening against one early move of the other side, or two
  captures of the other side in order, or an exact position from move 3 to move 8, where he scores at least 15 in 100 under his
  usual with that color, or stands a pawn or more behind after move 10 in half of them.
- Groups that share more than half of the smaller one's games are one spot; the stronger one stands. Strength is what the group
  costs him against his usual, in 100, times the square root of its games.
- A group of more than a quarter of his games with that color is his repertoire and no spot; it would hide the line inside it. Up to
  twelve games a group counts all the same, or nobody with fewer than 24 games of a color would ever see a spot.
- A whole opening gives way to the one thing the other side does in it that costs him nearly as much, when the games left over are
  not in the same trouble.
- At most three are shown, the one furthest under his usual first.
- The move the line names is the best move whose misses cost him most pawns together, of those he missed by 0.7 of a pawn or more in
  three games or more. The line says "The move you miss most is" when no other was missed in more games, and "The miss that costs
  you most is" when one was.
- A game is read from his second move on. Which of its misses count for a spot is `spotMisses`: one costs 0.7 of a pawn or more; it comes
  at his third move or later, or, where one early move of the other side makes the spot (1...e5 against his Colle), from his next move
  on; and it is no move that made the game his opening, unless the better move takes a man that is free.
- The numbers are `SPOT_MIN`, `SPOT_UNDER`, `SPOT_BEHIND`, `SPOT_BIG`, `SPOT_MAX` and `SPOT_MISS` in `chess.jsx`, each on its own line.

`gamesAsk` counts and has no threshold in it. LS40's first card of an opening asks the same function.
