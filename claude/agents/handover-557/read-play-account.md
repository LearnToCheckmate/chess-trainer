# play-account: play, online, account, storage and the start (reader's report, batch 18, tree fd019da5, bundle r8.js 7757522a028d)

SEEN = a browser run or a picture. TRIED = the no-browser tool on r8.js, or chess.jsx's own functions run in node (logic only). REASONED = the line and the input.
Scripts and outputs: readers/w-play-account (j1 to j10, t1 to t9, keytable.js, b1.js). 1 to 6 went to the lead as they were found; B2 has 1, 2, 3 and 4.

## 1. Findings, worst first

PA1 | RV57, PL10, AC6 | P0 | Signing out with the box as it comes ("Remove my data") deletes for good his pasted games, his Tactics & strategy ticks and the game in progress. None is in the
 account, and the sheet says "Stays in your account: your progress" and "Only on this device: imported games, which are fetched again ..., and game reviews". Route: signed in, paste a game,
 Account, Sign out, Sign out. TRIED (j1: ct_pasted and ct_tacsolved gone, not in the account document). The privacy page names neither pasted games nor the game in progress and says "the app
 fetches your games again". Mend: both kinds of progress into the account; the sheet and the page name what is only here.
PA2 | AC11 with SYN-01 | P1 | Signed in with more than 8 followed accounts (or two phones whose lists add up to more than 8) the app fetches games for ever with nobody touching it: the ninth is put
 out with no removal mark (12559), the write asks for a push, the push pulls, the pull brings it back (8374) and fetches it, which puts the next one out. TRIED (j3, second open): 30 chess.com
 requests, 16 reads and 17 writes of the account in 40 s and still going; the build before this batch: 2 requests, then quiet. Every turn throws an account's stored games away and fetches the
 newest 200 back. Mend: cut the merged list to ACCT_MAX before `add`, or mark the evicted one removed.
PA3 | AC11 with BR14 | P1 | The same without end when two or more Brilliant cards are all missed chances that only offer a trade: the tidy (9113) empties the list in one write, the new guard in
 syncStamp ("several gone in one write is not a removal") marks nothing, the pull brings them back. TRIED (j5 A): 12 reads and 13 writes in 25 s; the cards never leave the account. Mend: the guard
 belongs to a list that could not be READ at start (STORE_SET_ASIDE knows), not to every write that empties one.
PA4 | AC11 with SYN-06 | P1 | He sets his own strength with the slider and starts: the bar reads "Computer 1000", 2 s later "Rosa 1000", with Rosa's way of playing. ct_bot is removed (10863), which
 the wrap does not see, so the pull puts the old opponent back. TRIED (j2 A). Mend: write an empty ct_bot, and let the pull apply it.
PA5 | PL10 with the pull | P1 | A kept game against Rosa 900; his other phone last picked Viktor 2350; a slow line. He taps Home's row, plays on, and when the pull lands the opponent is Viktor 2350, in the
 middle of the game, and the kept record is rewritten so. TRIED (j5 B). Every return to the app during a game pulls too.
PA6 | PL10, and the welcome | P1 | The level he reached on another phone is lost. Resume writes the kept game's level and opponent as a change made now (10788): account 1250 and Milo before, 900 and
 Rosa 6 s after the tap. TRIED (j5 C). The welcome does the same on a new phone: "I play sometimes" writes 1200 with the time now, then he signs in and 1200 goes up over 1250. TRIED (syncStamp and
 syncMerge in node). Mend for PA5 and PA6: a game's level and opponent live in its record; the pull, Resume and the welcome never write one over the other.
PA7 | PL11's own line, older than the batch | P1 | Online with an increment (1+1, 2+1, 3+1) a player whose time ran out can still move for 15 s: 0.4 s left, a move 2.4 s later, and _rem is
 max(0,400-2400)+1000 = 1000, so the game goes on with 1 second (13455). Without an increment a mate given after the flag wins: the loss on time is written and the next line writes the mate over it
 (13456). TRIED: the app's own lines 13455 to 13461 run on four late moves (t9). Mend: read the flag before the increment is added, and let it stand over what the late move does.
PA8 | AC11, sign-out | P1 | Sign out throws away what is not backed up yet, without a word: the waiting backup is cancelled (11038), nothing is saved first, the device is wiped (11042). When backups are failing he
 has been told "It is saved on this device and will try again", and the sheet then says his progress stays in his account. TRIED (j7: a lesson learned while
 the account does not answer is told as above; after Sign out it is neither here nor there. On a good line the same for a lesson finished about a second before Sign out). Mend: one pull and save before the wipe; if it fails, say so and ask.
