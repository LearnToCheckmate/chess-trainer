#!/bin/bash
# cutrest.sh : the breaks of OTHER gates that the gallery's branch makes stale (it edits or moves lines beside them), cut again with the same mutation; chess.jsx must be committed. Run after the last remerge, then cut468.sh
cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60 || exit 1
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; C="python3 $S/b7o/q/cut.py"
git diff --quiet -- chess.jsx || { echo "chess.jsx is not committed"; exit 1; }
L=$(python3 $S/b7o/stale2.py b18-int | grep '\.diff$' | sed 's/\.diff$//' | while read n; do
  grep -l "$n" gates/pairs/jobs/*.json > /dev/null 2>&1 && echo $n; done | tr '\n' ',' | sed 's/,$//')   # only breaks a living job uses
[ -n "$L" ] && node gates/pairs/recut.js --only $L --write 2>&1 | cut -c1-220 | grep -v "^WROTE" | tail -12
$C 569-ask-why-is-drawn-for-everybody "askOn=((devOn&&!GAL.on)||ASK_LIVE)&&!ageNoAsk;" "askOn=true&&!ageNoAsk;"
$C 230-progress-not-kept "const anaPartPut=(k,rs,w)=>{try{const all=anaPartAll()," "const anaPartPut=(k,rs,w)=>{return;try{const all=anaPartAll(),"
$C 534-the-look-is-not-kept-with-the-review "if(!_anaStop.on){const _h2=evalCacheAll()[_ck]||_hit;evalCacheSet(_ck,{..._h2,ag:_ag,thU});_look=" "if(!_anaStop.on){_look="
python3 - <<'P'
import subprocess
p='chess.jsx'; s=open(p,encoding='utf8').read(); a=s.index("  {id:'LIS',g:'up',jobs:"); b=s.index("  {id:'SWP',g:'up',jobs:",a)
open(p,'w',encoding='utf8').write(s[:a]+s[b:]); d=subprocess.run(['git','diff','-U2',p],capture_output=True,text=True).stdout
open('gates/pairs/breaks/g15-a-look-card-dropped.diff','w',encoding='utf8').write(d); subprocess.run(['git','checkout','--',p],check=True); print('g15',len(d))
P
echo "still stale:"; python3 $S/b7o/stale2.py b18-int | grep '\.diff$' | sed 's/\.diff$//' | while read n; do grep -l "$n" gates/pairs/jobs/*.json > /dev/null 2>&1 && echo "  $n"; done
