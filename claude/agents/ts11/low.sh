#!/bin/bash
# low.sh <jobs> <out> <depth> <mpv> : engine work in the limiter's low lane, one core, in pieces of at most four minutes so that no slot is held long
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad
for i in $(seq 1 60); do RUNSLOT_LOW=1 bash $S/runslot.sh timeout 330 node $S/f-b14r/ts11/eng.js "$1" "$2" "$3" "$4" 240; r=$?; date -u +%H:%M:%S; [ $r -eq 3 ] || exit $r; done
