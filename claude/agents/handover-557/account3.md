# account3: what a signed-in player's data passes through (reader's report, batch 18, tree b18-int c3d44714, chess.jsx md5 ed7141152727, bundle int/t-c3d44714.js md5 b9fbddbd7caf)

STARTED 24 Dec 03:06Z. Written as I go; what stands under "IN PROGRESS" at the end is not finished.
TRIED = run in node: the app itself in the no-browser tool (jsdom, a stand-in account: w-account3/stub.js), or the app's own functions cut out of chess.jsx. REASONED = the lines and the input.
Nothing here was seen in a browser, and nothing touched a real Firebase project.
Scripts and outputs: readers/w-account3 (the tree's files copied there: t/ to read, wt/ for the harness; the repository is not touched).
Line numbers are chess.jsx / index.html / firestore.rules at c3d44714.

## 1. Findings, worst first

ACCOUNT3-1 | older (#550 SEC-13), made ordinary by AC11 (every change is sent) | P1 | "Delete account" that stops half way puts his progress back in the account, after saying it was removed.
 What he sees: "Your data was removed, but Google needs you to confirm it is you before the sign-in account itself can go. Tap Delete my account again and choose your account."
 He is still signed in, and the backup is still running: the next time he comes back to the app (20 s or more after the last read), or at his next change, the pull finds no document
 and syncSave writes everything this phone holds into a new one (chess.jsx 8712 "so a fresh cloud doc gets seeded", 8586 on).
 Route: index.html 579 to 580: when Google's confirmation window cannot open (any error but the three named: a blocked pop-up, a browser inside another app) the deletion GOES ON; every
 document is removed (584 to 603), then deleteUser answers auth/requires-recent-login for a sign-in older than a few minutes (605) and the app prints the sentence above (chess.jsx 11473).
 The same after "Could not finish deleting (...) ... anything already removed stays removed" when the line drops between the last document and deleteUser.
 TRIED (d1.js, d1.out; the app in the no-browser tool, the stand-in's deleteAccount removes the document and answers requires-recent-login):
   right after: the account none. 6 s later, nothing touched: none.
   B  a focus event 22 s after the last read: the account EXISTS again: 21 values of progress, his chess.com name, his lessons.
   C  one lesson marked here instead: 5 s later the account EXISTS: 21 values, both lessons.
   control (deleteUser succeeds): the account stays deleted, the phone is cleared.
 If he stops there (he was told the data was removed), his progress and his linked names stay in an account he believes is empty. If he taps again and Google confirms, it is removed again.
 The second way to the same end, REASONED and not proven (PA left it "not settled"): his other phone, open and signed in, holds a token that Firestore accepts for up to an hour after the
 account is gone; its next change or return to the app does the same write (rules 34: create needs only his uid), and that document then belongs to no account and nothing ever removes it.
 Mend, smallest first: (1) index.html 580: when the confirmation fails for ANY reason, stop before the first delete ("Nothing was deleted: Google could not confirm it is you ...");
 (2) chess.jsx doDeleteAccount (11466): hold every save from the tap until the reload: syncPulledRef false, the waiting backup cancelled, and a mark that the pull's
 syncSave, the puzzles' save (11437) and the colours' save (11424) read, so a deletion that stopped half way writes nothing back.
   The bridge's own code, a store in memory (f2.js, f2.out: index.html's two scripts run as they are): with the window answering auth/popup-blocked or
   auth/operation-not-supported-in-this-environment and deleteUser answering requires-recent-login, users/{uid}, his username and his friendship are gone, the call rejects, he is still signed in.
   With the window closed by him: nothing is touched (the three named codes hold).

ACCOUNT3-2 | AC10 with SYN-06 (the keep list is AC10's and AC13's; the merge rule is older) | P2 | On a shared phone the last player's settings go into the next player's account, and from there to his own phone.
 "Remove my data" keeps the device's settings (956 CT_WIPE_KEEP) and takes their change times (ct_syncmeta is wiped). Six of the kept are synced values: sound, piece set, eval bar,
 eval graph, board depth, Coach look. With no time on either side the merge keeps this phone's value (1150 "the old rule": the longer text, this phone's on a tie) and syncSave sends it.
 TRIED (k1.js, k1.out; the app in the no-browser tool): player 1 left sound off, Merida pieces, the eval bar hidden, the graph off, depth on, Coach look "card". Player 2 signs in; he has
 never changed a setting. After the pull his ACCOUNT holds all six of player 1's, with no time; his own phone (defaults, never changed) takes all six at its next opening: the sound is off
 and the eval bar is gone on a phone nobody touched. Where he had set one himself (sound and pieces, timed) his own stand on both phones, and the other four are still player 1's.
 The same for one player is right (his iPad's look follows his account); for two players it is one player's choices shown to the other.
 Mend: in syncMerge a SYNC_LOOK value with no change time on this phone gives way to whatever the account holds for it (one more term in lEmpty, 1126); a fresh account (no value) still takes the phone's look.

ACCOUNT3-3 | ON4 makes the route ordinary (the accept is older) | P2 | Two friends who add each other are each other's friend twice.
 Each types the other's @username and taps Add (both get "Request sent"), each then sees the other's request under Requests and taps Accept. The second Accept makes a second
 friendship: _friendAccept (index.html 505 to 511) adds a document without looking for one, _friendRequest (488 to 495) looks for his own request and a friendship but not for the
 other's request, and the sheet lists one row a document (chess.jsx 17669). firestore.rules 175 to 181 allows it: the request exists, is pending and is addressed to him.
 TRIED (f1.js, f1.out; index.html's own bridge on a store in memory, no rules applied): after both Accepts, Kunal's friends: Peter, Peter; Peter's: Kunal, Kunal; two friends documents.
 One Remove leaves the other row. After the first Accept the other still sees "Kunal - Accept / Decline" though they are friends already. Control, one request and one Accept: one row each, and a second Add answers "You are already friends".
 Mend: _friendAccept, when a friendship with req.from exists, only removes the request; _friendRequest, when the other's request is waiting, accepts it instead of sending one.

## IN PROGRESS
