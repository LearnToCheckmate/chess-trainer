# functions

Cloud Functions for the feedback relay and Ask why. The board scan (`scanBoard`) is still here and no longer called: see below.

Runtime: Node.js 24 (`engines.node` in `package.json`), since batch 18 AC24, jobs/the-server-part-runs-on-node-24-2026-12-24; it was 22. Google looks after
Node 24 until 30 April 2028 and takes a deploy with it until 31 October 2028. For Node 22 the two days are 30 April and 31 October 2027, and Node 20 is gone since 30 October
2026: a deploy on it stops with "Runtime Node.js 20 was decommissioned". (The days as Google's own deploy tool has them, firebase-tools 16.0.1.) So before April 2028 name the next
one here and in `package.json`, and run the tests that run our functions under it first: gates 27, 126, 131, 348, 356, 358, 424, 447, 534, 569, 571, 582, 583, 596, 617 and 628, their
parts without a browser, and gate 357. The function kit stays at version 5 (`firebase-functions`); only the runtime changed.

Tried on 24 Dec 2026 under Node 24.22.3 and, beside it, Node 22.23.5, on the build machine, no live service: those tests give the same lines under both, all green, and the first step of a deploy, the
function kit reading `index.js` with the real packages (firebase-functions 5.1.1, firebase-admin 12.7.0), gives the same list of our ten functions, byte for byte. (Once more that evening under Node 24, with `nightly`: eleven, `nightly` with its time of day. And with the notes, under both: fourteen,
the same byte for byte.) What nobody has tried is
the deploy itself: that is his.

## Before any deploy

1. `firebase --version` must say 14.26.0 or newer: the first that knows Node 24. An older one: `npm install -g firebase-tools` (the newest asks for Node 22 or newer on the computer
   itself: `node --version`).
2. `firebase functions:list` shows what stands on the server, and in its last column on which Node.
3. A deploy with `--only` moves the functions it names and no other. So each of ours changes to Node 24 with the deploy that names it:

| function | on the server, by our records, 24 Dec 2026 | in the one console sitting (OP16) |
|---|---|---|
| `scanBoard` | yes, on Node 22: he deployed it in November 2026 | is deleted, so it needs no move (the next part) |
| `askWhy` | no. If the list shows one, it is the old one that asks Gemini | goes up on Node 24, in place of an old one: `claude/agents/sc7/his-steps.md` |
| `accountLeftovers` | no | goes up on Node 24: `claude/agents/wb-b15/console-steps.md` |
| `nightly` | no | goes up on Node 24 in the same command as `accountLeftovers`. One short run a night, 0 dollars a month; the app works without it, and what is past its time then goes later (its own part, below) |
| `sendNote`, `notePicture` | no | go up on Node 24 with the steps under The notes players send, below. From that day players see Report a problem, without a new version of the app |
| `alertGame`, `alertRequest`, `alertStreak`, `alertNote` | no | go up on Node 24 with the steps under Alerts, below |
| `reviewQueue`, `reviewStop`, `reviewRun` | no | wait until he agrees to the costs and the daily cap; they go up on Node 24 then |
| `feedbackRelay` | not known. The app calls it at no address (`LOG_ENDPOINT` in chess.jsx is empty) | waits: no command names it. If the list shows it, it keeps its old Node until its next change, and nobody misses it meanwhile |

## scanBoard: nothing calls it any more - batch 18 SC5

Since jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23 the app reads a photo of a board on the phone (`board-reader-1.js`), for
everybody, and holds no call to this function. What is left to do:

1. Kunal deletes the deployed one at the console sitting: `firebase functions:delete scanBoard --region us-central1`. Until then the function that is
   live today still answers every signed-in account that calls it past the app. (Steps: `claude/agents/sc4/his-steps.md`.)
2. The key goes with it, nothing else uses it: `firebase functions:secrets:destroy GEMINI_API_KEY`.
3. The next build then takes `scanBoard`, `fen.js`, its half of gates 126 and 569, and the last Gemini line of the privacy page out of the tree.

## Gemini serves the owner's account only (scanBoard) - batch 18 SC4

jobs/gemini-serves-the-owners-account-only-2026-12-23 (his answers 281 A and 292 A, 23 Dec 2026). Google's terms do not allow Gemini in an
app that people under 18 are likely to use, so the function that calls it answers ONE account: the one whose own document `users/{uid}`
carries `dev: true` (set by hand in the Firebase console; `firestore.rules` refuses every client write of it). Every other account is
refused in one plain sentence before anything is read, counted or sent (`isOwner` in `index.js`; gate 569). (`askWhy` was the second function
that called Gemini. It asks Claude now: the next part.)

- It need not be deployed for this: delete the live one instead (above).

## What a deleted account leaves behind (accountLeftovers) - NOT LIVE - batch 18 AC23

jobs/what-a-deleted-account-leaves-behind-goes-by-itself-2026-12-24, behind his answer 302 A of 23 Dec 2026. The app's own Delete account removes every document
a player may write himself. This small function removes the rest, for the player who is signed in and nobody else: `customers/{his ID}` with everything
under it, `ownerGrants/{his ID}` and each of his daily counts in `_limits` but the one of that very day (the next part). It takes the place of Firebase's tool "Delete User Data": Google shuts the service
such tools are installed and changed with on 31 March 2027, and the paths written for it missed five of the counts. Files:

- `leftovers.js` - who may call it and when, and **the one list of the counts** (`COUNTS`). A new counter gets its document's name from `countOf("<its name>", uid)`
  and its ending on that list, nowhere else: gate 617 is red until it has. An ending stays on the list when its counter leaves the code.
- `index.js` `accountLeftovers` - the wiring to Firestore.
- In the app: `C._leftovers` and `C._deleteAccount` (index.html). It is asked after every step of the app's own and before the sign-in account goes, and is
  waited for ten seconds at the most. Where it is not deployed or does not answer, the deletion goes on as before, and the app says "Your account and your progress
  are deleted." instead of "Your account and its data are deleted.".
- It answers only once `users/{his ID}` is gone, and leaves the counts of the day itself. Otherwise anybody could set his own daily limits back to nothing by
  calling it.
- It also takes him out of games and tournaments that stand in other players' names (the final read's AO-14, batch 18): wherever his ID still is in a seat or in a list of players. In a
  tournament that runs or is over his place stays, as "Deleted player", because the others' table is made from it (PL19); from one that has not started he goes. The app does
  that first, with a player's rights; a changed app of another player could make it refuse for good. The other player keeps the game, with "Deleted player" in the seat. Where the function
  is not deployed the app says how many are left.
