#!/usr/bin/env bash
# gates/build.sh "#373"  -> bundles chess.jsx (via entry.jsx) into <repo>/app.js with the build stamp.
# Refuses: a missing/odd build number, A BUILD NUMBER ALREADY ON gates/build-numbers.tsv (see below), a bundle
# without createRoot (#351 white screen), a bundle without the stamp, a bundle node --check rejects.
# Prints bytes, md5 and the stamp.
# Writes on a real build: app.js, what app-settings.json says into the files that say it, host/files.tsv (the folder for the host: its files and their sizes), a register row.
# Env: CT_RUNID your runId, used to attribute the register row and to tell YOUR build numbers from another
#      run's - set it on every build; CT_STAMP_TIME overrides the time (tests only, validated since #529); CT_OUT a trial bundle
#      path; CT_RENUM=1 overrides the build-number refusal; CT_SETTINGS=<file> (with CT_OUT) a trial with six other values of app-settings.json.
#
# ── THE BUILD NUMBER IS CHECKED FOR REUSE HERE (jobs/mint-build-numbers-from-one-place, #454) ────────────────
# "#416" names two different trees because each run picked its number from what it could see. This script is the
# one place a number becomes an artefact, so it is where the refusal belongs: `gates/buildnum.sh check` runs
# BEFORE esbuild, and a number already on the register stops the build. Take one with
# `CT_RUNID=<runId> gates/buildnum.sh mint '<what this build is for>'`.
#
# BE PRECISE ABOUT WHAT THIS ENFORCES, because the first draft of this header was not and #454's antagonist A
# measured it: THIS ENFORCES NON-REUSE, NOT MINTEDNESS. `gates/build.sh '#300'` and `'#777'` both succeed - they
# are absent from the register, so they are "free" - and #777 then advances the series, so the next `mint` hands
# out #778. The run therefore still CHOOSES its number; what it can no longer do is choose one already used.
# The header first claimed the number was "no longer the run's to choose", which is PROSE: the acceptance test
# is absence from a file, and CLAUDE.md calls absence the hardest thing to measure. Stamping a number with no
# `minted` row IS REFUSED since #544 (it was a warning until then, and the header said so); refusing it changes the workflow of every lane
# that builds before minting and that change needs its own run and its own control. Filed as a job.
#
# TWO DELIBERATE HOLES, both of which would otherwise break work this project does every day:
#   * CT_OUT set means a TRIAL bundle that never touches the repo's app.js - which is how every negative control
#     in this suite is built, always under an existing number. A trial bundle is not an issued build, so the
#     check is SKIPPED, loudly. Refusing here would have broken the control workflow outright, which is the
#     larger defect: a guard that makes the project stop proving its gates is worse than an ambiguous stamp.
#   * CT_RENUM=1 overrides the refusal for a deliberate REBUILD of an existing number, and says so on stdout
#     with the rows it is overriding. It exists because reproducing a historical bundle is legitimate; it is
#     loud because #450's first draft of --ignore-held overrode SILENTLY, and that run caught it with its own
#     control. Never use it to issue new work under an old number.
# After a successful bundle, build.sh appends a `built` row itself, so every number RESOLVES to the artefacts
# stamped with it. That write is BEST EFFORT and never fails the build: a bookkeeping failure must not stop a
# bundle, or the guard becomes the outage.
set -euo pipefail
# ── THE GIT REDIRECT VARIABLES ARE SCRUBBED, ONCE, HERE [#544, item (11) of
# directOpening_2026_10_28_batch4; the class sweep of
# jobs/gatemanifest-derives-its-root-with-git-c-so-an-inherited-git-dir-switches-off-the-gate-anchor-while-the-tier-still-prints-green-2026-10-22].
# `git -C <dir>` does NOT override an inherited GIT_DIR or GIT_WORK_TREE, so a hook, a wrapper or a parent
# process that exports one makes every git call in a script answer about ANOTHER repository - and #540 measured
# the consequence: the gate anchor read NOT CHECKED at exit 0 with every verdict around it green. #540 fixed
# that one file by PINNING --git-dir and --work-tree on each call. THE SCRUB IS THE OTHER HALF AND IT IS
# STRICTLY STRONGER: pinning cannot stop GIT_OBJECT_DIRECTORY, which redirects the OBJECT STORE rather than the
# repository, and that variable alone still switched the anchor off (that job's knownLimits 48b7b4ab6433ba59,
# P3). Removing the variables leaves each script's own root derivation - cwd, or the script's location - doing
# exactly what it did before, which is why this closes the hole without changing any selection.
# WHY IT IS SAFE: nothing in this project sets these deliberately. A caller that genuinely wants another
# repository passes a path, which still works.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES \
      GIT_NAMESPACE GIT_CEILING_DIRECTORIES GIT_COMMON_DIR GIT_DISCOVERY_ACROSS_FILESYSTEM 2>/dev/null || true

