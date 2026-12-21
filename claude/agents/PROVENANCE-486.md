# Provenance for the four commits of #486 that carry no `Claude-Session` trailer

Written by the #486 integration run (`build__1791307196104`,
session `session_019GS6uX8wH2mZWovNR4esy6`) at 2026-10-06T18:1xZ.

## Why this file exists

`CLAUDE.md` puts it first in the never-do list: **"Never use GitHub's upload page. It strips the
`Claude-Session` trailer, which is why `14f06ac` is the one commit here whose author cannot be
traced."** The rule has always been written as a prohibition on a *route*. This file exists because
the same loss happened on the **sanctioned** route.

Four of #486's eleven commits carry no `Claude-Session:` trailer. They arrived that way in two
parked patch payloads and `git am` applied them unchanged. Found by this run's diff-door antagonist,
not by any tool: `gates/audit/verify-patch-set.sh` audits a patch set for new-file collisions,
shared edits, duplicate commits, gate-number reuse and apply order, and
`grep -niE 'claude-session|trailer|co-authored'` over it returns **nothing**. It is the only auditor
that sees a payload before it becomes history, and it does not look. Filed as
`jobs/the-patch-set-auditor-never-checks-the-claude-session-trailer-2026-10-06`.

## Why a record rather than an amendment

The antagonist's remedy was to amend the four messages. This run could not take it. The commits were
already pushed to `origin/claude/cool-noether-jwf8cy`, and amending them means rewriting history and
force-pushing, which this lane's standing instruction forbids without qualification. So the rule's
**purpose** — that the author of every line on `main` can be traced — is served here by a record
instead of a mutation.

**This is strictly weaker than a trailer and the difference is worth stating.** Anyone running
`git log --format=%B | grep Claude-Session` over these four shas gets nothing. The link lives in this
file and in the tracker, and it holds only while a reader knows to look here. That is the gap the job
above exists to close for the next payload.

## The four commits

| sha | subject | authoring lane | authoring runId | parked payload |
|---|---|---|---|---|
| `98d0c62` | `process: --citations arm (5), the register self-check` | process-build lane 2 | `process-build-2__1791274433682` | `patches/proc-lane2-art-gates-verify-log-sh-2026-10-06` |
| `7e8a911` | `process: claude/PROCESS-LOG.md - lane 2's 2026-10-06 run record` | process-build lane 2 | `process-build-2__1791274433682` | same |
| `097327e` | `process: de-pin the 8 line citations in MENU-LANE-2026-09-15.md` | process-build lane 4 | `process-build-4__1791301744659` | `patches/proc-lane4-art-claude-stories-MENU-LANE-2026-09-15-md-2026-10-06` |
| `02537d9` | `process: the PROCESS-LOG record for lane 4's run` | process-build lane 4 | `process-build-4__1791301744659` | same |

Authoring windows, from the runledger rows: lane 2's run ran 08:13:53Z to 08:36:44Z, lane 4's
15:49:04Z to 16:12:00Z. Both recorded `std.outcome` `built-not-shipped` with
`std.pushedShas` naming the parked payload rather than a sha, which is correct for a lane the git
proxy refuses.

**`98d0c62` and `7e8a911` carry no `Co-Authored-By` either.** Their only in-git provenance is
`From: process-build lane 2 <noreply@anthropic.com>`. `097327e` and `02537d9` carry
`Co-Authored-By` but no `Claude-Session`.

## The session cannot be recovered, and that is measured rather than assumed

I looked. **Neither authoring run recorded a session**: `runledger/process-build-2__1791274433682`
and `runledger/process-build-4__1791301744659` both have no `session` field, and neither parked patch
document carries one. So the deepest identifier available for these four commits is the **runId**,
which is what the table above gives.

That is a second, separate gap from the missing trailer, and the fix for the trailer does not fix it:
a lane can add a `Claude-Session` trailer only if it knows its own session, and these lanes did not
record one anywhere a later reader can reach. Recorded on the job above so that whoever adds the
trailer check also adds the session to the lane's own ledger row.

<a id="554"></a>
## #554: four seat merges with git's default message (added 2026-12-01T23:41:07Z by the #554 lead, run build__1796085192000)

