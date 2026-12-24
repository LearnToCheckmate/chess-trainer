# review-words: what a review says and how it grades (reader's report, batch 18)

Read at fd019da5 (r8.js 7757522a028d). RV52's final form and RV69 landed while I read, so I ran or read every finding again at 2372c0e4; all below still stand there, and none of the lines behind them
has changed at 6be6f973. Line numbers are chess.jsx at 2372c0e4. TRIED = the no-browser tool on the built app, or the app's own functions run in node on real engine numbers (logic only). REASONED = the line and the input, not run. No browser run of mine got
through the line, so nothing here is SEEN. Scripts and outputs: S/readers/w-review-words. No P0, one P1, ten P2, six small.

## 1. Findings, worst first

RW1 | older than the batch (#553), met by RV18 and RV52 | P1 | Two reviews at once. He starts a review, uses the wait to play a short game (the waiting screen itself sends him off to a puzzle), and taps Review at
 its end. Both now search on the same workers and write the same progress line, taking turns of about 20 s.
 - TRIED (two-reviews-both.out; 158 and 76 half moves, a stand-in engine at 1.2 s a search, r8.js): his line reads 50% at 18 s, falls to 14%, climbs to 37%, reads 50% again at 40 s, 84% at 57 s, falls to 37%
   at 60 s, and the review opens after 106 s. By the pace of its first 18 s, 84% was due at 30 s.
 - REASONED: the first game's "Your review is ready" never comes. The second takes its handle (11998), so it ends without a word (12551), and the second's end closes the workers under it (12309).
 - The same for a saved coach game. Mend: importGame ends the running review first, as stopDeep does (its finished groups are kept, so it picks up there), or says one is running and waits.
RW2 | RV46, developer switch | P2 | The same when he leaves a game in progress while "Adding 20 new moves" runs and opens a finished game. TRIED (live-leave2.js, r8.js): its review reads 53% at 19.6 s, stands still
 until 65 s, reads 84% at 95 s; about 31 s at its own pace. A review of ten moves is not hurt. resetReview (12583) and importGame (11977) call stopDeep only; stopGrow is called by liveOpen alone (12981).
 Mend: stopGrow() beside stopDeep() in both. With that and RW1's mend no two runs share workers.
RW3 | RV52 | P2 | The LAST move of a game does not get the carried score, and a game in progress opens there (RV37). TRIED on the gate's own recorded numbers at the tip: Hamppe v Meitner cut at 14...b6+ reads
 Inaccuracy at Quick (4.2) and at Deep (4.5), "A small slip ... You are losing", while the bar there reads 0.0; one move later the same move is Great, "The only good move." Mend: when the last position has one
 legal reply, search past it.
RW4 | RV52 | P2 | A review he already has never gets the second look, and no control starts one: the stored path (12062) never calls it, and picking the same depth does nothing. TRIED at the tip: his own example
 42...Qg3+ is still "Mistake, Qe3+ was better" in his stored review, Excellent in a fresh one, and its drill card stays. Mend: one quiet look when such a review is opened.
RW5 | BR13, RV53 | P2 | "No move of yours is labelled a mistake or a blunder, but 2 cost enough to go into Practice your mistakes. Try them there." Nothing was put there: 2 of his 40 games (games 11 and 20
 of kunal-40.pgn, counted from 0), 0 cards kept. TRIED at the tip. The drill saves by the grade (12425), the take counts by a.sel (3883), so with today's grades the sentence is always false. Mend: count by the grade there too.
RW6 | BR13 | P2 | Mistakes saved before #549 (6 Nov 2026) never merge: three cards of one chance stay three. TRIED: with a move number 3 become 1, without it 3 stay 3. mvOf (4539) falls back to the position's last
 field, which is always 1 on those cards, so they look like one move. A new review never adds the number to them. Mend: no number means unknown, as BR13's first version had it.
RW7 | RV49 | P2 | At the last move of a game in progress a swap still reads as a win: 5...Qxd4 "It takes back on d4 and gets a queen for a pawn" (once retaken: "It trades queens"), 4.Bxc6 "It takes Black's
 knight" (the app before the batch said "It trades a bishop for a knight"). TRIED at the tip. exchRead (3182) counts only the captures that were played. His 40 finished games read right. Mend: with no next move
 (3703), read the engine's first reply.
RW8 | RV47 | P2 | The Brilliant drill still writes the score from his side: as Black, "You gave up the knight for a pawn and the position still read +3.1 for you" where the bar of that position reads -3.1; Show
 move's words do the same. TRIED at the tip (5290). Mend: White's side there too, or say it in words.
RW9 | RV2, RV46, developer switch | P2 | A game in progress reviewed at Deep falls back to Quick when a move comes in while it is open. TRIED (live-deep.js, r8.js): 46 s later level 0, depth 16, all 9 positions
 searched again. liveTick passes no depth (12990). REASONED: after any such move the open review's meta keeps `grow`, so picking Deep then shows no "Going deeper" line while it searches (11953, 12016).
 Mend: pass the open review's level; drop `grow` from the kept meta.
RW10 | older | P2 | "The only good move." is said where a second move still wins: of the 83 Great moves in his 40 games, 7 leave the second choice 3 pawns or more ahead, the app's own "winning" (game 12 of
 kunal-40.pgn, 19...Nxd3 6.1 against 3.5; game 33, 15.Bxh6 6.6 against 3.9). TRIED (3772). Mend: other words when the second still wins.
RW11 | RV53, older | P2 | A game from a set-up position at move 41 reads "Most of your trouble came in the opening. The toughest moment was 42.d5". TRIED at the tip. The part of the game is counted from ply 0
 (3879). Mend: add plyBase.
