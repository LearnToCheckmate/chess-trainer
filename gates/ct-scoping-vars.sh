#!/usr/bin/env bash
# gates/ct-scoping-vars.sh - THE REGISTER OF CT_* SCOPING VARIABLES, DERIVED FROM THE GATES THAT READ THEM, NEVER TYPED.
# #554 B2, jobs/a-full-suite-records-and-refuses-ct-scoping-variables-that-shrink-a-gate-2026-11-20 (flags/antagonist-a-552 finding 3).
#
# WHY: about seventy gates read a CT_* switch from their environment that runs FEWER cases (a block filter, a geometry list, a lane
# switch such as CT_G20_LANE_A_ONLY) or substitutes the thing under test (CT_SRC, a different chess.jsx for a node gate). Each scales
# its own guards down with it, so a full suite launched with one leaked into its environment drops cases and still ends GATES GREEN.
# A typed list would be stale the day the next gate adds a switch, so the list is computed here, every time, from the source:
#   SCOPING = every CT_* name on the CODE lines (not the comment lines) of gates/regress/*.js and gates/drive/*.js
#             MINUS the names the harness itself owns: what gates/lib.js reads (CT_APP, CT_PIN, CT_SHOTS ...), what gates/build.sh
#             reads (CT_OUT, CT_RUNID, CT_RENUM: they shape a BUILD, never a gate's cases) and what gates/gates.sh exports to its
#             gates (CT_APP, CT_EXPECT, CT_SHOTS, CT_SUBSET ...).
# A name ending in '_' (a prefix read as process.env['CT_X_'+k]) matches every variable that starts with it.
#
#   gates/ct-scoping-vars.sh [ROOT]                 the register, one name per line
#   gates/ct-scoping-vars.sh --set [ROOT]           the scoping variables SET (non-empty) in this environment, NAME=VALUE (value cut
#                                                   at 60); exit 1 if any, 0 if none
#   gates/ct-scoping-vars.sh --named <log> [ROOT]   the scoping names a gates.sh log's 'ct environment:' line names; exit 1 if any,
#                                                   0 if none, 3 if the log carries no such line (a log written before #554)
# Every mode exits 2 when the register comes out EMPTY: a register of nothing is never an answer, the derivation is broken.
set -uo pipefail
MODE=list; LOGF=""
case "${1:-}" in
  --set) MODE=set; shift;;
  --named) MODE=named; LOGF="${2:-}"; shift; [ "$#" -gt 0 ] && shift;;
esac
ROOT="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
G="$ROOT/gates"
code_names(){ # the CT_* tokens on the code lines of the files given
  [ "$#" -gt 0 ] || return 0
  # Whole comment lines are dropped (// lines, and the * or /* lines of a block comment); a // after code on the same line is
  # kept, because a URL in a string carries one. A first draft stripped /* ... */ spans with a regex and LOST CT_BLK, CT_HM_BLOCKS
  # and CT_HM_NOW - a '/*' inside a string or a regex opened a 'comment' that swallowed real reads - so the cruder filter is the
  # safe one: it can only ADD a name (a block-comment line that does not start with '*'), never drop a read.
  grep -hvE '^[[:space:]]*(//|\*|/\*)' "$@" 2>/dev/null | grep -oE '\bCT_[A-Z0-9_]+' | sort -u
}
harness_names(){
  code_names "$G/lib.js"
  grep -ohE '\bCT_[A-Z0-9_]+' "$G/build.sh" 2>/dev/null
  grep -oE 'export CT_[A-Z0-9_]+' "$G/gates.sh" 2>/dev/null | sed 's/^export //'
}
register(){
  local used own
  used="$(code_names "$G"/regress/*.js "$G"/drive/*.js)"
  own="$(harness_names | sort -u)"
  comm -23 <(printf '%s\n' "$used" | sed '/^$/d') <(printf '%s\n' "$own" | sed '/^$/d')
}
REG="$(register)"
if [ -z "$REG" ]; then echo "ct-scoping-vars: REFUSING - the register derived from $G/regress and $G/drive is EMPTY, so the derivation is broken" >&2; exit 2; fi
is_scoping(){ # <name>: 0 iff the register names it, exactly or by a '_' prefix
  local n="$1" r
  while IFS= read -r r; do [ -z "$r" ] && continue
    if [ "${r%_}" != "$r" ]; then case "$n" in "$r"*) return 0;; esac; elif [ "$n" = "$r" ]; then return 0; fi
  done <<<"$REG"; return 1
}
case "$MODE" in
  list) printf '%s\n' "$REG";;
  set)
    hit=0
    while IFS='=' read -r k v; do [ -z "$k" ] && continue; [ -z "$v" ] && continue
      if is_scoping "$k"; then printf '%s=%s\n' "$k" "${v:0:60}"; hit=1; fi
    done < <(env | grep -E '^CT_[A-Z0-9_]+=' | sort)
    exit "$hit";;
  named)
    [ -r "$LOGF" ] || { echo "ct-scoping-vars: cannot read the log '$LOGF'" >&2; exit 2; }
    line="$(grep -m1 '^ct environment:' "$LOGF" || true)"
    [ -n "$line" ] || exit 3
    hit=0
    for kv in ${line#ct environment:}; do k="${kv%%=*}"; [ "$k" = "(none)" ] && continue
      if is_scoping "$k"; then echo "$k"; hit=1; fi; done
    exit "$hit";;
esac
