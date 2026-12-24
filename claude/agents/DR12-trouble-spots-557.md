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

## Which function gives which figure

| his figure (question 293) | function | how it is asked |
|---|---|---|
| Colle against an early g6: 20 games, 3 won, 1 drawn, 16 lost | `gamesAsk(rows, q)` | `q = {side:'w', has:['Pd4','Pe3','Nf3'], reply:'g6'}` |
| the same, as the page counts it | `spotFind(rows, reads, OPENINGS)`, its group `w\|reply\|Colle System\|g6` | the same men, and no other lesson's set-up before them |
| level or better before move 11 in 17 of 20 | `spotSlip(group.rows, reads, OPENINGS).ok` of `.of` | `reads[k] = await spotRead(row, true, ask)` for each game |
| +0.75 after move 10, 0.68 behind after move 20 | the same answer's `.a` and `.b` (the middle game, hundredths of a pawn, his side) | the same |
| h3 missed 8 times in 6 games, five with the bishop on g4 | the same answer's `.miss`: `{san, times, games, on, ons}` | the same |
| Black, 3.Bb5, White takes c6 and then e5: 7 games, 1 won, 6 lost | `spotFind`, its group `b\|takes\|Ruy López (Spanish)\|c6,e5` | two captures in that order among White's first eight moves; no single position and no single early move holds all seven, so `gamesAsk` has no question for it |
| 1.d4 e5 2.dxe5: 23 games, 8 won, 1 drawn, 14 lost | `gamesAsk(rows, q)`, two answers added | `q = {side:'b', op:'Englund Gambit', reply:'dxe5'}` and the same with `op:'Englund Gambit: Rosen Trap'` (the lesson of the trap names those games) |
| 1.46 behind after move 10 | `spotSlip(...).a` of the group `b\|reply\|Englund Gambit\|dxe5` | as above |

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
- At most three are shown, the one furthest under his usual first.
- The numbers are `SPOT_MIN`, `SPOT_UNDER`, `SPOT_BEHIND`, `SPOT_MAX` in `chess.jsx`, each on its own line.

`gamesAsk` counts and has no threshold in it. LS40's first card of an opening asks the same function.
