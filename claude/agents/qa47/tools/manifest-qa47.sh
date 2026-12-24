#!/bin/bash
# manifest-qa47.sh <tree> : QA47's part of gates/gate-manifest.tsv and gates/gate-required-floor.tsv, made on the tree that holds the merge.
# The new gallery set retired eight gates and added gate 468. The branch f7-qa47 does NOT carry these rows (it leaves both files as b18-int has them), so a merge
# of it meets no conflict in either file; the rows are made here, on the merged tree, in the order the floor register asks: one `retire` for each gate that left
# (each from a tree that stands at its recorded state), then `sync` for the gate that arrived, then `check`.
# Run once in this order on b18-int f83f0adf + the branch (24 Dec, 03:4xZ): 442 required, 442 present, 0 missing, 0 unlisted, 12 retired, reqset VERIFIED.
# It takes about four minutes on a busy machine, so it goes through the line: bash S/runslot.sh bash S/b7o/q/manifest-qa47.sh <tree>
W=${1:?the tree to write in}; cd "$W" || exit 1
export CT_BUILD='#557' CT_RUNID=build__1797783639411; M=gates/gate-manifest.tsv
WHY="the new gallery set (QA47, batch 18) flushed the cards this gate read; each of its assertions has a line in gate 468 or in a gate that stays, named in claude/agents/qa47-cards-557.md section 3"
G="250-gallery-look-cards-play-to-their-end 328-puzzle-solve-card-sandboxed 362-gallery-new-look-cards-walk-to-their-end 373-gallery-instruction-bar-clear-of-what-a-step-checks 374-gallery-one-sideways-card 393-gallery-qa48-older-looks-cards 419-gallery-instruction-bar-clear-of-the-review-and-brilliant-steps 420-gallery-instruction-bar-clear-of-the-sideways-steps"
state(){ awk -F'\t' -v g="$1.js" '$1==g{print $2}' $M; }
for g in $G; do [ -e gates/regress/$g.js ] && { echo "STILL ON DISK: $g.js (the retired gates must be out of gates/regress first)"; exit 1; }; done
for g in $G; do [ "$(state $g)" = retired ] && { echo "already retired: $g"; continue; }
  bash gates/gatemanifest.sh retire $g.js "$WHY" 2>&1 | tail -2; [ "$(state $g)" = retired ] || { echo "NOT RETIRED: $g - stopped, nothing more written"; exit 1; }; done
bash gates/gatemanifest.sh sync 'QA47 (batch 18): gate 468, the two phone recordings of the Preview gallery play on an example copy and show what their words say' 2>&1 | grep -v "^$" | tail -3
bash gates/gatemanifest.sh check 2>&1 | tail -4
