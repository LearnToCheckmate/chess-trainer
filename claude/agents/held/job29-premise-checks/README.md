# Job 29, held: the premise checks read the gates' source instead of asking them to declare inputs

Held at #555 (build__1796689671409), 10 Dec 2026, by the lead. NOT APPLIED to the tree.

The two patches here are the job's own commits from batch 15 (d1c6daf1, 4e4698c6 on the held branch
claude/exciting-noether-6skurd-b3o), re-applied cleanly onto c18094cd by seat B1 (Sonnet) as fbb17ee6 and 2d68c553.

Why held: with them applied, `bash gates/fastgate-drive.sh fixed` reads 49 ok / 30 FAIL / 1 skipped. Every FAIL is
"FULL SUITE REQUIRED ... no 'inputs observed' line in claude/agents/gatelogs/554d-all.log": the newest green log
observes 251 gates, and 28 gates (300, 318-344) were added after it. The full suite runs fastgate-drive in its unit
layer, so merging now would put 30 reds into the landing suite - the job record's own whatIsLeft says to merge after
a full-suite log covering every gate is committed.

To land: once a GATES GREEN full-suite log of this batch is committed, `git am` these two patches, re-run
`bash gates/fastgate-drive.sh fixed` (expect all ok), and commit its result beside PROOF.md.
