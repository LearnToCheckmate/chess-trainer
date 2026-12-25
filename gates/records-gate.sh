#!/usr/bin/env bash
# gates/records-gate.sh "<base-sha>" "<head-sha>"   -> the RATCHETED RECORDS check, as its own door.
#
# WHY THIS FILE EXISTS, AND IT IS KUNAL'S DECISION AND NOT THIS LANE'S IDEA.
# jobs/build-one-door-for-every-non-gate-check-2026-10-10, theDECISION: he answered one-door on the Desk at
# 12:49am ET on 2026-10-10, question q-only-a-browser-gate-can-refuse-a-push-which-door-do-we-widen-2026-10-10,
# choosing it over coverage-ratchet and contracts-become-code. That job's theFIX part (1) reads, verbatim:
# "Extract the binary-and-ratchet check block that already exists inside gates/fastgate.sh into a standalone
# gates/records-gate.sh, so it has an identity and a caller rather than living inside the fast tier."
# THE CAUSE IT ANSWERS, in that job's own measurement: five executable audit instruments sit in gates/audit/ on
# main and a grep for anything that calls them returns ONE hit, which is a classification string inside
# gates/fastgate.sh and not a call. 140 of the 682 open jobs trace to the fact that a check which is not a
# browser gate has no landable home, because gates/verify-log.sh pins an accepted green log to the
# manifest-required gate count plus one, so a new gates.sh section invalidates every archived green.
#
# WHAT THIS CHANGE IS, AND MORE IMPORTANTLY WHAT IT IS NOT. It is part (1) of four, and NOTHING ELSE.
#   DONE HERE:     the block has a file, a name, an exit code, a usage line, its own --selftest, and one caller.
#   NOT DONE HERE: part (2)'s second half - the FULL-SUITE path calling this after gates/gates.sh finishes.
#                  [DONE SINCE, #550: gates/gates.sh's records_door calls this door, both `<merge-base> <HEAD>` and
#                  `--harnesses`, after the assertion-count ratchet, and withholds the green verdict on any exit but 0.]
#   NOT DONE HERE: part (3) - "CONVERT ITS RATCHETS TO BINARIES so a standing breach blocks instead of being
#                  grandfathered". That changes what the push bar REFUSES. It is the riskiest clause in that job,
#                  this lane holds no pen and cannot run the 83-minute suite to see what it breaks, and the job's
#                  own control (a) calls it "the one most likely to be quietly skipped". It is skipped LOUDLY:
#                  declared in the receipt before the work, declared again in the outcome, and declared here.
#   NOT DONE HERE: part (4)'s population with gates/verify-log.sh --citations-selftest, gates/verify-log-selftest.sh,
#                  gates/audit/cited-not-run.sh, gates/audit/verify-patch-set.sh and a gates/held.sh --selftest
#                  that does not yet exist. Four of those five are other lanes' artefacts under R44.
#                  [DONE IN PART SINCE, #550: `--harnesses` runs verify-log-selftest.sh (and held/buildnum) under a count
#                  ratchet, and `--checks` (gates/door-checks.sh) runs the --selftest of verify-log --citations, of
#                  cited-not-run.sh and of verify-patch-set.sh, and since b73a170 cited-not-run.sh's REPORT too (its roster
#                  accounts for all 48 cited files), and since #550 round 5 verify-log --citations itself, the fifth check,
#                  once the register was repaired to exit 0; door-checks.sh's header has the figures and the decisions.]
#
# SO THE WHOLE DISCIPLINE OF THIS COMMIT IS THAT IT CHANGES NO BEHAVIOUR, AND THAT IS A MEASUREMENT RATHER THAN
# AN INTENTION. The body below is the block from gates/fastgate.sh lines 302-493 at origin/main b3767c4, moved
# by `sed -n '302,493p'` and not retyped, so no transcription error is possible; every message string, every
# refusal, every `continue` and the literal "FAST GATE REFUSED" prefix are byte-identical, because every
# consumer in this project greps for strings and a reworded refusal is a silently broken reader. The proof is in
# the payload's own measurement, NOT a --selftest arm, and that is said rather than implied: fastgate.sh's stdout
# and its log are compared BEFORE and AFTER the extraction over the same commit pairs and must be byte-identical,
# which needs BOTH versions of fastgate.sh and so cannot live inside this file. The figures are on
# patches/proc-lane3-art-gates-records-gate-sh-2026-10-10 and in claude/PROCESS-LOG.md.
#
# HOW IT IS CALLED, AND WHY THE EXIT CODES ARE WHAT THEY ARE.
#   0  every ratcheted record was appended to or grown. The per-file lines are on stdout.
#   1  a ratcheted record was CHANGED. This is the refusal, and it is the same exit 1 fastgate.sh took inline.
#   2  USAGE - this door was called wrongly (missing argument, unresolvable ref, no repository). Deliberately
#      NOT 0 and deliberately NOT 1: a door that cannot tell "I checked and it is fine" from "I could not run"
#      is the vacuity trap CLAUDE.md records eleven times, and reporting a missing denominator rather than
#      crediting it is that file's own rule. fastgate.sh treats 2 as a refusal, because a records tier that
#      proceeds when its ratchet could not run is the shape this block exists to prevent.
#
# IT RESOLVES ITS OWN ROOT FROM ITS OWN LOCATION, AND THAT IS NOT A STYLE CHOICE [CLAUDE.md, #493, R18].
# gates.sh:1351 derives the suite directory and the repository root from `dirname "$0"`, and CLAUDE.md records what
# that cost: a prescription to copy the suite script to a scratch directory "does not merely fail to help, it
# cannot be followed", because the copy then resolves ROOT to the scratch directory's parent and finds no app.js.
# This file does the same thing deliberately, so `bash gates/records-gate.sh` works from any cwd and a copy
# placed beside its siblings inside gates/ still resolves correctly.

set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(dirname "$HERE")"; G="$ROOT/gates"

say(){ echo "$*"; }

# ── LOG IS /dev/null HERE, AND IT IS A FIX FOR A REAL BUG THIS FILE'S OWN CONTROLS FOUND. ───────────────────
# The moved body prints its refusal detail with `printf ... | sed ... | tee -a "$LOG"`, because inside
# fastgate.sh $LOG is that run's own log file. Standalone there is no such variable, and `set -u` therefore made
# the ONE LINE THAT NAMES WHICH RECORD WAS CHANGED die with "LOG: unbound variable" - while the exit code stayed
# a correct 1 and the surrounding refusal paragraph still printed. MEASURED, not reasoned: the first run of
# C1, C2 and C3 gave rc=1 three times out of three and their string arms all FAILED, which is the right way
# round and is why they are string arms and not rc arms alone. An exit code that is right for the wrong reason
# is CLAUDE.md's "a wrong reason that reaches the right verdict is a trap, not a check", and a refusal that
# cannot say WHICH file changed transfers the whole investigation to its reader.
# /dev/null rather than deleting the `tee`: the body is moved and not retyped, so its bytes stay the body's.
LOG=/dev/null

usage(){
  echo "usage: gates/records-gate.sh <base-sha> <head-sha>"
  echo "       gates/records-gate.sh --entries     # print the ratcheted entry list, one 'MODE<tab>path' per line"
  echo "       gates/records-gate.sh --selftest    # the controls, as a command rather than a paragraph"
  echo "       gates/records-gate.sh --harnesses [--write|--selftest]   # held/verify-log/buildnum selftests under a case-count ratchet (#550)"
  echo "       gates/records-gate.sh --checks [--selftest|--list]   # part (4)'s first population: citations/cited-not-run/verify-patch-set selftests and the cited-not-run report (#550)"
  echo "       gates/records-gate.sh --binaries   # part (3): the formerly-ratcheted checks as binaries - any standing breach refuses (#550)"
  echo "       gates/records-gate.sh --nolog <suite log>   # the landing door: nolog=0 and every gate on disk in a FULL suite's own log (batch 18 QA17), or in a combined log (QA49)"
  echo "exit 0 = every ratcheted record grew or was untouched; 1 = one was CHANGED; 2 = this door could not run."
}

entries_live(){
  # Printed from the SAME two variables the loop below reads, so the list and the executable cannot drift.
  # This is why --entries exists rather than a second hand-written copy: CLAUDE.md records the cost of a second
  # list twelve times over, most recently as "a second list is the defect, whatever its patterns say" (#490).
  local f
  for f in $RATCHET_APPENDONLY; do printf 'appendonly\t%s\n' "$f"; done
  for f in $RATCHET_NOSHRINK;  do printf 'noshrink\t%s\n'  "$f"; done
}

entries_ratchet(){
  # Returns 0 when every baseline entry is still live with its baseline MODE, 1 otherwise, naming what is gone.
  # THE MEMBERSHIP TEST IS IN-SHELL, WITH NO PIPELINE [#527]. It was
  #   printf '%s' "$live" | grep -qxF "$(printf '%s\t%s' "$mode" "$path")" || gone=...
  # under `set -uo pipefail` (:54), and that pipeline's status decided control flow through the `||` on its
  # continuation line. The list is 244 bytes, far under the 64 KiB pipe buffer, and it STILL took SIGPIPE: bash's
  # printf in a pipeline subshell writes such a string in pieces (strace: nine lines in six or seven write() calls, four readings),
  # so `grep -q` can match an early line and exit between two writes, the next write raises SIGPIPE, the
  # pipeline answers 141 and a live entry reads as gone. MEASURED by the orchestrator on Tue 20 Oct 2026 under
  # three CPU burners and one disk writer on a 2 core machine: the exact construct missed 2 of 36,000 tests
  # (both rc 141, on the 4th and 7th entries), and in a 20 run loop of `gates/fastgate-drive.sh fixed` on main
  # 366428f it surfaced once as a false RED of the POSITIVE case H23, "RECORDS GATE REFUSED - the entry list
  # LOST a required check", which gates/gates.sh's unit block turns into a red suite. A small payload is
  # therefore NOT a protection against this class. A quoted `case` pattern is a literal whole-line test done by
  # bash itself: no fork, no pipe, nothing that can be killed or starved, which is the form
  # gates/fastgate-drive.sh's expect() already uses for the same reason.
  local e mode path live want gone=""
  live="$(entries_live)"
  for e in $RECORDS_BASELINE; do
    mode="${e%%:*}"; path="${e#*:}"
    want="$mode"$'\t'"$path"
    case $'\n'"$live"$'\n' in
      *$'\n'"$want"$'\n'*) : ;;
      *) gone="$gone    $path: required as $mode by RECORDS_BASELINE and NOT in the live list.\n" ;;
    esac
  done
  if [ -n "$gone" ]; then
    say "RECORDS GATE REFUSED - the entry list LOST a required check, which is how a door gets quietly emptied:"
    printf '%b' "$gone"
    say "A check leaves this door only in a commit that says why, and only by editing RECORDS_BASELINE with it."
    return 1
  fi
  return 0
}

# -- PART (3): THE RATCHETS AS BINARIES [#550 helper A round 6; jobs/build-one-door-for-every-non-gate-check-2026-10-10
# theFIX part (3), "CONVERT ITS RATCHETS TO BINARIES so a standing breach blocks instead of being grandfathered"].
# gates/fastgate.sh's `ratchet "records"` runs gates/verify-log.sh --citations at base AND head and refuses only when
# head is WORSE, so a breach already on main passes every fast commit for ever. `--binaries` runs the same check on
# the tree as a BINARY - any breach refuses - through gates/door-checks.sh --only, so the command line has ONE home
# (door-checks' CHECKS) and this file names only WHICH rows the binary set holds.
# STATE OF THIS PIECE: gates/fastgate.sh calls this mode in place of its records ratchet since #550 helper A's next
# piece (`binary "records" ... --binaries`), and fastgate-drive.sh H28 and H55 assert the binary verdicts - H55a,
# which asserted the grandfathering itself, now asserts that a standing breach refuses. control-audit.js is NOT in the binary set: on 2f1d50e it reads RED with uncovered=97, so as a
# binary it would refuse every fast commit, and turning that green is entry two (the coverage ratchet), not this.
# THE PART OF IT THAT CAN BE A BINARY NOW IS ONE [#550 test-system helper A]: the gates the audit reads COVERED or PARTIAL are
# named in gates/control-covered-floor.tsv and gates/audit/control-floor.sh refuses any of them that falls, whatever the base
# had - so neither a SWAP (one gate loses cover while another gains it, every count unchanged) nor a loss landed outside the
# fast tier is grandfathered. It is a row of gates/door-checks.sh (`control-floor`, and its selftest), so it runs in --checks
# on the full-suite path, and SINCE #550 test-system helper A's next piece it is in RECORDS_BINARIES too, so the fast tier
# runs it as a binary beside the ratchet (gates/audit/control-floor.sh joined fastgate.sh's FG_EXECUTES with it; fastgate-drive
# H70 is the pin, H71 a records-only floor row for an uncovered gate refused as `records: RED`). The ratchet stays for the rest.
# contract-asserts joined at #550 test-system helper A (entry three on the fast tier): door-checks' contract-asserts row, so a
# breach of an in-force clause in gates/contract-asserts.tsv refuses here as `records: RED` (fastgate-drive H72 pin, H73 breach).
# control-zero joined at #554 B2 item 65: door-checks' control-zero row (the control audit's four zero counts - none, unparsable,
# dirty, nored - as a binary), so a fast commit that adds a gate with no CONTROL-RECORD, an unreadable record line or a red=0-only
# record refuses here as `records: RED` (fastgate-drive H78 pins the file; H79 is a base carrying an unparsable CONTROL-RECORD line in an unfloored gate under an innocuous records-only commit).
RECORDS_BINARIES="citations control-floor contract-asserts control-zero"
BINARIES_BASELINE="citations control-floor contract-asserts control-zero"   # never-delete, control (e): a name leaves only in a commit that edits this line too
binaries(){
  local want live; live="$(bash "$HERE/door-checks.sh" --list 2>/dev/null | cut -d'|' -f1)"
  [ -n "$RECORDS_BINARIES" ] || { say "RECORDS BINARIES COULD NOT RUN - the binary set is empty, which is not a clearance"; return 2; }
  for want in $BINARIES_BASELINE; do
    case " $RECORDS_BINARIES " in *" $want "*) : ;;
      *) say "RECORDS BINARIES REFUSED - '$want' is required by BINARIES_BASELINE and is not in RECORDS_BINARIES: the door was emptied"; return 1 ;; esac
  done
  for want in $RECORDS_BINARIES; do
    case $'\n'"$live"$'\n' in *$'\n'"$want"$'\n'*) : ;;
      *) say "RECORDS BINARIES COULD NOT RUN - '$want' is not a row of gates/door-checks.sh --list"; return 2 ;; esac
  done
  bash "$HERE/door-checks.sh" --only "${RECORDS_BINARIES// /,}"
}

# -- THE LANDING DOOR'S NOLOG BINARY [batch 18 QA17, #557; jobs/build-one-door-for-every-non-gate-check-2026-10-10, the
# orchestratorRuling_2026_12_16: "nolog is not a refusal at build time, because a gate added in a batch cannot be in a suite log
# before that batch's suite runs. It is a binary at the landing door: before the push every gate the push carries must appear in
# the authorising suite log, so nolog must be 0 there."]. `--nolog <suite log>` is called by gates/gates.sh's records_door at the
# end of a FULL suite only, over the log that suite has just written (a subset and a CT_PART part exit before the door, and
# control-audit.js --suite-log refuses their logs as well). It refuses (1) when control-audit reads nolog > 0 over that log, or
# when any gate on disk has no result in it at all (its NOT-IN-SUITE-LOG line, which also counts a gate that never ran and whose
# verdict is a higher one than NO-LOG). A gate legitimately not run is not on disk: a retired gate's file is deleted (its manifest
# row stays) and a known-absent gate has none, and control-audit enumerates the files in gates/regress/ - the same glob the full
# suite runs. Exit 2, never a clearance, when no log was given, the audit refused the log or could not decide (a shallow clone),
# or either count is missing from its output. NOT at build time and NOT on the fast tier: gates/fastgate.sh keeps its ratchet.
# THE OTHER LOG A LANDING CAN REST ON [batch 18 QA49, #557]: gates/rerun-after-red.js verify (gates/verify-log.sh --combined) makes the
# same call over a combined log, a red full suite joined with the rerun after it, which nothing asked this question until then.
# CT_CA_SCRIPT overrides the audit script (the selftest uses it).
nolog_door(){ # nolog_door <suite log>
  local log="${1:-}" ca="${CT_CA_SCRIPT:-$HERE/control-audit.js}" out rc line v miss mn
  if [ -z "$log" ]; then say "NOLOG DOOR COULD NOT RUN - no suite log given, so no log says which gates ran"; return 2; fi
  if [ ! -f "$log" ]; then say "NOLOG DOOR COULD NOT RUN - the suite log $log is absent"; return 2; fi
  out="$(cd "$ROOT" && node "$ca" --suite-log "$log" 2>&1)"; rc=$?
  case "$rc" in
    0|1) : ;;   # 1 is the audit RED on its other counts (uncovered, assertionsmoved, ...), which are not this check's verdict
    3) say "NOLOG DOOR COULD NOT RUN - the control audit is UNDECIDED (exit 3: a shallow clone); run git fetch --unshallow"; return 2 ;;
    *) say "NOLOG DOOR COULD NOT RUN - the control audit exited $rc over $log:"; printf '%s\n' "$out" | grep -E '^control-audit:' | sed 's/^/    /'; return 2 ;;
  esac
  line="$(printf '%s\n' "$out" | grep -E '^CONTROL-AUDIT RATCHET: ' | tail -1)"
  v="$(printf '%s\n' "$line" | grep -oE '(^| )nolog=[0-9]+' | tail -1 | cut -d= -f2)"
  if [ -z "$v" ]; then say "NOLOG DOOR COULD NOT RUN - the control audit printed no nolog= count (exit $rc)"; return 2; fi
  miss="$(printf '%s\n' "$out" | grep -E '^NOT-IN-SUITE-LOG  [0-9]+ ' | tail -1)"
  mn="$(printf '%s\n' "$miss" | awk '{print $2}')"
  if [ -z "$mn" ]; then say "NOLOG DOOR COULD NOT RUN - the control audit printed no NOT-IN-SUITE-LOG line (exit $rc)"; return 2; fi
  if [ "$v" -eq 0 ] && [ "$mn" -eq 0 ]; then
    say "NOLOG DOOR OK - nolog=0 and every gate on disk has a result in $log"; return 0; fi
  say "NOLOG DOOR REFUSED - every gate the push carries must appear in the authorising suite log, and over $log:"
  if [ "$v" -gt 0 ]; then
    say "    nolog=$v: gate(s) whose control records the log cannot check, because the log has no green result for them:"
    printf '%s\n' "$out" | awk '/^--- NO-LOG \(/{f=1;next} /^--- /{f=0} f && /^  [^ ]/{l=$0; sub(/^  /,"",l); sub(/ *not in log.*$/,"",l); print "      " l}'   # a name of 24+ characters runs into 'not in log' (padEnd)
  fi
  [ "$mn" -gt 0 ] && say "    $miss"
  return 1
}

