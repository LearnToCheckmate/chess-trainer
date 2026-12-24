# review-screens: the final read of batch 18 (bundle r8, md5 7757522a028d)

19 jobs. SEEN = in the real browser, pictures in S/readers/w-review-screens/shots. TRIED = the no-browser tool, logic only. REASONED = read, with the line of chess.jsx.

## 1. Findings, worst first

**1. RV57 with AC6, P0 (with B2, AC13). Signing out deletes his pasted games for good, and the sheet says they come back.**
Route: paste a game, Account, Sign out with the box as it stands (ticked), sign in again. TRIED: ct_pasted is empty and nothing of it had gone to the account.
The sheet (17465) and privacy.html 111 say imported games are fetched again. Mend: send ct_pasted with the account (8263).

**2. RV43 and RV44, P1 (with B8, RV69). On his own games the summary does not fit.** When the app knows his side it draws one more box (rev-bubble, 18191).
SEEN: sideways 812x375 with his insets the Skills row and its two buttons are at 356 to 400 on a 375 screen after a win, 379 to 423 after a loss.
Upright 375x761 and in the Home Screen app 4 whole grade rows show, not 6; at 320x568, 1. Mend: put its sentence behind the coach's take's "more".

**3. Older, common since RV48, P1 (with B1, RV65). A game between two listed accounts turns from WON to LOST when the app is opened again.**
SEEN: "vs" White's account, WON, then "vs dukekarlcountisouard99 (not mine) LOST", and its review says Black YOU, "That blunder cost you".
Mend: the account marked mine wins the tie, never the order.

**4. RV33, P1 (with B1, RV65). Games reviewed while "Is X your account?" waits give no drill card, and Yes later does not bring them.** TRIED: before the batch 1 card; now 0, still 0 after Yes, 1 only when the game is opened again.

**5. RV48, P1. A ninth account removes his own account and all its games, without a word.** Route: eight accounts listed, his the first added; open Review; add a ninth name.
TRIED on both bundles: the new app drops his account, the app before the batch dropped a followed player and kept his.
Why: 12555 to 12559 drop the first in the list, and since RV48 every visit refreshes all of them in list order, so the first one added is always the one to go. It does not come back until he types his name again.
Mend: never drop an account marked mine, and say on the screen that eight is the most.

**6. RV48, P1. New games still do not come in where he will look for them.** His words: "whenever we go onto that page".
(a) He plays on Chess.com and comes back to the app with the list still open: nothing is asked, however long he was away. TRIED: 0 calls ten minutes on, 3 after Home and Review. The refresh hangs on opening the screen only (13017).
(b) A check that failed counts as done for 5 minutes: online again, Review opened again: 0 calls, the usual text, the new game missing. TRIED. The ask skips only an account fetched in the last 5 minutes; acctDue (719) also skips one tried.
Mend: the same refresh when the page becomes visible with the list up; cool down on a fetch that worked.

**7. AC11 with RV57, P1. A phone full of kept reviews says his progress is not being saved, and that is false.**
TRIED: a returning player pastes a game; the oldest kept reviews give way, the game and its review are kept and are there at the next open, and the message reads "This device is out of storage space, so new progress is not being saved. Free some space, or sign in to keep a copy in your account."
New for everyone who has opened the app before: until AC11 the message could only come at the very first open (its own note, 967; tried on both bundles). A new review makes the same refused write (15023), so a heavy reviewer gets it once every session. Mend: 8400 stays quiet for ct_evalcache and ct_pasted, which make room and try again; warn only when their last try fails.

**8. RV41 with RV48, P2. The download button on the folded Add games row opens the whole panel when the name box is empty, which is his state.**
SEEN: the first card goes from 281 to 512, three whole cards become one, and it stays so after Home and back. TRIED: the same after a paste.
Mend: _rowFetch (18399) refreshes without opening the row; the row folds again when he leaves Review with games stored.

**9. RV48, P2. The accounts change places while he reads them:** the mine / not mine chips, the Filter's account chips and the Accounts sheet turn round at every refresh (12555). TRIED. A tap on mine can land on the next account, and that tap does not ask. Mend: a shown order that stays.

**10. RV57 with RV60, P2. A pasted and reviewed game that an account also holds keeps the grey guess.** TRIED. The review's counts go to the hidden pasted row. Mend: write them on the account's row too.

**11. RV57, P2. What a paste loses without a word.** TRIED: several games in one paste, only the first is read; a result written only after the moves is dropped and the card says GAME; a half-read game without names goes when another game with the same first moves is pasted (1137); paste 201 drops the oldest, and the limit of 200 is said nowhere.

**12. RV57, P2. The pasted card is cut on small screens.** SEEN: at 360x640 the date reads "Nov 30, 20", at 568x320 "N", cut by the bin with no dots; at 320x568 the names get 92 of 428 points, so Black's name is not on the card.

**13. RV57, P2. A pasted game whose review was stopped makes a grade filter say "1 still to grade" for ever.** TRIED. Mend: leave pasted rows without counts out of _ungr (18664).

**14. HM11, P2. A player who solved one puzzle, or has one mistake card, and never started a lesson still lands in Discover from Start a streak.** TRIED. The test (16741) is the New here card's, not "no lesson started".

