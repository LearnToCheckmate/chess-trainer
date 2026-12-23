#!/bin/bash
# BR11: the app-cadence depth-16 search over the 42 saved-review games, in chunks of about 11 minutes so no single run holds a slot for long.
# Each chunk is its own runslot call (the queue itself is NOT wrapped). Resumable: a group already in the jsonl is skipped.
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; F=$S/f-b6b
OUT=${1:-$F/out/app16.jsonl}; LOG=${2:-$F/out/app16.log}
for n in 1 2 3 4 5 6 7 8; do
  echo "== chunk $n $(date -u +%H:%M:%SZ)" >> "$LOG"
  BR_MAXSEC=${BR_MAXSEC:-660} bash $S/runslot.sh timeout 1200 node $F/search-app.js "$OUT" >> "$LOG" 2>&1
  rc=$?
  echo "== chunk $n ended rc=$rc $(date -u +%H:%M:%SZ)" >> "$LOG"
  if tail -3 "$LOG" | grep -q '^ALLDONE'; then echo QUEUE-ALLDONE >> "$LOG"; exit 0; fi
  if [ $rc -ne 0 ]; then echo "QUEUE-FAILED rc=$rc" >> "$LOG"; exit $rc; fi
done
echo QUEUE-GAVE-UP >> "$LOG"; exit 1