- Stripe's own customer is not touched. `delete-account.html` and `privacy.html` say what stays and for how long; their lines are true before and after the deploy.

To deploy (Kunal, in the one console sitting, OP16): `firebase deploy --only functions:accountLeftovers,functions:nightly` (the next part says what the second one is), or
the two names behind the others of the sitting's command, after a comma. How to try it, and what to remove by hand when somebody asks by email:
`claude/agents/wb-b15/console-steps.md`.

## What goes by itself once a day (nightly) - NOT LIVE - batch 18, the final read

At half past eight UTC, in the same command as `accountLeftovers`, above. Four things:

- **Play nearby.** Who turns it on stands there for 14 days. After that the app shows him to nobody, and his own phone removes his name and his area the next
  time he opens the app. Of a player who never comes back only our server may remove them (`firestore.rules`): every entry older than 14 days goes
  (`NEARBY_DAYS`, the same number as `NEARBY_MS` in chess.jsx; gate 518 holds the two together).
- **The daily counts** in `_limits`. A count is of one day: its document holds that day and the number (`underLimit`), and it is gone within three days,
  whether or not the account still stands. So `accountLeftovers` leaves the count of the day itself: a changed app could otherwise delete what it has here, make
  it again and begin the day's limits anew (gate 617). The twenty questions of Ask why are counted by person and not by account: under a code made from the
  number of the Google or Apple account behind the sign-in (`personOf`, `leftovers.js`), because an account that is deleted and made again gets a new ID.
- **The notes players send**, twelve months old, with their pictures, and the day's book of who sent how many (`notes.js`, HM27: the next part).
- **Tournaments nobody started** (PL19). The app shows one that waits for players for a day; two days after it was made it goes. One that was started stays, with its table.

