#!/bin/bash
# w.sh <name> <up|sw|dsk> <geo> <from> <n> [x] : one walk of cards from+1..from+n in the short lane, 140 s at most (its own limit 118)
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/b7o/q
cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60; mkdir -p $F/shots/$1; rm -f $F/shots/$1/*.png
B=$F/w-$1.js; cp ${WB:-$S/b7o/q47.js} $B
RUNSLOT_SHORT=1 CT_APP=$B WG=$2 WGEO=$3 WFROM=$4 WN=$5 WX=${6:-6} WLIM=${WL:-118} WDUMP=1 WSHOT=$F/shots/$1 setsid nohup bash $S/runslot.sh timeout 140 node $F/p/walk.js > $F/out/$1-$2.txt 2>&1 < /dev/null &
echo $! > $F/out/$1.pid; echo "started $1 pid $!"
