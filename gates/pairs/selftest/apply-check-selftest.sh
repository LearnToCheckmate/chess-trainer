#!/usr/bin/env bash
# gates/pairs/selftest/apply-check-selftest.sh - controls for `run-pairs.js --apply-check` [#554, jobs/pairs-break-patches-go-stale-
# as-later-merges-move-their-context-2026-11-24]. No browser, a few seconds. Builds throwaway jobs dirs in $TMPDIR, each with one job
# whose breaks are cut against gates/pairs/README.md at HEAD, and asserts the verdict:
#  A1 one fresh break                       -> exit 0, APPLY CHECK OK, 1 break
#  A2 a break whose context moved           -> exit 1, a STALE line naming it
#  A3 a break that changes nothing          -> exit 1, an EMPTY line
#  A4 a jobs dir with no job files          -> exit 1, "a check over nothing is red"
#  A5 a break whose patch file is missing   -> exit 1, a MISSING line
# Prints `APPLY-CHECK SELFTEST OK (5 of 5)` only when all five hold.
# CONTROL-RECORD: 3218c4bc 2026-12-01 total=5 red=1 scope=copy:run-pairs.js how=#554 n45: the STALE test defanged (if(false)) - A2 red, 4 of 5; and separately the n>0 floor removed - A4 red, 4 of 5
set -u
G="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$G/../.." && pwd)"; RP="$G/run-pairs.js"; RP="${CT_RP:-$RP}"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
F=gates/pairs/README.md; L1="$(git -C "$ROOT" show HEAD:$F | sed -n 1p)"
mk(){ local d="$T/$1"; mkdir -p "$d/jobs" "$d/breaks"; echo "$d"; }
job(){ printf '{"job":"st-%s","gate":"x.js","checks":["X"],"situations":[{"name":"s","match":"."}],"breaks":[{"name":"%s","patch":"breaks/%s.diff","mustFailIn":["s"]}]}\n' "$2" "$2" "$2" > "$1/jobs/st-$2.json"; }
fresh(){ (cd "$ROOT" && git show HEAD:$F > "$T/orig" && { echo "BROKEN $L1"; sed -n '2,$p' "$T/orig"; } > "$T/mod" && diff -u --label a/$F --label b/$F "$T/orig" "$T/mod"); }
ok=0; n=0
say(){ n=$((n+1)); if [ "$1" = 1 ]; then ok=$((ok+1)); echo "ok   A$n $2"; else echo "FAIL A$n $2"; fi; }
run(){ node "$RP" --apply-check --jobs-dir "$1/jobs" 2>&1; }
d=$(mk a1); job "$d" fresh; fresh > "$d/breaks/fresh.diff"; o=$(run "$d"); r=$?
say $([ $r = 0 ] && grep -q 'APPLY CHECK OK: 1 breaks' <<<"$o" && echo 1 || echo 0) "one fresh break reads OK (rc $r)"
d=$(mk a2); job "$d" moved; fresh | sed "s/^ \(.\)/ X\1/" > "$d/breaks/moved.diff"; o=$(run "$d"); r=$?
say $([ $r = 1 ] && grep -q '^STALE st-moved / moved' <<<"$o" && echo 1 || echo 0) "a break whose context moved reads STALE (rc $r)"
d=$(mk a3); job "$d" empty; printf 'diff --git a/%s b/%s\n--- a/%s\n+++ b/%s\n' $F $F $F $F > "$d/breaks/empty.diff"; o=$(run "$d"); r=$?
say $([ $r = 1 ] && grep -qE '^(EMPTY|STALE) st-empty / empty' <<<"$o" && echo 1 || echo 0) "a break that changes nothing is red (rc $r)"
d=$(mk a4); o=$(run "$d"); r=$?
say $([ $r = 1 ] && grep -q 'a check over nothing is red' <<<"$o" && echo 1 || echo 0) "no job files is red (rc $r)"
d=$(mk a5); job "$d" gone; o=$(run "$d"); r=$?
say $([ $r = 1 ] && grep -q '^MISSING st-gone / gone' <<<"$o" && echo 1 || echo 0) "a missing patch file reads MISSING (rc $r)"
if [ $ok = $n ]; then echo "APPLY-CHECK SELFTEST OK ($ok of $n)"; exit 0; else echo "APPLY-CHECK SELFTEST FAILED ($ok of $n)"; exit 1; fi
