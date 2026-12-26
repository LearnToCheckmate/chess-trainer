#!/usr/bin/env bash
# gates/audit/cited-not-run.sh
#
# WHAT IT ANSWERS, in one line: which files under gates/ are CITED in our own records as the
# evidence behind a published number, and are reachable by NO suite run.
#
# WHY IT EXISTS. jobs/a-test-in-the-repo-that-no-suite-runs-2026-09-28 is that class. Its first
# published answer was ZERO, which was the number true of the single file that had just been fixed;
# its corrected answer was FIVE, hand-derived by reading RUN-LOG.md, and its own claim row calls
# that "itself a floor over one document". Both numbers were read by a person. This derives the set
# instead, from gates/gates.sh and from the record documents, so the count cannot be published wrong
# again and cannot go stale the next time a file is added beside the suite rather than inside it.
# It is a COMPARATOR in the sense of R47: it checks what we PRINT as evidence against what the
# runner can actually REACH. Both halves were already in our hands and nothing read them together.
#
# IT DOES NOT ADMIT ANYTHING TO A SUITE. Admission needs gates/gates.sh, whose log section count is
# pinned by gates/verify-log.sh:431-440 - one extra section header there refuses every green log from
# that point on. This script only reports, so it can never redden the suite it audits.
#
# USAGE
#   gates/audit/cited-not-run.sh            report against the repository it lives in
#   gates/audit/cited-not-run.sh --selftest run the controls (no repository needed)
#   CT_ROOT=<dir>                           audit a different tree (the selftest uses this)
#   CT_RECORDS="a.md b.md"                  override the record document list
#   CT_ROSTER=<file>                        override the roster of section 2b (the selftest uses this)
#
# EXIT CODES. 0 nothing cited-and-unreachable, OR every member of the set is accounted for by name
# in the roster of section 2b. 1 the set has a member nobody has accounted for, or a roster entry
# whose reason its own writer does not believe beyond the ceiling, or a roster entry that no longer
# names a member. 2 the derivation itself is unsound - too few reachable files or no citations found
# at all - which is the vacuous pass this script refuses to print green over. A report that cannot
# see the suite must not read like a clean suite.
#
# THE VERDICT MOVED FROM THE SIZE OF THE SET TO WHETHER ITS MEMBERS ARE EXPLAINED, 2026-10-06, and
# the reason is measured rather than tasteful: the set was 5 hand-read, 17 derived on 2026-10-04 at
# 842df1b, and 23 at 8067e37 two days later. Keyed on size this script is red for ever and therefore
# unreadable; keyed on accounting it goes red on the DAY an unexplained file appears, while the
# person who added it is still there to say why. The size is still printed on every run and is still
# the headline number - it has not been hidden, it has been demoted.

set -uo pipefail

SELF="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="${CT_ROOT:-$(cd "$SELF/../.." && pwd)}"
G="$ROOT/gates"

# ── 1. REACHABLE: derived from gates/gates.sh, never from a hand-written list ──────────────────────
# A hand-list is the bug this whole class is made of: gates/unit-drill-why.js sat one directory above
# the only directory that is executed, for 30 days, while a list said it ran.
# STRIP COMMENTS BEFORE READING AN ENTRY POINT, and this is not fussiness: gates/gates.sh carries
# 100+ lines of commentary that NAME files it does not run - "gates/regress/67-sel-cls-consumers.js
# ... absent from it", "gates/.pin-app.js cannot divert the gate", "verify-log.sh:431-440 refuses".
# Matching those made five build-toolchain scripts read as reachable and dropped the leak count from
# 17 to 12 in the wrong direction. A detector that reads a comment as an invocation understates the
# class it exists to count, which is the quietest way for this file to be useless.
# decomment: strip the things a TEXT SCAN must not read as an invocation.
# WIDENED BY #513 ON AN UPHELD ANTAGONIST VETO. This function's output decides whether a file is
# REACHABLE, which decides whether its roster row is STALE, which is what #513 acted on when it deleted
# the row for gates/verify-log.sh - THE PUSH GATE - to turn this audit green. The signal was FALSE and
# this batch's own prose created it.
# THE CAUSE IS ONE LINE, NOT TWO, AND MY FIRST VERSION OF THIS COMMENT CLAIMED TWO [R18]. It said a `//`
# header comment in gates/regress/26-invariants.js was a second cause. THAT IS WITHDRAWN AS FALSE. Both
# antagonists isolated it independently and I reproduced it: at the pre-fix tip, renaming ONLY the
# gatemanifest.sh specimen gives reachable 70 -> 69 and exit 1, while renaming ONLY the 26-invariants.js
# comment leaves reachable 70 and exit 0 ACCOUNTED-GREEN. The echoed specimen was the WHOLE of the false
# signal. My own reproduction renamed BOTH strings at once, so it could not discriminate - the identical
# methodological fault I had just credited an antagonist for catching in me on SP_A_CEIL, with the roles
# reversed. Holding one variable fixed is what names a cause.
# SO THE RULE IS ONE RULE: delete a line whose TRAILING COMMENT carries the SIGPIPE-FIXTURE marker, which
# is this project's existing declaration that a line is a QUOTED SPECIMEN inside a message and not code.
# gates/gatemanifest.sh's own sigpipe_sites already honours it; this function did not, so the check and
# the convention it relies on were written in different vocabularies - CLAUDE.md's own repeated shape.
# MATCHED AS A COMMENT (`#` then the marker) AND NOT AS A BARE SUBSTRING, which is tighter than my first
# version and closes a second vocabulary gap both antagonists named: gatemanifest.sh's SP_FIXTURE_CEIL
# comment is explicit that "Lines that merely NAME the token are not counted", and a bare substring match
# deletes prose mentions too.
# THERE IS NO `.js` ARM AND THAT IS DELIBERATE: I wrote one and it was DEAD. Measured - decomment has
# exactly two call sites, the entry point and the *.sh|*.py arm of closure(), and the entry points are the
# hardcoded "gates/gates.sh gates/build.sh deploy.py", so decomment is never called with a .js argument.
# A dead branch carrying a comment explaining why it is load-bearing is worse than no branch, because the
# next reader who simplifies this function cannot tell the live rule from the inert one.
# THE `.js` CLASS WAS LIVE WHERE .js TEXT IS ACTUALLY READ, AND IS FIXED HERE [R18, jobs/cited-not-run-
# closure-greps-require-off-the-raw-file-so-a-commented-require-is-an-edge-2026-10-10]: closure() used to
# grep require() off the RAW file, so a COMMENTED-OUT require was a real edge - and the error ADDED
# reachability, which turns a leak into a green (a false GREEN, not a false RED). decomment() above is
# SH-flavoured (it strips `#` comments) and is the wrong tool for a .js file, so a SEPARATE js-flavoured
# stripper is used rather than widening decomment() itself: decomment_js() below strips `//` line comments
# and `/* */` block comments before the require() scan. Controls C34/C35 require it to fire in BOTH
# directions - a commented-out require must NOT be an edge, and the identical line uncommented must still
# BE one - so a regression here cannot hide the way the earlier dead `.js` arm did.
decomment(){ sed -e '/#[[:space:]]*SIGPIPE-FIXTURE/d' -e 's/^[[:space:]]*#.*$//' -e 's/[[:space:]]#[[:space:]].*$//' "$1"; }
decomment_js(){ sed -E 's,//.*$,,' "$1" | perl -0777 -pe 's{/\*.*?\*/}{}gs'; }

