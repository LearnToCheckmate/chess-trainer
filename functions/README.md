# functions

Cloud Functions for the feedback relay and the board scan (`scanBoard`).

Runtime: Node.js 22 (`engines.node` in `package.json`). Node.js 20 was decommissioned by Google on 2026-10-30 and a
deploy on it stops with "Runtime Node.js 20 was decommissioned". Node.js 22 is deprecated on 2027-04-30 (decommissioned
2028-10-31), so before April 2027 move `engines.node` to 24 and check that gate 126 is still green.

## Gemini serves the owner's account only (scanBoard, askWhy) - batch 18 SC4

jobs/gemini-serves-the-owners-account-only-2026-12-23 (his answers 281 A and 292 A, 23 Dec 2026). Google's terms do not allow Gemini in an
app that people under 18 are likely to use, so the two functions that call it answer ONE account: the one whose own document `users/{uid}`
carries `dev: true` (set by hand in the Firebase console; `firestore.rules` refuses every client write of it). Every other account is
refused in one plain sentence before anything is read, counted or sent (`isOwner` in `index.js`; gate 569). The app draws the scan buttons
and Ask why for that account alone.

- Deploy: `firebase deploy --only functions:scanBoard`. Until that deploy the live function still answers every signed-in account.
- `askWhy` is NOT deployed and has no deploy step: it moves to Claude for players who say they are 18 or older (job SC7), and nothing for
  Ask why goes into the deploy steps before that is built and his key exists. If it is live, delete it.
- His steps for the console sitting: `claude/agents/sc4/his-steps.md`.

## Server reviews (reviewQueue, reviewStop, reviewRun) - NOT LIVE

#555 B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22. A Pro player can send a long
game review to the server, close the app, and get a "Your review is ready" notification. Off until Kunal agrees the costs and the daily
cap (claude/agents/555-long-reviews-server-cost.md) and switches it on. Files:

- `reviewjob.js` - who may start one (signed in, Pro, switched on, under the daily cap), resuming, stopping, and one leg of a run.
- `review-run.js` - one review, in the order the app's importGame runs it, for one engine.
- `review-core.gen.js` - GENERATED from chess.jsx by `node functions/gen-review-core.js`; never edit it by hand. It is the app's own
  search pieces and grader, so a server review gives the app's numbers and grades (gate 996, TC-R555sr1-sr3).
- `sfnode.js` - the app's own Stockfish (`stockfish-18-lite-single.js` and `.wasm`) run in Node.

To deploy (Kunal, after his OK on cost and cap):

1. `node functions/gen-review-core.js --check` (must say OK).
2. Copy the engine in beside the functions (it is not committed twice): `cp stockfish-18-lite-single.js stockfish-18-lite-single.wasm functions/`.
3. `firebase deploy --only functions:reviewQueue,functions:reviewStop,functions:reviewRun` and set the parameter `SERVER_REVIEW` to `on`
   when asked (anything else is off: nothing is queued and a queued job is stopped).
4. Firestore: the rules for `reviewJobs` and `pushTokens` are in firestore.rules; `reviewJobs` needs the composite index (uid, key) the
   console offers on the first call.
5. Notifications: a Web Push certificate (VAPID key) from the Firebase console's Cloud Messaging page goes into index.html's
   `CT_VAPID_KEY`; the app asks for permission only when the player picks the server review.
6. In the app, the server choice shows only with the switch on (chess.jsx `SRV_REVIEW_DEFAULT`, false) and for Pro.
7. **Before switching it on, in the Google Cloud console (his q35 A, 12:55pm EST Thu 10 Dec 2026 - Kunal does these himself after the landing):**
   - **A budget alert of $10 a month:** Billing > Budgets & alerts > Create budget, scoped to this project, amount $10 per month, with the
     default alerts at 50%, 90% and 100% emailed to him. A budget alert warns; it does not stop spending (the caps below and `maxInstances`
     do that).
   - **A Firestore TTL policy on `reviewJobs`, field `expireAt`:** Firestore > Time-to-live > Create policy, collection group `reviewJobs`,
     timestamp field `expireAt`. `functions/reviewjob.js` sets `expireAt` to the job's last change + 30 days (`JOB_TTL_MS`) when it
     finishes, is stopped or fails, and clears it (null) when a job is queued again, so a running review is never deleted. Firestore
     deletes an expired document within about a day of `expireAt`; jobs written before the policy are covered as soon as they finish.
8. The caps, built (his q33 A): 10 server reviews started per account a day (`REVIEW_PER_DAY`), at most 3 of them at Deepest
   (`REVIEW_DEEPEST_PER_DAY`, its own counter `<uid>_review_deepest` in `_limits`; a refused Deepest costs none of the ten); at most 6 legs
   of 8 minutes per review; games over 400 half-moves refused; `maxInstances: 10` on `reviewRun`. Gate 356 TC-R555sr4, sr10 and sr11.
