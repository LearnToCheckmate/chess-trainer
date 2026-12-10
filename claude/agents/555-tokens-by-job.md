# Run #555 tokens by job (seat B1 Sonnet, job 7)

Source: jobs/the-fleet-has-no-token-or-cost-instrumentation-at-all-2026-10-06. Counter: gates/audit/token-use.js
(weighted = input + 1.25 x cacheWrite + 0.1 x cacheRead + 5 x output; each assistant message id counted once).
Selftest: `node gates/audit/token-use-selftest.js` -> "token-use selftest: 19 ok / 0 FAIL".

## How it was made
1. Transcripts: the lead's /root/.claude/projects/-home-user-chess-trainer/982ed331-1625-5aad-88d4-c4cf31b89853.jsonl (19.3 MB)
   plus 46 seat transcripts under .../982ed331-.../subagents/agent-*.jsonl (each with an agent-*.meta.json carrying description and model).
   Time span of all of them: 2026-12-08T00:26Z to 2026-12-10T19:16Z. No other .jsonl exists under that projects folder (47 files in all).
2. `node gates/audit/token-use.js count <lead.jsonl> <subagents>/*.jsonl` gives one row per transcript and model (47 rows, in the .tsv).
3. Seat to job mapping: from each seat's meta.json `description` (e.g. "Seat B2: job 18, then list order"), not the brief text.
   A small script read each seat's first user message too; that is shown in the .tsv jobs column as "brief mentions" only where it names jobs,
   and it was NOT used for the mapping because most briefs give no job number and the descriptions are the dispatcher's own labels.
   A mapping file (entries: transcript, job, part, slot) was then given to `node gates/audit/token-use.js map <mapping.json>`.
4. Files: claude/agents/555-tokens-by-job.tsv (per transcript), this file (per job key, totals, limits).

## Totals (weighted tokens)
| model | calls | input | output | cacheWrite | cacheRead | weighted |
|---|---|---|---|---|---|---|
| claude-opus-5-5 | 8,171 | 17,129 | 4,456,500 | 157,101,995 | 2,428,393,827 | 461,516,505 |
| claude-sonnet-5-5 | 801 | 1,618 | 354,763 | 10,077,158 | 103,945,383 | 24,766,419 |
| ALL | 8,972 | 18,747 | 4,811,263 | 167,179,153 | 2,532,339,210 | 486,282,924 |

The lead transcript alone (opus) is 67,597,915 weighted over 1,415 calls; it is inside the opus line above and is not assigned to any job.

## Per job key (from map; sorted as the tool printed them, "wall min" is first-to-last call per key)
A key is the seat's job list plus its label. A seat that built several jobs (e.g. "jobs 15+52+50") is ONE row: it is NOT split.
The same job number therefore appears in several rows (job 52 has at least six seat-rows); add them by hand if you want a job total,
and expect seats labelled by theme rather than number ("board at 226 on every screen") to carry no job number at all.

