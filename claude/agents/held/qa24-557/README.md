# QA24 held for after #557's landing log (batch 18, B4)

Job: jobs/the-premise-checks-read-the-gates-source-instead-of-asking-them-to-declare-their-inputs-2026-10-07 (QA24).
Built by seat B4 of build__1797783639411 on 135b2e43 (worktree branch worktree-agent-a85af66d5ded84813):

1. ff74df62 - held patch 0001 (claude/agents/held/job29-premise-checks), git am -3, clean; keeps its authoring session trailer (session_01RC45u4RhtZ7AhFyMon5Qu8)
2. 182a553c - held patch 0002, clean; same trailer
3. b96f3a82 - fastgate.sh part three's log filter widened to `/NNN[a-z]?-all(-[A-Za-z0-9._-]+)?\.log$` (and the same copy in observed-premise-selftest.sh S7), so #556's `556f-all-QA2-serialA.log` style names are read
4. 680e2a19 - records: both drive outputs, PROOF.md section, README, TC-FG-004 clause

Proof on B4's tree: `bash gates/fastgate-drive.sh fixed` at b96f3a82 79 ok / 0 FAIL / 1 skipped (H1b, no esbuild), 68 minutes; control at 182a553c (filter not widened) 49 / 30 / 1. observed-premise-selftest 7/0; cited-not-run --selftest 60/0.

WHY NOT MERGED INTO #557: part three requires an 'inputs observed' line for every regress gate in the newest green full log. #557 adds gates (388 is already merged), so with these commits fastgate-drive's positive cases go red (about 30) inside #557's own landing suite. Apply them (`git am -3 claude/agents/held/qa24-557/*.patch`) right after #557's green 557-all.log is committed, re-run the drive, and land them on their own. The structural catch-22 (a tree that adds gates can never pass the drive before its own full log exists) is a design job of its own.