N="${1:-}"
[[ "$N" =~ ^#[0-9]{3,4}$ ]] || { echo "FAIL: build number required, like: gates/build.sh '#373'"; exit 1; }
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
G="$ROOT/gates"
# ── CT_OUT MUST NOT BE THE REPO'S OWN app.js (#454, antagonist A) ───────────────────────────────────────────
# The comment below says a CT_OUT build "never touches app.js", and nothing enforced it. Demonstrated: with
# CT_OUT pointing at $ROOT/app.js, the number check was skipped as a "trial", the SHIPPED artefact was
# overwritten, and nothing was written to the register - a trial bundle quietly replacing the real one, with the
# guard switched off. Compared by realpath so a symlink or a relative path cannot route around it.
if [ -n "${CT_OUT:-}" ]; then
  _ro="$(realpath -m "$ROOT/app.js" 2>/dev/null || echo "$ROOT/app.js")"
  _co="$(realpath -m "$CT_OUT" 2>/dev/null || echo "$CT_OUT")"
  if [ "$_ro" = "$_co" ]; then
    echo "FAIL: CT_OUT resolves to the repository's own app.js ($_co)."
    echo "  That is not a trial bundle, it is a real one with the build-number check switched off."
    echo "  Drop CT_OUT to build the repo's app.js, or point it somewhere else for a trial."
    exit 1
  fi
fi
# ── the build-number refusal, before anything is compiled ────────────────────────────────────────────────────
# ── IS THIS NUMBER MINTED, AND TO THIS RUN? [#544, item (10) of directOpening_2026_10_28_batch4; item 2 of
# jobs/the-build-number-register-landed-with-a-named-remainder-2026-10-01.]
# WHAT WAS WRONG: mintedness was WARNED, not enforced, and the warning fired AFTER the bundle was written. So
# `gates/build.sh '#300'` succeeded - #300 is absent from the register, the acceptance test was ABSENCE FROM A
# FILE, and CLAUDE.md calls absence the hardest thing to measure. The run still CHOSE its number, which is the
# thing the register exists to end.
# IT IS NOW A REFUSAL ON A REAL BUILD AND A REPORTED VERDICT ON A TRIAL ONE, and both halves matter. The
# refusal is what the header has claimed all along. The reported verdict is #454's lesson: when the trial path
# SKIPPED the number call entirely, the predicate was never exercised by any test that avoided writing app.js -
# which is every test that can run while a suite is live - so the mint-then-build deadlock could not be caught.
# WHY IT COMPOSES WITH `stampable` RATHER THAN RE-DERIVING OWNERSHIP: `stampable` has already established that
# every row claiming this number is THIS RUN'S, so a `minted` row for it is this run's by construction. This
# asks the one remaining question - was the number ISSUED or merely chosen.
NBARE_CHK="${N#\#}"
minted_row(){ grep -qE "^$NBARE_CHK"$'\t'"minted"$'\t' "$G/build-numbers.tsv" 2>/dev/null; }

if [ -n "${CT_OUT:-}" ]; then
  # CHECKED BUT NOT ENFORCED, rather than skipped outright. Enforcing here would break every negative control
  # in this suite, which builds a trial bundle under an existing number on purpose. But SKIPPING the call meant
  # the trial path never exercised the predicate at all, so the mint-then-build deadlock could not be caught by
  # any test that avoided writing app.js - which is every test that can run while a suite is live (#454).
  echo "build.sh: CT_OUT is set, so this is a TRIAL bundle -> the build-number verdict is reported, not enforced:"
  if [ -x "$G/buildnum.sh" ]; then
    CT_RUNID="${CT_RUNID:-}" "$G/buildnum.sh" stampable "$N" 2>&1 | sed 's/^/    /' || true
  fi
  if minted_row; then
    echo "    minted: yes - $N has a \`minted\` row, so it was issued rather than chosen."
  else
    echo "    minted: NO - $N has no \`minted\` row. On a REAL build (no CT_OUT) this is now a REFUSAL [#544]."
  fi
elif [ ! -x "$G/buildnum.sh" ]; then
  echo "build.sh: WARNING - $G/buildnum.sh is missing or not executable, so the build number was NOT checked."
  echo "  Proceeding, because a missing tool must not stop a build - but $N may be a reuse."
elif CT_RUNID="${CT_RUNID:-}" "$G/buildnum.sh" stampable "$N" >/dev/null 2>&1; then
  # STAMPABLE, NOT MERELY ABSENT. `check` is true of any row at all, including the `minted` row this run was
  # just issued, so asking it here deadlocked mint-then-build (#454, antagonist B). `stampable` asks whether the
  # number is THIS RUN'S, which permits the happy path and the mid-run rebuild and refuses another run's number.
  "$G/buildnum.sh" stampable "$N" 2>/dev/null | sed 's/^/build.sh: /'
  # AND THE NUMBER MUST HAVE BEEN ISSUED, NOT CHOSEN [#544, item (10)]. See minted_row above.
  if ! minted_row; then
    if [ "${CT_RENUM:-}" = "1" ]; then
      echo "build.sh: CT_RENUM=1 - OVERRIDING the mintedness refusal for $N, which has no \`minted\` row."
      echo "  This bundle is being stamped with a number that was CHOSEN by this run rather than issued to it."
    else
      echo "FAIL: $N has no \`minted\` row, so it was CHOSEN by this run rather than issued to it."
      echo "  The register is what stops two trees carrying one number, and it can only do that if the number"
      echo "  comes out of it. #416 names two trees; that cost a rebase."
      echo
      echo "  Take your own number:  CT_RUNID=<your runId> gates/buildnum.sh mint '<what this build is for>'"
      echo "                         then: CT_RUNID=<your runId> gates/build.sh '<the number it printed>'"
      echo "  Trial bundle?          CT_OUT=/path/app.js gates/build.sh '$N'   (checked, reported, not enforced)"
      echo "  Deliberate exception?  CT_RENUM=1 gates/build.sh '$N'            (loud, and says so in the output)"
      exit 1
    fi
  fi
else
  RC=$?
  if [ "$RC" = "2" ]; then
    # EXIT 2 IS A USAGE OR TOOL FAULT, NOT A VERDICT ON THE NUMBER, and conflating the two sent the reader to
    # the wrong place: with the register file moved away, `build.sh '#455'` printed "rejected '#455' as a build
    # number" when #455 was fine and the TOOL was broken (#454, antagonist A). It is now diagnosed as a tool
    # fault, and it WARNS AND PROCEEDS for the same reason the missing-tool branch above does - a guard that
    # cannot answer must not become a total build outage. The asymmetry was the defect, not the strictness.
    echo "build.sh: WARNING - gates/buildnum.sh could not answer for '$N' (exit 2). Its message:"
    "$G/buildnum.sh" check "$N" 2>&1 | sed 's/^/    /' || true
    echo "  That is a USAGE OR TOOL fault (a missing or malformed register, or a number outside"
    echo "  ^#[0-9]{3,4}\$), NOT a finding about $N. Proceeding UNCHECKED, so $N may be a reuse:"
    echo "  fix the register and run \`gates/buildnum.sh check '$N'\` before you push."
  fi
  if [ "$RC" = "2" ]; then
    : # warned above; fall through to the build
  fi
  if [ "$RC" = "2" ]; then
    : # already warned; not a reuse verdict
  elif [ "${CT_RENUM:-}" = "1" ]; then
    echo "build.sh: CT_RENUM=1 - OVERRIDING the build-number refusal for $N. The rows being overridden:"
    "$G/buildnum.sh" check "$N" || true
    echo "build.sh: continuing under the override. This bundle will be a SECOND artefact under $N."
  else
    echo "FAIL: $N is not this run's to stamp."
    CT_RUNID="${CT_RUNID:-}" "$G/buildnum.sh" stampable "$N" 2>&1 | sed 's/^/    /' || true
    echo
    echo "  Take your own number: CT_RUNID=<your runId> gates/buildnum.sh mint '<what this build is for>'"
    echo "                        then build it: CT_RUNID=<your runId> gates/build.sh '<the number it printed>'"
    echo "  Deliberate rebuild of ANOTHER run's number? CT_RENUM=1 gates/build.sh '$N'   (loud, records a row)"
    echo "  Trial bundle?         CT_OUT=/path/app.js gates/build.sh '$N'   (checked but not enforced)"
    echo "  If CT_RUNID is unset, every number looks like somebody else's. Set it."
    exit 1
  fi
fi
# THE STAMP TIME IS VALIDATED, NOT ONLY THE NUMBER [#529, jobs/a-wrong-build-stamp-can-reach-main-on-an-app-changing-build-because-build-sh-does-not-validate-ct-stamp-time-2026-10-16].
# CT_STAMP_TIME went into the stamp verbatim, so a lower or a future date reached the bundle, and on an app
# changing build nothing else looked: such a commit is never stamp only, so gates/fastgate.sh's stamp arm never
# judges it, and the full suite reads the stamp as a FORMAT (gates/regress/49-home.js) and never as a date. A
# lower number and a nonsense date through this variable were measured at exit 0 on main by the #514 blind pair
# and #521 antagonist A. So the refusal belongs here, at the one place a stamp becomes an artefact, and BEFORE
# esbuild, which is also what lets a container without esbuild prove it. The tests are the fast tier's own:
#   the form YYYY-MM-DD HH:MM; a minute that exists on the Eastern clock (it must read back unchanged through
#   date, which also refuses a minute the spring change skips); not later than the wall clock plus ten minutes,
#   formatted in Eastern exactly as gates/fastgate.sh's NOW10 is; and not earlier than the stamp origin/main's
#   app.js already carries, so the home screen cannot go backwards in time.
# A TRIAL BUNDLE IS REPORTED, NOT REFUSED, for the reason the number check above gives: CT_OUT never touches the
# repository's app.js, and a negative control may need exactly the implausible stamp this refuses. NO PIPELINE:
# main's bundle goes to a temporary file and grep reads the file, because this script runs under pipefail.
if [ -n "${CT_STAMP_TIME:-}" ]; then
  ST_WHY=""
  case "$CT_STAMP_TIME" in
    20[0-9][0-9]-[01][0-9]-[0-3][0-9]" "[0-2][0-9]:[0-5][0-9]) ;;
    *) ST_WHY="is not the form YYYY-MM-DD HH:MM that gates/fastgate.sh and gates/regress/49-home.js read" ;;
  esac
  if [ -z "$ST_WHY" ]; then
    ST_RT="$(TZ=America/New_York date -d "$CT_STAMP_TIME" '+%Y-%m-%d %H:%M' 2>/dev/null || true)"
    if [ "$ST_RT" != "$CT_STAMP_TIME" ]; then ST_WHY="is not a minute that exists on the Eastern clock (it reads back as '${ST_RT:-nothing}')"; fi
  fi
  if [ -z "$ST_WHY" ]; then
    ST_NOW10="$(TZ=America/New_York date -d 'now + 10 minutes' '+%Y-%m-%d %H:%M' 2>/dev/null || true)"
    if [ -z "$ST_NOW10" ]; then ST_WHY="cannot be bounded, because the wall clock could not be read"
    elif [ "$CT_STAMP_TIME" \> "$ST_NOW10" ]; then ST_WHY="is later than the wall clock plus ten minutes ($ST_NOW10 ET), the bound gates/fastgate.sh's stamp arm uses, so it cannot be a build that has happened"; fi
  fi
  if [ -z "$ST_WHY" ]; then
    ST_TMP="$(mktemp)"
    if git -C "$ROOT" cat-file blob origin/main:app.js > "$ST_TMP" 2>/dev/null; then
      ST_MAIN="$(grep -aoE -m1 '#[0-9]{3,4} - 20[0-9]{2}-[0-9]{2}-[0-9]{2} [0-9]{2}:[0-9]{2} ET' "$ST_TMP" 2>/dev/null || true)"
      ST_MAIN="${ST_MAIN%%$'\n'*}"; ST_MDATE="${ST_MAIN#* - }"; ST_MDATE="${ST_MDATE% ET}"
      if [ -n "$ST_MAIN" ] && [ "$CT_STAMP_TIME" \< "$ST_MDATE" ]; then ST_WHY="is earlier than the stamp origin/main already serves ($ST_MAIN), so the home screen would go backwards in time"
      # ── #530 [jobs/one-of-the-four-stamp-checks-529-added-to-build-sh-is-skipped-with-nothing-printed-when-mains-app-js-has-no-stamp-the-grep-matches-2026-10-21]
      # The fourth test runs only when ST_MAIN is non-empty. cat-file can SUCCEED and the grep above still match
      # nothing, and then this check was skipped with the log silent about it: the NOTE below covered only the
      # cat-file failure. "Absence is the hardest thing to measure" [CLAUDE.md] - a check that cannot run says so.
      elif [ -z "$ST_MAIN" ]; then
        echo "build.sh: NOTE - origin/main's app.js carries no stamp of the form '#NNN - YYYY-MM-DD HH:MM ET', so CT_STAMP_TIME is not checked against main's stamp."
      fi
    else
      echo "build.sh: NOTE - origin/main has no app.js here, so CT_STAMP_TIME is not checked against main's stamp."
    fi
    rm -f "$ST_TMP"
  fi
  if [ -n "$ST_WHY" ]; then
    if [ -n "${CT_OUT:-}" ]; then
      echo "build.sh: CT_STAMP_TIME '$CT_STAMP_TIME' $ST_WHY [#529]. CT_OUT is set, so this is a TRIAL bundle and the refusal is reported, not enforced."
    else
      echo "FAIL: CT_STAMP_TIME '$CT_STAMP_TIME' $ST_WHY [#529]."
      echo "  CT_STAMP_TIME is for fixtures and trial bundles (with CT_OUT); an issued build takes the wall clock."
      exit 1
    fi
  fi
