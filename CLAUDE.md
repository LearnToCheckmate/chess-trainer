# Chess Trainer — read this before you build

This file exists because a Claude Code session reads nothing automatically except this file, and
roughly twenty of this project's documents live in the claude.ai project (`claude/agents/*`) where
this session cannot see them. If something matters to a builder, it belongs in this repo.

**Start every run by reading tracker flag `start-here-read-first`**, then list the whole `flags`
collection on artifact `20acb6cb-42bf-44a3-b2fe-5a8223cca1e2` and read every document, not just the
newest. Any flag with `broken: true` outranks the queue. Acknowledge each with an `acked` field
saying how you understood it. Then read `claude/BUILD-CONTEXT.md`, which is those project docs
condensed to what changes what you build.

## Who builds

Only runs of the routine **"Chess Trainer: build run (daily 3am and 1pm ET)"** build, gates, commits
or pushes. Kunal's decision, 2026-09-22, retiring the two sessions named here previously
(`session_01Ar5fWLg9DZuPaRDBfKnXvs` and `session_01BgrYKpJzzQM4QSmQtnMPAb`) — the pen has moved from
a fixed session to that routine. Every other chat may read, measure, test, and write docs and flags.
The live rule is tracker flag `pen-lock-one-writer`.

The full build procedure lives in the tracker, not in this file: artifact `5326ERvZCZ5tEYRkPavPTF`,
collection `prompts`, doc `build-run`. Where that doc and this file differ, the tracker doc wins.

- **Never use GitHub's upload page.** It strips the `Claude-Session` trailer, which is why `14f06ac`
  cannot be traced to a session. **IT IS NOT THE ONLY ONE, AND THE UPLOAD PAGE IS NOT THE ONLY CAUSE [#546, item (29);
  jobs/claude-md-says-one-commit-is-untraceable-and-main-now-carries-five-2026-10-06].** This line said `14f06ac` was
  "the one commit here whose author cannot be traced". MEASURED on 4aae4ed (unshallowed, 1531 commits) with
  `git log origin/main --format='%h %cs %(trailers:key=Claude-Session,valueonly)'`: **516 carry no trailer** - 435
  dated June 2026, before trailers were the practice, 69 in September and 12 in October. The October ones arrived by
  `git am` of parked process-lane patches whose authoring runs recorded no session (`02537d9`, `097327e`, `7e8a911`,
  `98d0c62` among them - the last is the +287-line arm-(5) change to `gates/verify-log.sh`), and by reverts. Those
  trailers are not recoverable by anyone. The mitigation that exists is `claude/agents/PROVENANCE-486.md`, which
  maps the four named shas to lane, runId and payload and says plainly that it is weaker than a trailer. So the
  rule is wider than the upload page: **every commit you make carries the trailer, and a patch you land carries its
  authoring run's session, or a provenance row saying it has none.**
- **COMMITS ARE SIGNED HERE, SIGNING WORKS, AND NO RUN PASSES `commit.gpgsign=false` [#546, item (85);
  jobs/a-defensive-commit-gpgsign-false-left-two-commits-unsigned-in-a-fully-signed-repository-2026-10-16].** The
  container's config is `commit.gpgsign=true` with an ssh signing key, and it works: measured at #546, all 64 commits on
  the per-run branch and the last 200 on `origin/main` carry a `gpgsig` header. #524 passed the flag "defensively" against a
  failure it never checked for, and its two commits were the only unsigned objects in the repository - the same
  provenance class as the trailer rule above. **AND `git log --format=%G?` CANNOT TELL YOU:** it prints `N` for every
  commit here, signed or not, because verification needs an allowedSignersFile this container lacks. The instrument that
  separates the two is the header itself: `git cat-file commit <sha> | sed -n '1,/^$/p' | grep -c '^gpgsig'` is 1 on a
  signed commit and 0 on an unsigned one. Check it over `origin/main..HEAD` BEFORE launching the suite, not at the stop
  hook, because a rebase after the suite orphans the log's gated sha.
- **Build numbers are issued by the routine only**, one sequence. Two trees must never carry the
  same number; that happened once with #375 and cost a rebase.
- **Before any push:** `git fetch && git log -1 origin/main`. If main moved, rebase onto it. Never
  push over it.
