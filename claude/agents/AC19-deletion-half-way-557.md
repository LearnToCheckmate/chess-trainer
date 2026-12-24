# AC19: a deletion that stops half way puts nothing back into the account (batch 18, #557, seat B2)

Job `a-deletion-that-stops-half-way-puts-nothing-back-into-the-account-2026-12-23`, from the final read's finding ACCOUNT3-1
(`claude/agents/handover-557/account3.md`). Gate 596, story US-R411, rule 14 of `claude/agents/ACCOUNT-MERGE-RULES.md`.
It is built on top of AC15 (the same branch), whose mark on the phone (`ct_docseen`) and whose one writer of the account's
document (`mine` in index.html) it uses.

## What it was

He taps Delete my account. Where Google's confirmation window could not be asked for any reason but the three the code named
(closed, cancelled, another account), the deletion went on all the same. Every document of his was removed, and then the
sign-in account itself could not be removed, because the sign-in was older than the few minutes the service allows. The app
said "Your data was removed ...". He was still signed in, and the backup still ran: the next read found no document and wrote
all his progress and his linked names into a new one. The reader saw it 22 seconds later (he comes back to the app) and
5 seconds after one lesson was marked. The same when the line dropped between the last document and the last step.

Three more saves passed no gate at all, and a fourth door was found while building:

- the count of free Coach looks, sent 1.5 seconds after it changes;
- a hint choice, sent at the tap;
- the first save of a sign-in, when the account has no document;
- opening Friends with no username: the app claims one from his chess.com or Lichess name, which writes that name into the
  directory (`usernames/{name}`) and makes the account's document again (`handle`).

## What is built

1. **A deletion starts only when it can finish** (index.html, `C._deleteAccount`). Google confirms first, as before. When its
   window cannot be asked, the deletion goes on only when the sign-in is under four minutes old (the token's own
   `authTime`; the service's last step accepts a sign-in up to five minutes old). Otherwise nothing is deleted, the answer
   is `ct/unconfirmed`, and the app says: sign out, sign in again, delete within a few minutes.
   THIS IS NOT THE JOB'S FIRST LINE TO THE LETTER. The job says "when the confirmation fails for ANY reason, nothing is
   deleted". Taken to the letter, a player whose browser can never open Google's window (the iPhone app, a browser inside
   another app) could never delete his account at all. The door for a fresh sign-in is what seat B1 and the lead asked for.
2. **From the tap, nothing of this phone's goes to the account.** The app holds every sender (`acctHoldRef`, chess.jsx):
   the backup and its read (`syncPush`, the pull, `syncSave`), his puzzles, the colours and with them the hint choices,
   the free looks, the first save of a sign-in, the automatic username claim, and the flush before a sign-out. The page's
   own lines hold every writer of the account's document (`_holding`: `mine`, `_load`, and now `_handleClaim`).
3. **The hold ends only where his progress is still in the account**: nothing was deleted (no sign-in, the files not in,
   the window closed or impossible), or not all of it (a step refused). Then a read is made at once and the backup goes
   on. Where the account's document is gone (`_docGone`, set by the step that removes it and never taken back) the hold
   lasts as long as the page lives, whatever stopped the rest, through a second try he closes too.
4. **After a reload it is the phone's mark that holds** (`ct_docseen`, AC15's rule 13): the page's own memory is gone with
   the page. The app is told the moment the document goes (`onDocGone`) and marks the phone then, so an app closed before
   the last step answers does not make the document again either. At the next opening he is signed out and told.
5. **A sign-in on a phone that holds what a deleted account left starts empty**, also under the same sign-in account
   (a half-way stop leaves that standing). Before, signing in again put all of it back. The Account sheet says so beside
   the sign-in button. Sign out after a half-way stop, keeping what is on the phone, marks it the same way.
6. **The words say what is removed and what is not** (below).