PA9 | HM12 | P2 | A coach plan (ct_coachtier, ct_coachtargets) or the list of accounts that are not his (ct_acctmine) set aside at start does not come back from the account: the app writes its default, the old
 change time still stands in ct_syncmeta and equals the account's, so the default goes UP over the good copy. TRIED in node. (I told the lead four keys; ct_gdepth is not one, the app writes no default for
 it.) Mend: storeSetAside drops the key's time too.
PA10 | AC11 | P2 | The username box fills itself: he clears it to type a friend's name, and 2.8 s later the old name is back. TRIED (j2 B).
PA11 | SYN-01 and SYN-03, older | P2 | Values that are taken whole from the phone that changed them last lose the other phone's part. Two phones each marked a different friend "not me": the newer map replaces the other whole, ct_acctasked is a union, so the first friend is his again and is never asked about; her
 games feed his drill. An account whose question he has not answered yet on one phone counts as his on the other at once, without a question (13027 to 13029, REASONED). A coach plan with 1 tier cleared here and a later change beats 3 cleared in the account (ct_coachtier). TRIED in node (t7). Mend: merge ct_acctmine account by account, and let the plan
 with more tiers cleared stand, as syncFoldLegacy does.
PA12 | SYN-03, older | P2 | A 30 day streak becomes 1: his other phone, offline, one puzzle before its pull; the later day wins whole and goes up. TRIED in node (t2). The puzzle run goes the same way (8381, REASONED).
PA13 | PL8 | P2 | "Play this position" from a lesson still numbers from 1: the position goes through toFEN, which writes "0 1" (21142). TRIED
 (j9b: after 1.e4 e5 2.Nf3 Nc6 in the lesson, 3.Bc4 reads "1. Bc4 Nf6"). Mend: fenWithMove, as Review's row does.
PA14 | two tabs, older | P2 | A mistake saved by a review in one tab is dropped when the drill opens in another tab, here and, as a removal, in the account. After a sign-out in one tab,
 one tap in the other writes his cards back into the wiped store, and the next account to sign in adopts them (no ct_owner). TRIED (j6).
PA15 | AC10's keep list | P2 | After Sign out the opponent stays and his strength goes: ct_bot is kept, ct_elo is wiped, so New game offers "Viktor", master strength, at 800. TRIED (keys after j1). Mend: both or neither.
PA16 | ON4 | P2 | A friend types the chess.com name the app turned into @peter_patzer as he knows it, peter-patzer: "A username is 3 to 20 letters, digits or _". handleFrom makes - into _, handleNorm refuses it. TRIED
 in node (t5). Mend: the same change in Add a friend.
PA17 | older | P2 | Sign out does nothing when he is offline: cloudSignOut waits for nearbyLeave, and Firestore's delete does not answer until the line is back; the sheet has closed and he is still signed in. REASONED
 (11037, index.html _nearbyLeave). Mend: a limit of 2 s on that wait.
PA18 | older | P2 | An online rematch is never counted in the rating: it keeps the game's id (13805) and that id is in ct_rated (14134). REASONED.
PA19 | PL9 | P2 | Sideways at 568x320 the line over the moves is cut before the word that matters ("The knight on f6 attacks your pawn on ...") and no tap shows the rest. SEEN in PL9's own "after" picture.
PA20 | PL10 | P2 | Online in the Menu's Game setup throws the kept game away (after asking), Online on New game keeps it (17693 has no keep). REASONED.
PA21 | older | P2 | Board colors and a style picked while offline are gone at the next open: the change waits in Firestore's memory only, and the start takes the account's older ones without a time to compare
 (10990 on; ct_theme and ct_skin are not in SYNC_KEYS). REASONED.

THE KEYS (79 names the app writes, 31 synced; keytable.js): SYNCED and wiped 24; SYNCED and kept as the device's own 7 (bot, coachstyle, depth, evalgraph, hideEval, pieceSet, sound). In the wrong
place: ct_pasted, ct_tacsolved, ct_keptgame (PA1); ct_bot without ct_elo (PA15); ct_lessonplace and ct_tacplace (his places: wiped, named nowhere); ct_revlist, ct_sideslot, ct_revgrade (views of this device,
wiped, where AC10 keeps the others); ct_feedback (his thumbs on lessons: wiped, named nowhere). All the rest are where they should be.

## 2. Claims that are not true, or proven in one configuration only

- AC11 "a list of his cards emptied in one write is not taken for a removal, so the account can give it back": also true when the app or he emptied it on purpose (PA3). Its gate empties the list by hand and counts the
  return as right.
