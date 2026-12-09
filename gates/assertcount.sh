#!/usr/bin/env bash
# gates/assertcount.sh - WRITE gates/assertion-counts.tsv, the per-gate assertion pins gates.sh ratchets against.
#
# WHY [#545, item (37); jobs/a-deleted-assertion-inside-a-gate-is-invisible-in-a-green-run-2026-10-10]. gates.sh
# refuses its green line when any gate emits fewer assertions (pass + fail) than this register pins - see
# assert_falls in gates/gates.sh. This is the one door that MOVES a pin: it rewrites every row from a full log and
# writes the reason into each row that changed, so a fall reaches main only in a commit whose diff names it and says
# why. A rise needs recording too (so the next fall is measured from the new level), and costs one command.
#   record <full-log> '<why>'   rewrite the register from the log's gate sections ("=== <gate> ===", counting PASS and FAIL lines in each)
#   record-gates <subset-log> '<why>' <gate>...   [#554] rewrite ONLY the named gates' rows from a SUBSET re-run of them
#                               (gates.sh '#N' '<gates>' after a red full run's fixes), so the next full run does not go red on the record alone
#   drop-retired '<why>'        [#555 B2] delete the rows of gates gates/gate-manifest.tsv marks `retired` (and only those): a retired
#                               gate emits no section, so record-gates refuses it and assert_falls reads its row ABSENT for ever
#   check <log>                 [#554] the record check on its own: every gate section in the log against its pin; exit 1 on any fall
#   show                        print the register's rows
#   --selftest                  the controls, in a scratch copy
# The register's columns: label, count, the build whose log set it, the reason the row last changed.
# WHY record-gates AND check [#554, decisions/the-check-count-record-is-updated-from-the-re-run-of-fixed-gates-before-the-next-full-run-
# 2026-11-27; jobs/the-check-count-record-is-updated-from-the-re-run-of-fixed-gates-2026-12-01]: batch 14's second full run went red on this
# register ALONE, because its fixes changed some gates' counts and `record` accepts only a full log. He: "do the recordkeeping check after
# the fail run itself". So after a red run and its fixes: re-run the fixed gates as a subset, `record-gates` that log for those gates
# (each changed row carries the reason, as `record` writes it), then `check` the subset log before launching the next full run. Only a
# SUBSET OK log is taken (a red re-run is not a count to pin), only the gates named are touched, and a named gate with no section in the
# log is refused rather than written as 0.
# CONTROL-RECORD: d8c59d04 2026-12-01 total=16 red=3 scope=copy:assertcount.sh how=#554 n82: the subset-only refusal removed (record-gates takes any log) - R10, R11 red (and R15, which then reads a pin the red log wrote); separately the fall comparison in check removed - R15 red. check over claude/agents/gatelogs/553c-all.log: 206 gates, 206 at their pin
# CONTROL-RECORD: (this commit) 2026-12-09 total=20 red=1 scope=copy:assertcount.sh how=#555 B2 drop-retired: the manifest filter widened from `retired` to any state - R18 red (an absent gate's row removed); separately the register match defanged to 0 - R17 red (the retired row kept). Both cross: 19/1 each
set -uo pipefail
G="$(cd "$(dirname "$0")" && pwd)"; REG="${CT_ACREG:-$G/assertion-counts.tsv}"