fi
[ -d "$G/node_modules/esbuild" ] || { echo "FAIL: run (cd gates && npm ci) first"; exit 1; }
# ── THE APP'S NAME, ADDRESS AND SELLER COME FROM app-settings.json [batch 18, WB1; gates/app-settings.js is the whole of it] ─────────────────
# A REAL BUILD first writes the six values into every place that shows one (index.html, the manifest, the legal pages, chess.jsx, the functions, the
# site and store files), so changing that one file and building changes them all; commit what it wrote. A TRIAL (CT_OUT) writes nothing in the tree: it
# bundles a filled copy of chess.jsx, and with CT_SETTINGS=<another settings file> it also writes the filled pages into <CT_OUT>.site, which is a
# whole trial of six other values. A chess.jsx from before WB1 has no settings line: a trial builds it as it is and says so, a real build refuses.
SETT="$G/app-settings.js"
if [ -n "${CT_SETTINGS:-}" ] && [ -z "${CT_OUT:-}" ]; then
  echo "FAIL: CT_SETTINGS is for a trial bundle, so CT_OUT must be set too. A real build reads app-settings.json."; exit 1
fi
if [ -z "${CT_OUT:-}" ]; then
  node "$SETT" write || { echo "FAIL: app-settings.json could not be written into the app's files (the line above says why)."; exit 1; }
