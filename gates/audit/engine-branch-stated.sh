#!/usr/bin/env bash
# gates/audit/engine-branch-stated.sh - DOES EVERY GATE THAT FORCES ct_pool SAY WHICH ENGINE BRANCH IT LEAVES UNCOVERED?
#
# WHY THIS EXISTS [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-
# single-worker-fallback-2026-10-21]. A gate that seeds ct_pool runs the app's POOLED Stockfish path, and the branches a cheap
# or busy phone takes - sfEval1 on the analysis worker, the built-in engine - are reached only by the harness's engineFail
# launch option (gates 34, 86, 110, 146 drive it). The job's fix is a header line in every such gate, "THE ENGINE BRANCH",
# saying the pooled path is the one run and whether its assertions depend on it. #550 wrote 15, #554 B2 wrote 77, and the
# class GREW BACK each time: the 15 Nov checker found 33 silent gates on e55fb77 (28 of them added after #550's commit), and
# the 4 Dec read found 298 and 308 silent on main after #554's recount said 0. A recount by hand cannot keep a count at 0
# while new gates keep landing; this is the static check the 15 Nov checker asked for.
#
# THE RULE, DELIBERATELY WIDER THAN THE JOB'S CLASS: the job counts gates whose EVERY L.launch forces ct_pool, and deciding
# "every" needs a JavaScript parser that this repository does not carry (gates/package.json has none). So this check asks the
# question one level up, which needs none: a gate file that calls L.launch and names ct_pool on any line that is not wholly a
# comment must carry a line containing "THE ENGINE BRANCH" or drive the route itself (the word engineFail in the file). That
# set CONTAINS the job's class, so 0 here implies 0 there; the price is that a gate forcing ct_pool on only some launches
# must state its branch too, which is the same sentence and no less true for it. A ct_pool named only in a comment does not
# count (control S3), and a trailing comment on a code line does - over-inclusive on purpose, never under.
#
# OUTPUT PASS/FAIL lines EB0 (scope non-empty), EB1 (none silent), EB-S1..S7 (the selftest), so gates/pairs can grade it.
# USAGE  bash gates/audit/engine-branch-stated.sh [dir]     dir defaults to gates/regress
#        bash gates/audit/engine-branch-stated.sh --selftest
# EXIT   0 every in-scope gate states its branch | 1 at least one does not (each is named) | 2 could not run, or NO gate is in
#        scope: an empty denominator is reported, never credited (CLAUDE.md: assert the collection is non-empty).
set -uo pipefail
G="$(cd "$(dirname "$0")/.." && pwd)"

