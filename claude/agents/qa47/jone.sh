#!/bin/bash
# jone.sh <up|sw|pdu|pds|dsk> <from> <n> [seconds] : one or two cards in the light harness, a short piece, no line
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q; cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
geo=kunal761; case $1 in sw) geo=w761h375;; pdu) geo=w820h1180;; pds) geo=w1180h820;; dsk) geo=w1440h900;; esac
B=$F/w-one.js; cp $S/b7o/q47.js $B; WG=$1 WGEO=$geo WFROM=$2 WN=$3 WX=${WX:-10} WLIM=${4:-9} WDUMP=1 timeout $(( ${4:-9} + 8 )) bash $F/jw.sh $B $F/out/one-$1-$2.txt; rm -f $B
grep -E " ok  | MISS |tap missed|cts:|text:|THREW|^end|\"err\"" $F/out/one-$1-$2.txt | cut -c1-${W:-420}