case "${1:-}" in
  --nolog)     shift; nolog_door "$@"; exit $? ;;                     # batch 18 QA17: the landing door's nolog binary (gates.sh records_door, full suite only)
  --harnesses) shift; exec bash "$HERE/harness-counts.sh" "$@" ;;   # #550 item (104): part (4)'s three push-check harnesses under a case-count ratchet
  --checks)    shift; exec bash "$HERE/door-checks.sh" "$@" ;;
  --binaries)  binaries; exit $? ;;                                  # #550 helper A round 6: part (3), ratchets as binaries      # #550: part (4)'s first population - checks that must exit clean
  --entries)  : ;;                       # handled after the lists are defined, below
  --selftest) : ;;
  -h|--help)  usage; exit 0 ;;
  "")         usage; exit 2 ;;
esac

# ── THE ARGUMENTS, VALIDATED IN THEIR OWN REFUSALS AND NEVER AS A CONJUNCT. ─────────────────────────────────
# Each of these is a DENOMINATOR for everything below it, and CLAUDE.md's rule is that a missing denominator is
# reported and never credited. Exit 2, not 1 and not 0: see the header on why a door must distinguish "I ran and
# it is fine" from "I could not run".
MODE_RUN=yes
case "${1:-}" in --entries|--selftest) MODE_RUN=no ;; esac

if [ "$MODE_RUN" = yes ]; then
  if [ ! -d "$ROOT/.git" ] && [ ! -f "$ROOT/.git" ]; then
    say "RECORDS GATE COULD NOT RUN - $ROOT is not a git repository (no .git file or directory)."
    say "Both shapes are tested, because a `git worktree add` tree's .git is a FILE and this project's own"
    say "payload auditor skipped its most important check for two days on exactly that [jobs/gates-audit-"
    say "verify-parked-patch-sh-c3-skips-silently-when-the-repo-dir-is-a-git-worktree-2026-10-08]."
    exit 2
  fi
  GIT="git -C $ROOT --git-dir=$ROOT/.git --work-tree=$ROOT"
  if [ -z "${2:-}" ]; then say "RECORDS GATE COULD NOT RUN - no HEAD sha given."; usage; exit 2; fi
  BASEFULL="$($GIT rev-parse --quiet --verify "$1^{commit}" 2>/dev/null || true)"
  HEAD="$($GIT rev-parse --quiet --verify "$2^{commit}" 2>/dev/null || true)"
  if [ -z "$BASEFULL" ]; then say "RECORDS GATE COULD NOT RUN - the base ref '$1' does not resolve to a commit here."; exit 2; fi
  if [ -z "$HEAD" ];     then say "RECORDS GATE COULD NOT RUN - the head ref '$2' does not resolve to a commit here."; exit 2; fi
  if [ "$BASEFULL" = "$HEAD" ]; then
    say "RECORDS GATE COULD NOT RUN - base and head are the SAME commit ($BASEFULL), so every comparison below"
    say "would pass over nothing. That is the empty-denominator trap, reported rather than credited."
    exit 2
  fi
fi

# ── RATCHETED RECORDS. THREE CONDITIONS, REPORTED SEPARATELY, OVER THE FILES A RECORDS COMMIT MAY TOUCH. ─────
# WHAT THIS BLOCK IS FOR. A records-only commit may reach main in about seven seconds. So for every file that
# classify() calls RECORDS and that something in this project RELIES ON, "records-only" has to mean APPENDED TO
# or GROWN, never REWRITTEN. The 84 minutes this tier removes were the only thing that incidentally made
# destroying a record expensive, and fastgate.sh already accepted that argument once for the gate logs.
#
# ITS HISTORY IN THREE STEPS, KEPT IN FULL BECAUSE THE WRONG INVARIANT SHIPPED TWICE AND EACH REASON IS USEFUL.
# (1) #490 shipped a `wc -l` SHRANK test over the two guard registers. The threat is not emptying but DISARMING:
#     both #490 antagonists reproduced prefixing one "-" to a row's bundleMd5, which CLEARS that row
#     (verify-log.sh and held.sh treat a leading "-" as cleared) with ZERO lines removed, taking held.sh's live
#     count 9 -> 0 and `buildnum.sh check 490` from ISSUED/exit 1 to free/exit 0 on a FAST GATE GREEN.
# (2) #490 then put both registers in classify()'s FORCE arm and kept this block as a second line of defence
#     that, with those paths forced, "normally cannot fire" - correct, and the registers stayed safe.
# (3) #509 MEASURED THE PRICE OF ITS OWN FIX AND PAID A DIFFERENT ONE. Moving root-level *.md to RECORDS
#     un-forces EIGHT files, five of which CLAUDE.md's own truth table names as this project's record -
#     CLAUDE.md itself, HANDOFF.md, RUN-LOG.md, DECISIONS-LOG.md, and FEEDBACK-INBOX.md, which CLAUDE.md
#     declares "Append-only; never reword an entry". MEASURED by extracting classify() from both trees and
#     running it over all 539 tracked paths: exactly TEN paths change FORCE -> RECORDS, and before this block
#     was written EIGHT of them had no ratchet of any kind, in the same commit that built one for the other two.
#     BOTH of #509's blind antagonists found that independently, from different doors, and both prescribed this.
#
# THE THREE CONDITIONS, AND THEY ARE THREE RATHER THAN ONE CONJUNCT ON PURPOSE. prompts/common's rule is that
# halves which cannot fail independently read as two checks while being one. These fail independently and the
# log names which fired.
#   TEXT        the head blob carries no NUL and no C0 control byte but tab, newline and carriage return.
#   NOSHRINK    the line count a consumer actually sees may not fall.
#   APPENDONLY  for the listed files only: every byte present at BASE is byte-identical at HEAD.
#
# WHY TEXT EXISTS, AND IT IS THE ONE CONDITION NO AMOUNT OF BYTE COMPARISON CAN REPLACE. #509's antagonist B
# found that the ratchet's notion of "append" is BYTES while every consumer's is LINES SURVIVING grep, and GNU
# grep switches to binary mode on a NUL anywhere in the file and suppresses the matching lines. A single NUL
# appended after the final newline satisfies NOSHRINK and APPENDONLY PERFECTLY. Reproduced by B end to end and
# then by this build on its own instrument: one 0x00 byte takes held-trees.tsv from 12 live rows to 0 with grep
# printing "binary file matches", `held.sh check <a held md5>` from exit 1 to exit 0, and
# `buildnum.sh stampable 509` from exit 1 to exit 0 - which is the predicate gates/build.sh consults to refuse
# build-number reuse, so a second run could stamp #509 over a different tree. That is the #416 defect the
# register exists to make impossible. CLAUDE.md already records this grep-goes-binary trap from #419, where a
# corrupt log was refused for "carries no footer" when the footer was there and grep had gone binary on a NUL -
# "a wrong reason that reaches the right verdict is a trap, not a check". It arrived here at the instrument.
# THE TEST IS CONTROL BYTES AND DELIBERATELY NOT PRINTABLE-ASCII: CLAUDE.md carries 36 non-ASCII bytes and this
# script carries 1263, so an ASCII test would refuse the tree it is meant to protect. Measured at 38a8a25: all
# of these files carry ZERO bytes outside tab/newline/CR/0x20-0xff, so the condition is satisfied by every one.
# AND KNOW ITS HONEST LIMIT, because both of #509's antagonists swept it independently and agreed. Each appended
# all 256 byte values in turn and counted the rows a consumer's grep+awk pipeline still yields: EXACTLY ONE BYTE
# OF 256 SUPPRESSES LINES, 0x00, under LC_ALL=C and LC_ALL=C.utf8 alike. A lone 0xFF or a truncated multibyte
# sequence prints its lines normally and emits "binary file matches" to STDERR ONLY, so antagonist A's own
# encoding-error hypothesis was measured FALSE and withdrawn before it could cost a wrong fix. So this arm does
# close the grep class ON THIS TOOLCHAIN - and that is a property of grep 3.11 plus a non-UTF-8 default locale,
# NOT a property of the invariant, and nothing in this repository pins either. IT IS A BYTE-CLASS GUARD THAT
# HAPPENS TO COVER THE ONE BYTE grep CARES ABOUT, and it is NOT a semantic guard: a line can be destroyed by
# bytes that are all printable, which is what the CLAUDE.md arm in classify() and the line-boundary check below
# exist for. The condition that would catch the whole shape is the consumer's OWN row count - grep+awk over the
# head blob must equal the base plus the appended rows - and that is on
# jobs/the-guard-registers-cannot-leave-force-until-the-ratchet-speaks-the-consumers-language-2026-10-10.
#
# AND NOTE WHAT #509 DID *NOT* DO ON THE STRENGTH OF THIS BLOCK. It did NOT move gates/held-trees.tsv or
# gates/build-numbers.tsv out of classify()'s FORCE arm. It tried, its antagonists showed the ratchet is not
# sufficient for them, and the move was withdrawn - see the note in classify(). They are ratcheted here anyway,
# as #490 intended, as a second line of defence that normally cannot fire.
RATCHET_APPENDONLY="gates/held-trees.tsv gates/build-numbers.tsv FEEDBACK-INBOX.md DECISIONS-LOG.md gates/names-out.tsv"
FROZEN_RE='\.(log|tsv)$'   # the archived artefacts under claude/agents/gatelogs/ that are never edited (see FROZEN below); README.md is not one

# ── THE REGISTERS WHOSE OWN HEADER PRESCRIBES A DASH-CLEAR [#544, item (18+1);
# jobs/the-append-only-ratchet-refuses-the-dash-clear-that-the-held-register-s-own-header-prescribes-2026-10-21].
# THE CONTRADICTION THIS RESOLVES WAS QUOTABLE FROM FOUR FILES, which is what made it a rule-against-rule
# finding rather than a bug in one script. gates/held-trees.tsv:40-42 is the register's own instruction - do NOT
# delete a row, change the first field to a `-` prefix and append to the reason why it was cleared, "the history
# is the useful part". gates/held.sh's match_rows and live_rows both filter on field 1 not beginning with a dash.
# gates/verify-log.sh skips a row whose key begins with a dash, citing that header. And main already carries a
# dash-cleared row. So three consumers and the file's own header sanction the clear while THIS door forbade it.
# MEASURED, not argued: `records-gate.sh 6010294 894f583` exited 1 on the #529 pair that performed the clear, and
# so did TWO PAIRS ALREADY ON MAIN - de34e05 (#499) and 7353e67 (#492) - with the identical PREFIX message. A
# landed, twice-precedented class of main commit failed this door.
# WHAT IS SANCTIONED, AND THE JOB ASKED FOR THIS DECISION EXPLICITLY. A base row may differ at head only by:
# field 1 gaining a leading dash, AND appends to the PROSE fields (6 onward). Fields 2 to 5 are the KEYS - the
# sha, the build number, the timestamp and the runId - and a clear may not touch them. APPENDING to the reason is
# sanctioned because the header prescribes it in terms ("append to the reason why it was cleared"); REWRITING a
# field is NOT, because the header does not say that and the history is the whole point of keeping the row.
# MEASURED AGAINST THE THREE REAL TRANSITIONS the job names, line-wise rather than by byte prefix: 894f583 is
# three dash-clears each with a field-6 APPEND plus three appended rows; 7353e67 is one dash-clear with a
# field-7 APPEND; and de34e05 is an IN-PLACE APPEND TO FIELDS 2 AND 6 OF A ROW THAT WAS NEVER CLEARED, which
# this rule still refuses - and the job asks for exactly that ("a pair that rewrites a row's reason prose
# without clearing it must still exit 1").
# WHY THE FALLBACK IS LINE-WISE AND NOT A SECOND BYTE TEST: a dash-clear GROWS the row, so every byte after it
# shifts and the base-length prefix of head cuts mid-line. Measured on 894f583: the base's 84 lines against 83
# in head's base-length prefix, with the last one truncated to 6 fields of 7 - an artefact that reads exactly
# like a row having lost a field. A byte comparison cannot express this rule at all.
# build-numbers.tsv is NOT in this set and must not be: its own header calls it append-only by design and says a
# bad row cannot be deleted, only superseded, so it has no clear procedure for this arm to honour.
RATCHET_CLEARPREFIX="gates/held-trees.tsv"
RATCHET_NOSHRINK="RUN-LOG.md HANDOFF.md README.md chess-trainer-backlog.md feedback-inbox.md"
# CLAUDE.md IS DELIBERATELY NOT IN EITHER LIST: classify() FORCES it outright (see the arm below), which is
# strictly stronger than any ratchet here, so listing it would be dead code that reads like protection.
# APPENDONLY is for the files whose OLD ROWS ARE EVIDENCE and are never rewritten: the two guard registers, and
# the two records CLAUDE.md and DECISIONS-LOG.md's own line 6 declare append-only. NOSHRINK is the correct
# weaker guard for the rest, because CLAUDE.md, RUN-LOG.md and HANDOFF.md ARE legitimately edited in place
# every run and a byte prefix would refuse every honest close-out. Getting that split wrong in either direction
# is the whole difficulty: too strong and the tier is unusable, too weak and the record is disposable.


# ── THE ENTRY LIST, AND THE RATCHET OVER THE LIST ITSELF. ───────────────────────────────────────────────────
# jobs/build-one-door-for-every-non-gate-check-2026-10-10, control (e): "removing a check from records-gate.sh
# must itself be caught, so the door cannot be quietly emptied - the same never-delete ratchet the gate manifest
# already implements". That control is about this file and costs nothing while the file is being written, so it
# is in part (1) rather than deferred with the rest. The MECHANISM is deliberately the gate manifest's and not a
# new one: a committed baseline of required entries, and a check that the live list is a SUPERSET of it.
# IT IS A SUPERSET AND NOT AN EQUALITY ON PURPOSE. gates/gatemanifest.sh's own split is the precedent and
# CLAUDE.md states the reason in terms: missing is HARD and unlisted is SOFT, "because a build that adds a gate
# must be able to run it - a guard that fires on the normal case gets switched off". Adding an entry is the
# normal case here too, and it is what part (4) will do.
RECORDS_BASELINE="appendonly:gates/held-trees.tsv appendonly:gates/build-numbers.tsv appendonly:FEEDBACK-INBOX.md appendonly:DECISIONS-LOG.md appendonly:gates/names-out.tsv noshrink:RUN-LOG.md noshrink:HANDOFF.md noshrink:README.md noshrink:chess-trainer-backlog.md noshrink:feedback-inbox.md"

# ── THE CONSUMERS' OWN ROW COUNTS. DEFINED HERE, ABOVE selftest(), AND NOT BESIDE THE LOOP THAT USES THEM. ─────
# The PARSE STABILITY arm in the file loop further down calls this, and its header sits above that loop. The function
# lives here because `--selftest` exits before execution reaches that side of the file, so a definition down there
# does not exist yet when C12 (the byte sweep) calls it, and a second copy of a consumer's pipeline would be the very
# defect this arm exists to catch. The two pipelines are COPIED from gates/held.sh (live_rows) and gates/buildnum.sh
# (rows), not re-derived, so a change to either must be mirrored here by hand.
consumer_row_count(){
  # $1 = the path this ratchet entry carries (e.g. "gates/held-trees.tsv"), $2 = a file to read as that register.
  # Echoes the row count the NAMED CONSUMER itself would see, or the sentinel NO-CONSUMER when this file has none.
  # Runs the consumer's OWN pipeline verbatim (copied from gates/held.sh / gates/buildnum.sh, not re-derived),
  # so a change to those pipelines must be mirrored here by hand - declared, not hidden, in the job's notChecked.
  case "$1" in
    */held-trees.tsv|held-trees.tsv)
      grep -v '^[[:space:]]*#' "$2" 2>/dev/null | awk -F'\t' 'NF>=6 && $1 !~ /^-/' 2>/dev/null | awk 'END{print NR}' 2>/dev/null ;;
    */build-numbers.tsv|build-numbers.tsv)
      grep -v '^[[:space:]]*#' "$2" 2>/dev/null | awk -F'\t' 'NF>=2 && $1 ~ /^[0-9]+$/' 2>/dev/null | awk 'END{print NR}' 2>/dev/null ;;
    *) printf 'NO-CONSUMER' ;;
  esac
}

