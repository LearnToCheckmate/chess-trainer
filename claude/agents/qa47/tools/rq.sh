#!/bin/bash
# rq.sh <n> <command...> : a walk through the short line, asked for again while another walk of mine is running
cd /tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q; n=$1; shift
for k in 1 2 3 4 5 6; do RUNSLOT_SHORT=1 bash ../../runslot.sh timeout 145 "$@" > out/run$n.txt 2>&1; r=$?; echo "exit $r" >> out/run$n.txt; [ $r = 75 ] || break; done
