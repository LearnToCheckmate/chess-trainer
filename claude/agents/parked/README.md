# Parked patches

- `553-q28-mastery-plan-from-the-coach-line.patch` - #553 seat B3, his q28 pick A (the slim coach line on Home opens the Mastery plan sheet); `git am` onto base 13e6b5a7 (5 commits, 13e6b5a7..09876e31); gate 248 (TC-R451), US-R258, amber flags/amber-553-coach-line-opens-the-plan; parked for batch 15 by orchestrator-B14-NO-NEW-BUILDS-LAND-ABOUT-3PM-2026-11-25, TESTS NOT FINISHED (gate 248 19/0 with two controls; 227 on the real route, 236, 49 and the job's pairs still to run).

<!-- 557 -->
## #557: what batch 18 built and did not finish (his decision of 25 Dec 2026, 10:01am ET: the rest is batch 19)

`557-batch-19.bundle` holds the branches below as git commits, signed and with their `Claude-Session` trailers (every one of session_01RC45u5RHNBpmHPRQSP6ras). To take one up, on a COMPLETE clone (`git rev-parse --is-shallow-repository` must say false):

`git fetch claude/agents/parked/557-batch-19.bundle <branch>:<branch>` and then `git merge <branch>` into the branch of that run. None of it is in the app that #557 ships, and none of it is tested whole.

| branch | tip | job | what it is | where it stopped | the note |
|---|---|---|---|---|---|
| `f51-ipads` | 2a9c1f990eef | LY42 | the iPad opened from its icon, and finds 5, 8, 10, 11 and 12 on wide screens | built; seven runs, control records and three pictures left | 557-notes/b51.md |
| `f53-styles` | 885eb986a117 | HM32 | a set of small signs for each style | built with the carved picture standing in; his eight sheets are not cut yet | 557-notes/b53.md |
| `f64-others` | 1aa56e29d0d4 | PL19, PL18 | the reader's finds in online play O-1 to O-20 | built; the lean rules are not measured on Google's engine, about half of the browser runs left | 557-notes/b64.md |
| `f65-caro` | 6c31b173ebcb | LS42 | Caro-Kann: Classical folds into the Caro-Kann Defense | built; engine readings and three tests left | 557-notes/b65.md |
| `b14-ly29` | 0cf55dbc0647 | LY29 | one type scale on every screen, the measuring scripts | his pick 356; the build waits for batch 19 | none |

Not begun in code: LY43, Review's board at 226 in a game over days (plan: 557-notes/b67.md).
Beside the branches, in 557-notes: `coachs-take-shorter-lines.py.txt` (shorter first lines for Coach's take at 320, a draft that edits chess.jsx), `store-pictures-brown-and-gold.js.txt` (his pick 350 A: nine color pairs for store/pictures.js), `small-folds.py.txt` (the folds of B50).
The two readers' reports, online play and his own games, are in the tracker (docs/batch-19-finds-others and docs/batch-19-finds-owngames), not here.