| job | model | estimate min | wall min | weighted tokens | weighted per estimate hour |
|---|---|---|---|---|---|
| [Antagonist B on build #554] | claude-opus-5-5 | - | 21.58 | 876167.45 | - |
| [B1 Sonnet: bisect 77, 178; run rest] | claude-sonnet-5-5 | - | 202.69 | 3873726.2 | - |
| [B1 Sonnet: gate 294 red on #554?] | claude-sonnet-5-5 | - | 6.91 | 212685.6 | - |
| [B1 Sonnet: puzzle gates on head] | claude-sonnet-5-5 | - | 175.06 | 3889517.85 | - |
| [B1 Sonnet: re-run four pairs jobs] | claude-sonnet-5-5 | - | 41.6 | 733821 | - |
| [B1 Sonnet: status sweep of 56 jobs] | claude-sonnet-5-5 | - | 5.68 | 1748571.1 | - |
| [B2b: batch 16 list continues] | claude-opus-5-5 | - | 195.26 | 19602031.35 | - |
| [B2d: lesson fallout, then list] | claude-opus-5-5 | - | 253.2 | 16207027 | - |
| [B2h: board at 226 on every screen] | claude-opus-5-5 | - | 288.72 | 23775692.65 | - |
| [B2i: one-height fallout, then 52] | claude-opus-5-5 | - | 242.08 | 19295776.95 | - |
| [B2m: gate 84 small-screen re-key] | claude-opus-5-5 | - | 10.26 | 253598.9 | - |
| [B3 Sonnet: checks, measures, small jobs] | claude-sonnet-5-5 | - | 149.73 | 6216010.1 | - |
| [B3 Sonnet: faint-text measurement] | claude-sonnet-5-5 | - | 31.64 | 592780.4 | - |
| [B3 Sonnet: measure five jobs ahead] | claude-sonnet-5-5 | - | 8.39 | 680188.95 | - |
| [B3 Sonnet: pre-landing leftovers] | claude-sonnet-5-5 | - | 22.18 | 1175145.6 | - |
| [Check-in bookkeeping reads] | claude-opus-5-5 | - | 2.4 | 656175.4 | - |
| jobs 11+14+12 [B1: jobs 11, 14, 12] | claude-opus-5-5 | - | 244.87 | 9739918.95 | - |
| jobs 13 [B2: gate 133 fix, drill fx, job 13] | claude-opus-5-5 | - | 239.77 | 16310536.1 | - |
| jobs 15+17 [B1: stale breaks, BLINDs, jobs 15, 17] | claude-opus-5-5 | - | 177.66 | 9976825.75 | - |
| jobs 15+52+50 [B2e: jobs 15, 52, 50 rest] | claude-opus-5-5 | - | 231.18 | 23248367.9 | - |
| jobs 16 [B1 Sonnet: job 16 engineFail] | claude-sonnet-5-5 | - | 35.41 | 1186234.05 | - |
| jobs 16+19+21+22 [B3: jobs 16, 19, 21, 22] | claude-opus-5-5 | - | 84.34 | 5086406.65 | - |
| jobs 18 [B2: control-audit rest, job 18] | claude-opus-5-5 | - | 278.52 | 15554993.55 | - |
| jobs 18 [B2: job 18, then list order] | claude-opus-5-5 | - | 301.95 | 36218735.2 | - |
| jobs 2 [B2: explanation rebuild (job 2)] | claude-opus-5-5 | - | 236.09 | 15426449.55 | - |
| jobs 2 [B2: job 2 remaining steps] | claude-opus-5-5 | - | 131.38 | 9190732.1 | - |
| jobs 2 [B2j: queue from job 2] | claude-opus-5-5 | - | 193.57 | 19336292.8 | - |
| jobs 23+24+30+31 [B3: jobs 23, 24, 30, 31] | claude-opus-5-5 | - | 137.44 | 6426403.2 | - |
| jobs 29 [B1 Sonnet: job 29 premise checks] | claude-sonnet-5-5 | - | 8.48 | 558259.8 | - |
| jobs 3 [B3: lessons moves row (job 3)] | claude-opus-5-5 | - | 190.93 | 6670707.45 | - |
| jobs 3+5+8 [B3: job 3 part (b), jobs 5, 8] | claude-opus-5-5 | - | 246.94 | 12833752.5 | - |
| jobs 31 [B2c: job 31 fallout, then list] | claude-opus-5-5 | - | 300.87 | 22596140 | - |
| jobs 34+38 [B2n: job 34, then job 38] | claude-opus-5-5 | - | 42.18 | 5746332.75 | - |
| jobs 36 [B2l: verdict-flow test, then job 36] | claude-opus-5-5 | - | 33.29 | 2797683.7 | - |
| jobs 4 [B1: job 4 Puzzles board text size] | claude-opus-5-5 | - | 192.77 | 11139243.4 | - |
| jobs 4 [B2o: job 4 Review, landscape jobs] | claude-opus-5-5 | - | 90.56 | 8545389.05 | - |
| jobs 43 [B3 Sonnet: job 43 eval bar] | claude-sonnet-5-5 | - | 61.32 | 1827373.25 | - |
| jobs 47 [B1 Sonnet: job 47 first half] | claude-sonnet-5-5 | - | 51.06 | 759220.15 | - |
| jobs 51 [B2p: gate 125 red, then job 51] | claude-opus-5-5 | - | 81.94 | 11119792.65 | - |
| jobs 51 [B2q: job 51's remaining parts] | claude-opus-5-5 | - | 33.04 | 3103520.95 | - |
| jobs 52 [B2f: re-runs, 75, 236, job 52] | claude-opus-5-5 | - | 417.52 | 29690651.6 | - |
| jobs 52 [B2g: 300, 79, X glyph, job 52] | claude-opus-5-5 | - | 73.29 | 3972365.8 | - |
| jobs 52+53 [B2k: job 52, 53f, 38, 37, 54] | claude-opus-5-5 | - | 159.87 | 15617994.45 | - |
| jobs 54+10 [B2r: job 54 and job 10 gallery cards] | claude-opus-5-5 | - | 99.16 | 12902883.95 | - |
| jobs 7 [B1 Sonnet: job 7 token totals] | claude-sonnet-5-5 | - | 1.56 | 197773.8 | - |
| jobs 9 [B1: job 9 fastgate gatelogs] | claude-sonnet-5-5 | - | 53.2 | 1115110.95 | - |

## Limits
- No splitting: a seat that built two or more jobs is reported once under a combined key. Splitting by time window would need per-job
  timestamps the transcripts do not give (token-use.js supports from/to per entry; no windows were supplied).
- Job attribution comes from seat descriptions chosen by the lead. Seats with a theme label and no number (B2b, B2d, B2h, B2i, antagonist, bookkeeping reads) have no job.
- Antagonist, bookkeeping and measurement seats are included in the run total and have no built-job.
- The span covers 8 to 10 Dec 2026 and spans the whole lead session, i.e. batch 16 and the build runs #554 and #555 together; it is not split per build number.
- Transcripts from container restarts that were not preserved under this projects folder are missing; none other were found, so any such loss is unmeasured.
- This job-7 seat's own transcript (agent-af458a...) is included while still running, so it is a few calls short.
- Tokens only. No dollar cost is computed.
