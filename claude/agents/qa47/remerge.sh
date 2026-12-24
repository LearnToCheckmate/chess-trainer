#!/bin/bash
# remerge.sh : the newest b18-int into f7-qa47. chess.jsx is never merged by lines: the gallery's part is spliced over b18-int's own file (splice.py, every anchor once).
# Stops with the tree in the merge when anything but chess.jsx and the retired gates conflicts; then: resolve, git add, and run it again with "go".
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q
cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60 || exit 1
[ "$(git branch --show-current)" = f7-qa47 ] || { echo "not on f7-qa47"; exit 1; }
T=$(git rev-parse --short b18-int); TS=$(git rev-parse b18-int)
if [ "$1" != go ]; then
  [ -z "$(git status --short)" ] || { echo "not clean"; git status --short | head; exit 1; }
  git merge-base --is-ancestor $TS HEAD && { echo "b18-int $T is already in"; exit 0; }
  printf 'QA47 (batch 18, B7): the merged tree again (b18-int %s) into the gallery'"'"'s branch; chess.jsx'"'"'s gallery part is spliced over the merged app\n\n%s\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01RC45u5RHNBpmHPRQSP6ras\n' "$T" "$(git log --first-parent --format='  %s' HEAD..$TS | cut -c1-150 | head -40)" > $S/b7o/m-remerge.txt
  git merge --no-commit --no-ff $TS -F $S/b7o/m-remerge.txt > $F/out/remerge.txt 2>&1; echo "merge rc=$?"
fi
M=$(git rev-parse -q --verify MERGE_HEAD) || { echo 'no merge in progress'; exit 1; }; git show $M:chess.jsx > $F/pristine.jsx;   # the very commit being merged, not wherever the branch stands by now
 (cd $F && python3 splice.py) || { echo "SPLICE FAILED: an anchor moved; chess.jsx is left as the merge left it"; exit 1; }
cp $F/out-chess.jsx chess.jsx; git add chess.jsx
for g in 250-gallery-look-cards-play-to-their-end 328-puzzle-solve-card-sandboxed 362-gallery-new-look-cards-walk-to-their-end 373-gallery-instruction-bar-clear-of-what-a-step-checks 374-gallery-one-sideways-card 393-gallery-qa48-older-looks-cards 419-gallery-instruction-bar-clear-of-the-review-and-brilliant-steps 420-gallery-instruction-bar-clear-of-the-sideways-steps; do
  [ -e gates/regress/$g.js ] && { echo "retired gate changed on the merged tree, kept out: $g (read its change: git diff HEAD...b18-int -- gates/regress/$g.js)"; git rm -q -f gates/regress/$g.js; }; done
C=$(git diff --name-only --diff-filter=U); [ -n "$C" ] && { echo "BY HAND:"; echo "$C"; exit 1; }
CT_RUNID=build__1797783639411 CT_OUT=$S/b7o/q47.tmp.js bash gates/build.sh '#557' 2>&1 | tail -1 | cut -c1-200
[ -s $S/b7o/q47.tmp.js ] || { echo "NO BUNDLE"; exit 1; }
git commit -q -F $S/b7o/m-remerge.txt && git log -1 --format='%h %p %s' | cut -c1-150
echo "trailer $(git log -1 --format=%B | grep -c Claude-Session) signed $(git cat-file commit HEAD | sed -n '1,/^$/p' | grep -c '^gpgsig')"
mv $S/b7o/q47.tmp.js $S/b7o/q47.js; cp $S/b7o/q47.js $S/b7o/walk-next.tmp && mv $S/b7o/walk-next.tmp $S/b7o/walk-next.js; md5sum $S/b7o/q47.js | cut -c1-12
