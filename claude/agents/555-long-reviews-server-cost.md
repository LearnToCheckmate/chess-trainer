# Server reviews: what one costs, and a proposed daily cap — AN ESTIMATE

#555, seat B2, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22.
Kunal's card 71 (23 Nov 2026, "build-as-shown"). **Nothing here is live.** The server review is behind two switches: the app's
`SRV_REVIEW_DEFAULT` (false) and the functions' `SERVER_REVIEW` parameter (default `off`). It goes live only after Kunal agrees
the figures and the cap below.

**This is an estimate, not a bill.** The search times were measured on this build container, not on Google's machines. The
prices are Google's published list prices as I know them (December 2026). Check both on Google's pricing pages before agreeing.

## What runs, per review

- **`reviewQueue`** (callable, 256 MiB): checks that the player is signed in, the switch is on, they have Pro and they are under
  the cap. Then it writes one job document. It takes well under a second.
- **`reviewRun`** (Firestore trigger, 1 vCPU, 1 GiB, 540 s timeout, one review per instance): this is the search. It uses the app's
  own Stockfish (single thread, 64 MB table) at the depth the player picked. It runs in legs of at most 8 minutes, at most 6 legs.
  Each group of 4 positions is written to the job document as it finishes, so a stopped or interrupted review resumes from there.
  Every write to the job document also wakes `reviewRun` once; it returns at once unless the job has just been queued.
- **FCM**: one "Your review is ready" message per finished review, to at most 10 devices.

## Measured: search time per review (this container, Node 22, one thread, about 850k nodes/s)

The games are from Kunal's 40-game set (`gates/fixtures/kunal/kunal-40.pgn`). The time covers the whole server review: every
position, the second looks at mates, and the threat and deeper searches for the explanations.