- AC6, the comment in privacy.html and the gate's name: "Gate 441 goes red when the page and the app differ". Only one way. Today the app gained two stores of his own things (pasted games, the game in progress), the
  page names neither, and gate 441's lists are 6 of 6 green (run again: g441.out).
- PL10 "it never goes up to the account (two phones would each take the other's game)": its level and its opponent do (PA6).
- HM12 "for a signed in player brings progress back from the account": not for three keys (PA9), and pasted games and ticks never come back.
- AC11 names no cost. One change now reads and writes the whole account document: a store I built at an ordinary size (300 mistakes, 80 Brilliants, 465 reviews, 30 coach games) costs 234 KB read and 234 KB
  written for one puzzle solved (j8), so twenty puzzles are about nine megabytes on his line. Never measured by a gate.
- Checked and true: 3,865 lines in the opening list (counted in the five files); no text size under 12 written as a number anywhere in chess.jsx; a store from the version before this batch, opened by that build and then by
  this one, is left as it was with nothing timed (j4); all 166 lessons keep their names and places, so ct_lastlesson and his progress still point at them; every flag against a side that cannot mate (six positions) and the
  opening names of 30 usual lines (t1, t6).

## 3. One line a job: the state its test does not cover

PL3 (gate 330) Back to your game from a review (see section 4). PL5 (29) online repetition and fifty moves are still not called. PL8 (371) the lesson's Play this position.
PL9 (402) the words over the moves at 568 wide. PL10 (450) an account that changes while a game waits. PL11 (449) an online flag with an increment. PL12 (451) the review of a game whose record a second tab has replaced.
PL13 (486) a name reached by another order of moves (1.Nf3 d5 2.d4 Nf6 3.c4 e6 stays "Queen's Pawn Game"). PL14 (488) a game taken back to its start, then left. ON4 (428) a chess.com name with a hyphen typed by a friend.
ON5 (426) a phone whose clock is set while the game is on. HM10 (440) the account's count landing while the Coach page is open. HM12 (470) a signed-in player's three keys. HM13 (487) larger text. HM16 (471) red on r8 in two
walks and TC-HM16-i, the lead has it. AC6 (441) what is only on the device. AC7 (438) none found. AC8 (439) the pop-up while the Firebase files are still coming. AC9 (472) larger text. AC10 (473) the opponent without its
strength. AC11 (498) a removal that is not a write, a list the app empties, a ninth account, two tabs. SP4 (161, 434, 435) two versions in one open. SC3 (412) none found. LY3 (416), LY27 (422), LY28 (410): skimmed; the
batch leaves two new switched-off pieces (15625 LS13's, 17405 LY24's) on the day LY28 deletes four.

## 4. Not read, or not settled

- PL9, HM13, AC9, LY3, LY27 and LY28 are layout: I looked at their pictures and their code's edges only. HM16 I read, I did not drive.
- Not settled: Back to your game from a review (PL12's new way) on a screen too short for a full-width board, an iPhone SE in Safari with its bars. PL3's sizing before the first paint runs only when its condition
  turns on (10550 to 10562); a review and a game both hold it on, so from one to the other it does not run, and the board would be drawn at full width for a frame or two and then shrink. REASONED, no run: my browser
  script waited from 19:17Z and never had its turn. On his phone and at 320x568 a game's board is the full width, so nothing moves there. Ready to run: w-play-account/b1.js (WT=<a tree> CT_APP=<a bundle>, CASES=0,1).
- What was merged after my tree (2372c0e4: RV52, RV65, RV69, LS26, HM14, HM15, HM17) I did not read, but for the keys it adds: RV65 writes one, ct_acctwait, the drill cards that wait for his answer about an account.
  It is only on this device, wiped at sign-out, and named neither in the sheet nor on the privacy page: the same class as PA1.
- The service worker under a running app: read. What a slow line can mix was tried: the new app with the old lessons and the old app with the new ones both open the mates this batch changed and take their first
  move, with no error (j10). Not tried: an update in a real browser, and the old index.html under the new app (read: every call that differs is asked for first). A real Firestore, a real iPhone and Safari's storage are not in any of this.
- Not settled: "Delete account" on one device while another is open and signed in. The other one's next change writes the whole document back (its half TRIED, j7 C: 20 keys of progress in a document that had been deleted); whether Firestore still takes it depends on a token that
  lives up to an hour after the account is gone.
- Not settled: a guest who plays on a phone where another account signed out without the wipe loses his games when he signs in (ct_owner differs, 10985). It is how SEC-15 was asked for; no word is said.
