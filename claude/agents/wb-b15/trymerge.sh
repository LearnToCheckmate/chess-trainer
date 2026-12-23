#!/bin/bash
# trymerge.sh <branch>: what my three checkers say on the tree as it would be after merging <branch> (nothing is changed)
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; cd /home/user/chess-trainer/.claude/worktrees/agent-a822c442c431b3f20
O=$(git merge-tree --write-tree HEAD "$1" 2>/dev/null | head -1); T=$S/b15/tm; rm -rf "$T"; mkdir -p "$T"
git archive "$O" chess.jsx index.html sw.js lessons.js privacy.html delete-account.html support.html terms.html refund.html app-settings.json firestore.rules storage.rules manifest.webmanifest functions store gates/app-settings.js gates/regress stockfish-18-lite-single.js | tar -x -C "$T"
echo "tree $O, conflict marks in: $(cd $T && grep -l '<<<<<<<' chess.jsx index.html sw.js lessons.js privacy.html delete-account.html support.html 2>/dev/null | tr '\n' ' ')"
# keep my own pages where they conflict (what I will do in the real merge)
if [ -n "$MINE" ]; then for f in privacy.html delete-account.html support.html; do git show HEAD:$f > $T/$f; done; (cd $T && node gates/app-settings.js write | head -1); fi
for f in pages forms texts; do echo "$f: $(node $T/store/$f/check.js 2>&1 | grep -c ^PASS) pass"; node $T/store/$f/check.js 2>&1 | grep -v "^PASS\|still his" | cut -c1-700; done
(cd $T && node gates/app-settings.js check | cut -c1-300)