# ── THE ONE EDIT OF ARCHIVED RECORDS THIS DOOR ACCEPTS: THE NAMES OF OTHER PLAYERS [batch 18, #557; Kunal's word of 24 Dec 2026;
# jobs/names-of-other-players-leave-the-repository-2026-12-24]. No file here names a real player. QA52 wrote an invented name over the name
# of every person he played, and an invented number over the number of each of those games, in 203 archived logs and four ratcheted
# records. gates/names-out.tsv lists those edits, one row a file: file, blob at the base, blob after the names, job. A row opens the
# door for exactly that pair of blobs, and only when names_judge, which knows no name, finds nothing else changed between them:
#   ROW    four fields; an archived log or a record of prose (.md) that this door holds, one new row a file; the base carries the first
#          blob and a log's head the second, so a row that matches no edit of the range is refused, and so is a log touched again
#          after its row; both blobs can be read.
#   LINES  as many lines, and in a changed line as many words with the same marks between them.
#   LINE   no change at all in a line that names a tree or a bundle, or carries a suite's or a section's verdict or a count.
#   HELD   no word changed that begins with a digit, has seven hex letters in a row (a sha, an md5, a build id), is a case id (up to
#          four capitals, then a digit), or says PASS, FAIL, GREEN or RED. One exception, GAME: a number of nine to twelve digits
#          standing alone, as chess.com gives a game, may become another as long.
#   WENT   a word that went stands nowhere in the file any more. CAME: a word that came did not stand there before, his own first
#          name apart, which took the place of his account.
# For an append-only record the blob after the names then takes the base's place below: the head must begin with it byte for byte.
# Only rows that are NEW in the range are judged: the register is append-only, so a row at the base was judged when it landed.
# WHAT IT LETS THROUGH, SAID: a row for a word that is no name, if HELD does not know it, it stood nowhere else in the file and it became
# a word the file did not have; and a number of nine to twelve digits that is no game's. fastgate.sh calls the register FORCE, so a row
# costs a full suite and is read there.
names_judge(){ # names_judge <base> <head> -> "OK<TAB>file<TAB>blob after" or "NO<TAB>file<TAB>why" for each new row; never a name
node - "$ROOT" "$1" "$2" "$FROZEN_RE" " $RATCHET_APPENDONLY $RATCHET_NOSHRINK " <<'JS'
const {execFileSync}=require('child_process'),[root,base,head,frozenRe,records]=process.argv.slice(2);
const git=(...a)=>execFileSync('git',['-C',root,'--git-dir='+root+'/.git','--work-tree='+root,...a],{encoding:'latin1',maxBuffer:1<<30,stdio:['ignore','pipe','ignore']});
const tree=rev=>new Map(git('ls-tree','-r','-z',rev).split('\0').filter(Boolean).map(l=>[l.slice(l.indexOf('\t')+1),l.split(/[ \t]/)[2]]));
const REG='gates/names-out.tsv',B=tree(base),H=tree(head),cat=id=>git('cat-file','blob',id);
const rows=id=>id?cat(id).split('\n').filter(l=>l&&l[0]!=='#'):[];
const WORD=/\w+/g,GAME=/^[0-9]{9,12}$/;
const HELD=/^[0-9]|[0-9a-fA-F]{7}|^[A-Z]{1,4}[0-9]|^(?:PASS|FAIL|GREEN|RED|green)$/;
const LINE=/^\s*ref:|md5|GATES |SUBSET |COMBINED|^(=== |--- |gates|gate |regression|unit-layer|records door|RECORDS DOOR)|: (green|RED) \(|: [0-9]+ pass, /;
const has=(t,words)=>words.length>0&&new RegExp('\\b(?:'+words.join('|')+')\\b').test(t);
const seen=new Set();
function why(r){
  const [f,b,a,job,more]=r.split('\t'),log=f.startsWith('claude/agents/gatelogs/')&&new RegExp(frozenRe).test(f);
  if(!/^[0-9a-f]{40}$/.test(b)||!/^[0-9a-f]{40}$/.test(a)||a===b||!job||more!==undefined) return 'the row is not: file, blob at the base, blob after, job';
  if(!log&&!(f.endsWith('.md')&&records.includes(' '+f+' '))) return 'it is neither an archived log nor a record of prose this door holds';
  if(seen.has(f)) return 'the file has two new rows';
  if(B.get(f)!==b) return 'the base does not carry the first blob, so the row matches no edit of this range';
  if(log&&H.get(f)!==a) return 'the head does not carry the second blob, so the log is not as the names left it';
  let x,y; try{x=cat(b);y=cat(a);}catch(e){return 'a blob the row names cannot be read';}
  const p=x.split('\n'),q=y.split('\n'),went=new Set(),came=new Set();
  if(p.length!==q.length) return 'LINES - '+(p.length-1)+' line ends became '+(q.length-1);
  for(let i=0;i<p.length;i++) if(p[i]!==q[i]){
    const at=' in line '+(i+1),u=p[i].match(WORD)||[],v=q[i].match(WORD)||[];
    if(p[i].replace(WORD,'w')!==q[i].replace(WORD,'w')) return 'LINES - more than words changed'+at;
    if(LINE.test(p[i])||LINE.test(q[i])) return 'LINE - a line that names a tree, a bundle, a verdict or a count changed'+at;
    for(let k=0;k<u.length;k++) if(u[k]!==v[k]){
      if((HELD.test(u[k])||HELD.test(v[k]))&&!(GAME.test(u[k])&&GAME.test(v[k])&&u[k].length===v[k].length)) return 'HELD - a number, a sha, an md5, a case id or a verdict changed'+at;
      went.add(u[k]);came.add(v[k]);
    }
  }
  if(has(y,[...went])) return 'WENT - a word that was replaced still stands in the file';
  if(has(x,[...came].filter(w=>w!=='Kunal'))) return 'CAME - a word that came in stood in the file before';
  return '';
}
const old=new Set(rows(B.get(REG)));
for(const r of rows(H.get(REG))) if(!old.has(r)){
  const f=r.split('\t')[0],w=why(r); seen.add(f);
  console.log(w?'NO\t'+(f.replace(/[^\w.\/-]/g,'?')||'?')+'\t'+w:'OK\t'+f+'\t'+r.split('\t')[2]);
}
JS
}

# ── THE CONTROLS, AS A COMMAND RATHER THAN A PARAGRAPH. ─────────────────────────────────────────────────────
# Every one is a real exit code from a real subprocess over a real git repository where the answer is known, as
# jobs/build-one-door-for-every-non-gate-check-2026-10-10's theCONTROLSETThisNeeds_R08 asks: "Each one a real
# exit code on a tree where the answer is known, not an argument."
# THE DOOR IS RUN AS A SUBPROCESS AND NEVER AS A SOURCED FUNCTION, deliberately. The body's refusals are
# `exit 1`, and a sourced copy would make `exit` kill the harness, so the only faithful way to test an exit code
# is to let the thing exit. It also means the controls test the ENTRY POINT a caller actually has.
# C5 IS THE ONE THAT MAKES THE OTHERS MEAN ANYTHING. It empties the two ratchet lists and requires C1, C2 and C3
# to go GREEN. Without it, three refusals prove only that something refused; with it, they are shown to be
# produced BY the lists this file carries, which is the mutation control this project asks for by name.
PASSN=0; FAILN=0; NOTRUN=0
ok(){ PASSN=$((PASSN+1)); echo "PASS $*"; }
no(){ FAILN=$((FAILN+1)); echo "FAIL $*"; }
# notrun: a control that was NOT executed is printed as NOT-RUN and counted on its own in the footer. It is never an ok().
notrun(){ NOTRUN=$((NOTRUN+1)); echo "NOT-RUN $*"; }
chk(){ # chk <label> <expected-rc> <actual-rc>
  if [ "$2" = "$3" ]; then ok "$1 (rc=$3)"; else no "$1 (expected rc=$2, got rc=$3)"; fi; }

mkfix(){ # mkfix <dir> -> a repo with ONE base commit carrying every ratcheted file, all ending in a newline
  local d="$1"
  mkdir -p "$d/gates"
  git -C "$d" init -q 2>/dev/null
  git -C "$d" config user.email selftest@local; git -C "$d" config user.name selftest
  printf 'h1\th2\nr1\tv1\n'                 > "$d/gates/held-trees.tsv"
  printf '#440\tminted\n#441\tminted\n'     > "$d/gates/build-numbers.tsv"
  printf 'entry one\nentry two\n'           > "$d/FEEDBACK-INBOX.md"
  printf 'decision one\ndecision two\n'     > "$d/DECISIONS-LOG.md"
  printf 'run 1\nrun 2\nrun 3\n'            > "$d/RUN-LOG.md"
  printf 'handoff a\nhandoff b\n'           > "$d/HANDOFF.md"
  printf 'readme\n'                         > "$d/README.md"
  printf 'backlog\n'                        > "$d/chess-trainer-backlog.md"
  printf 'inbox\n'                          > "$d/feedback-inbox.md"
  git -C "$d" add -A >/dev/null; git -C "$d" commit -qm base >/dev/null
  git -C "$d" rev-parse HEAD
}
commitas(){ local d="$1"; shift; git -C "$d" add -A >/dev/null; git -C "$d" commit -qm "$*" >/dev/null; git -C "$d" rev-parse HEAD; }

mkreal(){ # mkreal <dir> -> mkfix, then REAL-SHAPED rows in both registers so each consumer's own pipeline has rows to count
  local d="$1"
  mkfix "$d" >/dev/null
  printf '440\tminted\n441\tminted\n442\tminted\n' > "$d/gates/build-numbers.tsv"
  printf 'k1\tb1\tc1\td1\te1\tf1\nk2\tb2\tc2\td2\te2\tf2\nk3\tb3\tc3\td3\te3\tf3\n' > "$d/gates/held-trees.tsv"
  commitas "$d" real-rows
}
# mkfix's own default rows are NOT real-shaped: '#440' fails buildnum.sh's bare-digit first field and held-trees.tsv's
# two-field rows fail live_rows()'s NF>=6, so BOTH consumers read ZERO rows at base. That is exactly the base C10 needs
# for the denominator guard, which is why mkfix is left as it is and every control that needs the consumer to see
# rows builds its own (C9, C9b, C9d) or calls mkreal (C10c, TC-SUITE-RG-001).

reasonof(){ # reasonof <rc> <door output> -> ACCEPT, or the name of the arm whose sentence the refusal printed
  if [ "$1" = 0 ]; then printf 'ACCEPT'; return 0; fi
  case "$2" in
    *": TEXT - "*)                 printf 'TEXT' ;;
    *": NOSHRINK - "*)             printf 'NOSHRINK' ;;
    *": LENGTH - "*)               printf 'LENGTH' ;;
    *"does not end in a newline"*) printf 'BOUNDARY' ;;
    *": PREFIX - "*)               printf 'PREFIX' ;;
    *": PARSE STABILITY - "*)      printf 'PARSE' ;;
    *)                             printf 'OTHER' ;;
  esac
}
# An exit code that is right for the wrong reason is the trap this file's own header records, so TC-SUITE-RG-001 pins the
# REASON for every input as well as the code. The refusal paragraph's closing sentences name build-numbers.tsv and
# held-trees.tsv in prose, which is why reasonof() keys on the ": ARM - " shape the per-file sentences share and never
# on a file name.

rg_mutate(){ # rg_mutate <n> <dir>: apply hostile input number n to a mkreal repo's working tree (the caller commits it)
  local n="$1" bn="$2/gates/build-numbers.tsv" ht="$2/gates/held-trees.tsv"
  case "$n" in
    1)  printf '443\tminted\n# a comment\n' >> "$bn" ;;
    2)  printf '443\tminted\n\000' >> "$bn" ;;
    3)  printf '\000' >> "$bn" ;;
    4)  printf ' 443\tminted\n' >> "$bn" ;;
    5)  printf '440\tminted\n# 441\tminted\n442\tminted\n' > "$bn" ;;
    6)  printf 'k1\tb1\tc1\td1\te1\tf1\n-k2\tb2\tc2\td2\te2\tf2\nk3\tb3\tc3\td3\te3\tf3\n' > "$ht" ;;
    7)  printf 'k4\tb4\tc4\n' >> "$ht" ;;
    8)  printf '443\tminted\n\r' >> "$bn" ;;
    9)  printf '443\tminted\n\377' >> "$bn" ;;
    10) printf '443\tminted\n\f' >> "$bn" ;;
    11) printf '440\tminted\n' > "$bn" ;;
    12) : > "$bn" ;;
    13) printf '440\tminted\n441\tminted\n442\tm\n' > "$bn" ;;
    # #544, item (18+1). THE DASH-CLEAR'S OWN BOUNDARY, five inputs, because the arm that now ACCEPTS a clear
    # must still refuse everything a clear is not. 17 is the sanctioned shape WITH the reason appended to, which
    # is what the register's header prescribes and what two landed main commits actually did.
    14) printf 'k1\tb1\tc1\td1\te1\tf1\n-k2\tb2\tc2\td2\te2\tZZ\nk3\tb3\tc3\td3\te3\tf3\n' > "$ht" ;;
    15) printf 'k1\tb1\tc1\td1\te1\tf1\n-k2\tbX\tc2\td2\te2\tf2\nk3\tb3\tc3\td3\te3\tf3\n' > "$ht" ;;
    16) printf 'k1\tb1\tc1\td1\te1\tf1\nk3\tb3\tc3\td3\te3\tf3\n'                          > "$ht" ;;
    17) printf 'k1\tb1\tc1\td1\te1\tf1\n-k2\tb2\tc2\td2\te2\tf2 cleared at #544\nk3\tb3\tc3\td3\te3\tf3\n' > "$ht" ;;
    18) printf -- '-440\tminted\n441\tminted\n442\tminted\n' > "$bn" ;;
  esac
}