**What it costs: 0 dollars a month.** It is one short run a night, 30 a month, of two million free ones. It reads and removes only what is past its time, and 50,000 readings
and 20,000 removals a day are free; past that, 100,000 old entries cost about 4 cents. Its clock is Google's Cloud Scheduler (if the tool asks whether it may switch that on, the
answer is yes): three such clocks are free for each billing account, `alertStreak` has the other one, and a fourth would be 10 cents a month. (Google's price pages for Cloud Run,
Firestore and Cloud Scheduler, read 24 Dec 2026.)

**The app works without it.** Nothing in the app waits for it and nobody sees a difference; what is past its time only goes later. An old entry in Play nearby is shown to nobody after 14 days and
goes when its player next opens the app, signs out or deletes his account. A past day's number holds nobody back and goes when he deletes his account.

**It goes up together with `accountLeftovers` and `sendNote`, not after them.** The first leaves the numbers of the day itself, and the privacy page says that those go within three days; the pages also say
that a note goes after twelve months. `nightly` is what does both. While neither is up, the page's next sentence holds ("If the server does not answer, they stay until you write to us."). Once it is up, `privacy.html` can also say that Play nearby
ends by itself after 14 days: today it promises only what is so without it.

## Tournaments need no function of ours - NOT LIVE until the rules are published - batch 18 PL19

jobs/a-tournament-that-works-2026-12-24 (his answer to question 338, 24 Dec 2026: "Build them now, one kind: everybody plays everybody."). The server's half is `firestore.rules` alone, the part
`tournaments` and the words about a tournament's game in `games`. They go up with the sitting's own line, `firebase deploy --only firestore:rules`, after the app has landed. Until then the app says
"Tournaments open soon." and writes nothing; it asks the database each time the page opens (`_open/tournaments`, which only the new rules answer), so nothing has to land a second time.

Why no function: who meets whom follows from the closed list of players, by the same sums in the app and in the rules, so there is nothing for a server to draw. A result is a copy of what stands in the
game, and the rules look at that game before they take it. The next round opens with the last result, written by whichever player's phone is there. Gate 634 plays whole tournaments on the rules.
Three functions know of them and are not needed for them: `accountLeftovers`, `nightly` (above) and `alertGame` ("Your tournament game is ready", below).

What a tournament of eight costs, 28 games, counted by gate 634: 382 readings and 165 writings on the eight phones together, without the moves, and 112 readings by the rules. A day's free allowance is
50,000 readings and 20,000 writings.

## The notes players send (sendNote, notePicture) - NOT LIVE - batch 18 HM26 and HM27

jobs/a-player-reports-a-problem-2026-12-24 and jobs/his-list-of-the-players-notes-2026-12-24 (his answer A to question 327, 24 Dec 2026). A player taps Report a problem, writes a few
words, and they arrive in the app under his own account: menu, Feedback. Files:

- `note-shape.json` - what a note is: twelve fields, their lengths, the picture's sizes. The app and the function are held to it by gates 627 and 628.
- `notes.js` - what is taken and what is refused, how many, what his list is handed, and when a note goes. No Firebase in it, so gate 628 runs it in plain Node.
- `index.js` - `sendNote`: every note comes through it, from players who are signed in and from players who are not. It takes the account from the sign-in and never from the note, writes the note into
  Firestore (`feedback`) and the picture into Storage (`feedback/`), and answers the same note twice with the same yes. Asked `{ask: "on"}` it says `{on: true}`: the app asks once a day, and players see
  the button only once this has been answered. So the function is the switch: deployed is on, deleted is off (their buttons go within three days).
- `notePicture`: one picture for his list. Storage itself lets nobody read or write (`storage.rules`), and `firestore.rules` lets his account alone read a note and set it to done: the one whose
  `users/{uid}` carries `dev: true`, as for his other tools.
- `alertNote`: "A player sent a note", to his phone, one an hour at most. It goes up with the other alerts.
- `nightly` removes a note and its picture after twelve months; `accountLeftovers` removes them with a deleted account.

How many: five a day for one player, five for one device that is not signed in, twenty for one internet address, two hundred an hour from everybody (a hundred and fifty of them not signed in, so that a
stranger cannot shut the door on players with an account). The numbers are at the top of `notes.js`. To count, a device's address and its browser's line are made into a code with a secret of that day; we
write the address itself nowhere, and the codes are thrown away the next morning at the latest. (Google's own log of requests holds the caller's address and browser for 30 days, for this function as for every
other; the privacy page says so.)

