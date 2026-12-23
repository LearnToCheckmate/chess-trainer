#!/bin/bash
# BR11: the app-cadence depth-16 search over the 42 saved-review games at LOW priority (the lead's word, 06:4xZ Wed 23 Dec): chunks of about
# 4 minutes, each its own RUNSLOT_LOW=1 runslot call, so gates and merge checks go first and the search fills free slots.
# Resumable: a table group already in the jsonl is skipped. Waits for an earlier chunk (its node pid, $3) to end before the first chunk.
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/f-b6b
OUT=${1:-$F/out/app16.jsonl}; LOG=${2:-$F/out/app16.log}; PREV=$3
if [ -n "$PREV" ]; then while kill -0 "$PREV" 2>/dev/null; do sleep 2; done; fi
for n in $(seq 1 40); do
  echo "== low chunk $n $(date -u +%H:%M:%SZ)" >> "$LOG"
  RUNSLOT_LOW=1 BR_MAXSEC=${BR_MAXSEC:-240} bash $S/runslot.sh timeout 900 node $F/search-app.js "$OUT" >> "$LOG" 2>&1
  rc=$?
  echo "== low chunk $n ended rc=$rc $(date -u +%H:%M:%SZ)" >> "$LOG"
  if tail -3 "$LOG" | grep -q '^ALLDONE'; then echo QUEUE-ALLDONE >> "$LOG"; exit 0; fi
  if [ $rc -ne 0 ]; then echo "QUEUE-FAILED rc=$rc" >> "$LOG"; exit $rc; fi
done
echo QUEUE-GAVE-UP >> "$LOG"; exit 1