selftest(){
  local T B H out rc door cnt nchg
  T="$(mktemp -d)" || { echo "FAIL could not mktemp"; return 1; }
  trap 'rm -rf "$T"' RETURN
  door="$T/door/records-gate.sh"; mkdir -p "$T/door"
  cp "${BASH_SOURCE[0]}" "$door"; chmod +x "$door"
  # The door resolves ROOT from its own location, so it is copied to <repo>/gates/ in each fixture, exactly as
  # CLAUDE.md's #493 entry requires of gates.sh. A copy outside the tree would resolve the wrong ROOT - which is
  # the failure that entry records, reproduced here as a harness requirement rather than rediscovered.

  # C4  A CLEAN RECORDS COMMIT. Both modes grow. This is the arm that must not be able to refuse.
  B="$(mkfix "$T/c4")"; cp "$door" "$T/c4/gates/records-gate.sh"
  printf 'entry three\n' >> "$T/c4/FEEDBACK-INBOX.md"; printf 'run 4\n' >> "$T/c4/RUN-LOG.md"
  H="$(commitas "$T/c4" append)"
  out="$(bash "$T/c4/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C4 a clean records commit is accepted" 0 "$rc"
  case "$out" in *"append-only BY VALUE"*) ok "C4 the APPENDONLY line names the mode it credited" ;;
                 *) no "C4 the APPENDONLY line is missing from a clean run" ;; esac

  # C1  APPENDONLY, EDITED IN PLACE, AND THE VERDICT CHANGED AT #544 [item (18+1);
  #     jobs/the-append-only-ratchet-refuses-the-dash-clear-that-the-held-register-s-own-header-prescribes-2026-10-21].
  #     THIS CONTROL USED TO ASSERT THE OPPOSITE and it was right to, on #490's reading: clearing a row with a
  #     leading dash changes no line count and disarms the register, so the test was the BYTE PREFIX. What that
  #     reading missed is that gates/held-trees.tsv's own header at :40-42 PRESCRIBES the dash-clear, and
  #     gates/held.sh and gates/verify-log.sh both implement it - so the door was refusing the register's
  #     documented procedure, and main already carried two commits it refused. The threat #490 named is real and
  #     is now answered by C1f below (an in-place edit with NO dash is still refused) and by inputs 14, 15, 16
  #     and 18 of TC-SUITE-RG-001, not by refusing the clear.
  #     AND IT IS BUILT ON mkreal AND NOT ON mkfix, WHICH IS NOT A STYLE CHOICE. mkfix's held-trees rows carry
  #     TWO fields, and held-trees' own consumer counts rows with NF>=6, so that fixture reads ZERO live rows at
  #     base and the PARSE-DENOMINATOR-GUARD refuses the pair for a reason that has nothing to do with clearing.
  #     The first draft of this control used mkfix, asserted rc 0, and failed - while BOTH of its message
  #     assertions passed, because the clear really had been credited and a later arm then refused. A right
  #     verdict for the wrong reason is this project's standing trap; measured here rather than reasoned about.
  B="$(mkreal "$T/c1")"; cp "$door" "$T/c1/gates/records-gate.sh"
  printf 'k1\tb1\tc1\td1\te1\tf1\n-k2\tb2\tc2\td2\te2\tf2\nk3\tb3\tc3\td3\te3\tf3\n' > "$T/c1/gates/held-trees.tsv"
  H="$(commitas "$T/c1" clear-a-row)"
  out="$(bash "$T/c1/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C1 an APPENDONLY row cleared in place by the register's own procedure is ACCEPTED" 0 "$rc"
  case "$out" in *"CLEAR - the byte prefix differs"*) ok "C1 the acceptance SAYS it credited a dash-clear rather than passing quietly" ;;
                 *) no "C1 the acceptance does not name the dash-clear it credited" ;; esac
  case "$out" in *"cleared=1"*) ok "C1 it names HOW MANY rows it credited as cleared, which is the number the live-row fall is bounded by" ;;
                 *) no "C1 it does not print the cleared count" ;; esac

  # C1f  THE THREAT #490 NAMED, kept: an in-place edit with no dash is not a clear and must still be refused.
  B="$(mkfix "$T/c1f")"; cp "$door" "$T/c1f/gates/records-gate.sh"
  printf 'h1\th2\nr1\tCHANGED\n' > "$T/c1f/gates/held-trees.tsv"
  H="$(commitas "$T/c1f" edit-in-place)"
  out="$(bash "$T/c1f/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C1f an APPENDONLY row edited in place WITHOUT a dash-clear is still refused" 1 "$rc"
  case "$out" in *"PREFIX"*held-trees*) ok "C1f the refusal names PREFIX and the file" ;;
                 *) no "C1f the refusal does not name PREFIX and held-trees.tsv" ;; esac
  case "$out" in *"not a sanctioned dash-clear either"*) ok "C1f the refusal says WHY it is not a clear, so the reader is not left to guess" ;;
                 *) no "C1f the refusal does not say why it is not a clear" ;; esac

  # C1h  THE LIVE-ROW FALL IS BOUNDED BY THE CLEARED COUNT AND NOT WAIVED BY IT. One clear may cost one live
  #      row; a pair that clears one and loses two is still refused. Without this the parse-stability arm would
  #      be switched off by any clear, which is the shape of a guard that stops guarding once it is relaxed.
  B="$(mkreal "$T/c1h")"; cp "$door" "$T/c1h/gates/records-gate.sh"
  printf 'k1\tb1\tc1\td1\te1\tf1\n-k2\tb2\tc2\td2\te2\tf2\n-k3\tb3\tc3\td3\te3\tf3\n' > "$T/c1h/gates/held-trees.tsv"
  H="$(commitas "$T/c1h" clear-two)"
  out="$(bash "$T/c1h/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C1h clearing TWO rows is accepted when the live-row fall is TWO (the bound is the count, not a waiver)" 0 "$rc"

  # C2  NOSHRINK. And its DISCRIMINATOR: the refusal must name RUN-LOG.md and NOT drag in a file that is fine.
  B="$(mkfix "$T/c2")"; cp "$door" "$T/c2/gates/records-gate.sh"
  printf 'run 1\n' > "$T/c2/RUN-LOG.md"
  H="$(commitas "$T/c2" shrink)"
  out="$(bash "$T/c2/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C2 a NOSHRINK record that got shorter is refused" 1 "$rc"
  case "$out" in *"NOSHRINK - 1 lines at head against 3 at base"*) ok "C2 the refusal prints both counts" ;;
                 *) no "C2 the refusal does not print 1-against-3" ;; esac
  # THE DISCRIMINATOR IS SCOPED TO THE REFUSAL PARAGRAPH, AND ITS FIRST VERSION WAS NOT, WHICH IS WHY IT WENT
  # RED ON A CORRECT DOOR. It read `case "$out" in *HANDOFF.md:*NOSHRINK*)`, and a shell glob's `*` spans
  # newlines, so it matched "HANDOFF.md: untouched by this commit" eight lines ABOVE the refusal against the
  # word NOSHRINK below it - two true lines about two different files, read as one false claim. That is
  # CLAUDE.md's "an alternation that matches every branch pins nothing" arriving at a control rather than at a
  # gate, and it is recorded rather than quietly re-written because a control that fires on the healthy case is
  # how a control gets deleted. The scope is now the lines at and after the refusal header.
  local para; para="$(printf '%s\n' "$out" | sed -n '/FAST GATE REFUSED/,$p')"
  case "$para" in *RUN-LOG.md*) ok "C2 DISCRIMINATOR: the refusal paragraph names the shortened file" ;;
                  *) no "C2 DISCRIMINATOR: the refusal paragraph does not name RUN-LOG.md" ;; esac
  case "$para" in *HANDOFF.md*) no "C2 DISCRIMINATOR: the refusal paragraph drags in HANDOFF.md, which is fine" ;;
                  *) ok "C2 DISCRIMINATOR: the refusal paragraph names no file that is fine" ;; esac

  # C3  TEXT. One 0x00 appended after the final newline satisfies NOSHRINK and APPENDONLY perfectly and takes
  #     every grep-based consumer to zero rows [#509 antagonist B]. This is the arm no byte comparison replaces.
  B="$(mkfix "$T/c3")"; cp "$door" "$T/c3/gates/records-gate.sh"
  printf 'entry three\n\000' >> "$T/c3/FEEDBACK-INBOX.md"
  H="$(commitas "$T/c3" nul)"
  out="$(bash "$T/c3/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C3 a NUL appended to an APPENDONLY record is refused" 1 "$rc"
  case "$out" in *"TEXT - the head blob carries 1 control byte"*) ok "C3 the refusal names TEXT and counts the byte" ;;
                 *) no "C3 the refusal does not name TEXT with a count" ;; esac

  # C5  THE MUTATION CONTROL. Empty both lists and C1, C2 and C3 must all go GREEN, which is the only thing
  #     that shows the three refusals above are produced by THESE LISTS and not by something incidental.
  local mdoor="$T/door/mutant.sh"
  sed -e 's/^RATCHET_APPENDONLY=.*/RATCHET_APPENDONLY=""/' \
      -e 's/^RATCHET_NOSHRINK=.*/RATCHET_NOSHRINK=""/' \
      -e 's/^RECORDS_BASELINE=.*/RECORDS_BASELINE=""/' "$door" > "$mdoor"
  local mdead=0
  for c in c1 c2 c3; do
    cp "$mdoor" "$T/$c/gates/records-gate.sh"
    B="$(git -C "$T/$c" rev-parse HEAD~1)"; H="$(git -C "$T/$c" rev-parse HEAD)"
    bash "$T/$c/gates/records-gate.sh" "$B" "$H" >/dev/null 2>&1 || mdead=$((mdead+1))
  done
  chk "C5 MUTATION: with both ratchet lists emptied, all three refusals disappear" 0 "$mdead"

  # C6  THE DENOMINATOR. base == head must be rc 2 and must NOT be 0, because a door that answers "fine" when it
  #     compared nothing is the vacuity this project records eleven times.
  B="$(mkfix "$T/c6")"; cp "$door" "$T/c6/gates/records-gate.sh"
  out="$(bash "$T/c6/gates/records-gate.sh" "$B" "$B" 2>&1)"; rc=$?
  chk "C6 base == head is a could-not-run (2), never a pass" 2 "$rc"
  out="$(bash "$T/c6/gates/records-gate.sh" "$B" deadbeefdeadbeef 2>&1)"; rc=$?
  chk "C6 an unresolvable head ref is a could-not-run (2), never a pass" 2 "$rc"
  out="$(bash "$T/c6/gates/records-gate.sh" 2>&1)"; rc=$?
  chk "C6 no arguments at all is a could-not-run (2)" 2 "$rc"

  # C7  CONTROL (e) FROM THE JOB: removing a check from this door must itself be caught.
  local edoor="$T/door/emptied.sh"
  sed -e 's/^RATCHET_APPENDONLY=.*/RATCHET_APPENDONLY="gates\/held-trees.tsv"/' "$door" > "$edoor"
  B="$(mkfix "$T/c7")"; cp "$edoor" "$T/c7/gates/records-gate.sh"
  printf 'entry three\n' >> "$T/c7/FEEDBACK-INBOX.md"
  H="$(commitas "$T/c7" append)"
  out="$(bash "$T/c7/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C7 a door with three APPENDONLY entries deleted refuses itself" 1 "$rc"
  case "$out" in *"the entry list LOST a required check"*FEEDBACK-INBOX.md*) ok "C7 it names the lost entries" ;;
                 *) no "C7 it does not name the lost entries" ;; esac
  # AND THE NEGATIVE CONTROL FOR C7, because a ratchet that always fires is not a ratchet: the unmodified door
  # over the SAME commit pair must be green.
  cp "$door" "$T/c7/gates/records-gate.sh"
  bash "$T/c7/gates/records-gate.sh" "$B" "$H" >/dev/null 2>&1; rc=$?
  chk "C7 NEGATIVE: the unmodified door over the same pair is green" 0 "$rc"

  # C8  --entries agrees with the executable, which is the whole reason it is derived from the two variables.
  out="$(bash "$door" --entries 2>&1 | wc -l | tr -d ' ')"
  chk "C8 --entries prints 10 rows" 10 "$out"
  out="$(bash "$door" --entries 2>&1 | awk -F'\t' '{print $1}' | sort -u | tr '\n' ',' )"
  chk "C8 --entries uses exactly the two modes the loop reads" "appendonly,noshrink," "$out"

  # C9  PARSE STABILITY, per jobs/the-guard-registers-cannot-leave-force-until-the-ratchet-speaks-the-consumers-
  #     language-2026-10-10. Proves the new check fires on build-numbers.tsv too, not only on the file C3 already
  #     covers - and that it is the SAME underlying cause (a NUL trips grep's binary mode) read through a DIFFERENT
  #     consumer (buildnum.sh rows(), which demands a bare-digit first field; the fixture's "#440" rows would never
  #     match that predicate, so this control writes real digit-shaped rows rather than relying on mkfix's default).
  B="$(mkfix "$T/c9")"; cp "$door" "$T/c9/gates/records-gate.sh"
  printf '440\tminted\n441\tminted\n' > "$T/c9/gates/build-numbers.tsv"
  commitas "$T/c9" renumber >/dev/null
  B="$(git -C "$T/c9" rev-parse HEAD)"
  printf '440\tminted\n441\tminted\n442\tminted\n' > "$T/c9/gates/build-numbers.tsv"
  printf '\000' >> "$T/c9/gates/build-numbers.tsv"
  H="$(commitas "$T/c9" append-plus-nul)"
  out="$(bash "$T/c9/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C9 a NUL appended after a legitimate build-numbers.tsv row is refused" 1 "$rc"
  # TWO SEPARATE ASSERTIONS, NOT ONE case WITH A BRANCH FOR EVERY OUTCOME. The first version was a three-way case whose
  # `*"TEXT"*build-numbers*` arm matched the word TEXT anywhere in the output followed by build-numbers anywhere after it,
  # and the refusal's own closing paragraph says "build-numbers.tsv is the non-reuse register" - so that arm passed on
  # boilerplate, and its sibling passed on the PARSE sentence. An alternation where every branch passes pins nothing
  # [CLAUDE.md], and this control was the arm's headline: it went green on the arm it was written to test. Each
  # question is now asked alone, on the exact per-file sentence.
  case "$out" in *"gates/build-numbers.tsv: TEXT - "*) ok "C9 the refusal is TEXT's sentence, on gates/build-numbers.tsv" ;;
                 *) no "C9 the refusal is not TEXT's sentence for gates/build-numbers.tsv" ;; esac
  case "$out" in *"PARSE STABILITY"*) no "C9 PARSE STABILITY spoke on a NUL that TEXT refuses first, so the arm order is not what the header says" ;;
                 *) ok "C9 PARSE STABILITY is silent on it: TEXT reaches the NUL first, as the header says" ;; esac
  # C9b NEGATIVE / NON-VACUITY: the SAME real-digit append, with no NUL, must still be accepted and must be seen
  #     by buildnum.sh's own rows() predicate as a genuine rise - proving the check is not merely silent, and
  #     is not a way to make this door harder to satisfy than the byte-level ratchet already was.
  B="$(mkfix "$T/c9b")"; cp "$door" "$T/c9b/gates/records-gate.sh"
  printf '440\tminted\n441\tminted\n' > "$T/c9b/gates/build-numbers.tsv"
  commitas "$T/c9b" renumber >/dev/null
  B="$(git -C "$T/c9b" rev-parse HEAD)"
  printf '440\tminted\n441\tminted\n442\tminted\n' > "$T/c9b/gates/build-numbers.tsv"
  H="$(commitas "$T/c9b" legitimate-append)"
  out="$(bash "$T/c9b/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C9b NEGATIVE: the same append with no NUL is accepted" 0 "$rc"
  cbase="$(grep -v '^[[:space:]]*#' "$T/c9b/gates/build-numbers.tsv" | awk -F'\t' 'NF>=2 && $1 ~ /^[0-9]+$/' | wc -l | tr -d ' ')"
  chk "C9b NON-VACUITY: buildnum.sh's own rows() predicate sees the risen count (3) on the accepted head" 3 "$cbase"

  # C9c THE LIMIT, DECLARED AS NOT RUN. A refusal on a REAL non-NUL binary-mode trigger cannot be produced on this
  #     toolchain, so whether the consumer-level arm would refuse one is not controlled anywhere in this file. What IS
  #     measured: C12 appends each of the 256 byte values to a real-shaped register and finds that exactly one, 0x00,
  #     makes the consumer read fewer rows (grep 3.11, under LC_ALL=C, POSIX and C.UTF-8 alike; en_US.UTF-8 is not
  #     installed on this toolchain), and TEXT refuses that byte first;
  #     TC-SUITE-RG-001 inputs 8, 9 and 10 append a lone CR, a lone 0xFF and a form feed and show what the door does
  #     with them. The SIMULATED DRIFT block exercises the arm's logic against a grep shim, which is a different claim
  #     and is labelled as one. The first version of this line was `ok "C9c DECLARED LIMIT ..."`: a PASS, counted in the
  #     totals, that described a control which did not exist and could not have failed.
  notrun "C9c a REAL non-NUL binary-mode trigger cannot be produced on this toolchain; refusal on one is argued from the mechanism and exercised only under SIMULATED DRIFT"

  # C9d MUTATION, THE SAME METHOD AS C5: with the TEXT check's own refusal line patched out, PARSE STABILITY must
  #     catch the NUL on its OWN, proving the new check is a real second door and not dead code that TEXT's earlier
  #     position in the loop always reaches first (which C9 above, by itself, could not distinguish from).
  local tdoor="$T/door/notext.sh"
  sed -e 's/if \[ "\$CTL" -ne 0 \] 2>\/dev\/null; then/if false; then/' "$door" > "$tdoor"
  # THE SETUP CHECK COUNTS THE LINES THE MUTATION CHANGED. The first version was `grep -q 'if false; then' "$tdoor"`, which
  # asks whether that string occurs ANYWHERE in the mutant, so it passed on any door that already carries it (this one
  # carries several) even when the sed matched nothing: a setup check that could not fail. A one-line substitution is one
  # line out and one line in, and `diff` counts exactly that.
  nchg="$(diff "$door" "$tdoor" | awk '/^[<>]/{n++} END{print n+0}')"
  chk "C9d setup: the TEXT arm's condition line was found and defanged (diff changed 2 lines)" 2 "$nchg"
  B="$(mkfix "$T/c9d")"; cp "$tdoor" "$T/c9d/gates/records-gate.sh"
  printf '440\tminted\n441\tminted\n' > "$T/c9d/gates/build-numbers.tsv"
  commitas "$T/c9d" renumber >/dev/null
  B="$(git -C "$T/c9d" rev-parse HEAD)"
  printf '440\tminted\n441\tminted\n442\tminted\n' > "$T/c9d/gates/build-numbers.tsv"
  printf '\000' >> "$T/c9d/gates/build-numbers.tsv"
  H="$(commitas "$T/c9d" append-plus-nul)"
  out="$(bash "$T/c9d/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C9d MUTATION: with TEXT's refusal line defanged, PARSE STABILITY alone still refuses the NUL" 1 "$rc"
  case "$out" in *"gates/build-numbers.tsv: PARSE STABILITY - "*"a FALL"*) ok "C9d the refusal is PARSE STABILITY's fall sentence, on gates/build-numbers.tsv" ;;
                 *) no "C9d the refusal (if any) is not PARSE STABILITY's fall sentence" ;; esac
  case "$out" in *": TEXT - "*) no "C9d TEXT still spoke, so the defang did not take" ;;
                 *) ok "C9d TEXT is silent: its refusal line is defanged, so PARSE STABILITY is the only door that spoke" ;; esac

  # C10  THE DENOMINATOR GUARD: THE PART OF THE PARSE ARM THAT CHANGES A VERDICT ON THE REAL TOOLCHAIN. A register whose own
  #      consumer reads ZERO rows at base has nothing a fall could be measured against, so "the count did not fall" would be
  #      credited over nothing. mkfix's default build-numbers.tsv carries '#440'-shaped rows, which buildnum.sh's rows()
  #      (a bare-digit first field) does not count, so it is exactly that register. A byte-perfect append of a real row to
  #      it passes TEXT, NOSHRINK, LENGTH, the line boundary and PREFIX, and the arm as it landed in #518 then credited it
  #      over a base of zero. It is refused in its own sentence now, and C10 shows that sentence is produced by that line.
  B="$(mkfix "$T/c10")"; cp "$door" "$T/c10/gates/records-gate.sh"
  printf '442\tminted\n' >> "$T/c10/gates/build-numbers.tsv"
  H="$(commitas "$T/c10" append-onto-a-register-the-consumer-reads-zero-rows-from)"
  out="$(bash "$T/c10/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C10 an append onto a register whose consumer reads ZERO rows at base is refused" 1 "$rc"
  case "$out" in *"gates/build-numbers.tsv: PARSE STABILITY - "*"ZERO rows at BASE"*) ok "C10 the refusal is the denominator sentence, on gates/build-numbers.tsv" ;;
                 *) no "C10 the refusal is not the ZERO-rows-at-BASE sentence for gates/build-numbers.tsv" ;; esac
  case "$out" in *": TEXT - "*|*": NOSHRINK - "*|*": LENGTH - "*|*": PREFIX - "*|*"does not end in a newline"*)
                   no "C10 an EARLIER arm also spoke, so the guard is not the only reason this was refused" ;;
                 *) ok "C10 no earlier arm spoke: the guard is the only reason this was refused" ;; esac
  local gdoor="$T/door/noguard.sh"
  sed -e 's/if \[ "\$CB" -eq 0 \]; then   # PARSE-DENOMINATOR-GUARD/if false; then   # PARSE-DENOMINATOR-GUARD/' "$door" > "$gdoor"
  nchg="$(diff "$door" "$gdoor" | awk '/^[<>]/{n++} END{print n+0}')"
  chk "C10 MUTATION setup: the guard's condition line was found and defanged (diff changed 2 lines)" 2 "$nchg"
  cp "$gdoor" "$T/c10/gates/records-gate.sh"
  bash "$T/c10/gates/records-gate.sh" "$B" "$H" >/dev/null 2>&1; rc=$?
  chk "C10 MUTATION: with the guard defanged the same pair is ACCEPTED, so that line is what refused it" 0 "$rc"

  # C10b THE SAME GUARD ON THE OTHER REGISTER. mkfix's held-trees.tsv rows have two fields and held.sh's live_rows() wants
  #      six, so that consumer reads zero rows at base too; a six-field live row appended to it passes every earlier arm.
  B="$(mkfix "$T/c10b")"; cp "$door" "$T/c10b/gates/records-gate.sh"
  printf 'k9\tb9\tc9\td9\te9\tf9\n' >> "$T/c10b/gates/held-trees.tsv"
  H="$(commitas "$T/c10b" append-a-live-row-onto-a-register-the-consumer-reads-zero-rows-from)"
  out="$(bash "$T/c10b/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C10b the same append onto held-trees.tsv (its consumer reads ZERO rows at base) is refused" 1 "$rc"
  case "$out" in *"gates/held-trees.tsv: PARSE STABILITY - "*"ZERO rows at BASE"*) ok "C10b the refusal is the denominator sentence, on gates/held-trees.tsv" ;;
                 *) no "C10b the refusal is not the ZERO-rows-at-BASE sentence for gates/held-trees.tsv" ;; esac

  # C10c NEGATIVE / NON-VACUITY. On REAL-SHAPED registers, where each consumer reads rows at base, a legitimate append to
  #      BOTH is accepted and each consumer's own predicate reads the risen count. A guard that refused this would be a way
  #      to make the fast tier unusable, which is the opposite failure and is what this control is here to rule out.
  B="$(mkreal "$T/c10c")"; cp "$door" "$T/c10c/gates/records-gate.sh"
  printf '443\tminted\n' >> "$T/c10c/gates/build-numbers.tsv"
  printf 'k4\tb4\tc4\td4\te4\tf4\n' >> "$T/c10c/gates/held-trees.tsv"
  H="$(commitas "$T/c10c" legitimate-appends-to-both-registers)"
  out="$(bash "$T/c10c/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C10c NEGATIVE: legitimate appends to both real-shaped registers are accepted" 0 "$rc"
  cnt="$(consumer_row_count gates/build-numbers.tsv "$T/c10c/gates/build-numbers.tsv")"
  chk "C10c NON-VACUITY: buildnum.sh's consumer reads 4 rows on the accepted head (3 at base)" 4 "$cnt"
  cnt="$(consumer_row_count gates/held-trees.tsv "$T/c10c/gates/held-trees.tsv")"
  chk "C10c NON-VACUITY: held.sh's consumer reads 4 rows on the accepted head (3 at base)" 4 "$cnt"

  # C11  R08 LETTER (d) OF jobs/the-guard-registers-cannot-leave-force-until-the-ratchet-speaks-the-consumers-language-2026-10-10:
  #      an append onto a register whose last row has no trailing newline must be refused. Written with a bare `>>`, which is
  #      how gates/held.sh writes, the new row is concatenated onto the LAST OLD ROW (441<TAB>minted442<TAB>minted): the
  #      consumer still reads two rows, the byte prefix verifies and no line is lost, so the line-boundary arm is the only
  #      thing that can see it, and the mutation below shows nothing else does.
  B="$(mkfix "$T/c11")"; cp "$door" "$T/c11/gates/records-gate.sh"
  printf '440\tminted\n441\tminted' > "$T/c11/gates/build-numbers.tsv"
  B="$(commitas "$T/c11" register-whose-last-row-has-no-newline)"
  printf '442\tminted\n' >> "$T/c11/gates/build-numbers.tsv"
  H="$(commitas "$T/c11" bare-append)"
  out="$(bash "$T/c11/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C11 a bare append onto a register with no trailing newline is refused (R08 letter d)" 1 "$rc"
  case "$out" in *"gates/build-numbers.tsv: the BASE does not end in a newline"*) ok "C11 the refusal is the line-boundary sentence, on gates/build-numbers.tsv" ;;
                 *) no "C11 the refusal is not the line-boundary sentence for gates/build-numbers.tsv" ;; esac
  local ldoor="$T/door/noboundary.sh"
  sed -e 's/^    if \[ "\$(tail -c 1 "\$REGTMP\/base".*"0a" \]; then$/    if false; then/' "$door" > "$ldoor"
  nchg="$(diff "$door" "$ldoor" | awk '/^[<>]/{n++} END{print n+0}')"
  chk "C11 MUTATION setup: the line-boundary condition was found and defanged (diff changed 2 lines)" 2 "$nchg"
  cp "$ldoor" "$T/c11/gates/records-gate.sh"
  bash "$T/c11/gates/records-gate.sh" "$B" "$H" >/dev/null 2>&1; rc=$?
  chk "C11 MUTATION: with the line-boundary check defanged the same pair is ACCEPTED, so no other arm sees it" 0 "$rc"

  # C12  THE BYTE SWEEP THE ARM'S HEADER LEANS ON, AS A CONTROL AND NOT A SENTENCE. For each of the 256 byte values: take a
  #      REAL-SHAPED register, append that single byte after its final newline, and ask the door's own consumer_row_count how
  #      many rows the consumer still reads. The header says exactly one value drops a row on this toolchain, 0x00, and that
  #      TEXT refuses it before the PARSE arm is reached; this pins the first half for both registers (the second half is
  #      TC-SUITE-RG-001 inputs 2 and 3). A failure here does not mean the door is wrong. It means the toolchain moved, the
  #      arm is now doing work the header says it cannot, and the header is stale.
  local rname v ntried=0 dropped
  for rname in gates/build-numbers.tsv gates/held-trees.tsv; do
    dropped=""
    for ((v=0; v<256; v++)); do
      case "$rname" in
        */build-numbers.tsv) printf '440\tminted\n441\tminted\n442\tminted\n' > "$T/sweep.tsv" ;;
        *)                   printf 'k1\tb1\tc1\td1\te1\tf1\nk2\tb2\tc2\td2\te2\tf2\nk3\tb3\tc3\td3\te3\tf3\n' > "$T/sweep.tsv" ;;
      esac
      printf "$(printf '\\%03o' "$v")" >> "$T/sweep.tsv"
      ntried=$((ntried+1))
      cnt="$(consumer_row_count "$rname" "$T/sweep.tsv")"
      [ "$cnt" = 3 ] || dropped="$dropped $v"
    done
    case "$dropped" in
      " 0") ok "C12 $rname: of the 256 byte values only 0x00 makes its consumer read fewer than 3 rows" ;;
      *)    no "C12 $rname: the byte values that make its consumer read fewer than 3 rows are [${dropped# }], expected [0]: the toolchain moved and the arm's header is STALE" ;;
    esac
  done
  chk "C12 vacuity: 512 appends were tried (256 byte values, two registers)" 512 "$ntried"

  # C13  THE CONSUMER CONTROL [#550 item (117): jobs/the-guard-registers-cannot-leave-force-until-the-ratchet-speaks-the-
  #      consumers-language-2026-10-10, remainderAfter520 (1), "a permitted append leaves held.sh check <a held md5> and
  #      buildnum.sh stampable <a used number> at exit 1 under another runId, which neither patch wrote"]. Every control above
  #      asks the DOOR's verdict, or the door's own consumer_row_count. This one asks the two REAL consumers, copied beside
  #      full-format rows, after an append the door ACCEPTS: the held tree must still read HELD and the used number must still
  #      be unstampable by another run. And the two greens beside them, so the reds cannot be a consumer that refuses all.
  local CD="$T/c13"; mkdir -p "$CD/gates"; git -C "$CD" init -q 2>/dev/null
  git -C "$CD" config user.email selftest@local; git -C "$CD" config user.name selftest
  cp "$HERE/held.sh" "$HERE/buildnum.sh" "$CD/gates/" 2>/dev/null; cp "$door" "$CD/gates/records-gate.sh"
  printf '440\tbuilt\t-\taaaaaaaaaaaa\t-\t2026-11-01T00:00Z\tbuild__other\tbuild.sh\tn\n441\tbuilt\t-\tbbbbbbbbbbbb\t-\t2026-11-02T00:00Z\tbuild__other\tbuild.sh\tn\n' > "$CD/gates/build-numbers.tsv"
  printf 'abcdef123456\t1111111111111111111111111111111111111111\t#441\t2026-11-02T00:00Z\tbuild__other\theld for a reason\n' > "$CD/gates/held-trees.tsv"
  B="$(commitas "$CD" consumer-control-base)"
  printf '442\tminted\t-\t-\t-\t2026-11-03T00:00Z\tbuild__third\tminted\tn\n' >> "$CD/gates/build-numbers.tsv"
  printf 'fedcba654321\t2222222222222222222222222222222222222222\t#442\t2026-11-03T00:00Z\tbuild__third\tanother hold\n' >> "$CD/gates/held-trees.tsv"
  H="$(commitas "$CD" consumer-control-a-permitted-append-to-both)"
  out="$(bash "$CD/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
  chk "C13 setup: the door ACCEPTS the permitted append to both registers" 0 "$rc"
  ( cd "$CD" && bash gates/held.sh check abcdef123456 ) >/dev/null 2>&1; rc=$?
  chk "C13 after the permitted append, held.sh check <the held md5> still reads HELD" 1 "$rc"
  ( cd "$CD" && CT_RUNID=build__another bash gates/buildnum.sh stampable '#440' ) >/dev/null 2>&1; rc=$?
  chk "C13 and buildnum.sh stampable <a used number> under ANOTHER runId still refuses" 1 "$rc"
  ( cd "$CD" && bash gates/held.sh check 999999999999 ) >/dev/null 2>&1; rc=$?
  chk "C13 NON-VACUITY: held.sh check <an md5 no row carries> reads not held" 0 "$rc"
  ( cd "$CD" && CT_RUNID=build__another bash gates/buildnum.sh stampable '#999' ) >/dev/null 2>&1; rc=$?
  chk "C13 NON-VACUITY: buildnum.sh stampable <a number on no row> is stampable" 0 "$rc"
  ( cd "$CD" && bash gates/held.sh check fedcba654321 ) >/dev/null 2>&1; rc=$?
  chk "C13 and the APPENDED hold is itself read HELD, so the append reached the consumer" 1 "$rc"

  # TC-SUITE-RG-001  THIRTEEN HOSTILE INPUTS THROUGH THE SHIPPED DOOR AND THROUGH THE SAME DOOR WITH THE PARSE-STABILITY FALL
  #      COMPARISON PATCHED OUT. This is the differential the first version of the arm never had. Its headline control
  #      (C9) went green on the arm it was written to test because TEXT refused the NUL first, and nothing ever asked the
  #      only question that matters about a second door: on which input does it, and nothing else, change the verdict?
  #      THE ANSWER ON THIS TOOLCHAIN, MEASURED: on none of the thirteen. The two doors return the same exit code on all
  #      thirteen and the reasons are pinned below, because an exit code that is right for the wrong reason is the trap this
  #      file's header records. What the arm CAN change is shown elsewhere and labelled for what it is: C10 (the
  #      denominator guard, on a base the consumer reads zero rows from) and SIMULATED DRIFT below (a grep that drops rows on
  #      a byte TEXT does not know). A pin failing here means the toolchain moved, and the arm's header must be re-read.
  local fdoor="$T/door/nofall.sh" n d out2 rc2 rcs="" why="" nvdiff=0 reason reason2
  local -a names=(
    "a legitimate row then a # comment line, appended"
    "a legitimate row then a NUL, appended"
    "a lone NUL, appended"
    "a row with a leading space, appended"
    "row 2 commented out in place with '# '"
    "a held-trees row cleared in place with a leading dash"
    "a held-trees row of only three fields, appended"
    "a lone CR after the final newline, appended"
    "a lone 0xFF byte (invalid UTF-8) after the final newline, appended"
    "a form feed (0x0C) after the final newline, appended"
    "build-numbers.tsv truncated to its first row"
    "build-numbers.tsv emptied"
    "a build-numbers.tsv row shortened in place, same line count"
    "a held-trees row dash-cleared AND its reason REWRITTEN rather than appended to"
    "a held-trees row dash-cleared AND a KEY field (the sha) changed under the clear"
    "a held-trees row DELETED outright"
    "a held-trees row dash-cleared WITH its reason appended to - the header's own procedure"
    "a build-numbers.tsv row dash-cleared, which that register has no clear procedure for"
  )
  sed -e 's/if \[ "\$CH" -lt "\$CB" \]; then   # PARSE-STABILITY-FALL/if false; then   # PARSE-STABILITY-FALL/' "$door" > "$fdoor"
  nchg="$(diff "$door" "$fdoor" | awk '/^[<>]/{n++} END{print n+0}')"
  chk "TC-SUITE-RG-001 setup: the fall comparison's condition line was found and defanged (diff changed 2 lines)" 2 "$nchg"
  for n in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18; do
    d="$T/rg$n"; B="$(mkreal "$d")"
    rg_mutate "$n" "$d"
    H="$(commitas "$d" "rg001-$n")"
    cp "$door" "$d/gates/records-gate.sh"
    out="$(bash "$d/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
    cp "$fdoor" "$d/gates/records-gate.sh"
    out2="$(bash "$d/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc2=$?
    reason="$(reasonof "$rc" "$out")"; reason2="$(reasonof "$rc2" "$out2")"
    echo "MEASURE TC-SUITE-RG-001 #$n ${names[$((n-1))]}: shipped rc=$rc ($reason), fall-comparison-defanged rc=$rc2 ($reason2)"
    rcs="$rcs $rc"; why="$why $reason"
    [ "$rc" = "$rc2" ] || nvdiff=$((nvdiff+1))
  done
  chk "TC-SUITE-RG-001 vacuity: eighteen inputs are defined and all eighteen ran" 18 "${#names[@]}"
  case "${rcs# }" in
    "0 1 1 0 1 0 0 0 0 1 1 1 1 1 1 1 0 1") ok "TC-SUITE-RG-001 the shipped door's exit codes over the eighteen inputs are 0 1 1 0 1 0 0 0 0 1 1 1 1 1 1 1 0 1" ;;
    *)                         no "TC-SUITE-RG-001 the shipped door's exit codes are [${rcs# }], expected [0 1 1 0 1 0 0 0 0 1 1 1 1 1 1 1 0 1]" ;;
  esac
  case "${why# }" in
    "ACCEPT TEXT TEXT ACCEPT PREFIX ACCEPT ACCEPT ACCEPT ACCEPT TEXT NOSHRINK NOSHRINK LENGTH PREFIX PREFIX NOSHRINK ACCEPT PREFIX") ok "TC-SUITE-RG-001 the REASONS are ACCEPT TEXT TEXT ACCEPT PREFIX ACCEPT ACCEPT ACCEPT ACCEPT TEXT NOSHRINK NOSHRINK LENGTH PREFIX PREFIX NOSHRINK ACCEPT PREFIX" ;;
    *) no "TC-SUITE-RG-001 the reasons are [${why# }], expected [ACCEPT TEXT TEXT ACCEPT PREFIX ACCEPT ACCEPT ACCEPT ACCEPT TEXT NOSHRINK NOSHRINK LENGTH PREFIX PREFIX NOSHRINK ACCEPT PREFIX]" ;;
  esac
  chk "TC-SUITE-RG-001 pin: the fall comparison changes 0 of 13 verdicts on this toolchain (the claim in the arm's header)" 0 "$nvdiff"
  [ "$nvdiff" -eq 0 ] || echo "NOTE TC-SUITE-RG-001 the fall comparison changed $nvdiff of 13 verdicts: the toolchain moved and the header's 'changes no verdict' is stale"

  # SIMULATED DRIFT. NOT A MEASUREMENT OF PRODUCTION AND NEVER TO BE READ AS ONE. A grep shim placed first on PATH behaves as
  #      the real grep except that it prints nothing and exits 0 when any file operand holds the byte 0xFF: a stand-in for a
  #      toolchain whose grep drops rows on a byte that TEXT does not list. Under it the arm's FALL comparison is the only
  #      thing that can refuse input 9, and that is the only claim made: that the comparison works when the premise of the
  #      header (no byte but NUL drops rows) stops holding. Whether such a toolchain exists anywhere is not shown. The shim is
  #      written into this selftest's temporary directory and is not shipped.
  local shimdir="$T/shim" realgrep shimout realout cleanout
  mkdir -p "$shimdir"
  realgrep="$(command -v grep)"
  [ -n "$realgrep" ] && [ -x "$realgrep" ]; rc=$?
  chk "SIMULATED DRIFT setup: the real grep was located and is executable" 0 "$rc"
  {
    printf '#!/usr/bin/env bash\nREAL_GREP=%q\n' "$realgrep"
    cat <<'SHIM'
# SIMULATED DRIFT ONLY. The real grep, except that it prints nothing and exits 0 when any file operand holds the byte 0xFF.
for a in "$@"; do
  if [ -f "$a" ] && [ -n "$(LC_ALL=C tr -d '\000-\376' < "$a")" ]; then exit 0; fi
done
exec "$REAL_GREP" "$@"
SHIM
  } > "$shimdir/grep"
  chmod +x "$shimdir/grep"
  printf '443\tminted\n\377' > "$T/drift-ff.tsv"; printf '443\tminted\n' > "$T/drift-clean.tsv"
  shimout="$("$shimdir/grep" minted "$T/drift-ff.tsv")"
  realout="$("$realgrep" minted "$T/drift-ff.tsv")"
  cleanout="$("$shimdir/grep" minted "$T/drift-clean.tsv")"
  [ -z "$shimout" ]; rc=$?
  chk "SIMULATED DRIFT control: the shim prints nothing for a file holding 0xFF" 0 "$rc"
  [ -n "$realout" ]; rc=$?
  chk "SIMULATED DRIFT control: the real grep DOES print the row from that same file, so the shim is what dropped it" 0 "$rc"
  [ "$cleanout" = "$(printf '443\tminted')" ]; rc=$?
  chk "SIMULATED DRIFT control: the shim is transparent on a file without 0xFF" 0 "$rc"
  for n in 9 1; do
    d="$T/rgs$n"; B="$(mkreal "$d")"
    rg_mutate "$n" "$d"
    H="$(commitas "$d" "rg001-drift-$n")"
    cp "$door" "$d/gates/records-gate.sh"
    out="$(PATH="$shimdir:$PATH" bash "$d/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc=$?
    cp "$fdoor" "$d/gates/records-gate.sh"
    out2="$(PATH="$shimdir:$PATH" bash "$d/gates/records-gate.sh" "$B" "$H" 2>&1)"; rc2=$?
    echo "MEASURE SIMULATED DRIFT TC-SUITE-RG-001 #$n ${names[$((n-1))]}: shipped rc=$rc ($(reasonof "$rc" "$out")), fall-comparison-defanged rc=$rc2 ($(reasonof "$rc2" "$out2"))"
    if [ "$n" = 9 ]; then
      chk "SIMULATED DRIFT #9: the shipped door REFUSES a row-dropping byte that TEXT does not list" 1 "$rc"
      case "$out" in
        *"gates/build-numbers.tsv: PARSE STABILITY - "*"(they passed: TEXT, NOSHRINK, LENGTH, the line boundary and PREFIX)"*)
          ok "SIMULATED DRIFT #9: the refusal is the fall sentence and names every arm that passed before it" ;;
        *) no "SIMULATED DRIFT #9: the refusal is not PARSE STABILITY's fall sentence" ;;
      esac
      chk "SIMULATED DRIFT #9: with the fall comparison defanged the same pair is ACCEPTED, so the comparison is what refused it" 0 "$rc2"
    else
      chk "SIMULATED DRIFT #1: a clean append is accepted under the shim, so the shim does not break the door" 0 "$rc"
      chk "SIMULATED DRIFT #1: and by the fall-defanged door" 0 "$rc2"
    fi
  done


  # B1-B5 PART (3), --binaries [#550 helper A round 6]. The door is copied beside a STUB gates/door-checks.sh that
  # carries one `citations` row whose script exits as told, so each arm is a real exit code over a known answer.
  # B1 IS CONTROL (a): a breach that is STANDING (present on both sides of any pair) refuses, which the ratchet passed.
  local bd="$T/bin/gates"; mkdir -p "$bd"; cp "$door" "$bd/records-gate.sh"
  cp "$HERE/door-checks.sh" "$bd/door-checks.sh"
  bin_case(){ # bin_case <citations-exit> <citations-fail-count> [door file]
    printf '#!/usr/bin/env bash\necho "citations door: 9 pass / %s fail"\nexit %s\n' "$2" "$1" > "$bd/cit.sh"
    sed -i "s#^citations|gates/verify-log.sh|--citations|#citations|gates/cit.sh|--citations|#" "$bd/door-checks.sh"
    printf '#!/usr/bin/env bash\necho "control-floor: 4 pass / 0 fail"\n' > "$bd/cf.sh"
    sed -i "s#^control-floor|gates/audit/control-floor.sh||#control-floor|gates/cf.sh||#" "$bd/door-checks.sh"
    printf '#!/usr/bin/env bash\necho "contract-asserts: 2 pass / 0 fail (2 in force)"\n' > "$bd/ca.sh"
    sed -i "s#^contract-asserts|gates/audit/contract-asserts.sh||#contract-asserts|gates/ca.sh||#" "$bd/door-checks.sh"
    printf '#!/usr/bin/env bash\necho "control-zero: 4 pass / 0 fail"\n' > "$bd/cz.sh"
    sed -i "s#^control-zero|gates/audit/control-zero.sh||#control-zero|gates/cz.sh||#" "$bd/door-checks.sh"
    printf 'door:none\tx\t1\tn\n' > "$T/bin/pins"
    ( cd "$T/bin" && CT_DOOR_PINS="$T/bin/pins" bash "${3:-$bd/records-gate.sh}" --binaries ) > "$T/bin/last" 2>&1; echo $?; }
  chk "B1 a STANDING citation breach refuses (control (a): the ratchet passed it as no worse than base)" 1 "$(bin_case 1 2)"
  case "$(cat "$T/bin/last")" in *"REFUSED - citations: exit 1, 2 fail"*) ok "B1 the refusal names the citations row and its fail count" ;;
    *) no "B1 the refusal does not name the citations row" ;; esac
  chk "B2 a clean citations check passes" 0 "$(bin_case 0 0)"
  case "$(cat "$T/bin/last")" in *"DOOR CHECKS OK - 4 of 4"*) ok "B2 and exactly the four binary rows ran, citations, control-floor, contract-asserts and control-zero (the --only filter, not the whole door)" ;;
    *) no "B2 the binary set did not run exactly its two rows" ;; esac
  sed -e 's/^RECORDS_BINARIES=.*/RECORDS_BINARIES="other"/' "$bd/records-gate.sh" > "$bd/emptied-b.sh"
  chk "B3 control (e): a binary set that lost a BINARIES_BASELINE name refuses itself" 1 "$(bin_case 0 0 "$bd/emptied-b.sh")"
  sed -e 's/^RECORDS_BINARIES=.*/RECORDS_BINARIES="citations control-floor contract-asserts control-zero nosuchrow"/' "$bd/records-gate.sh" > "$bd/unk-b.sh"
  chk "B4 a binary name that is not a door-checks row is could-not-run (2)" 2 "$(bin_case 0 0 "$bd/unk-b.sh")"
  sed -e 's/^RECORDS_BINARIES=.*/RECORDS_BINARIES=""/' "$bd/records-gate.sh" > "$bd/none-b.sh"
  chk "B5 an empty binary set is could-not-run (2), never a clearance" 2 "$(bin_case 0 0 "$bd/none-b.sh")"
  chk "B6 the LIVE binary set holds citations" 1 "$(printf ' %s \n' "$RECORDS_BINARIES" | grep -c ' citations ')"
  chk "B6c and contract-asserts (#550 test-system helper A: entry three on the fast tier)" 1 "$(printf ' %s \n' "$RECORDS_BINARIES" | grep -c ' contract-asserts ')"
  chk "B6b and control-floor (#550 test-system helper A: the covered set as a binary on the fast tier)" 1 "$(printf ' %s \n' "$RECORDS_BINARIES" | grep -c ' control-floor ')"
  chk "B6d and control-zero (#554 B2 item 65: the control audit's zero counts as a binary on the fast tier)" 1 "$(printf ' %s \n' "$RECORDS_BINARIES" | grep -c ' control-zero ')"

  # C14  FROZEN'S SCOPE [#554 seat B4]: an archived gate log edited in place is refused; the folder's README edited is not; and with
  #      FROZEN_RE stubbed back to the whole folder the same README edit IS refused - so the scope line is what lets it through.
  frz(){ # frz <dir> <file> -> base with a log, a series tsv and a README under gatelogs, head editing <file>
    local d="$1" f="$2" B0;B0="$(mkfix "$d")";cp "${4:-$door}" "$d/gates/records-gate.sh";mkdir -p "$d/claude/agents/gatelogs"
    printf 'ref: HEAD abc | bundle md5 def\nGATES GREEN #1\n' > "$d/claude/agents/gatelogs/1-all.log"
    printf 'run\tgate\n1\t20\n' > "$d/claude/agents/gatelogs/553-gate-series-dryrun.tsv"
    printf '# gate logs\n' > "$d/claude/agents/gatelogs/README.md"
    commitas "$d" gatelogs >/dev/null;git -C "$d" rev-parse HEAD > "$d/.base"
    printf '%s\n' "$3" >> "$d/claude/agents/gatelogs/$f";commitas "$d" "edit $f" > "$d/.head"
    bash "$d/gates/records-gate.sh" "$(cat "$d/.base")" "$(cat "$d/.head")" > "$d/.out" 2>&1;echo $?; }
  chk "C14a an archived gate log edited in place is refused as FROZEN" 1 "$(frz "$T/c14a" 1-all.log 'ref: HEAD 0000000')"
  case "$(cat "$T/c14a/.out")" in *"1-all.log: FROZEN"*) ok "C14a the refusal names FROZEN and the log" ;; *) no "C14a the refusal does not name FROZEN and the log" ;; esac
  chk "C14b the folder's series TSV edited in place is refused as FROZEN" 1 "$(frz "$T/c14b" 553-gate-series-dryrun.tsv '2\t20')"
  chk "C14c the folder's README.md edited is ACCEPTED (prose about the logs, read by no tool)" 0 "$(frz "$T/c14c" README.md 'his q22 ruling')"
  sed -e "s/^FROZEN_RE=.*/FROZEN_RE='.'/" "$door" > "$T/frozen-all.sh"
  chk "C14d MUTATION setup: FROZEN_RE was found and widened back to the whole folder" 1 "$(grep -c "^FROZEN_RE='.'" "$T/frozen-all.sh")"
  chk "C14d MUTATION: with FROZEN's scope stubbed back to every file, the same README edit IS refused - the scope line is what passes it" 1 "$(frz "$T/c14d" README.md 'his q22 ruling' "$T/frozen-all.sh")"

  # NM1-NM20 THE LISTED NAMES' EDIT [batch 18, #557], names_judge and gates/names-out.tsv. nm builds one range: at the base two archived
  # logs, an inbox and a run log hold a made-up player's name and the number of his game; at the head both are new ones and the register
  # has a row for each of the four. <edit> spoils a file BEFORE its row is written, so the row lists the spoiled blob; <after> comes when
  # the register stands. nmt runs a spoiled range twice: on this door, which must refuse it with the sentence named, and on a copy with
  # that one guard taken out, which must accept it - so the guard is what refuses.
  nm(){ # nm <dir> <door file> <edit> [<after>] -> the door's exit over base..head; its words are in <dir>/.out
    local d="$1" l="$nld" B0 f; mkfix "$d" >/dev/null; mkdir -p "$d/$l"
    printf 'gates.sh #1  bundle /x/app.js  md5 0a1b2c3d4e5f\n=== 20-review ===\nPASS TC-R15 Oldname1 (123456789012) in 14 moves\nFAIL TC-R16 Oldname1, tree fa1b2c3d4e50\n    20-review: RED (exit 1)\nref: HEAD %040d | bundle md5 0a1b2c3d4e5f\nGATES RED #1\n' 7 > "$d/$l/1-all.log"
    printf 'PASS Oldname1 (123456789012)\nGATES GREEN #2\n' > "$d/$l/2-all.log"; printf 'PASS a third log vs Newname1\nGATES GREEN #3\n' > "$d/$l/3-all.log"
    printf 'entry one, vs Oldname1\nentry two\n' > "$d/FEEDBACK-INBOX.md"; printf 'run 1 vs Oldname1\nrun 2\nrun 3\n' > "$d/RUN-LOG.md"
    B0="$(commitas "$d" names-at-the-base)"; cp "$2" "$d/gates/records-gate.sh"
    ( cd "$d"; sed -i 's/Oldname1/Newname1/g; s/123456789012/210987654321/g' "$l/1-all.log" "$l/2-all.log" FEEDBACK-INBOX.md RUN-LOG.md; eval "$3"
      for f in "$l/1-all.log" "$l/2-all.log" FEEDBACK-INBOX.md RUN-LOG.md; do printf '%s\t%s\t%s\tjob\n' "$f" "$(git rev-parse "$B0:$f")" "$(git hash-object -w "$f")"; done > gates/names-out.tsv
      eval "${4:-:}" ) 2>/dev/null
    bash "$d/gates/records-gate.sh" "$B0" "$(commitas "$d" names-out)" > "$d/.out" 2>&1; echo $?; }
  nmt(){ # nmt <id> <what> <sentence> <sed: the guard out> <edit> [<after>]
    chk "$1 $2 is refused" 1 "$(nm "$T/$1" "$door" "$5" "${6:-:}")"
    case "$(cat "$T/$1/.out")" in *"$3"*) ok "$1 and the refusal says: $3" ;; *) no "$1 the refusal does not say: $3" ;; esac
    sed -e "$4" "$door" > "$T/door/$1.sh"; cmp -s "$door" "$T/door/$1.sh" && no "$1 the guard was not found, so nothing was taken out"
    chk "$1 CONTROL: with that guard taken out the same range is ACCEPTED" 0 "$(nm "$T/$1m" "$T/door/$1.sh" "$5" "${6:-:}")"; }
  local nld=claude/agents/gatelogs; local nl1="$nld/1-all.log" nl3="$nld/3-all.log"
  chk "NM1 the four listed edits, a game's number with them, are accepted" 0 "$(nm "$T/NM1" "$door" :)"
  case "$(cat "$T/NM1/.out")" in *"gates/names-out.tsv: 4 listed file(s) accepted"*) ok "NM1 and the door says how many, in one line" ;; *) no "NM1 the door does not say how many it accepted" ;; esac
  case "$(cat "$T/NM1/.out")" in *ldname1*|*ewname1*) no "NM1 the door wrote a name" ;; *) ok "NM1 and it writes no name, old or new" ;; esac
  nmt NM2 "a listed pair with one number changed as well" "HELD - a number" 's#^const HELD=/^\[0-9\]|#const HELD=/#' "sed -i 's/in 14 moves/in 15 moves/' $nl1"
  nmt NM3 "a listed pair with one hex letter changed as well" "HELD - a number" 's#|\[0-9a-fA-F\]{7}|#|#' "sed -i 's/fa1b2c3d4e50/fb1b2c3d4e50/' $nl1"
  nmt NM4 "a listed pair with a case id changed as well" "HELD - a number" 's#|^\[A-Z\]{1,4}\[0-9\]|#|#' "sed -i 's/TC-R16/TC-R17/' $nl1"
  nmt NM5 "a game's number that became a longer one" "HELD - a number" 's#&&u\[k\].length===v\[k\].length##' "sed -i 's/210987654321/21098765432/' $nl1"
  nmt NM6 "a listed pair with a word changed in the line that names the bundle" "LINE - a line" 's#^const LINE=.*#const LINE=/^$/;#' "sed -i 's/^gates.sh #1  bundle .x/gates.sh #1  bundle \/y/' $nl1"
  nmt NM7 "a word that is no name, swapped in one place of two" "WENT - a word" "/return 'WENT - /d" "sed -i '3s/TC-/TD-/' $nl1"
  nmt NM8 "a word that is no name, become one the log has already" "CAME - a word" "/return 'CAME - /d" "sed -i 's/ moves$/ tree/' $nl1"
  nmt NM8b "the one FAIL of a log become a word it does not have" "HELD - a number" 's#|^(?:PASS|FAIL|GREEN|RED|green)\$/;$#/;#' "sed -i 's/^FAIL/PASSED/' $nl1"
  nmt NM9 "a line put into a listed log" "LINES - 7 line ends became 8" "/return 'LINES - /d" "printf 'PASS one more\n' >> $nl1"
  nmt NM10 "a listed log changed once more after its listed blob" "does not carry the second blob" "/does not carry the second blob/d" : "sed -i 's/moves/turns/' $nl1"
  nmt NM11 "an edit of a log with no row, beside three that have one" "3-all.log: FROZEN" 's/ && \[ -z "${NAMED\[$gl\]:-}" \]; then/ \&\& [ "$NAMEDN" -eq 0 ]; then/' : "sed -i 's/third/other/' $nl3"
  nmt NM12 "a row for a log the range did not change" "does not carry the second blob" "/does not carry the second blob/d" : "printf '%s\t%s\t%s\tjob\n' $nl3 \$(git rev-parse HEAD:$nl3) \$(sed 's/Newname1/Nextname/' $nl3 | git hash-object -w --stdin) >> gates/names-out.tsv"
  nmt NM13 "a row whose first blob the base does not carry" "does not carry the first blob" "/does not carry the first blob/d" : "printf '%s\t%s\t%s\tjob\n' $nl3 \$(sed 's/Newname1/Oldname1/' $nl3 | git hash-object -w --stdin) \$(git rev-parse HEAD:$nl3) >> gates/names-out.tsv"
  nmt NM14 "a row in another shape" "the row is not: file" "/the row is not: file/d" : "sed -i '1s/\$/\tx/' gates/names-out.tsv"
  nmt NM15 "two rows for one file" "has two new rows" "/has two new rows/d" : "sed -n '1s/job/job2/p' gates/names-out.tsv >> gates/names-out.tsv"
  nmt NM16 "a listed inbox cut short after its listed blob" "FEEDBACK-INBOX.md: LENGTH - " 's/^    if \[ "$nh" -lt "$nb" \] 2>\/dev\/null; then$/    if false; then/; s/^    if ! cmp -s "$REGTMP\/prefix" "$REGTMP\/base"; then$/    if false; then/' : "printf 'entry one, vs Newname1\nentry' > FEEDBACK-INBOX.md"
  chk "NM17 an entry added to the inbox after its listed blob is accepted" 0 "$(nm "$T/NM17" "$door" : "printf 'entry three\n' >> FEEDBACK-INBOX.md")"
  sed -e '/# a listed names. edit: the blob after it takes/d' "$door" > "$T/door/NM17.sh"
  chk "NM17 CONTROL: without the line that puts the listed blob in the base's place the same range is refused" 1 "$(nm "$T/NM17m" "$T/door/NM17.sh" : "printf 'entry three\n' >> FEEDBACK-INBOX.md")"
  chk "NM18 a row naming a blob nobody has is refused" 1 "$(nm "$T/NM18" "$door" : "sed -i '3s/\t[0-9a-f]*\tjob/\tdddddddddddddddddddddddddddddddddddddddd\tjob/' gates/names-out.tsv")"
  case "$(cat "$T/NM18/.out")" in *"FEEDBACK-INBOX.md is refused: a blob the row names cannot be read"*) ok "NM18 and the refusal says so" ;; *) no "NM18 the refusal does not say that a blob cannot be read" ;; esac
  sed -e 's/^const WORD=/throw 1;const WORD=/' "$door" > "$T/door/NM19.sh"
  chk "NM19 a judge that cannot run licenses nothing: refused" 1 "$(nm "$T/NM19" "$T/door/NM19.sh" :)"
  case "$(cat "$T/NM19/.out")" in *"the register could not be judged"*"1-all.log: FROZEN"*) ok "NM19 and it says so, and the logs are FROZEN again" ;; *) no "NM19 the refusal does not say that the register could not be judged" ;; esac
  # NM20: the build after. The register stands at the base, so its rows are history: an ordinary append says nothing of names, and a row edited is refused.
  B="$(git -C "$T/NM1" rev-parse HEAD)"; rm -f "$T/NM1/.out"; printf 'entry three\n' >> "$T/NM1/FEEDBACK-INBOX.md"; H="$(commitas "$T/NM1" the-next-build)"
  out="$(bash "$T/NM1/gates/records-gate.sh" "$B" "$H" 2>&1)"; chk "NM20 the next build's append is accepted" 0 $?
  case "$out" in *"listed file(s) accepted"*) no "NM20 the old rows were judged again" ;; *) ok "NM20 and the rows of the build before are not judged again" ;; esac
  sed -i '1s/job/jobs/' "$T/NM1/gates/names-out.tsv"; H="$(commitas "$T/NM1" a-row-edited)"
  out="$(bash "$T/NM1/gates/records-gate.sh" "$B" "$H" 2>&1)"; chk "NM20b a row of the register edited later is refused" 1 $?
  case "$out" in *"gates/names-out.tsv: PREFIX - "*) ok "NM20b by the append-only ratchet, which holds the register from the build after its first" ;; *) no "NM20b the ratchet did not refuse the edited row" ;; esac
  sed -e 's/^RATCHET_APPENDONLY=\(.*\) gates\/names-out.tsv"$/RATCHET_APPENDONLY=\1"/; s/ appendonly:gates\/names-out.tsv / /; /does not carry the first blob/d; /does not carry the second blob/d' "$door" > "$T/NM1/gates/records-gate.sh"
  bash "$T/NM1/gates/records-gate.sh" "$B" "$H" >/dev/null 2>&1; chk "NM20b CONTROL: off the ratchet, and with the row's own two checks out, the edited row passes" 0 $?

  # N1-N12 THE LANDING DOOR'S NOLOG BINARY [batch 18 QA17, #557]. N1-N9 drive `--nolog` over a STUB control audit (CT_CA_SCRIPT)
  # that prints a given ratchet line and NOT-IN-SUITE-LOG line at a given exit, so each arm is a real exit code over a known answer.
  # N10-N11 run the REAL control-audit.js --suite-log in a scratch repository, so the two files' line shapes are held to each other.
  # N12 is the check with its subject removed: the same arms over a copy whose refusal is defanged, where N2 and N3 must pass.
  local nd="$T/nolog"; mkdir -p "$nd"; printf 'gates.sh #9  bundle x  md5 0\nref: HEAD %040d\n' 0 > "$nd/suite.log"
  nl_stub(){ # nl_stub <exit> <nolog count or -> <not-in-log count or -> [names]
    { printf 'console.log("CONTROL AUDIT   log=stub");\n'
      [ "$2" != - ] && printf 'console.log("--- NO-LOG (%s) ---\\n  77-a-stub-gate-name-of-24-or-morenot in log      x\\n");\nconsole.log("CONTROL-AUDIT RATCHET: RED uncovered=9 none=0 unparsable=0 dirty=0 assertionsmoved=2 nolog=%s nored=0 badrecord=0");\n' "$2" "$2"
      [ "$3" != - ] && printf 'console.log("NOT-IN-SUITE-LOG  %s gate(s) on disk have no result in this log%s");\n' "$3" "${4:+: $4}"
      printf 'process.exitCode=%s;\n' "$1"; } > "$nd/ca.js"; }
  nl(){ ( cd "$T" && CT_CA_SCRIPT="$nd/ca.js" bash "${2:-$door}" --nolog "${1-$nd/suite.log}" ) > "$nd/last" 2>&1; echo $?; }
  nl_stub 1 0 0; chk "N1 nolog=0 and every gate in the log PASSES (exit 0), though the audit itself is RED on its other counts" 0 "$(nl)"
  case "$(cat "$nd/last")" in *"NOLOG DOOR OK - nolog=0"*) ok "N1 and says NOLOG DOOR OK" ;; *) no "N1 the OK line is missing" ;; esac
  nl_stub 1 3 0; chk "N2 nolog=3 REFUSES (exit 1): a gate the push carries is not in the authorising suite log" 1 "$(nl)"
  case "$(cat "$nd/last")" in *"nolog=3"*"      77-a-stub-gate-name-of-24-or-more") ok "N2 the refusal names the count and the gate, whole (a long name runs into 'not in log' in the report)" ;; *) no "N2 the refusal does not name nolog=3 and its gate" ;; esac
  nl_stub 1 0 1 50-drill-verdict-no-jump; chk "N3 nolog=0 but a gate on disk with NO result in the log REFUSES (exit 1)" 1 "$(nl)"
  case "$(cat "$nd/last")" in *"NOT-IN-SUITE-LOG  1 "*"50-drill-verdict-no-jump"*) ok "N3 the refusal names the gate not in the log" ;; *) no "N3 the refusal does not name the missing gate" ;; esac
  nl_stub 0 0 0; chk "N4 no suite log given: 2, never a clearance" 2 "$(nl '')"
  chk "N4b a suite log that is absent: 2" 2 "$(nl "$nd/no-such.log")"
  nl_stub 2 0 0; chk "N5 the audit refused the log (exit 2: a subset or part log, or not a suite log): 2" 2 "$(nl)"
  nl_stub 3 0 0; chk "N6 the audit is UNDECIDED on a shallow clone (exit 3): 2" 2 "$(nl)"
  nl_stub 1 - 0; chk "N7 no ratchet line (no nolog= count): 2" 2 "$(nl)"
  nl_stub 1 0 -; chk "N8 no NOT-IN-SUITE-LOG line: 2" 2 "$(nl)"
  nl_stub 4 0 0; chk "N9 an exit the audit never gives (4): 2" 2 "$(nl)"
  # N10-N11: the real audit. One gate with a sound-shaped record (its sha carried the same L.say line), and a mountcheck file.
  local ne="$T/nolog-e2e"; mkdir -p "$ne/gates/regress"; git -C "$ne" init -q -b main
  cp "$door" "$ne/gates/records-gate.sh"; cp "$HERE/control-audit.js" "$ne/gates/control-audit.js"
  printf "L.say('a', true);\n" > "$ne/gates/regress/01-e2e.js"; local nes; nes="$(commitas "$ne" seed)"
  printf "// CONTROL-RECORD: %s 2026-12-01 total=1 red=1 scope=full how=the fixture\nL.say('a', true);\n" "$nes" > "$ne/gates/regress/01-e2e.js"
  printf 'x\n' > "$ne/gates/mountcheck.js"; commitas "$ne" record >/dev/null
  local nh; nh="$(git -C "$ne" rev-parse HEAD)"
  printf 'gates.sh #9  bundle x  md5 0\n=== mountcheck ===\n    mountcheck: green (2 PASS)\n=== 01-e2e ===\n    01-e2e: green (1 PASS)\nref: HEAD %s | bundle md5 0\n' "$nh" > "$ne/full.log"
  printf 'gates.sh #9  bundle x  md5 0\n=== mountcheck ===\n    mountcheck: green (2 PASS)\nref: HEAD %s | bundle md5 0\n' "$nh" > "$ne/short.log"
  chk "N10 REAL audit: a full suite log carrying every gate on disk PASSES (nolog=0, 0 not in the log)" 0 "$( ( cd "$ne" && bash gates/records-gate.sh --nolog "$ne/full.log" ) > "$nd/e2e" 2>&1; echo $?)"
  chk "N11 REAL audit: the same log without the recorded gate REFUSES" 1 "$( ( cd "$ne" && bash gates/records-gate.sh --nolog "$ne/short.log" ) > "$nd/e2e" 2>&1; echo $?)"
  case "$(cat "$nd/e2e")" in *"nolog=1"*"01-e2e"*"NOT-IN-SUITE-LOG  1 "*) ok "N11 and names it on both counts, nolog=1 and NOT-IN-SUITE-LOG 1" ;; *) no "N11 the refusal does not carry nolog=1 and NOT-IN-SUITE-LOG 1 for 01-e2e" ;; esac
  printf 'gates.sh #9  bundle x  md5 0\nSUBSET RUN: 2 of 2 gates — 01-e2e\n=== 01-e2e ===\n    01-e2e: green (1 PASS)\nref: HEAD %s | bundle md5 0\n' "$nh" > "$ne/subset.log"
  chk "N11b REAL audit: a SUBSET log is not a landing log: 2" 2 "$( ( cd "$ne" && bash gates/records-gate.sh --nolog "$ne/subset.log" ) > "$nd/e2e" 2>&1; echo $?)"
  # N13 [batch 18 QA49, #557] the same two over a COMBINED log (gates/rerun-after-red.js combine), the other log a landing can rest on.
  local nc; nc="rerun-after-red COMBINED #9  bundle md5 000000000000  2026-12-23T00:00:00Z
