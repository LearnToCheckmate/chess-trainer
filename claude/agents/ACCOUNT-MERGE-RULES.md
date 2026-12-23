# The account: how two phones agree (AC12 and AC13, batch 18, #557)

Read this before you change anything that is stored in the account. The same nine rules stand at the top of the merge code (chess.jsx, search "THE RULES OF THE ACCOUNT"); gate 498 holds the
app to them, gates 441 and 473 hold the privacy page and signing out. Change a rule in all of these places together.

## How it runs

The values in `SYNC_KEYS` live in the phone's store and, for a signed-in player, in his account too: one document, `users/{uid}.ctProgress`, one text for each value, and `ct_syncmeta` with the
time of each value's last change and, for the lists, of each card or account added and removed. 2.5 seconds after a change the account's copy is read, merged with the phone's, stored on the
phone, and sent back. The same happens at every opening and when he comes back to the app after 20 seconds or more. If the read fails it is tried again after 20 seconds, then 40, up to 5
minutes, and at once when the connection comes back.

## The rules, and what went wrong without each

| | rule | without it |
|---|---|---|
| 1 | **A change is what he or the app does on this phone.** It gets a time and is sent. What a pull brings, and the fetches and removals it starts, get neither. Nor do the background pass's estimates, which the account does not keep. | The pull's own work asked for the next push. |
| 2 | **What arrives is put in the form this app writes**, before it is merged and again after (`syncForm`). | An old lesson name in the account ("Sicilian: Dragon", renamed in #550) was renamed on the phone, sent as a change, and pulled back, without end. Two missed Brilliants that only offered a trade did the same. |
| 3 | **Never more than eight followed accounts** (`acctsCut`). The merged list is cut before anything is worked out from it. First stay the names in his own two boxes, then every account he has not marked as someone else's, then the ones followed last. What goes is marked as removed at the time it was followed, so both phones have the same eight, and following it again brings it back. | Nine accounts put each other out for ever; each turn deleted an account's stored games and fetched them again. |
| 4 | **A value taken away is a change like any other**: an empty text with a time. The later change stands. A synced key is never taken out of the store. | He set his own strength, and two seconds into the game the opponent was Rosa again. |
| 5 | **A list that empties is a removal.** What could not be read at the start (HM12) is set aside, and its time with it, so the account's copy counts. | Brilliants he dropped came back; and a coach plan that could not be read was replaced in the account by an empty one. |
| 6 | **His level and opponent are not the game's.** A pull changes what he set (`ct_elo`, `ct_bot`); a game, on the board or kept, has its own (`gameLvl`, and the kept record). The welcome's answer on a new phone is a guess with no time: the level in the account stands over it. | A game against Rosa 900 became one against Viktor 2350; going back to a kept game wrote 900 over the 1250 he had reached. |
| 7 | **What is on the screen in front of him waits** (`syncFrontRef`): the board settings while he is at a board, a list while its sheet is open. The account has the merged copy at once. The phone takes it when he leaves that screen by any way, comes back to the app, or opens it again. | The evaluation bar came or went and the board jumped; a row moved under his finger. |
| 8 | **At most four backups start with nobody touching the app**, whatever asks for them. The next one waits for a touch, and goes up at the next opening in any case. | This one is for the loop nobody has found yet. |
| 9 | **What he has earned is never lost by a merge.** Ticks, finished lessons and achievements are unions. Signing out with "Remove my data" sends what is still waiting first, and asks him if it cannot. | A tick or a lesson from the last seconds, or from a day offline, was gone for good. |

@TRIES@
## What one change costs

The whole document goes down and up for each change: 234 KB each way for a store of an ordinary size (300 mistakes, 80 Brilliants, 465 reviews, 30 coach games; the play and account reader's
measurement, 23 Dec 2026, on the tree before AC12). Twenty puzzles are about nine megabytes. Since AC11 that is every change and not only the first opening's. For a later job, cheapest first:

1. Send only the values that differ from the copy just read. The pull has both, so it is one test in `syncSave`, and it takes away nearly all of the way up. The stand-in accounts of the gates
   that read a whole backup would have to merge what they are sent, as Firestore does.
2. Wait longer between backups while he is busy (one in 30 seconds instead of one 2.5 seconds after each change), and send at once when the app goes to the back.
3. A small document with the time of the last change, read first; the large one only when another phone has been there.
