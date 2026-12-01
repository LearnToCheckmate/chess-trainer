#!/usr/bin/env bash
# gates/audit/assert-commit-provenance.sh <signed|trailer|both> [base [head]]  -> CLAUSES CLAUDE.md#commit-signed AND
# CLAUDE.md#commit-trailer AS RUNNABLE PREDICATES. The first assert of gates/contract-asserts.tsv.
#
# WHY [#550 test-system helper A; jobs/entry-three-contracts-become-runnable-asserts-2026-10-10 theFIX (3), "add a required
# assert key written as a runnable predicate, implemented as one script per artefact under gates/audit/"]. CLAUDE.md states two
# rules about every commit, and until now nothing checked either:
#   commit-trailer  "every commit you make carries the trailer" (Claude-Session), the rule widened at #546 item (29) after 516
#                   commits on main were found with none and no session could be recovered for them.
#   commit-signed   "COMMITS ARE SIGNED HERE ... AND NO RUN PASSES commit.gpgsign=false" (#546 item (85)), with its own
#                   instrument: `git cat-file commit <sha> | sed -n '1,/^$/p' | grep -c '^gpgsig'` is 1 on a signed commit
#                   and 0 on an unsigned one, because `git log --format=%G?` prints N for every commit in this container.
# THE ARTEFACT IS THE RANGE A PUSH WOULD CARRY: base..head, base defaulting to `git merge-base origin/main HEAD` and head to
# HEAD. History already on main is out of scope by construction - its 516 trailerless commits are the record
# claude/agents/PROVENANCE-486.md maps, and no later run can repair them.
# EXIT 0 every commit in the range holds | 1 one does not (each named) | 2 could not run: the base or head does not resolve
# (a shallow clone without the base answers 2, never a clean range), or an unknown mode. An EMPTY range is exit 0 and says so:
# HEAD already on main carries nothing to judge, which gates/gates.sh's records_door treats the same way.
# The count line: "commit-provenance <mode>: <held> pass / <broken> fail (<n> commit(s) in <base12>..<head12>)".
set -uo pipefail
mode="${1:-}"
case "$mode" in signed|trailer|both) ;; --selftest) ;; *) echo "usage: $0 <signed|trailer|both> [base [head]] | --selftest"; exit 2 ;; esac

# THE PROVENANCE-ROW ROUTE [#554, the lead]. CLAUDE.md's rule is "every commit you make carries the trailer, and a patch you land
# carries its authoring run's session, OR A PROVENANCE ROW saying it has none" - and a commit already pushed cannot be amended
# without rewriting history, which no run may do. Until #554 this predicate knew only the trailer, so the rule's own sanctioned
# remedy could not clear it: four seat merges of #554 made with git's default message (b48689e2, 320e21f4, ef63360f, 82198cf1)
# would have refused the door with nothing a run is allowed to do about it. gates/provenance-rows.tsv is the machine-readable
# half of claude/agents/PROVENANCE-*.md: <full 40-hex sha> TAB <session URL, or the word none> TAB <where the prose record is>
# TAB <why>. A row holds ONLY the trailer clause (never the signature), ONLY for the exact full sha, ONLY with all four fields
# non-empty and a session field that is a claude.ai session URL or `none`; and every commit it holds is printed by name and
# counted in the summary as "held by a provenance row, NOT by a trailer", so the weaker evidence is never silent.
ROWS="${CT_CP_ROWS:-}"
prov_row(){ # prov_row <full sha> -> prints "<session> (<record>)" and exits 0 when a well-formed row names it
  [ -n "$ROWS" ] && [ -f "$ROWS" ] || return 1
  awk -F'\t' -v s="$1" '$0 !~ /^#/ && $1==s && NF>=4 && $2!="" && $3!="" && $4!="" && ($2=="none" || $2 ~ /^https:\/\/claude\.ai\/code\/session_[A-Za-z0-9]+$/) { print $2 " (" $3 ")"; found=1; exit } END { exit !found }' "$ROWS"
}