record(){ # <log> <why>
  local log="$1" why="$2" bn REG="${CT_ACREG:-$REG}"
  [ -f "$log" ] || { echo "assertcount: no such log: $log"; return 2; }
  [ -n "$why" ] && [ "$why" != "-" ] || { echo "assertcount: a reason is required - the reason is the point"; return 2; }
  grep -q '^GATES GREEN \|^GATES RED \|^ASSERTION COUNT FELL' "$log" || { echo "assertcount: $log is not a full-suite log (no verdict line)"; return 2; }
  bn="$(grep -m1 -oE '^gates.sh #[0-9]+[a-z]?' "$log" | sed 's/^gates.sh //')"; bn="${bn:-unknown}"
  local tmp; tmp="$(mktemp)" || return 2
  {
    echo "# gates/assertion-counts.tsv - the per-gate assertion pins. gates.sh's assert_falls refuses GATES GREEN when a"
    echo "# gate emits FEWER (pass + fail) than its row. Written ONLY by gates/assertcount.sh record; a fall reaches main"
    echo "# in a commit whose diff shows the old and new number and the reason. Columns: label, count, set by, why."
    awk -F'\t' -v why="$why" -v bn="$bn" '
      FILENAME==ARGV[1]{ if($0 ~ /^[[:space:]]*#/ || NF<2) next; old[$1]=$2; oldbn[$1]=$3; oldwhy[$1]=$4; next }
      /^=== [^ ]+ ===/{ sec=$0; sub(/^=== /,"",sec); sub(/ ===.*/,"",sec); if(!(sec in got)){ got[sec]=0; ord[++no]=sec }; next }
      sec=="" && /^(PASS|FAIL) fastgate-drive /{ if(!("fastgate-drive" in got)){ got["fastgate-drive"]=0; ord[++no]="fastgate-drive" }; got["fastgate-drive"]++; next }   # #553: the unit layer, as gates.sh assert_falls counts it
      sec!="" && /^(PASS|FAIL) /{ got[sec]++ }
      END{ for(i=1;i<=no;i++){ k=ord[i]; n=got[k]
          if((k in old) && old[k]+0==n) printf "%s\t%d\t%s\t%s\n",k,n,oldbn[k],oldwhy[k]
          else printf "%s\t%d\t%s\t%s\n",k,n,bn,((k in old)?"was "old[k]": ":"new: ")why } }
    ' "$( [ -f "$REG" ] && echo "$REG" || echo /dev/null )" "$log" | sort
  } > "$tmp"
  [ "$(grep -vc '^#' "$tmp")" -gt 0 ] || { rm -f "$tmp"; echo "assertcount: $log carries no per-gate summary lines - nothing recorded"; return 2; }
  mv "$tmp" "$REG"; echo "assertcount: recorded $(grep -vc '^#' "$REG") gate(s) from $log into $REG"
}

counts(){ # <log> -> "gate<TAB>count" for every gate section (pass + fail lines), the same counting as record
  awk '/^=== [^ ]+ ===/{ sec=$0; sub(/^=== /,"",sec); sub(/ ===.*/,"",sec); if(!(sec in got)){ got[sec]=0; ord[++no]=sec }; next }
       sec!="" && /^(PASS|FAIL) /{ got[sec]++ }
       END{ for(i=1;i<=no;i++) printf "%s\t%d\n",ord[i],got[ord[i]] }' "$1"
}
record_gates(){ # <subset-log> <why> <gate>...
  local log="$1" why="$2" bn REG="${CT_ACREG:-$REG}"; shift 2
  [ -f "$log" ] || { echo "assertcount: no such log: $log"; return 2; }
  [ -n "$why" ] && [ "$why" != "-" ] || { echo "assertcount: a reason is required - the reason is the point"; return 2; }
  [ $# -gt 0 ] || { echo "assertcount: name the gates to record (the ones the fixes changed)"; return 2; }
  [ -f "$REG" ] || { echo "assertcount: no register at $REG - record-gates edits rows, it does not start a register"; return 2; }
  grep -q '^SUBSET OK ' "$log" || { echo "assertcount: $log is not a green SUBSET log (no 'SUBSET OK' line) - a red re-run is not a count to pin, and a full log goes to 'record'"; return 2; }
  bn="$(grep -m1 -oE '^gates.sh #[0-9]+[a-z]?' "$log" | sed 's/^gates.sh //')"; bn="${bn:-$(grep -m1 -oE '^SUBSET OK #[0-9]+[a-z]?' "$log" | sed 's/^SUBSET OK //')}"; bn="${bn:-unknown}"
  local C; C="$(counts "$log")"; local g miss=""
  for g in "$@"; do printf '%s\n' "$C" | awk -F'\t' -v g="$g" '$1==g{f=1} END{exit !f}' || miss="$miss $g"; done
  [ -z "$miss" ] || { echo "assertcount: named gate(s) with no section in $log:$miss - nothing recorded"; return 2; }
  local tmp; tmp="$(mktemp)" || return 2
  awk -F'\t' -v why="$why" -v bn="$bn" -v names="$*" -v cnt="$C" '
    BEGIN{ n=split(names,a," "); for(i=1;i<=n;i++) want[a[i]]=1; m=split(cnt,l,"\n"); for(i=1;i<=m;i++){ split(l[i],p,"\t"); if(p[1]!="") got[p[1]]=p[2] } }
    /^[[:space:]]*#/ || NF<2 { print; next }
    ($1 in want){ seen[$1]=1; if($2+0==got[$1]+0) print; else printf "%s\t%d\t%s\t%s\n",$1,got[$1],bn,"was "$2": "why; next }
    { print }
    END{ for(k in want) if(!(k in seen)) printf "%s\t%d\t%s\t%s\n",k,got[k],bn,"new: "why }' "$REG" > "$tmp"
  { grep '^#' "$tmp"; grep -v '^#' "$tmp" | sort; } > "$tmp.s" && mv "$tmp.s" "$REG"; rm -f "$tmp"
  echo "assertcount: recorded $# gate(s) from the subset log $log into $REG:"; for g in "$@"; do grep -P "^\Q$g\E\t" "$REG" | sed 's/^/  /'; done
}
drop_retired(){ # <why> [#555 B2]: remove the rows of gates the manifest marks retired. A retired gate has no file and no log
  # section, so its row could never be re-recorded (record-gates refuses a gate with no section) and assert_falls read it ABSENT,
  # withholding GATES GREEN, from the day of the retirement on. Only a `retired` manifest row removes a register row - not
  # `absent` (a required gate that is missing is a hole, and its pin must keep saying so) - and the commit's diff shows the row
  # going; register_rows_gone in gates.sh compares against HEAD's committed copy, so the removal is a fall until it is committed.
  local why="$1" REG="${CT_ACREG:-$REG}" MAN="${CT_ACMANIFEST:-$G/gate-manifest.tsv}"
  [ -n "$why" ] && [ "$why" != "-" ] || { echo "assertcount: a reason is required - the reason is the point"; return 2; }
  [ -f "$REG" ] || { echo "assertcount: no register at $REG"; return 2; }
  [ -f "$MAN" ] || { echo "assertcount: no manifest at $MAN - a check that could not run is not a clearance"; return 2; }
  local ret; ret="$(awk -F'\t' '$0!~/^[[:space:]]*#/ && $2=="retired"{ f=$1; sub(/\.js$/,"",f); print f }' "$MAN")"
  local gone; gone="$(awk -F'\t' -v ret="$ret" 'BEGIN{ n=split(ret,a,"\n"); for(i=1;i<=n;i++) r[a[i]]=1 } $0!~/^[[:space:]]*#/ && NF>=2 && ($1 in r){ print $1"\t"$2 }' "$REG")"
  [ -n "$gone" ] || { echo "assertcount: no row of a retired gate in $REG - nothing removed"; return 0; }
  local tmp; tmp="$(mktemp)" || return 2
  awk -F'\t' -v ret="$ret" 'BEGIN{ n=split(ret,a,"\n"); for(i=1;i<=n;i++) r[a[i]]=1 } $0~/^[[:space:]]*#/ || NF<2 || !($1 in r)' "$REG" > "$tmp" && mv "$tmp" "$REG"
  echo "assertcount: removed $(printf '%s\n' "$gone" | wc -l | tr -d ' ') row(s) of retired gates from $REG ($why):"; printf '%s\n' "$gone" | sed 's/^/  /'
}
check(){ # <log>: every gate section against its pin
  local log="$1" REG="${CT_ACREG:-$REG}"
  [ -f "$log" ] || { echo "assertcount: no such log: $log"; return 2; }
  [ -f "$REG" ] || { echo "assertcount: no register at $REG"; return 2; }
  local C; C="$(counts "$log")"; [ -n "$C" ] || { echo "assertcount: $log has no gate sections - a check over nothing passes nothing"; return 2; }
  printf '%s\n' "$C" | awk -F'\t' -v reg="$REG" '
    BEGIN{ while((getline line < reg)>0){ if(line ~ /^[[:space:]]*#/) continue; split(line,p,"\t"); if(p[1]!="") pin[p[1]]=p[2] } }
    { n++; if(!($1 in pin)){ printf "  NEW   %s %d (no pin yet)\n",$1,$2; next } if($2+0<pin[$1]+0){ printf "  FELL  %s %d < pinned %d\n",$1,$2,pin[$1]; fell++ } else if($2+0>pin[$1]+0) printf "  ROSE  %s %d > pinned %d\n",$1,$2,pin[$1]; else ok++ }
    END{ printf "assertcount check: %d gate(s) in the log, %d at their pin, %d fell\n",n,ok,fell; exit (fell>0) }'
}

selftest(){
  local T pass=0 fail=0 out
  T="$(mktemp -d 2>/dev/null)" || { echo "selftest: no scratch"; return 2; }
  trap 'rm -rf "$T"' RETURN
  ck(){ if [ "$2" = "$3" ]; then echo "  ok   $1"; pass=$((pass+1)); else echo "  FAIL $1 (got [$2] want [$3])"; fail=$((fail+1)); fi; }
  printf 'gates.sh #900  bundle x\n=== ALPHA ===\nPASS 1\nPASS 2\nPASS 3\nPASS 4\nPASS 5\n=== BETA ===\nPASS 1\nPASS 2\nFAIL 3\nGATES GREEN #900\n' > "$T/a.log"
  CT_ACREG="$T/r.tsv" record "$T/a.log" "seed" >/dev/null; ck "R1 a first record writes one row per gate" "$(grep -vc '^#' "$T/r.tsv")" 2
  ck "R2 the row carries count, build and reason" "$(grep '^BETA' "$T/r.tsv")" "$(printf 'BETA\t3\t#900\tnew: seed')"
  printf 'gates.sh #901  bundle x\n=== ALPHA ===\nPASS 1\nPASS 2\nPASS 3\nPASS 4\nPASS 5\n=== BETA ===\nPASS 1\nGATES RED #901\n' > "$T/b.log"
  CT_ACREG="$T/r.tsv" record "$T/b.log" "B lost two on purpose" >/dev/null
  ck "R3 an unchanged row keeps its old build and reason" "$(grep '^ALPHA' "$T/r.tsv")" "$(printf 'ALPHA\t5\t#900\tnew: seed')"
  ck "R4 a changed row names the old number and the new reason" "$(grep '^BETA' "$T/r.tsv")" "$(printf 'BETA\t1\t#901\twas 3: B lost two on purpose')"
  CT_ACREG="$T/r.tsv" record "$T/b.log" "" >/dev/null 2>&1; ck "R5 no reason, no record (exit 2)" "$?" 2
  printf '=== ALPHA ===\nPASS 1\n' > "$T/c.log"
  CT_ACREG="$T/r.tsv" record "$T/c.log" "x" >/dev/null 2>&1; ck "R6 a log with no verdict line is refused (a subset or a fragment)" "$?" 2
  printf 'gates.sh #902  bundle x\nPASS fastgate-drive H1 [TC-SUITE-057]  (exit 0)\nPASS fastgate-drive H2 [TC-SUITE-058]  (exit 0)\n=== ALPHA ===\nPASS 1\nPASS 2\nPASS 3\nPASS 4\nPASS 5\n=== BETA ===\nPASS 1\nGATES GREEN #902\n' > "$T/d.log"
  CT_ACREG="$T/r.tsv" record "$T/d.log" "the unit layer joins" >/dev/null
  ck "R7 (#553) the fastgate-drive unit layer is recorded under its own label, its lines not counted into a gate" "$(grep -c "^fastgate-drive	2	#902	new: the unit layer joins$" "$T/r.tsv")/$(grep '^ALPHA' "$T/r.tsv" | cut -f2)" "1/5"
  # [#554] record-gates and check
  printf 'gates.sh #903  bundle x\nSUBSET RUN: 1 of 9 gates - BETA\n=== BETA ===\nPASS 1\nPASS 2\nPASS 3\nPASS 4\nSUBSET OK #903 \xe2\x80\x94 NOT A PUSH GATE (1 gates ran: BETA)\n' > "$T/s.log"
  cp "$T/r.tsv" "$T/r0.tsv"; CT_ACREG="$T/r.tsv" record_gates "$T/s.log" "BETA gained one in the fix" BETA >/dev/null
  ck "R8 record-gates rewrites the named gate from a SUBSET OK log, naming the old number and the reason" "$(grep '^BETA' "$T/r.tsv")" "$(printf 'BETA\t4\t#903\twas 1: BETA gained one in the fix')"
  ck "R9 ... and leaves every other row as it was" "$(grep '^ALPHA' "$T/r.tsv")" "$(grep '^ALPHA' "$T/r0.tsv")"
  printf 'gates.sh #904\n=== BETA ===\nPASS 1\nSUBSET RED #904 (BETA)\n' > "$T/sr.log"
  CT_ACREG="$T/r.tsv" record_gates "$T/sr.log" "x" BETA >/dev/null 2>&1; ck "R10 a SUBSET RED log is refused (exit 2)" "$?" 2
  CT_ACREG="$T/r.tsv" record_gates "$T/b.log" "x" BETA >/dev/null 2>&1; ck "R11 a full log is refused by record-gates (it goes to record)" "$?" 2
  CT_ACREG="$T/r.tsv" record_gates "$T/s.log" "x" GAMMA >/dev/null 2>&1; ck "R12 a named gate with no section in the log is refused, not written as 0" "$?" 2
  CT_ACREG="$T/r.tsv" record_gates "$T/s.log" "" BETA >/dev/null 2>&1; ck "R13 no reason, no record" "$?" 2
  CT_ACREG="$T/r.tsv" check "$T/s.log" >/dev/null; ck "R14 check: a log at its pins exits 0" "$?" 0
  printf '=== BETA ===\nPASS 1\nPASS 2\n' > "$T/f.log"
  out="$(CT_ACREG="$T/r.tsv" check "$T/f.log")"; ck "R15 check: a gate below its pin exits 1 and names it" "$?/$(printf '%s' "$out" | grep -c 'FELL  BETA 2 < pinned 4')" "1/1"
  : > "$T/e.log"; CT_ACREG="$T/r.tsv" check "$T/e.log" >/dev/null 2>&1; ck "R16 check over a log with no gate sections is refused (exit 2)" "$?" 2
  # [#555 B2] drop-retired
  printf 'ALPHA.js\trequired\t-\nBETA.js\tretired\tits subject was deleted\nGAMMA.js\tabsent\tnever merged\n' > "$T/m.tsv"
  printf 'GAMMA\t7\t#900\tseed\n' >> "$T/r.tsv"; cp "$T/r.tsv" "$T/r1.tsv"
  out="$(CT_ACREG="$T/r.tsv" CT_ACMANIFEST="$T/m.tsv" drop_retired "BETA retired")"
  ck "R17 drop-retired removes the row of a gate the manifest marks retired, and names it" "$(grep -c '^BETA' "$T/r.tsv")/$(printf '%s' "$out" | grep -c 'BETA	4')" "0/1"
  ck "R18 ... and keeps a required gate's row and an ABSENT gate's row (a missing required gate stays a hole)" "$(grep -c '^ALPHA' "$T/r.tsv")/$(grep -c '^GAMMA' "$T/r.tsv")" "1/1"
  cp "$T/r1.tsv" "$T/r2.tsv"; CT_ACREG="$T/r2.tsv" CT_ACMANIFEST="$T/m.tsv" drop_retired "" >/dev/null 2>&1; ck "R19 no reason, nothing removed (exit 2)" "$?/$(grep -c '^BETA' "$T/r2.tsv")" "2/1"
  CT_ACREG="$T/r2.tsv" CT_ACMANIFEST="$T/nope.tsv" drop_retired "x" >/dev/null 2>&1; ck "R20 no manifest, nothing removed (exit 2)" "$?/$(grep -c '^BETA' "$T/r2.tsv")" "2/1"
  echo "assertcount selftest: $pass pass / $fail fail"; [ "$fail" -eq 0 ]
}

case "${1:-}" in
  record) shift; record "${1:-}" "${2:-}"; exit $? ;;
  record-gates) shift; L="${1:-}"; W="${2:-}"; shift 2 2>/dev/null; record_gates "$L" "$W" "$@"; exit $? ;;
  drop-retired) shift; drop_retired "${1:-}"; exit $? ;;
  check) shift; check "${1:-}"; exit $? ;;
  show) grep -v '^#' "$REG"; exit $? ;;
  --selftest) selftest; exit $? ;;
  *) echo "usage: $0 record <full-log> '<why>' | record-gates <subset-log> '<why>' <gate>... | drop-retired '<why>' | check <log> | show | --selftest"; exit 2 ;;
esac
