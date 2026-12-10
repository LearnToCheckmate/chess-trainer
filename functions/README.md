# functions

Cloud Functions for the feedback relay and the board scan (`scanBoard`).

Runtime: Node.js 22 (`engines.node` in `package.json`). Node.js 20 was decommissioned by Google on 2026-10-30 and a
deploy on it stops with "Runtime Node.js 20 was decommissioned". Node.js 22 is deprecated on 2027-04-30 (decommissioned
2028-10-31), so before April 2027 move `engines.node` to 24 and check that gate 126 is still green.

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
