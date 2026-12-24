# AC17 (batch 18, #557): a phone that could not read the account never writes over it

Job `an-offline-start-never-writes-the-phones-old-copy-over-the-account-2026-12-23`, seat B2, from the final read's findings ACCOUNT2-1 and ACCOUNT2-2
(`claude/agents/handover-557/account2.md`). Gate 573, story US-R388, rules 10 and 11 of `claude/agents/ACCOUNT-MERGE-RULES.md`.

## What was wrong

1. **The cache's answer was taken for the account.** `index.html` read the account with `getDoc`. On a line that carries nothing Firestore refuses that read only while nothing
   waits to go up. With one small save waiting it answers from its cache, with that save's fields and no others. The app saw an account with no progress in it, skipped the merge,
   counted the pull as done, and queued the phone's whole copy with the phone's change times. When the line came back each value replaced the account's.
   Two ways in. (a) The app opens on a line that is on and carries nothing: the board colours were saved 0.8 s after sign-in, and the count of free Coach looks 1.5 s after it.
   (b) The app is open, the line drops, he changes the board colours or solves a puzzle, and then anything that starts a backup.
2. **What the account keeps beside his progress was read once.** The board colours, the hint choices, the free looks and his puzzles (solved puzzles, XP, counts) were taken in by
   the read at sign-in, which is never made again when it fails. After a start on a dead line the pull came through later and merged his progress, and then this phone's colours and
   its puzzles' XP and counts went up over the account's, unmerged.
3. **An open second phone wrote its older puzzles over the account's.** A pull took only the puzzle streak from the account. When that changed the streak here, this phone's
   puzzles were saved: its own XP and counts over the account's, and an empty list of solved puzzles in place of the account's list (in a merge an empty map replaces the whole map).
   Seen in the gate on the code before: the other phone's 60 XP and its one solved puzzle were 0 and none after this phone's next backup.
4. **A full phone lost a signed-in player's progress.** The store's wrap threw before the change was timed, counted or sent, the backup read only the store, the message told
   him to sign in, and Sign out with "Remove my data" cleared the phone as if all of it were in the account.

## What was changed

- `index.html`, `_load`: `getDocFromServer`, and any answer marked `fromCache` is thrown as `unavailable`. An answer that did not come from the server is a failed read; the app's
  pull already holds every save after a failed read and asks again (20 s, 40 s, up to 5 minutes; at once when the connection comes back, when he comes back to the app, or at a
  touch 20 s after the last try).
- `chess.jsx`: the board colours' save waits for the pull, as the puzzles' save did. The pull takes in what sign-in takes in when sign-in's read failed (`cloudTopIn`; colours he
  changed on this phone since he was signed in stand), and his puzzles at every read (`pzIn`: solved puzzles joined id by id, XP and counts the larger of the two). The puzzles go
  up as they are at the moment they go, and an empty list is left out (`pzForSync`).
- `chess.jsx`: a synced value the store refuses is kept beside it (`syncUnkept`), with its change time, counted and sent; the pull and the backup read through `syncGet`; every
  pull offers it to the store again. The warning says, to a signed-in player: "This device is out of storage space, so nothing new is being saved on it. Your progress still goes to
  your account. Free some space to save here again." A backup that fails while the store is full says that the newest progress is only held while the app stays open.

## What was tried

**The SDK's own code** (firebase 10.12.2, the file the app loads, read on 24 Dec 2026). `readDocumentViaSnapshotListener`: a document that is not in the cache and a snapshot
from the cache is refused ("Failed to get document because the client is offline."); one that is in the cache is refused only when the caller asked for the server
(`getDocFromServer`), otherwise it is the answer. `parseObject`: an empty object inside a merge is put on the field mask by its own path, so it replaces the map that was there.
The gate's stand-in store is a model of exactly these, and its lines (i) hold it to them.

**The reader's run in node** (`fs-offline.js`, the SDK against a closed port): nothing waiting, refused `unavailable`; one save waiting, `exists true, fromCache true`, the save's
fields only.

**Gate 573 in the no-browser tool** (jsdom, logic only, index.html's own two lines over the model; not evidence of anything a screen shows). On the code before (c3d44714, bundle
2e80928a3827): 26 of 43 lines green, the 17 red ones being the four faults above. On the mended code before the merge of 9449fbed (bundle 5f2fb6eb6e24): 43 of 43. Each of the four
breaks of the pairs file, and a fifth by hand (the pull does not take in the account's colours when sign-in's read failed: 1 red, TC-AC17i), turned the lines it should red.
Gate 498, every part, on the mended code: 79 of 79.

**In a browser:** not run yet when this page was first committed (the runs stood in the line); what they showed is under "In a browser" at the end of this page once it is there.

## What is not covered, and what was found beside it

- **XP is one number.** Between two phones it is the larger of the two. Two phones that both earned XP while apart keep only the larger sum, and a puzzle save that was already
  in the queue when the line dropped still goes up as it was. Making XP add up needs a count for each phone, or a sum kept by the server. Not in this job.
- **Hint choices go up at the tap** (`setHintFor`), without waiting for the pull: this phone's other hint choices go with the one he changed. They are not progress, and after this
  job a waiting save can no longer spoil a read.
- **The count of free Coach looks goes up 1.5 s after sign-in**, without waiting for the pull. The account only lets it grow, so a smaller count is refused by the rules. Gate 573
  uses it as the one small save that waits on a dead line.
- **Board colours changed with no connection and the app closed before it came back are not sent.** The store's queue lives in the page; the next opening takes the account's.
  Unchanged by this job.
- **On a full phone the app's own reads of the store see the old value** for as long as the store refuses the new one (the list of puzzles shown, for one). The account gets the
  new value; the phone has it again from the account once there is room.
- **The reader's ACCOUNT2-3 and ACCOUNT2-4** (opening training and the review depth picked for each game are merged as one value each) are P2 and are not in this job.
- **Firebase Auth on a dead line** is not run by the gate: its stand-in hands over the kept user. The SDK's `reloadAndSetCurrentUserOrClear` keeps the user when the reload fails
  with `auth/network-request-failed` (read, 24 Dec 2026).
- Safari, and an older app on the other phone, are not driven.
