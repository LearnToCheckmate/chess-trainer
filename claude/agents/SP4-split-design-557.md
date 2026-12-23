# SP4, stage 1: the split design, measured (build #557, batch 18, seat B12)

Job: `spd-04-code-split-the-app-bundle-2026-12-15` ("split app.js so Home does not wait for Review, the drill, lessons and Play").
This is the design stage. It changes nothing in the app, the build tools or the gates: every build and every run behind the
numbers below was made in a scratch folder. Stage 2 starts only on the lead's word.

Two seats made it. The first took the make-up, the coverage and the timing blocks T0 to T2, and stopped at a usage limit; the second
(this text) read them, re-ran every calculation that needs no browser, and took the runs named S and V. Section 1 says which run is
which. In every table gzip comes first, because gzip is what a phone receives, and the plain figures second.

## 0. The answer

[[PENDING: written last]]

## 1. What was measured, and on what

- THE TREE: the lead's head `f6716db8`. Its chess.jsx is md5 `90b6edc098ae` (2,975,056 bytes, 19,045 lines). The app.js committed at that
  head is still #556's (`c4c593d519d0`, 1,613,661 bytes), so it is NOT this tree's code: every number below is from a scratch trial of
  this tree's chess.jsx, built with the same esbuild call as gates/build.sh (esbuild 0.27.7, `--bundle --format=iife --jsx=automatic
  --minify`, the two defines), plus `--metafile`.
- THE BASELINE BUNDLE: md5 `4812010869aa`, 504,655 bytes gzipped (level 6, what the test server sends), 1,698,925 plain. The job's
  `measuredBefore` (470,824 and 1,572,124) was #556's first bundle `292011995a53`; batch 17's later builds and batch 18 so far have
  added 126,801 plain bytes.
- BYTES INSIDE THE BUNDLE are attributed by parsing the minified bundle itself (TypeScript's parser, the container's global copy) and
  pairing every top-level statement with the same statement of a second build that keeps its names: 479 top-level statements and 745
  declarations in both, paired one to one, 1,697,665 of the 1,698,925 bytes attributed.
- "GZIP OFF" is what the whole bundle's gzip loses when a piece is cut out of it, not the piece compressed alone. For the cuts that were
  really built it agrees with the built file: 48,480 against 48,304 for the art, 104,825 against 104,302 for all the data.
- THE PROFILE is the job's own `measuredBefore.setup`: 375x761 with his insets, gate 370 block D's seeding of his data (465 games, 60 drill
  cards, 12 brilliancies, ct_pool 3), CPU 4x, 1.6 Mbit/s down (209,715 bytes a second), 150 ms latency, cache off. Chromium 158.0.8127.88
  headless, Playwright 1.63.0.
- WHEN HOME IS UP: gate 370's own test (a leaf div reading "Review" with a width), stamped by the page's own clock in an observer, so the
  harness's opening time is not in it.

| run | what | when (UTC, 23 Dec 2026) | 1-minute load over the run |
|---|---|---|---|
| C | precise coverage, the page paused at Home's commit (section 3) | 08:26 to 08:40 | not printed |
| T0, T1, T2 | the first seat's three blocks: each variant loaded once a block, the order rotated; a plain block of four, then a gzip block of six | 09:27 to 09:33 | 1.7 to 3.5 |
| D | a devtools trace of one gzip load (section 10) | 09:36 | not printed |
| L | lessons.js made to fail, then let through again (section 8) | 09:36 to 09:37 | not printed |
| K | gate 370's own node-side stopwatch beside the page's clock, twice (section 4) | 09:41 | 1.7 |
| S | my spot-check, because the baseline's spread in T (0.66 s) was wider than the art cut's whole gain: baseline, art cut and all-data cut, five alternating blocks, gzip | 13:45 to 13:46 | 3.3 to 4.3 |
| V | first visits against return visits, the real service worker in control, on a server whose own link is shaped (section 10) | [[PENDING]] | [[PENDING]] |

T0's two floor bundles (`112435ae4ccc`, `d0efdb0ed4bd`) were cut too deep and never painted Home. They are left out by md5, and the floor is
read from T1 and T2 only: two runs each, said where they are used.

## 2. What app.js is made of

### 2.1 By source file (esbuild's metafile)

| input | bytes in app.js | share |
|---|---:|---:|
| chess.jsx | 1,554,836 | 91.5% |
| react-dom (production) | 130,445 | 7.7% |
| react, scheduler, jsx-runtime, the small index files | 11,725 | 0.7% |
| gates/entry.jsx | 121 | |
| the bundler's wrapper | 1,798 | |
| | 1,698,925 | |

### 2.2 By kind (every top-level declaration put in one of these; "gzip" here is that kind's text compressed by itself)

| kind | declarations | gzip | plain | share of plain |
|---|---:|---:|---:|---:|
| AppMain: ONE function holding every screen's state, handlers and JSX | 1 | 237,249 | 854,042 | 50.3% |
| React, ReactDOM, scheduler and the bundler's helpers | 23 | 46,126 | 142,778 | 8.4% |
| DATA: the three optional piece sets, base64 SVG (PIECE_MERIDA 45,373, PIECE_SPATIAL 42,893, PIECE_CHESSNUT 37,177) | 3 | 40,672 | 125,443 | 7.4% |
| review, drill, puzzle and lesson logic and the sentences they print (ladderClaimCheck 9,802, reviewText0 6,848, rtLadder0 5,840 ...) | 137 | 39,710 | 111,717 | 6.6% |
| DATA: puzzles (PZGEN_RAW 104,128 generated, PUZZLES 6,638 hand-written) | 2 | 33,973 | 110,766 | 6.5% |
| components outside AppMain (TacticsTrainer 38,649, _RoadScenery 8,305, NotationTrainer 8,221, sheets, icons) | 73 | 29,777 | 118,302 | 7.0% |
| DATA: the opening-book position table (BOOK_POS) | 1 | 16,972 | 27,058 | 1.6% |
| DATA: every other table and constant (themes, skins, 648 bytes of bots, achievements, labels) | 219 | 10,456 | 25,663 | 1.5% |
| accounts, sync, imports, sound, storage | 65 | 9,032 | 23,729 | 1.4% |
| small helpers | 149 | 8,699 | 20,077 | 1.2% |
| chess rules, notation, PGN | 35 | 5,908 | 15,165 | 0.9% |
| DATA: Discover tile art for the Medieval and Classic skins, inline SVG (51,113 and 22,770) | 2 | 5,793 | 73,883 | 4.3% |
| DATA: the famous-game brilliancy cards (BRIL_CLASSICS) | 1 | 5,478 | 15,137 | 0.9% |
| DATA: tactics motifs and strategy ideas (TACTICS, STRAT) | 2 | 4,794 | 13,526 | 0.8% |
| engine glue and the built-in engine, the part outside AppMain | 31 | 4,349 | 9,882 | 0.6% |
| DATA: the default piece set (PIECE_IMG) | 1 | 3,003 | 10,497 | 0.6% |
| | 745 | | 1,697,665 | |

All static data together is 401,973 plain bytes, 23.7% of the file. The lesson library is not in it: lessons.js (242,339 bytes on this
tree) has been its own file since #311 and loads after Home's first paint since batch 17.

### 2.3 Inside AppMain (854,042 bytes, 364 statements carrying 1,379 declarations)

| part | declarations | plain bytes |
|---|---:|---:|
| the one `return` statement: the JSX of every screen | 1 | 553,315 |
| handlers (arrow functions and useCallback): importGame 20,591, doMove 7,192 ... | 280 | 163,727 |
| other statements (derived values, conditional elements) | 332 | 85,866 |
| state, refs and memos (412 useState, 256 useRef, 25 useMemo) | 694 | 32,380 |
| effects (58 useEffect, 14 useLayoutEffect) | 72 | 18,731 |

Half the file is one function, and two thirds of that function is one expression. Section 9 gives that expression screen by screen.

## 3. What Home needs before its first paint

Run C: V8 precise coverage (block level), taken with the page PAUSED inside the observer that first sees Home's Review tile, so it is
everything that ran up to the commit that put Home in the DOM and nothing after. One run, his data, 375x761.

| | characters | ran before Home's commit | |
|---|---:|---:|---:|
| the whole bundle | 1,698,876 | 550,106 | 32.4% |
| of which top-level data literals (they "run" by being defined) | 401,973 | 401,973 | 100% |
| AppMain | 854,005 | 77,121 | 9.0% |
| - its return (render) | 553,286 | 20,513 | 3.7% |
| - its handlers | 163,727 | 3,568 | 2.2% |
| - its state, refs, memos | 32,380 | 24,462 | 75.5% |
| - its effects | 18,731 | 6,247 | 33.4% |
| - its other statements | 85,866 | 22,316 | 26.0% |
| react-dom | 130,445 | 45,555 | 34.9% |
| the other 452 top-level functions | 294,805 | 16,140 | 5.5% |

309 of the 453 top-level functions (256,493 characters) were never called, TacticsTrainer (38,649) the largest.

WHICH DATA HOME READS, from a build whose tables record every read (one run with the default pieces, one with Merida chosen):

- while app.js evaluates, before any screen: PZGEN_RAW (1,755 reads), PUZZLES (31) and BRIL_CLASSICS (103). The puzzle list, its tiers and
  the classic cards are BUILT from them as the file runs, so moving them out means building those tables later, in place;
- between that and Home's commit: the skins and themes, the CHOSEN piece set (3 reads: a board is mounted under Home), and nine reads of the
  Classic skin's Discover art (Discover is mounted under Home too). No puzzle, no classic card, no Medieval art;
- the opening book is a string, which that build cannot watch; its only reader, bookHas(), did not run before Home in run C.

So Home draws from about a third of the file, and of the 402 KB of data it needs only the default pieces, the themes and the skins.

## 4. Home on screen, before and after each cut

Medians, with the lowest and highest run in brackets. "Change" is the difference from the baseline loaded in the SAME block, so the
machine's drift is out of it. Gzip runs: T0 to T2 and S; plain runs: T0 to T2. A bundle's md5 is the app.js that was served.

| what leaves app.js | md5 | app.js, gzip | HOME, GZIP | change, gzip | app.js, plain | Home, plain | change, plain |
|---|---|---:|---|---|---:|---|---|
| nothing: the baseline | 4812010869aa | 504,655 | **3.66 s** (3.37 to 4.04), 8 runs | | 1,698,925 | 9.47 s (9.32 to 9.48), 3 runs | |
| the three optional piece sets | 254242f55432 | 462,509 | 3.52 s (3.21 to 3.67), 3 runs | -0.17 s (+0.05 to -0.52) | 1,574,167 | 8.80 s (8.78 to 8.96), 3 runs | -0.54 s (-0.51 to -0.68) |
| the art: those and the Discover tiles | 1ea44f24abb0 | 456,351 | **3.38 s** (3.17 to 3.74), 8 runs | **-0.26 s** (+0.06 to -0.59) | 1,500,371 | not run | |
| all eight data tables of section 5 | 1a4c0d11191c | 400,353 | **3.15 s** (2.90 to 3.31), 8 runs | **-0.49 s** (-0.35 to -1.08) | 1,354,589 | 7.70 s (7.62 to 7.84), 3 runs | -1.70 s (-1.63 to -1.79) |
| THE FLOOR: the body of every function that did not run before Home (not a buildable split) | 87ed1875cc8e | 225,065 | 2.20 s (2.03 to 2.37), 2 runs | -1.50 s (-1.34, -1.67) | 747,197 | not run | |
| the floor and all eight tables | ae2a7f99ee7f | 121,042 | 1.46 s (1.39 to 1.53), 2 runs | -2.25 s (-1.98, -2.51) | 400,831 | 3.00 s (2.95 to 3.05), 2 runs | -6.40 s (-6.26, -6.54) |

In S alone (five blocks inside 70 seconds) the same three read 3.67 s (3.59 to 3.69), 3.39 s (3.28 to 3.74) and 3.19 s (3.09 to 3.31).

WHERE THE 3.66 s GOES: app.js is asked for at about 0.27 s, is down at 2.84 s (2.80 to 2.92) and Home is on screen 0.80 s later (0.57 to
1.17). The download is link arithmetic, and the arithmetic predicts every cut that was measured: 504,655 minus 456,351 bytes over 209,715
a second is 0.23 s (measured 0.26), and 104,302 bytes is 0.50 s (measured 0.49). So for the cuts nobody built, section 5 and 9 give bytes
over 209,715. The 0.80 s after the download did not move measurably with either data cut (0.73 s for the art, 0.81 s for all the data,
8 runs each).

### The 12 seconds in the job were the harness, not the phone

The job's `homeOnScreen_s` (12.2, 12.1, 12.9) is on the same profile, and three things in it are not on a phone:

1. THE HARNESS SENDS FILES UNCOMPRESSED (python's http.server); GitHub Pages sends them gzipped. Same bundle, same profile, same machine:
   9.47 s plain against 3.66 s gzipped. That is 5.8 of the 12 seconds.
2. GATE 370'S STOPWATCH STARTS BEFORE THE BROWSER DOES ITS OPENING: 11.02 s and 10.78 s on that stopwatch were 9.53 s and 9.43 s on the
   page's own clock (run K). That is 1.4 to 1.5 s.
3. lessons.js was still in front of app.js. Batch 17 moved it.

HOW I KNOW PAGES SENDS GZIP, and what I could not check: gate 370's own header says so ("the harness server sends the files uncompressed,
so the bytes saved here are 3.5x what Pages saves"), and the 12 November speed check that opened this work timed "files gzipped as GitHub
Pages serves them" and read 4.03 s on a slower line. I could not read the header myself: this machine's proxy refuses every *.github.io
host (403 at 13:43Z).

## 5. The cuts considered

Cheapest risk first. "Link time" is gzip off over 209,715 bytes a second.

| cut | gzip off | link time | plain off | who needs it, and what would load it | what it costs |
|---|---:|---:|---:|---|---|
| 1. the three optional piece sets | 42,256 | 0.20 s | 125,443 | a player who chose Merida, Chessnut or Spatial, and the Look sheet's previews. Asked for after Home's first paint | that player's board starts in the Classic pieces and changes in front of him on a cold open |
| 2. the Discover art, Medieval and Classic | 5,163 | 0.02 s | 73,883 | Discover. After Home's first paint | the tiles show their plain icon until it lands. Almost nothing is saved: the drawings repeat, and gzip already has them |
| 3. the generated puzzles | 32,486 | 0.15 s | 104,128 | Puzzles, its path, count and tiers. After Home; Puzzles must wait for it | the list, the generated half and the tiers are built while app.js runs and would be refilled in place; anything that reads a count or an index before then is wrong |
| 4. the opening book | 19,047 | 0.09 s | 27,058 | a review's "Book" grade. After Home; a review must wait for it | a review that starts without it grades book moves as ordinary ones, and the grade is stored |
| 5. the classic games' cards | 6,604 | 0.03 s | 15,137 | the brilliancies library and its tile | the tile and its count wait |
| 6. TacticsTrainer and NotationTrainer | 10,094 | 0.05 s | 46,870 | two pages of Discover, on the tap | code, so it needs M3 of section 7 |
| 7. the preview gallery | 22,045 | 0.11 s | 75,046 | a developer's account only | code that reads 82 of AppMain's names, and it is the tool Kunal checks builds with |
| 8. the drawing code of Review, puzzles and the drill, lessons, Play and the coach | 56,063 | 0.27 s | 234,634 | each screen, on its first open | section 9: M3, and AppMain's state passed to eleven components |
| 9. the 309 functions never called before Home | 82,721 | 0.39 s | 256,497 | whatever calls them | M3, and a cut through the core those functions share |

Cuts 1 and 2 together are the art cut (48,304 bytes on the built file); 1 to 5 are "all eight data tables" (104,302). The two costs in 3 and
4 are read from the source, not measured: the prototype refills the tables and was only timed, never played.

## 6. If a cut is wanted anyway

The art (cuts 1 and 2) as a static file, mechanism M1, asked for after Home's first paint: Home 3.38 s for 3.66 s. It is the only cut with a
complete fallback in app.js, so no screen ever waits for it, and it touches the fewest tools: the file's name in sw.js (the precache list
and the network-first rule) and in fastgate.sh's SHIPPED list. Rules it would be built to:

- a board asks for the chosen set and draws the Classic one until it is there (today's line, `PIECE_SETS[pieceSet]||PIECE_IMG`, would take
  an empty set as present, so the check has to be for pieces, not for the name);
- the loader asks again whenever a screen next needs the file, instead of giving up for the session (section 8);
- the file carries no build stamp, so most builds leave it alone and any version of it fits any version of the app.

Not cuts 3 to 5 with it: they are 0.27 s more, and each one can show a wrong number or store a wrong grade when the file is late.

## 7. Every tool the split touches, by mechanism

Three mechanisms can carry a second file. They differ in what the tools must learn, not in what the app gains.

- M1 = a second STATIC file the app asks for after Home's first paint, the way lessons.js is loaded since batch 17 (source = shipped file,
  no build step for it, a fixed name).
- M2 = a BUILT data file with a fixed name whose md5 is written into app.js at build time ("pinned"), its source left in chess.jsx.
- M3 = esbuild's own splitting (`--format=esm --splitting --outdir`): several output files with a hash in their names, index.html loading
  app.js as type=module. The only one that can carry CODE (a screen, or a helper that calls the core), so it is what the job's title needs.

| tool | today | M1 static file | M2 built file, pinned in app.js | M3 esm chunks |
|---|---|---|---|---|
| gates/build.sh | one esbuild call, iife; checks createRoot, the stamp, React 18.3.1, node --check; prints one md5; `buildnum.sh record <N> <bundle md5> <chess.jsx md5>` | no change | a second esbuild call for the data file BEFORE the app (its md5 goes into the app as a define); node --check on both; the pin read back out of app.js; with CT_OUT the data file is written beside the trial as `<trial minus .js>-data.js`; the register row is unchanged (bundle md5 = app.js, which names the data file's md5) | format and output change; every check runs over a set (`node --check` must be told the files are modules); the register's bundle md5 needs a new definition; CT_OUT becomes a directory |
| gates/gates.sh | `BUNDLE_MD5` = md5 of app.js, on the header line and the ref line; the `bundle_stamp` preamble | no change needed; optional: one more header line naming the md5 of lessons.js and the new file | a preamble check (refuse before any gate) that the data file beside the bundle has the md5 app.js names; one extra log line; BUNDLE_MD5 itself unchanged | BUNDLE_MD5 over the set; every reader of `md5 <12 hex>` on line 1 and of `bundle md5` on the ref line changes with it |
| gates/verify-log.sh | 2,714 lines; `--this-bundle` compares line 1's md5 with app.js on disk; the held check reads `bundle md5` off the ref line | no change | `--this-bundle` adds the same pin check on disk; the 222 archived logs (209 carry a bundle md5 on line 1) verify exactly as today, because the meaning of `md5` there does not change | two meanings of `md5` (old logs: one file; new logs: a set) for ever |
| gates/held.sh, held-trees.tsv (97 rows) | keys: md5 of app.js, shas, md5 of chess.jsx | no change. KNOW: the static file is outside all three keys, as lessons.js is today | no change, and nothing escapes the keys: the data file's bytes are named by app.js, its source is in chess.jsx | the bundle key changes meaning; every live row carries the old meaning |
| gates/lib.js serve() and siteDir | copies CT_APP to site/app.js, links every other root file | no change: the new root file is linked like lessons.js. KNOW: a trial bundle is then served with the WORKTREE's copy of the static file | siteDir copies the trial's own data file and refuses when the bundle names one and it is missing or its md5 differs; a bundle that names none is served as today | copies a directory; CT_APP names a directory or a manifest. 153 of the 353 gate files name CT_APP, 179 name it or app.js |
| gates/pairs/run-pairs.js | builds each try with CT_OUT, runs with CT_APP; its build inputs are chess.jsx and gates/entry.jsx | no change | no change (build.sh writes the second file, lib.js reads it) | CT_OUT and CT_APP change meaning |
| sw.js | a precache list by name; network-first for app.js, lessons.js and index.html with a 3 s wait before a cached copy; cache-first for the rest | + the file in the list and in the network-first rule. Any edit to sw.js makes every phone install it again and ask for the whole list again, the 5.6 MB engine included, unless the browser's own cache still has it | the same | the list must be generated at every build, because the names carry hashes, so that re-install happens on every build |
| gates/fastgate.sh | SHIPPED (ten files) compared by blob id; a stamp-only arm for app.js | + the name in SHIPPED (unlisted, a served file already forces the full suite) | the same | SHIPPED becomes dynamic; the stamp-only arm must cover the entry and any chunk that carries the stamp |
| functions/gen-review-core.js | takes named blocks of chess.jsx and what they reference | no change for the five art constants (none is in what it takes) | no change for the art; a moved constant inside a taken block would need the split's define set false in the generated file | moving review code to another module means the generator reads two files |
| gates/engine-extract.js | evaluates named blocks of chess.jsx in Node, BOOK_POS and BRIL_CLASSICS among them | no change for the art; moving BOOK_POS or BRIL_CLASSICS out of chess.jsx would break it | no change for the art; a pinned BOOK_POS needs the same one-line define | n/a |
| index.html | `<script src="./app.js">`, CSP script-src 'self' | no change (the app adds the tag) | no change | type=module: deferred execution, strict mode, and a different failure when the cached app.js is an old iife |
| GitHub Pages | serves the repo root, max-age=600 | one more root file | one more root file | N hashed files a build pile up, or are removed in the same commit and a client holding yesterday's app.js asks for names that are gone |

HOW A GATE LOG VOUCHES FOR A SET WITHOUT REDEFINING THE MD5, for whoever builds a second file later: do not hash the set. Write each
file's md5 into app.js (M2). Then the md5 of app.js already changes when any of them changes, BUNDLE_MD5 keeps the one meaning it has
always had, the 209 archived logs that carry one and the 97 held rows stay readable, and the only new thing is one check in three places
(build.sh, the gates.sh preamble, `verify-log.sh --this-bundle`): the file on disk has the md5 app.js names. That answers the job's
"BUNDLE_MD5 hashes app.js only" for any file the app loads, lessons.js included, which nothing vouches for today.

## 8. The failure I would most expect on his phone

[[PENDING: revised from run V]]

## 9. What a split by screen would need (the split the title asks for)

[[PENDING]]

## 10. What would help Home more

[[PENDING: run V]]

## 11. Not measured, corrections, and work this found

[[PENDING]]