**What a stranger can cost in a day**, with a program that calls it from midnight to midnight:

| | at the very most |
|---|---|
| what gets in: 4,800 notes with the largest picture, 9.6 GB | 3 cents that day, and 19 cents for each month they lie there. Emptying `feedback/out` in Storage ends that |
| what is refused: one instance, busy all day | 80 cents |
| the calls themselves, about 5 million | 200 cents. The first 2 million of a month are free |

So under 3 dollars on the worst day, and nothing on a day of a hundred honest notes: all of it is inside the free allowance. Every function that is open to the web has the last line; the budget alert of
10 dollars a month (below, Server reviews, step 7) tells him by email. (Google's prices for Cloud Run functions, Cloud Storage and Firestore in us-central1, read through the search tool on 24 Dec 2026: 0.40
dollars a million calls, 0.000024 a processor second, 0.0000025 a GB second, 2 cents a GB and month, half a cent for a thousand uploads.)

To deploy, in his one console sitting (OP16), about five minutes:

1. **The place for the pictures.** Firebase console, Storage. If it says Get started, press it and take the location it proposes; the bucket is `chess-trainer-d3664.firebasestorage.app`. If files are listed, or an
   empty list, it is there already.
2. **The rules and the functions, in this order**, in the folder of the code: `firebase deploy --only firestore:rules,storage` and then
   `firebase deploy --only functions:sendNote,functions:notePicture,functions:accountLeftovers,functions:nightly`. Behind them, after a comma, the names of the sitting's other functions.
   If it asks for the value of a secret that is not in use, type none, Enter.
3. **Try it.** Open the app on a phone where nobody is signed in: at the foot of Home stands Report a problem (it may take one more start of the app). Write "test", leave the picture ticked, Send. "Thank you, it
   has arrived." is right.
4. On his own phone, signed in: menu, Feedback, with a 1 beside it. The note, its picture, Done. If the list says that the notes cannot be read yet, the rules of step 2 are missing.
5. **One look at the log**: Firebase console, Functions, sendNote, Logs. "ok, number 1 of this hour, with a picture; 1 address in the line" is right. If it says 2 addresses, tell the run: then Google writes one
   more behind the caller's, and everybody would share the twenty a day of one address.

To stop it: `firebase functions:delete sendNote --region us-central1`. What has arrived stays, and his list goes on reading it.

## Ask why on Claude (askWhy) - NOT LIVE - batch 18 SC7

jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23 (his answer A to question 292, 23 Dec 2026). Review's Ask why sends one question
about a move to Claude Haiku 5.5, for players who say they are 18 or older. Files:

- `askwhy.js` - what is accepted, what is sent (the game without names, clock times and notes), how Claude's reply is read, what a question
  cost, and when the month's money is spent. No Firebase in it, so gates 348 and 571 run it in plain Node.
- `index.js` `askWhy` - in this order: signed in; the player's yes (`users/{uid}.ask18` is exactly true); the request can be used; 20 questions a day
  for one player; 200 a day for the whole app (`ASK_PER_DAY_ALL`); the one call. Each refusal is one plain sentence (`ASK_SAY`).
- In the app: the window before the first question, the switch under More settings, and the flag `ASK_LIVE_DEFAULT` (chess.jsx, false).

To deploy (Kunal, about 15 minutes, step by step in `claude/agents/sc7/his-steps.md`):

1. His account, its credit, its monthly limit and a key at `platform.claude.com`; the key's scope is the Default workspace.
2. `firebase functions:secrets:set ANTHROPIC_API_KEY`, then `firebase deploy --only functions:askWhy`.
3. One real question on his phone; the function's log says what it cost, in numbers alone.
4. The twenty questions about his own games: `claude/agents/sc7/twenty.js`.
5. Then the next build opens it to players: `claude/agents/sc7/the-day-it-opens.md`.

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
6. In the app, the server choice shows only with the switch on (chess.jsx `SRV_REVIEW_DEFAULT`, false) and for Pro. Before that switch goes on,
   `leftovers.js` has to remove his `reviewJobs` too (they hold his games and his ID); gate 617 is red until it does.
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

