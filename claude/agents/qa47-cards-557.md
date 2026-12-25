# QA47 (batch 18, B7): the flush of the #556 cards and the new set

Job `the-next-preview-gallery-set-one-press-per-device-and-orientation-the-app-makes-every-move-2026-12-20` (QA47), with QA36 folded in.
Verdicts are `look_556` on each job (his recordings of Sat 19 Dec); a job with no verdict there says "no verdict". Where an older look stands is
`qa48-disposition-557.md`.

## 1. The flush: one row per card on the tree (31 cards, 26 min 31 s upright on his phone in #556)

His rule (1) is to flush every #556 card. No card is kept as it was. Every look that is still owed has a named step in the new set (the last column),
so nothing he owes a look on is dropped. "Trimmed" means the card keeps its id with fewer steps; "removed" means its steps are gone.

| old card | verdict | why | jobs, and where each owed look goes |
|---|---|---|---|
| SCR | removed | LY8 has no verdict of its own; the strip shows on any page | LY8: KEP-1 (Home, painted to the bottom edge) |
| LSN | removed | LS6 and QA37 PASS; the Airplane mode steps are HND-AIR; Copy needs a real finger on iOS (it answered Copy failed) | LS4: hands-on HND-CPY. TS2: TAC-1 (the Fork card's words). LS6: hands-on HND-AIR |
| DRL | removed | PZ7 closes on his 15 Dec PASS; DR4 was rebuilt this batch | DR4: MIS-4. BR12: BRX-4 |
| PLY | removed | PL4 PASS, HM3 closed; PL8's move strip not seen | PL8: GIP-1 (the review of a game under way) |
| RVW | removed | RVW-1 FAIL (QA36, fixed); RV9 PARTLY | RV26, QA36: WAI-1. RV9: MOV-1 and WHY. LY14: KEP-4 |
| LST | removed | RV35 PASS; RV41 changed the screen | RV24, RV30: LIS-1. RV27: LIS-4 |
| PZS | removed | PZ2 PASS; one solve is enough | PZ4, PZ6: PUZ-5 |
| BRD | removed | DR5 PASS; LY19 PARTLY, replaced by LY23 | LY6, LY13, LY23: KEP-2 (no tab bar, the board at its one height, the thin bar above it). LY11 is about phones shorter than his: gates 344 and 468 read 320x568 |
| RVX | removed | the wait again | RV26: WAI-1 |
| HOM | removed | HM3 closed | RV19: LIS-1 (the marks on a game) |
| SDU | removed | LY20 PASS | HM7: replaced by LY24 (HED). The tap outside the menu: hands-on HND-OUT |
| ROW | removed | LY20, PL4 PASS | none owed |
| PZW | removed | PZ1 PASS; the line moved into the bubble | PZ8, LY26: PUZ-3 |
| PZL | removed | the Layout readout is his own overlay | PZ5: PUZ-1 (the board as wide as the screen) |
| DRX | removed | no verdict | DR3: MIS-4 |
| RV6 | removed | RV36 PASS | none owed |
| RE1 | removed | RE1-3 sat behind the more tap | RV39: MOV-1 and MOV-2. RV32, RV7, RV9: WHY-1 to WHY-4 |
| RVF | removed | RV4 PASS, its rule replaced by RV47 | RV5, RV14, RV25: MOV-1. RV47: MOV-3 |
| RVE | removed | the bar sat over it | RV29: MOV-1 (its words say the seconds the lines took) |
| TLY | removed | replaced by RV41's list | RV28, RV19: LIS-1 |
| MNU | removed | no verdict | LS7: LSL-1. LY14: KEP-4. HM4: KEP-1. PL6: see below |
| BRX | trimmed | BR7 OWED (it waited for his move; the app plays it now) | BR2, BR3, BR6, BR7, BR9 and the new BR12 |
| KEV | removed | QA35 PASS: it opened and ran on his phone; the comparison itself needs chess.com beside it | RV12, RV22: hands-on HND-CC (already there) |
| LNG | removed as a card | RV18 FAIL (stalled at 68 of 103), fixed this batch | RV18: WAI-1 starts that review and RDY-1 shows it finished |
| SDW | removed | LY2, QA10 PASS | LY5, LY10: SRE. LY12: SLE, SPU. RV40: SRE-4 (the three best moves) |
| SPZ | removed | QA10 PASS | PZ13 sideways: SPU-3 |
| SRV | removed | LY2 PASS | LY10, RV40: SRE |
| SBD | removed | replaced | LS9, LY12, PL7, TS1: SLE-1, SPU, SPL-2, STA |
| SRW | removed | LY20 PASS | none owed |
| RVQ | removed | 138 s for one look | RV20: LIS-4 (a Deep review still says Deep after Quick is picked) |
| RVA | removed | RV41 folded its chips | RV23: LIS-3 |

PL6 (the opening book is shorter than chess.com's): the old step only opened the menu's developer row. A person cannot judge book coverage on that row, so no
new step is written for it; the lead decides whether it still needs a look.

## 2. The new set

A step holds until everything its words name is on the screen, then 3 to 7 seconds, as long as its words take to read once; while it is on its way the bar says "Next: ...". It plays on an
example copy of the app's storage and a stand-in account (`GAL` in chess.jsx), so his own are neither read nor written. The words below are the app's own.

### iPhone upright (41 cards, 183 steps)

| card | steps, in the words on the bar | jobs |
|---|---|---|
| FST First steps, for somebody who has never played | 1. A new player taps Start a streak: First steps opens, ten short lessons on how the pieces move 2. You learn by tapping: here the squares a knight can reach. A wrong tap says why, and costs nothing 3. The end of a lesson: today’s lesson is done, and one button opens the next 4. The last lesson, mate with king and queen: the black king picks its own moves | LS30 LS31 HM11 |
| LES A new player’s first opening, and more help on each miss | 1. Somebody who knows the moves taps one small line: the first opening opens, its note in the white bubble 2. Practice: after a second wrong try the piece to move lights up 3. After a third wrong try the move itself lights up, with why it is the move | LS31 LS13 LS15 LS16 |
| NEW A new player: Home, the Coach, and Review for the first time | 1. Home with a game in progress: where there is no room for the Coach’s line, Coach stands in the row at the foot 2. A tap on it opens today’s plan: the Coach’s pick is a lesson for your level 3. Game review for the first time: three lines say what it does and how to start | LS27 HM22 HM23 RV78 |
| WAI A long review starts and goes on by itself | 1. A long game goes into review: the board is as wide as the phone and plays the game, while a line counts the moves | RV26 QA36 RV18 RV87 |
| LSL The list of lessons | 1. Gambits & Traps, the one name everywhere: a long list has a search box, here asked for trap 2. Which lesson this is, under the board: the number follows the order of the page, and so do Previous and Next 3. Leave a lesson part way, tap Continue on Home: it opens where you stopped 4. Analyze this line: the board opens at the lesson’s move at once, with a way back 5. The way back: the lesson again, at the same move 6. A long note shows whole in the white bubble: where it does not fit, more opens the rest 7. Openings: once you have learned a line, one row at the top opens Train your openings 8. A tap on that row: the trainer, which counts the openings you have learned 9. Lessons that were missing: a simple plan against the Caro-Kann, the French, the Pirc, the Scandinavian and the London 10. The endgames go from easy to hard: first mates, then pawns and rooks 11. A side line says what it is before it plays: who chooses it, the plan, then Watch the moves 12. Type a variation you know, accelerated: the list finds its opening and says which side line it is. A tap opens that line | LS7 LS14 LS16 LS18 LS19 LS21 LS32 LS34 LY21 LY24 LY33 LS37 LS38 LS41 LS42 |
| WRD Codes and chess words, explained where you meet them | 1. A lesson’s first card speaks plainly. New to these codes? is the way to the page that explains them 2. That page opens over the card and explains three more signs: ...Nf6, Nbd2, and ! and ?. Back returns to the card 3. A chess word with dots under it: tap it, and the same white bubble says what it means 4. Some words lead on: See it in Strategy opens that idea, over the lesson you are in 5. Read chess notation has a fourth tab, Words: the whole list, from A to Z | LS43 LS39 |
| KEP The game you left, out of time against a lone king, and Home’s line to the Coach | 1. Home gives your unfinished game back: your move, and the time you have left 2. One tap: the board as you left it, both clocks, and the thin bar of who is ahead above it 3. An opponent is found while you play the computer: a card says so, and your game stays as it is 4. New game also offers the game you are in the middle of 5. Out of time, but a king alone cannot give mate: the game is a draw 6. Home’s line to the Coach says what it opens: Your coach, today’s plan | PL10 PL11 PL5 PL16 LY6 LY13 LY27 LY8 LY14 LY23 HM4 HM18 |
| TAC Tactics and Strategy | 1. Tactics: a wrong try is answered in the white bubble above the board 2. Hint after a wrong try: the hint takes its place 3. The right move, Black’s reply, and you take the queen: then the bubble says what the move did 4. Each of the 13 tactics has ten puzzles to practice: here the forks, at the first one you have not solved 5. Leave Tactics and come back: it opens where you were, on the Pin card, which asks for a move 6. Strategy: each idea’s whole lesson opens in the white bubble, and Flip turns the board round 7. All 18 ideas end with your turn. Here: put a rook on the open file, then go in 8. The two moves played, the goal is reached, and the bubble says why it works 9. Another of the 18, doubled pawns: a wrong move is not played, and the bubble says what would follow 10. Read chess notation has the same board now, and a wrong tap names the square | TS9 LY26 TS2 TS5 TS6 TS7 TS8 TS4 TS10 LY21 LS20 LY33 TS11 TS12 TS13 TS14 |
| PUZ Puzzles: a hint, a wrong move, a new rank | 1. A puzzle: title and menu on top, the board as wide as the screen; Previous, the count and Next under the buttons 2. Hint opens in the white bubble; the title and the menu stay 3. A wrong move: the bubble says why, whole 4. The first move found, Hint again: it is about the move needed now 5. Solved, and a new rank: the card offers the next rank’s puzzles, or to stay 6. A tap on the count lets you go to any puzzle by its number 7. Solved: the line says what you won, and what the label means. Before that, a tap on the label tells you 8. Novice opens with the simplest boards now: a king, two rooks, one move to find | PZ5 PZ8 PZ4 PZ6 PZ10 PZ12 PZ13 PZ15 LY24 LY21 PZ24 PZ21 PZ23 |
| RDY The long review is done | 1. The long review is done: a card says so, over the middle of the board, clear of the top row. The puzzle is not turned round 2. Its summary starts with the coach’s take: the move that cost the most, what your slips had in common, one thing to do 3. The name of a grade, tapped: a white bubble says in one line what it means | LY22 RV18 RV44 RV53 PZ11 RV77 RV85 |
| MIS Practice mistakes | 1. Practice mistakes, the first of the boxes over your games, says how many are due today 2. The drill’s kinds of mistake are as tall as a button; the empty ones share one faded chip 3. The mistakes drill: Hint says what is on the board 4. A small slip is answered with what it gives away, and the bar shows it, the drill’s name beside the bar 5. The right move, then Next: a drill of one card has its own last words 6. With nothing due the box stays, faded, and a tap says when the next card comes back | DR6 DR9 DR10 DR4 DR3 DR7 DR8 LY26 |
| MOV The move screen of a review | 1. The graph at the top; under the board the three best lines, here after 4.2 seconds 2. A best line opened: its words stand whole in a white bubble 3. The board turned round for Black: the score is still White’s 4. A brilliant move you missed, then Show me: its line plays with nothing over the board, and leaves nothing on it | RV5 RV14 RV25 RV29 RV39 RV9 RV47 RV76 BR8 RV63 |
| SHR Share a move or a whole review as a picture | 1. In a review, More, then Share a picture: this move or the whole review. No names, unless you switch them on 2. The picture of a move: the grade, the reason, the board as you have it, and at its foot your new icon 3. The picture of the whole review: the result, both accuracies, the graph and the counts | RV80 WB14 |
| WHY What a review says of a move | 1. Why opens in the white bubble under the board, its tail at the move. Here: a swap of queens is not a queen won 2. A pawn that becomes a queen is said first 3. A blunder names what is lost first: the queen, to the knight 4. Double check and mate next move: the sentence leads with the mate 5. An old review is looked at again when you open it: one line says which grades changed 6. A good move says first what it does: here a fork, both pieces named, and what it wins | RV64 RV49 RV50 RV51 RV58 RV61 RV32 RV7 RV73 RV81 RV74 RV82 |
| GIP Look at a game while you play it | 1. In a game, More then Analyze: the moves so far, the opening they reached, and Back to your game 2. Back to your game: the same board and moves, and both clocks as they were | PL12 PL8 PL13 |
| LIS Your games | 1. Your games sit higher: adding games is one folded row. !! is the other player’s brilliant move; faint counts are a first guess 2. New games come in while you read: the list stays still, and a button says how many 3. Add games, opened: both accounts were read again as you came in 4. Filter, then Won: only the games you won. A Deep review still says Deep after Quick is picked 5. A review you left part way: its card says how far it got, and a tap goes on from there 6. A small ? above your games says what the four marks on a game mean | RV41 RV28 RV19 RV20 RV60 RV24 RV30 SP3 RV48 RV33 RV23 RV27 RV72 RV75 |
| SWP Your games still being played | 1. A game still being played opens at its last move; the dots say it is 1 of 3 2. A finger across the board goes to the next one, 2 of 3 | RV46 RV37 |
| ACC Your account | 1. Delete account, from the menu: the question opens at once, and with a subscription it leads you to cancel first 2. A phone with no storage left says so, and that your progress still goes to your account | AC14 AC17 |
| REP Report a problem, and your list of what players send | 1. In the menu of every screen, beside Share the app: Report a problem 2. Four kinds, a few words, and a small picture of the screen you came from. The last line says what goes along 3. The same button stands at the foot of Home, beside Look and feel 4. What players send comes to a list in your menu, Feedback, for your account alone. These notes are made up 5. One of them: its words, what went along, the picture, and what you can do with it 6. Its position on a board, with the engine. The button ‹ Note leads back to the note | HM26 HM27 |
| TOU Tournaments, from Create to the winner | 1. One kind of tournament: everybody plays everybody once, 3 to 8 players. Create one, or join one that waits 2. Who is here, and what is still needed. Whoever has no photo is a pawn. From three players on the host starts it 3. A round: your game with Play, the table, and the other games. Who does not come within five minutes loses it 4. The end: the winner, and the table stays. With equal points the game between the two decides, then the wins | PL19 HM28 |
| ONL An online game keeps its board | 1. An online game: the board as wide as the phone, both names and clocks, and the buttons under it 2. A few moves later, mate: the result lies over the board, and the board has not moved 3. A rematch: the next game begins on the same board, in the same place | WB6 |
| LNK What a friend sees who taps your link | 1. The link beside your picture opens that very move: its badge, why, and a gold arrow for the answer 2. A whole review sent: the game from its start, who won, and the opening. One button reviews it for them 3. A link that lost its end on the way: one line says so, over their Home | RV86 |
| ICO Your carved pictures | 1. Your carved pictures: the four tiles of Home, the streak, and the Coach’s elephant 2. Discover: your pictures on all seven doors 3. Puzzles: your pictures on two of the trainings, and your medals on the road 4. Your opponents: five carved heads, larger than they were 5. The Coach’s page in one style, with the elephant as his face 6. Coach look, in the menu: five carved coaches to choose from | HM28 |
| TRB Trouble spots, and your own games on a lesson’s card | 1. Home names a new trouble spot once, where your games go wrong 2. Over your games are three boxes. The third, Trouble spots, says how many positions are due today 3. Where your games go worst: your results, the move you miss most, and in green, how it went since you practiced 4. A tap on one shows the games behind it, and each opens its review 5. Practice this: a position from your own games. The question says how often you missed the right move there 6. The right move: the other side answers as in your own games, and you play on 7. At the end: how many you found. One you miss comes back once, some days later 8. A lesson’s first card says how your own games with it went, and which answer gives you the most trouble 9. Train your openings: From your games has a row for each opening, with your color, how many games and your score 10. A trap goes on where the other side does not fall for it: here the line When White plays 3.e4, with its own card | DR12 DR13 DR14 LS40 DR17 |
| LET What you let through | 1. First on Trouble spots, a new card: in how many games a move of yours let the other side win something at once 2. Behind the numbers are those games, each with the move and what it let through 3. The button opens Look twice, and moves of your own come first. This one was yours: is it safe? 4. Not safe: one sentence says why, and the arrow shows the answer you did not see | DR21 |
| WIN Wins that got away, and winning one now | 1. Next on Trouble spots: the games you stood three pawns ahead in, and how often the players you meet win theirs 2. A tap opens the games behind the numbers. Under Lost each says which move let the win go, with the score before and after it 3. A game opens at that very move: a pawn was taken, and mate in two was missed 4. Win them now: the board before that move, against the app, to the end 5. The same move again: it stops you there, says what the move did, and offers Try again 6. Try again: the check, the app’s one answer, and mate. Then the bubble says what it took | DR15 DR16 |
| FAS Moves made too fast | 1. A game you lost: under the coach’s take, in gold, how long that move took and how much time was left 2. The same line ends the bubble of that very move 3. On Trouble spots they have a card: how long the move took that cost each lost game, and the time you still had 4. Practice them slowly: the same board, no clock, checks and captures first | DR20 |
| END Level endings, played again | 1. At the foot of the same page: the endings that began level, and how many of them you lost 2. Play them again: the board as the ending began. A draw is good, a win is better 3. A move that loses it stops the ending there, says why, and offers Try again 4. Held: a draw is enough here. Then it shows where your game slipped: red your move, green the better one | DR19 |
| LKT Look twice: did they slip, and is my move safe | 1. Puzzles has a new row, Look twice: ten quick looks, a few seconds each 2. The other side just moved, and the move is marked. Did they slip? 3. Right, it was one. Now you play the move that makes use of it 4. The answer is one sentence, and you can check it on the board 5. The other kind: an arrow shows the move you want. Is it safe? 6. Wrong: a sentence and an arrow say why. This look comes back 7. The end of a round. The ones you missed come first in the next | DR18 |
| TMN Three minutes: how many puzzles can you solve | 1. Puzzles has a third small tile, 3 minutes, with your best under it 2. The clock stands while you look, and starts with your first move 3. Solved: the next comes at once. Skip or a wrong move is a red mark 4. Three marks, 0:00 or Stop end it, and you see your number 5. The ones you missed open on the drill’s screen, with hints and with no clock | PZ25 |
| VSF Three minutes against a friend | 1. A friend sent you three minutes: the same puzzles, and a score to beat 2. At the end one line says who won, and Send it back returns your score. Your own best does not move 3. After a run of your own: Send to a friend, with the same puzzles | PZ27 |
| MND In your head: see the board when the pieces have moved | 1. Puzzles has a new row, In your head. It is there once you have solved twenty puzzles 2. The board stands still: two moves come in words, and you play the next one 3. A tap where the rook stood before: the bubble names the square you forgot 4. From e8, empty on the board, to f8. The moves run, and a line says why 5. Show me plays the moves for you. That one does not count toward the ten | PZ26 |
| GRT Great games: you find the winner’s moves | 1. Discover has a new door, Great games. The three small doors stand in one row now 2. Twelve famous games, the oldest first. Each row says how many moves there are to find 3. You play the winner. One sentence says what is going on, then it asks for the move that was played 4. A wrong move goes back, and the bubble says why 5. Found: the move in words, why it works, and the answer to it. Then it is your move again 6. Back leads to the list. The row says which move you are at, and you go on there 7. The end: how many you found, why the game is famous, and Play it through | LS45 LS46 |
| VRV The coach reads a review aloud | 1. Listen: a tap on the speaker reads the bubble. The move in words, its grade and the sentence | LS47 |
| VLS The coach reads a lesson aloud | 1. A lesson: the move and its note, read the same way | LS47 |
| VHN The coach reads a hint aloud | 1. A hint in Puzzles, read aloud | LS47 |
| VAL Always: each new bubble is read once | 1. The menu has a new row under Sound: On tap, Always or Off. Here it goes to Always 2. Always: the bubble comes up and is read, and nobody taps. The first move 3. The second move: the next bubble, read once 4. The third move. The next move would stop the voice, and so would leaving the screen | LS47 |
| VST A second tap stops the voice | 1. A long note is being read. In the middle of it a second tap stops the voice | LS47 |
| MAP Your openings, move by move | 1. Train your openings: behind each of your openings are your own games of it, on a board 2. Under the board every move that was played here, with how those games ended. One leads to a trouble spot 3. Further along: how you stood after ten moves, the move the engine likes, and the lesson for it 4. The count opens those games in your list. The arrow at the top leads back to the same place | DR22 |
| WEK Your week, and what counts for the day | 1. Every Monday the first line on Review says: Your week is ready 2. Your week: how many games and how they ended, what got better, and what is still there 3. Further down: the days you practiced, what comes back this week, your totals and your badges 4. The red card’s button opens the training made for it, here ten quick looks. Back leads to your week 5. Drills and the new trainings count for the day. A great game read to its end, and Home says: Today 1 of 3 | HM25 HM24 |
| ONE You and one opponent | 1. Your games: beside the names stands how often you have met, from three games on 2. A tap on it: you and that opponent, the score, the last ten, each color, and what they play against you 3. The last card: where your games with them turn, and the button that trains it | RV88 |

### iPhone sideways (13 cards, 66 steps)

| card | steps, in the words on the bar | jobs |
|---|---|---|
| WEL The first screen and Home, sideways | 1. What a new player sees first, sideways: the title and all four buttons, whole 2. Home, sideways: each tile’s words are whole 3. Look and feel, sideways: a pick shows on the board beside it. One piece set has left; the four that stay are free to use 4. Home, sideways, with a game in progress: Coach is one tap away, in the row at the foot | HM13 LY32 LS27 LY41 |
| SRE A review, sideways | 1. Sideways, while a review runs: the board as tall as the screen, the count and Stop beside it, and one menu button 2. The summary: the coach’s take on top, then one table for both players 3. A tap on a count opens the first of those moves; the arrow beside the move goes to the next one 4. The move screen: the reason in a bubble at the move, then the three best moves and the buttons 5. Your games, sideways: the list is as wide as the screen, and no name is cut | RV45 RV43 RV42 RV40 RV56 LY5 LY10 LY30 LY36 |
| SWH Brilliant or not | 1. The queen given up on b8, with mate to follow: Brilliant in a Quick review 2. The same move in a Deepest review: still Brilliant 3. A bishop that only offers a trade is a good move, not a brilliant one 4. b6+ is the only move that holds the draw. It was called a slip; now it has the ! of a great move | BR10 BR14 RV52 |
| SLE A lesson, sideways | 1. A lesson sideways: the board as tall as the screen, the note in a bubble, the buttons at the foot 2. Practice sideways: the same places 3. A lesson learned: its card goes by itself after 3 seconds, and one row of move buttons stays 4. A side line says its name in the title, and Main line, in the place of the count, goes back 5. Rook & Knight Mate: the king picks its own replies, and a winning move that is not the book’s is kept | LS12 LS9 LS17 LS22 LS26 LY12 LY30 |
| STA Tactics and Strategy, sideways | 1. Tactics sideways: one line at the top, the task in its card, the buttons at the foot 2. Strategy sideways: the lesson whole in its bubble; on the first idea Previous is faded, it does not go round | TS9 TS3 TS1 PZ14 LY30 |
| SPU Puzzles and the drill, sideways | 1. One goal for the day on every screen: Puzzles counts Today, of 3, as Home does 2. A puzzle sideways: the buttons, then Previous and Next. Next is faded: it is the last of its rank 3. Its hint opens in a bubble beside the board 4. Show move, then play it: the finish is blue, not the green of a solve, and it does not count toward your rank 5. Your online opponent moves while you are at a puzzle: a card over the board says it is your move 6. The mistakes drill, sideways: its buttons and its count stand in the same places | PZ16 PZ18 PZ19 LY25 PZ13 PZ14 LY26 LY12 |
| SPL A game, sideways | 1. New game sideways is two halves at full size: who you play, and how 2. A game sideways: the board as tall as the screen, both players and clocks beside it 3. Checkmate: the result over the middle of the board, and Review and Rematch in the row 4. A game you play here is kept in your games, marked Played here, with your side and the result 5. Its card opens the same review as the button after the game: both names, the result, YOU on your side | PL9 PL7 LY1 LY27 RV79 PL17 |
| SOU Signed out | 1. New game has Scan with camera and Upload a photo for everybody, signed out too: the phone reads the picture itself 2. Signed out, Friends opens a small pop-up that says why to sign in 3. Coach, on Home, opens today’s plan: the day’s count is Home’s, and it says which free look this is 4. A locked style says why first: Pro is coming, and there is nothing to buy yet 5. That sheet scrolled to its end: its title and its close stay where they are | SC5 AC8 PZ16 HM10 AC7 AC9 |
| BRX Your brilliant moves | 1. Your brilliant move, played for you: marked on its square, and the bubble says what kind it is 2. The round Play button plays its line out on the board 3. A weak move after it is named, with why, and the arrow takes you back 4. Show move explains the move, not only its squares 5. A queen sacrifice you missed on three moves in a row is one card, not three, and it says so | BR2 BR3 BR6 BR7 BR9 BR12 BR13 BR15 |
| PAS A game you paste | 1. A pasted game with a mistyped move says where the reading stopped, above the accuracy 2. A game full of notes inside notes is read move for move 3. Pasted games stay in your list, marked Pasted, each with its own remove button | RV54 RV55 RV57 |
| HED One header on every screen | 1. Friends while the line is down: it does not say you have none, and your username stays yours 2. Friends: the way back at the left, the title, the menu at the right; your short name for others to add you by 3. Play nearby: the same header 4. Tournaments: the same header 5. The Coach: the same header 6. Achievements: the same header, and your own ten badges 7. Alerts, not open to players yet: a friend’s move, a friend’s request, and your streak in the evening. All are off at first 8. Online puzzles: the same header, with its own title 9. The three dots beside a friend: Remove friend, Report and Block | LY24 LY3 ON4 HM7 ON9 ON6 PZ20 ON7 ON8 HM28 |
| SEV The new trainings, sideways | 1. Great games, sideways: the list in two columns 2. A great game, sideways: the board as tall as the screen, the question beside it 3. Trouble spots, sideways: What you let through and Wins that got away stand side by side 4. Win them now, sideways: what happened in your game stands beside the board 5. Look twice, sideways: the question and its two buttons 6. In your head, sideways: the moves stand beside the board 7. Three minutes, sideways: the task, the clock and your count beside the board | LS45 DR21 DR15 DR16 DR18 PZ26 PZ25 |
| SNW The new pages, sideways | 1. Your openings, sideways: the board as tall as the screen, the moves beside it 2. Your week, sideways: its cards in two columns 3. You and one opponent, sideways: the score at the left, where it turns at the right 4. A round of a tournament, sideways: your game with its button, and the table 5. What a friend sees of a move you sent, sideways: the board as tall as the screen, the bubble beside it 6. Report a problem, sideways: the sheet in two halves | DR22 HM25 RV88 PL19 RV86 HM26 |

### iPad upright, played first there (1 card, 6 steps)

| card | steps, in the words on the bar | jobs |
|---|---|---|
| PAD An iPad held upright | 1. Home fills an upright iPad: the same page, drawn larger 2. Discover: the four pictures half as large again, with even gaps 3. New game: every button larger, its top row as wide as the screen 4. On every screen with a board the card, the board and the buttons are one width, and the words are 17 points or more 5. A review’s summary has the graph and the key moments under it; a tap on one opens that move 6. The moves of a review: the same top row as on every screen, the graph under it, and the board at its full width | LY37 LY38 LY40 |

### iPad sideways and the computer, played first there (1 card, 5 steps)

| card | steps, in the words on the bar | jobs |
|---|---|---|
| WID An iPad held sideways, and the computer | 1. A game: the board, and one column beside it with both players and the moves in two columns 2. A puzzle: the same column. The buttons are icons, then Previous, the count and Next, 12 over the edge 3. New game in two halves: who you play at the left, how at the right 4. A review’s summary fills the screen: the graph and the key moments stand under the table 5. A tap on a key moment opens it. The white bubble has a place of its own: it covers neither the name nor the best moves | LY39 LY40 |

The iPad items play their own card first and then the phone's cards on the iPad's screen: PAD and the upright cards, WID and the sideways ones. The computer
item plays WID and the upright cards less four that are the phone's own: WAI and RDY (the long review and its card), SWP (a finger across the board) and GIP (a
look at a game in progress).

### How long each item plays

| recording item | cards | steps | plays for | seconds a card |
|---|---|---|---|---|
| iPhone upright | 36 | 175 | 15 min 56 s | FST 25, LES 19, NEW 14, WAI 7, LSL 60, WRD 30, KEP 34, TAC 59, PUZ 43, RDY 17, MIS 31, MOV 22, SHR 20, WHY 49, GIP 11, LIS 30, SWP 9, ACC 11, REP 30, TOU 21, ONL 17, LNK 18, ICO 24, TRB 59, LET 20, WIN 35, FAS 20, END 23, LKT 30, TMN 22, VSF 19, MND 27, GRT 35, MAP 21, WEK 30, ONE 15 |
| iPhone sideways | 13 | 66 | 5 min 47 s | WEL 21, SRE 26, SWH 19, SLE 26, STA 11, SPU 31, SPL 26, SOU 26, BRX 28, PAS 14, HED 44, SEV 31, SNW 44 |
| iPad upright | 37 | 181 | 16 min 23 s | PAD 27, FST 25, LES 19, NEW 14, WAI 7, LSL 60, WRD 30, KEP 34, TAC 59, PUZ 43, RDY 17, MIS 31, MOV 22, SHR 20, WHY 49, GIP 11, LIS 30, SWP 9, ACC 11, REP 30, TOU 21, ONL 17, LNK 18, ICO 24, TRB 59, LET 20, WIN 35, FAS 20, END 23, LKT 30, TMN 22, VSF 19, MND 27, GRT 35, MAP 21, WEK 30, ONE 15 |
| iPad sideways | 14 | 71 | 6 min 13 s | WID 27, WEL 21, SRE 26, SWH 19, SLE 26, STA 11, SPU 31, SPL 26, SOU 26, BRX 28, PAS 14, HED 44, SEV 31, SNW 44 |
| the computer screen | 33 | 172 | 15 min 39 s | WID 27, FST 25, LES 19, NEW 14, LSL 60, WRD 30, KEP 34, TAC 59, PUZ 43, MIS 31, MOV 22, SHR 20, WHY 49, LIS 30, ACC 11, REP 30, TOU 21, ONL 17, LNK 18, ICO 24, TRB 59, LET 20, WIN 35, FAS 20, END 23, LKT 30, TMN 22, VSF 19, MND 27, GRT 35, MAP 21, WEK 30, ONE 15 |

The five cards of LS47 (VRV, VLS, VHN, VAL and VST, 8 steps, after GRT on the upright items and on the computer) are not in these sums: each stands until the phone's own voice is through, about a minute together.

Worked out from the holds in the app and the time each step took to come up on the walks of 25 December (headless Chromium, 375x761, 812x375 and 820x1180); his phone brings a step up sooner. RDY counts 1.5 seconds: the long review has run behind the cards between WAI and it, and the step waits only if it is not done yet.

### What has been walked

In headless Chromium, the app at its real pace but the holds six times shorter, card by card, on 24 December. "Walked" means: every thing a step's words name was on the
screen, the app raised no error, and the picture was looked at.

| size | which cards | |
|---|---|---|
| 375x761, his phone upright | all 31 cards, 142 steps | TRB, WIN, FAS, END, LKT, TMN, MND and GRT on the evening's trees; TAC, PUZ, RDY, MIS, LSL, WAI, WHY and LIS on the afternoon's, the others on the morning's; VRV, VLS, VHN, VAL and VST in the night, with a voice of our own in the place of the phone's (headless Chromium has none) |
| 761x375, his phone sideways | all 12 cards, 60 steps | SEV and SOU on the evening's trees; WEL, HED, BRX, SWH and SRE on the afternoon's, the others on the morning's |
| 820x1180, an iPad upright | PAD, 5 steps | the phone's cards on the iPad: not walked |
| 1180x820, an iPad sideways | WID, 5 steps | the phone's cards on the iPad: not walked |
| 1440x900, the computer | nothing | |
| 320x568 and 568x320, the smallest phones | nothing | the list TIGHT of gate 468 (which captions stand on part of the thing they name there) is from the set of 23 December |

RDY was read with its long game cut at move 34 (68 of 103 half-moves), so that the walk did not wait two minutes for the review. Gate 468 itself has not run on this set: it reads the
same steps with its own selectors, and his own storage before and after.

The games are nobody's (his word of 24 December): the Opera Game and two more famous old ones, opening lines, and made-up games. `claude/agents/qa47/made/` says how each was made.
The evening's cards play on 29 made-up games beside the 75 of the trouble spots: the app's own engine played both sides with weaker picks, and the app's own readers read them
(which wins got away, which endings stood level, which move cost a lost game most), so what a card says of a game is what the app itself would say. The twelve great games are the
app's own, with the names they are known by.

## 3. The gates that went with the cards, and the line that takes each assertion over

Eight gates read the #556 cards one by one. The lead's condition (23 Dec): every assertion has a named line in gate 468, or in a gate that stays, at least as
strict. 468 is `gates/regress/468-gallery-cards-play-on-an-example-copy.js`; its lines are TC-R557gal-a to -o. "Both phones" is 375x761 and 320x568 upright,
761x375 and 568x320 sideways.

| old gate | old assertion | the line that takes it over |
|---|---|---|
| 250 | TC-GL-020 the card is in the queue | 468 gal-m (every step of every card is read, and no line of the gate is about a step that is gone); 15's pin of the ids in order |
| 250 | TC-GL-021 every step's caption showed, in order, with the words that name its check | 468 gal-b (each step's own words, SAY) and gal-d (order) |
| 250 | TC-GL-023 it plays over the screen its caption names | 468 gal-b: each named thing drawn, under its own centre, nothing over it, on both phones (250 asked for a match anywhere in the page) |
| 250 | TC-GL-023 as B14 re-keyed it on 24 Dec for LY26 (card DRL-8: the drill is up and a white dialog says Play and the move) | 468 gal-b BRX-4: the white bubble (pz-msg) begins with Play and the move, with the board, under nothing. The merged tree's change to gate 250 came after the set had retired it; the gate stays retired |
| 250 | TC-GL-024 no lesson opening sheet over the lesson (QA37) | 468 gal-b NOINTRO on LES-1, LES-2, LSL-2, LSL-3, SLE-1, SLE-2 and SLE-5 |
| 250 | TC-GL-022 the card reaches its end and the bar goes | 468 gal-d (RECORDING COMPLETE) and gal-h (the app starts again, no bar) |
| 250, 328, 362, 373, 374, 393, 419, 420 | zero app errors | 468 gal-n, in every block |
| 328 | TC-R555pz-a the card reaches the solve | 468 gal-b PUZ-5 (the rank up card stands only after the solve) |
| 328 | TC-R555pz-b the banner says Solved, the square glows, one short sound | the app's own, not a card's: gate 292 TC-R533f and TC-R533g |
| 328 | TC-R555pz-b the bar does not cover it | 468 gal-c PUZ-5 |
| 328 | TC-R555pz-c his progress and every other stored key unchanged | 468 gal-e, byte for byte after every card, imported games too |
| 328 | TC-R555pz-d after the card a solve by hand is written | the card had a switch inside recordSolve that had to be put back; there is none now. 468 gal-h: after the end and after Stop his next change is saved for real. A solve by hand is written: gate 218 TC-R358 |
| 362 | TC-GL-030, -031, -032, -033 its seven cards in order, their words, their screens, RECORDING COMPLETE | 468 gal-b, gal-d |
| 362 | TC-GL-035 his stored review of the game is back exactly as it was, nothing left aside | 469 TC-R557qa36 (the review is never taken away) and 468 gal-e |
| 373, 419, 420 | TC-R556gb1 the bar is up, sampled | 468 gal-c counts its looks at each step (on the smallest phone two captions have no free strip as tall as they are: TIGHT names them, exact both ways) |
| 373, 419, 420 | TC-R556gb2 what the step checks is on the screen, inside it, and clear of the bar at every sample | 468 gal-b and gal-c: every step (they read 21 of 31 cards), at every look while the step holds |
| 374 | TC-QA39-a the sideways card and its upright half stand in their groups | 377 TC-R556qa44c; 397 TC-R557qa47b |
| 374 | TC-QA39-a no upright card asks him to turn the phone or says sideways | moved into 377 (a TC-R556qa44c line, the same words) |
| 374 | TC-QA39-b, -c its steps' words, screens and end, sideways | 468 gal-b, gal-d, sideways on both phones |
| 393 | TC-R557qa48a the two cards are in the queue | 468 gal-m, 377 TC-R556qa44b (RV20, RV23, RV29 each have a card) |
| 393 | TC-R557qa48b a Deep review still says Deep after Quick is picked | gate 191 TC-R286; on the card: 468 gal-b LIS-4 (the kept mark, its word Deep) |
| 393 | TC-R557qa48c, -d the account chips, the gear, the sheet's Remove button, a tap outside closes it, nothing removed | gate 311 TC-R570a to g, and TC-R570h added now (a tap outside) |
| 393 | TC-R557qa48e the captions in order, the end | 468 gal-d |
| 393 | TC-R557qa48f the seconds the best lines took, within 2 s of the gate's own timing | 468 gal-o |
| 393 | TC-R557qa48g the solved card's kind sentence, on the screen and what a finger hits | 468 gal-b BRX-1; gate 280 TC-R468d for every kind |
| 393 | TC-R557qa47h the app plays the brilliant move, the line says its own step, a weak move is marked ?? | 468 gal-b BRX-1, BRX-2, BRX-3 |
| 377 | TC-R556qa44e each iPhone item plays every card to its last step and RECORDING COMPLETE | 468 gal-d, on both phones, at the cards' own pace (377 ran them 25 times faster and could not see an unfinished one) |