check(){ # check <mode> <base> <head>   run inside the repository
  local m="$1" base head c sig tr row p=0 f=0 n=0 r=0
  head="$(git rev-parse --quiet --verify "${3}^{commit}" 2>/dev/null)" || { echo "COMMIT PROVENANCE COULD NOT RUN - head '$3' does not resolve"; return 2; }
  base="$(git rev-parse --quiet --verify "${2}^{commit}" 2>/dev/null)" || { echo "COMMIT PROVENANCE COULD NOT RUN - base '$2' does not resolve (a shallow clone? run git fetch --unshallow)"; return 2; }
  local list; list="$(git rev-list "$base..$head" 2>/dev/null)" || { echo "COMMIT PROVENANCE COULD NOT RUN - git rev-list $base..$head failed"; return 2; }
  for c in $list; do n=$((n+1))
    sig="$(git cat-file commit "$c" | sed -n '1,/^$/p' | grep -c '^gpgsig')"
    tr="$(git log -1 --format='%(trailers:key=Claude-Session,valueonly)' "$c" | grep -c .)"
    if [ "$m" != trailer ]; then if [ "$sig" = 1 ]; then p=$((p+1)); else f=$((f+1)); echo "commit-provenance: UNSIGNED $(git log -1 --format='%h %s' "$c" | cut -c1-100)"; fi; fi
    if [ "$m" != signed ];  then if [ "$tr" -ge 1 ]; then p=$((p+1))
      elif row="$(prov_row "$c")"; then p=$((p+1)); r=$((r+1)); echo "commit-provenance: NO TRAILER, HELD BY A PROVENANCE ROW $(git log -1 --format='%h' "$c") -> $row"
      else f=$((f+1)); echo "commit-provenance: NO Claude-Session TRAILER $(git log -1 --format='%h %s' "$c" | cut -c1-100)"; fi; fi
  done
  echo "commit-provenance $m: $p pass / $f fail ($n commit(s) in ${base:0:12}..${head:0:12}$([ "$n" = 0 ] && echo ', an empty range: nothing to judge')$([ "$r" -gt 0 ] && echo ", $r held by a provenance row in ${ROWS#"${ROOT:-}"/}, NOT by a trailer"))"
  [ "$f" -eq 0 ]
}

selftest(){
  local T ok=0 bad=0; T="$(mktemp -d 2>/dev/null)" || { echo "selftest: no scratch"; return 2; }
  trap 'rm -rf "$T"' RETURN
  for v in GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES GIT_COMMON_DIR; do unset "$v"; done
  chk(){ if [ "$2" = "$3" ]; then ok=$((ok+1)); echo "  ok   $1"; else bad=$((bad+1)); echo "  FAIL $1 (want $2, got $3)"; fi; }
  # A scratch repository with a fake signature: a commit object written by hand with a gpgsig header is what the predicate reads,
  # so no key is needed and nothing here signs or unsigns anything in the real repository.
  # Every object is written with hash-object, so no `git commit` runs and no signing setting is touched, here or anywhere.
  git -C "$T" init -q -b main >/dev/null 2>&1 || { echo "selftest: no scratch repo"; return 2; }
  local TREE; TREE="$(git -C "$T" mktree </dev/null)"
  mkc(){ # mkc <parent or -> <signed 0|1> <trailer 0|1> -> sha of a new commit object on <parent>
    { echo "tree $TREE"; [ "$1" != - ] && echo "parent $1"; echo "author t <t@t> 1700000000 +0000"; echo "committer t <t@t> 1700000000 +0000"
      [ "$2" = 1 ] && printf 'gpgsig -----BEGIN SSH SIGNATURE-----\n U1NIU0lHZmFrZQ==\n -----END SSH SIGNATURE-----\n'
      echo; echo "fixture"; [ "$3" = 1 ] && { echo; echo "Claude-Session: https://claude.ai/code/session_fixture"; }; } | git -C "$T" hash-object -t commit -w --stdin; }
  local B G1 G2 U N
  B="$(mkc - 1 1)"; G1="$(mkc "$B" 1 1)"; G2="$(mkc "$G1" 1 1)"; U="$(mkc "$G2" 0 1)"; N="$(mkc "$G2" 1 0)"
  rr(){ ( cd "$T" && check "$1" "$2" "$3" ) > "$T/last" 2>&1; echo $?; }
  chk "P1 two signed, trailered commits: both modes 0" "0 0" "$(rr signed "$B" "$G2") $(rr trailer "$B" "$G2")"
  chk "P1b and the count line reads 4 pass / 0 fail in both mode" 1 "$(rr both "$B" "$G2" >/dev/null; grep -c '^commit-provenance both: 4 pass / 0 fail (2 commit' "$T/last")"
  chk "P2 an UNSIGNED commit in the range refuses (signed mode): 1" 1 "$(rr signed "$B" "$U")"
  chk "P2b and names it" 1 "$(grep -c '^commit-provenance: UNSIGNED' "$T/last")"
  chk "P2c the trailer mode does not refuse it (the two clauses are separate predicates)" 0 "$(rr trailer "$B" "$U")"
  chk "P3 a commit with NO Claude-Session trailer refuses (trailer mode): 1" 1 "$(rr trailer "$B" "$N")"
  chk "P3b and names it" 1 "$(grep -c 'NO Claude-Session TRAILER' "$T/last")"
  chk "P4 history BEFORE base is out of scope: the unsigned commit as base, a clean commit on it, 0" 0 "$(rr signed "$U" "$(mkc "$U" 1 1)")"
  chk "P5 an empty range is 0 and says so" "0 1" "$(rr both "$G2" "$G2") $(grep -c 'an empty range' "$T/last")"
  chk "P6 a base that does not resolve: 2, never a clean range" 2 "$(rr both deadbeefdeadbeefdeadbeefdeadbeefdeadbeef "$G2")"
  chk "P7 a head that does not resolve: 2" 2 "$(rr both "$B" no-such-ref)"
  # P9-P12 the provenance-row route [#554]: a row holds the trailer clause for its exact sha only, says so, and never the signature.
  local RW="$T/rows.tsv" NF NS; NF="$(git -C "$T" rev-parse "$N")"
  printf '# sha\tsession\trecord\twhy\n%s\thttps://claude.ai/code/session_fixture\tPROVENANCE-fixture.md\ta merge made with git'"'"'s default message\n' "$NF" > "$RW"
  rrw(){ ( cd "$T" && ROWS="$1" check "$2" "$3" "$4" ) > "$T/last" 2>&1; echo $?; }
  chk "P9 a trailerless commit with a well-formed row passes the trailer clause: 0" 0 "$(rrw "$RW" trailer "$B" "$N")"
  chk "P9b and names it as held by a row, NOT by a trailer" "1 1" "$(grep -c 'HELD BY A PROVENANCE ROW' "$T/last") $(grep -c 'held by a provenance row in .*NOT by a trailer' "$T/last")"
  chk "P9c with no register at all the same commit still refuses: 1" 1 "$(rrw "$T/no-such.tsv" trailer "$B" "$N")"
  printf '%s\thttps://claude.ai/code/session_fixture\tPROVENANCE-fixture.md\twhy\n' "${NF:0:12}" > "$T/short.tsv"
  chk "P10 a row keyed on a SHORT sha holds nothing: 1" 1 "$(rrw "$T/short.tsv" trailer "$B" "$N")"
  printf '%s\thttps://claude.ai/code/session_fixture\tPROVENANCE-fixture.md\t\n' "$NF" > "$T/noreason.tsv"
  chk "P11 a row with an empty reason holds nothing: 1" 1 "$(rrw "$T/noreason.tsv" trailer "$B" "$N")"
  printf '%s\tsomebody\tPROVENANCE-fixture.md\twhy\n' "$NF" > "$T/badsess.tsv"
  chk "P11b a row whose session is neither a session URL nor none holds nothing: 1" 1 "$(rrw "$T/badsess.tsv" trailer "$B" "$N")"
  NS="$(git -C "$T" rev-parse "$U")"; printf '%s\tnone\tPROVENANCE-fixture.md\twhy\n' "$NS" > "$T/unsigned.tsv"
  chk "P12 a row never holds the SIGNATURE clause: the unsigned commit with a row still refuses (signed mode): 1" 1 "$(rrw "$T/unsigned.tsv" signed "$B" "$U")"
  # P12b THE ROUTE WITH ITS SUBJECT REMOVED: a copy whose row lookup always fails refuses the row-held commit, so P9 is what sees it.
  sed 's/^  \[ -n "\$ROWS" \] && \[ -f "\$ROWS" \] || return 1$/  return 1/' "${BASH_SOURCE[0]}" > "$T/norows.sh"
  if cmp -s "${BASH_SOURCE[0]}" "$T/norows.sh"; then chk "P12b the defang edit applied" applied missed
  else chk "P12b control: with the row lookup removed, the row-held commit REFUSES (exit 1)" 1 "$( CT_CP_ROOT="$T" CT_CP_ROWS="$RW" bash "$T/norows.sh" trailer "$B" "$N" >/dev/null 2>&1; echo $?)"; fi
  # P8 THE CHECK WITH ITS SUBJECT REMOVED: a copy whose signature test always holds passes the unsigned commit - so P2 is what
  # catches it. (The control the rule set asks for: a control set run over the tree without its subject, seen red.)
  sed 's/if \[ "\$sig" = 1 \]; then/if true; then/' "${BASH_SOURCE[0]}" > "$T/defanged.sh"
  if cmp -s "${BASH_SOURCE[0]}" "$T/defanged.sh"; then chk "P8 the defang edit applied" applied missed
  else chk "P8 control: with the signature test defanged, the unsigned commit PASSES (exit 0)" 0 "$( CT_CP_ROOT="$T" bash "$T/defanged.sh" signed "$B" "$U" >/dev/null 2>&1; echo $?)"; fi
  echo "commit-provenance selftest: $ok pass / $bad fail"; [ "$bad" -eq 0 ]
}

if [ "$mode" = --selftest ]; then selftest; exit $?; fi
ROOT="${CT_CP_ROOT:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"   # CT_CP_ROOT: another repository (the selftest's control)
cd "$ROOT" || exit 2
ROWS="${CT_CP_ROWS:-$ROOT/gates/provenance-rows.tsv}"
head="${3:-HEAD}"
if [ -n "${2:-}" ]; then base="$2"; else
  base="$(git merge-base origin/main "$head" 2>/dev/null)" || { echo "COMMIT PROVENANCE COULD NOT RUN - no merge-base of origin/main and $head (origin/main not fetched, or a shallow clone)"; exit 2; }
fi
check "$mode" "$base" "$head"; exit $?