| game (half-moves) | level | wall s | CPU s | searches | engine nodes |
|---|---|---|---|---|---|
| 56 (the set's median is 55.5) | Quick (depth 16) | 23.4 | 22.7 | 62 | 21.6 M |
| 85 | Quick | 58.8 | 57.0 | 109 | 49.4 M |
| 132 (the set's longest) | Quick | 65.7 | 64.1 | 168 | 61.5 M |
| 56 | Deep (18) | 50.7 | 49.9 | 61 | 51.4 M |
| 56 | Deeper (20) | 121.6 | 118.7 | 62 | 120.4 M |
| 56 | Deepest (22) | 239.1 | 232.8 | 61 | 244.1 M |

Each level up costs about 2 to 2.4 times the one below. Measured with other gate runs sharing the container's 4 cores, so these
times may run a little high.

The engine output is the app's own, number for number: gate 996, TC-R555sr2. So the time is the work the app does, done on one
core.

## Prices used (us-central1, Tier 1, list price; free tier left out)

- Cloud Functions 2nd gen (Cloud Run) CPU: **$0.000024 per vCPU-second**
- Memory: **$0.0000025 per GiB-second**
- Invocations: **$0.40 per million**
- Firestore writes: **$0.18 per 100,000**; reads: **$0.06 per 100,000**; stored data: $0.18 per GiB-month
- FCM: free

**Margin.** A Cloud Run vCPU is assumed to be up to 1.5 times slower than this container's core. So the seconds below are the
measured seconds × 1.5.

## Estimate per review (1 vCPU + 1 GiB, billed while the search runs)

| review | billed s (× 1.5) | CPU | memory | Firestore + wakes | **total** |
|---|---|---|---|---|---|
| Quick, median game | 35 | $0.00084 | $0.00009 | about $0.0001 | **about $0.001** |
| Quick, long game (132) | 99 | $0.0024 | $0.00025 | about $0.0002 | **about $0.003** |
| Deep, median | 76 | $0.0018 | $0.00019 | about $0.0001 | **about $0.002** |
| Deeper, median | 183 | $0.0044 | $0.00046 | about $0.0001 | **about $0.005** |
| Deepest, median | 359 | $0.0086 | $0.0009 | about $0.0001 | **about $0.01** |
| Deepest, long game (est.: the median × 2.8, the Quick ratio of 132 to 56 half-moves) | about 1,000 (3 legs) | $0.024 | $0.0025 | about $0.0003 | **about $0.027** |
| the ceiling: 6 legs of 480 s | 2,880 | $0.069 | $0.0072 | | **$0.077** |

**Firestore per review, counted from the code:**
- Writes: about (half-moves + 1) ÷ 4 group writes, plus about 4 status writes and 1 for the cap counter. That is about 19
  writes for the median game.
- Reads: about 5 at queue time and about 2 per write while running (the run's own stop watch, and the app's progress watch).
  That is about 45 reads.
- Together this is under $0.0001.
- Each of those writes also wakes `reviewRun` for well under a second. At about 19 short wakes, this is about $0.0001 and the
  invocations are $0.000008.

**Storage.** A finished job keeps the game's evaluation entry: 8 to 21 KB, measured. That is about 0.02 GiB per 1,000 reviews,
under a cent a month. **Recommendation:** a Firestore TTL policy on `reviewJobs` (for example, 30 days after `updatedAt`). The
app keeps its own copy in its review cache once it has opened the review.

**Free tier.** Cloud Run's monthly free tier is 180,000 vCPU-seconds and 360,000 GiB-seconds. That covers about 5,000 Quick
reviews of a median game a month, or about 400 Deepest ones, before any of the above is billed.

## Against the price of Pro

Pro is $0.99 a month or $9.99 a year (the app's own price strings).

- A player who sends **one Quick review a day** costs about $0.03 a month.
- A player who sends **one Deepest review a day** costs about $0.30 a month.
- At the cap below, used to the full every day on Deepest long games, a player would cost about $9 a month. That is 9 times what
  they pay. The cap is what limits that.

## Proposed cap (for Kunal to agree or change)

1. **10 server reviews started per account per day.** This is built as `REVIEW_PER_DAY` in `functions/reviewjob.js`. Sending the
   same game again resumes its job and is not counted twice. Worst case: about $0.27 per account per day, $0.10 for median games.
2. **At most 3 of those at Deepest.** BUILT at #555 on his q33 A (12:55pm EST Thu 10 Dec 2026: 10 a day, at most 3 at Deepest): `REVIEW_DEEPEST_PER_DAY`
   in `functions/reviewjob.js`, one more counter key (`<uid>_review_deepest`), refused with a sentence when used up (gate 356 TC-R555sr10).
3. **Per review:** at most 6 legs of 8 minutes (48 minutes of search, $0.077). A game over 400 half-moves is refused and points
   back to "Review here". Both are built.
4. **Project-wide:** `maxInstances: 10` on `reviewRun` (built). This caps the spend rate at about 10 × $0.0000865/s, which is at
   most about $75 a day even if every instance ran flat out all day. **Set a billing budget alert** in Google Cloud (for example
   $10 a month) before switching it on.

## Answered (12:55pm EST Thu 10 Dec 2026)

- q33 A: the cap is 10 a day with at most 3 at Deepest - built (above). q35 A: after the landing he sets, himself, a **$10 a month Google
  Cloud budget alert** and a **Firestore TTL policy on `reviewJobs` deleting finished jobs 30 days after their last change**; the job documents
  carry the field the policy needs, `expireAt` (last change + 30 days, set on finish, stop or failure, cleared when queued again; gate 356
  TC-R555sr11). The steps are in `functions/README.md` ("Server reviews", step 7). Stored jobs then cost at most 30 days of storage.
  Server reviews stay switched off.

## What Kunal is asked

- Agree, or change, the daily cap of 10 (and whether to add the Deepest sub-cap of 3).
- Confirm the prices above against Google's current pricing pages, and set a budget alert.
- Then deploy, following `functions/README.md` ("Server reviews"):
  - copy the engine into `functions/`;
  - set `SERVER_REVIEW` to `on`;
  - add the Web Push key to index.html (`CT_VAPID_KEY`);
  - publish the `reviewJobs` and `pushTokens` rules - first run their emulator cases in `rules-test/firestore.rules.test.js`
    ('reviewJobs: ...' and 'pushTokens: ...'). Those cases were written and never run: the build container has no Firestore
    emulator. What a build run checks is the rules' TEXT (gate 358, TC-R555fr1..fr4), which is not the same as Firestore
    evaluating them;
  - switch on `SRV_REVIEW_DEFAULT` in chess.jsx in a build.