fi
B="$G/.build"; rm -rf "$B"; mkdir -p "$B"
cp "$ROOT/chess.jsx" "$B/chess.jsx"; cp "$G/entry.jsx" "$B/entry.jsx"
if [ -n "${CT_OUT:-}" ]; then
  SETRC=0; node "$SETT" out "$B/filled" --only chess.jsx ${CT_SETTINGS:+--settings "$CT_SETTINGS"} > "$B/filled.txt" 2>&1 || SETRC=$?
  if [ "$SETRC" = 0 ]; then cp "$B/filled/chess.jsx" "$B/chess.jsx"
  elif [ "$SETRC" = 3 ] && [ -z "${CT_SETTINGS:-}" ]; then echo "build.sh: NOTE - this chess.jsx has no app-settings line (a tree from before WB1), so the trial is built from it as it is."
  else cat "$B/filled.txt"; echo "FAIL: the settings could not be written into the trial's chess.jsx."; exit 1; fi
fi
ln -s "$G/node_modules" "$B/node_modules"
# THE STAMP CARRIES ITS SOURCE (#547, item (1); jobs/the-build-number-register-landed-with-a-named-remainder-2026-10-01,
# item 4). " (src <first 12 hex of the md5 of the chess.jsx actually compiled>)" follows "ET", so a stamp seen on
# Home or in a bug report names the SOURCE tree, which survives a rebuild in a new minute where the bundle md5 does
# not. Every stamp reader under gates/ matches "#NNN - YYYY-MM-DD HH:MM ET" unanchored at the end, except gates.sh's
# bundle_stamp (which reads the quoted define and was widened in this same commit) and 49-home TC-HM-022 (widened
# to an optional suffix, with TC-HM-052 asserting the suffix is there).
SRC12="$(md5sum "$B/chess.jsx" | cut -c1-12)"
STAMP="$N - ${CT_STAMP_TIME:-$(TZ=America/New_York date '+%Y-%m-%d %H:%M')} ET (src $SRC12)"
ESB="$G/node_modules/.bin/esbuild"
# 1) compile check (warnings count as failures, as deploy.py did)
CC=$("$ESB" "$B/chess.jsx" --bundle --external:react --external:react-dom --outfile=/dev/null --log-level=warning 2>&1 || true)
if [ -n "$CC" ]; then echo "FAIL: compile check:"; echo "$CC" | head -20; exit 1; fi
# 2) bundle with the stamp
"$ESB" "$B/entry.jsx" --bundle --format=iife --jsx=automatic --minify \
  --define:process.env.NODE_ENV='"production"' --define:__BUILD__="\"$STAMP\"" --outfile="$B/app.js" --log-level=warning