**15. RV54, P2. Long notation (Bb5xc6, e2e4) is read but not put in standard form,** so the same game typed both ways is two cards and two reviews. TRIED.

**16. Older, P2, REASONED.** Opening a game below row 40 and coming back puts the list higher than he left it (9769 starts it at 40 rows again; mended for the tab bar only).

## 2. Where else a test reads Review only with a pasted game, which has no side
I went through all 417 gate files: 113 open a review by pasting, and 103 of those never open one with his side known.
- **The shared lists.** gates/drive/review.js: every "summary" and "moves" state pastes the Opera game; only "stored-review" has a side (White, summary only). gates/drive/layout.js 24 to 30, the states that 128, 177, 178, 344 and 376 walk at every width and text size, pastes too. So does gate 26.
- **Summary** (his own adds the box of finding 2, puts his column first and marks YOU), beside 391 and 392: 26, 177, 178, 14, 19, 20, 58, 193, 308, 338, 360, 410, 447, 455, 484. With his side known there are only 101 (375x761: the order), 144 (text size), 394 and 466 (the top row, the side strips) and one cell of 446. Almost every own game in the tests is a win as White; the tallest box, a loss as Black (67 points sideways, 83 upright), is measured by none.
- **Moves screen of a game he played as Black** (the board opens turned round, the two bars swap, the bubble's tail points at mirrored squares): 379 (it says "the board is not flipped here"), 384, 477, 494, 383, 344, 306, 350, 352, 355, 359, 369, 324, 325, 299, 303, 291, 135, 143, 127, 112, 245, 247, 20, 26. Only 83 (the missed Brilliant chip) and 407 (which way the board faces) open one. 331 and 414 turn the board with the Flip button.
- **The fit of sentences that say "you"**: 120, 121, 306, 384 and 477 measure only "White" and "Black" sentences. 169, 442, 443, 444 and 476 check the "you" words, not their room.
- **The waiting screen**, turned round for his Black game: 230, 135, 484, 99, 110. **A half-read game of his own** sideways and at 320: 446 has it at 375x761 only.
- **The gallery he looks at:** none of the ten places in the app's gallery that open a review gives it a side (galMeta, 12909; 16496; 16537), so he too is shown only the sideless summary.
- **Smallest mend:** two states in drive/review.js, his own summary and his own move 10, both as Black; add them to drive/layout.js and gate 26, and the sweeps read them at every size.

## 3. Claims that are not true, or were proven one way only
- RV43 "the whole summary fits one sideways screen", RV44 "six grade rows": true for a pasted game only (finding 2).
- Gate 101 says the summary's layout at other widths is held by 26, 35, 177 and 178: those read the pasted summary, and 35 reads no summary at all.
- LY23 asks for both boards at 226 in his Home Screen app: for Review gate 383 prints "226 is not asserted" there, because Review's tall fit is not taken in the app.
- RV54's comment (539) says a move written another way comes out in standard form: not long notation (finding 15).
- RV48 "each time he opens Review": not after a failed check, and not when he comes back to an open list (finding 6).
- Gates 436, 447 and 448: every output of a browser run I found (f-b1q, f-b10p) holds only "waiting in line". Their screen halves have not run on any tree I could find. Two of them guard his games and the list that stands still.
- Not disputed: the PGN reader. 2,900 random games with nested side lines, odd comments, clocks, Windows line ends and set-up starts, checked against another chess library: 2,900 read right, no false note.

## 4. One line per job: the state its test does not cover
- RV39: the board turned round; a long sentence at larger text. RV41: the row after a download with an empty box, or after a paste. RV42: his Black game; a half-read game with the bubble open at 568x320.
- RV43, RV44: his own game. RV45: nothing found. RV61: larger system text; a game with no moves. RV63: an iPad mini (744x1133); a half-read game.
- RV31: a list of exactly 200 with no recorded limit. RV33: reviews made before the answer. RV48: a failed check; the app coming back to the front; nine accounts.
- RV54: long notation; several games in one paste. RV55: words after the last move ("C70", "B") bring a false "Couldn't read past move" note (TRIED, rare). RV57: signed out and in; a full phone; a game never reviewed; narrow cards.
- RV60: the account's copy of a pasted, reviewed game. SP3: a place below row 40; each visit still downloads up to 200 games for every Lichess account (12734 asks for no start date).
- LY22: the card arriving over a running timed game: it stands over the middle of the board until Later is tapped. HM11: puzzles solved, no lesson started. LY23: Review in the Home Screen app.

## 5. Not read, or not settled
- Only skimmed (code and existing pictures, no run of mine): RV39, RV42, RV45, RV61, RV63, LY22, LY23.
- Written and queued, but the line did not reach them: his own game as BLACK on the moves screen (375x761, the Home Screen app, 812x375, 320x568, 568x320), the list's place below row 40, his own summary on an iPad (w-review-screens/s2.js); and a no-browser walk of 14 odd sizes for thrown errors (l7.js). Both are ready to run.
- Not tried: larger text sizes, a real touch, two tabs open at once, storage refused at the start, real answers from Chess.com or Lichess (all faked).
- Small sizes of the list (320x568, 360x640, 568x320, three pasted games and two accounts): no text under 12, nothing past the sides, the bin, Keep, Remove and the depth button all 44 and in reach. The cuts are in finding 12.
