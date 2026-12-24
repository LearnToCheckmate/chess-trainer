# LY29: one type scale on every screen. Before and after pictures, for his OK

**Nothing here is built into the app.** His answer on Desk 246 (A, Tue 22 Dec 2026): the type scale is its own job across every screen, with pictures of each screen for his OK before anything is built. These are the pictures. Job `one-type-scale-on-every-screen-pictures-first-2026-12-22` (LY29), batch 18 (#557).

A grey bar covers the account names in the Review pictures (24 Dec 2026); nothing else in them was touched.

## What it is

One set of text sizes, from the formatting audit (FMT-A-10): **card titles 15, body text 14, captions and small labels 12.5**, and nothing under his 12-point floor (LY27, already in). Today the same kind of text is 12, 12.5, 13, 13.5, 14, 14.5 or 15 depending on the screen. Most changes are half a point.

## The count

65 screens are pictured; a state of a screen counts as its own (a puzzle with its hint showing, say). **49 of them change, one way up or both, and 16 change neither way** (those are listed at the end, so there is no need to look at them).

| | upright 375x761 | sideways 761x375 |
|---|---|---|
| pictured, before and after | 65 | 63 |
| **a text changes size** | **46** | **35** |
| **nothing changes in the picture** | **19** | **28** |
| a text changes size and nothing moves | 25 | 19 |
| **something moves** by half a point or more (a row, a button, a box) | **21** | **16** |
| the most anything moves or grows, in points | 21.5 | 20.9 |
| **screens with a board, and boards that move or change size** | **31, and none** | **30, and none** |
| a text in view takes more lines | Achievements | Brilliant moves: the library sheet |
| a text further down the page takes more lines | Gambits list | Your coach (the plan, from the coach line on Home) |
| a text is newly shortened with "..." | none | none |
| a page that fits today would scroll | Your coach (the plan, from the coach line on Home) | none |

## How to read a picture

- Upright, BEFORE is on the left and AFTER on the right. Sideways, BEFORE is on top and AFTER below it. Both at double sharpness.
- The words under each picture are **measured from the two builds as drawn**, not read from the code: every text whose size changes, whether the board moves, and what else moves and by how many points.
- On the AFTER picture only, an orange line is drawn under each text whose size changes. It is not part of the app.
- BEFORE is the app as it stood on 23 Dec 2026 (commit `b0ff3117`, bundle md5 `2655ac2ab5fb`). AFTER is the same app with the type scale on it (bundle md5 `7b0d270adbcc`).

## Screens that change, the most first

Sizes read "from to". "Moved" counts anything that changes its place or its height by half a point or more.

| # | screen | pictures | upright | sideways |
|---|---|---|---|---|
| 1 | **Achievements** | [upright](ly29-achievements-375x761.png) [sideways](ly29-achievements-761x375.png) | 13.5 to 14 (x10), 14 to 15 (x10). Moved: everything from "Solve your first puzzle" down to "Review 10 of your games" is 3 to 16.1 lower; the "Analyst" and "Brilliant!" cards are 21.5 taller; the "First Solve", "Sharp Eye" and 6 more cards are 3.3 taller. **takes more lines:** "Play a brilliant move in a..." 2 to 3. Out of the picture: the page is 35 longer. | 13.5 to 14 (x4). Moved: everything from "Tactician" down to "Reach a 10-in-a-row puzzle streak" is 0.7 to 1.7 lower. Out of the picture: 7 more change size; the page is 4 longer. |
| 2 | **Brilliant moves: the library sheet** | [upright](ly29-brilliant-library-375x761.png) [sideways](ly29-brilliant-library-761x375.png) | 13 to 12.5, 13.5 to 14 (x3). Moved: everything from "From famous games · 50" down to "Sacrifice" is 1.4 to 2.7 lower; the "From famous games" part is 1.4 taller. Out of the picture: the page is 3 longer. | 13 to 12.5, 13.5 to 14 (x3). Moved: everything from "From famous games · 50" down to "Queen sacrifice" is 19.6 to 20.9 lower; the "From famous games" part is 1.4 taller. **takes more lines:** "Pick up to 3 kinds to practice..." 1 to 2. Out of the picture: the page is 21 longer. |
| 3 | **Your coach (the plan, from the coach line on Home)** | [upright](ly29-coach-plan-375x761.png) [sideways](ly29-coach-plan-761x375.png) | 13.5 to 14 (x4). Moved: everything from "Review" down to "Squares, pieces & move symbols" is 1.1 to 7 lower; "Mastery plan · Tier 1" is 2 taller. **fits today, would scroll by 7**. | nothing changes in the picture. Out of it: 1 more changes size; "Your report card. Open it and..." takes 2 lines; the page is 17 longer |
| 4 | **Review: the summary, scrolled to the bottom** | [upright](ly29-review-summary-bottom-375x761.png) | 12 to 12.5 (x11), 14.5 to 14 (x8). Moved: "Accuracy is estimated from how..." is 0.5 lower; everything from "Castled" down to "Pieces left hanging" is 1.5 to 7.1 higher; the Skills panel is 10.5 taller. Out of the picture: 7 more change size; the page is 9 longer. | the same picture as "Review: the summary" (nothing to scroll) |
| 5 | **Puzzles roadmap** | [upright](ly29-puzzles-roadmap-375x761.png) [sideways](ly29-puzzles-roadmap-761x375.png) | 12 to 12.5 (x4), 13 to 14, 14 to 15. Moved: everything from "Puzzle goal" down to "Apprentice" is 1.5 to 4.6 lower; the tier line is 2 taller. Out of the picture: the page is 5 longer. | 12 to 12.5 (x3), 13 to 14. Moved: most of what stands between "Puzzle goal" and "YOUR JOURNEY · 0 / 890 SOLVED" is 0.5 to 3.2 lower; the "Novice puzzles · 0 of 10" card is 3.2 taller; the row of Free play and Online puzzles is 1.2 taller. Out of the picture: 1 more changes size; the page is 3 longer. |
| 6 | **The Menu opened from a game (with Game setup)** | [upright](ly29-play-setup-over-a-game-375x761.png) [sideways](ly29-play-setup-over-a-game-761x375.png) | 12 to 12.5 (x7), 13 to 14. Moved: everything from "Game setup" down to "Sound" is 1.3 to 5.3 lower. Out of the picture: 1 more changes size; the page is 7 longer. | 12 to 12.5 (x2). Moved: everything from "Game setup" down to "3 min" is 1.3 lower. Out of the picture: 7 more change size; the page is 7 longer. |
| 7 | **New game (Online, signed out)** | [upright](ly29-play-setup-online-375x761.png) [sideways](ly29-play-setup-online-761x375.png) | 12 to 12.5, 13 to 14, 13.5 to 14. Moved: everything from "Continue →" down to "Online · play a friend by invite..." is 3.2 lower; the New game sheet is 4.2 taller. | 12 to 12.5, 13 to 14, 13.5 to 14. Moved: most of what stands between "New game" and "Tournaments" is 0.6 to 1 higher; the "You'll create a game or join..." card is 1.4 taller; 15 small shifts sideways or in width, by up to 3.4. |
| 8 | **Home** | [upright](ly29-home-375x761.png) [sideways](ly29-home-761x375.png) | 12 to 12.5 (x7), 14 to 15. Moved: everything from "Lesson" down to "890 tactical puzzles" is 0.6 to 1.5 lower; the Today card is 1.7 taller; 5 small shifts sideways or in width, by up to 1.8. | 12 to 12.5 (x7), 14 to 15. Moved: 5 lines sit 2 lower inside their own row or card, and the rows and cards themselves do not move ("Lesson" and the like). |
| 9 | **Review: Your progress opened** | [upright](ly29-review-progress-375x761.png) [sideways](ly29-review-progress-761x375.png) | 12 to 12.5, 12.9 to 12.5, 14.5 to 14 (x6), 14.5 to 15. Moved: everything from "Achievements" down to "Quick" is 1.2 to 3.4 higher; the Your progress panel is 2.4 shorter. Out of the picture: the page is 2 shorter. | nothing changes in the picture. Out of it: 1 more changes size |
| 10 | **New game: an opponent picked** | [upright](ly29-play-setup-bot-picked-375x761.png) [sideways](ly29-play-setup-bot-picked-761x375.png) | 12 to 12.5 (x4), 13 to 12.5 (x5), 13 to 14, 14 to 15 (x5). Moved: the build line at the foot of the sheet is 1 lower. | 12 to 12.5 (x4), 13 to 12.5 (x5), 13 to 14. Moved: everything from "Astrid" down to "Start game" is 0.5 to 0.6 higher; 9 small shifts sideways or in width, by up to 1.3. |
| 11 | **New game: choose an opponent** | [upright](ly29-play-setup-bots-375x761.png) [sideways](ly29-play-setup-bots-761x375.png) | 12 to 12.5 (x3), 13 to 12.5 (x5), 13 to 14, 14 to 15 (x5). Moved: the build line at the foot of the sheet is 1 lower. | 12 to 12.5 (x3), 13 to 12.5 (x5), 13 to 14. Moved: "Start game" is 0.5 higher; the New game sheet is 1.5 taller; 10 small shifts sideways or in width, by up to 1.3. |
| 12 | **Lesson: the More sheet** | [upright](ly29-lesson-more-375x761.png) [sideways](ly29-lesson-more-761x375.png) | 13 to 14, 14 to 15. Moved: everything from "Giuoco Pianissimo (quiet)" down to "A slow-burn strategic game..." is 2 to 3 lower; the box of lines is 2 taller. Out of the picture: the page is 3 longer. | 12 to 12.5, 13 to 14. Moved: everything from "Giuoco Pianissimo (quiet)" down to "Watch it explained" is 1 lower. Out of the picture: 2 more change size. |
| 13 | **Online: the lobby (signed in)** | [upright](ly29-online-lobby-375x761.png) [sideways](ly29-online-lobby-761x375.png) | 13 to 14, 14 to 15. Moved: everything from "Quick match" down to "MOVES" is 1 to 2 lower. Out of the picture: 1 more changes size; the page is 2 longer. Board the same. | 13 to 14. Moved: the "Play online" card is 2 taller. Out of the picture: the page is 2 longer. Board the same. |
| 14 | **Gambits list** | [upright](ly29-gambits-list-375x761.png) [sideways](ly29-gambits-list-761x375.png) | 12 to 12.5 (x7), 13.5 to 15 (x7). Moved: 7 lines sit 1 lower inside their own row or card, and the rows and cards themselves do not move ("The romantic classic. Offer the..." and the like). Out of the picture: 90 more change size; "Wing Gambit (Sicilian)", "Wing Gambit (French)" take 2 lines; 16 rows 4 to 17 taller; the page is 90 longer. | 12 to 12.5 (x2). Moved: none. Out of the picture: 51 more change size. |
| 15 | **Menu** | [upright](ly29-menu-375x761.png) [sideways](ly29-menu-761x375.png) | 12 to 12.5 (x2). Moved: everything from "Appearance" down to "More settings ▾" is 1.3 to 2.3 lower; the menu sheet is 2.3 taller; the legal note is 1 taller. | 12 to 12.5. Moved: everything from "Appearance" down to "Sound" is 1.3 lower. Out of the picture: 1 more changes size; the page is 3 longer. |
| 16 | **New game (Computer)** | [upright](ly29-play-setup-375x761.png) [sideways](ly29-play-setup-761x375.png) | 12 to 12.5, 13 to 14. Moved: "Start game" is 1 lower; the New game sheet is 2 taller. | 12 to 12.5, 13 to 14. Moved: everything from "Play as" down to "Start game" is 0.5 to 0.6 higher; 14 small shifts sideways or in width, by up to 1.3. |
| 17 | **New game (Pass & Play)** | [upright](ly29-play-setup-passplay-375x761.png) [sideways](ly29-play-setup-passplay-761x375.png) | 12 to 12.5, 13 to 14. Moved: "Start game" is 1 lower; the New game sheet is 2 taller. | 12 to 12.5, 13 to 14. Moved: everything from "Online" down to "Tournaments" is 0.5 to 0.8 higher; 15 small shifts sideways or in width, by up to 2.7. |
| 18 | **Review: the summary** | [upright](ly29-review-summary-375x761.png) [sideways](ly29-review-summary-761x375.png) | 13 to 12.5 (x2), 13.5 to 14 (x2). Moved: everything from "Brilliant" down to "Book" is 1 higher; 4 small shifts sideways or in width, by up to 1.1. Out of the picture: 22 more change size; the page is 9 longer. | 12 to 12.5 (x2), 13 to 12.5 (x2). Moved: everything from "Brilliant" down to "Sharpen with puzzles" is 0.5 to 0.6 higher; 1 small shift sideways or in width, by up to 1.9. |
| 19 | **Endgames list** | [upright](ly29-endgames-list-375x761.png) [sideways](ly29-endgames-list-761x375.png) | 13.5 to 15 (x9). Moved: 8 lines sit 1 lower inside their own row or card, and the rows and cards themselves do not move ("The fastest checkmate of all..." and the like). Out of the picture: 11 more change size. | nothing changes in the picture |
| 20 | **Openings list** | [upright](ly29-openings-list-375x761.png) [sideways](ly29-openings-list-761x375.png) | 13.5 to 15 (x7). Moved: 7 lines sit 1 lower inside their own row or card, and the rows and cards themselves do not move ("Develop quickly, point the bishop..." and the like). Out of the picture: 84 more change size. | nothing changes in the picture |
| 21 | **Look and feel** | [upright](ly29-look-375x761.png) [sideways](ly29-look-761x375.png) | 13 to 14. Moved: everything from "Board colors" down to "Classic ›" is 1.4 lower; the small preview board in the sheet is 1.4 lower, the same size. | nothing changes in the picture |
| 22 | **Strategy** | [upright](ly29-strategy-375x761.png) [sideways](ly29-strategy-761x375.png) | nothing changes in the picture | 14.5 to 15. Moved: everything from "Big pawn center on d4 and e4." down to "Pawns and pieces in the center..." is 2 lower; the card at the top is 2 taller; the text box under it is 2 shorter. Board the same. |
| 23 | **Tactics** | [upright](ly29-tactics-375x761.png) [sideways](ly29-tactics-761x375.png) | 13 to 12.5. Moved: none. Board the same. | 13 to 12.5, 14.5 to 14. Moved: "Tap the piece to move." is 1.4 higher. Board the same. |
| 24 | **Discover** | [upright](ly29-discover-375x761.png) [sideways](ly29-discover-761x375.png) | 12 to 12.5 (x4), 15.38 to 15 (x4). Moved: none. | nothing changes in the picture |
| 25 | **Account sheet (Sign in)** | [upright](ly29-account-375x761.png) [sideways](ly29-account-761x375.png) | 12 to 12.5 (x2). Moved: none. | 12 to 12.5 (x2). Moved: none. |
| 26 | **Puzzle: a wrong move** | [upright](ly29-puzzle-fail-375x761.png) [sideways](ly29-puzzle-fail-761x375.png) | 12 to 12.5 (x2). Moved: none. Board the same. | 12 to 12.5, 13 to 12.5. Moved: none. Board the same. |
| 27 | **Puzzle** | [upright](ly29-puzzle-375x761.png) [sideways](ly29-puzzle-761x375.png) | 12 to 12.5 (x2). Moved: none. Board the same. | 12 to 12.5, 13 to 12.5. Moved: none. Board the same. |
| 28 | **Lesson: practice, a wrong move** | [upright](ly29-lesson-practice-wrong-375x761.png) [sideways](ly29-lesson-practice-wrong-761x375.png) | 12 to 12.5, 12.32 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 29 | **Lesson: practice, before the first move** | [upright](ly29-lesson-practice-375x761.png) [sideways](ly29-lesson-practice-761x375.png) | 12 to 12.5, 12.32 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 30 | **Puzzle: the hint showing** | [upright](ly29-puzzle-hint-375x761.png) [sideways](ly29-puzzle-hint-761x375.png) | 12 to 12.5 (x2). Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 31 | **Puzzle: the longest hint** | [upright](ly29-puzzle-long-hint-375x761.png) [sideways](ly29-puzzle-long-hint-761x375.png) | 12 to 12.5 (x2). Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 32 | **Review: the games list, with imported accounts** | [upright](ly29-review-list-375x761.png) [sideways](ly29-review-list-761x375.png) | 12 to 12.5, 12.9 to 12.5. Moved: none. | 14.62 to 12.5. Moved: none. |
| 33 | **Puzzle: the longest solved message** | [upright](ly29-puzzle-long-solved-375x761.png) [sideways](ly29-puzzle-long-solved-761x375.png) | 12 to 12.5. Moved: none. Board the same. | 12 to 12.5, 13 to 12.5. Moved: none. Board the same. |
| 34 | **Puzzle: solved** | [upright](ly29-puzzle-solved-375x761.png) [sideways](ly29-puzzle-solved-761x375.png) | 12 to 12.5. Moved: none. Board the same. | 12 to 12.5, 13 to 12.5. Moved: none. Board the same. |
| 35 | **Review: Add games opened** | [upright](ly29-review-add-games-375x761.png) [sideways](ly29-review-add-games-761x375.png) | 12 to 12.5, 12.9 to 12.5. Moved: none. | nothing changes in the picture. Out of it: 1 more changes size |
| 36 | **The drill: Practice your mistakes** | [upright](ly29-drill-375x761.png) [sideways](ly29-drill-761x375.png) | 12 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 37 | **Lesson: the end of the line** | [upright](ly29-lesson-demo-end-375x761.png) [sideways](ly29-lesson-demo-end-761x375.png) | 12 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Out of the picture: 2 more change size. Board the same. |
| 38 | **Lesson: watching (move 4)** | [upright](ly29-lesson-demo-375x761.png) [sideways](ly29-lesson-demo-761x375.png) | 12 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Out of the picture: 2 more change size. Board the same. |
| 39 | **Lesson: the longest note (Back-Rank Mate)** | [upright](ly29-lesson-longnote-375x761.png) [sideways](ly29-lesson-longnote-761x375.png) | 12 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 40 | **A game against the computer with a clock** | [upright](ly29-play-cpu-clock-375x761.png) [sideways](ly29-play-cpu-clock-761x375.png) | 12.32 to 12.5. Moved: none. Board the same. | 12 to 12.5. Moved: none. Board the same. |
| 41 | **Review: the last move** | [upright](ly29-review-last-move-375x761.png) [sideways](ly29-review-last-move-761x375.png) | 13 to 14. Moved: none. Board the same. | 13 to 14. Moved: none. Board the same. |
| 42 | **Pass & Play: checkmate** | [upright](ly29-play-pp-mate-375x761.png) [sideways](ly29-play-pp-mate-761x375.png) | nothing changes in the picture | 12 to 12.5 (x2). Moved: none. Board the same. |
| 43 | **The drill: Analysis from a solved card** | [upright](ly29-drill-analysis-375x761.png) [sideways](ly29-drill-analysis-761x375.png) | 12 to 12.5. Moved: none. Board the same. | nothing changes in the picture |
| 44 | **Online: game over** | [upright](ly29-online-game-over-375x761.png) [sideways](ly29-online-game-over-761x375.png) | 12.32 to 12.5. Moved: none. Board the same. | nothing changes in the picture |
| 45 | **Online: a live game** | [upright](ly29-online-game-375x761.png) [sideways](ly29-online-game-761x375.png) | 12.32 to 12.5. Moved: none. Board the same. | nothing changes in the picture |
| 46 | **Review: Analysis** | [upright](ly29-review-analysis-375x761.png) [sideways](ly29-review-analysis-761x375.png) | 12 to 12.5. Moved: none. Board the same. | nothing changes in the picture |
| 47 | **Review: nothing stored yet** | [upright](ly29-review-entry-375x761.png) [sideways](ly29-review-entry-761x375.png) | 12 to 12.5. Moved: none. | nothing changes in the picture |
| 48 | **Review: the More sheet** | [upright](ly29-review-more-sheet-375x761.png) [sideways](ly29-review-more-sheet-761x375.png) | 13.5 to 14. Moved: none. | nothing changes in the picture |
| 49 | **Lesson: complete** | [upright](ly29-lesson-complete-375x761.png) [sideways](ly29-lesson-complete-761x375.png) | nothing changes in the picture | 12 to 12.5. Moved: none. Out of the picture: 2 more change size. Board the same. |

## Screens where NOTHING changes (no need to look)

No text in view changes size and nothing moves, either way up. Their pictures are here too.

- Send feedback sheet: [upright](ly29-feedback-375x761.png) [sideways](ly29-feedback-761x375.png)
- Preview gallery (his own tool): [upright](ly29-gallery-375x761.png) [sideways](ly29-gallery-761x375.png)
- Lesson: the intro card: [upright](ly29-lesson-intro-375x761.png) [sideways](ly29-lesson-intro-761x375.png)
- Look and feel: Style: [upright](ly29-look-style-375x761.png) [sideways](ly29-look-style-761x375.png)
- Menu, scrolled to the bottom: [upright](ly29-menu-bottom-375x761.png) [sideways](ly29-menu-bottom-761x375.png) (upright, 2 texts change in the part scrolled out of the picture; sideways, 2 texts change in the part scrolled out of the picture)
- Coach mode: a game with the coach on: [upright](ly29-play-coach-375x761.png) [sideways](ly29-play-coach-761x375.png)
- A game: the More sheet: [upright](ly29-play-cpu-more-375x761.png) [sideways](ly29-play-cpu-more-761x375.png)
- A game: over (resigned): [upright](ly29-play-cpu-resigned-375x761.png) [sideways](ly29-play-cpu-resigned-761x375.png)
- A game against the computer (4 moves in): [upright](ly29-play-cpu-375x761.png) [sideways](ly29-play-cpu-761x375.png)
- A game: the result card over the board: [upright](ly29-play-result-card-375x761.png) [sideways](ly29-play-result-card-761x375.png)
- Puzzle: rank up: [upright](ly29-puzzle-rankup-375x761.png) [sideways](ly29-puzzle-rankup-761x375.png)
- Puzzles roadmap, scrolled to the bottom: [upright](ly29-puzzles-roadmap-bottom-375x761.png) [sideways](ly29-puzzles-roadmap-bottom-761x375.png) (upright, 6 texts change in the part scrolled out of the picture; sideways, 5 texts change in the part scrolled out of the picture)
- Review: the evaluation graph on: [upright](ly29-review-evalgraph-375x761.png) [sideways](ly29-review-evalgraph-761x375.png)
- Review: the start position: [upright](ly29-review-move-0-375x761.png) [sideways](ly29-review-move-0-761x375.png)
- Review: a move (16.Qb8+): [upright](ly29-review-move-31-375x761.png) [sideways](ly29-review-move-31-761x375.png)
- Review: the reason opened on a key move: [upright](ly29-review-why-open-375x761.png) (sideways not pictured: the test can open it upright only)

## Texts that get SMALLER

The scale brings a few texts down, most by half a point. Each is listed so he can say no to it:

- **14.5 to 14**, Review: the summary, scrolled to the bottom: "Castled", "Checks faced", "Weak pawns at the end", "Book moves", "Forks played", "Forks missed", "Pieces left hanging", "Rooks to open files"
- **14.5 to 14**, Review: Your progress opened: "Games reviewed", "Puzzles solved", "Rank", "XP", "Best streak", "Brilliant moves"
- **13 to 12.5**, New game: an opponent picked; New game: an opponent picked (sideways); New game: choose an opponent; and 1 more screen: "≈ 500 Elo", "≈ 900 Elo", "≈ 1300 Elo", "≈ 1900 Elo", "≈ 2350 Elo"
- **15.38 to 15**, Discover: "Openings", "Gambits", "Endgames", "Tactics & strategy"
- **13 to 12.5**, Review: the summary (sideways): "White", "Black"
- **13 to 12.5**, Brilliant moves: the library sheet; Brilliant moves: the library sheet (sideways): "From famous games · 50"
- **13 to 12.5**, Puzzle (sideways); Puzzle: a wrong move (sideways): "rating 600"
- **13 to 12.5**, Puzzle: solved (sideways); Puzzle: the longest solved message (sideways): "✓ solved"
- **12.9 to 12.5**, Review: Add games opened; Review: Your progress opened; Review: the games list, with imported accounts: "latest first"
- **14.62 to 12.5**, Review: the games list, with imported accounts (sideways): "latest first"
- **13 to 12.5**, Review: the summary: "rating"
- **13 to 12.5**, Tactics; Tactics (sideways): "Easy"
- **14.5 to 14**, Tactics (sideways): "White to play. One knight move hits two..."

## What the trial leaves alone, on purpose

- **Anything already on the scale** (12.5, 14 or 15). So the lines of the Review games list, which are 15 from his batch 13 picture, do not change.
- **A control's own label**: buttons, the tab bar, switches, chips you tap, Previous and Next (12 to 16 today). The audit gives buttons their own rule, which is not this job.
- **Numbers and moves**: clocks, ratings, evaluations, the move list, the build line.
- **Titles and big type** of 16 and over.
- **The board's letters and numbers** (their own rule, LY27).
- **Text that grows on a wider screen** keeps growing from its new size, so some body text is larger sideways and on a laptop than upright, as it is today.
- **His developer tools**, which players never see: the Preview gallery, the feedback sheet, the New features rows of the Menu.
- **Lines fitted to their box**, where a bigger size would cut the text or push the board (the code after each is its row in `decisions.tsv`):
  - the summary's Coach's take is clamped to its box at 13 (already shortened with an ellipsis); at 14 it would show less (S25)
  - the lesson's note stays 14.5 - the audit's own guide lets the one reading size on board screens stay, and LS14 laid this box out this batch (S162)
  - Home's tile captions sideways are 12 so that the long words fit their tile (the caption swaps to shorter words when they do not, #553); they are 12.5 upright already (S302)
  - the coach line in a game's top row (two lines between Home and Menu, 44 high) (S553)
  - the coach line on the side rail (one line, pinned), kept with its upright twin (S555)
  - the grade names over the summary table sideways sit in narrow columns (letter-spacing -0.2, ellipsis) (S580)
  - 'Imported' row label beside the account chips (its own small-phone size) (S643)
  - the status in the Review's move line (one line, ellipsis) (S716)
  - the grade word in the Review's move line (S718)
  - the Review's reason lines are clamped to their box; larger would show less of the sentence (S727)
  - the Review's reason line (clamped) (S730)
  - the hint in the top row is clamped to three lines at 12 (27 hints were fitted to it at #550); larger would cut the longest (S818)
  - the hint box sideways keeps the height of three clamped lines at 13 (S823)
  - 'vs Human' in the sideways player bar gives way with an ellipsis (S971)

## Tried, measured and turned back

The first trial changed 84 font sizes. Its before and after run showed these, and each was turned back before these pictures were taken:

- the name under the Tactics and Strategy count sits in 13px line boxes clamped to two lines; at 12.5 the line's bottom point is cut (measured: its box wants 14 of 13) (S63)
- the New features rows of the menu are developer switches (at 12.5 two of their notes wrapped and the list grew 28, measured) (S545)
- the players line on the summary fits one line at 13.5 with a long name; at 14 it wraps to two and pushes the summary down 16 (measured) (S566)
- skill row names: 15 wrapped 'Weak pawns at the end' onto two lines and made the panel 37 taller (measured); 14 keeps one line, half a point smaller (S600)
- the side label of the Review's best lines ('White's best 3'); at 12.5 its column is 0.7 wider and the three line cards shift (measured) (S709)
- the 'vs Human' line in the row of buttons under a Pass & Play board; at 12.5 that row is 1 taller (measured), which a short phone would take from the board (S742)

## Three faults these pictures show that the trial did not cause

They are in the BEFORE pictures too. The trial neither causes nor fixes them; each is reported as work of its own.

- **New game, sideways:** the whole sheet is shrunk to fit, to 76% (Computer), 82% (Online) or 86% (Pass & Play), so its 12-point text is drawn at about 9 to 10.5 points, under his 12-point floor.
- **Lesson, the More sheet, sideways:** the lesson's own two rows of buttons stay on top of the sheet and cover its lower right part, half of "Flip board" among it.
- **Review, the start position, sideways:** the three best-move cards still read "..." after 14 seconds; upright they are filled, and sideways they are filled at the moves pictured. This one is new in this build.

## What these pictures cannot show

- **The letters are the test browser's, not the iPhone's.** The sizes and places are the app's own, but the iPhone draws its letters a little wider or narrower, so a line that only just fits here could wrap on his phone, or the other way round.
- The sideways pictures have no safe-area insets, as gate 422 measures sideways; upright they are his phone's 51 and 31.
- The signed-in and online screens use a stand-in account, so the names on them are made up.
- The Mac, the iPad and the other skins (Playful, Medieval) are not pictured. The trial changes them by the same rule; the build proper would measure them.

## How it was made

1. A copy of the app with every font size tagged with its place in the code was driven through every screen, and each text's drawn size was read with the code line that sets it. 384 of the app's 1,011 font sizes draw text on a pictured screen; the others were not seen and are untouched.
2. Each was given a role line by line (card title, body, caption, or left alone): `decisions.tsv`, with the reasons in `overrides.tsv`. The trial changes **72** of them.
3. Every screen was opened fresh on both builds, one after the other, and read only once it had stopped changing: every text's size and place, every button, named box and board (and every plain card, sideways and on the upright screens taken again below), and gates 177 and 178's own reading for cut or overlapping text.
4. The captions were then checked against the pixels: a screen said not to change must be the same picture, and one said not to move may differ only at a text that changed size and the small box round it. What is left over is 3, 10 and 67 pixels on three pictures (Menu upright and Puzzles roadmap sideways, both scrolled to the bottom, and the top edge of a symbol cut off at the foot of Your coach sideways).

### Captures that were taken again

The first upright captures of four screens had caught the two halves at different moments, which would have read as something the trial did. Both halves of each were taken again, and the capture now waits for every animation to end:

- **Home**: the before had caught the opening animation half way, with the queen toppling the pawns; the after had it finished.
- **A game: over (resigned)** and **Pass & Play: checkmate**: the before still had the result card over the board; the after was taken once the card had gone. The result card now has a picture of its own.
- **Puzzle: rank up**: its bouncing symbol and its confetti were at two different moments.
- **Achievements** was also taken again, to measure its cards, which have no name in the code.

The tools and the two tables are in `claude/agents/ly29-type-scale/` on the trial commit, which is separate from this one.