SC3's own look (signed out, Scan with camera opens the small sign-in pop-up) left the set on 24 Dec: a scan asks nobody to sign in any more. For a day no player had
a scan button at all (SC4); since SC5 the phone reads the picture itself, so SOU-1 shows New game with the two scan buttons, signed out. The pop-up is shown where a
player still meets it, on Friends (SOU-2, AC8). His three pictures for SC5 are a hands-on line, HND-SCN.

Their pairs jobs are in `gates/pairs/retired/` with the date and the reason. Gate 468's own breaks cover what theirs proved: a step that shows nothing, the
bar over the thing, a trace left in his store.









## 4. Which jobs have a place in the set, and which have none yet

Read at b18-int 9ffdc153. A job is counted as merged when a commit subject on the merged tree names it; "asks for his look" is read from the job record's close condition
(the words gallery, his look or one-press set). 198 jobs have a card, 30 a hands-on line.

### 4a. Merged, asks for his look, no card yet (2)

| job | what it is | where its look will stand |
|---|---|---|
| SC7 | Ask why runs on Claude, for players who say they are 18 or older | no player sees Ask why until its function is deployed and answers; then a hands-on line |
| WB6 | Every screen fits common Android phones, and Back works | the two sheets of pictures at Android sizes, from its own job; nothing on an iPhone shows it |

