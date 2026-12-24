#!/bin/bash
# jboth.sh <tag> : both phone recordings in the light harness (no browser, no layout: only the words and the taps), one after the other, 65 seconds each
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
B=$F/w-j$1.js; cp $S/b7o/q47.js $B
for g in ${G:-up sw}; do WG=$g WGEO=$([ $g = up ] && echo kunal761 || echo w761h375) WFROM=${FROM:-0} WN=${N:-99} WX=${WX:-8} WLIM=${WL:-62} WDUMP=1 bash $F/jw.sh $B $F/out/j$1-$g.txt; done; rm -f $B