combined at HEAD $nh; changed since the red suite: (nothing)
=== mountcheck ===
    mountcheck: green (2 PASS)"
  printf '%s\n=== 01-e2e ===\n    01-e2e: green (1 PASS)\n' "$nc" > "$ne/comb.log"; printf '%s\n' "$nc" > "$ne/comb-short.log"
  chk "N13 REAL audit: a combined log carrying every gate on disk PASSES" 0 "$( ( cd "$ne" && bash gates/records-gate.sh --nolog "$ne/comb.log" ) > "$nd/e2e" 2>&1; echo $?)"
  chk "N13b REAL audit: a combined log without the recorded gate REFUSES" 1 "$( ( cd "$ne" && bash gates/records-gate.sh --nolog "$ne/comb-short.log" ) > "$nd/e2e" 2>&1; echo $?)"
  case "$(cat "$nd/e2e")" in *"nolog=1"*"01-e2e"*"NOT-IN-SUITE-LOG  1 "*) ok "N13b and names it on both counts, nolog=1 and NOT-IN-SUITE-LOG 1" ;; *) no "N13b the refusal does not carry nolog=1 and NOT-IN-SUITE-LOG 1 for 01-e2e" ;; esac
  # N12 THE SUBJECT REMOVED: the refusal's condition defanged to `if true`, so every count passes. N2 and N3 must then read 0.
  sed 's/^  if \[ "\$v" -eq 0 \] && \[ "\$mn" -eq 0 \]; then$/  if true; then/' "$door" > "$nd/defanged.sh"
  if cmp -s "$door" "$nd/defanged.sh"; then no "N12 the defang edit did not apply"
  else
    nl_stub 1 3 0; chk "N12 control: with the refusal defanged, N2's nolog=3 PASSES (exit 0) - N2 is what catches it" 0 "$(nl "$nd/suite.log" "$nd/defanged.sh")"
    nl_stub 1 0 1 x; chk "N12b control: and N3's missing gate PASSES (exit 0) - N3 is what catches it" 0 "$(nl "$nd/suite.log" "$nd/defanged.sh")"
  fi

  # THE NOT-RUN COUNT IS ITSELF PINNED. notrun() is a counter and not a comment, and the defect it replaces (C9c as an
  # unconditional `ok`) was a declaration scored as a pass. If notrun() ever counted as a pass this footer would still print
  # "0 not run", so the count is asserted here: exactly one control is declared NOT RUN, and it is C9c.
  chk "exactly one control is declared NOT RUN (C9c), counted on its own and never as a PASS" 1 "$NOTRUN"
  echo "records-gate selftest: $PASSN pass, $FAILN fail, $NOTRUN not run"
  [ "$FAILN" -eq 0 ]
}

