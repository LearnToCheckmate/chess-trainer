#!/usr/bin/env bash
# gates/audit/control-zero.sh [--selftest]  -> THE CONTROL AUDIT'S COUNTS THAT ARE ZERO STAY ZERO, AS A BINARY.
#
# WHY [#554 B2 item 65, jobs/build-one-door-for-every-non-gate-check-2026-10-10 theFIX part (3), "CONVERT ITS RATCHETS TO
# BINARIES so a standing breach blocks instead of being grandfathered"; part4Round6_550's whatIsLeft, "part (3)'s remainder (the
# rest of the control-audit ratchet as a binary)"]. fastgate.sh's `ratchet "control audit"` compares control-audit.js's eight
# fault counts at base and head and refuses only a head that is WORSE, and the full suite does not run it at all. It cannot be a
# binary whole: uncovered, assertionsmoved, nolog and badrecord are not zero (106, 34, 16, 34 on 392ba2c5). control-floor.sh made
# the COVERED SET a binary at #550. THIS IS THE OTHER PART THAT CAN BE A BINARY TODAY: the four counts that read ZERO on this tree,
# since #554 item 38 emptied NONE and 3b6a0062 cleared the last UNPARSABLE line:
#   none        a gate that declares no CONTROL-RECORD at all - CLAUDE.md: a gate you add needs a control, seen red;
#   unparsable  a line that says CONTROL-RECORD and is not in the format, which the audit cannot judge;
#   dirty       the working copy differs from HEAD, so nothing in the audit can be judged against a commit;
#   nored       a gate whose only records went red=0, a baseline and not a control.
# Any of them above zero on the tree being judged refuses, whatever the base had. The other four stay under the ratchet (and
# control-floor) until the coverage job clears them; a count that reaches zero there can join this list in its own commit.
#
# EXIT  0 all four are zero | 1 one is not | 2 could not run: the audit exited 2 (no log it could choose) or 3 (a shallow clone),
#       or it printed no `CONTROL-AUDIT RATCHET:` line carrying all four counts. None of those is a clearance.
# The count line, read by gates/door-checks.sh: "control-zero: <counts at zero> pass / <counts above zero> fail".
# CT_CA_SCRIPT overrides the audit script (the selftest uses it).
set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; G="$(dirname "$HERE")"; ROOT="$(dirname "$G")"
ZERO_COUNTS="none unparsable dirty nored"

check(){ # check <audit-script>
  local out rc line k v held=0 fell=0
  out="$(cd "$ROOT" && node "$1" 2>&1)"; rc=$?
  if [ "$rc" -eq 2 ]; then echo "CONTROL ZERO COULD NOT RUN - the audit exited 2 (it could not choose a log)"; return 2; fi
  if [ "$rc" -eq 3 ]; then echo "CONTROL ZERO COULD NOT RUN - the audit is UNDECIDED (exit 3: a shallow clone); run git fetch --unshallow"; return 2; fi
  line="$(printf '%s\n' "$out" | grep -E '^CONTROL-AUDIT RATCHET: ' | tail -1)"
  [ -n "$line" ] || { echo "CONTROL ZERO COULD NOT RUN - the audit printed no CONTROL-AUDIT RATCHET line (exit $rc)"; return 2; }
  for k in $ZERO_COUNTS; do
    v="$(printf '%s\n' "$line" | grep -oE "(^| )$k=[0-9]+" | head -1 | cut -d= -f2)"
    if [ -z "$v" ]; then echo "CONTROL ZERO COULD NOT RUN - the ratchet line carries no $k= count: $line"; return 2; fi
    if [ "$v" -eq 0 ]; then held=$((held+1)); else fell=$((fell+1)); echo "control-zero: $k=$v - the control audit reads $v where this tree's floor is 0 (see its $k section)"; fi
  done
  echo "control-zero: $held pass / $fell fail   (from: $line)"
  [ "$fell" -eq 0 ]
}

