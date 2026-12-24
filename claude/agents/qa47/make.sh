#!/bin/bash
# THE PREVIEW GALLERY'S DRAFTS AND TOOLS (QA47, batch 18), kept here so that a container that goes does not take them. They work in the scratch folder: copy this folder to
# $S/b7o/q first. The app's chess.jsx is never edited by hand for a card while the set is not merged: gal1 (the engine of a recording), rev (recorded reviews), gal2 (the example
# world), gal3 (THE CARDS), gal4, gal5 (the one-press items, the hands-on lines) and api (the ways to a screen) are the drafts; splice.py puts them over the merged app's own file.
# In order: remerge.sh (takes the newest b18-int in, splices, builds, commits), an edit of the drafts and of gate 468's WANT and SAY, make.sh (splice, build, saycheck), w.sh (a walk),
# fill.py and docfix.py and doc4.py (gates 15 and 249, the cards' page), cut468.sh (the gallery's own breaks), manifest-qa47.sh (the lead's tree, at the merge). To go when the set is merged.
# make.sh : the drafts spliced over the pristine merged chess.jsx into this tree, and the bundle built (S/b7o/q47.js)
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60 || exit 1
(cd $F && python3 splice.py) || { echo "SPLICE FAILED"; exit 1; }
cp $F/out-chess.jsx chess.jsx; CT_RUNID=build__1797783639411 CT_OUT=$S/b7o/q47.tmp.js bash gates/build.sh '#557' 2>&1 | tail -4 | cut -c1-300
[ -s $S/b7o/q47.tmp.js ] && mv $S/b7o/q47.tmp.js $S/b7o/q47.js && md5sum $S/b7o/q47.js | cut -c1-12
node $F/saycheck.js 2>&1 | grep -v "^$" | tail -${1:-14}