Four merge commits on #554's per-run branches carry no `Claude-Session` trailer. Each was a seat
merging the lead branch `claude/exciting-noether-6skurd` into its own seat branch with git's default
merge message. All four are signed (one `gpgsig` header each) and were already pushed when
`gates/audit/assert-commit-provenance.sh trailer` named them, so amending them would mean rewriting
pushed history. **Unlike #486's four, the session IS known:** every seat of #554 is a subagent of the
lead session, so the authoring session of all four is https://claude.ai/code/session_01RC45u3BDiUPS99Yv38ogfG.

| sha | committed | seat | subject |
|---|---|---|---|
| `b48689e2` | 2026-12-01T14:19:45+00:00 | B2 | Merge remote-tracking branch 'origin/claude/exciting-noether-6skurd' into claude/exciting-noether-6skurd-b2g |
| `320e21f4` | 2026-12-01T20:53:35+00:00 | B5 | Merge branch 'claude/exciting-noether-6skurd' of https://github.com/LearnToCheckmate/chess-trainer into claude/exciting-noether-6skurd-b5h |
| `ef63360f` | 2026-12-01T22:13:27+00:00 | B5 | Merge branch 'claude/exciting-noether-6skurd' of https://github.com/LearnToCheckmate/chess-trainer into claude/exciting-noether-6skurd-b5h |
| `82198cf1` | 2026-12-01T22:25:16+00:00 | B5 | Merge branch 'claude/exciting-noether-6skurd' of https://github.com/LearnToCheckmate/chess-trainer into claude/exciting-noether-6skurd-b5h |

These rows are also in `gates/provenance-rows.tsv`, which `assert-commit-provenance.sh` reads since
#554. With it, the trailer clause passes these four by their full sha and says so in its count line:
"held by a provenance row, NOT by a trailer". A row never holds the signature clause. The script's
selftest arms P9 to P12b test the route. P12b is the control: with the row lookup removed, a commit
held by a row refuses.

<a id="555"></a>
## #555: two commits whose whole message is the trailer block (added 2026-12-13 by the batch 16 landing, run build__1797186874028)

Two commits on #555's line (`claude/exciting-noether-wked6k`) were made with a message that is ONLY the
trailer block - `Co-Authored-By: ...` then `Claude-Session: ...` - and no subject line. Git therefore reads
the first trailer line as the commit's subject and the block is not a trailer at all, so
`gates/audit/assert-commit-provenance.sh trailer` finds no `Claude-Session` and the records door refused
the #555 suite at 3cbca303 on them. Both are signed (one `gpgsig` header each) and both were pushed before
the check named them, so amending them would rewrite pushed history. **The session is known and is written
in the message itself:** https://claude.ai/code/session_01RC45u4RhtZ7AhFyMon5Qu8, #555's lead session.

| sha | committed | change | parent |
|---|---|---|---|
| `1dded013` | 2026-12-08T10:30:57+00:00 | +1 line in `gates/regress/106-games-list-four-counts.js` | `6113d5da` (#555 B2 control-audit) |
| `eac60b66` | 2026-12-08T04:52:53+00:00 | +1 line in `gates/gate-manifest.tsv` | `0ef8e8c6` (#555 B1 gate 318) |

These rows are also in `gates/provenance-rows.tsv`, so the trailer clause passes them by full sha as "held by
a provenance row, NOT by a trailer". The cause to avoid: `git commit -m "$(trailers)"` with an empty subject.

## #557

Three merge commits of build run build__1797783639411 (session_01RC45u5RHNBpmHPRQSP6ras) carry no
Claude-Session trailer, because they were made with git's default merge message (`git merge --no-edit`).
All three are signed. The lead found them on 21 Dec 2026 at about 05:20Z while merging RV43/RV44, amended
the one not yet pushed (now 19610bb7), and holds the three below here and in `gates/provenance-rows.tsv`.

| sha | committed | what | authoring |
|---|---|---|---|
| `78f58995` | 2026-12-21T02:49:14+00:00 | merge of B2's LY24 seat branch (d2f740ae) | #557 lead |
| `39a9d4ea` | 2026-12-21T03:48:40+00:00 | merge of B3's QA47 seat branch (50e809fd) | #557 lead |
| `a620b76e` | 2026-12-21T02:51:49+00:00 | B6's merge of the lead's 78f58995 into its seat branch (four seat commits on top) | #557 seat B6 |

The cause to avoid: `git merge --no-edit`. Every merge from here passes `-F` with the trailer block.