selftest(){
  local T ok=0 bad=0; T="$(mktemp -d 2>/dev/null)" || { echo "selftest: no scratch"; return 2; }
  trap 'rm -rf "$T"' RETURN
  chk(){ if [ "$2" = "$3" ]; then ok=$((ok+1)); echo "  ok   $1"; else bad=$((bad+1)); echo "  FAIL $1 (want $2, got $3)"; fi; }
  stub(){ # stub <exit> <ratchet line or ->
    { if [ "$2" != "-" ]; then printf 'console.log("SUMMARY  stub\\n%s");' "$2"; else printf 'console.log("SUMMARY  stub");'; fi
      printf 'process.exitCode=%s;\n' "$1"; } > "$T/ca.js"; }
  rr(){ check "$T/ca.js" > "$T/last" 2>&1; echo $?; }
  Z='CONTROL-AUDIT RATCHET: RED uncovered=106 none=0 unparsable=0 dirty=0 assertionsmoved=34 nolog=16 nored=0 badrecord=34'
  stub 1 "$Z"
  chk "Z1 the four counts at zero: 0 (the audit itself exits 1 RED on its other counts, which is not this check's verdict)" 0 "$(rr)"
  chk "Z1b and the count line reads 4 pass / 0 fail" 1 "$(grep -c '^control-zero: 4 pass / 0 fail' "$T/last")"
  stub 1 "${Z/none=0/none=1}"
  chk "Z2 a gate with no CONTROL-RECORD (none=1) refuses: 1" 1 "$(rr)"
  chk "Z2b and names the count" 1 "$(grep -c '^control-zero: none=1 ' "$T/last")"
  stub 1 "${Z/unparsable=0/unparsable=2}"; chk "Z3 unparsable=2 refuses: 1" 1 "$(rr)"
  stub 1 "${Z/dirty=0/dirty=1}"; chk "Z4 dirty=1 refuses: 1" 1 "$(rr)"
  stub 1 "${Z/nored=0/nored=1}"; chk "Z5 nored=1 refuses: 1" 1 "$(rr)"
  stub 1 "${Z/uncovered=106/uncovered=999}"; chk "Z6 a rise in a count this check does not hold (uncovered) is not its refusal: 0" 0 "$(rr)"
  stub 1 -; chk "Z7 no ratchet line: 2, never a clearance" 2 "$(rr)"
  stub 1 'CONTROL-AUDIT RATCHET: RED uncovered=1 unparsable=0 dirty=0 nored=0'; chk "Z8 a ratchet line missing one of the four (none): 2" 2 "$(rr)"
  stub 2 "$Z"; chk "Z9 the audit could not choose a log (exit 2): 2" 2 "$(rr)"
  stub 3 "$Z"; chk "Z10 the audit is UNDECIDED on a shallow clone (exit 3): 2" 2 "$(rr)"
  # Z11 THE CHECK WITH ITS SUBJECT REMOVED: a copy of this file whose zero test is defanged (every count held) must pass Z2's tree -
  # so this selftest is shown able to fail on the one comparison the file exists for.
  sed 's/if \[ "\$v" -eq 0 \]; then held/if true; then held/' "${BASH_SOURCE[0]}" > "$T/defanged.sh"
  if cmp -s "${BASH_SOURCE[0]}" "$T/defanged.sh"; then chk "Z11 the defang edit applied" applied missed
  else stub 1 "${Z/none=0/none=1}"; chk "Z11 control: with the zero test defanged, none=1 PASSES (exit 0) - Z2 is what catches it" 0 "$(bash "$T/defanged.sh" --check "$T/ca.js" >/dev/null 2>&1; echo $?)"; fi
  echo "control-zero selftest: $ok pass / $bad fail"; [ "$bad" -eq 0 ]
}

case "${1:-}" in
  --selftest) selftest; exit $? ;;
  --check)    check "$2"; exit $? ;;   # an explicit audit script, for the selftest's defanged copy
  "")         check "${CT_CA_SCRIPT:-$G/control-audit.js}"; exit $? ;;
  *)          echo "usage: gates/audit/control-zero.sh [--selftest]"; exit 2 ;;
esac