### 4b. Merged, no card, and the record does not ask for his look (57)

Their proof is a test. Any of them can be given a step if he is to look at it: say which.

| job | what it is |
|---|---|
| AC10 | Signing out keeps the device's own settings, and the style picker ticks the style in use |
| AC11 | Progress is backed up and its changes are timed after every open of the app, not only the first |
| AC12 | The account sync comes to rest, and never changes the game in front of him |
| AC13 | Signing out names everything that only this device has, and his Tactics and Strategy ticks are in the account |
| AC15 | Two phones, or two tabs, keep both their parts of his progress |
| AC16 | His pasted games are kept in the account |
| AC18 | His own account stays in the list on both phones when two lists add up to more than eight |
| AC19 | Delete account that stops half way puts nothing back into the account |
| AC20 | On a shared phone the next player does not take the last player's settings |
| AC21 | A real review's counts are never replaced by the other phone's guess |
| AC22 | Turning both alerts off drops this phone's address from the account at once |
| BR11 | reverse engineer chesscoms brilliant and great rules |
| DR11 | Older mistake cards of one missed chance become one card |
| HM3 | the really faint text made readable leaving the board letters and switched off buttons |
| HM12 | A stored value of the wrong kind cannot stop the app from opening |
| HM14 | The second tap of a double tap does not fall through to the next screen |
| HM15 | With no network the legal links open their pages |
| HM16 | The browser's Back goes back one screen instead of leaving the app |
| HM17 | A screen that is covered cannot be reached by the Tab key or a screen reader |
| HM19 | Start a streak opens the right place for a player who has solved puzzles but started no lesson |
| HM20 | A streak that has ended is not shown as if it went on |
| HM21 | One name for one thing, and words a newcomer knows |
| LS11 | bench lesson one format two content types |
| LS23 | Four broken sentences in the lessons are joined |
| LS24 | Two Bishops Mate plays from the exact table, and its first note is true |
| LS25 | A lesson never stands still after a visit to the analysis board, and a flawless day is earned |
| LS28 | 29 older lesson notes that do not match their boards are corrected |
| LS29 | Four small faults of practising a lesson |
| LS33 | A lesson's finish plays when the message has gone, and a note keeps its capital |
| LS35 | What the lesson notes say is true on the board |
| LS36 | Five gambit lessons teach the right move and tell the true score |
| LS44 | The ticks of First steps follow the account |
| LY28 | delete four switched off pieces puzzles pro screen stays off |
| LY29 | one type scale on every screen pictures first |
| LY31 | Every control reaches 44 points, on the screens the audit named |
| LY34 | Review's moves strip is 44 points to the finger on the iPad and sideways |
| LY35 | The switched-off pieces this batch had left are taken out |
| ON10 | Two friends who both tap Accept are friends once |
| PL14 | A game with no moves is called off, castling with check gets its mark, and threefold is called in time |
| PL15 | Online: a fallen flag ends the game, a rematch counts, and three small faults of playing |
| PZ17 | A puzzle counts once a day; a replay is practice and says so |
| PZ22 | A wrong move in a puzzle gets its true reason |
| RV3 | bench blunder drift  |
| RV6 | the lesson board paints half width for its first half second on entry |
| RV10 | long reviews run on the server as a paid pro feature with a ready notification |
| RV31 | forty rows is not evidence of a cut on the deployed app |
| RV62 | The wait line counts moves, a long name stays on the screen, and the engine line has the right move numbers |
| RV65 | A game is his when one of its players is him, and its drill cards wait for his Yes |
| RV67 | The grade counts read closer to chess.com's |
| RV68 | A second review of the same game gives the same grades |
| RV69 | The summary of his own games fits as the others do, and the tests read one of his games |
| RV70 | His own account never drops off the list, and new games come in when he comes back to Review |
| RV71 | Pasted games: nothing is lost without a word, and no false warning about storage |
| RV83 | A line in a review never comes from the game before |
| RV84 | Coach's take reads the part of the game off the board |
| SC3 | signed out scan opens a small sign in pop up |
| SC4 | Photo to board and Ask why: Gemini serves the owner's account only |

### 4c. Merged, nothing of the app to look at (35)

QA3, QA4, QA7, QA8, QA11, QA13, QA17, QA18, QA24, QA27, QA33, QA38, QA45, QA46, QA47, QA48, QA49, QA50, QA51, QA52, SP4, WB1, WB2, WB3, WB4, WB5, WB6, WB7, WB8, WB9, WB10, WB11, WB12, WB13, WB15 (tests, measurements, the settings file, the pages for the stores).

### 4d. Not merged yet, and the record asks for his look (1)

Each gets its step when it is merged: WB14.

In a card already, though no commit subject on the merged tree names the job (an older job, or one carried in another's merge): RV37.
