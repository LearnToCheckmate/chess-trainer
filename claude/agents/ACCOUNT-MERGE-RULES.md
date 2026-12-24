# The account: how two phones agree (AC12, AC13, AC15 to AC17 and AC19 to AC21, batch 18, #557)

Read this before you change anything that is stored in the account. The same sixteen rules stand at the top of the merge code (chess.jsx, search "THE RULES OF THE ACCOUNT"); gate 498 holds the
app to them (gate 573 to rules 10 and 11, gate 530 to rules 12 and 13 and to what AC15 added to rule 9, gate 596 to rule 14, gate 599 to rule 15, gate 542 to rule 16, gate 600 to what AC21 added to rule 9), gates 441 and 473 hold the privacy page and signing out. Change a rule in all of these places together.

## How it runs

The values in `SYNC_KEYS` live in the phone's store and, for a signed-in player, in his account too: one document, `users/{uid}.ctProgress`, one text for each value, and `ct_syncmeta` with the
time of each value's last change and, for the lists, of each card or account added and removed. 2.5 seconds after a change the account's copy is read, merged with the phone's, stored on the
phone, and sent back. The same happens at every opening and when he comes back to the app after 20 seconds or more. If the read fails it is tried again after 20 seconds, then 40, up to 5
minutes; and at once when the connection comes back, when he comes back to the app, or when he touches it 20 seconds after the last try.

## The rules, and what went wrong without each

