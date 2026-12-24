#!/bin/bash
# jw.sh <bundle> <out> : walk.js in the light harness, waiting its turn (env WG WGEO WFROM WN WX WLIM)
cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60
CT_APP=$1 PW_FISH=$PWD/gates/engine-extract.js PW_THINK=${PW_THINK:-60} node -r /tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f-b11k/jsd/shim.js /tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q/p/walk.js > $2 2>&1
echo "exit $?" >> $2