- **AND ASK WHETHER ANYONE ALREADY REFUSED THIS TREE: `gates/held.sh check`** (no argument asks FOUR keys, not
  one: `app.js` and `chess.jsx` on disk, HEAD's sha, and `chess.jsx` at HEAD - it must, because a sha-only row carries no bundle md5 to match, so the one-key default could not see the three newest holds at all, #537).
  **AND READ ITS EXIT STATUS, NOT ITS LAST LINE: `0` is "not held", `1` is HELD, and `2` IS ANY ANSWER THAT IS
  NOT A CLEARANCE** - a key it could not compute here, a register it could not read, an unwritable TMPDIR, or a
  usage error. Read strictly, "2 is UNKNOWN" was incomplete; every one of those means do not proceed. Widening that form from one key to four nearly shipped
  the opposite: asking MORE keys made it fall through to "not held" at exit 0 whenever SOME key was askable, so
  a tree with no readable `app.js` went from `2` on ed65bab to a clean bill of health. Caught by this build's
  own antagonist before the push and controlled by section 13 of `gates/held-selftest.sh`. A `GATES GREEN` log says the SUITE passed over a bundle; it does not say the tree shipped or may ship,
  and the four mechanical checks this project provides CANNOT TELL THE DIFFERENCE. #450's row below is the
  proof, and `gates/held-trees.tsv` is where the answer now lives.
- Work from another session arrives as a **patch committed here** with the trailer intact, never as
  a parallel upload.

### The branch record. A ref not named here does not exist as far as any lane is concerned.

**One exception, and it is the only one: THE PER-RUN BUILD BRANCH THE ROUTINE MINTS AT EACH WAKE, whatever prefix it happens to carry.** Those are covered by their row below as a CLASS, not one by one. Every other unrecorded ref still stops the run. #427, from `jobs/branch-record-cannot-ever-be-current-2026-09-28`.

**#428 HAD TO WIDEN THAT SENTENCE ON THE FIRST RUN AFTER IT WAS WRITTEN, AND THE REASON IS THE WHOLE POINT OF THE ROW BELOW.** #427 wrote the exception as the literal string `claude/blissful-gates-*`. The routine then started minting `claude/cool-noether-*` instead - `claude/cool-noether-han5cg` on the 19:20Z run and `claude/cool-noether-a9bgfy` on this one - so the stop-and-record rule fired again on the very next wake, and the 20:20Z run opened by recording it exactly as #423 through #427 each had. A class exception pinned to a literal prefix is an exception to one instance of the class. The prefix is not ours to choose and can change again without notice, so the exception is now written against WHAT THE REF IS (the branch this run was told to develop on) and not against what it is called. Found and measured by `build__1790626803807`; fixed here because that run stood down at R38 with the pen held and said in terms that it could not write this file.

There were two build lines, and the record of the second one did not exist for a day, which cost two
passes. It was found only because two different #416 gate runs collided on one filename — luck, not
process. So every ref is named here, and any run that finds one this table does not name stops,
records it here and in a flag, and says so in its run report before doing anything else with it.

| ref | what it is |
|---|---|
| `main` | the only live line. Everything lands here; GitHub Pages deploys the app from it. |
| `claude/nice-einstein-hnoipk` | **DEAD, merged into main at #422.** It carried #417 to #421, including the Bxh3 alt-move fix Kunal found by hand (#420) and the Excellent split (#421). Both are on main now. Do not build on it and do not resurrect it. |
| `claude/ecstatic-tesla-m9updx` | **NOT YOURS.** #376-#379 era, deliberately divergent; its own commit messages say so. A separate question, never merged on a whim. **MEASURED 2026-10-13T14:30Z at `155aedb`: the branch is 1 AHEAD AND 624 BEHIND main**, by `git rev-list --left-right --count origin/main...origin/claude/ecstatic-tesla-m9updx`, which printed the two counts `624` then `1`, tab-separated, left is main and right is the branch - on a clone where `git rev-parse --is-shallow-repository` prints **false**. **RE-MEASURED AT #545, 29 Oct 2026, by the same command on an unshallowed clone (main 1507ade): `878` then `1` - still 1 ahead, and 878 behind as main has grown; the sha is still `155aedb`.** **RE-MEASURED AT #546, 30 Oct 2026, on an unshallowed clone (`--is-shallow-repository` false) at main `4aae4ed`: `993` then `1`; the branch sha is still `155aedb`.** [#546, item (77); jobs/claude-md-line-52-states-an-ahead-and-behind-count-as-text-and-the-count-no-longer-holds-2026-10-21: every count in this cell now names the sha and the clone it was measured on, which is what docs/facts-owners row R01 asks of a count in this file; the job's undated pair of figures (539 and 46, no sha) was already replaced at #516.] The figure is a count of a moving main, so re-measure it before quoting it. `git ls-remote --heads origin claude/ecstatic-tesla-m9updx` reads `155aedb`, so the branch is still on origin. **THE CLONE DEPTH IS PART OF THE FIGURE, NOT DECORATION, AND THE OLD NUMBERS PROVE IT BETTER THAN ANY ARGUMENT COULD.** This cell carried `539` as the ahead count and `46` as the behind count from #376's era until #516, and **BOTH ARE EXACTLY WHAT THIS SAME COMMAND PRINTS TODAY ON A `git clone --depth 46`**: measured 2026-10-13, `46` then `539`. They were never stale numbers copied forward from a vanished era. The mechanism is arithmetic: the branch's entire reachable history is 539 commits (`git rev-list --count origin/claude/ecstatic-tesla-m9updx`), so once main is truncated to 46 every one of those 539 falls on the branch side of the symmetric difference and nothing is left to pair them off against - **the left-hand number simply IS the clone depth.** So a shallow reading does not merely drift, it moves in BOTH directions at once: the behind count shrinks toward the depth (624 -> 456 -> 50 -> 46 as the clone gets shallower) while the ahead count GROWS to the branch's whole history (1 -> 539). An earlier draft of this cell said a shallow clone "returns a smaller number", which is true of the half nobody was quoting and backwards for the half that was - a reader following it would have read `539` as a truncated figure and gone looking for something larger. **AND THE MORAL IS NOT "re-measure, never copy", WHICH IS WHAT AN EARLIER DRAFT OF THIS CELL CONCLUDED [withdrawn pre-push, R18].** That is the wrong lesson drawn from the right evidence: the figure was reproducible by anyone who ran the command, on any day of the two and a half weeks it stood here, and what was missing was never the command - it was the one precondition that makes the output mean anything. **Publish the clone depth beside any count derived from graph distance.** Without it the number is not so much wrong as unfalsifiable, which is why it survived. This correction exists because an antagonist re-ran the historic pair instead of accepting that it was stale, and that is why the old figures are quoted here rather than deleted. |
| `claude/pen-probe-1790081923991` | a leftover pen probe from 2026-09-22. Harmless, points at `13a4ba2`. The git proxy refuses branch deletes, so it stays until Kunal removes it on GitHub. |
| `claude/blissful-gates-*`, `claude/cool-noether-*`, and whatever prefix comes next | **THE PER-RUN BUILD BRANCHES. NOT TRACKED INDIVIDUALLY, AND NOTHING SHOULD DEPEND ON ONE.** The routine mints a fresh `claude/<name>` at every wake, so a table of instances is out of date the moment the next run starts - which is why #423, #424, #425 and #426 each recorded its own branch here, each complied perfectly, and the record was still wrong for the run after. A rule that makes a recurring problem feel resolved each time is worse than no rule. So this row replaces those five (`f2jrqq` #422, `bd4em0` #423, `z47cfh` #424, `1l24u7` #425, `hg7vxk` #426), and **the stop-and-record rule above does NOT fire on a `claude/blissful-gates-*` ref.** It still fires on every other unrecorded ref, which is what it was written for. MEASURED 2026-09-28T07:0xZ by `git merge-base --is-ancestor <sha> origin/main`: all five are ancestors of main, so **every one of those five carries nothing.** **THE GENERALISATION OF THAT SENTENCE IS FALSE AND IS WITHDRAWN HERE [R18].** This row read "every one of them carries nothing", which a reader takes as a standing property of the class, and it is not one - a per-run ref carries nothing only AFTER its run's commit reaches main as a fast-forward, and a run that stands down on the push leaves one carrying work indefinitely. RE-MEASURED over ALL TWELVE refs on origin at 2026-09-28T21:55Z, one `git merge-base --is-ancestor` per ref: NINE are ancestors of main and carry nothing; **THREE ARE NOT.** `claude/blissful-gates-0qg8q4` is 2 ahead and is the ONLY home of `gates/regress/50-drill-verdict-no-jump.js`, authored 2026-09-22 and never committed by anyone (`jobs/gate-50-exists-on-one-branch-only-2026-09-28`); `claude/cool-noether-han5cg` is 4 ahead and carries the 19:20Z run's gate-48-vetoed action-row P0 fix at `23f0f86`, which its own pen note says must NOT be rebuilt; and `claude/cool-noether-a9bgfy` is 1 ahead and is this run's. **RE-MEASURED AT #548, 5 Nov 2026, on an unshallowed clone (`--is-shallow-repository` false) at main `d083b72`, by `git rev-list --left-right --count origin/main...origin/<ref>` (left is main): `blissful-gates-0qg8q4` at `a039ad4` reads `1084` then `2` and `cool-noether-han5cg` at `23f0f86` reads `1084` then `4`, both unchanged in the ahead count; `cool-noether-a9bgfy` at `890b8eb` reads `1079` then `0`, so it now carries nothing by ancestry (and the content test above still applies). The three counts quoted in this sentence are the 28 Sep readings and are history.** [#548, item (7); jobs/claude-md-line-52-states-an-ahead-and-behind-count-as-text-and-the-count-no-longer-holds-2026-10-21] So the correct standing statement is the mechanism, not a count: **a per-run ref carries nothing once main has its commit, and until then it may be the only copy of real work.** **ANCESTRY IS NOT A CONTENT TEST [#546, item (27); jobs/the-ancestor-test-says-carries-nothing-for-a-branch-whose-content-was-reverted-off-main-2026-10-01].** An ancestor of main can still carry work main no longer has, because a revert keeps the ancestry and removes the tree, so "once main has its commit" above means main has its CONTENT. The test for "carries nothing" is a diff, run on a COMPLETE clone: `git diff origin/main..<branch> -- chess.jsx gates/ claude/stories/` is empty. The counter-example, so it can be re-measured in one command: eabf18b (#440's `claude/cool-noether-2l1ypi`) is an ancestor of main, yet on 1 Oct 2026 `git show origin/main:chess.jsx | grep -cE 'winPct|0.00368208'` read 0 against 3 at eabf18b and `gates/regress/66-winprob-ladder.js` was absent from main, because 364f700 "Revert main to #439" reverted the tree and kept the ancestry. WAS TRUE ON 1 OCT, RE-LANDED AT #491: af49ceb put the pile back, and on 4aae4ed the same grep reads 6 and gate 66 is present - so it is history now, kept because it is the proof. Three of today's four runs stood down on the push, which is exactly how two of these three came to hold work. (This also withdraws #426's `hg7vxk` sha, recorded here as `e21db71`; `git ls-remote` reads `4b38f93`, which is main's own tip. [R18]) **#427 TRIED TO STOP CREATING THEM AND COULD NOT, AND THE REASON IS THE POINT.** This row first read "#427 stopped creating them"; that is WITHDRAWN [R18], because #427 then pushed `claude/blissful-gates-0xaift` anyway. THE CONFLICT, NAMED SO THE NEXT RUN DOES NOT RE-LITIGATE IT: prompts/build-run R1 says "the designated-branch instruction is satisfied by developing there", but the ROUTINE'S OWN per-run prompt - which this lane cannot edit and does not outrank - says in terms "**PUSH** to the specified branch when your changes are complete". A tracker document cannot repeal the instruction the routine fires with, so not-pushing is not this lane's decision to take. **THAT SENTENCE'S ATTRIBUTION IS FALSE, IS WITHDRAWN HERE [R18], AND IT INVERTS WHOSE INSTRUCTION IS WHOSE.** It reads "the ROUTINE'S OWN per-run prompt - which this lane cannot edit and does not outrank - says in terms '**PUSH** to the specified branch when your changes are complete'". MEASURED at #521 against the prompt that run was actually fired with, and RE-DERIVED INDEPENDENTLY AT #523 ON ITS OWN FIRE rather than carried: whitespace-normalised the stored prompt is len 1508 md5 `94e526c6dad18209`, equal at #521, at the 02:14Z run of 14 October 2026 and at #523 - three separate fires, byte-identical after normalisation, and equal to the tracker's own stored `triggerPrompt` field. In that prompt `PUSH` occurs **once**, in its own `PUSH AUTHORITY` paragraph, which is about **main**; `branch` occurs **once**, in `never delete a branch`. Occurrences of "specified branch": **0**. Of "designated": **0**. Of the branch name the run was given: **0**. **The routine's stored prompt does not mention the per-run branch at all.** Both that sentence and the branch name arrive in the harness-injected `## Git Development Branch Requirements` block, which reaches the session as a system-reminder in the same turn and is not the routine's text. **AND THE INVERSION IS THE PART THAT MATTERS.** This row casts prompts/build-run R1 - "the designated-branch instruction is satisfied by developing there" - as a mere tracker document that cannot repeal what the routine fires with. R1 is not a tracker opinion. It is a restatement of KUNAL'S OWN STANDING DECISION, `decisions/desk-round-1-2026-09-19` field `d14_branch`, answered 19 September 2026: "Q-BRANCH = main. Builds land on main, as CLAUDE.md says. The designated-branch instruction is satisfied by DEVELOPING there. Push to main. Fetch and rebase if main moved. Never the GitHub upload page." So the conflict this row names as beyond the lane's authority is a harness block against the project owner, with the lane's own procedure on the owner's side - not a tracker document losing to the routine. **#428 MEASURED ALL OF THIS ON 28 SEPTEMBER 2026 AND FIXED IT IN NEITHER HOME, WHICH IS WHY THIS IS THE SECOND R18 ON THIS ROW.** Job field `theAskMayBeAimedAtTheWrongPlace_2026-09-28T22-14Z` says the instruction "is injected by the harness, not by the routine", and names the error in this file in terms - "That is the sentence both CLAUDE.md and prompts/build-run cite as the authority the lane cannot repeal". #428 then fixed only the literal-prefix half, in both homes, and left the attribution standing in the home whose own note had just identified it. A finding recorded beside the thing it corrects, in a field nobody's step reads, is #493's "a fix recorded in one home does not travel" with the homes one document apart. **AND THE ASK THIS ROW ROUTES NO LONGER EXISTS:** the job was CLOSED on 10 October 2026 at 18:35Z by orchestrator-writes as not-a-defect, on the ground that he had already settled it on 19 September 2026, so this row pointed a live ask at a closed job from 10 October to 15 October 2026. **WHAT DOES NOT CHANGE, so the next run does not over-read this:** the harness block still fires every wake and this lane still cannot edit it, d14 does not forbid pushing the per-run ref, and #521 and #523 both pushed their own. What changes is that the branch push is PERMITTED AND OPTIONAL rather than mandated by the routine, and that nothing is owed to anyone on it. The branch push also has real value against this container being reclaimed mid-run, and it costs nothing at deploy time because Pages serves main only. **So the per-run refs keep accruing while the harness-injected block keeps asking for them, and NO ASK IS OWED TO ANYONE: he answered this on 19 September 2026 (`d14_branch`, quoted in the withdrawal above) and `jobs/branch-record-cannot-ever-be-current-2026-09-28` was closed on 10 October 2026 as not-a-defect on exactly that ground. The sentence this row used to carry - that the refs accrue "until Kunal or the orchestrator changes the routine's prompt, and that ask is routed as part of" that job - is withdrawn [R18] on both halves: the routine's prompt does not contain the instruction, and the job is closed.** What IS fixed, and what actually cost four runs their opening minutes, is the bookkeeping: this row covers the CLASS, so the stop-and-record rule no longer fires every wake on a name that was minted that morning. Once main has the commit as a fast-forward the branch is a duplicate of a ref that already exists, so nothing depends on one. Deleting them is NOT the route and must not be retried: the git proxy refused it twice on `pen-probe-1790081923991` (HTTP 403) and the routine may not delete branches. The five above therefore stay on origin until Kunal removes them on GitHub; they are inert. Recorded on flag `branch-record-missing-the-designated-dev-branches-2026-09-27` and job `branch-record-cannot-ever-be-current-2026-09-28`. |

Both #416 gate logs are kept, under `claude/agents/gatelogs/416-main-all.log` and
`416-branch-all.log`. There are genuinely two #416s; merging those logs into one file would have
destroyed the only evidence that found the second line. What proves they are two different runs is
the **bundle each one measured**, not the log files' own hashes:

| log | bundle md5 it records | bundle stamp | PASS |
|---|---|---|---|
| `416-main-all.log` | `b2ab30ff6784` (= `git show 13a4ba2:app.js \| md5sum`) | `#416 - 2026-09-18 14:32 ET` | 1916 |
| `416-branch-all.log` | `69b903f2b0ca` | `#416 - 2026-09-18 00:18 ET` | 1938 |

**Those two hashes are BUNDLE md5s, not the md5s of the log files** (those are `77e43dcf0829` and
`d4f36af6771d`; `dc58b5e1ea45` and `7c6dea501577` until QA52 replaced the names of other players in the logs, #557). The #422 antagonist caught this table's first draft labelling them as the logs'
own hashes, which would have sent the next person who ran `md5sum` on the files to the reasonable
conclusion that the logs had been tampered with in the merge. Two distinct *bundles* under two
distinct *stamps* is in any case the stronger evidence: it shows two real runs over different code,
where two different file hashes would only show two different files.

## Where the truth lives

| file or artifact | what it holds |
|---|---|
| `HANDOFF.md` | where the last run left off. Read before building. |
| `claude/BUILD-CONTEXT.md` | the project docs condensed for builders. Where it contradicts an older file in this repo, it wins. |
| `FEEDBACK-INBOX.md` | everything Kunal has raised. Append-only; never reword an entry. |
| `DECISIONS-LOG.md` | what he decided and why. **Search it before asking him anything.** |
| `RUN-LOG.md` | ETA against actual per build, and the four numbers per close-out. |
| `gates/build-numbers.tsv` | every build number ever issued, and which artefacts each one names. `gates/buildnum.sh` reads it; `gates/build.sh` refuses a number that is not this run's. Mint before you build. |
| `claude/stories/`, `claude/agents/` | stories, test cases, and the agent reports this repo owns. |
| tracker flags `20acb6cb-42bf-44a3-b2fe-5a8223cca1e2` | live instructions, both directions. The only two-way channel between the sessions. |
| metrics dashboard `3478220d-8023-43ba-b08a-4397eb054cc3` | the open decisions and the scope baseline. Read `decisions`; WRITE a `snapshots` row at close-out so the numbers move when a build lands (Kunal, 2026-09-14 - it used to be read-only from here). Never set `certified` anywhere: that is his alone. |
| pickup board `f38b7157-4bd7-4ae2-b2ce-2c7594b8cf36` | who did what, append-only. |

**Nothing waiting on an answer gets built before the answer exists.** Check the item's id in
collection `decisions` on the dashboard, not your memory. Twenty-three questions are open with him.

## How this app is tested

Headless, in real Chromium, against the bundle under test, at **375x761 with insets 51/31** (`kunal761` in
`gates/lib.js`) — his actual phone, an iPhone 15 Pro Max at Larger Text (375x812 points less the 51px top
inset), SETTLED 2026-10-03 by the tracker's R19. **This paragraph said 375x730 until #548 item (157)
[R18]**, and R19 says the 730 figure "is wrong and should be corrected wherever it appears": `kunal730` stays
in `GEOS` only because 43 gate files still pin numbers measured there. It is not 375x679 either; that number
came from subtracting the status bar twice. Keep 375x679 as a shorter-phone column and 390x844 as the wider one.

- `cd gates && npm ci` once. **Then TAKE A NUMBER BEFORE YOU STAMP ONE** (#454):
  `CT_RUNID=<your runId> gates/buildnum.sh mint '<what this build is for>'` prints it, and
  `gates/build.sh '#NNN'` refuses a number that is not this run's. Set `CT_RUNID` on the build too, or
  the register row reads `unknown-run`. Then `gates/gates.sh '#NNN'` from the top before any push. A
  build is gated only when the log ends `GATES GREEN`. **A number that was never minted still builds,
  with a warning** - the bundler enforces non-reuse, not mintedness - so this is a habit the tool only
  half-polices, which is why it is written here.
- **`gates/gates.sh '#NNN' '20-review 21-*'` runs a SUBSET, and a subset NEVER authorises a push.** Measured at
  #391: three gates in **2m27s** against about **60 minutes** for the full suite, so the diagnose-fix-recheck
  loop costs two and a half minutes instead of an hour. The guard is mechanical, not a comment: a subset run
  **cannot emit the string `GATES GREEN`** (every consumer in this project greps for exactly that, so a subset
  log is unusable as a push gate by every reader that already exists), it writes to `<N>-subset-all.log` so it
  can never overwrite the full log, and an unknown gate name fails loudly rather than silently running fewer.
- **`gates/verify-log.sh <log> [#NNN]` is the one place that decides whether a log authorises a push.** Run it
  before citing any log. It refuses a subset, refuses anything not ending in a clean `GATES GREEN #NNN`, and
  refuses a log whose header and footer name different builds - which is the #388 mistake an external challenger
  caught and this lane did not.
  **AND SINCE #450 IT ALSO REFUSES A LOG WHOSE TREE IS ON `gates/held-trees.tsv`, BY DEFAULT.** Every other check
  in that script asks a question about the LOG - is it a full run, does it end green, does it agree with itself,
  did it gate this bundle - and every one of them can answer YES for a tree a previous run deliberately refused
  to ship. The register is keyed on things a later run can compute with no network and no tracker: the bundle
  md5 and the gated sha, both of which `gates.sh` already writes into every log's header and ref line, plus an
  optional `sourceMd5` (chess.jsx at that sha). `--ignore-held` overrides it and prints the row and the override
  loudly; the first draft of that flag skipped the lookup entirely and overrode SILENTLY, which this build
  caught with its own control and fixed.
  **AND KNOW WHAT THE FIRST TWO KEYS CANNOT SEE, measured at #450:** `gates/build.sh:14` embeds
  `$(TZ=America/New_York date '+%Y-%m-%d %H:%M')` in the stamp via `--define:__BUILD__`, so **the bundle md5
  changes on every rebuild in a new minute even from byte-identical source** - which is also why #439 has three
  bundles under one stamp. Both the md5 and the sha therefore identify an ARTEFACT, not a source tree, and a run
  that REBUILDS a held source tree and commits it matches neither. That is why `sourceMd5` exists and why
  `gates/held.sh check` compares it against the working tree's `chess.jsx`: it is the only one of the three that
  survives a rebuild, and `verify-log.sh` cannot use it because a log carries no source hash. Controlled: with
  the bundle key deliberately missed, `held.sh check` still refuses on the source key alone.
- **COPY `gates/logs/<N>-all.log` INTO `claude/agents/gatelogs/`, NOT the terminal output.** They are different
  files: gates.sh `tee`s only the summary lines to stdout and writes every PASS line to the log. A thin log's
  footer total is right and nothing else in it can be audited.
  **#405 COUNTED THEM RATHER THAN REPEATING THE CLAIM, AND THE CLAIM WAS WRONG.** This line used to read "every
  gatelog committed before #391 is the 57-line stdout capture". Measured across all 32 committed logs, footer
  total against actual `^PASS` count: **exactly THREE are thin**, and they are
  `388-regate-of-the-387-bundle.log` (53 lines, footer 990, 0 PASS), `388b-regate-of-the-387-bundle.log` (53,
  997, 0) and `389-all.log` (55, 1007, 0). Every other log agrees with its own footer to the assertion,
  including all fifteen from #373 to #383b, which are real logs of 264 to 624 lines carrying 203 to 499 PASS.
  So the damage is three logs around one episode, not a whole era - and naming them is what lets anyone re-audit
  those three and trust the rest. A blanket claim made fifteen good logs look suspect and hid which three are not.
- **`verify-log.sh` NOW REFUSES A THIN LOG INSTEAD OF DESCRIBING ONE (#405).** It used to PRINT the PASS count
  and never check it, so a full suite reporting "0 PASS" was the tell only if a human noticed - and the tool
  whose whole job is deciding whether a log is evidence returned OK on a hand-made 4-line file with no PASS
  lines and on a genuine stdout capture of the green #404 run. It now requires the log's own
  `regression assertions (PASS lines): N` footer to exist, be above zero, and EQUAL the number of `^PASS` lines
  in the file. Self-consistency rather than a threshold, deliberately: a floor like "at least 1000 PASS" would
  be the frozen denominator again. It rejects the two controls, the three thin logs above and a truncated log,
  and accepts all 29 real ones.
- **`gates/gatemanifest.sh check` IS WHAT MAKES A MISSING GATE A RED RATHER THAN A SILENCE (#461), AND IT IS THE
  TENTH COSTUME OF THE TRAP THIS FILE ALREADY RECORDS NINE TIMES.** Every entry above asks whether the gates in
  `gates/regress/` passed. NOTHING asked whether that directory holds the gates it is supposed to, because
  `gates.sh` built its list by globbing it - so *the check and the thing being checked were the same set*, and a
  gate deleted, renamed or never merged was indistinguishable from a gate that was never needed. MEASURED at
  `fabcfc2`: main's `gates/regress` holds **47 gate files** and its log reports **48 sections** (those 47 plus
  `mountcheck`), and it reported GREEN while `gates/regress/67-sel-cls-consumers.js`, the only gate that
  reddens on the sel/cls consumer P0s, and `gates/regress/50-drill-verdict-no-jump.js`, authored 2026-09-22 for
  the drill board jump and committed by nobody, were BOTH absent from it AT THAT SHA. Two known P0 classes with
  no gate on main, and no tool in this project could say so.
  **THAT CONCLUSION IS DATED, NOT CURRENT, AND HALF OF IT HAS BEEN FALSE SINCE #491 [R18, #523].** The
  measurement above is correctly anchored to `fabcfc2` and stands; its PRESENT-TENSE reading does not, and
  "BOTH absent" is withdrawn as a statement about today. **Gate 67 is PRESENT and `required`** - it landed on
  main at #491 with the #442-#447 win-probability pile and ran green at 33 PASS in the #522 suite - and **gate
  50 is the one still absent**. Re-derived at #523 rather than carried: `ls gates/regress/67-*` returns one
  file and `ls gates/regress/50-*` returns none.
  **AND THIS BULLET DOES NOT RESTATE WHICH GATES ARE REQUIRED OR ABSENT, BECAUSE THAT LIST HAS ONE HOME AND IT
  IS NOT THIS FILE** (Kunal, 15 October 2026, on the idea that a fact should have ONE source that every
  document points at rather than copies). `gates/gate-manifest.tsv` is that source, it sits in the code folder
  beside the thing it describes, and `gatemanifest.sh check` reads it on every run - so a reader who wants
  today's required and absent sets reads the manifest, and a prose list here could only go stale again, which
  is exactly what the sentence above did. Now: `gates/gate-manifest.tsv` lists what the suite requires,
  `gates.sh` runs the check BEFORE any gate and **exits without emitting `GATES GREEN`** if a required gate is
  missing, the verdict goes in the log footer beside the PASS total, and `verify-log.sh` refuses a log reporting
  a missing or unlisted gate. **THE TWO OUTCOMES ARE DELIBERATELY NOT ONE:** missing is HARD (**NOT because "nothing legitimate produces it" - that
  clause is WITHDRAWN at #462 [R18]**: a two-field hand edit, state `absent` plus any non-`-` note, de-requires a
  gate with `check` exiting 0, and `retire`'s refusal is bypassed by deleting the file first. The commit diff is
  what protects the required set, not the tool), unlisted is SOFT and exit 2, because a build that adds a gate must be able to run it - a guard
  that fires on the normal case gets switched off, which is why `--this-bundle` is opt-in one rule above. A row
  is NEVER deleted by the tool: `gatemanifest.sh retire` flips it and writes the reason in. **But a gate can leave
  the required set WITHOUT `retire`** (see above), and the reason string is unvalidated - `-` is refused and `x` is
  not - so "a gate leaves only in a commit that says why" is true of the DIFF and not of any check, and deleting the row instead would make the manifest agree with the deletion silently. KNOW ITS
  LIMIT, because it is the #419 limit again: the footer is a claim this harness computes, so `verify-log.sh`
  reading it back is not an independent measurement, and it cannot be - that script runs on archived logs with no
  tree on disk. **ITS CONTROLS ARE A COMMAND AND NOT A PARAGRAPH, AND THE COUNT IS NOT WRITTEN HERE:
  `gates/gatemanifest.sh selftest` IS the authority and it prints its own total.** This bullet read "NINETEEN
  controls ... (TC-SUITE-001..019)" until #544's antagonist B ran the command: it reports **56** and it prints
  **NO `TC-SUITE-NNN` ids at all** (`selftest | grep -coE 'TC-SUITE-[0-9]+'` is 0), so a number and an id range
  written here had gone stale in the one bullet whose own last sentence says the count "is written once here
  and the authority is the command's own output" - #405's frozen denominator inside the warning about it. The
  number is therefore DELETED rather than corrected, which is the same one-home principle this file applies to
  `gates/gate-manifest.tsv` one paragraph below. AND THE ID GAP IS A LIVE CONSEQUENCE, not a tidiness point:
  the case register joins on ids this executable stopped emitting, which is the direct cause of
  `--citations`' own `NOT CHECKED: TC-SUITE-013`, `NOT CHECKED: TC-SUITE-067` and `UNSUPPORTED: TC-SUITE-069`.
  Whoever re-labels those arms closes three ratchet items with them.
  THE HISTORY, kept because it is the reason the count is no longer here: It started at twelve, reached fourteen when my own adversarial pass found that an
  `absent` row with no reason was accepted, and reached nineteen on the two antagonist vetoes - and the count
  DRIFTED ACROSS THREE DOCUMENTS IN ONE BUILD while the file that records it said "the register and the
  executable cannot drift", which antagonist A caught and which is why the number is written once here and the
  authority is the command's own output. A gate that is PRESENT but empty is no longer a hole: `gates.sh` now
  treats a section that exits clean and asserts nothing as red (#405's "0 PASS is the tell").
- The harness library is `gates/lib.js`; read its header before writing a gate.
- Serve locally. `learntocheckmate.github.io` is blocked by the egress proxy; `github.com` is not.
  Chromium is at `/opt/pw-browsers/chromium`; never run `playwright install`.
- Recordings are kept only for what a device alone can show: Apple emoji ink, iOS Safari, real
  touch, engine timing on his phone, signed-in state. Where a recording and a sandbox measurement
  disagree, the recording wins.

## The rules that have cost the most when broken

- **Measure, do not read.** No claim about size, spacing, overflow or position taken from source.
- **AND `git merge-base --is-ancestor` UNDER-REPORTS ANCESTRY ON AN INCOMPLETE CLONE - IN TWO DIFFERENT EXIT CODES - SO
  NEVER READ IT WITHOUT ESTABLISHING THE CLONE FIRST.** It is the test behind every "did this land" claim in this project,
  including R34's mandatory post-push check whose failure stops a run, so a wrong reading here is not a cosmetic error.
  **THE ONE-LINE UPSHOT: A YES CAN BE TRUSTED AND A NO CANNOT.** A graft only ever REMOVES reachability, so this
  instrument cannot over-report: a genuine non-ancestor (`155aedb`, fetched loose into a depth-1 clone) exits 1 correctly,
  and no configuration tried at #516 produced a false 0. Both failures below are under-reports, which is why an earlier
  draft of this row calling the instrument one that "LIES IN TWO DIRECTIONS" was withdrawn before it shipped - there is no
  second direction, and 128 is git refusing loudly rather than lying at all. The hazard is a CALLER that collapses 128
  into 1.
  **(1) ON A SHALLOW CLONE IT RETURNS A FALSE NEGATIVE - exit 1, 'not an ancestor' - FOR A SHA THAT IS GENUINELY AN
  ANCESTOR, so landed work reads as not landed.** Measured 2026-10-13 at #516 against a scratch
  `git clone --depth 50 --no-single-branch` whose graft boundary is `a0bb642` (2026-10-10T19:25:56Z): for `793e89a`, 120
  commits back on main and a real ancestor, `git merge-base --is-ancestor 793e89a origin/main` **exits 1 there with EMPTY
  stderr**, and exits 0 on a complete clone of the same repository.
  **`--no-single-branch` IS LOAD-BEARING IN THAT RECIPE AND THE FIRST DRAFT OF THIS ROW OMITTED IT** (fixed pre-push on an
  upheld antagonist veto). With it, `793e89a` is in the pack because it falls inside depth 50 of a SIBLING branch -
  `git branch -a --contains` names `origin/claude/cool-noether-3jnb8g` - so the object is PRESENT and the comparison
  silently returns the wrong answer. Clone single-branch, which is git's default, and that object is absent and the same
  command **exits 128** instead: a different failure, and one any caller checking for errors will catch. **THE SILENT
  VARIANT IS THE ONE THIS ROUTINE LIVES IN:** this container's `remote.origin.fetch` is `+refs/heads/*:refs/remotes/origin/*`
  with 105 refs under `refs/remotes/origin`, so a build run reading this exit code is reading the case with no error text at
  all. A recipe published without its clone shape does not reproduce - this file's own "publish the command with the count"
  rule, turned on this file.
  So before your FIRST ancestry claim run `git rev-parse --is-shallow-repository`, and if it prints true run
  **`git fetch --unshallow`** and SAY YOU DID.
  **TAKE `--unshallow`, NOT A SIZED `--deepen`: A PARTIAL DEEPEN LEAVES THE NEXT MEASUREMENT WRONG WITH EXIT 0 AND NO
  WARNING.** This row first prescribed `git fetch --deepen=400 origin main`. Measured in the clone above: that deepen does
  make the `793e89a` ancestry answer correct, and it leaves line 52's own command,
  `git rev-list --left-right --count origin/main...origin/claude/ecstatic-tesla-m9updx`, printing **`456` then `50`** where
  the truth is **`624` then `1`** - the branch-side count wrong by 50x, exit 0, no warning, in the very cell this build
  exists to correct. After `--unshallow` the same command returned `624` and `1` **WHEN MAIN WAS `87b432a` (the #514 close-out) AND
  THE BRANCH `155aedb`** - those two figures are dated evidence for that main, not today's: the same command on
  `origin/main` `1c777c56`, clone unshallowed (`--is-shallow-repository` false), 24 Nov 2026, prints `2410` then `1`, and it
  will read differently again at the next push. The `456`/`50` pair was read in a scratch `--depth 50` clone after the deepen (#516's measurement, main not
  re-derived here). A deepen sized by guess answers the
  question you asked and silently corrupts the one you ask next; use it only if `--unshallow` fails, and state the depth you
  actually reached.
  **AND THE PROJECT'S OWN PUSH-GATE TOOL CARRIES THE STALE VERSION OF THAT NUMBER. NOT FIXED HERE, AND THE REASON IS
  WRITTEN DOWN.** **[FIXED SINCE, so read what follows as history: #545 item (95), `664aa6b`, made `--on-main` run
  `git fetch --unshallow origin main` with a `--deepen=100000` fallback - verify-log.sh, the fetch line just below its `WHY 400`
  comment, which now stands only as the record of why. Found still saying 'unfixed' by #546's antagonist B (F5).]** `gates/verify-log.sh`, at its comment `WHY 400, MEASURED RATHER THAN CHOSEN` (cited by line as `:1222` at #516 and `:1736` at #545, and moved both times - so it is cited by its text since #546), documents its own deepen as "WHY 400, MEASURED RATHER THAN CHOSEN: origin/main
  is 860 commits and the DEEPEST 'ref: HEAD' line in any archived gatelog is 238 commits behind HEAD ... so 400 covers
  every log in the register with room to spare", and concludes that the still-shallow-after-deepen branch "CANNOT be
  exercised by any log in this repository today, so it is reasoned, not measured". **MEASURED 2026-10-13: `origin/main` is
  1162 commits**, so 238 + (1162 - 860) = 540 and that same deepest log now sits PAST the deepen's reach; an antagonist
  reproduced `verify-log.sh --on-main 417b-all.log` REFUSING in a depth-50 clone after exactly the prescribed deepen, and
  counted 24 of the 78 archived logs beyond it. The premise was not mis-measured when written - **main grew out from under
  it**, which is this file's own "A PREMISE IN A COMMENT IS NOT A MEASUREMENT, AND THE BUILD THAT INVALIDATED IT MAY
  ALREADY HAVE SHIPPED", arriving inside the one script that decides whether a log authorises a push. It is left unfixed on
  purpose: #516 needs that same script to gate its own push, and widening the diff into a push-gate tool on the very pass
  that depends on it is the self-reference trap this file records ten times. Routed as
  `jobs/the-deepen-400-in-verify-log-is-calibrated-against-a-main-that-has-since-grown-2026-10-13`, with the measurement
  above so the next pass need not re-derive it.
  **AND MEASURE YOUR OWN CONTAINER INSTEAD OF INHERITING A TALLY.** This row first read "THIRTEEN CONSECUTIVE CONTAINERS,
  #502 to #516", which is wrong on its face - that span is 15 numbers, and the register holds 14 distinct runIds across it
  (`awk -F'\t' '$1>=502 && $1<=516 {print $7}' gates/build-numbers.tsv | sort -u | wc -l`). It was wrong because I copied an
  ordinal from the previous run's note rather than re-deriving it, inside the paragraph that ends "re-measure, never copy".
  The durable form is a measurement every run can make of itself in one line:
  `head -1 .git/logs/refs/remotes/origin/main` reads **`fetch --no-progress --depth 50 origin main`** here, so THIS
  container arrived shallow at 50. That arriving shallow is the standing condition of this routine, rather than a
  per-container accident, is the claim worth carrying; the count of consecutive instances is not, because no later reader
  can check it.
  **TWO REFINEMENTS MEASURED AT #516 THAT THE JOB ASKING FOR THIS ROW DID NOT NAME, and each would mislead on its own.**
  (a) **THE DISCRIMINATOR IS REACHABILITY FROM `origin/main` THROUGH THE OBJECTS ACTUALLY FETCHED - NOT OBJECT PRESENCE,
  AND NOT THE NOMINAL DEPTH.** This row first said exit 1 is the reading "only when the object is present", and an
  antagonist first corrected that to "present and inside the graft". Measured at #516, both are wrong and the second is
  closer: `793e89a` is PRESENT in the pack and still answers 1, because it is not on the chain
  (`git rev-list origin/main | grep -c <sha>` is 0 there); `origin/main~10` answers 0 correctly; and `origin/main~50`
  ALSO answers 0 correctly, because in a `--no-single-branch` clone the sibling packs supply parents and main walks **57**
  commits rather than the 50 requested (the single-branch clone of the same repo walks exactly 50). So the bound is the
  UNION of what was fetched, which no single number describes - present is necessary and not sufficient, and the depth you
  asked for is not the depth you got. If the object was never fetched the same command **exits 128** instead, so the
  shallow case produces BOTH codes, and a check written to expect 1 will take the 128 path as an error rather than as this
  same defect.
  **THREE DISTINCT STRINGS, ALL MEASURED AT #516, BECAUSE THIS ROW FIRST QUOTED ONE AGAINST THE WRONG COMMAND:** an absent OBJECT gives
  `fatal: Not a valid commit name <sha>`; an absent REF gives `fatal: Not a valid object name <ref>`; and
  `error: no such commit <sha>` - which this row had attributed to `merge-base` - comes from `git branch --contains` and
  from `merge-base` never. Quoting an error against the wrong command sends the next reader grepping their logs for a
  string their tool does not emit. (b) **`--is-shallow-repository` STILL PRINTS `true` AFTER A DEEPEN, SO IT IS THE RIGHT TRIGGER AND THE WRONG TEST.**
  After `--deepen=400` from depth 50 the flag still reads true while the `793e89a` answer has become correct, so a run
  that re-reads the flag to confirm itself concludes, wrongly, that it is still blind. **BUT DO NOT READ THAT AS "DEEPEN
  AND THE ANSWER IS FINE", WHICH IS WHAT AN EARLIER DRAFT SAID:** the same clone answers **128** for `13a4ba2` and
  `fdb8c0b`, both named elsewhere on this page, and for the `ecstatic-tesla` merge-base `2340c93` that line 52's figure
  rests on - every one of them deeper than the 456 commits that deepen reaches. What decides the verdict is per-SHA
  reachability, not the flag and not the depth: the honest test is whether the sha you are about to reason about resolves,
  which is `git cat-file -e <sha>` plus `git rev-list origin/main | grep -c <sha>`, or simply `--unshallow` so the question
  stops arising.
  **(2) FOR A REF THAT WAS NEVER FETCHED IT EXITS 128, NOT 1, AND 128 MEANS 'CANNOT TELL' AND NEVER 'NOT AN ANCESTOR'.**
  Measured: `git merge-base --is-ancestor 87b432a refs/remotes/origin/definitely-no-such-ref` exits **128** with `fatal: Not
  a valid object name`, and `git rev-parse --verify` on that ref exits 128 too. So verify the ref first and treat 128 as
  unknown. Collapsing 128 into 1 is how "the branch carries nothing" gets asserted about a branch nobody fetched.
  **AND THE OBVIOUS SECOND OPINION CORROBORATES THE LIE RATHER THAN CATCHING IT.** #504 measured `--is-ancestor` answering
  NO on `97392e2` while `git branch -a --contains 97392e2` listed main. **WHAT REPRODUCES, MEASURED AT #516 IN THE EXACT
  CONFIGURATION, IS THAT `--contains` DOES NOT LIST MAIN - AND THAT IS WORSE, BECAUSE IT MEANS THE TWO READINGS AGREE.**
  For `793e89a` in the depth-50 multi-branch clone, `git branch -a --contains` prints eight `origin/claude/cool-noether-*`
  siblings and **main is not among them**; in the single-branch clone it prints `error: no such commit <sha>`. Either way
  the second opinion says what the first one said - main does not have it - and both are wrong together. So the second
  opinion CORROBORATES the lie rather than catching it, which is the point of the anecdote, and `#504`'s record of
  `--contains` "listing main" does not reproduce as written. **THIS SENTENCE WAS CORRECTED TWICE IN ONE BUILD AND THE
  SECOND CORRECTION UNDID THE FIRST:** one antagonist reasoned from content that the pair must CONTRADICT (a commit on
  main's history is an ancestor of main, so the two cannot both hold without a rewrite) and I shipped that reasoning into
  this file; the other antagonist RAN the command and found `--contains` silent on main. The reasoning was elegant and the
  measurement beat it, in the row whose whole subject is not trusting an instrument you have not established. A run that filed a P0 on that pair - and read it as a rewind of five days of
  history, which is exactly what it looks like - would have been wrong twice over, on two agreeing wrong answers. That is a
  sharper statement of the hazard than "the instrument returns a false negative": the cross-check is drawn from the same
  truncated graph, so it is the *check and the thing being checked are the same object* trap this file records ten times,
  arriving in the one instrument that decides whether work shipped.
  `jobs/the-is-ancestor-instrument-returns-false-negatives-in-a-shallow-clone-2026-10-01` measured 27 refs reading as
  carrying work where 11 do.
- **A crop is a reading, not a measurement, and so is a bad selector.** Both produced false P0s in
  one day. Scope selectors to painted elements; exclude `head` and `style` nodes.
- **"Below the fold" is not "unreachable", and `document.scrollingElement` is the wrong thing to ask.** `#root` is
  the app's scroller and index.html says so: "The app scrolls inside here if its content ever overflows - the page
  never does." So `docScrollY` is 0 on every screen BY DESIGN, and a report that reads it as "nothing scrolls"
  will call reachable content stranded. This produced TWO false P0s in one night (#380 the ⋯ sheet, #382 the
  Review entry screen), both with real-looking numbers - the second one's "overflows 80.2px" was the scroller's
  own range read as spill. An element below the fold is unreachable only when NO ancestor with a computed
  `overflow-y` of auto or scroll can bring it on screen, measured by ACTUALLY SCROLLING that ancestor and
  re-reading the rect. Two traps inside that: script can scroll an `overflow:hidden` box and a finger cannot, so
  `scrollIntoView` always says yes; and finding *some* scrollable ancestor proves nothing unless scrolling it
  moves THIS element. `gates/regress/40-reachability.js` is the reference implementation, and its own first
  version made both mistakes and went green against a build with the scroller removed. Vertical spill inside a
  scroller is fine. **Horizontal** spill past the viewport is the real unrecoverable bug - see
  `sweep372-other-lines-320`.
- **A transform is paint, not layout, and `getBoundingClientRect()` cannot tell you which you are looking at.**
  It includes transforms, so a deliberate visual effect reads as a layout failure. Every piece on the board is
  drawn inside `transform:scale(1.06)`; 46.875 x 1.06 = 49.6875, and that 49.69px box "overhanging 1.4px at 375"
  was filed as a real defect (`puzzle-board-square-1px-375`) before anyone checked the source. It was never
  painted past the edge at all - the board clips at 374.98, INSIDE the viewport. It reproduced in a clean
  browser, in one state, on two bundles: **reproducible and real are not the same claim.** Clip-intersection is
  the obvious fix and it is wrong, because the board clips at 374.98 and the lesson column clips at exactly 320,
  so it excuses the REAL 38.9px defect just as readily as the false one. What separates them is that one is a
  transform and the other is layout: excuse an element only when its nearest layout box above the outermost
  transform in its chain is itself inside the viewport. `gates/regress/35-width-containment.js` is the reference,
  and it pins the exclusion to its MECHANISM - every excused box must be a div or img exactly 1.06x the square it
  sits in - because the first draft asserted a bare count and a count loose enough to pass is loose enough to hide
  a real defect appearing beside the pieces.
- **AND BEFORE THAT: CHECK THE CONTROL MOVED THE QUANTITY THE ASSERTION READS AT ALL.** #416's first shrink
  control injected `grid-template-columns:repeat(8,...)!important` on the board and the board's rect did not
  move one pixel, because the same element carries an inline `width:boardPx` (chess.jsx:6537) and it is the
  width that fixes the box. The injection was real, the log said what it had done, three cards later everything
  still measured 375.03 - a control that disturbs something genuine and leaves the measured number untouched
  reads exactly like a gate that cannot fail. Print the before and after of the MEASURED value, not of the
  thing you changed. This is the rule below failing one step earlier: not "the numbers moved but not past the
  line", but the numbers had not moved.
- **A negative control must cross the threshold, not just disturb the mechanism.** Reverting half of #384's fix
  left the row still overflowing its box, by 19px instead of 48 - but the trailing button landed at 294 on a 320
  screen and stayed on it, so the gate was right to stay green. "The numbers moved" is necessary and not
  sufficient; they have to move past the line the assertion actually draws.
- **A gate that enters a state by the shortest route often enters the wrong one.** #385's "no bubble in
  analysis mode" passed against a bundle with that guard deleted, because the gate reached analysis through
  the driver's shortest path - which goes to ply 0, where an unrelated `ply>0` condition already hid the
  bubble. The assertion was about `anaMode` and `anaMode` was never the thing under test. When an assertion
  says "X is absent in state S", assert FIRST that X was present just before, and that S was actually
  reached; both checks are one line each and they are what turn a green into evidence.
- **A written warning is not a guard, and a harness that substitutes the thing under test silently will be
  believed.** `gates/lib.js` used to serve `gates/.pin-app.js` by DEFAULT whenever `CT_APP` was unset. That
  file was a **#372** bundle from two days earlier; it was gitignored, so `git status` never mentioned it,
  and `gates/pending/README.md` carried a paragraph saying exactly what would go wrong. It went wrong anyway:
  on 2026-09-14 four ad-hoc `node gates/...` probes measured the two-day-old app and were reported as the
  current build, including one written up to Kunal as "ground truth on the shipped bundle". `gates.sh` names
  its bundle explicitly, so the SUITE was never affected and no shipped conclusion changed - but the
  provenance of four measurements did. The pin is now opt-in (`CT_PIN=1`) and the stale file is deleted, and
  **every `L.launch` prints the bundle path and the stamp it read out of it**. If a run's output does not say
  what it measured, it is not evidence. Ask of any harness default: *what does it do when I forget?*
- **A SHAPE is not a VALUE, and the cheapest way to find out is to cross-check against whatever else on
  screen shows the same quantity.** #385's coach chip shipped formatted with the CENTIPAWN formatter against
  a number held in PAWNS, so it printed every evaluation divided by a hundred: `+0.0` on twenty-one plies of
  the Opera Game while the eval bar beside it on the same board read up to `+5.9`, and `+1.0` over a mated
  king. Its gate was green, because the assertion was a regex on the chip's text and `+0.0` satisfies a regex
  for an evaluation perfectly. Nothing compared it to the bar eight pixels away. When two elements show the
  same quantity, assert they agree — not exact equality if they are different snapshots of it, but SCALE: a
  factor of a hundred is not a rounding difference.
- **AN ALTERNATION THAT MATCHES EVERY BRANCH PINS NOTHING.** `gates/regress/21-review-brilliant.js` is the
  only gate covering brilliancy explanations - the item Kunal raised five times before it landed - and it passed
  7 of 7 against a build whose explanation had CHANGED, from "Nothing else came close: Bxf6 was 1.1 pawns worse"
  to "Bxf6 was the only other try, 1.1 worse". The assertion read
  `/Nothing else came close|worse|next best|instead/i` and the bare word "worse" appears in all four branches of
  `dropTxt` (chess.jsx:667-673), so it could not tell them apart. An external challenger found it on 2026-09-14
  by running the designed negative control; nobody reading the gate had noticed, because the regex looks
  thorough. Before writing an alternation over wordings, READ ALL THE BRANCHES THE CODE CAN PRINT and check the
  pattern rejects the others. Better still, assert the branch: match ONE template, assert exactly one of the
  known templates matched, and check the NUMBER the template printed lies in the band that template is printed
  for - the challenger's break puts a 1.1 inside the 0.35-0.99 wording, and that mismatch is detectable even if
  the pin is later loosened. #388.
- **A CROSS-CHECK AGAINST A READOUT FED BY THE THING UNDER TEST IS NOT A CROSS-CHECK.** The "shape is not a
  value" rule sends you to whatever else on screen shows the same quantity - but check WHERE that second
  readout gets its number first. #389's gate needed to prove the engine line's evaluation was not wrong-signed,
  and the eval bar shows the same quantity eight pixels away. It is worthless there: with `engOn` the bar
  renders `engLine` ITSELF (`_engBar`, chess.jsx:3809), so the two agree by construction and the assertion is
  decoration that looks like rigour. The genuinely independent readout, the coach chip, turned out to render
  EMPTY in that state, and two assertions built on it went red on the GOOD bundle before that was noticed.
  What survived is pinned to a fact about the GAME rather than to any readout: White is winning after both
  10.Nxb5 and 13.Rxd7, so a negative number is wrong no matter which element prints it. When no independent
  readout exists, pin to the domain, not to a sibling of the thing under test.
- **A FAILED QUERY IS NOT AN ANSWER, AND CACHING IT IS HOW "BROKEN ONCE" BECOMES "BROKEN FOR EVER."** `sfBestLine`
  resolves `null` on every failure path - worker not ready, idle check failed, postMessage threw, aborted, or
  the WASM trapping mid-search - and never rejects, so the caller could not tell a dead search from a real one
  and stored `{line:''}` as the engine's reply. The position was then never re-queried and the user read a bare
  ellipsis for the rest of the session. Measured on #387: plies 19 and 25 of the reference game, three revisits
  each, never recovered. Before caching anything that came from a worker, an engine or a network call, ask what
  that call returns when it FAILS, and whether the cache can tell the difference. #389.
- **A LESSON RECORDED IN ONE GATE DOES NOT TRAVEL TO THE NEXT ONE BY ITSELF.** At #386, `42-home-devrow` found
  that its own tap was landing on nothing, because the home dev row is BELOW THE FOLD at 375x730 and 320x568; it
  was fixed there by scrolling the finger-scrollable ancestor and asserting the button is on screen before
  tapping. At #390 a brand new gate, `23-full-walk`, opened the SAME gallery from the SAME button and went 4 red
  on the first run for the SAME reason. The rule was written down, in this file, and it still did not carry,
  because it had been filed as a fact about one gate rather than as a habit. **Before tapping anything in a new
  gate, ask whether an existing gate already had to fight that control** - `git log` and the regression log are
  faster than rediscovering it.
- **When something is cut off, assert WHICH THING DID THE CUTTING.** "Nothing is ever truncated" is usually
  the wrong test — on a small screen some text genuinely will not fit. What must never happen is cutting
  without saying so. A `-webkit-line-clamp` draws an ellipsis; a box with `overflow:hidden` does not, and if
  the box is the shorter of the two it wins silently. #387's assertion is that the bubble never sits on its
  own height cap, so the clamp is always what truncates.
- **CHECK THE POLARITY OF YOUR INK TEST BEFORE YOU BELIEVE A PIXEL SCAN.** Confirming #397's fix, I scanned
  the sentence box for text-line bands with `luminance < 110` and got ONE band filling the whole box on both
  bundles - a result that reads like "no lines at all" and would have been reported as "no fourth line" if I
  had squinted at it approvingly. This app is DARK-THEMED: the ground is luminance 20 and the text is 204, so
  a low-luminance threshold selects the BACKGROUND and every row comes back full-width. Inverted to the bright
  pixels, the same crops gave 4 bands on the broken bundle - the fourth only 5 rows tall where a full line is
  13, so visibly cut - and 3 on the fixed one, independently reproducing what the UAT lane had found. Derive
  the threshold from the crop's own min and max rather than hard-coding one, and sanity-check the count
  against what you can already see: a band spanning the entire box means you are measuring the background.
  #397.
- **A CLAMP AND A CLIP ARE TWO DIFFERENT BOXES, AND ASSERTING THE CLAMP EXISTS DOES NOT SETTLE WHICH ONE CUTS.**
  #387's rule above says make truncation VISIBLE, and #394's gate encoded it as `-webkit-line-clamp !== none`.
  That is necessary and NOT sufficient, and the headless UAT lane caught it with a pixel scan the same night.
  The clamp governs how many LINE BOXES are drawn; `overflow:hidden` governs where the CONTAINER ends. If the
  container is taller than the clamped lines, the next line paints into the slack and is cut at the box edge -
  so the screen shows a row of decapitated glyphs UNDER a sentence that has already ended in an ellipsis. It
  does both. The arithmetic is the whole defect and it is one number: `rev-why-txt` at 320 is 3 lines of
  16.9px = 50.7 inside a 58px box, leaving 7.3px of slack. **Assert the CONTAINER is no taller than the lines
  the clamp allows** (`clientHeight <= ceil(lines x lineHeight)`), not merely that a clamp is set. And note how
  it was found: by scanning the painted pixels for ink bands and counting four where the assertion assumed
  three. `uat394-rev-why-clips-fourth-line-320`, #396.
- **A flaky assertion is worse than no assertion, and text that arrives late is a common cause.** #387's ply
  walk disagreed with itself between runs of the SAME bundle, because on a Brilliant or Great move the coach
  sentence GROWS about half a second after you land on it — the sacrifice refutation comes from a debounced
  engine query. A 220ms settle measured the short sentence and a 240ms one sometimes the long. Settle past
  the thing you are racing, then prove it by running the gate twice and getting the same numbers.
- **A PREDICATE THAT DEPENDS ON WHICH ANSWER AN ENGINE HAPPENS TO RETURN IS A COIN FLIP WITH EXTRA STEPS, and
  running the gate twice will NOT find it.** #387's rule - settle past what you are racing, then prove it with
  two identical runs - covers timing. It does not cover this. Gate 22 shipped at #389 with
  `/\d+\.+\s*[KQRBNO]?[a-h1-8]/` as its test for "is this a chess variation": that needs a file or rank
  immediately after the piece letter, so it matches `16. Qd5+` and NOT `16. Qxf7`, where the next character is
  the capture `x`. It went green twice because both runs happened to return a line containing one non-capture
  move, and four builds later the engine returned a line that was ALL captures and the gate called a perfectly
  good variation a bare ellipsis - red on a healthy build. **When an assertion parses something an engine wrote,
  enumerate what the engine can legally produce and unit-test the predicate against that list**, including the
  cases it must REJECT. Eight strings took a minute and would have caught it on the day. #391.
- **"THAT WOULD BE A BIGGER CHANGE" IS AN ESTIMATE, AND AN ESTIMATE IS NOT A MEASUREMENT.** At #389 the
  first-visit half of the engine-trap defect was deferred with the words "fixing the first visit means detecting
  the trap and recovering the worker, which is a bigger change", and a wrong-signed evaluation - a number telling
  the user they are LOSING a position they are winning - shipped as a named residual for two builds. It was one
  line. `sfBestLine` resolves `line||[bm]`, so an empty line means the search returned neither a pv nor a
  bestmove; it died, and the partial score came out of that same dead search, so the fix is to fall back to the
  stored analysis. Naming a residual honestly is good and it is not a substitute for spending ten minutes
  finding out how big it actually is. **Before deferring something user-visible, open the code and look.** #392.
- **A GATE THAT HALTS ON THE FIRST MISSING ELEMENT HIDES EVERY REGRESSION AFTER IT.** `tapCt` throws when its
  target is absent, so #393's new assertion took the whole Review gate down against its control bundle: 4 red
  and then the harness threw, leaving NINETY assertions unrun. Red either way, so the control still worked - but
  had that been a real regression on a real build, the Review screen's only coverage would have stopped at the
  first absence and reported nothing about the rest. Guard anything that TAPS or NAVIGATES on a thing that might
  not be there: go red on its own assertion, then carry on. 89 pass / 8 fail says far more than 2 pass / 4 fail.
- **THE APP KEEPS SEVERAL SCREENS MOUNTED AT ONCE, so "in the DOM, laid out, on screen" is NOT "the user can use
  it".** Home is a `position:fixed` full-viewport layer over the tab screens; `rev-summary` is `fixed inset:0
  zIndex:500` and opaque; menu, look and setup are sheets. A naive hit test that asks "does elementFromPoint at
  this button's centre return this button" reports SIX SCREENS of false defects, because every button on every
  screen underneath fails it. Excusing them by "the covering element is big" is worse than useless: `rev-summary`
  IS big, so that rule hid the very defect the probe was written to find - the same shape as the clip-intersection
  trap, which excuses the real 38.9px overflow as readily as the false 1.4px one. #393 tried three versions and
  shipped none of them; the defect was fixed on direct measurement instead. **An assertion you cannot ground is
  worse than no assertion**, and a pinned footer over a scrolling list will fool the same probe again - those
  buttons are reachable by scrolling, which is "below the fold is not unreachable" wearing another costume.
- **AN OVERLAY RENDERED INSIDE THE THING IT COVERS DEFEATS EVERY "IS IT STILL THE THING" HIT TEST, and that
  is the containment trap wearing its third costume.** #394 removed the coach bubble and the gate's headline
  assertion - nine points across the top third of the board must hit-test to the board - PASSED against the
  control bundle with the bubble fully up. Two faults, and the second is the one that generalises. First, the
  ancestor selector named `[data-ct="rev-grid"]` and `[data-ct="board"]` and NEITHER EXISTS: the board carries
  no `data-ct` at all, and `gates/lib.js` finds it the only way there is, by the widest div whose
  `gridTemplateColumns` is a `repeat(8,...)`. A selector that cannot match reports a defect that is not there,
  which is the "a bad selector is a reading" rule again. Second, and worse: once the selector was right,
  `grid.contains(hit)` was STILL satisfied by the bubble, because the bubble renders as a child of the grid, a
  sibling of the 64 squares. **"The element under your finger is somewhere inside the board" is satisfied by
  the very overlay you are trying to detect.** The fix is to name the thing that must be hit, not its
  container: the 64 squares, so a piece, a badge or a rank label still counts and anything else does not. Ask
  of any containment check: *is the thing I am trying to exclude a DESCENDANT of the thing I am asserting?*
  The same shape as clip-intersection excusing the real 38.9px overflow, and as "the covering element is big"
  hiding the very defect it was written for at #393.
- **A THRESHOLD BELONGS TO THE INSTRUMENT IT WAS CALIBRATED ON, AND MOVING A CROSS-CHECK TO A NEW READOUT DOES
  NOT CARRY THE NUMBER WITH IT.** When the bubble went, gate 21's eval cross-check moved from the coach chip to
  the eval bar and kept its `>= 3.0`. It went RED at +2.8 on a healthy bundle. The 3.0 is real and is the app's
  own - `chess.jsx:727` prints "<mover> is winning here." iff `evM>=3` - but `evM` is the STORED per-ply
  analysis, which is what the chip rendered, while the bar renders a LIVE `sfHit` probe. Two instruments
  measuring the same quantity are allowed to disagree in the decimal; that difference is exactly what makes
  the check independent rather than circular, so demanding they agree to it is self-defeating. Split it: pin
  the BRANCH (the app printed the winning clause, so the stored value is in that band by construction) and
  require the independent readout to agree in SIGN AND SCALE. A >= +2.0 band still rejects everything the
  assertion exists for - a wrong sign (#389 shipped -2.5 on a won position), a hundredfold error (#385 printed
  +0.0 beside a bar reading +5.9), and a dead search returning nothing. **When an assertion you just moved goes
  red, find out which of the two readings changed before you touch the number.**
- **A CONTAINER IS NOT ITS CONTENTS, AND THE CHECK YOU WOULD NATURALLY WRITE PASSES ON THE BUNDLE HE IS
  COMPLAINING ABOUT.** Kunal reported the lesson footer icons as too small. Every one of those buttons measures
  50.5pt square on his phone - above the 44pt minimum, the same height as the pills above them - so a tap-target
  assertion, which is the obvious one to reach for, goes GREEN while the complaint stands. What was small was
  the INK: a 9.2pt close x, 13.8 x 18.3 chevrons, 17.2 x 3.1 dots, inside those 50.5pt boxes. Measure the thing
  the user is looking at: the text node's own box (a Range over the button's contents) or the SVG's, not the
  button's rect. The fix then goes INSIDE the box and never to the box, because that row is `position:fixed` and
  growing it spends board height. `gates/regress/11-lesson.js` is the reference, and its control is the proof
  the distinction is real: on the pre-fix bundle the three GLYPH assertions go red at every geometry while the
  container-height assertion stays green. #395, and the same family as #347's "icons still sized for the text
  labels they stopped carrying" - the tell there and here is a bare glyph left at a font size that was chosen
  for a word.
- **A CLOSED FLAG WITH A FROZEN DENOMINATOR ANSWERS "NONE" TO THE QUESTION IT EXISTS FOR.**
  `gates-without-a-negative-control` was closed at #381 reading "ALL 19 SUITES have now been run against a
  bundle built to fail them". True when written. The suite is now 27, nine gates landed after it closed, and
  the one place anyone would look to ask *which gates are uncontrolled* said "none" - so 44% of the assertions
  in this suite had never been shown able to fail, including its two largest gates, covering the two screens
  the audit ranks #1 and #2 by risk. An external challenger found it; nobody inside the lane did, because the
  flag looked finished. **When a ledger counts against a total that can grow, either it tracks the total or it
  must be reopened when the total moves - never closed at the number that happened to be true that day.** And
  when someone hands you a list like that, CHECK IT rather than repeat it: a grep for "control" clears
  `45-play-setup` and `46-play` wrongly, because both use the word to mean a UI control. #395.
- **FLEX-SHRINK DOES NOT PREVENT A CLIP, IT MOVES IT - so a containment assertion over a flex container CANNOT FAIL
  while any child can shrink.** #398 fixed `rev-why` clipping `rev-engline` and added the check anyone would write:
  no child may paint past the parent's bottom edge. In the two-row state that is a real assertion. In the three-row
  state it is **incapable of going red**, proved against three bundles built to fail it: `flexShrink:0` on the one
  content-sized row changes nothing (21 pass, 0 fail - its natural height is under the height its term reserves),
  `gap:3` fits exactly, and at `gap:4` the check STILL passes because that row shrinks 15px to 12px and absorbs the
  overrun to the pixel. Nothing painted past the edge, and nothing was contained either: the row had its own text
  cut instead, silently, because it is `overflowY:hidden` and a squeezed box draws no ellipsis. **The damage moved
  to the row nobody was asserting over.** This is the fourth costume of the same trap - clip-intersection excusing
  the real 38.9px overflow, "the covering element is big" hiding the defect it was written for at #393, the bubble
  satisfying `grid.contains()` at #394 - and the question that catches all four is the same: *is the thing I am
  trying to detect absorbed, contained, or excused by the very mechanism I am asserting over?* Here the fix is to
  assert the squeeze (`scrollHeight` vs `clientHeight` on every child), which reads 0 shipped and 3 on the control.
- **AN ELEMENT OVERFLOWING ITS CLIPPING PARENT IS NOT PROOF THAT ANY INK WAS LOST, and "clipped by 2px" in a
  write-up will be read as something the user saw.** The #398 defect was real as geometry - `rev-engline` ran to 634
  inside a parent ending at 632, at every ply - and removed **no painted pixel at all**. The row is
  `alignItems:'baseline'`, so its line box sits at the cross-start and the ink ran 616..625 inside a 20px box with
  **9px of bottom slack**; the clipped band was empty in every state, including an overflowing line, where the 5px
  `.scroll` bar also reserves no height (`clientHeight` == `offsetHeight`). Fix it anyway - a box that clips its own
  child is a latent fault a longer string or a larger accessibility font will cash in - but the ink scan costs ten
  minutes and is the difference between "this was cut" and "this could be cut". The same discipline as #395's
  container-is-not-its-contents, pointed the other way: there the box was fine and the ink was wrong; here the box
  was wrong and the ink was fine.
- **A WATCHER THAT GREPS FOR A PROCESS MATCHES ITSELF, so the one thing that was supposed to notice the hour-long
  step finishing can be the one thing that cannot.** #407 left `while pgrep -f "gates/gates.sh" >/dev/null; do
  sleep 30; done` running in the background so the suite's green would wake the session. `pgrep -f` reads whole
  command lines, and that loop's own command line contains the pattern, so it waited on itself: the suite went
  green at 05:32 UTC and nothing looked at it until the 08:22 scheduled wake - **two hours fifty minutes of a
  four-hour slot**, on a pass whose work was already committed and whose log was already on disk. Nothing was
  lost and the whole cost was the slot. It is the same shape as the traps three rules above (an assertion whose
  expected value is read from the thing that selects the case; a cross-check fed by the thing under test): *the
  check and the thing being checked were the same object.* Exclude yourself (`| grep -v $$`), or match the
  `node` process, or wait on the PID you started - and do not let one watcher be the ONLY way a finished step
  gets noticed. **#416 broke this twice in one hour, in the hour it spent writing about self-reference.** First
  the same waiter (`until pgrep -f "15-gallery-playall.js"`, which waits on itself), then the sibling that is
  worse: `pkill -f "<pattern>"` at the head of a compound command **kills its own shell**, because the shell's
  command line contains the pattern - so the edit behind it never ran and three control runs were lost. `pgrep`
  hangs; `pkill` terminates the thing that called it. Wait on a FILE the job writes, or on a PID you captured.
- **NEVER EDIT A SHELL SCRIPT WHILE IT IS RUNNING. BASH READS A SCRIPT BY BYTE OFFSET AS IT GOES, SO AN EDIT
  MID-RUN MAKES THE INTERPRETER READ GARBAGE FROM A SHIFTED FILE - AND IT FAILS AT THE END, AFTER THE WORK.**
  #461 launched the 71-minute suite at 07:36:29Z and then patched `gates/gates.sh` twice on two upheld antagonist
  vetoes, at 08:19:59Z and 08:36:15Z, both inside the run. All 48 sections ran and ALL 48 WERE GREEN - those are
  node subprocesses and their results were real - and then the suite died before writing its footer with
  `gates/gates.sh: line 196: hit: unbound variable`. There is no `hit` at line 196; line 196 is a `fi`, and `hit`
  is a variable 7 lines earlier inside a branch that never executed. **The error message is a fragment of a file
  that no longer exists at that offset**, which is why it cannot be found by reading the script, and why NONE of
  the four committed versions reproduces it: `bash -n` passes on every one of them and the full-suite footer path
  runs clean on every one of them. REPRODUCED in ten seconds rather than argued: a three-line script that sleeps,
  edited mid-sleep to insert padding above the sleep, prints `line 5: g: command not found` - the same shape, a
  fragment of a word - while the unedited run is clean.
  WHAT IT COST: the whole suite. 48 green sections with no footer and no `GATES GREEN`, so by this project's own
  bar the log authorises nothing and the run has to re-gate from the top. The results were not wrong; they were
  unusable, which is the same thing at the push gate.
  THE HABIT: freeze the harness before you launch. Record `md5sum gates/*.sh` before the run and check it after -
  if it changed, the log is suspect whatever it says. THE MECHANICAL FIX, one line at the launch and not in any
  script: run the suite from a COPY, so a later edit to the repo copy cannot reach the running interpreter.
  Filed as `jobs/the-suite-must-run-from-a-copy-of-its-own-script-2026-10-02`.
  **THE COPY MUST STAY INSIDE `gates/`, AND THE `cp gates/gates.sh "$T"/` THIS LINE USED TO PRESCRIBE IS WRONG
  [#493, R18].** `gates.sh:1351` (it was `:33` when #493 wrote this) is `G="$(cd "$(dirname "$0")" && pwd)"; ROOT="$(dirname "$G")"`, so the script
  derives the suite directory and the repository root FROM ITS OWN LOCATION. Copied to a scratch directory it
  resolves `ROOT` to that directory's parent, finds no `app.js` and no `regress/`, and the run dies at once -
  so the prescription as written does not merely fail to help, it cannot be followed. Use a sibling name inside
  `gates/` instead: `cp gates/gates.sh gates/.gates-run-<N>.sh && bash gates/.gates-run-<N>.sh '#NNN'`, which
  keeps `G` and `ROOT` correct while the interpreter reads a file no later edit touches. `.gitignore:3` already
  carries `gates/.gates-run-*.sh` for exactly this. **ATTRIBUTION CORRECTED BY #493's OWN ANTAGONIST A BEFORE
  ANYONE READ IT [R18]:** #493 first wrote that the pattern was "added by #475". `git blame -L3,3 .gitignore`
  reads **`c6ad8ba`, 2026-10-02, "#465: the register answered `free` for 88 numbers..."** - so the pattern has
  been here since **#465**, two days and ten builds earlier than claimed. #475 (`a5d50b0`) added line 4 onward:
  the explanatory comment, which is where the `dirname $0` reason is stated, and a second pattern. So the
  correct version has been in the repository since #465, its REASON was written down at #475, and only this
  file still carried the broken prescription. That is the R45 shape (a rule against a rule) and it is why a fix recorded in one home
  does not travel: #493 rediscovered it from `gates.sh:33` before launching its suite, which cost two minutes
  and would have cost a run to anyone who pasted the old line.
  AND NOTE WHICH FAMILY THIS IS IN: it is the self-reference trap this file already records at #407 (a watcher
  whose `pgrep -f` matched itself) and #416 (a `pkill -f` that killed its own shell) - *the tool and the thing it
  was operating on were the same object*. Here they were the same FILE, and the window was 71 minutes wide.
- **BEFORE ASSERTING A PROPERTY OF A COLLECTION, ASSERT THE COLLECTION IS NON-EMPTY - IN ITS OWN `L.say`,
  NOT AS A CONJUNCT.** `every()` and a negated `test()` both return TRUE over nothing, so an assertion whose
  input set can be empty reports PASS loudest exactly when the thing it guards has disappeared. This is the
  eleventh costume of the trap above and it is now measured as a CLASS rather than three accidents: #493's
  two antagonists found **three live instances in one pass** - `gates/regress/67-sel-cls-consumers.js`'s D2
  (`misses.every(...)` over a game that renders no Miss row, which is the state the Miss half of that defect
  IS), `gates/regress/25-online-clocks.js:191` (`!/\/ move/.test(summ)` where `summ` is `''` whenever the
  summary selector's middot or 90-character cap drops the line), and `gates/regress/15-gallery-playall.js:257`
  (`const EXPECT_BOARD=[];` making SIX board-conditioned PASS lines unable to fail, two of which are the same
  measurement written twice). THE REMEDY IS A SEPARATE ASSERTION, because a conjunct whose halves cannot fail
  independently is itself the trap - `25-online-clocks.js:137` asserts `sheetScroll.sh>sheetScroll.ch` on an
  object the selector at `:86-89` only produced BECAUSE `scrollHeight>clientHeight+1`, so that half is
  guaranteed by construction and the compound reads as two checks while being one. **A missing denominator is
  reported, never credited:** make it a red, or an explicit note that says it did not run, and never a PASS.
- **A COUNT WITH NO SCOPE CANNOT BE CHECKED, AND TWO OF SIX PUBLISHED CONTROL RESULTS TURNED OUT TO BE SUBSET
  RUNS.** `gates/regress/49-home.js` arrived with six negative controls recorded in its lane document as bare
  numbers ("NC2: 15 red", "NC5: 12 red"). Re-run here, the full gate gives **27** and **14**; measured,
  `CT_HM_BLOCKS=A,B` gives exactly 15 and `CT_HM_BLOCKS=B` exactly 12, so both counts were taken with the run
  restricted and published as though they were the whole gate. Neither number was WRONG - what was wrong is
  that no reader could reproduce them, and in NC5's case the subset dropped the two assertions that most
  directly prove the breakage (the tile taps: after swapping Review and Play, the analyze tile opens Play).
  NC1, NC3 and NC4 reproduced exactly and their notes even name their own vacuities, so this is not a story
  about a careless lane; it is about what a number means. **Publish the command with the count** - the bundle,
  the geometry, the block filter, the assertion ids - or the next person re-derives it from scratch or, worse,
  trusts it. Same family as the thin gatelog whose footer was right and whose body had no PASS lines (#405)
  and gate 47's control recipe naming line numbers that had moved 36 down (#399). #411, #412.
- **THE FIX A FLAG PROPOSES IS A HYPOTHESIS, NOT A PRESCRIPTION - CHECK IT AGAINST THE MECHANISM BEFORE
  IMPLEMENTING IT - AND QUOTE IT PROPERLY, BECAUSE THE FIRST VERSION OF THIS RULE DID NOT.**
  `gate15-baseline-is-the-unsettled-frame` offered **two** remedies: "take the baseline after the card has
  settled (one extra settle before the first sample of a caption), **or** require a shrink to persist across two
  consecutive samples the way `26-invariants.js`'s 4b does since #413. Either is a few lines." The first is
  essentially what #416 shipped. The second **does not work at all**: 4b's two-sample filter drops a transient
  ROW, but here the transient is the **BASELINE**, and the shrink from it to the settled value persists for ever,
  so a persistence filter keeps the false red to the pixel - and "either is a few lines" invites picking the
  cheaper-looking one. So the rule is: a flag's measurement is evidence; each fix it suggests is one more claim
  to break, and where it offers alternatives they are not interchangeable. This bullet first went in quoting
  only the second option, which made a half-right flag look simply wrong - the #416 antagonist read the flag
  live and caught it. **When a rule in this file quotes a source, the next reader will trust the quotation:
  quote all of it, and say which part you acted on.** #416.
- **GUIDANCE THAT MUST SURVIVE A STAND-DOWN GOES ON MAIN OR IN THE TRACKER, NEVER ONLY IN A FILE ON YOUR OWN BRANCH [#550
  item (129); jobs/handoff-guidance-written-on-an-unmerged-branch-is-invisible-to-every-later-run-2026-10-01].** A routine
  run is cloned onto main, so anything a run writes into HANDOFF.md, CLAUDE.md or RUN-LOG.md on a per-run branch that never
  lands is invisible to every later run BY CONSTRUCTION - and those are exactly the files a stood-down run is tempted to write
  its handover into. Measured 2026-10-01: a paragraph a run charged itself for not reading ('DO NOT DROP THE FLOOR EITHER')
  was at HANDOFF.md:218 on claude/cool-noether-gccllp and `grep -c` found it 0 times on main, so no run could have read it,
  and the self-criticism built on it was a false lesson. So when you stand down without landing, put what the next run must
  know in claims/repo-pen, the job's record or a flag - and say in your run report which one. (The prompts/build-run rule that
  says the same is the orchestrator's edit; porting or dispositioning the branch-only lines already out there is its own run.)

- **FETCH BEFORE YOU BUILD, NOT BEFORE YOU PUSH.** The rule above says fetch before any push, and that is correct
  and fires far too late. On 2026-09-18 a session resumed on a container pinned at `fdb8c0b` (#398), read the
  procedure fresh, read every flag, read the decisions and the Decision Desk, picked the top feature spec,
  measured the app, wrote an amber record, built it, wrote a 40-assertion gate, proved it against a negative
  control, took an antagonist pass, fixed a veto, and reached `GATES GREEN #399` with 1096 PASS — and only THEN
  ran `git fetch`, which said `origin/main` was at #415, forty-three commits ahead, and that the online-clock
  pills had shipped as the real #399 three days earlier with their own amber record and their own gate. Every
  line of the app change was already on main. **The build number is the tell, it is available first, and it is
  free:** this file already says numbers are one sequence and that two trees carrying the same number cost a
  rebase at #375. So the first action of any pass that intends to change code is
  `git fetch && git log -1 --oneline origin/main`, and if local HEAD is not `origin/main`, rebase or reset
  BEFORE choosing what to build — because **the queue you are about to read may describe work that is already
  done, and a spec marked build-ready is a statement about the spec, not about the repo.** What saved that run
  was the antagonist pass on the duplicate build, which found a live defect the real #399 had shipped without:
  see `online-clock-starts-at-invite-not-at-game`. #416.
- **AN ASSERTION KEYED TO A HOOK YOUR OWN BUILD ADDS CANNOT BE CONTROLLED, AND ITS CONTROL WILL LOOK LIKE IT WORKED.**
  #432 added `[data-ct="games-cap"]` to the Review limit line and wrote three assertions that queried it. Run against
  the shipped #431 bundle - the ideal control, free, and the actual broken build - the attribute does not exist, so
  the reading came back `null` and two things happened that both look like success. A7b, "the screen states the month
  window", went RED: the right verdict for the wrong reason, a MISSING SELECTOR rather than wrong wording, and it
  would have gone red identically on a bundle that fixed the wording without adding the hook. Worse, A7c, "the screen
  does NOT state a games cap as the bound", went **PASS on the one bundle in existence where the screen does exactly
  that** - the defect itself, certified absent, because the assertion was looking through a hole the fix had drilled.
  The sentence was on screen the whole time; only the hook was new. **A check that reads only what the fix added
  cannot see the defect the fix removes.** The repair is to locate the element by WHAT IT SAYS and assert against the
  rendered text, keeping the new hook for convenience only. This is the sixth costume of the trap this file already
  records five times - clip-intersection excusing the real 38.9px overflow, "the covering element is big" at #393, the
  bubble satisfying `grid.contains()` at #394, flex-shrink absorbing the overrun at #398, the log footer computed from
  the log at #419: *the check and the thing being checked were the same object.* Here they were the same COMMIT. The
  sweep for other instances - every data-ct-keyed assertion whose attribute and assertion arrived in one build, found
  with `git log -S` and no browser - is `jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29`,
  and it is UNCOUNTED, which is the honest state of it.
- **AND A THRESHOLD NEEDS THE WHOLE STACK UNDER IT, NOT THE FIRST OPAQUE THING YOU FIND.** The same run's contrast
  check composited white text against the nearest OPAQUE ancestor, `rgb(20,22,27)`, and returned **4.51:1** - just
  above WCAG AA's 4.5, so the assertion could not fail - while the antagonist's report and a hand calculation both
  said **4.37**. One translucent layer sits between the text and that ancestor; the effective background is
  `rgb(25.7,32.6,41.9)`, and compositing every layer in order reproduces 4.37 and 3.75 to the hundredth. **The
  threshold sat BETWEEN the two readings**, so the wrong instrument would have shipped a contrast fix with nothing
  able to see it, and the disagreement with the antagonist's published number was the only tell. Make a ratio print
  its own inputs - alpha, effective background, opaque base, how many layers were composited - so the next reader can
  see which of two numbers to believe. Same family as "a threshold belongs to the instrument it was calibrated on".
- **A FIXTURE THAT ENCODES THE SAME ASSUMPTION AS THE CODE CANNOT SEE THAT ASSUMPTION, AND EVERYONE WHO REASONS FROM
  THE FIXTURE INHERITS IT.** `gates/regress/61`'s archive-index fixtures were all CONTIGUOUS runs of months. The real
  API is not: `api.chess.com/pub/player/<u>/games/archives` lists **only the months in which the player has games**. So
  `ACCT_GMONTHS` bounds INDEX ENTRIES and the screen said "your last 6 months", and the gate went **89 of 89 green over
  a sentence wrong by 4.7x** - 8 entries spread over **28 calendar months**, measured at #432. The gate could not fail,
  because its fixture had quietly agreed with the bug. Note who was blind: the build AND antagonist A, both of whom
  reason from the diff and the gate; it was found only from the SHIPPED-SURFACE door, by an antagonist with no fixture
  to mislead it. **Before you pin a fixture's shape, check what the real thing returns** - one page of API docs, or one
  recorded response. And when a gate has never gone red on an input class, ask whether the input class exists in it at
  all. The repair is the input, not the assertion: #433's sparse index reddens the old bundle at claimed 6 / measured
  28. Same family as #375's gate that forced a 3-worker pool and so exercised the fixed path twice. #432, #433.
- **A PREMISE IN A COMMENT IS NOT A MEASUREMENT, AND THE BUILD THAT INVALIDATED IT MAY ALREADY HAVE SHIPPED.** #432's
  returning-user fallback rested on a sentence in its own comment: "no pre-#431 store can ever reach 200, so the whole
  installed base sits at or under 40." True the day it was written. #433 built an inference on top of it and printed
  **41, 137 and 199 back at players as caps this app has never had** - 160 invented limits, which is the #431 defect
  (a limit stated that did not bind) with a worse number in it. The antagonist settled it in ONE command:
  `git show origin/main:app.js | grep -c ct_acctcap` is **0** while that same tree carries `ACCT_GMAX=200`, so the
  store-with-no-recorded-bound population is pre-**#432**, not pre-#431, and spans 0..200 rows. This is #405's frozen
  denominator pointed at a PREMISE rather than at a count: the comment did not go stale by being wrong, it went stale
  because a later build shipped underneath it. **A comment that reasons about what earlier builds could produce is a
  claim about `origin/main`, and `origin/main` is one grep away.** #433.
- **A GREEN LOG IS A STATEMENT ABOUT THE SUITE, NOT A PERMISSION, AND THE ADVERSARIAL HALF OF THIS PROJECT'S PUSH
  BAR IS RECORDED NOWHERE A TOOL CAN READ.** At 2026-10-01T00:31Z a run looking for a way out of a deadlock found
  a gated-green ancestor and pushed it on FOUR green checks, every one of which was correct and which I re-ran:
  `merge-base --is-ancestor origin/main e765135` true; `verify-log.sh 441-all.log '#441'` OK at 47 suites and
  3097 PASS with the footer agreeing; `git show e765135:app.js | md5sum` equal to the md5 that log's own footer
  names; `git show e765135 --stat` adding only the log file. **NONE OF THEM CAN SEE THAT #441 REFUSED TO PUSH
  THAT EXACT TREE**, because what stopped #441 was two P0s in code the suite had no gate for - measured at the
  gated sha 409b897, `chess.jsx` carries 0 occurrences of the `_selL` fix and `gates/regress/67-sel-cls-consumers.js`
  is ABSENT, so the 3097-PASS green is honest and blind. The only warning in existence was one sentence in a prose
  table cell: `RUN-LOG.md:247` **on `origin/claude/cool-noether-gccllp`**, reading "then stood down on two P0s
  from the adversarial pass" - a branch that never merged, so main did not even carry it. **Name the tree when
  you cite that line.** BOTH of #450's antagonists independently reported the citation as dangling, because line
  247 *of main* is #437's job-counting rule, and I was one command away from "correcting" a citation that is
  exactly right on the tree where the sentence lives. One line number meaning two different things on two trees
  is not a footnote, it is the defect - which is why a prose cell is not a carrier and why `gates/held-trees.tsv`
  goes to main. Reverted 17 minutes later by the run's own antagonist. `GATES GREEN` is checkable by grep; "antagonist B found two P0s" was a
  sentence in a table. **So when you stand down on something the suite cannot see, write the row in the same step
  (`gates/held.sh add`) and commit it to MAIN** - #441's warning was lost precisely because it lived only on a
  branch, and a reverted commit takes its log with it. #450.
  And note the shape: this is the trap this file already records six times - clip-intersection excusing the real
  38.9px overflow, "the covering element is big" at #393, the bubble satisfying `grid.contains()` at #394,
  flex-shrink absorbing the overrun at #398, the log footer computed from the log at #419, the assertion keyed to
  a selector its own build added at #432 - *the check and the thing being checked were the same object.* Here they
  were the same QUESTION: every tool asked about the log, and the thing that mattered was not in the log. Which is
  also why a `shippable` field written by the pushing run is not the fix and would have been the eighth costume:
  the register row is written by the run that HELD the tree and read by a different run later.
- **A BUILD NUMBER IS CHECKED FOR REUSE AT THE BUNDLER NOW, AND THE TWO-LINE COLLISION WAS NEVER THE COMMON CASE.**
  This file already says numbers are one sequence, that two trees carrying one number cost a rebase at #375, and
  that `#416` names two trees. All true, and all about an accident between two build LINES. **MEASURED at #454,
  one `git show <sha>:app.js | md5sum` per app.js commit on origin/main: of the EIGHT numbers with an app.js
  commit in a routine (shallow, 50-commit) clone, FOUR name more than one distinct bundle** - #440 three, #441
  two, #451 three, #452 two. A number is ambiguous about as often as not, with no second line in existence,
  because any run that fixes something mid-pass rebuilds. #439's "three bundles under one stamp" was filed as an
  anomaly and is the median. A LOWER BOUND twice over: committed bundles only (#439 reads 1 by this method and
  three existed), and only back to #439. **So "measured on #NNN" is not a reference. Cite the bundle md5.**
  The guard: `gates/build-numbers.tsv` is the register of issued numbers, `gates/buildnum.sh`
  (`check|stampable|next|mint|add|record|list|sweep|clear`) reads and writes it, `gates/buildnum-selftest.sh`
  is its **controls as a command rather than a paragraph - run it for the count, which is not written here**
  (it read "47" until #544's antagonist B ran it and got 245, and the verb list omitted `sweep` and the
  `clear` #544 added; same frozen-denominator shape as the gatemanifest bullet above), and `gates/build.sh` refuses a number that is not this run's
  before esbuild runs. Take one with `CT_RUNID=<runId> gates/buildnum.sh mint '<what for>'`, then build it.
  **BE PRECISE ABOUT WHAT IT ENFORCES: NON-REUSE, NOT MINTEDNESS.** `gates/build.sh '#300'` still succeeds,
  because #300 is absent from the register; the run therefore still CHOOSES its number and what it can no longer
  do is take one that is somebody else's. Stamping a number with no `minted` row is WARNED, not refused.
  Holes, both loud: `CT_OUT` (a trial bundle) reports the verdict without enforcing it, because every negative
  control in this suite builds under an existing number and enforcing there would stop the project proving its
  own gates; `CT_RENUM=1` overrides for a deliberate rebuild and prints the rows it overrides.
  **AND THE CROSS-SESSION HALF IS A SEPARATE DOCUMENT, BECAUSE THE REPOSITORY CANNOT SEE AN UNPUSHED NUMBER.**
  The register knows only what has been committed and pushed, so two live containers that have each built and
  not yet pushed are invisible to each other in it - precisely the #416 case. Tracker `docs/buildnumber` is
  minted with `if_version` PINNED so the second writer BOUNCES. Use both; **if they disagree the HIGHER number
  is safe and the disagreement is itself a finding.**
- **"IS IT RECORDED" AND "IS IT MINE" ARE TWO QUESTIONS, AND ASKING THE FIRST ONE DEADLOCKED THE SECOND.** #454
  shipped its guard as `build.sh` calling `buildnum.sh check`, which is true of ANY row - including the `minted`
  row `mint` had just written for that very run. So the documented sequence, mint then build, **refused the
  number it had just been issued, and the remedy it printed was "mint a fresh one", which loops for ever.** The
  only escape that wrote a bundle was the override its own header forbids. The same conflation refused the
  mid-run rebuild, because `build.sh` wrote a `built` row and then read it back as a reason to refuse itself -
  *the check and the thing being checked were the same object*, for the ninth time in this file. The fix is a
  separate predicate, `stampable`, which asks whether every row claiming the number is THIS RUN'S.
  **THE TELL, AND IT IS THE REUSABLE PART: the register shipped with ZERO `minted` rows**, so the happy path had
  never been executed once - the only route that worked was the one the tool told you not to use. An untested
  path is not a passing path, and a count of zero in the one column the happy path must write is how you see it
  from the outside. Found by antagonist B from the shipped-surface door; the diff-side antagonist, which had the
  same files, did not see it, because reading a diff tells you what changed and not what the thing is like to
  use. Both vetoed; both vetoes were upheld and fixed before the push.
- **AN ALARM THAT IS WRONG FOUR TIMES IN FIVE DESTROYS THE SIGNAL IT WAS BUILT FOR.** The same build had
  `check` print "that is a COLLISION ... Do not reuse it" for any number with more than one row. Of the five it
  fired on, **four are not collisions** - #440, #441, #451 and #452 each name several artefacts because their
  run rebuilt mid-pass, which the same tool's `record` calls legal eight lines away. It fired hardest on **#452,
  which is what origin/main actually serves**, telling any auditing run that the live build names two trees. One
  number in this project is a genuine two-tree collision and it is #416, whose own rows say so. Reserve the loud
  word for the real case and say "names N artefacts, cite the md5" for the ordinary one, or the second day of
  the alarm is the day it gets ignored.
- **A VETO THAT CHANGES THE TREE RESETS EVERY FIGURE ALREADY WRITTEN ABOUT IT, AND THE RUN-LOG ROW IS ONE OF THEM.**
  #423's close-out committed its RUN-LOG headline cell as written BEFORE its antagonist veto, and the veto
  response at bf6a455 rewrote the gate under it, so six figures in that cell described the vetoed gate while
  later paragraphs of the same row published the corrections: the row contradicted itself and a reader of the
  headline got the superseded number. #422 needed the same correction one build earlier (8cd81ec, its elapsed
  minutes 97 -> 92), so it is a class, not an accident. So after any veto response, culprit drop or revert
  that changes the tree, re-derive from the shipped artefacts - the final log, the pushed sha, `date -u` -
  every figure in your RUN-LOG row, run report and builds record before the close-out commit, and never carry
  a cell forward because it was already written. (#546, item (5);
  jobs/run-log-423-cell-describes-the-pre-veto-gate-2026-09-27. The #423 cell itself was corrected at #545.)
- **Absence is the hardest thing to measure.** "This does not exist" must list the screens and
  states actually checked.
- **The board is sacred.** Maximise the board, minimise everything else, and the board must never
  jump. A row that can appear must reserve its space. If a fix costs board height, put it in a sheet.
- **Kunal certifies closed, not you.** Done is a claim until he confirms on his phone.
- **Measure after interaction, not at the start position.** Two P0s lived for months at game over
  and at a lesson's end because every measurement was taken at move 0.
- **A gate must exercise the configuration the USER has, not the one the fix was written for.**
  #375 made the review reproducible on the worker-pool path and left the single-worker fallback
  serving the old, unreproducible code out of the same build - and the gate written to guard that
  fix forced a 3-worker pool for every run, so it exercised the fixed path twice and would have gone
  green on every broken build. Found in #377 by reading the source. When a code path is chosen by
  the device (`hardwareConcurrency`, `deviceMemory`, a `ct_*` override), the gate covers EVERY
  branch or it is not a gate.
- **Prove a gate against a deliberately broken build before trusting its green.** Twice in one day a
  gate passed on a bundle built to fail it. Both times the fix was to assert the thing itself, in the
  BUNDLE UNDER TEST, rather than only its downstream symptom - a symptom that a fast machine may not
  be able to produce at all.
- **A NEW CONTROL SET IS RUN AGAINST THE TREE WITH ITS OWN SUBJECT REMOVED, AND SEEN TO GO RED, BEFORE IT IS COUNTED [#550
  item (126); jobs/a-control-set-can-score-full-marks-with-its-own-subject-deleted-2026-10-02].** A set of controls can score
  full marks with the thing it controls deleted - each control reddens a mutant, and none of the mutants is "the fix is not
  there". So when a build adds a control set (a selftest arm, a gate block, a register check), it also runs that set once over
  the tree WITHOUT the fix or arm it exists for - the change reverted, the arm stubbed, the guard's condition defanged - and
  records that the set went red there, by name. Examples in this batch: gates/audit/verify-patch-set.sh C103/C104 with
  ps_undeclared_hunks stubbed; records-gate's C9d/C10/C11 mutation arms. And the counter-example, kept so it is not
  repeated: gates/control-audit.js (7b) stayed GREEN with its new total>0 refusal removed (the full-scope mismatch fired
  first), so that refusal was NOT shown able to fail. **THAT WAS TRUE WHEN WRITTEN AND IS FALSE SINCE d62103d (13 Nov) [R18,
  #554; jobs/a-control-set-can-score-full-marks-with-its-own-subject-deleted-2026-10-02, the orchestrator's 15 Nov gap 2]:**
  measured on #554's tree, `node gates/control-audit.js --selftest` reads 44/0, and with the refusal line (`if (!(r.total >
  0))`, control-audit.js:232) deleted it reads 40/4 - (7b) and (7d) red, and (10)/(10b) name them - so the refusal IS now
  shown able to fail, and the sentence stays here only as the history of a control that was added. A set that has only ever been run over the
  tree that contains its subject has not been shown able to fail. (The
  prompts/common R36 fourth admission test that says the same is the orchestrator's edit.)
- **THE IMPRESSIVE ARGUMENT IS NOT THE SOUND ONE, AND THE CONTROL THAT TELLS YOU WHICH IS CHEAPER THAN THE
  ARGUMENT.** #418 left three full-suite logs and the question was whether any authorised a push. I proved two of
  them came from overlapping runs by hashing all 36 gate sections in each and finding **26 byte-identical**,
  including `49-home` at 53,951 bytes, and wrote up "two independent browser runs cannot emit 53KB of identical
  measured rects and timings". It reads like measurement. It is worthless: the control - `416-all` against
  `416b-all`, two runs I KNEW were sequential - shares **29 of 36**, MORE than the pair I was calling proof,
  because most gates in this suite print fixed assertion text and rects that do not vary between runs. The
  comparison has no discriminating power at all, and I had already committed and filed two flags on it before
  running the one command that checks. **The sound proof was two lines the tool already prints**: `gates.sh`
  stamps its header at run START, `418b-all.log` says 15:27:20Z and `418c-all.log` says 15:27:30Z, both are
  complete 36-section runs, and no full suite finishes in ten seconds - so the second began inside the first. One
  sentence, no script. So: when an argument needs a program to make it, ask what that program would print on a
  case you already know is FINE before believing what it printed on the case in question - and look first for the
  argument you can state from data already on the page. Same family as #416's "print the before and after of the
  MEASURED value", one step earlier: there the control did not move the number, here the control was never run.
- **AND THE SAME PASS PUBLISHED A SECOND UNMEASURED NUMBER FOR THE SAME REASON.** Having withdrawn the above, I
  wrote that a clean suite takes "~25 min" against #418's ~44, so the 44 "was inflated by the contention" -
  extrapolated from the first attempt's 11 gates in 7.5 minutes. Measured, #419's clean single run took
  **43m 44s** (17:01:15Z to 17:44:59Z), which is #418's figure to the minute. The gates are nowhere near uniform:
  the cheap ones come first and `45`, `47`, `48`, `49` dominate the tail, so a linear extrapolation from the head
  of the run is not an estimate of the run. Two consequences. The wall clock is set by the app's own holds and
  not by CPU, so two overlapping suites did NOT measurably slow each other - and therefore **the lock is not
  justified by a demonstrated timing perturbation, which I never measured.** It is justified by what WAS proved:
  a shared per-gate log path plus two runs inside one window, and one corrupt log out of it.
- **A GATE LOG'S FOOTER CANNOT VOUCH FOR THE FILE IT WAS DERIVED FROM.** `PASSN=$(grep -c '^PASS' "$ALL")`
  computes the total FROM the log, so #405's self-consistency check - footer equals actual PASS count - holds for
  any assembly of that file, however it was assembled. It is the fifth costume of the trap that also excused the
  real 38.9px overflow by clip-intersection, hid the defect it was written for at #393 with "the covering element
  is big", let the bubble satisfy `grid.contains()` at #394 and let flex-shrink absorb the overrun at #398: *the
  check and the thing being checked were the same object.* What protects a log's provenance is the LOCK (#419) -
  one suite at a time - not anything `verify-log.sh` can read afterwards. And note how the corrupt one was
  caught: refused for "carries no footer", which is FALSE (the footer is there and reads 1855) - grep goes binary
  on a NUL and prints "binary file matches" instead of the match. **A wrong reason that reaches the right verdict
  is a trap, not a check.** (Self-consistency would have refused it too, had the footer been readable: its actual
  `^PASS` count is 1851, not 1855. Partial protection, by luck again, and naming neither cause.)
- **A LONG SUITE CAN BE KILLED MID-RUN IN THIS CONTAINER, AND NOT BECAUSE THE SESSION WENT IDLE - THAT PREMISE IS
  WITHDRAWN [R18; #550 item (119), jobs/the-only-route-to-a-push-is-an-85-minute-suite-this-container-does-not-reliably-
  survive-2026-10-06].** This bullet used to read "LONG BACKGROUND WORK DOES NOT SURVIVE AN IDLE TURN". #419 was killed
  TWICE mid-suite - at 11 of 36 gates and again at 7 of 36 - with no error in either log, every node process gone, and the
  lock left behind un-trapped, so SIGKILL rather than an exit; `nohup` did not help and neither did `setsid` with PPID 1;
  and both kills landed while the session sat between turns, which is why this bullet blamed the idle turn. **#494 FALSIFIED
  THAT:** its second suite (17:16:30Z, 7 Oct 2026, logs 494b-*.log) was killed 18 minutes in, at 11 of 58 green, WHILE a
  two-minute Monitor was armed AND tool calls were being made continuously - the harness reported a container restart - and
  #486 lost a suite at 46 of 56 the same way. So the cause is a container restart this lane cannot see under, the idle turn
  was coincidence, and a busy session does NOT keep a suite alive (#522's 111-minute survival with a heartbeat armed is one
  survival, not a mechanism). WHAT THE MITIGATIONS DO, said precisely: launch detached and arm a `Monitor` whose events keep
  arriving (progress every couple of minutes plus every terminal state) - that does not prevent a kill, it REPORTS one
  within minutes, and silence is indistinguishable from "still running" without it; cover death explicitly, because a
  watch that greps only for `GATES GREEN` is silent on a kill; push the per-run branch early, which is what preserves the
  WORK. Nothing preserves the MEASUREMENT: an interrupted suite is no verdict, there is no resume or partial credit, and a
  partial log is named `NNN-all-INCOMPLETE-container-restart.log` (prompts/build-run's hand-off paragraph). The full suite
  now takes about 95 to 190 minutes, not 44. Two corollaries that each cost a run to learn: a stale-lock takeover is not
  optional, because the FIRST accident after shipping the lock was a SIGKILL that left one behind and would otherwise have
  jammed every later suite; and the per-run log stem is what preserved the two killed runs' per-gate logs instead of letting
  the relaunch overwrite them.

## Temporary code, with an expiry

Anything shipped as a diagnostic gets a removal condition written down here on the day it ships, because
permanent dead code is how the last pile of ghosts built up. Remove it when its condition is met, and delete
its row.

| what | where | comes out when |
|---|---|---|
| the ply log: records each ply change behind the Layout readout switch | `chess.jsx`, search `plyLogOnRef`; gate `gates/regress/32-plylog.js` | Kunal certifies `k12` closed on his own phone (#376, 2026-09-13) |
| the online move delay readout: per-move send-to-ack and server-to-arrival times behind the Layout readout switch | `chess.jsx`, search `odRef` (also `odNote`, `odSend`); `index.html`, search `_clockProbe` and `_srvStamp`; gate `gates/regress/426-online-move-delay-readout.js`; pairs `gates/pairs/jobs/online-play-measure-how-long-a-move-takes-to-reach-the-opponent-2026-12-20.json`; note `claude/agents/ON5-move-delay-557.md` | the follow-up fix job for the online move delay is closed by Kunal on his own two phones (ON5, #557, 2026-12-23) |

## The overnight run

A scheduled task wakes THIS session at 04:00 UTC (midnight ET) — never a fresh chat, because a second
builder is exactly what collided on 13 September. It runs only if there is work, and the bar is
deliberately high: a flag counts as outstanding only when `broken` is true AND it has no `handled`
field. **`acked` is not `handled`** — the first means someone read it, the second means it shipped.
An answered decision counts only when the `choice` selects a real option; "draw me options first" and
"let's talk" are not answers. **AND MOST UNHANDLED `broken` FLAGS ARE ARCHIVES, NOT WORK, SO THE BAR EXCLUDES THEM BY PREFIX [#546,
item (30); jobs/the-overnight-run-bar-counts-125-flags-and-77-are-per-build-archives-2026-10-10].** A lane files its
per-build and per-sweep reports `broken: true` by convention and nobody closes an archive, so the literal bar above
never reads zero. Flags whose id begins `antagonist-`, `auditor-`, `uat-ext-`, `standing-`, `orch-sweep-`, `sit-`,
`spec-gate-`, `specgate-`, `supervisor-` or `build-ext-` are reports, not work - prompts/build-run STEP 1's own
exclusion list, which also drops the standing-rule ids (`pen-lock-one-writer` and its siblings). THE DECOMPOSITION,
re-derive it rather than trust it: MEASURED 30 Oct 2026, 12:2xam ET, over all 687 flags (two pages) - 266 `broken`,
118 of them with no `handled`, of which 83 are `antagonist-a-`/`antagonist-b-`, 9 `standing-`, 5 `orch-sweep-`,
5 `auditor-`, 5 `spec-gate-`/`specgate-`, 1 each `sit-`, `supervisor-`, `build-ext-`, `uat` and `antagonist-pair-`,
and 6 others; after STEP 1's exclusions ONE was a candidate. (The job measured 125 unhandled and 77 archives on
10 Oct.) A quiet night reads that the candidates are zero, not that the raw count is. Nothing outstanding means stop silently; a quiet night on a clean queue
is the right outcome, and inventing work to justify the run is the failure mode.

## Parked

The iPad, entirely, until the phone layout is settled. Do not spend a run on it and do not ask
about it again.
