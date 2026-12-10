# #555 B1 (Sonnet): proof for the premise-checks job (fastgate premise part three)

Job: jobs/the-premise-checks-read-the-gates-source-instead-of-asking-them-to-declare-their-inputs-2026-10-07
Brought over from batch 15's held branch claude/exciting-noether-6skurd-b3o (17631684): the job's own two commits, d1c6daf1 and
4e4698c6, cherry-picked clean onto c18094cd as fbb17ee6 and 2d68c553. The third commit, 17631684, only merges lead 7c674132 and was
not taken. Files: gates/fastgate.sh, gates/audit/observed-premise-selftest.sh, gates/audit/cited-not-run.sh, claude/stories/TEST-CASES.md.
Tree under test: HEAD 2d68c553dafe (tree clean when run).

## 1. gates/fastgate-drive.sh fixed (whatIsLeft item 1)
Command: `bash gates/fastgate-drive.sh fixed`, 2026-12-10T02:54Z, 5m48s, exit 1.
Result: `49 ok, 30 FAIL, 1 skipped` (H1b skipped, no esbuild). Failed: H1 H2 H20 H21 H23 H28 H32 H33 H37 H45 H49 H50 H51 H52 H55 H57
H60 H61 H62 H65 H67 H69 H70 H71 H72 H73 H75 H77 H78 H79.
Every FAIL is the same verdict: `FULL SUITE REQUIRED. These regress gates at HEAD have no 'inputs observed' line in
claude/agents/gatelogs/554d-all.log` (exit 2 where the case expects 0 or 1). Cause, measured: the newest committed green log, 554d-all.log,
carries observed lines for 251 gates; 277 gate files are at HEAD; 28 have none: 300 and 318 to 344, all added after that log. The same
28 appear in the selftest's S7 NOTE. This is the by-design state the job's record names ("until #554's own log is committed"), now shown
to fail the drive harness. Consequence: the drive harness, which the full suite runs in its unit layer, will be RED on this tree until a
GATES GREEN full-suite log whose sections cover those 28 gates is committed. Landing this change before that log would put those 30
reds inside the landing suite. The wiring's exit codes with part three satisfied were NOT demonstrated: an attempt to supply a
stand-in log was declined by the permission classifier, rightly, since a fabricated log is not evidence. No claim is made that the
30 cases pass once the log exists. Not run: the same drive over the parent c18094cd, to show it was green before this change.

## 2. Selftests
- `bash gates/audit/observed-premise-selftest.sh` (TC-FG-004, four shapes): 7 pass / 0 fail. S7 NOTE: RECORDS 0 over 277 gates, UNOBSERVED 28.
- `bash gates/audit/cited-not-run.sh --selftest`: 60 pass / 0 fail.

## 3. Controls (set run with the subject removed, seen red)
- Parent c18094cd's fastgate.sh (no part three): the selftest cannot find obs_premise(): `0 pass / 1 fail`.
- Mutant of the current fastgate.sh whose RECORDS test never fires (`[ "$(classify "$p")" = RECORDS ] && printf` replaced by
  `false && printf`, built with sed from gates/fastgate.sh): `2 pass / 5 fail`; red are the four shapes and S6b (1 finding where 5 are
  expected). Same figures the job recorded at 4c5ea35a and in its never-fires control.

## 4. Repository checks
- `node gates/pairs/run-pairs.js --apply-check`: `APPLY CHECK OK: 586 breaks over 220 job files at HEAD (2d68c553), 0 red`.
- `node gates/control-audit.js`: RED, a state this change does not touch (it edits no gate): `uncovered=38 none=0 unparsable=0 dirty=0
  assertionsmoved=4 nolog=26 nored=0 badrecord=0`. badrecord 0 and dirty 0. Not compared against c18094cd by a second run.
- `gates/fastgate.sh --selftest` is not a valid invocation (it takes a base sha); the script has no such flag.
- Not run: records-gate --checks and --harnesses (the job's record says OK 14 of 14 at 17631684, a different tree).
