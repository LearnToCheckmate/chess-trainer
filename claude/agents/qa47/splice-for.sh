#!/bin/bash
# splice-for.sh <tree> : for the ONE merge that brings the new gallery set (f7-qa47) into a b18-int that has moved since the branch last took it in.
# If that merge stops on chess.jsx, do not resolve it by hand: the set's code is put over the merged tree's OWN chess.jsx by the tool that wrote it (every anchor
# found once, or it stops and says which). Run this in the tree where the merge stopped; it writes chess.jsx, builds a trial bundle, and `git add`s the file.
# Not needed again once the set is in b18-int: from then on the gallery is ordinary lines of chess.jsx.
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; W=${1:?the tree where the merge stopped}; cd "$W" || exit 1
git rev-parse -q --verify MERGE_HEAD >/dev/null || { echo "no merge in progress in $W"; exit 1; }
# the side that does NOT hold the new set yet is the merged tree's: HEAD when f7-qa47 is being merged into it
side=HEAD; git show $side:chess.jsx | grep -q "const GAL_CARDS=\[" && side=MERGE_HEAD
git show $side:chess.jsx | grep -q "const GAL_CARDS=\[" && { echo "both sides hold the new set already: merge chess.jsx by its lines"; exit 1; }
git show $side:chess.jsx > $F/pristine.jsx; (cd $F && python3 splice.py) || { echo "SPLICE STOPPED: an anchor moved in the merged tree's chess.jsx; tell B7 which (the line above)"; exit 1; }
cp $F/out-chess.jsx chess.jsx && git add chess.jsx && echo "chess.jsx written from $side's own file with the set spliced in, and added"
CT_RUNID=build__1797783639411 CT_OUT=$S/b7o/splice-for.js bash gates/build.sh '#557' 2>&1 | tail -1 | cut -c1-200
git diff --name-only --diff-filter=U | sed 's/^/STILL IN CONFLICT: /'