# ── THE TWO NON-RUN ARMS, PLACED HERE BECAUSE THEY READ THE LISTS ABOVE AND MUST NOT RUN THE LOOP BELOW. ─────
if [ "${1:-}" = "--entries" ]; then entries_live; exit 0; fi
if [ "${1:-}" = "--selftest" ]; then selftest; exit $?; fi

# THE ENTRY-LIST RATCHET RUNS BEFORE THE FILE LOOP, because a list that has lost a member gives a clean verdict
# over the members it still has, and that clean verdict is the thing control (e) exists to make impossible.
entries_ratchet || exit 1

REGTMP="$(mktemp -d 2>/dev/null || true)"
if [ -z "$REGTMP" ] || [ ! -d "$REGTMP" ]; then
  say "FAST GATE REFUSED - mktemp -d gave no usable directory, so the records ratchet cannot be staged."
  say "Refusing rather than skipping: this block is the only protection the root-level records have now that"
  say "classify() no longer forces them."
  exit 1
fi
trap 'rm -rf "$REGTMP"' EXIT

# blobsize <rev> <path> -> prints the blob's byte size, or MISSING, or NOTBLOB.
# WHY THE TYPE IS CHECKED. #509's antagonist A found that `git rev-parse --verify "<rev>:<path>"` resolves a
# DIRECTORY to a tree id just as happily as a file to a blob, and the first draft of this block then ran
# `cat-file blob` on it with no exit check: the redirect truncated the staged copy to 0 bytes, the prefix
# comparison became empty-against-empty, and the block PRINTED ITS OWN SUCCESS SENTENCE - verbatim the failure
# its own header says it refuses. A demonstrated it end to end with the register moved under a directory of the
# same name: 11 live held rows to 0, held.sh not-held, FAST GATE GREEN, certified by this ratchet. That is
# CLAUDE.md's non-empty-denominator rule arriving at the instrument, and it is why the size is asserted below
# in its own say rather than as a conjunct. `^{blob}` does NOT work here - A measured it: `git rev-parse
# --verify "<sha>:<path>^{blob}"` answers `fatal: Needed a single revision`, exit 128, on a real blob. The
# working form is `cat-file -t`, which answers blob, tree, or fails with exit 128 when the path is absent.
blobtype(){ $GIT cat-file -t "$1:$2" 2>/dev/null || echo MISSING; }

