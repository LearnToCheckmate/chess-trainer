# LY20 mock-ups - one bottom-row order on every board screen (pick A on question 201)

Batch 17, seat B4, for jobs/one-bottom-row-pattern-on-every-board-screen-2026-12-15. **Pictures only: nothing here is built in the app.**
Made Tue 15 Dec 2026, 18:26-18:45Z (1:26-1:45pm ET), from the run head 8c5aecbc's bundle (app.js 292011995a53 on the run branch), by
reordering each screen's own row in the page after the screen was reached (a DOM mock-up in the harness, not a code change): the row's own
buttons are moved into pick A's order; Flip, where a screen's row has none today, is a copy of the row's own button carrying the app's
own flip icon (taken from Play's Flip button); Online's Chat is moved into the row as its icon. Widths are what the browser lays out after
the move - the row's own flex or grid rule shares the width, so these are the widths the real change would get unless it also changed the
row's gaps. Each picture is TODAY on the left and AFTER on the right; the line under each lists the row's buttons and their widths.

His rule (about 12:52pm EST): back arrows at the left end, the screen's own buttons in the middle, then Flip, then the forward arrows at the
right end; where a screen has no arrows, Flip is the last button. Flip stays in the ... menus too. At 320 wide Review keeps its six and Flip
stays in its ... menu.

Geometries: **his phone** = the harness's Home Screen app setup (`L.HOME_SCREEN_APP`: a 375x761 layout viewport inside the 375x812 shell,
insets 51 top and 31 bottom - the pictures are the full 812); **320x568** (`se`).

| picture | screen | his phone: buttons after, width each | under 44? | 320x568 after | under 44? |
|---|---|---|---|---|---|
| `review-phone.png`, `review-se.png` | Review, move 10 | First move 43.8, Previous move 43.9, Next key moment (11) 43.9, Analyze this position 43.9, Flip 43.9, Next move 43.9, Last move 43.9 | **yes: 43.8** | First move 45, Previous move 45, Next key moment (11) 45, Analyze this position 45, Next move 45, Last move 45 | no (45) |
| `play-phone.png`, `play-se.png` | Play vs the computer, 4 plies | Back 57.5, Moves 57.5, Hint 57.5, More 57.5, Flip 57.5, Forward 57.5 | no (57.5) | Back 48.3, Moves 48.3, Hint 48.3, More 48.3, Flip 48.3, Forward 48.3 | no (48.3) |
| `puzzle-phone.png`, `puzzle-se.png` | Puzzles, puzzle 1 | Previous move 56.2, Hint 56.2, Show move 56.2, Reset 56.2, Flip 56.2, Next move 56.2 | no (56.2) | Previous move 47, Hint 47, Show move 47, Reset 47, Flip 47, Next move 47 | no (47) |
| `drill-phone.png`, `drill-se.png` | The mistakes drill, card 1 | Hint 87.3, Show move 87.3, Reset 87.3, Flip 87.3 | no (87.3) | Hint 73.5, Show move 73.5, Reset 73.5, Flip 73.5 | no (73.5) |
| `lesson-phone.png`, `lesson-se.png` | A lesson, practice at move 0 | Hints 67, Try again 67, Analyze this line 67, More for this lesson 67, Flip board 67 | no (67) | Hints 56, Try again 56, Analyze this line 56, More for this lesson 56, Flip board 56 | no (56) |
| `lessondemo-phone.png`, `lessondemo-se.png` | A lesson, the demo at move 4 | Back a move 46.1, Now I'll try it 46.2, Play or pause 46.1, Analyze this line 46.1, More for this lesson 46.1, Flip board 46.1, Forward a move 46.1 | no (46.1) | Back a move 56, Now I'll try it 56, Play or pause 56, More for this lesson 56, Forward a move 56 | no (56) |
| `tactics-phone.png`, `tactics-se.png` | Tactics | Hint 117, Show answer 117, Flip 117 | no (117) | Hint 98.7, Show answer 98.7, Flip 98.7 | no (98.7) |
| `online-phone.png`, `online-se.png` | An online game in progress | Resign 65.8, Offer a draw 65.8, Leave 65.8, Chat & video call 65.8, Flip the board 65.8 | no (65.8) | Resign 35.6, Offer a draw 35.6, Leave 35.6, Chat & video call 35.6, Flip the board 35.6 | **yes: 35.6** |

**What does not fit 44 points, measured:**
- **Review at his phone: seven buttons at 43.8-43.9 each** (today six at 52.5). Measured: the row runs 10 to 365 (355 wide) with six gaps of 8.0;
  seven at 44 need 308, which leaves 47 for six gaps - 7.8 each. So pick A fits his phone at 44 only if Review's row gap goes from 8 to 7 (or
  its 10px side margins narrow); as the row is built today it is 0.2 short per button. Not decided here.
- **Online at 320x568: five at 35.6** (today four at 45) - the online game's column at 320 is narrow; Chat in the row does not fit there.
- Every other screen fits: Play 57.5 / 48.3 (order only, it already has Flip), Puzzles 56.2 / 47.0, the drill 87.3 / 73.5, a lesson's practice row 67 / 56,
  the lesson demo 46.1 at his phone (seven; at 320 its Analyze and Flip are already in the ... sheet, so the 320 picture only reorders the arrows),
  Tactics 117 / 98.7, Online at his phone 65.8.

**Where the mapping is mine, not his words:** the lesson DEMO row (Back | Now I'll try it, Play, Analyze, More | Flip | Forward) follows his rule
for a row with arrows; his list names the lesson row as 'hint retry analyze more FLIP', which is the PRACTICE row. Tactics gets Hint, Show answer,
Flip ('Tactics and Strategy follow Lessons'); Strategy's row was not pictured (it has no row of its own on this tree). The graph button that shows
while Review's explanation loads was not on screen when these were taken; his rule moves it into the explanation's sheet. Review's star
(question 196) is still in TODAY's row on this tree, as built.

Re-make: `CT_APP=<bundle> node /tmp/b4/ly20/mock.js` then `pair.js` (seat scratch scripts, not committed); the measured rows are in the table above.
