# QA10's run question: the sideways puzzle hint is cut at two lines (pictures and measurements)

Job: jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30 (QA10). Measured 15 Dec 2026, 06:43 to 06:45Z (1:43 to 1:45am ET), batch 17 seat B3.
Tree: main-line commit 1115f9ac, trial bundle caba623a811e (`CT_RUNID=build__1797281316505 CT_OUT=<path> bash gates/build.sh '#556'`, src e8372b2ce3ab). No app change. Driver: `shots-qa10.js`
(`CT_APP=<bundle> node claude/agents/qa10-q/shots-qa10.js <outdir>`); raw numbers in `measurements.json`.

## The question for Kunal
Sideways under 400 tall, a puzzle's hint header (`pz-hint-head`, 13px bold, in the right-hand rail) is clamped to **2 lines** (#550: a 3-line box overran the rail at 667x375). Hints longer than that end in an ellipsis and the rest is not reachable.
Which of these does he want: keep the cut (as now), let the header grow (A), or keep two lines and add a "more" tap (B)?

## How many hints are cut (all 890 displayed hints, set into the real header's width and font)
| size | header width | need 1 line | 2 | 3 | 4 | cut by the 2-line clamp |
|---|---|---|---|---|---|---|
| 667x375 | 272 px | 80 | 633 | 177 | 0 | **177** |
| 568x320 | 228 px | 78 | 510 | 294 | 8 | **302** |
| 761x375 | 366 px | 190 | 700 | 0 | 0 | 0 |
(844x390 also fits all, per B4's reading of gate 12 TC-PZ-04d; not re-pictured.)

The longest hint (puzzle **g719**, 92 characters, "It is mate in 3. Their bishop on g3 can be taken: take it, even though it can be taken back.") needs 3 lines at 667x375, 4 at 568x320 and fits in 2 at 761x375. Puzzle g688 (667), g665 (568) and g520 (761) are mid-length hints that fit two lines.

## Pictures (375-tall and 320-tall sideways; the real app, the real header)
In every picture except the `natural` ones, the hint text of the named puzzle is set into the REAL header as DOM text (the app's own puzzle order shows puzzle 1 first), and a red tag in the bottom-right corner says so. Mock-ups carry `MOCK-UP` in the tag and in the file name.
- `qa10-w<W>h<H>-natural-first-puzzle.png`: what the app shows after tapping Hint, untouched.
- `qa10-w<W>h<H>-<id>-fits-two-lines.png`: a hint that fits.
- `qa10-w<W>h<H>-g719-longest-cut.png`: the longest hint under the 2-line clamp: the ellipsis. At 761x375 it fits (no cut), for comparison.
- `qa10-w667h375-g719-MOCKUP-A-3-lines.png`, `qa10-w568h320-g719-MOCKUP-A-4-lines.png`: option A.
- `qa10-w667h375-g719-MOCKUP-B-more-tap.png`, `qa10-w568h320-g719-MOCKUP-B-more-tap.png`: option B, tapped.

## Option A: the header takes 3 lines at 667x375 and 4 at 568x320 (CSS injected: `-webkit-line-clamp` and `pz-head-room` height to n x 16.25)
The board does not shrink in either size: sideways the board is sized by the screen height (375 px at 667x375, 320 px at 568x320, x 3, y 0 before and after), and the header sits in the rail beside it. What it costs is rail height:
| size | header box | rail overflow before | after | so |
|---|---|---|---|---|
| 667x375 | 36 -> 49 px (+13) | none | none | everything still fits; the verdict box, count and buttons sit 13 px lower |
| 568x320 | 36 -> 65 px (+29) | 23 px (rail 343 in 320) | 52 px (372 in 320) | the rail already scrolls at 568x320; it scrolls 29 px more, pushing Hint / Reset buttons further below the fold |
This is the trade #550 made the other way ("the three-line box overran the 375 rail, 386 in 375 at 667x375" on an older layout); on this tree the 667x375 rail has the room, the 568x320 rail does not.

## Option B: keep two lines, add a "more" tap that opens the full hint (mock-up: a 44-wide pill at the end of line 2 and a popover under the header)
No change to header height or the rail (header 32.5 px, rail overflow 340 vs 343 natural, board unchanged). The cost is a tap for the long hints (177 at 667x375, 302 at 568x320; every hint at 761x375 and wider would show no pill), and a new control to build, name and gate. The popover in the picture covers the verdict box while open.