node --check "$B/app.js" || { echo "FAIL: node --check"; exit 1; }
grep -q 'createRoot' "$B/app.js" || { echo "FAIL: bundle has no createRoot (chess.jsx bundled instead of entry.jsx?)"; exit 1; }
grep -qF "$STAMP" "$B/app.js" || { echo "FAIL: stamp '$STAMP' not in bundle"; exit 1; }
grep -qF '"18.3.1"' "$B/app.js" || { echo "FAIL: React 18.3.1 not in bundle"; exit 1; }
OUT="${CT_OUT:-$ROOT/app.js}"   # CT_OUT=/some/path builds a trial bundle without touching the repo's app.js (CT_APP serves it)
cp "$B/app.js" "$OUT"
if [ -n "${CT_SETTINGS:-}" ]; then node "$SETT" out "$OUT.site" --settings "$CT_SETTINGS" || { echo "FAIL: the trial's pages could not be written."; exit 1; }; fi
echo "BUILD OK: $STAMP  -> $OUT  bytes=$(stat -c %s "$OUT")  md5=$(md5sum "$OUT" | cut -c1-12)"
# ── THE FOLDER FOR THE HOST [WB15, batch 18; host/build.js] ─────────────────────────────────────────────────────
# host/files.tsv names every file that goes to the host with its size, and app.js has another size on every build. So a real build writes that list; commit what it writes.
# A file the app now loads and the list does not know is a question for a person (node host/build.js accept), not a reason to stop the bundle: it is said here, and gate 614 is
# red until it is answered.
if [ -z "${CT_OUT:-}" ] && [ -f "$ROOT/host/build.js" ]; then
  node "$ROOT/host/build.js" list || echo "build.sh: NOTE - the folder for the host cannot be made from this tree (the line above says why). The bundle stands."