reachable_seed(){
  local sh="$ROOT/$1"
  [ -r "$sh" ] || return 0
  printf '%s\n' "$1"
  local CODE; CODE="$(mktemp)"; decomment "$sh" > "$CODE"
  # the regress glob at gates.sh:1430 is the suite's whole enumeration
  if grep -qE '"\$G"/regress/\*\.js' "$CODE"; then
    local f
    for f in "$G"/regress/*.js; do [ -e "$f" ] && printf '%s\n' "gates/regress/$(basename "$f")"; done
  fi
  # every explicit "$G/<name>.js|.sh" or "gates/<name>.js|.sh" path literal in the entry point
  # (mountcheck, unit-drill-why, gatemanifest.sh ...). Captured by pattern so a new one is free.
  grep -oE '\$G/[A-Za-z0-9._/-]+\.(js|sh)' "$CODE" | sed 's|^\$G/|gates/|' | sort -u
  grep -oE '(^|[^A-Za-z0-9._/-])gates/[A-Za-z0-9._/-]+\.(js|sh)' "$CODE" | grep -oE 'gates/[A-Za-z0-9._/-]+\.(js|sh)' | sort -u
  rm -f "$CODE"
}

# transitive closure over require() for .js and over "$G/x.sh" invocations for .sh.
# WITHOUT THIS THE REPORT IS WRONG IN THE EXPENSIVE DIRECTION: gates/regress/22-engline-recovery.js
# carries require('../engine-extract.js'), so engine-extract.js IS executed by the suite even though
# no glob and no path literal names it. A detector that missed that would file a leak that is not one.
# NOT AN EDGE [#550 test-system helper A; jobs/cited-not-run-report-refused-once-while-gates-ran-in-the-same-checkout-2026-11-14].
# A .sh that NAMES a path is read below as invoking it. Each pair here names a file the source only names as DATA, measured by
# reading the line: (1) gates/fastgate.sh's FG_EXECUTES is a PIN LIST (it hashes those files; the contract predicates are run by
# gates/audit/contract-asserts.sh from gates/contract-asserts.tsv, which no edge here can follow, and their roster rows say so);
# (2) gates/audit/verify-patch-set.sh writes these paths into FIXTURE patch headers (mk_new) and, for verify-parked-patch.sh,
# READS its text for C56's literal set; (3) gates/audit/verify-parked-patch.sh writes gates/verify-log-selftest.sh into a fixture.
# Without these the two predicates, verify-parked-patch.sh and verify-log-selftest.sh read as reachable for a reason that is false,
# which is the #513 shape (a false reachability signal told a run to delete the push gate's roster row). src|dst
NOEDGE='gates/fastgate.sh|gates/audit/assert-commit-provenance.sh
gates/fastgate.sh|gates/audit/assert-runledger-std.js
gates/audit/verify-patch-set.sh|gates/audit/verify-parked-patch.sh
gates/audit/verify-patch-set.sh|gates/verify-log-selftest.sh
gates/audit/verify-parked-patch.sh|gates/verify-log-selftest.sh'
closure(){
  local -A seen=(); local -a queue=(); local p
  while IFS= read -r p; do [ -n "$p" ] && { seen["$p"]=1; queue+=("$p"); }; done
  local i=0
  while [ $i -lt ${#queue[@]} ]; do
    local cur="${queue[$i]}"; i=$((i+1))
    local abs="$ROOT/$cur"; [ -r "$abs" ] || continue
    # THIS FILE'S OWN TEXT IS NOT AN EDGE [#550 test-system helper A; jobs/cited-not-run-report-refused-once-while-gates-ran-in-the-
    # same-checkout-2026-11-14]. Since #550 round 4 this script is REACHABLE (gates.sh -> records-gate.sh --checks -> door-checks.sh
    # -> cited-not-run.sh), and its roster in section 2b names every member as a `gates/<path>|CLASS|...` DATA row - which the .sh
    # arm below reads as an invocation. So every roster member read as reachable, the leak set was EMPTY, the report took its GREEN
    # early return, and no roster row was ever reconciled again. MEASURED at a88ba8c: reachable 221, CITED-NOT-RUN 0, GREEN. A
    # transient file a running gate leaves under gates/ (a bare cited name that now resolves) made the set non-empty for one run, the
    # reconciliation then found the stale roster, and the door refused 209/51 - the flake was the only time the truth showed.
    [ "$cur" = "gates/audit/cited-not-run.sh" ] && continue
    local dir; dir="$(dirname "$cur")"
    local spec res
    case "$cur" in
      *.js)
        while IFS= read -r spec; do
          case "$spec" in
            ./*|../*) ;;                      # relative only: a bare specifier is a node module
            *) continue;;
          esac
          res="$(norm "$dir/$spec")"
          [ -r "$ROOT/$res" ] || res="$(norm "$dir/$spec.js")"
          [ -r "$ROOT/$res" ] || res="$(norm "$dir/$spec/index.js")"
          [ -r "$ROOT/$res" ] || continue
          case "$res" in gates/*) ;; *) continue;; esac
          [ -n "${seen[$res]:-}" ] && continue
          case $'\n'"$NOEDGE"$'\n' in *$'\n'"$cur|$res"$'\n'*) continue;; esac
          seen["$res"]=1; queue+=("$res")
        done < <(decomment_js "$abs" | grep -oE "require\(['\"][^'\"]+['\"]\)" | sed -E "s/require\(['\"]//; s/['\"]\)//")
        ;;
      *.sh|*.py)
        while IFS= read -r spec; do
          res="gates/${spec#\$G/}"; res="${res#gates/gates/}"; case "$res" in gates/*) ;; *) res="gates/$res";; esac
          [ -r "$ROOT/$res" ] || continue
          [ -n "${seen[$res]:-}" ] && continue
          case $'\n'"$NOEDGE"$'\n' in *$'\n'"$cur|$res"$'\n'*) continue;; esac
          seen["$res"]=1; queue+=("$res")
        done < <( { decomment "$abs" | grep -oE '\$G/[A-Za-z0-9._/-]+\.(js|sh)'; decomment "$abs" | grep -oE 'gates/[A-Za-z0-9._/-]+\.(js|sh)'; } | sort -u)
        ;;
    esac
  done
  printf '%s\n' "${!seen[@]}" | sort -u
}

# normalise a/./b and a/../b without touching the filesystem (the fixture trees have no such paths
# on disk until they are resolved, and realpath would resolve against the wrong root).
norm(){ printf '%s\n' "$1" | awk -F/ '{n=0; for(i=1;i<=NF;i++){ if($i=="."||$i==""){continue} else if($i==".."){ if(n>0) n-- } else { a[++n]=$i } } s=""; for(i=1;i<=n;i++) s=s (i>1?"/":"") a[i]; print s}'; }

# ── 2. CITED: every file under gates/ named in a record document ───────────────────────────────────
# Default list. RUN-LOG.md alone is what produced the FIVE, and the claim row that published it says
# five "is itself a floor over one document", so the floor is lifted here by scanning the records that
# actually carry published numbers. The list is overridable so the number can be re-derived narrowly.
default_records(){
  local f
  for f in RUN-LOG.md HANDOFF.md DECISIONS-LOG.md FEEDBACK-INBOX.md claude/PROCESS-LOG.md; do
    [ -r "$ROOT/$f" ] && printf '%s\n' "$f"
  done
  for f in "$ROOT"/claude/stories/*.md; do [ -e "$f" ] && printf '%s\n' "claude/stories/$(basename "$f")"; done
}

# ── 2b. THE ROSTER: WHY EACH CITED-AND-UNREACHABLE FILE IS NOT IN A SUITE ─────────────────────────
# WHY THIS SECTION EXISTS, and it is the half of this class that the count alone cannot deliver.
# jobs/a-test-in-the-repo-that-no-suite-runs-2026-09-28 step (2) of its own outcome.whatIsLeft says
# "ADMIT the fifteen, or record per file why not". Section 2 above derives the set; nothing recorded
# why. MEASURED, and this is the argument: that set was 5 (hand-read, one document), then 17 (derived,
# 2026-10-04 at 842df1b), and it is 23 at 8067e37 on 2026-10-06. It grew by SIX in two days while a
# red number sat in a report no suite runs. A number that only goes up is not a finding, it is a
# weather report, and nobody reads the weather. So the verdict moves off the SIZE of the set and onto
# whether every member is ACCOUNTED FOR BY NAME. An accounted file costs nothing; a new unaccounted
# one turns this script red on the day it appears, which is the day somebody can still say why.
#
# FOUR COLUMNS, pipe-separated: path | class | strength | reason.
#   OPERATOR  a tool a lane, a person or the deploy path invokes directly. A gate suite running it
#             would be wrong, not right: several of them WRITE (held.sh, buildnum.sh) or need a
#             credential dump the runner has not got (ledger-diff.js).
#   SELFTEST  the companion selftest of a named script, run by whoever edits that script.
#   ONEOFF    a one-shot probe or measurement whose number is already published. Re-running it on
#             every build buys nothing; the published figure is the artefact.
#   ADMIT     should run on every build and does not. CEILING, MAY ONLY FALL. Empty today, and that
#             is a claim this script now makes checkable rather than a silence.
# STRENGTH is EXACTLY `strong` or `weak`, lowercase, and a VALUE OUTSIDE THAT PAIR IS UNACCOUNTED.
# WEAK IS THE POINT OF THE COLUMN: it means the reason is defensible and I do not believe it, so the
# next reader gets a shortlist of 2 instead of a pile of 23. The weak count has its own ceiling and
# may only fall.
#   A SENTENCE THAT STOOD HERE UNTIL #487 IS WITHDRAWN, BECAUSE IT WAS FALSE IN THE DIRECTION THAT
#   MATTERS [R18]. It read: "Writing `strong` over a reason you doubt is the only way to cheat this
#   file, and it costs the cheat a line with their name on it." Measured by #487's antagonist A and
#   reproduced by the build before the fix: `[ "$str" = "weak" ]` counted ANYTHING else as strong, so
#   capitalising one letter - `weak` -> `Weak` - took the live roster from WEAK 2 of ceiling 2 to
#   WEAK 0 and still printed ACCOUNTED-GREEN. The ceiling this header says MAY ONLY FALL had zero
#   headroom, so that one letter was the whole guard, and it cost the cheat nothing and named nobody.
#   The REASON column was worse: no line of this script ever read field 4, so a roster of 23 rows with
#   every reason BLANK printed "no member of it is unexplained" at exit 0.
#   Both columns are now validated the same way the CLASS column always was, by a `case` that names
#   the bad value - which is where the control was pointed and where the sibling columns were not.
#   It is CLAUDE.md's gatemanifest lesson one field to the right: "the reason string is unvalidated -
#   `-` is refused and `x` is not." Here even empty passed.
# RETIRED AT #545 item (97) [jobs/cited-not-run-roster-has-seven-rows-that-no-longer-name-a-member-2026-10-16], EACH WITH
# ITS OWN CAUSE, measured with this script's own reachable_seed+closure from gates/gates.sh and its own record list:
#   gates/verify-log.sh                  REACHABLE - gates.sh's unit-held-guard block runs it (gates/unit-held-guard.sh), and
#                                        fastgate-drive.sh -> fastgate.sh calls it too
#   gates/records-gate.sh                REACHABLE - fastgate-drive.sh (unit block) -> fastgate.sh's records tier
#   gates/control-audit.js               REACHABLE - fastgate-drive.sh -> fastgate.sh
#   gates/buildnum.sh                    REACHABLE - fastgate-drive.sh -> fastgate.sh, and build.sh
#   gates/build.sh                       REACHABLE - fastgate-drive.sh -> fastgate.sh's stamp-only controls
#   gates/fastgate.sh                    REACHABLE - fastgate-drive.sh, the second unit block, drives it end to end
#   gates/run-brilliant-measurement.js   NO LONGER CITED - reachable from nothing, and named by none of RUN-LOG.md, HANDOFF.md,
#                                        DECISIONS-LOG.md, FEEDBACK-INBOX.md, claude/PROCESS-LOG.md or claude/stories/*.md
# RETIRED BY BATCH 18 (QA49, #557), same measure:
#   gates/opening-book/build.js          REACHABLE - gates/regress/486-an-opening-is-named-once-it-is-reached.js require()s it by a
#                                        literal path (PL13); gate 87's path.join require of it is still an edge this script cannot see
# Each line can be re-checked with `grep -c <basename>` over the file named as its route.
roster_default(){ cat <<'EOF'
gates/pairs/run-pairs.js|OPERATOR|strong|The grading machine (#551 batch 12, jobs/build-the-grading-machine-2026-11-15): the brief says it runs apart from the full suite and changes no part of it, and it must - each job runs its gate in throwaway worktrees on the real code and two or three broken copies, about 10 to 70 minutes a job, which is the nightly's or the orchestrator's to run. Its own controls are its --selftest (TC-R231), cited beside it.
gates/push-run-branch.sh|OPERATOR|strong|The push helper (#553 seat B1; jobs/cited-not-run-report-refused-once-while-gates-ran-in-the-same-checkout-2026-11-14 clause (3), the orchestrator's q24 ruling option B): it runs records-gate.sh --checks and pushes HEAD to one branch only on an exact DOOR CHECKS OK - n of n. It is run by the lead at each push, after the suite, and pushing is not a thing a suite run may do, so no build step can run it; its own controls are its --selftest (TC-R426), cited beside it, against a stub door and a stub git.
gates/audit/assert-commit-provenance.sh|OPERATOR|strong|A contract predicate (CLAUDE.md commit-signed and commit-trailer): every commit since merge-base(origin/main, HEAD) carries a gpgsig header and a Claude-Session trailer. It DOES run on every full suite - gates.sh -> records-gate.sh --checks -> door-checks.sh -> gates/audit/contract-asserts.sh - but contract-asserts.sh dispatches it from the command column of gates/contract-asserts.tsv at run time, which this script's source closure cannot follow, so it reads here as reachable from no entry point. Its input is the git history, not the bundle. CLASSIFIED BY #550 (the lead) in the merge that added it (ce43e98), because cited-not-run-report refused the door on it.
gates/audit/assert-runledger-std.js|OPERATOR|strong|A contract predicate (rule-contracts R43): every check-out row of a runledger EXPORT carries the 23 typed std keys. Dispatched from gates/contract-asserts.tsv by gates/audit/contract-asserts.sh, the same invisible-to-the-closure path as assert-commit-provenance.sh above; with no export (the door's case) it reports R43 as not checked, so its live input is a tracker export a suite cannot reach. CLASSIFIED BY #550 (the lead) in the merge that added it (ce43e98).
gates/audit/assert-pushed-on-main.sh|OPERATOR|strong|A contract predicate (rule-contracts R34): every claimed sha on a runledger EXPORT's check-out rows landed on origin/main. Dispatched from gates/contract-asserts.tsv by gates/audit/contract-asserts.sh, the same register path the closure cannot follow as assert-runledger-std.js above; with no export (the door's case) it reports R34 as not checked. CLASSIFIED BY #550 test-system helper A in the commit that added it.
gates/audit-all.sh|OPERATOR|strong|The umbrella that invokes every instrument under gates/audit/ and reports which ran, which are green and which are accounted for. Landed by the 2026-10-10 integration slot, which is also when the records began citing it. A suite running it would be wrong rather than right: it runs the OPERATOR tools above, several of which write or need a credential dump, and its verdict is about whether this directory's instruments are self-testing - a question about the harness, not about the bundle. CLASSIFIED BY THE INTEGRATION RUN (#513) on the day it appeared, which is what this roster's own header asks for ('a new unaccounted one turns this script red on the day it appears, which is the day somebody can still say why').
gates/audit/require-resolve.sh|OPERATOR|strong|Derives the absolute-path-require class across gates/ by command. Its input is the gates/ tree rather than the working app, so a build has nothing for it to read, and its verdict names source sites to repair - which no regression gate may assert on. Same shape and same reason as pipefail-grep.sh two rows above. CLASSIFIED BY THE INTEGRATION RUN (#513) on the day the records began citing it.
gates/audit/suite-shared-paths.sh|OPERATOR|strong|Derives which paths two concurrent gate suites would collide on. Its input is the suite's own files and lock layout, not the bundle, so there is no build-time verdict to gate; it exists to justify or retire the suite lock, which is a question about the harness. CLASSIFIED BY THE INTEGRATION RUN (#513) on the day the records began citing it.
gates/audit/tracker-cited-ids.sh|OPERATOR|strong|Joins the case and story ids that tracker jobs cite to the repository registers at origin/main (TC-R17). Its input is an export of the tracker, which no suite run can reach, so there is no build-time verdict to gate; it is run by hand against a fresh export and its unresolved count is a ceiling in the file. CLASSIFIED BY #545 (item (12)) in the commit that adds the script.
gates/audit/geometry-sets.sh|OPERATOR|strong|Holds the two geometry sets claude/stories/USER-STORIES.md names (THE DRILL SEVEN, THE LESSON THREE) equal to the gate lists they name and keeps the undecidable phrase "supported geometry" out of live clauses (TC-SUITE-253). Its input is register and gate source, not the bundle, so a build has no verdict for it to gate; run by hand or by a lane that edits either register. CLASSIFIED BY #545 (item (13)) in the commit that adds the script.
gates/audit/story-ladder.sh|OPERATOR|strong|Holds US-R03's ten-grade bullet equal to gates/regress/20-review.js's LADDER, name for name and in order, with the bullet's count word (TC-SUITE-255). Register and gate source only, no bundle, so there is no build verdict for it to gate; run by hand or by a lane that edits US-R03 or that LADDER. CLASSIFIED BY #545 (item (22)) in the commit that adds the script.
gates/audit/case-shapes.sh|OPERATOR|strong|Counts the cases in claude/stories/TEST-CASES.md, which since #549 item (72) defines every case in ONE shape, the pipe row (TC-SUITE-297); refuses a second row for one id, a ### heading with no row, and an id opening a line any other way, and prints the one total to quote. Committed-files only and no browser; run by hand by whoever edits the register or publishes a case count, and its --selftest builds its own breakages and prints their count.
gates/measure-brilliant-sac.js|OPERATOR|strong|The brilliancy measurement tool: walk(pgn, side) runs the SHIPPED brilliantGate and the shipped ladder (through gates/engine-extract.js) over a real game and returns one row per move. A measurement library called by hand when the brilliancy or sacrifice rule is argued, never a gate; it threw on every non-empty PGN until #545 item (91) gave engine-extract the grading helpers (TC-SUITE-298).
gates/audit/observed-inputs.sh|OPERATOR|strong|Proves gates/lib.js's OBSERVED INPUTS recorder sees a fixture under claude/ however its path is spelled: path.join with a variable first segment, a template literal, __dirname concatenation, a process.env default, readdirSync and require(), with a negative control (TC-SUITE-257). It builds a throwaway tree with no bundle, so it has no build verdict to gate; run by hand or by a lane that edits gates/lib.js's recorder. CLASSIFIED BY #545 (item (29)) in the commit that adds the script.
gates/audit/spec-numbers.sh|OPERATOR|strong|Holds the counts the spec states about the suite to the artefacts they cite: typed screen counts in the TC-INV steps against gate 26's SCREENS table, any suite total in USER-STORIES.md against the newest archived log's footer, and US-INV-02's 'within Npx' against gate 26's raw-spread literal (TC-INV-07). Committed files only, no bundle; run by hand or by a lane editing those registers or gate 26. CLASSIFIED BY #545 (item (42)) in the commit that adds the script.
gates/audit/two-bundles-one-process.sh|OPERATOR|strong|Holds gates/lib.js serve() to one server per BUNDLE rather than per process: two launches in sequence in one node process, given app.js and a copy with its stamp rewritten, must read two stamps (TC-SUITE-264). It launches a real browser, so it is run by hand by whoever edits serve() or siteDir(), and its --selftest builds the old per-process memo as a mutant beside lib.js and shows it red. CLASSIFIED BY #545 (item (48)) in the commit that adds the script.
gates/audit/taptext-straddle.sh|OPERATOR|strong|Holds gates/lib.js tapText to the click point rather than the box: a fixed button straddling the bottom edge is clicked, one wholly below makes tapText throw, a plain one is still clicked (TC-SUITE-288). It launches a real browser, so it is run by hand by whoever edits tapText, and its --selftest runs the same probe against 1507ade's lib.js, the pre-port tapText, which must be refused.
gates/audit/reported-mean-rows.sh|OPERATOR|strong|Checks a tracker report exported as JSON: its stated mean must re-derive from its stored rows, and each row must carry build, geometry and concurrency (TC-SUITE-267, US-P02). Its input is a tracker document, not a repository file, so the suite cannot run it; a lane publishing a benchmark runs it by hand on its own export. CLASSIFIED BY #545 (item (53)) in the commit that adds the script.
gates/stamp-selftest.sh|SELFTEST|strong|The companion selftest of the stamp regex gates/lib.js carries twice (serve()'s bundle line and the stamp() method), run by whoever edits either literal. STRONG because it is one second to run and because a narrowing that loses the stamp is ALSO loud without it: every L.launch prints the stamp it read and a WARNING when there is none. Since #545 (item (62)) case 0 compares every literal, so narrowing either copy reddens it (7/1, measured with CT_STAMP_LIB); the version before passed both narrowings. CLASSIFIED BY #545 (item (62)).
gates/suite-resume-selftest.sh|SELFTEST|strong|The companion selftest of gates/suite-resume.sh and gates/verify-join.sh (TC-R241, batch 13, jobs/the-full-suite-resumes-after-a-container-restart-from-the-first-unfinished-gate-2026-11-18): it extracts gates.sh's gate loop and its four resume hooks and drives them over three tiny gates in throwaway repositories, kills and resumes them, and runs the whole verify-log.sh over the joins. Run by whoever edits suite-resume.sh, verify-join.sh, the hooks in gates.sh or verify-log.sh's join hook, and by the pair gates/pairs/jobs/the-full-suite-resumes-...-2026-11-18.json. A suite running it would test the harness rather than the bundle, and it builds and kills its own processes. CLASSIFIED BY BATCH 13 (seat B2), when the door read it UNACCOUNTED.
gates/suite-split-selftest.sh|SELFTEST|strong|The companion selftest of the split suite (TC-R257, batch 13, jobs/the-full-suite-is-split-across-two-or-three-test-machines-and-the-joined-log-is-proved-2026-11-18): like gates/suite-resume-selftest.sh it extracts gates.sh's gate loop and its hooks (CT_PART among them) and runs them over six tiny gates in three throwaway clones standing for the machines, then joins the parts with gates/suite-split.sh and judges them with gates/verify-join.sh. Run by whoever edits CT_PART, suite-split.sh or the split check in verify-join.sh, and by its pair. A suite running it would test the harness rather than the bundle, and it builds its own repositories and processes. gates/suite-split.sh itself is not in this set (nothing the scan reads cites it as evidence), so it needs no row today; it is an OPERATOR tool if it ever is. CLASSIFIED BY BATCH 13 (seat B2), when the door read it UNACCOUNTED.
gates/verify-join.sh|OPERATOR|strong|The join judge for a resumed suite (batch 13, TC-R241c). It DOES run whenever it can matter: gates/verify-log.sh calls it for any log carrying a resume mark, a resume: footer or a suite-resume: line - but through a path built at run time (VJ="$(cd "$(dirname "$0")" && pwd)/verify-join.sh"), which this script's source closure cannot follow, so it reads here as reachable from no entry point. Its input is a log, not the bundle; an unbroken suite carries none of those lines, so it has nothing to judge there. CLASSIFIED BY BATCH 13 (seat B2), when the door read it UNACCOUNTED.
gates/suite-compare.js|OPERATOR|strong|Lays a joined (resumed) suite log beside an unbroken run of the same head (TC-R254b, batch 13): same bundle, the same gates once each in order, per gate the same verdict, counts and wording, numbers excepted. Its inputs are two or three finished -all.log files, so a suite cannot run it on itself; the run that kills and resumes a suite runs it by hand afterwards. Its controls are its --selftest (S1-S14). CLASSIFIED BY BATCH 13 (seat B2), the seat that wrote it, when the door read it UNACCOUNTED.
gates/audit/assert-diff.js|OPERATOR|strong|Diffs the assertion texts of two logs of one gate, numbers masked, so a sped-up gate can be shown to keep every check it had (TC-R255, batch 13, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18). Its inputs are two finished per-gate logs from before and after a change, so no suite run can call it on itself; the run that changes a gate's speed runs it by hand. CLASSIFIED BY BATCH 13 (the lead), when the door read it UNACCOUNTED after job 27's merge.
gates/control-audit-selftest.sh|SELFTEST|strong|The external selftest of gates/control-audit.js, run by whoever edits it: holds the real audit to facts a replacement cannot supply (its own --selftest footer, one row per gate, section sums, SUMMARY and ratchet arithmetic, and NONE derived from the gate sources), and its --selftest shows the one-line stub that passed every other control is refused (TC-SUITE-280). STRONG because the internal selftest it reads already covers the classification logic, and this file only has to notice that the internal one is gone or lying. CLASSIFIED BY #545 (item (65)).
gates/audit/run-log-columns.sh|OPERATOR|strong|Holds RUN-LOG.md rows from #545 on to the header's nine declared columns (TC-SUITE-285), the decision #545 item (73) took; committed files only, run by the close-out that writes a RUN-LOG row. CLASSIFIED BY #545 (item (73)).
gates/audit/branch-only-guidance.sh|OPERATOR|strong|Counts, per origin ref that is not an ancestor of origin/main, the HANDOFF.md / CLAUDE.md / RUN-LOG.md lines that ref adds and main does not carry, i.e. guidance no routine run on main can read (TC-SUITE-262). Needs a complete clone and refuses a shallow one. Git only, no bundle; run by hand when a stood-down run's handover matters. CLASSIFIED BY #545 (item (46)) in the commit that adds the script.
gates/shots474.js|ONEOFF|strong|One-shot screenshot capture written for build #474 against that bundle. Its artefacts are published and the behaviour they were taken for is pinned by the suite's own gates. Pre-existing on main and newly RECRUITED by this batch's records, same mechanism as the row above. CLASSIFIED BY THE INTEGRATION RUN (#513).
gates/audit/pipefail-grep.sh|OPERATOR|strong|Derives the early-exiting-grep-under-pipefail class by command and ratchets it, and MEASURES each site's tier from its producer with a run-time propagation probe. Its input is the gates/ tree plus a probe it runs itself, not the working app, so a build has nothing for it to read; and it reports source sites to repair rather than any behaviour a suite could assert on. Admitting it would also make every build pay the probe's multi-megabyte derivation.
gates/audit/r19-phone-geometry.sh|OPERATOR|strong|TC-SUITE-056: does any record document still call a geometry other than 375x761 Kunal's phone. Its input is the record documents and the stories, not the working app, so a build has nothing for it to read; and its verdict is about what we WROTE, which no regression gate may assert on.
gates/audit/red-count.sh|OPERATOR|strong|Back-audit of published red counts against every committed gatelog, built 2026-10-07 for the second half of jobs/a-fail-line-count-on-a-gatelog-over-reports-by-up-to-five-2026-10-03. Its input is the record documents and the gatelog archive, not the working tree, so a build has nothing for it to read; and it reports an over-report in RUN-LOG.md, which no suite may act on. Admitting it would also make the suite assert on its own past logs, which is a different instrument from a regression gate.
gates/audit/landed-on-main.sh|OPERATOR|strong|Post-integration audit of collection `patches` against origin/main. Needs the tracker dumped to disk first, which no gates.sh invocation does.
gates/audit/verify-parked-patch.sh|OPERATOR|strong|Checks ONE parked payload at park time. Its input is a patch document, not the working tree, so it has nothing to say on a build with no payload.
gates/audit/pixel-literal-classify.sh|OPERATOR|strong|Seeded #481 to classify the suite's pinned layout literals. Reports a census for an owner to act on; it asserts nothing about the bundle, so there is no build-time verdict to gate.
gates/audit/lesson.js|OPERATOR|strong|Audit of the Lesson screen on the live bundle at four geometries, ~900s under timeout and one PNG per state. The suite's own lesson gates cover the invariants; this is the wide sweep a person reads.
gates/vocab.js|OPERATOR|strong|Writes the driving vocabulary (screenshots, labels, data-ct rects) for whoever must drive a screen they have not seen. Output is documentation for a reader, not a pass/fail.
gates/ledger-diff.js|OPERATOR|strong|Two-way diff between the flag register and this repository. Its own header states node cannot read the artifact database, so the caller must dump collection `flags` to a file first. A build runner has no such dump.
gates/fontpin-control.sh|OPERATOR|strong|THE NEGATIVE CONTROL FOR THE FONT PIN'S ONE ASSERTION, added at #544 for jobs/libjs-asserts-the-resolved-font-face-with-fc-match-in-a-host-subprocess-which-cannot-see-what-the-browser-resolved-2026-10-27. It drives gates/lib.js's in-browser font-pin assertion over FOUR fontconfig states and asserts the run REDDENS in the three degraded ones - four real browser launches, each with a different FONTCONFIG_FILE in its environment. A SUITE RUNNING IT WOULD BE WRONG RATHER THAN RIGHT, for two independent reasons rather than one: three of its four arms are DESIGNED to exit non-zero, so any runner that reads an exit code would read the control behaving as the suite failing; and its input is the HOST's fontconfig, not the bundle, so a gate run has nothing for it to assert about the artefact under test. It is also deliberately not under gates/audit/, because gates/audit-all.sh runs the --selftest arm of every executable it finds there and this one needs a browser, which would give that umbrella a dependency its whole value is in not having. CLASSIFIED BY THE RUN THAT WROTE IT, on the day it appeared, which is what this roster's header asks for.
gates/verify-log-selftest.sh|SELFTEST|strong|The companion selftest of the push gate. RUN ON EVERY FULL SUITE SINCE #550 item (104): gates.sh's records_door -> records-gate.sh --harnesses -> gates/harness-counts.sh runs it from its row in gates/harness-case-counts.tsv under a case-count pin (137), a dispatch from a register that this script's closure cannot follow, so it reads here as unreachable. Re-stated by #550 test-system helper A: this row was SELFTEST|weak, 'run by whoever edits gates/verify-log.sh', which stopped being true at item (104) and was hidden while the report took its empty-set GREEN.
gates/buildnum-selftest.sh|SELFTEST|strong|The controls of gates/buildnum.sh. RUN ON EVERY FULL SUITE SINCE #550 item (104), as gates/verify-log-selftest.sh above: records-gate.sh --harnesses runs it from gates/harness-case-counts.tsv under a case-count pin (247), which the closure cannot follow. Re-stated by #550 test-system helper A from SELFTEST|weak, whose reason predated item (104).
gates/measure-drill-verdict-reserve.js|ONEOFF|strong|Measured the drill verdict's board cost once; its figure is published in claude/stories/USER-STORIES.md:26 and in TEST-CASES.md. The recurring assertion lives in the drill gates.
gates/measure-kunal-qh3.js|ONEOFF|strong|One-shot measurement of a single named position for a single published number. Nothing about it generalises to a build.
gates/audit/antagonist373-label.js|ONEOFF|strong|Antagonist probe written for build #373 against that bundle's labels. Its finding is recorded; the gate that protects the behaviour is in gates/regress/.
gates/audit/antagonist373-play.js|ONEOFF|strong|Antagonist probe for #373's Play screen, same shape and same reason.
gates/audit/antagonist373-review.js|ONEOFF|strong|Antagonist probe for #373's Review screen, same shape and same reason.
gates/audit/selfantagonist373.js|ONEOFF|strong|#373's self-antagonist pass, cited once in DECISIONS-LOG.md:299 as the evidence behind a decision already taken.
gates/pending/probe466-pfh.js|ONEOFF|strong|In gates/pending/, which IS the declared parking directory for probes - gates/pending/README.md is its register, and jobs/a-unit-test-written-for-the-p0-is-not-in-the-suite-2026-09-28 owns the separate defect that the register lists 1 of 12 files.
gates/audit/play.js|OPERATOR|strong|An operator probe over the play driver's own state table - it is the only caller of Object.keys(P.states) anywhere in this project - so its input is gates/drive/play.js and not the working app, and a suite has nothing for it to assert on. IT BECAME A MEMBER OF THIS SET AT #506 AND BY A WEAKER ROUTE THAN ANY ROW ABOVE, which is said here rather than smoothed: it is cited at claude/PROCESS-LOG.md:858, inside a QUOTED `grep -rn cpu-black gates/` RESULT in lane 4's run record - a grep hit used to show that no regress gate drives the human-plays-Black state, not evidence behind a published number. THE RECRUITING CITATION IS THE RECORD, NOT THE GATE, AND THE FIRST VERSION OF THIS ROW NAMED THE GATE [R18]. Both of #506's blind antagonists found the gap independently from opposite doors and BOTH SAID ONE ROSTER ROW CLOSES IT, but antagonist B located the citation at gates/regress/65-promotion-after-gameover.js:282 and antagonist A falsified that on the cross-read: default_records() above scans RUN-LOG.md, HANDOFF.md, DECISIONS-LOG.md, FEEDBACK-INBOX.md, claude/PROCESS-LOG.md and claude/stories/*.md and NEVER gates/regress/, so a line in a gate file cannot recruit anything into this set. Verified by this script's own output, which names one citation and one only: 'cited at claude/PROCESS-LOG.md:858'. The gate file does carry the same grep line at :282 and it is irrelevant here. THE DIFFERENCE IS NOT COSMETIC: a run that acted on B's line would edit the gate, re-run the audit and find the member still present. Recorded as OPERATOR because that is what the file is; the citation's weakness is a fact about the citation, not a reason to leave the member unaccounted against a ceiling of 0.
gates/audit/story-join.sh|OPERATOR|strong|An R47 COMPARATOR over the record documents: it re-implements gates/verify-log.sh --citations arm (5)'s STORY AT ZERO CASES predicate line for line, derives a wider one beside it, and reports the difference, so a story whose case is written in a shape arm (5) cannot join is separated from a story with no case at all. Its input is claude/stories/ and the case register, not the working app, so a build has nothing for it to read; and its verdict is about what we WROTE, which no regression gate may assert on. Run by whoever edits a story table or arm (5), and by the process lane that owns that join. Its own controls are a command: bash gates/audit/story-join.sh --selftest.
gates/audit/selector-provenance.sh|OPERATOR|strong|A history sweep, not a gate: it joins the commit that introduced each data-ct attribute in chess.jsx against the commit that introduced the selector in each regress gate and names every pair that landed in one build (the #432 trap, counted). It needs a FULL clone and refuses a shallow one, takes tens of seconds over committed history, and its ceiling G_SPCEIL is deliberately unset pending the orchestrator's Q1, so it reports and asserts nothing in the suite. Landed at #548 from the parked patch of jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29; cited by TC-INV-11a..c.
gates/trouble-spots.js|OPERATOR|strong|Prints the trouble spots of any PGN file with the app's own functions, read out of chess.jsx (batch 18 DR12 and DR13, jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23). It is for his own full games, which are not in this repository and stay out of it, so a suite has no file to give it; it asserts nothing (its one exit code but 0 is for a call without a file). What it made once, the positions in gates/fixtures/567-spot-cards.json, is read every run by gates/regress/567-a-trouble-spot-is-practiced-from-your-own-positions.js, and the functions it calls are run every run by that gate and by gates/regress/566-your-trouble-spots-are-found-in-your-own-games.js. CLASSIFIED BY BATCH 18 (QA49, seat B17), when the report read it UNACCOUNTED.
gates/week.js|OPERATOR|strong|Called by gates/trouble-spots.js --week (batch 18 HM25, jobs/your-week-on-one-page-2026-12-24): prints the page Your week for the whole weeks of a file of games, in the page's own words. Report only, as trouble-spots.js is: it asserts nothing and writes nothing, and the games it is made for are his own and not in this repository, so a suite has no file to give it. The page itself is held by gate 624.
gates/fixtures/start-scene/scene.js|OPERATOR|strong|The scene as Kunal saw it in the question (batch 18 HM30, the elephant at the start). It is no program of its own: gate 637 reads it as text through a path.join of the fixture's folder, which this script's walk cannot follow, runs it on a stand-in page and compares every part of it with the app's scene.
gates/look-twice.js|OPERATOR|strong|Prints the quick looks of any PGN file with the app's own functions, read out of chess.jsx (batch 18 DR18, jobs/look-twice-ten-quick-looks-2026-12-24), for a second reader. It is for his own full games, which are not in this repository and stay out of it, so a suite has no file to give it; it asserts nothing. What it made once, the engine's numbers for the app's ready looks in gates/fixtures/608-ready-looks.json, is read every run by gates/regress/608-look-twice-ten-quick-looks.js, and the functions it calls are run every run by that gate. CLASSIFIED BY BATCH 18 (QA49, seat B17), when the report read it UNACCOUNTED.
gates/feature-ledger-diff.js|OPERATOR|strong|Names the builds on main that changed application code and have no row in the tracker's feature ledger (TC-SUITE-381, #549 item (116)). Its input is a dump of tracker jobs/feature-inventory-2026-09-15 passed as a file, which no gates.sh invocation makes - the same reason gates/ledger-diff.js above is OPERATOR - and it REFUSES a shallow clone at exit 2 by design, which is what every routine container arrives as, so a suite running it could only read NOT CHECKED. Its verdict is about the ledger, not the bundle. CLASSIFIED AT #550 round 4 (test-system helper A), from the file's own header.
gates/measure-accuracy-vs-chesscom.js|ONEOFF|strong|REPORT-ONLY by its own header (#549 item (82)): drives the bundle's Review over the 196 chess.com-reviewed games of the tracker's docs/chesscom-reviewed-games-<his account>-since-2026-09-01 and records our accuracy beside chess.com's. Its input is a PGN key exported from the tracker, and a run is hours of real reviews. Its published output is FROZEN as gates/fixtures/accuracy-vs-chesscom-196.json, and the recurring assertion over those numbers is gates/regress/131-accuracy-near-chesscom.js (TC-R207), which the suite runs. Re-measuring on every build would re-derive the fixture, not test the bundle. CLASSIFIED AT #550 round 4.
gates/measure-brilliant-one-rule.js|ONEOFF|strong|The one-time measurement behind the one Brilliant rule (#549 item (28)): grades every ply of a PGN directory under the old and new rule with the app's own Stockfish run in node. The numbers it produced are FROZEN in gates/brilliant-fixed-tests.json, and the suite asserts over them every run in gates/regress/82-brilliant-one-rule.js block G (TC-R127) and gates/regress/129-content-positions-hold.js. Its input is a directory of tracker-exported PGNs and its output is a list for Kunal's decision, not a verdict on the bundle. CLASSIFIED AT #550 round 4.
gates/measure-book-blunders.js|ONEOFF|strong|The measurement behind batch 14 entry 26 (#553, jobs/a-lesson-library-book-move-that-allows-mate-is-graded-book-and-praised-2026-11-19): walks the lesson library and the named-position table with the app's own Stockfish in node and lists every book ply the review grades Mistake/Blunder/Miss. Its engine numbers are FROZEN in gates/fixtures/book-breaks.json, and the suite re-grades them with the shipped grader every run in gates/regress/186-book-ends-at-a-blunder.js part N (TC-R270). About ten minutes of engine time for the whole table at depth 12 on two engines; re-run only when the books or the grader change.
gates/measure-mate-lines.js|ONEOFF|strong|The measurement behind batch 14 entry 27 (#553, jobs/when-the-app-says-mate-in-n-show-the-moves-on-the-board-2026-11-19): asks the app's own Stockfish in node for the mate line of every mate-in-N puzzle of the app's pool (both shapes, and Kunal's card) and runs the shipped mateLineCheck over each, with three broken copies per line. Its lines are FROZEN in gates/fixtures/mate-lines.json, and the suite re-checks them with the shipped function every run in gates/regress/195-mate-line-on-the-board.js part N (TC-R290). About 16 seconds of engine time; re-run only when the puzzle pool or mateLineCheck changes.
gates/measure-review-vs-chesscom.js|OPERATOR|strong|The runnable form of TC-R167 and TC-R168, which are RED BY DESIGN until Kunal rules on the accuracy, book and Great constants; its own header says it 'must never be wired into gates.sh as a gate', prints a verdict per case and exits 0. A suite running it would either redden every build on a decision that is not the build's, or - read for its exit code - pass while both cases are red. Run by whoever reconciles the review against chess.com (jobs/reconcile-flatlake-review-vs-chesscom). CLASSIFIED AT #550 round 4.
EOF
}
roster(){ if [ -n "${CT_ROSTER:-}" ] && [ -r "$CT_ROSTER" ]; then grep -v '^[[:space:]]*#' "$CT_ROSTER"; else roster_default; fi; }
# CEILINGS. Both MAY ONLY FALL, and lowering one is the point of the next run that takes this class.
A_UNACC_CEIL=0   # a cited-and-unreachable file in no roster class. Zero, and it is a hard zero.
A_WEAK_CEIL=2    # roster entries whose reason I wrote and do not believe. Named above.

main_report(){
  local -a RECS=()
  if [ -n "${CT_RECORDS:-}" ]; then read -r -a RECS <<<"$CT_RECORDS"; else
    while IFS= read -r l; do RECS+=("$l"); done < <(default_records); fi

  local REACH; REACH="$( { reachable_seed gates/gates.sh; } | closure)"
  # TIER 2. The suite is not the only thing that executes a file under gates/. gates/build.sh and
  # deploy.py are the deploy path, and gates/buildnum.sh, held.sh and gatemanifest.sh are reached
  # from there rather than from gates.sh. Reporting those as orphans would overstate the class in
  # the expensive direction - a lane would go admitting a build script to a gate suite. So the
  # headline stays SUITE-UNREACHABLE and the harder subset, reachable from NO entry point at all,
  # is reported separately. The entry list is the only hand-written list in this file and it is
  # printed in the header so it can be argued with.
  local ENTRIES2="gates/gates.sh gates/build.sh deploy.py"
  local REACH2 e; REACH2="$( for e in $ENTRIES2; do reachable_seed "$e"; done | closure)"
  local nreach; nreach="$(printf '%s\n' "$REACH" | grep -c . || true)"

  # citations: "gates/x/y.js" wins; a bare "y.js" resolves only if exactly one file under gates/
  # carries that basename, so an ambiguous bare name is reported as ambiguous rather than guessed.
  # THE FILES A BARE CITED NAME MAY RESOLVE TO ARE THE TRACKED ONES [#550 test-system helper A, same job]. A `find` over gates/
  # also sees what a gate run leaves there mid-run (gates/.site/<pid>/app.js, shots, a trial bundle), so the same tree gave 207
  # cited files with no gate running and 209 with four running. In a git work tree the list is `git ls-files gates/`; a fixture
  # tree that is not a repository (the selftest's) keeps the find.
  local GFILES
  if git -C "$ROOT" rev-parse --is-inside-work-tree >/dev/null 2>&1; then GFILES="$(git -C "$ROOT" ls-files gates/ 2>/dev/null)"
  else GFILES="$(cd "$ROOT" 2>/dev/null && find gates -type f 2>/dev/null)"; fi
  local CIT="" ; local rec line tok cand n
  for rec in "${RECS[@]}"; do
    [ -r "$ROOT/$rec" ] || continue
    while IFS= read -r line; do
      local no="${line%%:*}"; local body="${line#*:}"
      while IFS= read -r tok; do
        [ -n "$tok" ] || continue
        case "$tok" in
          # A FULL-PATH CITATION IS HELD TO THE SAME TRACKED SET [#550 test-system helper A, on checker seat 2's GAP against 8475aea]:
          # this arm tested only `-r` on the filesystem, so a cited gates/.trial/t1.js joined the set whenever a run left the file
          # behind - 209 / 1 on the tip with TC-SUITE-396's own citation of that path - while bare names already went through GFILES.
          gates/*) cand="$tok"; grep -qxF -- "$cand" <<<"$GFILES" || continue;;
          *)
            n="$(printf '%s\n' "$GFILES" | awk -F/ -v t="$tok" '$NF==t' | grep -c . || true)"
            [ "$n" = "1" ] || continue
            cand="$(printf '%s\n' "$GFILES" | awk -F/ -v t="$tok" '$NF==t')";;
        esac
        case "$cand" in gates/logs/*) continue;; esac
        CIT+="$cand	$rec:$no"$'\n'
      done < <(printf '%s\n' "$body" | grep -oE '(gates/[A-Za-z0-9._/-]+|[A-Za-z0-9._-]+)\.(js|sh)')
    done < <(grep -nE '\.(js|sh)' "$ROOT/$rec" 2>/dev/null)
  done

  local citfiles; citfiles="$(printf '%s' "$CIT" | awk -F'\t' 'NF{print $1}' | sort -u)"
  local ncit; ncit="$(printf '%s\n' "$citfiles" | grep -c . || true)"

  echo "=== cited-not-run: files under gates/ cited as evidence and reachable by no suite run ==="
  echo "root            $ROOT"
  echo "records scanned ${#RECS[@]}: ${RECS[*]}"
  echo "reachable       $nreach files, derived from gates/gates.sh + require/source closure"
  echo "cited           $ncit distinct files under gates/"
  echo "entry points    $ENTRIES2 (tier 2 only; tier 1 is gates/gates.sh alone)"

  # THE VACUOUS-PASS GUARD. An empty derivation must never print green: that failure mode has already
  # happened once in this project, to a sibling audit script, on its first real run.
  if [ "$nreach" -lt 20 ]; then
    echo "UNSOUND: only $nreach reachable files derived; gates/gates.sh is missing or its enumeration changed shape."
    return 2
  fi
  if [ "$ncit" -lt 1 ]; then
    echo "UNSOUND: no file under gates/ is cited in any scanned record; the citation scan found nothing to compare."
    return 2
  fi

  local leak; leak="$(comm -23 <(printf '%s\n' "$citfiles") <(printf '%s\n' "$REACH" | sort -u))"
  local nleak; nleak="$(printf '%s\n' "$leak" | grep -c . || true)"
  echo "CITED-NOT-RUN   $nleak"
  # THE DOOR LINE [#550 round 4]: gates/door-checks.sh reads this report through ONE fixed-shape line, printed on every verdict
  # path past the UNSOUND guards above and on none of those two, so an unsound derivation reaches the door with no count line and
  # is refused there (2 is never a clearance). pass = cited files examined, which the guard above holds at >= 1; fail = members
  # accounted for by nobody + weak reasons over their ceiling + stale roster entries, i.e. exactly what decides exit 1 below.
  # AN EMPTY SET IS GREEN ONLY WITH AN EMPTY ROSTER [#550 test-system helper A, same job]: with roster rows, every one of them names
  # a file that is no longer a member, which section 2b calls a failure ("an exemption that outlives the file it exempts"), and the
  # early return here skipped exactly that check - so the roster went stale with nothing able to say so.
  if [ "$nleak" -eq 0 ] && [ -z "$(roster | grep -v '^[[:space:]]*$')" ]; then echo "GREEN: every cited file under gates/ is reachable by a suite run."; echo "cited-not-run report: $ncit pass / 0 fail"; return 0; fi
  local f
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    echo "  LEAK $f"
    printf '%s' "$CIT" | awk -F'\t' -v k="$f" 'NF && $1==k {print "       cited at " $2}' | sort -u | head -6
  done <<<"$leak"
  local orphan; orphan="$(comm -23 <(printf '%s\n' "$leak" | grep . | sort -u) <(printf '%s\n' "$REACH2" | sort -u))"
  local norph; norph="$(printf '%s\n' "$orphan" | grep -c . || true)"
  echo "ORPHAN          $norph of the $nleak are reachable from NO entry point ($ENTRIES2):"
  printf '%s\n' "$orphan" | grep . | sed 's/^/  ORPHAN /'

  # ── ROSTER RECONCILIATION. The verdict is here, not on $nleak ───────────────────────────────────
  local RT; RT="$(mktemp)"; roster > "$RT"
  local leakset; leakset="$(printf '%s\n' "$leak" | grep . | sort -u)"
  local accounted=0 unacc=0 weak=0 retired=0 cOP=0 cST=0 cON=0 cAD=0
  local -a UNACC=() WEAK=() RETIRE=() ADMITL=()
  local f row cls str rsn
  while IFS= read -r f; do
    [ -n "$f" ] || continue
    row="$(awk -F'|' -v k="$f" '$1==k{print;exit}' "$RT")"
    if [ -z "$row" ]; then unacc=$((unacc+1)); UNACC+=("$f"); continue; fi
    accounted=$((accounted+1))
    cls="$(printf '%s' "$row" | cut -d'|' -f2)"; str="$(printf '%s' "$row" | cut -d'|' -f3)"
    rsn="$(printf '%s' "$row" | cut -d'|' -f4)"
    # STRENGTH AND REASON ARE VALIDATED *BEFORE* THE CLASS CASE, DELIBERATELY: the class case
    # increments cOP/cST/cON/cAD, so rejecting a row after it had run would decrement `accounted`
    # while leaving the class tally high, and the printed breakdown would no longer sum to it.
    case "$str" in
      weak)   weak=$((weak+1)); WEAK+=("$f");;
      strong) ;;
      *) unacc=$((unacc+1)); accounted=$((accounted-1)); UNACC+=("$f (roster strength \"$str\" is not one of strong weak)"); continue;;
    esac
    # A ROW WITH NO REASON ACCOUNTS FOR NOTHING, WHICH IS THIS FILE'S ENTIRE PURPOSE.
    case "$rsn" in
      ''|'-') unacc=$((unacc+1)); accounted=$((accounted-1)); [ "$str" = "weak" ] && { weak=$((weak-1)); unset 'WEAK[${#WEAK[@]}-1]'; }; UNACC+=("$f (roster reason is empty, so nothing accounts for this file)"); continue;;
    esac
    case "$cls" in
      OPERATOR) cOP=$((cOP+1));;
      SELFTEST) cST=$((cST+1));;
      ONEOFF)   cON=$((cON+1));;
      ADMIT)    cAD=$((cAD+1)); ADMITL+=("$f");;
      *) unacc=$((unacc+1)); accounted=$((accounted-1)); UNACC+=("$f (roster class \"$cls\" is not one of OPERATOR SELFTEST ONEOFF ADMIT)"); continue;;
    esac
  done <<<"$leakset"
  # A ROSTER ENTRY THAT NO LONGER NAMES A MEMBER IS A FAILURE, NOT A TIDY-UP. An exemption that
  # outlives the file it exempts is how a roster becomes a list of names nobody has checked, which
  # is the same failure as the hand-written reachable list this script exists to replace.
  local rp rc rs rr
  while IFS='|' read -r rp rc rs rr; do
    [ -n "$rp" ] || continue
    if ! grep -qxF "$rp" <<<"$leakset"; then
      retired=$((retired+1))
      if [ ! -r "$ROOT/$rp" ]; then RETIRE+=("$rp - GONE, no such file in this tree")
      # #545 item (97): the two causes are DIFFERENT and a roster row's value is the reason written in it, so the
      # message no longer conflates them. REACH is the suite's own reachable set computed above.
      elif grep -qxF "$rp" <<<"$REACH"; then RETIRE+=("$rp - RETIRE, it is now REACHABLE by the suite (it left the leak set by being run)")
      else RETIRE+=("$rp - RETIRE, it is no longer CITED by any record (it left the leak set by not being evidence)"); fi
    fi
  done < "$RT"
  rm -f "$RT"

  echo "ACCOUNTED       $accounted of $nleak   (OPERATOR $cOP, SELFTEST $cST, ONEOFF $cON, ADMIT $cAD)"
  echo "UNACCOUNTED     $unacc of ceiling $A_UNACC_CEIL"
  local x
  for x in "${UNACC[@]}"; do echo "  UNACCOUNTED $x"; done
  echo "WEAK            $weak of ceiling $A_WEAK_CEIL (reason written and not believed by its writer)"
  for x in "${WEAK[@]}"; do echo "  WEAK $x"; done
  echo "STALE-ROSTER    $retired"
  for x in "${RETIRE[@]}"; do echo "  STALE $x"; done
  # ADMIT IS A WORKLIST AND DOES NOT DECIDE THE EXIT CODE, deliberately. A lane that declares a file
  # admittable is doing the thing this roster is for; failing the audit on that declaration would
  # make silence the cheaper answer, which is the behaviour that produced a set of 23.
  echo "ADMIT-WORKLIST  $cAD (does not affect the exit code; see the roster header)"
  for x in "${ADMITL[@]}"; do echo "  ADMIT $x"; done

  local wover=$(( weak > A_WEAK_CEIL ? weak - A_WEAK_CEIL : 0 ))
  echo "cited-not-run report: $ncit pass / $(( unacc + wover + retired )) fail"
  local bad=0
  [ "$unacc" -gt "$A_UNACC_CEIL" ] && bad=1
  [ "$weak"  -gt "$A_WEAK_CEIL"  ] && bad=1
  [ "$retired" -gt 0 ] && bad=1
  if [ "$bad" -eq 1 ]; then
    echo "RED. $nleak files are cited as evidence and unreachable by the suite; $unacc of them are accounted for by NOBODY, $weak carry a reason their writer does not believe (ceiling $A_WEAK_CEIL), and $retired roster entries no longer name a member."
    return 1
  fi
  echo "ACCOUNTED-GREEN. All $nleak cited-and-unreachable files are accounted for by name, $weak weakly (ceiling $A_WEAK_CEIL), 0 unaccounted, 0 stale roster entries. THIS IS NOT A CLAIM THAT THE SET IS SMALL - it is $nleak - only that no member of it is unexplained."
  return 0
}

# ── 3. THE CONTROLS. Every detector shown FIRING and SILENT, per R18, on a fixture tree ───────────
selftest(){
  local pass=0 fail=0
  ck(){ local name="$1" want="$2" got="$3"; if [ "$want" = "$got" ]; then pass=$((pass+1)); echo "  ok   $name"; else fail=$((fail+1)); echo "  FAIL $name (want $want, got $got)"; fi; }

  local T; T="$(mktemp -d)"; trap 'rm -rf "$T"' RETURN
  mkdir -p "$T/gates/regress" "$T/gates/audit" "$T/gates/drive" "$T/claude/stories"
  # a gates.sh with the real enumeration shape: the regress glob plus two path literals
  cat > "$T/gates/gates.sh" <<'EOF'
ALLREG=(); for f in "$G"/regress/*.js; do [ -e "$f" ] && ALLREG+=("$f"); done
gates=("$G/mountcheck.js")
UNITJS="$G/unit-drill-why.js"
MANI_OUT="$("$G/gatemanifest.sh" check 2>&1)"
EOF
  : > "$T/gates/mountcheck.js"; : > "$T/gates/unit-drill-why.js"; : > "$T/gates/gatemanifest.sh"
  # 25 reachable regress gates, so the soundness floor of 20 is cleared by the fixture too
  local i; for i in $(seq 1 25); do echo "// gate $i" > "$T/gates/regress/$i-fix.js"; done
  echo "require('../lib.js')"      >> "$T/gates/regress/1-fix.js"   # C4 transitive .js
  echo "require('../drive/play')"  >> "$T/gates/regress/2-fix.js"   # C4b extensionless + dir
  : > "$T/gates/lib.js"; : > "$T/gates/drive/play.js"
  : > "$T/gates/orphan-cited.js"       # C2 cited, unreachable        -> LEAK
  : > "$T/gates/orphan-uncited.js"     # C3 uncited, unreachable      -> silent
  : > "$T/gates/bare-named.js"         # C5 cited by basename only    -> LEAK
  : > "$T/gates/measure-thing.sh"      # C7 a .sh cited, unreachable  -> LEAK
  : > "$T/gates/regress/9-fix.js"
  cat > "$T/RUN-LOG.md" <<'EOF'
ran gates/regress/1-fix.js -> 12 PASS            (C1 reachable+cited, must stay silent)
evidence: gates/orphan-cited.js -> 7 checks      (C2)
evidence: bare-named.js -> 3 checks              (C5, no directory given)
evidence: gates/measure-thing.sh -> 41px         (C7)
evidence: gates/lib.js helper                    (C4, reachable by require)
evidence: gates/drive/play.js                    (C4b)
EOF
  echo "nothing cited here" > "$T/claude/stories/EMPTY.md"

  local out rc
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C0  exit 1 when the set is non-empty"            "1" "$rc"
  ck "C1  a reachable regress gate is NOT a leak"      "0" "$(grep -c 'LEAK gates/regress/1-fix.js' <<<"$out")"
  ck "C2  an unreachable cited .js IS a leak"          "1" "$(grep -c 'LEAK gates/orphan-cited.js' <<<"$out")"
  ck "C3  an unreachable UNCITED file is silent"       "0" "$(grep -c 'orphan-uncited' <<<"$out")"
  ck "C4  a file reachable via require is NOT a leak"  "0" "$(grep -c 'LEAK gates/lib.js' <<<"$out")"
  ck "C4b extensionless require resolves"             "0" "$(grep -c 'LEAK gates/drive/play.js' <<<"$out")"
  ck "C5  a bare basename citation resolves"           "1" "$(grep -c 'LEAK gates/bare-named.js' <<<"$out")"
  ck "C6  mountcheck named by path literal is clear"   "0" "$(grep -c 'LEAK gates/mountcheck.js' <<<"$out")"
  ck "C7  a cited .sh is in scope, not only .js"       "1" "$(grep -c 'LEAK gates/measure-thing.sh' <<<"$out")"
  ck "C8  the count equals the lines printed"          "3" "$(sed -n 's/^CITED-NOT-RUN *//p' <<<"$out")"
  ck "C9  every leak names a citing document and line" "3" "$(grep -c 'cited at RUN-LOG.md:' <<<"$out")"

  # C16/C17: the comment arm. Both directions, because stripping too much is as wrong as too little.
  : > "$T/gates/mentioned-only.js"
  echo "# see gates/mentioned-only.js for the argument" >> "$T/gates/gates.sh"
  echo "evidence: gates/mentioned-only.js -> 9 checks" >> "$T/RUN-LOG.md"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  ck "C16 a file named only in a COMMENT is still a leak" "1" "$(grep -c 'LEAK gates/mentioned-only.js' <<<"$out")"
  ck "C17 and a file named on a CODE line is not"         "0" "$(grep -c 'LEAK gates/gatemanifest.sh' <<<"$out")"
  rm -f "$T/gates/mentioned-only.js"
  sed -i '$d' "$T/RUN-LOG.md"

  # C32/C33: THE SPECIMEN RULE, FIRING AND SILENT. Added by #513, and the reason is a finding against
  # #513 itself. The commit that introduced the SIGPIPE-FIXTURE rule into decomment() shipped with NO
  # CONTROL FOR IT: antagonist B measured this selftest at 43 pass / 0 fail on origin/main, on the commit
  # carrying the defect AND on the commit that fixed it, so the `-e` ordering bug - which I found by
  # re-running and reading a number, not by reading the sed - had no regression arm anywhere, in the file
  # whose own section header promises "Every detector shown FIRING and SILENT, per R18". C16/C17 above
  # cover ordinary `#` comments, which main already handled; neither of them touches the marker.
  : > "$T/gates/specimen-only.sh"
  echo 'echo "  try: bash gates/specimen-only.sh --check"   # SIGPIPE-FIXTURE: a QUOTED SPECIMEN, not code' >> "$T/gates/gates.sh"
  echo "evidence: gates/specimen-only.sh -> 9 rows" >> "$T/RUN-LOG.md"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  # C32 FIRES: the path is named ONLY inside a line whose trailing comment carries the marker, in the
  # REACHABLE fixture gates.sh. The marker declares it a quoted specimen, so decomment must delete the
  # whole line, no edge may be created, and the file must remain a LEAK. THIS IS THE ORDERING TEST:
  # with the trailing-comment rule ahead of the marker delete, the marker is stripped first, the
  # specimen survives as bare code, an edge IS created, and this arm reads 0.
  ck "C32 a SIGPIPE-FIXTURE specimen creates no edge"   "1" "$(grep -c 'LEAK gates/specimen-only.sh' <<<"$out")"
  # C33 SILENT: the SAME path on the SAME line with the marker removed is an ordinary reference, so it
  # MUST create an edge and the file must stop being a leak. Without this, C32 would pass on a decomment
  # that deleted every line - the one-sided control that is worth nothing.
  sed -i 's|   # SIGPIPE-FIXTURE: a QUOTED SPECIMEN, not code||' "$T/gates/gates.sh"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  ck "C33 the same line WITHOUT the marker does"        "0" "$(grep -c 'LEAK gates/specimen-only.sh' <<<"$out")"
  rm -f "$T/gates/specimen-only.sh"
  sed -i '$d' "$T/RUN-LOG.md"

  # C34/C35: THE RAW-FILE EDGE, FIRING AND SILENT [R18, jobs/cited-not-run-closure-greps-require-off-the-
  # raw-file-so-a-commented-require-is-an-edge-2026-10-10]. closure()'s *.js arm used to grep require()
  # off the RAW file with no decomment step, so a require() mentioned only inside a `//` comment created a
  # real edge - the error ADDS reachability, turning a leak into a green. gates/regress/3-fix.js is
  # reachable (it is in the regress glob) and gates/commented-req-only.js is CITED but has no genuine
  # requirer, so it must be a LEAK on its own.
  echo "evidence: gates/commented-req-only.js -> 4 checks" >> "$T/RUN-LOG.md"
  : > "$T/gates/commented-req-only.js"
  echo "// require('../commented-req-only.js')" >> "$T/gates/regress/3-fix.js"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  # C34 FIRES: the require() exists only inside a `//` comment in a reachable file, so decomment_js must
  # strip it before the scan, no edge may be created, and the cited target must remain a LEAK. Without the
  # fix this reads 0 - the file is wrongly made reachable by a dead comment.
  ck "C34 a commented-out require creates no edge"     "1" "$(grep -c 'LEAK gates/commented-req-only.js' <<<"$out")"
  # C35 SILENT: the identical line with the comment marker removed is a genuine require(), so it MUST
  # create an edge and the file must stop being a leak. Without this, C34 would pass on a decomment_js
  # that stripped every require() line, which is the one-sided control that proves nothing.
  sed -i 's,// require(\(.*\)),require(\1),' "$T/gates/regress/3-fix.js"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  ck "C35 the same require UNcommented does"            "0" "$(grep -c 'LEAK gates/commented-req-only.js' <<<"$out")"
  sed -i '/commented-req-only/d' "$T/gates/regress/3-fix.js"
  rm -f "$T/gates/commented-req-only.js"
  sed -i '$d' "$T/RUN-LOG.md"

  # ── THE ROSTER ARM, C18-C29. Every detector FIRING and SILENT, on the same fixture tree ─────────
  # The three leaks here are gates/orphan-cited.js, gates/bare-named.js and gates/measure-thing.sh.
  # EVERY CASE BELOW PASSES CT_ROSTER, so these controls say nothing about the SHIPPED roster's
  # contents - that is section 2b's own job and the real run's ACCOUNTED line. What they test is the
  # mechanism: that an unexplained file cannot pass, that an explained one does, that an exemption
  # outliving its member fails, and that the weak ceiling and the class vocabulary both bite.
  local R="$T/roster.txt"
  full_roster(){ cat > "$R" <<'EOF'
# a comment line, which must be ignored rather than parsed as a path
gates/orphan-cited.js|ONEOFF|strong|one-shot probe, number published
gates/bare-named.js|OPERATOR|strong|run by hand
gates/measure-thing.sh|OPERATOR|strong|run by hand
EOF
  }

  full_roster
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C18 a fully accounted set exits 0 though non-empty"  "0" "$rc"
  ck "C19 and says ACCOUNTED-GREEN"                        "1" "$(grep -c '^ACCOUNTED-GREEN' <<<"$out")"
  ck "C20 the headline size is still printed when green"   "3" "$(sed -n 's/^CITED-NOT-RUN *//p' <<<"$out")"
  ck "C21 the per-class tally sums to the set"             "3" "$(sed -n 's/^ACCOUNTED  *\([0-9]*\) of.*/\1/p' <<<"$out")"

  # THE DOOR LINE, accounted-green arm: pass is the cited count the report itself printed, fail 0 (#550 round 4).
  ck "C36 the door line reads N pass / 0 fail when accounted-green" "$(sed -n 's/^cited  *\([0-9]*\) distinct.*/\1/p' <<<"$out") pass / 0 fail" "$(sed -n 's/^cited-not-run report: //p' <<<"$out")"

  # UNACCOUNTED, firing: drop one row and the same tree must refuse.
  grep -v '^gates/bare-named.js|' "$R" > "$R.tmp" && mv "$R.tmp" "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C22 one unexplained member refuses"                  "1" "$rc"
  ck "C37 and the door line carries that one as a fail"    "1" "$(sed -n 's/^cited-not-run report: [0-9]* pass \/ \([0-9]*\) fail$/\1/p' <<<"$out")"
  ck "C23 and names that file, not another"                "1" "$(grep -c '^  UNACCOUNTED gates/bare-named.js' <<<"$out")"
  ck "C24 the unaccounted count is 1, not 3"               "1" "$(sed -n 's/^UNACCOUNTED  *\([0-9]*\) of.*/\1/p' <<<"$out")"

  # STALE ROSTER, both arms: an entry for a file that is not a member, present and absent.
  full_roster
  echo 'gates/regress/1-fix.js|ONEOFF|strong|reachable, so not a member' >> "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C25 an exemption for a REACHABLE file refuses"       "1" "$rc"
  ck "C25b and is reported as RETIRE, not GONE"            "1" "$(grep -c 'STALE gates/regress/1-fix.js - RETIRE' <<<"$out")"
  full_roster
  echo 'gates/no-such-file.js|ONEOFF|strong|deleted two builds ago' >> "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C26 an exemption for a DELETED file refuses"         "1" "$rc"
  ck "C26b and is reported as GONE"                        "1" "$(grep -c 'STALE gates/no-such-file.js - GONE' <<<"$out")"

  # THE WEAK CEILING. Two weak reasons is the shipped ceiling, so two must pass and three must not.
  full_roster
  sed -i 's/^gates\/orphan-cited.js|ONEOFF|strong|/gates\/orphan-cited.js|ONEOFF|weak|/; s/^gates\/bare-named.js|OPERATOR|strong|/gates\/bare-named.js|OPERATOR|weak|/' "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C27 two weak reasons are at the ceiling and pass"    "0" "$rc"
  ck "C27b and both are named"                             "2" "$(grep -c '^  WEAK ' <<<"$out")"
  sed -i 's/^gates\/measure-thing.sh|OPERATOR|strong|/gates\/measure-thing.sh|OPERATOR|weak|/' "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C28 a third weak reason breaches the ceiling"        "1" "$rc"

  # THE CLASS VOCABULARY. A class outside the four is NOT a free pass - this is the field-name drift
  # R43 was written about, one directory to the left: a roster whose class column accepts anything
  # accounts for nothing.
  full_roster
  sed -i 's/^gates\/orphan-cited.js|ONEOFF|/gates\/orphan-cited.js|PROBABLY-FINE|/' "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C29 an unknown class counts as UNACCOUNTED"          "1" "$rc"
  ck "C29b and the message names the bad class"            "1" "$(grep -c 'PROBABLY-FINE' <<<"$out")"

  # THE STRENGTH VOCABULARY, C31-C31e (#487). The sibling of C29, one column to the right, and it was
  # unguarded until #487: `[ "$str" = "weak" ]` let any other spelling count as strong, so ONE CAPITAL
  # LETTER emptied a ceiling that may only fall. C31c is the control that stops this over-firing.
  full_roster
  sed -i 's/^gates\/orphan-cited.js|ONEOFF|strong|/gates\/orphan-cited.js|ONEOFF|Weak|/' "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C31 a mis-cased strength counts as UNACCOUNTED"      "1" "$rc"
  ck "C31b and the message names the bad strength"         "1" "$(grep -c 'is not one of strong weak' <<<"$out")"
  ck "C31b2 and it is NOT silently counted as weak"        "0" "$(grep -c '^  WEAK gates/orphan-cited.js' <<<"$out")"
  full_roster
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C31c POSITIVE: the unmodified roster still passes"   "0" "$rc"
  # AND THE REASON COLUMN, which no line of this script read before #487.
  full_roster
  sed -i 's/^gates\/orphan-cited.js|ONEOFF|strong|.*$/gates\/orphan-cited.js|ONEOFF|strong|/' "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C31d an empty reason counts as UNACCOUNTED"          "1" "$rc"
  ck "C31e and the message says nothing accounts for it"   "1" "$(grep -c 'roster reason is empty' <<<"$out")"

  # ADMIT is a worklist and must NOT decide the exit code. Both halves asserted.
  full_roster
  sed -i 's/^gates\/orphan-cited.js|ONEOFF|/gates\/orphan-cited.js|ADMIT|/' "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C30 an ADMIT member does not redden the audit"       "0" "$rc"
  ck "C30b and appears on the worklist"                    "1" "$(grep -c '^  ADMIT gates/orphan-cited.js' <<<"$out")"

  # the GREEN arm: delete the three leaks and the same tree must pass
  # C42 (#550 test-system helper A): THIS SCRIPT'S OWN ROSTER IS NOT AN EDGE. The fixture's suite reaches a gates/audit/cited-not-run.sh
  # whose roster names gates/orphan-cited.js as a DATA row - the shape the live tree took at round 4 - and the member must stay a LEAK.
  printf '%s\n' 'roster_default(){ cat <<EOF' 'gates/orphan-cited.js|ONEOFF|strong|a data row, not an invocation' 'EOF' '}' > "$T/gates/audit/cited-not-run.sh"
  cp "$T/gates/gates.sh" "$T/gates/gates.sh.c42"; echo 'CNR="$G/audit/cited-not-run.sh"' >> "$T/gates/gates.sh"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  ck "C42 a reachable cited-not-run.sh whose roster names a member does not make that member reachable" "1" "$(grep -c '^  LEAK gates/orphan-cited.js' <<<"$out")"
  # C43: and a NOEDGE pair is not followed - gates/fastgate.sh naming a contract predicate in its pin list does not make it reachable
  : > "$T/gates/audit/assert-runledger-std.js"; echo 'evidence: gates/audit/assert-runledger-std.js -> 1 row' >> "$T/RUN-LOG.md"
  echo 'FG_EXECUTES="gates/audit/assert-runledger-std.js"' > "$T/gates/fastgate.sh"; echo 'FG="$G/fastgate.sh"' >> "$T/gates/gates.sh"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"
  ck "C43 a NOEDGE pair (fastgate.sh's pin list naming a predicate) is not followed: the predicate stays a LEAK" "1" "$(grep -c '^  LEAK gates/audit/assert-runledger-std.js' <<<"$out")"
  mv "$T/gates/gates.sh.c42" "$T/gates/gates.sh"; rm -f "$T/gates/audit/cited-not-run.sh" "$T/gates/fastgate.sh" "$T/gates/audit/assert-runledger-std.js"; sed -i '/assert-runledger-std/d' "$T/RUN-LOG.md"
  # C40 (#550 test-system helper A): the cited set is the TRACKED files' - a run artefact under gates/ that a bare citation would
  # resolve to does not join it. The fixture is made a git repository for this one arm, the artefact left untracked (git add only; nothing is committed or signed).
  full_roster; ( cd "$T" && git init -q && git add -A ) >/dev/null 2>&1   # staged is tracked for ls-files; no commit is made
  local c0; c0="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1 | sed -n 's/^cited  *\([0-9]*\) .*/\1/p')"
  mkdir -p "$T/gates/.site/123"; : > "$T/gates/.site/123/transient.js"; echo "evidence: transient.js -> 1 check" >> "$T/RUN-LOG.md"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C40 an untracked run artefact under gates/, cited by bare name, does not change the cited count" "$c0" "$(sed -n 's/^cited  *\([0-9]*\) .*/\1/p' <<<"$out")"
  ck "C40b and is not a LEAK" "0" "$(grep -c 'LEAK gates/.site' <<<"$out")"
  # C40c/C40d (#550 test-system helper A, checker seat 2's GAP): the same for a FULL-PATH citation of an untracked run artefact
  mkdir -p "$T/gates/.trial"; : > "$T/gates/.trial/t9.js"; echo "evidence: gates/.trial/t9.js -> 1 check" >> "$T/RUN-LOG.md"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C40c an untracked run artefact cited by its FULL path does not change the cited count" "$c0" "$(sed -n 's/^cited  *\([0-9]*\) .*/\1/p' <<<"$out")"
  ck "C40d and is not a LEAK" "0" "$(grep -c 'LEAK gates/.trial' <<<"$out")"
  # C40e the other side: a TRACKED file cited by its full path still counts (git add makes it tracked)
  ( cd "$T" && git add gates/.trial/t9.js ) >/dev/null 2>&1
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"
  ck "C40e once tracked, the same full-path citation counts and is a LEAK" "1" "$(grep -c '^  LEAK gates/.trial/t9.js' <<<"$out")"
  rm -rf "$T/gates/.trial"; sed -i '/t9.js/d' "$T/RUN-LOG.md"
  rm -rf "$T/gates/.site" "$T/.git"; sed -i '/transient.js/d' "$T/RUN-LOG.md"
  rm -f "$T/gates/orphan-cited.js" "$T/gates/bare-named.js" "$T/gates/measure-thing.sh"
  # C41 (#550 test-system helper A): an EMPTY set with roster rows is not green - every row is stale. (C10 below takes the empty roster.)
  full_roster
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C41 an empty cited-and-unreachable set with a non-empty roster refuses: 1" "1" "$rc"
  ck "C41b and is not reported GREEN, and names the stale rows" "0 1" "$(grep -c '^GREEN' <<<"$out") $(grep -c '^  STALE gates/orphan-cited.js' <<<"$out")"
  : > "$R"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" CT_ROSTER="$R" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C10 exit 0 once nothing is cited-and-unreachable" "0" "$rc"
  ck "C11 and it says so"                               "1" "$(grep -c '^GREEN' <<<"$out")"
  ck "C38 the empty-set green prints the door line with 0 fail" "1" "$(grep -cE '^cited-not-run report: [1-9][0-9]* pass / 0 fail$' <<<"$out")"

  # the UNSOUND arm. Both guards must fire: this is the control my own sibling script lacked on its
  # first real run, and a green printed over an empty derivation is the worst output this file could have.
  mv "$T/gates/gates.sh" "$T/gates/gates.sh.off"
  out="$(CT_ROOT="$T" CT_RECORDS="RUN-LOG.md" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C12 exit 2 when the suite cannot be derived"     "2" "$rc"
  ck "C13 and it is not reported as green"             "0" "$(grep -c '^GREEN' <<<"$out")"
  ck "C39 and prints NO door line, so the door refuses it" "0" "$(grep -c '^cited-not-run report:' <<<"$out")"
  mv "$T/gates/gates.sh.off" "$T/gates/gates.sh"
  echo "no file names here" > "$T/EMPTY-REC.md"
  out="$(CT_ROOT="$T" CT_RECORDS="EMPTY-REC.md" bash "$SELF/cited-not-run.sh" 2>&1)"; rc=$?
  ck "C14 exit 2 when no citation is found at all"     "2" "$rc"
  ck "C15 and the reason names the citation scan"      "1" "$(grep -c 'no file under gates/ is cited' <<<"$out")"

  echo "cited-not-run selftest: $pass pass / $fail fail"
  [ "$fail" -eq 0 ]
}

case "${1:-}" in
  --selftest|selftest) selftest;;
  *) main_report;;
esac