RW12 | RV46, RV62 | small | The list says "13 moves played", then "Adding 20 new moves: 0 of 20" for ten moves (9157). TRIED. "Going deeper: ..., 14 of 33" counts half moves too (9150). REASONED.
RW13 | DR4 | small | "allows exd6, then Bxc6+ wins a pawn" where exd6 en passant won it (2251 reads m.ep, a move carries epCap); a knight lost for a pawn is called "two pawns" (2255). TRIED at the tip.
RW14 | RV51 | small | A slip whose reply takes a knight and forks names the fork only: 18.Rd1 "Black plays ...Qxc3 with check, attacking White's king on e1 and pawn on c2 at once" (r3k1r1/2p3pp/2ppp3/p3p3/1q6/
 1PNPB1PP/P1P2P2/R3KR2 w q - 1 18). TRIED on a made-up game; none of the 17 such slips in his. The guard at 3419 is only for small slips.
RW15 | RV58, older | small | A pawn in check that must take en passant: "Your only legal move: it blocks the check" (3791). TRIED at the tip.
RW16 | older | small | The failure panel says "Moves already checked are not kept" (19302); every finished group is kept (12197). REASONED.
RW17 | older | small | The graph's marks number a set-up game from 1 ("move 1 (White)" for Black's move 41; 6776). REASONED.
Gone since r8: the box under the counts said the toughest moment "is where it turned" with no test (2 of 4 times wrong in his 40 games). RV69 took the box away; I read its new words for all 40 games and found
 nothing false in them but RW5.

## 2. Claims that are not true, or proven in one configuration only

- RV52 "14...b6+ reads Good or better at every depth" (story US-R275, close line 1): gate 445 held Quick only at r8, and Quick, Deep and Deeper at the tip. Deepest is not measured. And it is not so while 14...b6+
 is the last move (RW3).
- US-R275 "its doubtful slips are checked the next time the game is reviewed": there is no such time at the same depth (RW4).
- RV52's write-up, claude/agents/RV52-forced-reply-557.md, is named by chess.jsx 5034 and by US-R275 and is not in the tree at 2372c0e4. It lies uncommitted in S/f-b14/rv/wt. Close lines 2 and 3 (the grade counts over
 his 42 games, the added time) rest on it. My own count over 40 games: the carried score moves one grade (Good to Excellent) and no other. The second look I did not measure.
- RV52 at r8, "smaller, never bigger", was false: it compared centipawns and the grades compare winning chances (5.5 to 2.0 a Mistake, the "smaller" deeper 2.0 to -1.0 a Blunder). The final form compares the
 grades, and my three cases stay as they were.
- BR13 "cards already in a store merge on read": only cards with a move number (RW6); gate 386's cards all have one.
- 85fb27eb "the coach's take counts practice chances the way the drill store now keeps them": gate 67 TC-R180 runs with ct_grades2 '0', the old grades, only (RW5).
- RV2 and RV46 "adds only the new moves": true at Quick; at Deep the whole game is searched again (RW9).
- RV18 "the shown count never goes back": not when two reviews run (RW1).
- Checked and true: the server copy is made from this chess.jsx (gen-review-core.js --check OK at both trees), carries every one of the 36 names review-run.js asks for, and nothing it calls is missing. 977 sentences
 on random legal positions (both colours, pins, en passant, promotions, double checks) held against python-chess: no false claim about the board. 239 on made-up games read by the app's own engine at a small depth:
 one (RW14). All 21 that name a mate have it right. In his voice and in his opponent's, all 242 pieces called "your" or "their" on a named square are on the right side. Old stored reviews with no lines and a forced
 reply: same words, no error.

## 3. One line a job: the state its test does not cover

RV49 (442) the last move of a game in progress (RW7). RV50 (442) a knight or rook made on purpose, on a screen. RV51 (443) a small slip that loses a piece and allows a fork (RW14). RV52 (445) the last move, a review
already stored, Deepest. RV53 (444) a set-up start (RW11). RV58 (476) a pawn that takes en passant in check; a Great whose second choice still wins. RV18 (404) another review on the same workers. RV10 (424) a server job
whose second look outlasts one leg: it starts again. RV46 (418, 427) leaving while moves are being added; Deep. RV47 (414) the words of a Brilliant card. RV2 (176, 418) any depth but Quick. RV37 (176, 418) a last move
that is a capture. BR8 (83) his own move forces mate too: the seat's note names 25.Bb4. BR10 (417) and BR14 (452) his other games: only the notes' tables cover them. BR11 and RV3 are notes, no test asked. BR12 (413) a
game he played as Black (RW8). BR13 (386) cards without a move number. DR4 (403) en passant, and a piece for a pawn. RV59 (482) a set-up game that starts with Black. RV62 (484) the new-moves and Going deeper lines.
RV56 (455) a deeper pass that changes the grade under the walk (read: the walk goes away, nothing breaks).

## 4. Not read, or not settled

- Skimmed: BR8's and RV3's notes, BR11's write-up, the gates of BR10 and BR14 (I read the rule's code, not their tables). RV65 and RV69 landed late: I read RV69's words only.
- RW1's control (the second review alone) and what becomes of the first one afterwards never got a turn; I stopped both tries at my time limit. The 30 s is worked out from the pace before the clash. The script is ready: two-reviews.js both (or one) with the no-browser tool, WT=<tree> CT_APP=<its bundle> PW_THINK=1200 WAITS=150.
- Not tried: a stored review with one score missing shows no waiting screen while it is searched again (11984 tests the length only). I know no route that writes one today.
- The server half (RV10) is switched off; I read its legs, I ran none.