fi
# ── record the triple so the number RESOLVES to this artefact (point 2 of the minting job) ───────────────────
# Only for a real bundle: a trial bundle is not an issued build. Never fatal - `|| true` and a set -e guard,
# because a register that can stop a build has become the outage it was written to prevent.
if [ -z "${CT_OUT:-}" ] && [ -x "$G/buildnum.sh" ]; then
  # HASH THE SOURCE THAT WAS ACTUALLY COMPILED (#454, antagonist A). esbuild builds $B/chess.jsx, a copy taken
  # at the top of this script; re-reading $ROOT/chess.jsx here would record a sourceMd5 that was never built if
  # the tree changed during the bundle. $B/chess.jsx IS the compiled input, byte for byte.
  # CT_RUNID IS THE ONE ATTRIBUTION build.sh NEVER ASKED FOR (#454, antagonist B): `mint` and `add` both refuse
  # without it on the grounds that an untraceable number is "the #416 defect with extra steps", and `record` -
  # the path that runs on EVERY build - defaulted silently to unknown-run. Warned here rather than made fatal,
  # because failing a good bundle over a bookkeeping field is the guard becoming the outage.
  if [ -z "${CT_RUNID:-}" ]; then
    echo "build.sh: WARNING - CT_RUNID is unset, so $N's register row will read 'unknown-run'."
    echo "  Re-run as CT_RUNID=<your runId> gates/build.sh '$N' to leave a traceable row."
  fi
  BMD5="$(md5sum "$OUT" | cut -c1-12)"; SMD5="$(md5sum "$B/chess.jsx" | cut -c1-12)"
  "$G/buildnum.sh" record "$N" "$BMD5" "$SMD5" || echo "build.sh: WARNING - could not record $N in the register (build itself is fine)."
  # MINTEDNESS IS WARNED, NOT ENFORCED - see the header. A number with no `minted` row was chosen by this run
  # rather than issued to it, which is the thing the register exists to end; it is surfaced here so the choice
  # is visible in the build output rather than only discoverable by reading the register later.
  # #456: THIS GREP CARRIED THE '#' AND THE REGISTER NEVER DOES, so it matched nothing and the NOTE below
  # fired on EVERY build - including the first correctly minted one, which was this one. Measured at
  # 2026-10-01T23:33Z on a register holding 2 `minted` rows: `grep -cE "^#456\tminted\t"` is 0 and the same
  # grep with the '#' stripped is 1, and `grep -c '^#[0-9]'` over the whole file is 0, so no row has ever
  # carried it. Every other consumer (`stampable`, `record`) normalises the number; this one did not.
  # IT IS THE ALARM-THAT-IS-ALWAYS-WRONG FAILURE CLAUDE.md RECORDS AT #454, one turn worse: that one was
  # wrong 4 times in 5, this one was wrong 5 times in 5, and it told the run that had just followed the
  # documented mint-then-build sequence that it had chosen its own number. The one column that proves the
  # happy path ran was therefore unreadable by the only thing that reads it.
  # #544: THIS IS NO LONGER THE ONLY THING MINTEDNESS GETS - it is a REFUSAL before the build now (see
  # minted_row above). Reaching here without a `minted` row therefore means an escape was taken, and the note
  # says which rather than pretending the choice was free.
  NBARE="${N#\#}"
  if ! grep -qE "^$NBARE"$'\t'"minted"$'\t' "$G/build-numbers.tsv" 2>/dev/null; then
    echo "build.sh: NOTE - $N has no \`minted\` row, so it was CHOSEN by this run, not issued to it."
    # SPELLED OUT RATHER THAN NESTED, because the nested form printed "CT_RENUM=11": with CT_OUT unset, both
    # `${CT_OUT:-${CT_RENUM:+CT_RENUM=1}}` and `${CT_OUT:-${CT_RENUM:-...}}` expand, so the flag's name and its
    # value were concatenated. Caught by reading this very line's output in its own control [#544].
    if [ -n "${CT_OUT:-}" ]; then      _ESC="CT_OUT (a trial bundle)"
    elif [ "${CT_RENUM:-}" = "1" ]; then _ESC="CT_RENUM=1"
    else                                 _ESC="an unchecked path (see the warnings above)"; fi
    echo "  This build got here under $_ESC."
    echo "  Next time: CT_RUNID=<runId> gates/buildnum.sh mint '<what for>'."
  fi
  # ── AND RUN THE SWEEP, BECAUSE A COMMAND NOTHING CALLS IS NOT A GUARD (#465, antagonist A) ───────────────
  # A measured that `gates/buildnum.sh sweep` had NO CALLER anywhere: not gates.sh, not build.sh, not
  # deploy.py, and its selftest is deliberately outside gates/regress so no gate runs it either. So the thing
  # built to stop the register's denominator freezing again was a manual command, and this file already
  # records what that costs - both roles in section 2b of the build procedure were "chartered 2026-09-12 and
  # ran twice", because nothing told anything to run them. Here is the one place that is already reading and
  # writing this register on every build, so here is where it goes.
  # IT WARNS, IT NEVER REFUSES, and that is deliberate on two counts. A divergence between the register and
  # the commit history is not a property of the bundle being built, so failing the build for it would stop
  # work for a bookkeeping fact; and every negative control in this suite builds under an existing number, so
  # a refusal here would break the workflow that proves this project's own gates - the same reasoning that
  # left mintedness a warning three lines above, and the same reasoning that makes `--this-bundle` opt-in.
  # ON A SHALLOW CLONE IT SAYS SO AND CLAIMS NOTHING. The routine's container starts shallow, which A named
  # as the reason the sweep "can only ever warn" there; `sweep` exits 3 on a shallow clone whatever it finds,
  # so what prints is the unmeasured warning rather than a false all-clear. That is the honest output for
  # that container, and it is also a standing nudge to unshallow, which this build's own run had to do.
  if [ -z "${CT_SKIP_SWEEP:-}" ]; then
    # `|| SWRC=$?` AND NOT `; SWRC=$?`, AND THE FIRST VERSION OF THIS GOT IT WRONG IN THE WORST WAY.
    # This script runs under `set -euo pipefail`, so a bare assignment from a failing command substitution
    # ABORTS THE SCRIPT. Measured with the positive control for this very block: with #276's row removed so
    # the sweep exits 3, `gates/build.sh '#465'` wrote the bundle, recorded the register row, and then exited
    # 3 WITHOUT EVER PRINTING THE WARNING. So the guard was invisible and the build looked failed to any
    # caller reading the exit code - a bookkeeping warning turned into a build failure, which is precisely
    # what the comment above promises it is not. Putting the substitution in a compound keeps set -e out.
    SWRC=0
    SWOUT="$("$G/buildnum.sh" sweep 2>&1)" || SWRC=$?
    if [ "$SWRC" != "0" ]; then
      echo "build.sh: NOTE - the build-number register and the commit history DISAGREE (sweep exit $SWRC):"
      printf '%s\n' "$SWOUT" | sed 's/^/    /'
      echo "  Not an error and not refused: this is bookkeeping, not a property of the bundle."
      echo "  To record them: CT_RUNID=<runId> gates/buildnum.sh sweep --add   (then commit the register)"
    fi
  fi
fi