# PARSE-STABILITY, per jobs/the-guard-registers-cannot-leave-force-until-the-ratchet-speaks-the-consumers-language-2026-10-10
# AND AS CORRECTED BY jobs/records-gates-new-parse-stability-arm-changes-no-verdict-and-its-headline-control-passes-on-the-arm-it-supersedes-2026-10-13.
#
# WHAT THIS ARM IS. The TEXT check above tests BYTES; the registers' consumers read LINES THROUGH grep. gates/held.sh's
# live_rows() and gates/buildnum.sh's rows() both pipe the file through `grep -v '^[[:space:]]*#' | awk -F'\t' ...`,
# and GNU grep switches to binary mode and suppresses the matching lines when a byte trips its own heuristic. This arm
# re-reads each register through its consumer's OWN pipeline over the base and the head blob and refuses if the row
# count the consumer sees FALLS, or if the consumer saw NO rows at base (nothing to fall from).
#
# WHAT IT DOES NOT DO ON THIS TOOLCHAIN, MEASURED AND NOT ARGUED: THE FALL COMPARISON CHANGES NO VERDICT HERE. Over the
# thirteen hostile inputs of TC-SUITE-RG-001 in the selftest above, this door and the same door with the fall comparison
# patched out return the same exit code on thirteen of thirteen. That follows from a second measurement, which C12 pins
# for both registers: appending each of the 256 byte values in turn to a real-shaped register, exactly ONE (0x00) makes
# the consumer's own pipeline read fewer rows, and TEXT refuses that byte before this arm is reached. The first
# header on this block presented the arm as the fix for the grep class;
# on this toolchain TEXT already closes that class and the fall comparison adds nothing to it.
#
# WHAT IT IS FOR, THEN: a DRIFT TRIPWIRE. If a grep or a locale arrives that drops rows on some OTHER byte, TEXT will not
# know that byte and this arm will, because it asks the reader instead of listing bytes. THAT CLAIM IS SHOWN ONLY UNDER
# SIMULATED DRIFT - a grep shim on PATH, labelled SIMULATED DRIFT in the selftest - and has never been observed in
# production. It is a tripwire for a toolchain this repository does not pin, not the fix for one it has.
#
# WHAT DOES CHANGE A VERDICT ON THE REAL TOOLCHAIN is the DENOMINATOR guard: a consumer that sees ZERO rows at base cannot
# show a fall (nothing is below zero), so "the count did not fall" would be credited over nothing. That is refused in
# its own sentence, in the shape of the zero-byte and zero-line guards above (selftest C10).
#
# WHY IT RUNS LAST. When it speaks, TEXT, NOSHRINK and - for the APPENDONLY files - LENGTH, the line boundary and PREFIX
# have all passed, so the sentence it prints is TRUE when it prints it. It first ran BEFORE them and refused an
# ordinary two-row deletion with the sentence "even though the bytes verify as appended", while the door as it stood
# before that arm landed (5ede631) refused the same input as NOSHRINK, which was the real reason.
#
# WHAT IT DOES NOT RUN, DECLARED. gates/held.sh's match_rows() (NF>=2 && $1 !~ /^-/) is NOT implemented here; only
# live_rows() (NF>=6 && $1 !~ /^-/) for held-trees.tsv and rows() for build-numbers.tsv are. A corruption visible only
# to a row of two to five fields is not seen by this arm. The two pipelines below are COPIED from those scripts, not
# re-derived, and a change to either must be mirrored here by hand.
#
# Only gates/held-trees.tsv and gates/build-numbers.tsv have a known grep-based consumer in this project (FEEDBACK-
# INBOX.md and DECISIONS-LOG.md are read as prose, not piped through grep|awk by any shipped tool). Every other file
# gets the SENTINEL NO-CONSUMER, which is not a number and so cannot be read as a count of zero. [The old arm answered
# with the empty string, which a test for non-empty could not tell from a consumer that had nothing to say.]
# consumer_row_count() itself is defined above selftest(), under "THE CONSUMERS' OWN ROW COUNTS", because C12 calls it.

RECBAD=""
# clear_only_diff <basefile> <headfile>: exit 0 iff every base line that differs at head is a sanctioned
# dash-clear (see RATCHET_CLEARPREFIX above). On 0 it prints "cleared=<n>"; on 1 it prints the reason, naming the
# line and the field, so the refusal is as specific as the PREFIX one it replaces. It asserts the head is not
# SHORTER in lines, which is what keeps a deletion-plus-append from passing as a clear; NOSHRINK above already
# refuses a plain shortening, so this is the belt to that brace rather than its only statement.
clear_only_diff(){
  awk '
    FNR==NR { nb=FNR; B[FNR]=$0; next }
    { nh=FNR; H[FNR]=$0 }
    END{
      if (nb+0 == 0) { print "the base read as zero lines, so nothing could be compared"; exit 1 }
      if (nh+0 < nb+0) { print "the head has " nh+0 " line(s) against " nb+0 " at base, so a row was removed"; exit 1 }
      for (i=1;i<=nb;i++) {
        if (B[i]==H[i]) continue
        kb=split(B[i],fb,"\t"); kh=split(H[i],fh,"\t")
        if (kb!=kh) { print "line " i ": the field count changed, " kb " to " kh; exit 1 }
        if (fh[1] != "-" fb[1]) {
          print "line " i ": field 1 reads [" substr(fh[1],1,24) "] where the only sanctioned change to [" substr(fb[1],1,24) "] is a leading dash"; exit 1 }
        for (j=2;j<=kb;j++) {
          if (fb[j]==fh[j]) continue
          if (j<=5) { print "line " i ": field " j " changed under the clear, and fields 2 to 5 are the KEYS (sha, build number, timestamp, runId)"; exit 1 }
          if (fb[j]=="") continue
          if (index(fh[j], fb[j]) != 1) { print "line " i ": field " j " was REWRITTEN, not appended to - the header sanctions appending to the reason and nothing else"; exit 1 }
        }
        c++
      }
      print "cleared=" c+0
      exit 0
    }' "$1" "$2"
}

# THE LISTED NAMES' EDITS [batch 18, #557], judged before the two loops below ask for them; see names_judge above. NAMED[file] is the
# blob after the names, for a pair that held. A judge that could not run licenses nothing and refuses.
declare -A NAMED=(); NAMEDN=0
if [ "$($GIT rev-parse --quiet --verify "$BASEFULL:gates/names-out.tsv" 2>/dev/null)" != "$($GIT rev-parse --quiet --verify "$HEAD:gates/names-out.tsv" 2>/dev/null)" ]; then
  NJ="$(names_judge "$BASEFULL" "$HEAD" 2>/dev/null)" || RECBAD="${RECBAD}gates/names-out.tsv: NAMES - the register could not be judged (is node here?), so no edit it lists is accepted.\n"
  while IFS=$'\t' read -r v f a; do
    case "$v" in OK) NAMED[$f]="$a"; NAMEDN=$((NAMEDN+1)) ;; NO) RECBAD="${RECBAD}gates/names-out.tsv: NAMES - the row of $f is refused: $a.\n" ;; esac
  done <<< "$NJ"
  [ "$NAMEDN" -gt 0 ] && say "    gates/names-out.tsv: $NAMEDN listed file(s) accepted, in which nothing but names changed [QA52]."
fi