## Alerts (alertGame, alertRequest, alertStreak, alertNote) - NOT LIVE

ON6, #557 batch 18, jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23 (his answer A to question 279, Wed 23 Dec 2026). "Your move" when a
friend moves in a game over days, "<name> challenges you" for a game a friend made for you, and one for a friend request, each only to the phones that
turned that kind on. ON7, jobs/an-evening-alert-that-keeps-your-streak-2026-12-23 (the same answer): "Keep your streak" / "Day 12. One puzzle keeps it
going.", once, at half past seven in the evening by the player's own clock, only when a day streak of two days or more ends that night. Off until Kunal
has done the steps below. Files:

- `alerts.js` - who is sent an alert, its words and the daily caps (60 alerts to one account, 20 challenges and requests caused by one account, 20,000
  for the whole project, one streak alert to one account in one of its days). It talks to the cloud through a store, so gates 582 and 583 run it with
  stand-ins and never ask a real push service. Nothing that a stranger or a blocked player writes reaches a lock screen (the final read's AO-16): "Your move" goes only between friends or
  for a game in the receiver's own list, never past a block; a friend is called by the name in the friendship and anybody else "Your opponent"; a request says the sender's @username; a
  move is printed only when it has the form of one.
- `index.js` - `alertGame` (every write of `games/{code}`; also when a tournament's opponent has opened the round's game and waits in it, PL19: it goes with the kind "challenges"), `alertRequest` (a new `friendReqs/{id}`) and `alertStreak` (every quarter of an hour, by Cloud
  Scheduler), all behind the parameter `ALERTS`, which is `off`.
- In the app: the Alerts page and the flag `ALERTS_DEFAULT` (chess.jsx, false), the bridge and `CT_VAPID_KEY` (index.html), and what a push shows (sw.js).
- What works on which phone, the calls a month and the words nobody picked: `claude/agents/ON6-alerts-557.md`.

His steps, about 5 minutes, in the one console sitting after the landing (OP16):

1. **Make the Web Push key pair.** Firebase console, the gear, Project settings, the tab Cloud Messaging, under "Web configuration", "Web Push
   certificates": Generate key pair. Copy the text under "Key pair" (87 characters, it starts with B). That is the public half; the private half stays
   with Google, so there is nothing to keep secret. On the same tab "Firebase Cloud Messaging API (V1)" must read Enabled.
2. **Hand that text to the build** (or put it in index.html yourself, between the quotes of `const CT_VAPID_KEY='';`). It is the same key the server
   review's notification waits for (step 5 above).
3. **Publish the rules**: `firebase deploy --only firestore:rules`, as the sitting already does. The alerts need the `pushTokens` block and the
   `here_` line of the `call` block.
4. **Switch the functions on and deploy them.** In the folder `functions/` make a file named `.env.` followed by the project's ID (the ID is `projectId` in
   index.html's Firebase settings, and `firebase use` prints it) with the one line `ALERTS=on`, then run `firebase deploy --only functions:alertGame,functions:alertRequest,functions:alertStreak,functions:alertNote`. Anything other than `on` is off: nothing is read and
   nothing is sent. (A parameter that has a default is not asked for at the deploy, so it has to stand in that file. This is how the Firebase
   documentation described it when last read; the page could not be opened from the build machine on 23 Dec 2026. If the deploy does ask, type `on`.)
   The first deploy of `alertStreak` switches on Google's Cloud Scheduler for the project; if the tool asks whether it may, the answer is yes. That one
   timer is free (three a month are, as last read), and the console shows it under Cloud Scheduler.
5. **Say that it is done.** The next build sets `ALERTS_DEFAULT` to true, and the Alerts button appears in the menu beside Sign out. Until then no
   screen names the alerts.
6. **Try it once.** On the iPhone the app has to be on the Home Screen (Share, Add to Home Screen) and opened from there: Menu, Alerts, turn on
   "A friend has moved", Allow. From a second account on another phone, move in a game over days against yours: "Your move" comes; a tap opens the game.
   For the streak, turn on "Keep your streak" on a day your streak is two or more, do nothing the next day and close the app: at half past seven in the
   evening "Keep your streak" comes with the number Home shows, and a tap opens Home.

Nothing is charged for sending. What it adds to the functions' and the database's counts is in the note named above.