check(){ # <dir>
  local D="$1" f scope=0 stated=0 silent=0 names=""
  [ -d "$D" ] || { echo "NOT CHECKED: no directory $D"; return 2; }
  for f in "$D"/*.js; do
    [ -f "$f" ] || continue
    grep -q 'L\.launch' "$f" || continue
    # code lines only: drop lines whose first non-space characters open or continue a comment
    awk '{s=$0; sub(/^[[:space:]]+/,"",s); if (s ~ /^(\/\/|\/\*|\*)/) next; if (index($0,"ct_pool")) {found=1; exit}} END{exit !found}' "$f" || continue
    scope=$((scope+1))
    if grep -q 'THE ENGINE BRANCH' "$f" || grep -q 'engineFail' "$f"; then stated=$((stated+1))
    else silent=$((silent+1)); names="$names $(basename "$f")"; fi
  done
  echo "engine-branch-stated: $scope gate(s) name ct_pool in code; $stated state their engine branch; $silent silent"
  [ "$scope" -gt 0 ] || { echo "FAIL EB0 the scope is non-empty: no gate in $D names ct_pool in code - an empty set is not a pass"; return 2; }
  echo "PASS EB0 the scope is non-empty: $scope gate(s)"
  if [ "$silent" -gt 0 ]; then echo "FAIL EB1 every gate naming ct_pool states its engine branch: $silent silent:$names"; echo "  add a 'THE ENGINE BRANCH' header line (the pooled path is the one run; the fallbacks are engineFail 'pool'|'all'|'review'; whether this gate's assertions depend on it)"; return 1; fi
  echo "PASS EB1 every gate naming ct_pool states its engine branch: $stated of $scope"
  return 0
}

selftest(){
  local pass=0 fail=0 rc T
  T="$(mktemp -d 2>/dev/null)" || { echo "NOT CHECKED: no scratch"; return 2; }
  ok(){ echo "PASS EB-$1"; pass=$((pass+1)); }; no(){ echo "FAIL EB-$1"; fail=$((fail+1)); }
  mk(){ mkdir -p "$T/$1"; printf '%s\n' "$3" > "$T/$1/$2"; }
  # S1 a gate forcing ct_pool with no line is red
  mk s1 1-a.js "const L=require('../lib');L.launch({geo:'kunal761',store:{ct_pool:'3'}});"
  check "$T/s1" >/dev/null 2>&1; rc=$?; [ "$rc" = 1 ] && ok "S1 ct_pool with no branch line is red" || no "S1 (exit $rc, wanted 1)"
  # S2 the same gate with the line is green
  mk s2 1-a.js "// THE ENGINE BRANCH: every launch passes ct_pool; nothing here reads an engine number.
const L=require('../lib');L.launch({geo:'kunal761',store:{ct_pool:'3'}});"
  check "$T/s2" >/dev/null 2>&1; rc=$?; [ "$rc" = 0 ] && ok "S2 the branch line makes it green" || no "S2 (exit $rc, wanted 0)"
  # S3 ct_pool named only in a comment is out of scope (and then the set is empty: exit 2, not a pass)
  mk s3 1-a.js "// this gate does not set ct_pool
/* nor ct_pool here */
const L=require('../lib');L.launch({geo:'kunal761'});"
  check "$T/s3" >/dev/null 2>&1; rc=$?; [ "$rc" = 2 ] && ok "S3 a comment-only ct_pool is out of scope, and an empty scope is exit 2" || no "S3 (exit $rc, wanted 2)"
  # S4 a gate that drives the route states the branch by doing it
  mk s4 1-a.js "const L=require('../lib');L.launch({geo:'kunal761',engineFail:'all',store:{ct_pool:'1'}});"
  check "$T/s4" >/dev/null 2>&1; rc=$?; [ "$rc" = 0 ] && ok "S4 a gate driving engineFail is green" || no "S4 (exit $rc, wanted 0)"
  # S5 a file that never launches is out of scope (a helper, not a gate)
  mk s5 1-a.js "localStorage.setItem('ct_pool','3');"
  mk s5 2-b.js "// THE ENGINE BRANCH: stated.
const L=require('../lib');L.launch({store:{ct_pool:'3'}});"
  check "$T/s5" >/dev/null 2>&1; rc=$?; [ "$rc" = 0 ] && ok "S5 a non-launching file is not counted" || no "S5 (exit $rc, wanted 0)"
  # S6 THE SUBJECT REMOVED: the committed gates with the line stripped from every file that carries it must go red, and the
  # committed gates as they stand must be green. A check shown green only over a tree that holds its subject is not shown able to fail.
  mkdir -p "$T/s6"; cp "$G"/regress/*.js "$T/s6/"; sed -i '/THE ENGINE BRANCH/d' "$T"/s6/*.js
  check "$T/s6" >/dev/null 2>&1; rc=$?; [ "$rc" = 1 ] && ok "S6 the committed gates with every branch line stripped are red" || no "S6 (exit $rc, wanted 1)"
  check "$G/regress" >/dev/null 2>&1; rc=$?; [ "$rc" = 0 ] && ok "S7 the committed gates as they stand are green" || no "S7 (exit $rc, wanted 0)"
  rm -rf "$T"
  echo "engine-branch-stated selftest: $pass pass / $fail fail"; [ "$fail" -eq 0 ]
}

case "${1:-}" in --selftest) selftest; exit $? ;; "") check "$G/regress"; exit $? ;; *) check "$1"; exit $? ;; esac
