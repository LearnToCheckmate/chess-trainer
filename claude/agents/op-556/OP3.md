# OP3 - R43, the check-out row's typed std block (jobs/r43-std-block-missing-on-most-runledger-check-out-rows-2026-11-14)

Batch 17, seat B2 (runId build__1797281316505), 15 Dec 2026, 04:52Z-04:53Z (commit f625c3da), while the SP1 gate runs went on. For the lead to apply;
nothing was written to the tracker.

## Measured (runledger rows finished since 14 Nov, read 15 Dec ~04:55Z: 130 check-out rows; `node gates/audit/assert-runledger-std.js <export>`)

- All 130: 6 pass, 124 fail. Since 25 Nov: 4 / 79. Since 8 Dec: 4 / 26 - the breach rate has not fallen since the job was filed (85 of 134).
- WHO WRITES THEM: almost all are the six-hourly routine fires (finishedAt at :21 past 04/10/16/22Z) plus the batch close-out rows. The fires
  write std BY HAND and miss a different set each time: 2 to 22 of the 23 keys (e.g. 10 Dec 10:21Z misses 2, 11 Dec 16:21Z misses 22). The
  #555 close-out row (build__1797186874028) carries 9 of the 23. The one recent row that passes, build__1797308413811 (15 Dec 04:21Z),
  carries all 23 - so the keys CAN be written; nothing makes them be.
- Most-missed keys over the 124: wipRoseForBand16 114, conclusion 111, filedTyped/filedUntyped 109, rulesAttested 108, item 98,
  artefactsHeld/Released 96, deskAsk 93, appChanged 93, minutes 87. 21 rows carry an outcome outside the six ('held', null or an object).

## The repo half (built): `node gates/audit/assert-runledger-std.js --template [outcome]`

Prints the std block to write - all 23 keys, every value null except outcome (one of the six, stood-down-empty by default) and pushedShas
([]) - from the same list the check reads, so a key cannot be forgotten. `--selftest` 17 pass, 0 fail; S13 (the printed block, written as a
row's std, holds R43) goes red with one key dropped from the template, S14 refuses an outcome outside the six.

## Decision 1 - is it the check-out template or the lanes' prompts that drop the keys? THE ORCHESTRATOR'S (it owns the job and the prompts).

The measurement says neither carries the 23 as a list the writer copies: the routine's fire paths (STEP ZERO, the readiness-gate stand-down)
and the batch close-out each type std freehand. Proposed: every place in prompts/build-run that writes a check-out row (the readiness-gate
stand-down sentence, STEP ZERO's stand-down, the batch close-out) uses the template and checks itself. Exact text to add once, where the
check-out row is described (and referenced from each of those places):

> THE std BLOCK IS PRINTED, NOT TYPED. Before writing your check-out row run `node gates/audit/assert-runledger-std.js --template <outcome>`
> (outcome one of shipped, records-only, built-not-shipped, stood-down-pen, stood-down-empty, failed), paste its 23 keys as `std`, and fill
> the values you have; a value you do not have stays null (legal), a KEY is never dropped. After writing, dump your own row and run
> `node gates/audit/assert-runledger-std.js <export> --run <your runId>`: exit 0 or fix the row before the run ends; exit 2 is NOT CHECKED
> and is said so.

## Decision 2 - the back rows: filled or exempted? THE ORCHESTRATOR'S (or Kunal's, if the score history they feed matters to him).

- Fill: 124 rows, most missing 10 or more keys whose true values (minutes, gates, deskAsk...) are not recoverable from the row - a fill would
  write nulls, which the check accepts but which says nothing.
- Exempt: the check already takes `--since`; the proposal is that the R43 register row (prompts/rule-contracts) and the door's
  `CT_CONTRACT_EXPORT` run use `--since <the date the template text lands>`, with a sentence in the R43 row naming the 124 exempted rows
  and this measurement. The close condition then reads: every check-out row since that date carries the 23 keys.
