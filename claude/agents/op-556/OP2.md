# OP2 - scores documents (jobs/scores-mean-claims-to-be-re-derived-from-an-array-that-holds-one-row-2026-09-30)

Batch 17, seat B2 (runId build__1797281316505), 15 Dec 2026, 04:29Z-04:30Z (commit 53417c32 at 04:30:33Z). For the lead to apply; nothing was written to the tracker
(a build seat does not write the scores collection).

## Measured, 15 Dec 2026 04:29Z (the scores collection dumped with ArtifactData list; `node gates/audit/scores-count.js <dump>`, exit 1)

| verdict | lanes |
|---|---|
| EQUAL (the array holds its own count) | build-external-challenger 11/11, certification-nudge 1/1, closer 2/2, daily-ask 3/3, daily-reconcile 7/7, external-supervisor 10/10, metrics-digest 1/1, process-burst 15/15, uat-external-challenger 7/7, uat-internal-challenger 9/9 |
| SIBLINGS (all rows present, split between the array and sibling keys) | standing-checks-b: history 5 + 4 `history_<date>` keys = runsScored 9 |
| MORE (rows past the count: the count is stale) | build: history 12 + 30 `history_append_*` keys against n 13 |
| FEWER (rows missing) | benchmark 3 of 13; orchestrator 17 + 3 of 45; sit 2 + 7 (`runs19_corrected`, `runs20`..) of 18; standing-checks-a 2 of 8; test-authoring 7 of 24; worker 12 of 16 |
| NOCOUNT (a mean with no n to check) | harvest-chesscom (runs 1), headless-gallery (runs 7), process-build (rows 19 + 47 in 44 `rowsAppendLane*` keys) |

21 lanes: 10 equal, 11 not. (The job's 27 Oct count: 5 equal, 8 fewer, 3 no count, over 16 lanes.) The two shapes the job named are
both still here: rows REPLACED (sit, the FEWER lanes) and rows kept as SIBLING KEYS because a merge cannot append to an array
(build, standing-checks-b, process-build, sit's runs20..).

## The repo half (built): gates/audit/scores-count.js

The job's `case`, as a repo check on a dump: per lane, the rows against the document's own count, reported per lane (EQUAL,
SIBLINGS, FEWER, MORE, NOCOUNT), exit 0 only when every lane is EQUAL, 2 when it cannot tell. `--selftest` 6 pass, 0 fail; SCC-4
(a lane with no count is NOCOUNT, never a pass) goes red with its own arm removed.

## Decision (work item 3): the orchestrator's, the job's owning lane - not a builder's

Whether a scores document keeps a runs/history array at all, or derives n and its means from a stated runledger query (R17, one home
per document). What each choice costs, from the table:
- (a) Keep the array: the 11 lanes above are rewritten so the array holds every row (the sibling keys folded in: build 30, process-build 47,
  sit 7, standing-checks-b 4), n set to the array's length for the stale ones (build), and the 6 FEWER lanes restored from the runledger
  where it holds them; the 3 NOCOUNT lanes get an n. About 40 minutes of tracker writes, and a rule that every append resends the array
  (the reason the sibling keys exist - the merge cannot append).
- (b) Derive from the runledger: the arrays and sibling keys are dropped (or frozen as history with a note), and each document carries
  the query that yields its n and mean. No resend rule needed; the check becomes "the stated query reproduces n".

## Proposed prompt change (the orchestrator's): prompts/standing-checks-b, beside its unowned-findings and open-batch checks

Add:

> SCORES HOLD THEIR OWN COUNT. Dump the scores collection (ArtifactData list, collection scores, out_dir) and run
> `node gates/audit/scores-count.js <dir>`. Report its per-lane lines as they print (one bad document cannot hide in a total). Any
> verdict other than EQUAL is a finding against that lane's scores document; exit 2 is NOT CHECKED and is said so. (If decision (b)
> is taken, replace this with: each scores document's stated runledger query reproduces its n.)