Also changed, because the hold needed the line anyway: a hint choice is no longer sent at the tap. It goes up with the board
colours' save, behind the read of the account, and a choice made here before the account's copy came stands over it. The
count of free Coach looks waits for the read too. Gate 573's dead-line block was keyed to that count being sent by the app;
it is re-keyed there (the gate puts the one small save in the queue itself).

## The sentences he reads (for his eye)

After a stop with his data gone:

- Google wants a fresh sign-in at the last step: "Your data was removed from your account, but Google needs you to confirm it
  is you before the sign-in account itself can go. Tap Delete my account again and choose your account. This device keeps
  its copy until then."
- the last step failed for another reason: "Your data was removed from your account, but the sign-in account itself could not
  be removed (reason). Check your connection and tap Delete my account again."
- a second try he closes: "Your data is already removed from your account; the sign-in account itself is still there. Tap
  Delete my account again and choose your account."
- a second try Google cannot confirm: "Your data is already removed from your account. Google could not confirm it is you,
  so the sign-in account itself is still there. Sign out, sign in again and tap Delete my account within a few minutes."

With nothing of his progress deleted:

- "Nothing was deleted: Google could not confirm it is you. Sign out, sign in again and tap Delete my account within a few
  minutes."
- "Nothing was deleted: the Google confirmation was closed or a different account was chosen." (as before)
- "Nothing was deleted. Check your connection and tap Delete my account again." (no sign-in, or the sign-in files not in)
- "Could not finish deleting (reason). Your progress is still in your account; what was already removed stays removed. Check
  your connection and tap Delete my account again."

At the next opening after a stop, and after a deletion on another device (one sentence for both, since the page cannot tell
them apart): "Your account's data was deleted, so you are signed out on this device. Open Account to remove what is left on
it." And in the Account sheet: "Your account's data was deleted. What it left on this device is still here. Signing in again
removes it and starts a new, empty account."

## For the seats that add steps to C._deleteAccount (B19's alerts, B16's Sign in with Apple)

- A deletion's own new steps are deletes, not saves: they pass the hold.
- The confirmation stays one awaited call whose result can be held; there is room for one step between "all data steps
  succeeded" and `deleteUser`; the function returns an object a field can be added to.
- A step placed after the `users` step runs with `C._docGone` set: if it throws, the app says his data is removed and the
  sign-in account is not. A step that must never stop a deletion has to catch its own failure.
- Gate 137 (e) hands the function `C, auth, db, provider, reauthenticateWithPopup, deleteUser, doc, collection, where,
  query, getDoc, getDocs, deleteDoc, updateDoc, setDoc, arrayRemove`. Gate 596 hands it those and `getDocFromServer,
  writeBatch, runTransaction, arrayUnion, FieldPath`. Any other name must be asked for with `typeof name==='function'`
  first, or both gates stop on it. The user object the stand-ins give has `uid` and `getIdTokenResult` only.

## Not proven here

His other phone, open and signed in, holds a token the service accepts for up to an hour after the sign-in account is gone.
What that phone has seen it never makes again (AC15, gate 530: its page writes by update, which the service refuses for a
missing document, and its own mark signs it out at the next read). Whether the real service takes any write from that phone in
that hour was not tried; it needs the real service and two phones. To see it: sign in on two phones, delete the account on
one, solve a puzzle on the other within the hour, and look in the Firebase console whether `users/<his id>` exists again.

That the service refuses the last step for a sign-in older than five minutes and accepts one under four is its
documentation, not seen here: Google's sign-in and Firestore are stand-ins in every test of this job.

Not held, because they are new acts of his and each goes to its own document: starting or joining an online game, a friend
request, Quick match and Play nearby. (A game's code is not written to his account's document while the hold is on.) A
username he types himself in Friends after a stop is refused by the page's lines, with the general "could not change" line.

## What was tried

Gate 596's node block (the page's lines alone over the stand-ins, no app): 10 of 10 on this branch; on b18-int's page
(96b3adcc, before this job) 5 of 10 are red (b, c, e, f, g). The blocks with the app are queued for the no-browser tool and
have not run at the time of writing; their numbers go here when they have.
