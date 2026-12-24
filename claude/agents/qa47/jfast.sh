#!/bin/bash
# jfast.sh <up|sw|pdu|pds|dsk> <from> <n> [seconds] [geo] : as jone.sh, and a step gives up after 2.5 s (the light harness has no layout, so a board is never "seen"): for the words and the taps only
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
geo=kunal761; case $1 in sw) geo=w761h375;; pdu) geo=w820h1180;; pds) geo=w1180h820;; dsk) geo=w1440h900;; esac; [ -n "$5" ] && geo=$5
B=$F/w-fast.js; python3 - $S/b7o/q47.js $B <<'P'
import re,sys
s=open(sys.argv[1],encoding='utf8').read(); n=len(re.findall(r'\w+=\w+\.max\|\|15e3',s)); assert n==1,n
s=re.sub(r'(\w+)=(\w+)\.max\|\|15e3',r'\1=2500',s); s=re.sub(r'(15\. Bxa8 Nb6) 16\. Qc7 .*? 52\. Nd8 1-0',r'\1 1-0',s); open(sys.argv[2],'w',encoding='utf8').write(s)
P
WG=$1 WGEO=$geo WFROM=$2 WN=$3 WX=${WX:-10} WLIM=${4:-30} WDUMP=1 timeout $(( ${4:-30} + 10 )) bash $F/jw.sh $B $F/out/fast-$1-$2.txt; rm -f $B
grep -E " ok  | MISS |tap missed|text:|THREW|^end|\"err\"" $F/out/fast-$1-$2.txt | cut -c1-${W:-420}
