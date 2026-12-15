# OP1 - the feature ledger (jobs/the-feature-ledger-has-no-row-for-six-consecutive-builds-2026-09-30)

Batch 17, seat B2 (runId build__1797281316505), 15 Dec 2026, 04:27Z-04:29Z (commit cbbf18a8 at 04:29:22Z). For the lead to apply; nothing here was written to the tracker.

## What was measured (b8beca63, complete clone: `git rev-parse --is-shallow-repository` false)

`node gates/feature-ledger-diff.js <dump of jobs/feature-inventory-2026-09-15 v19> --ref HEAD` (exit 1, 32 s):

- 54 builds from #422 on carry an app-code commit (chess.jsx, lessons.js, index.html); 10 have a row; **44 are owed**:
  #424 #430 #432-#437 #439-#441 #448 #449 #451 #452 #460 #464 #470 #471 #473-#475 #477 #489 #491 #494 #496 #497 #503 #505 #507 #508 #511
  #522 #547-#556. The job's own count was 6 (Sep), then 36 (#549, Nov); it is 44 now, and #550 alone is 267 commits.
- Before this change the script reported 42 and missed the whole batch era: from #552 on, commits lead with a job code
  (`ON1 (batch 17, B2): ...`, `Merge seat B2 (batch 17): ...`) and 262 app-code commits counted as "unattributed", owing nothing.

## The repo half (built: gates/feature-ledger-diff.js, this commit)

An app-code commit with no `#NNN` in its subject is attributed to **the build whose bundle shipped it**: the first later commit on the
ref that changes app.js, read by the stamp gates/build.sh writes (`#NNN - date ET`). One that no bundle after it carries yet is
**pending** (built on the branch, in no bundle) and owes nothing until a bundle carries it - the job's #442 rule. On b8beca63: 103
attributed this way (#552 gains a row it was missing, #556 is now owed), 18 pending (this batch's merges after the #556 bundle),
141 left unattributed, all from June 2026 (pre-numbering, before the window). `--selftest` 10 pass, 0 fail: FLD-8..10 are new
(a job-coded commit is owed by the bundle that shipped it; one after the last bundle is pending; `moved_556` clears it). Shown
able to fail: on the pre-change script the FLD-8 fixture reads owed=0 (the commit is unattributed), so FLD-8 is red there.

## Decision 1 - backfill or retire the hand ledger: NOT A BUILDER'S. The ledger's owner (the orchestrator), or Kunal if it changes what he reads.

Measured sizes of the two options:
- (a) Backfill: 44 rows, each a player-facing sentence per build. The commit counts per build (above) are the reading load: #547 73,
  #548 38, #549 78, #550 267, #553 98, #554 142, #555 89 - several hours of reading for the big batches, or a `movedNote_NNN` per
  build saying "see RUN-LOG/the batch's landing record" (the ledger already accepts a note as an answer, #466, #467).
- (b) Retire the hand ledger: the derivation this script does (which builds moved app code) replaces the duty; what a player sees per
  build already lives in RUN-LOG.md rows and the batch landing records. The ledger document gets a closing note pointing at both.

## Decision 2 - wire the check into the close-out: a prompt edit, the orchestrator's. Exact proposed change to prompts/build-run `text`:

Replace this paragraph of **1a-2026-09-19**:

> AND UPDATE `jobs/feature-inventory-2026-09-15` IN YOUR CLOSE-OUT whenever you change a feature's state. Put the item, the old state, the new state and the build on the row, and put the same thing in `moved` on your ledger row. A snapshot is not a ledger.

with (if decision 1 keeps the ledger):

> AND UPDATE `jobs/feature-inventory-2026-09-15` IN YOUR CLOSE-OUT whenever you change a feature's state. Put the item, the old state, the new state and the build on the row, and put the same thing in `moved` on your ledger row. A snapshot is not a ledger. THEN CHECK IT, DO NOT REMEMBER IT: dump the ledger (ArtifactData get, collection jobs, doc_id feature-inventory-2026-09-15, out_dir) and run `node gates/feature-ledger-diff.js <the dump> --ref HEAD` on a complete clone. Exit 1 naming your build is a finding you fix before the close-out ends (a `moved_NNN` row, or a `movedNote_NNN` that says no feature state changed); exit 1 naming only older builds is reported in the run report, not fixed by you; exit 2 is NOT CHECKED and is said so. Commits after your bundle read as pending and owe nothing yet.

or (if decision 1 retires it):

> THE FEATURE LEDGER IS DERIVED, NOT KEPT. `node gates/feature-ledger-diff.js` names the builds that moved application code; what each one changed for a player is its RUN-LOG.md row. Do not write moved_NNN rows.