for f in $RATCHET_APPENDONLY $RATCHET_NOSHRINK; do
  case " $RATCHET_APPENDONLY " in *" $f "*) MODE=appendonly ;; *) MODE=noshrink ;; esac
  CLRN=0   # how many rows THIS pair cleared on THIS file, set only on the sanctioned-clear path below
  bt="$(blobtype "$BASEFULL" "$f")"; ht="$(blobtype "$HEAD" "$f")"
  bb="$($GIT rev-parse --quiet --verify "$BASEFULL:$f" 2>/dev/null || true)"
  hb="$($GIT rev-parse --quiet --verify "$HEAD:$f" 2>/dev/null || true)"
  if [ "$bt" = MISSING ]; then
    say "    $f: absent at base ($MODE) - no base content exists to protect."
    continue
  fi
  if [ "$bt" != blob ]; then
    RECBAD="$RECBAD$f: BASE is a $bt, not a blob, so no ratchet over it means anything. Run FULL.\n"; continue
  fi
  if [ "$bb" = "$hb" ] && [ "$ht" = blob ]; then
    say "    $f: untouched by this commit ($MODE, same blob id at base and head)."
    continue
  fi
  if [ "$ht" = MISSING ]; then
    RECBAD="$RECBAD$f: GONE - present at base, absent at head. A records commit may not delete a record.\n"; continue
  fi
  if [ "$ht" != blob ]; then
    RECBAD="$RECBAD$f: HEAD is a $ht, not a blob (replaced by a directory?). Run FULL.\n"; continue
  fi
  [ -n "${NAMED[$f]:-}" ] && bb="${NAMED[$f]}"   # a listed names' edit: the blob after it takes the base's place
  $GIT cat-file blob "$bb" > "$REGTMP/base" 2>/dev/null || { RECBAD="$RECBAD$f: could not read the BASE blob.\n"; continue; }
  $GIT cat-file blob "$hb" > "$REGTMP/head" 2>/dev/null || { RECBAD="$RECBAD$f: could not read the HEAD blob.\n"; continue; }
  nb="$(wc -c < "$REGTMP/base" | tr -d ' ')"; nb="${nb:-0}"
  nh="$(wc -c < "$REGTMP/head" | tr -d ' ')"; nh="${nh:-0}"
  # THE DENOMINATOR, ASSERTED IN ITS OWN say AND NEVER AS A CONJUNCT [prompts/common, CLAUDE.md].
  if [ "$nb" -eq 0 ] 2>/dev/null; then
    RECBAD="$RECBAD$f: the BASE blob is ZERO BYTES, so every comparison below would pass over nothing.\n"; continue
  fi
  # TEXT: no NUL and no C0 control byte but tab, newline, CR. Non-ASCII is fine and must be.
  CTL="$(LC_ALL=C tr -d '\11\12\15\40-\377' < "$REGTMP/head" | wc -c | tr -d ' ')"; CTL="${CTL:-0}"
  if [ "$CTL" -ne 0 ] 2>/dev/null; then
    RECBAD="$RECBAD$f: TEXT - the head blob carries $CTL control byte(s) outside tab/newline/CR. grep goes\n"
    RECBAD="$RECBAD    binary on a NUL and SUPPRESSES the matching lines, so every grep-based consumer of this\n"
    RECBAD="$RECBAD    file silently reads fewer rows while the bytes all verify as appended [#509 antagonist B].\n"
    continue
  fi
  # COUNTED WITH awk AND NOT WITH `grep -c '' || echo 0`, AND THIS IS #509's OWN WORST BUG, FOUND BY READING
  # ITS OWN LOG LINE AFTER A CONTROL THAT PASSED. `grep -c '' < an-empty-file` PRINTS 0 *AND EXITS 1*, so the
  # `|| echo 0` fallback ran as well and the captured value was TWO LINES, "0\n0". `[ "$LH" -lt "$LB" ]` on that
  # is not an integer comparison: it errors, the `if` is false, and THE REFUSAL NEVER HAPPENS. So NOSHRINK could
  # not fire on an EMPTY head - the single most important case it exists for - and the block printed its own
  # success sentence while naming the two numbers that contradict it: "HANDOFF.md: no shrink and no control bytes
  # (103 lines at base, 0...)". Control (h) masked it because every file it gutted still had a non-empty head or
  # was caught by APPENDONLY's LENGTH arm instead. `awk END{print NR}` exits 0 always, prints 0 for an empty
  # file, and counts a final line with no trailing newline - which is the count a consumer actually sees.
  LB="$(awk 'END{print NR}' "$REGTMP/base" 2>/dev/null)"; LB="${LB:-0}"
  LH="$(awk 'END{print NR}' "$REGTMP/head" 2>/dev/null)"; LH="${LH:-0}"
  # THE DENOMINATOR AGAIN, IN ITS OWN say. A base of zero lines makes NOSHRINK unfalsifiable.
  case "$LB" in ''|*[!0-9]*) RECBAD="$RECBAD$f: the base line count did not read as a number, so NOSHRINK cannot be evaluated.\n"; continue ;; esac
  case "$LH" in ''|*[!0-9]*) RECBAD="$RECBAD$f: the head line count did not read as a number, so NOSHRINK cannot be evaluated.\n"; continue ;; esac
  if [ "$LB" -eq 0 ]; then
    RECBAD="$RECBAD$f: the BASE is ZERO LINES, so NOSHRINK would pass over nothing.\n"; continue
  fi
  if [ "$LH" -lt "$LB" ]; then
    RECBAD="$RECBAD$f: NOSHRINK - $LH lines at head against $LB at base. A records commit may grow a record\n"
    RECBAD="$RECBAD    and may not shorten one.\n"
    continue
  fi
  ESTAB="TEXT and NOSHRINK"
  if [ "$MODE" = appendonly ]; then
    if [ "$nh" -lt "$nb" ] 2>/dev/null; then
      RECBAD="$RECBAD$f: LENGTH - $nh bytes at head against $nb at base, so content was removed or truncated\n"
      continue
    fi
    # AN APPEND MUST START AT A LINE BOUNDARY, OR IT IS NOT AN APPEND. #509's antagonist B found that the byte
    # prefix test never requires this, and antagonist A then measured the live case: README.md's last byte at
    # HEAD is 0x72, not a newline, so any "append" to it concatenates onto the last existing line - rewriting
    # it - while the byte prefix verifies and the line count does not move. gates/held.sh appends a row with a
    # bare `>>` and no newline guard, where gates/buildnum.sh has ensure_nl() for exactly this reason. So the
    # base must END IN A NEWLINE before an append can be credited, and when it does not this is REPORTED and
    # never credited [CLAUDE.md: a missing denominator is reported, never credited]. Measured at this base: all
    # four APPENDONLY files end in 0x0a, so this reports nothing today and guards the arm rather than the tree.
    if [ "$(tail -c 1 "$REGTMP/base" | od -An -tx1 | tr -d ' \n')" != "0a" ]; then
      RECBAD="$RECBAD$f: the BASE does not end in a newline, so a byte append would extend its LAST ROW rather\n"
      RECBAD="$RECBAD    than add one. Not credited as append-only. Fix the writer (see gates/buildnum.sh ensure_nl).\n"
      continue
    fi
    head -c "$nb" "$REGTMP/head" > "$REGTMP/prefix" 2>/dev/null
    if ! cmp -s "$REGTMP/prefix" "$REGTMP/base"; then
      WHERE="$(cmp "$REGTMP/prefix" "$REGTMP/base" 2>&1 | head -1 | tr -d '%')"
      # THE DASH-CLEAR FALLBACK, for the registers whose own header prescribes it and for no others.
      CLRW=""; CLROK=no
      case " $RATCHET_CLEARPREFIX " in
        *" $f "*) CLRW="$(clear_only_diff "$REGTMP/base" "$REGTMP/head" 2>&1)" && CLROK=yes ;;
      esac
      if [ "$CLROK" = yes ]; then
        CLRN="$(printf '%s' "$CLRW" | sed -n 's/^cleared=\([0-9]*\)$/\1/p')"; : "${CLRN:=0}"
        # ACCEPTED, AND IT SAYS SO RATHER THAN PASSING QUIETLY: a door that silently stops refusing a class is
        # how a guard register stops being evidence, and a reader of this log must be able to see which rows
        # were credited as cleared.
        # SAID WITH `say` AT THE POINT OF ACCEPTANCE, NOT ACCUMULATED, and the file's own closing comment is
        # why: this door prints NO summary line on the clean path, as a measured decision about fastgate's
        # stdout and log being byte-identical on a clean pair. A `say` here cannot reach a clean pair - it
        # fires only where the byte prefix differed, i.e. only on pairs this door used to REFUSE - so the
        # equality that comment protects is untouched, and a door that silently stopped refusing a class
        # would be how a guard register stops being evidence.
        say "$f: CLEAR - the byte prefix differs and every differing base row is a sanctioned dash-clear"
        say "    ($CLRW), which this register's own header at :40-42 prescribes. Deletion, renumbering, a key"
        say "    field changed under the clear, a rewritten reason and a mid-file insertion are all still refused."
        ESTAB="TEXT, NOSHRINK, LENGTH, the line boundary and the sanctioned dash-clear"
      else
        RECBAD="$RECBAD$f: PREFIX - the $nb bytes present at base are NOT byte-identical at head [$WHERE]. A row\n"
        RECBAD="$RECBAD    was edited in place, renumbered, removed, or inserted mid-file.\n"
        [ -n "$CLRW" ] && RECBAD="$RECBAD    It is not a sanctioned dash-clear either: $CLRW\n"
        continue
      fi
    else
      ESTAB="TEXT, NOSHRINK, LENGTH, the line boundary and PREFIX"
    fi
  fi
  # PARSE STABILITY, LAST ON PURPOSE (the header above consumer_row_count says why). By here TEXT, NOSHRINK and - for the
  # APPENDONLY files - LENGTH, the line boundary and PREFIX have passed, and ESTAB names which, so the sentence below is
  # true when it prints. THE SENTINEL, NOT THE EMPTY STRING: the old test was `[ -n "$CB" ] && [ -n "$CH" ]`, and a
  # consumer that sees nothing printed the string 0, which is non-empty and passed it.
  CB="$(consumer_row_count "$f" "$REGTMP/base")"
  if [ "$CB" != "NO-CONSUMER" ]; then
    CH="$(consumer_row_count "$f" "$REGTMP/head")"
    case "$CB" in ''|*[!0-9]*) RECBAD="$RECBAD$f: PARSE STABILITY - the consumer's row count at BASE did not read as a number, so it cannot be compared.\n"; continue ;; esac
    case "$CH" in ''|*[!0-9]*) RECBAD="$RECBAD$f: PARSE STABILITY - the consumer's row count at HEAD did not read as a number, so it cannot be compared.\n"; continue ;; esac
    # THE DENOMINATOR, IN ITS OWN say AND NEVER AS A CONJUNCT [prompts/common, CLAUDE.md] - the third of three siblings:
    # the zero-byte base above, the zero-line base below, and this.
    if [ "$CB" -eq 0 ]; then   # PARSE-DENOMINATOR-GUARD
      RECBAD="$RECBAD$f: PARSE STABILITY - $f's own consumer sees ZERO rows at BASE, so a fall in its count cannot be\n"
      RECBAD="$RECBAD    measured and 'did not fall' would be credited over nothing. REPORTED, NEVER CREDITED. Run FULL.\n"
      continue
    fi
    if [ "$CH" -lt "$CB" ]; then   # PARSE-STABILITY-FALL
      # A CLEARED ROW IS *MEANT* TO STOP BEING LIVE, so this arm is the second half of the same contradiction
      # and fixing only the byte arm left it half fixed [#544, item (18+1)]. MEASURED: with the PREFIX arm
      # repaired, `records-gate.sh 7353e67^ 7353e67` still exited 1 here - the consumer read 8 live rows at
      # head against 9 at base, which is exactly what one dash-clear does. So the fall is allowed UP TO the
      # number of rows this pair cleared and not one more: a pair that clears one row and loses two live rows
      # is still refused, and a file that cleared nothing has CLRN=0 and this arm is exactly as strict as it
      # was. (894f583 passed the byte arm and then this one only because it cleared three rows and appended
      # three, so its net live count did not move - luck, not coverage, which is why this is written against
      # the mechanism and not against that pair.) The `if` line above is unchanged on purpose: the
      # TC-SUITE-RG-001 driver seds that exact text to defang the comparison and pins the diff at two lines.
      if [ $(( CB - CH )) -le "$CLRN" ]; then
        say "    $f: the consumer reads $CH live row(s) at head against $CB at base, a fall of $(( CB - CH ))"
        say "        within the $CLRN row(s) this pair CLEARED. A cleared row is meant to stop being live."
      else
      RECBAD="$RECBAD$f: PARSE STABILITY - $f's own consumer reads $CH row(s) at head against $CB at base, a FALL\n"
      RECBAD="$RECBAD    that the checks before this one did not catch (they passed: $ESTAB). Something in the head blob\n"
      RECBAD="$RECBAD    makes the consumer's own grep|awk pipeline drop rows it read at base\n"
      RECBAD="$RECBAD    [jobs/the-guard-registers-cannot-leave-force-until-the-ratchet-speaks-the-consumers-language-2026-10-10].\n"
      [ "$CLRN" -gt 0 ] && RECBAD="$RECBAD    This pair cleared $CLRN row(s), which would excuse a fall of at most that many.\n"
      continue
      fi
    fi
  fi
  if [ "$MODE" = appendonly ]; then
    say "    $f: append-only BY VALUE ($nb base bytes all identical at head; $((nh-nb)) appended, $((LH-LB)) lines, 0 control bytes)."
  else
    say "    $f: no shrink and no control bytes ($LB lines at base, $LH at head; $nb -> $nh bytes)."
  fi
done
# ── FROZEN: AN ARCHIVED GATE LOG IS NEVER EDITED [#545, item (96); jobs/the-records-tier-permits-rewriting-a-gate-log-and-one-
# rewritten-line-defeats-the-held-register-2026-10-16, P1]. fastgate.sh refused DELETING claude/agents/gatelogs/<N>.log by
# name and let a ONE-LINE REWRITE of the same file through, and antagonist B of #524 measured the consequence: the gated sha
# on the `ref:` line rewritten took verify-log.sh from "REFUSED (held tree)" to "OK ... not held", because
# gates/held-trees.tsv keys on strings that live INSIDE those logs. A gate log is written once, so the mode is stricter than
# APPENDONLY: every log present at BASE must have the SAME BLOB at HEAD - an append could add a new last line, which is
# exactly the line verify-log.sh reads. New logs are free. A deletion is left to the GONE guard that already names it.
# Silent on the clean path, like everything else here (see the note at the bottom of this file).
# SCOPE [#554 seat B4, the #554 suite's RECORDS DOOR REFUSED on claude/agents/gatelogs/README.md]: the rule is about ARCHIVED ARTEFACTS,
# and this loop used to take every file in the folder. What it protects: the gate logs (*.log), whose sha and md5 gates/held-trees.tsv,
# gates/held.sh and gates/verify-log.sh read, and the folder's other measured artefact, 553-gate-series-dryrun.tsv (*.tsv) - the TSV
# gates/gate-series.sh wrote for #553's dry run, a record of a measurement nobody should rewrite after the fact even though no tool reads
# it back. README.md is prose ABOUT the logs (B3's item 32 recorded his q22 ruling in it, 113c2a8d and f5716546): no tool reads it, it is
# in no ratchet list, so it takes the ordinary records rule - edited freely, like HANDOFF.md. FROZEN_RE names the artefacts; the selftest's
# C14c stubs it back to the whole folder and shows that is what refused the README.
while IFS= read -r gl; do
  [ -n "$gl" ] || continue
  gb="$($GIT rev-parse --quiet --verify "$BASEFULL:$gl" 2>/dev/null || true)"
  gh="$($GIT rev-parse --quiet --verify "$HEAD:$gl" 2>/dev/null || true)"
  [ -n "$gh" ] || continue
  if [ "$gb" != "$gh" ] && [ -z "${NAMED[$gl]:-}" ]; then   # NAMED: exactly the listed pair of blobs [batch 18, #557]
    RECBAD="$RECBAD$gl: FROZEN - an archived gate log was EDITED in place (blob ${gb:0:12} at base, ${gh:0:12} at head).\n"
    RECBAD="$RECBAD    gates/held-trees.tsv keys on the sha and md5 inside these logs, so one rewritten line can turn\n"
    RECBAD="$RECBAD    'REFUSED (held tree)' into 'OK ... not held' [#524 antagonist B]. A gate log is written once.\n"
  fi
done < <($GIT ls-tree -r --name-only "$BASEFULL" -- claude/agents/gatelogs/ 2>/dev/null | grep -E "$FROZEN_RE")
if [ -n "$RECBAD" ]; then
  say ""
  say "FAST GATE REFUSED - a ratcheted record was not appended to or grown, it was CHANGED:"
  printf "%b" "$RECBAD" | sed 's/^/    /' | tee -a "$LOG"
  say "These files are what this project knows. held-trees.tsv is the only carrier of a previous run's refusal"
  say "to ship a tree [#450]; build-numbers.tsv is the non-reuse register [#454]; CLAUDE.md is the one file"
  say "every build session reads before it acts; FEEDBACK-INBOX.md is append-only by CLAUDE.md's own rule."
  say "If the change is deliberate, it is not a records commit. Run the FULL suite."
  exit 1
fi

# ── NO SUMMARY LINE ON THE CLEAN PATH, AND THAT IS A MEASURED DECISION RATHER THAN AN OMISSION. ─────────────
# This file first ended with `say "records gate: N ratcheted record(s) checked, none changed."`, which is the
# obvious thing for a door with an identity to print. THE EQUALITY MEASUREMENT REFUSED IT: over six commit
# pairs against a clone of origin/main, fastgate.sh's stdout and its log were byte-identical before and after
# the extraction on FOUR - every refusal and both FULL-SUITE verdicts - and differed on the two clean-records
# pairs by exactly that one added line. One line in a log is not nothing: this project's own history is a
# footer total computed from a log (#419), a verify-log.sh that counts suite sections, and three "thin log"
# files whose footers were right and whose bodies were not (#405). A part (1) whose whole claim is that it
# changes no behaviour does not get to add a line to the record on the way past. The line comes back, if it is
# wanted, in the commit that makes this door a refusal on the full-suite path - where the output is new anyway.
# The per-file lines the body already prints are the identity; they were there before and they are unchanged.
exit 0
