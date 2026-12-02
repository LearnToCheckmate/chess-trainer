#!/usr/bin/env bash
# gates/audit/observed-premise-selftest.sh - TC-FG-004: FASTGATE'S PREMISE PART THREE REFUSES A RECORDS PATH A GATE READ, WHATEVER SHAPE
# REACHED IT [#554 B3, item 55; jobs/the-premise-checks-read-the-gates-source-instead-of-asking-them-to-declare-their-inputs-2026-10-07].
# It runs obs_premise() and classify() EXTRACTED FROM gates/fastgate.sh (not copies, so they cannot drift) over fixture full-suite logs:
#   S1..S4  TC-FG-004's four shapes - a gate that reached claude/agents/x.md by path.join with a variable first segment, by a template
#           literal, by __dirname concatenation and by a process.env default. The parser of parts one and two cannot see any of them;
#           the observed line names the PATH, so all four must come back RECORDS (fastgate then refuses, exit 1).
#   S5      a gate with no 'inputs observed' line must come back UNOBSERVED (fastgate then routes FULL, exit 2).
#   S6      CONTROL: a log whose gates read only FORCE paths comes back with nothing (fastgate proceeds).
#   S7      the real tree: the newest committed green full-suite log at HEAD, over the regress gates at HEAD - printed, not asserted
#           (gates added after that log are UNOBSERVED until the next full suite records them, by design).
# USAGE  bash gates/audit/observed-premise-selftest.sh [fastgate.sh]   prints 'observed-premise selftest: N pass / M fail', exit 0 iff M=0
set -uo pipefail
HERE="$(cd "$(dirname "$0")/.." && pwd)"; FG="${1:-$HERE/fastgate.sh}"
cls="$(awk '/^classify\(\)\{/{p=1} p{print} p&&/^\}/{exit}' "$FG" 2>/dev/null)"
fn="$(awk '/^obs_premise\(\)\{/{p=1} p{print} p&&/^\}/{exit}' "$FG" 2>/dev/null)"
pass=0; fail=0
ok(){ if [ "$1" = yes ]; then pass=$((pass+1)); echo "PASS $2"; else fail=$((fail+1)); echo "FAIL $2"; fi; }
if [ -z "$fn" ] || [ -z "$cls" ]; then echo "FAIL obs_premise() or classify() could not be read out of $FG"; echo "observed-premise selftest: 0 pass / 1 fail"; exit 1; fi
BNRATCHET=yes; NOJEKYLL=yes; eval "$cls"; eval "$fn"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
sec(){ printf '=== %s ===\nPASS something\n     inputs observed (%s repository files read through fs or require): %s\n' "$1" "$(echo "$2" | wc -w)" "$2"; }
{ sec g-pathjoin-var "gates/lib.js claude/agents/x.md"; sec g-template "gates/lib.js claude/agents/x.md"
  sec g-dirname "claude/agents/x.md gates/regress/g-dirname.js"; sec g-envdefault "app.js claude/agents/x.md"
  sec g-clean "app.js gates/lib.js gates/drive/play.js gates/regress/g-clean.js"; echo "GATES GREEN #999"; } > "$T/log"
printf '%s\n' g-pathjoin-var g-template g-dirname g-envdefault g-clean g-new > "$T/gates"
out="$(obs_premise "$T/log" "$T/gates")"
for g in g-pathjoin-var:"path.join with a variable first segment" g-template:"a template literal" g-dirname:"__dirname concatenation" g-envdefault:"a process.env default"; do
  n="${g%%:*}"; w="${g#*:}"
  ok "$(printf '%s\n' "$out" | grep -qP "^RECORDS\t$n\tclaude/agents/x.md$" && echo yes)" "S TC-FG-004 a gate that reached claude/agents/x.md by $w is named RECORDS ($n)"
done
ok "$(printf '%s\n' "$out" | grep -qP '^UNOBSERVED\tg-new$' && echo yes)" "S5 a gate with no inputs-observed line is UNOBSERVED (fastgate routes FULL)"
ok "$( [ -z "$(printf '%s\n' "$out" | grep -P '\tg-clean(\t|$)')" ] && echo yes)" "S6 CONTROL a gate reading only FORCE paths is named nothing"
ok "$( [ "$(printf '%s\n' "$out" | grep -c .)" = 5 ] && echo yes)" "S6b exactly five findings over six gates (four RECORDS, one UNOBSERVED): $(printf '%s\n' "$out" | grep -c .)"
# S7, printed: the real tree
ROOT="$(cd "$HERE/.." && pwd)"; GITR=(git -C "$ROOT")
L="$("${GITR[@]}" ls-tree --name-only HEAD claude/agents/gatelogs/ | grep -E '/[0-9]{3,4}[a-z]?-all\.log$' | sort -V -r | while IFS= read -r l; do [ "$("${GITR[@]}" show "HEAD:$l" | tail -1 | grep -cE '^GATES GREEN #[0-9]{3,4}$')" = 1 ] && { echo "$l"; break; }; done)"
if [ -n "$L" ]; then "${GITR[@]}" show "HEAD:$L" > "$T/real"; "${GITR[@]}" ls-tree --name-only HEAD gates/regress/ | grep -E '\.js$' | sed 's#^gates/regress/##; s#\.js$##' > "$T/realg"
  ro="$(obs_premise "$T/real" "$T/realg")"
  echo "NOTE S7 the real tree: $L over $(grep -c . "$T/realg") gates at HEAD - RECORDS $(printf '%s\n' "$ro" | grep -c '^RECORDS'), UNOBSERVED $(printf '%s\n' "$ro" | grep -c '^UNOBSERVED') ($(printf '%s\n' "$ro" | grep '^UNOBSERVED' | cut -f2 | tr '\n' ' '))"
  printf '%s\n' "$ro" | grep '^RECORDS' | sed 's/^/NOTE S7   /'
fi
echo "observed-premise selftest: $pass pass / $fail fail"
[ "$fail" = 0 ]