| | rule | without it |
|---|---|---|
| 1 | **A change is what he or the app does on this phone.** It gets a time and is sent. What a pull brings, and the fetches and removals it starts, get neither. Nor do the background pass's estimates, which the account does not keep. | The pull's own work asked for the next push. |
| 2 | **What arrives is put in the form this app writes**, before it is merged and again after (`syncForm`). | An old lesson name in the account ("Sicilian: Dragon", renamed in #550) was renamed on the phone, sent as a change, and pulled back, without end. Two missed Brilliants that only offered a trade did the same. |
| 3 | **Never more than eight followed accounts** (`acctsCut`). The merged list is cut before anything is worked out from it. First stay the names in his own two boxes, then the accounts he has said are his, then the ones he has not been asked about, then the ones he marked as someone else's; among equals the ones followed last. What goes is marked as removed at the time it was followed, so both phones have the same eight, and following it again brings it back. A phone whose own box holds the name does that by itself when another phone's count put it out (AC18, `acctsKeepOwn`): that mark ranks the account with the box names on every phone, and a removal he made himself still stands. Gate 574. | Nine accounts put each other out for ever; each turn deleted an account's stored games and fetched them again. And his own account, followed first, left both phones when the box of one held a friend's name. |
| 4 | **A value taken away is a change like any other**: an empty text with a time. The later change stands. A synced key is never taken out of the store. | He set his own strength, and two seconds into the game the opponent was Rosa again. |
| 5 | **A list that empties is a removal.** What could not be read at the start (HM12) is set aside, and its time with it, so the account's copy counts. | Brilliants he dropped came back; and a coach plan that could not be read was replaced in the account by an empty one. |
| 6 | **His level and opponent are not the game's.** A pull changes what he set (`ct_elo`, `ct_bot`); a game, on the board or kept, has its own (`gameLvl`, and the kept record). The welcome's answer on a new phone is a guess: it is not sent, and any level in the account stands over it. | A game against Rosa 900 became one against Viktor 2350; going back to a kept game wrote 900 over the 1250 he had reached. |
| 7 | **What is on the screen in front of him waits** (`syncFrontRef`): the board settings while he is at a board, a list while its sheet is open. The account has the merged copy at once. The phone takes it when he leaves that screen by any way, comes back to the app, or opens it again. | The evaluation bar came or went and the board jumped; a row moved under his finger. |
| 8 | **At most four backups start with nobody touching the app**, whatever asks for them. The next one waits for a touch, and goes up at the next opening in any case. | This one is for the loop nobody has found yet. |
| 9 | **What he has earned is never lost by a merge.** Ticks, finished lessons and achievements are unions; so are his "not mine" marks. First steps too (LS44, `ct_firststeps`, gate 603): its finished lessons are a union, that he knows how the pieces move stays said, and the place is the one of the phone he used last; while its page is open the place waits (rule 7). What he practiced of his trouble spots too (DR13, `ct_spotwork`, gate 567): position by position the later answer stands, and nothing either phone has is dropped. Training goes lesson by lesson, by the later practice. A streak is the days of both phones in a row. The coach plan with more tiers cleared stands, with its openings. The counts of a game he reviewed are never replaced by a guess: where one phone has only guessed a game that was reviewed on the other, the guess gives way, and the account keeps every review it has (AC21, `gsJoin` and `gsTold`, gate 600). Signing out with "Remove my data" sends what is still waiting first, and asks him if it cannot. | A tick or a lesson from the last seconds, or from a day offline, was gone for good. A streak of 30 days became 1 through one puzzle on a phone without a line. A game reviewed on one phone stayed a guess on the other, and that phone's next backup took the review's counts out of the account. |
| 10 | **Nothing of his goes up before the account has been read from the server.** An answer out of the phone's own cache is no answer (`_load` in index.html: `getDocFromServer`, and a refusal of anything marked `fromCache`): the read has failed and is made again. His progress, his puzzles, the board colours and, since AC19, the hint choices and the count of free Coach looks wait for it. What the account holds beside his progress (colours, style, hint choices, free Coach looks) is taken in by the same read when the one at sign-in failed (`cloudTopIn`), and his puzzles at every read (`pzIn`: solved puzzles joined id by id, XP and counts the larger), before this phone's go up. An empty list of solved puzzles is never sent (`pzForSync`). | On a line that carries nothing, with one small save waiting, Firestore answered the read from its cache with that save's fields only. The app took it for the whole account and sent the phone's old copy over it: what the other phone had done since was gone. And a phone that was open while the other one solved puzzles sent its own older XP over the account's, and an empty list wiped the account's solved puzzles. |
| 11 | **What a full store refuses is still a change.** The text is kept beside the store (`syncUnkept`), with its time, counted, and sent like any other; every pull offers it to the store again. The phone says so in words that are true for a signed-in player, and Sign out with "Remove my data" asks first while any of it has not arrived. | On a full phone a signed-in player's new lesson, streak day or cleared card was neither on the phone nor in the account, the message told him to sign in, and Sign out cleared the phone as if all of it had been sent. |
| 12 | **Two tabs have one store.** What one stores the other takes at once. When one clears the phone, the other starts again. | A mistake saved in one tab was dropped by the other. After Sign out in one, a tap in the other put his cards back on the phone, for the next player. |
| 13 | **A deleted account stays deleted.** The page that has seen the account's document may change it and never make it again. The app signs him out there and offers to remove what is left. | A second device, still open, wrote all of it back. |
| 14 | **From the tap on Delete my account nothing of this phone's goes to the account, and a deletion starts only when it can finish.** Google confirms it is him first; where its window cannot be asked, the deletion goes on only when the sign-in is under four minutes old, otherwise nothing is deleted and the app says so. From the tap the app holds every sender (`acctHoldRef`: the backup and its read, his puzzles, the colours and hint choices, the free looks, the first save of a sign-in, the username it would claim) and the page's own lines hold every writer of the account's document (`_holding`, and `_docGone` once the document is removed). The hold ends only where his progress is still in the account (nothing was deleted, or not all); otherwise it lasts until the page is loaded again, and then rule 13 holds (the phone is marked the moment the document goes). A sign-in on a phone that holds what a deleted account left clears it and starts empty, also under the same sign-in account. The words after a stop say what is removed and what is not. Gate 596 | A deletion that stopped before Google's last step (a pop-up that could not open and an older sign-in, or a line that dropped) left him signed in with the backup running: 22 seconds later, or 5 seconds after one lesson, all his progress and his chess.com name were back in the account he had been told was removed. |
| 15 | **What the last player left on this phone is not the next one's.** A phone cleared at sign-out keeps its look and its sound, so it is the same phone while nobody is signed in. What it keeps is one list of two kinds (`KEEP_PHONE`, `KEEP_HIS`): the phone's own, which no account has, and a player's, which his account has too: colours, style, sound, pieces, evaluation bar and graph, board depth, Coach look, and the count of free looks at the Coach. The clearing notes what those were (`ct_left`). A value that is still as noted is nobody's choice: it is not sent, and what the next player's account holds takes its place. As soon as he sets one himself it is his. Of the free looks his account is charged with the ones taken since the clearing; signed out, the phone's whole count holds, so a cleared phone hands nobody three more. The hint choices belong to his lessons and are cleared with his data. | The last player's sound, pieces, bar, graph, depth and Coach look went into the next player's account, and from there to his own phone. His three free looks were charged to the next player for good, on every phone he has. |
| 16 | **One game is one row on every phone, and a row he takes off is gone on all of them.** A game he pasted or played here has the same name in the account whichever phone it came from: its moves and the two players' names, the names as a number, so that the mark of a removed game holds nobody's name (`pasteSyncId`). Of two rows for one game the later one stands, on both phones; the counts of the review made on a phone stay there, and a row with none takes the other's; a text that was read whole takes the place of a half-read one. A row that only gave way on a full list is not a removal. | They were on one phone, and Sign out ended them. The common rule for lists would have shown one game twice, or taken off the other phone what only had no room here. |

## What was tried (23 Dec 2026)

In the no-browser tool (the app itself in node, a stand-in account, no drawing), on the last form of the code (chess.jsx 7599cf18f7d8, bundle e04dd1e55143) unless a line says otherwise:

- Gate 498, every part: 79 of 79 lines green; on the code before (f88cc993) 29 of the 79 are red. Its rule is over all 32 values: two stores that differ in every one, six pairs, the app left
  alone: 2 reads and 1 backup, each new account asked for once, then nothing.
- The four pairs that went round for ever (nine accounts; five and five on two phones; Brilliants that only offered a trade; lesson names from an older build): 2 reads and 1 backup each. On
  the code before, 8 to 11 reads and 7 to 10 backups in 22 seconds, and no end.
- The merge alone, in node: 300 pairs of phones with random changes, some never timed: all at rest after one pull each, none with a value the app would still tidy, no list over eight.
- In Chromium: two of the six pairs of stores (both full, the account changed later; four values that cannot be read), the drill, the Accounts sheet, the emptied box and the welcome, on the
  last form: 23 of 23 lines green. The kept game on the form before it (bundle fcaa91089063; no later change of this job touches a game): nine of ten, and one that did not read a heading
  drawn in capitals, mended since.

## Beside an older app

His other phone may run #556 for days after this one has the new app. Tried with one account and two phones, one on each app, in both orders, four openings each: no error, no loop, and
nothing the new app did is undone. What he can see on the phone with the old app, until it has the new one:

- He sets his own strength here: New game there shows the opponent he had, until that app is opened once more.
- What comes down in the middle of a game there still changes its opponent, its pieces and its evaluation bar. That is the old app's own fault, and this one cannot help it.
- His ticks in Tactics & Strategy made there are not in the account until that phone has the new app. The account's own are left alone.
- After its first opening #556 gives a change no time (AC11), so where both phones changed the same setting, this one's stands.
- What rule 9 merges part by part the old app still takes whole, so a mark or a day of the streak can be missing there. This phone has it, and the account has it back at its next opening.
- An account deleted on this phone is written back by an old app that is still open and signed in, until its sign-in runs out.
- A game reviewed here that the old app has only guessed: its next backup takes the review's counts out of the account, and this phone's next one puts them back (AC21).
- On a shared phone with the old app the last player's settings and free looks still go into the next account. A phone that the old app cleared carries no note of what it left, so the same happens once more there at the first sign-in after it has the new app (AC20).

Not tried: #556 with a change of its own on the way at the same moment. In the tool its first-opening wrap does not take hold; in a browser it does.

## What one change costs

The whole document goes down and up for each change: 234 KB each way for a store of an ordinary size (300 mistakes, 80 Brilliants, 465 reviews, 30 coach games; the play and account reader's
measurement, 23 Dec 2026, on the tree before AC12). Twenty puzzles are about nine megabytes. Since AC11 that is every change and not only the first opening's. For a later job, cheapest first:

1. Send only the values that differ from the copy just read. The pull has both, so it is one test in `syncSave`, and it takes away nearly all of the way up. The stand-in accounts of the gates
   that read a whole backup would have to merge what they are sent, as Firestore does.
2. Wait longer between backups while he is busy (one in 30 seconds instead of one 2.5 seconds after each change), and send at once when the app goes to the back.
3. A small document with the time of the last change, read first; the large one only when another phone has been there.

## His pasted games, and the games he played here (AC16)

Until AC16 they were on one phone only, and `Sign out` with "Remove my data" ended them. They are one more list in the one document now (`ct_pasted`), with what follows.

- **What goes up** (`pasteForSync`): the newest 20 he pasted (`PASTE_ACCT`) and every game he finished here that the list keeps, the last 30 (`HERE_MAX`, RV79). The two are counted apart, so twenty games
  against the computer do not push out a game that cannot be fetched again. Older pasted games stay on the phone they were pasted on; Your games says how many, and so does Sign out before it removes them.
- **Their reviews go with them**, the newest game's first, while they take 200 KB together (`PASTE_REV_ROOM`), about 25 of them. They arrive in the other phone's own store of reviews (`ct_evalcache`),
  so opening the game there needs no engine. A phone that has no review of a game sends back the one the account gave it.
- **Size, measured on his own 40 games** (gate 542): a game takes 2.7 KB, 4.9 at most; its review 7.8 KB. The 50 games and 25 reviews are about 290 KB, and the most they can ever be is 460 KB, of the
  900 KB in all. **Near that limit** the reviews stay on the phone first, because they can be made again; then the oldest game counts, as before; and only then the oldest of these games. His lessons,
  ratings, cards and coach games never give way to them.
- **Traffic.** What has not changed since the account was read is not sent again. It still comes down with every read: a full list makes each change cost up to 290 KB more on the way down. The third
  way above would end that.
- **Beside an older app**: it neither sends them nor takes them, and leaves the account's as they are.
- **The game in progress stays on the phone.** Each phone has its own, and the account could hold only one of them (PL10).
