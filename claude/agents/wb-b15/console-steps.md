# What a deleted account leaves behind: one name in the deploy command, and the list for an account you delete by hand

Behind your answer 302 A of 23 Dec 2026: a deleted account leaves nothing behind. Job: jobs/what-a-deleted-account-leaves-behind-goes-by-itself-2026-12-24 (AC23, batch 18, #557).
It was to be Firebase's tool "Delete User Data". Google shuts the service that tool is installed with on 31 March 2027, so the app does it itself, with a small function of our
own: `accountLeftovers`. Do not install that tool. If it is installed already, take it out before that day.

## At the one sitting (OP16), about three minutes

0. First, once in the sitting: `firebase --version` must say 14.26.0 or newer, the first that knows Node 24, on which our functions run (it was Node 22). An older one:
   `npm install -g firebase-tools`.
1. In the folder of the code: `firebase deploy --only functions:accountLeftovers,functions:nightly`. If you deploy other functions in the same sitting, put the two names behind
   theirs, after a comma. If it asks for the value of a secret that is not in use, type none, Enter. The second one, `nightly`, works by itself once a day: it takes the name and
   the area of a player who never comes back out of Play nearby after 14 days, and the daily counts of past days. It costs nothing (one short run a night), and nothing in the app waits for it. If the tool asks whether it may switch on Cloud Scheduler
   for it, the answer is yes.
2. Try it with a test account. In the app sign in with it. In the Firebase console: Authentication, copy its User UID; Firestore Database, `_limits`, add a document whose ID is that UID with
   `_ask` behind it, with any one field (not named `day`: a count of the same day stays until the night after). In the app: Account, Delete account. "Your account and its data are deleted." is right, and the document in `_limits` is gone. If the app says "Your
   account and your progress are deleted.", the function did not answer: Firebase console, Functions, accountLeftovers, Logs.
3. Nothing to tell the run. The lines on the privacy page and on the page Delete account are true before this and after it.

In the same sitting, about five minutes: **the notes players send** (HM27, your answer A to question 327). The five steps are in `functions/README.md`, "The notes players send", and stand there alone:
the place for the pictures (Storage, Get started, if it is not there yet), the rules `firebase deploy --only firestore:rules,storage`, the functions `sendNote` and `notePicture` in one command with the
two above, one try from a phone where nobody is signed in, and one look at the log. From then on players see Report a problem, without a new version of the app, and you read the notes under menu, Feedback.

## An account you delete by hand, when somebody writes and cannot sign in

He writes from the email address of the account; the page promises 30 days. In the Firebase console, in this order. What is not there needs nothing.

1. Authentication, Users: search the address, copy the User UID (UID below), and in the three dots tap Disable account, so that none of his phones writes anything back meanwhile.
2. If he pays for Pro: in Stripe, his customer, cancel the subscription first. Nobody is charged for a deleted account.
3. Firestore Database, `users`, the document UID: note the codes in its field `games`. Do not delete it yet; the codes stand nowhere else.
4. For each code, `games`, that document: in `w` or `b`, whichever has his UID, set `name` to Deleted player and empty `uid` and `photo`; in `chat` remove the entries with his UID; under it, in
   `call`, delete `signal` and `here_UID`. A game whose `status` is waiting is deleted whole.
5. Delete the document UID in `mm`, `nearby`, `pushTokens` and `ownerGrants`, and in `customers` (Delete document takes along what lies under it).
6. In `_limits` delete `UID`, `UID_scan`, `UID_ask`, `UID_alerts`, `UID_asks`, `UID_streak`, `UID_review` and `UID_review_deepest`.
7. With the filter: `friendReqs` where `from` is UID and where `to` is UID, `friends` where `users` contains UID, `usernames` where `uid` is UID, `blocks` where `by` is UID, `feedback` where `uid` is UID: delete them.
   In Storage delete the folder `feedback/UID`: the pictures that went with his notes.
   `tournaments` where `host` is UID: delete them; in the others take his entry out of `players`.
8. `users`, the document UID: delete it now. A phone of his that opens the app after this signs itself out.
9. Authentication, his account, the three dots: Delete account. Last, because the address leads to the UID only while it is there.
10. Answer him that it is done.

What stays, as the page says: the moves and results of his games (with "Deleted player"), reports about him, and what Stripe must keep by law.

Read on 24 Dec 2026: firebase.google.com/docs/extensions/faq-and-troubleshooting (the shutdown), firebase.google.com/docs/firestore/using-console (deleting a document takes along what lies
under it), both through the search tool.
