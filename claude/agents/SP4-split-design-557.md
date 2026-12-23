# SP4, stage 1: the split design, measured (build #557, batch 18, seat B12)

Job: `spd-04-code-split-the-app-bundle-2026-12-15` ("split app.js so Home does not wait for Review, the drill, lessons and Play").
This is the design stage. It changes nothing in the app, the build tools or the gates: every build and every run behind the
numbers below was made in a scratch folder. The lead took its recommendation: no split was built. Section 12 is what was built instead.

Two seats made it. The first took the make-up, the coverage and the timing blocks T0 to T2, and stopped at a usage limit; the second
(this text) read them, re-ran every calculation that needs no browser, and took the runs named S, V and N. Section 1 says which run is
which. In every table gzip comes first, because gzip is what a phone receives, and the plain figures second.

## 0. The answer

**Recommendation: do not go on to stage 2.** The gain does not justify touching the build, landing and gate tools.

| on the job's own slowed profile | app.js, gzip | HOME ON SCREEN, GZIP (what a phone receives) | app.js, plain | Home, plain |
|---|---:|---|---:|---|
| today | 504,655 | **3.66 s** (3.37 to 4.04, 8 runs) | 1,698,925 | 9.47 s |
| the safest cut: the art | 456,351 | **3.38 s** (3.17 to 3.74, 8 runs), 0.26 s sooner | 1,500,371 | not run |
| the largest cut along data | 400,353 | **3.15 s** (2.90 to 3.31, 8 runs), 0.49 s sooner | 1,354,589 | 7.70 s |

Those times are a start that downloads app.js with Google's Firebase files blocked, as they are in every gate. His phone meets the same
thing on the first open after a build, where it has those files already: 3.65 s in run V. On a first visit they share the line, and Home
is up at 4.47 s.

1. THE JOB'S 12 SECONDS WERE THE HARNESS. It sends files uncompressed, its stopwatch adds its own opening, and lessons.js was still in
   front. On the transfer a phone gets, the same start is 3.66 s (section 4).
2. THE GAIN COMES ONLY WHEN app.js IS DOWNLOADED: a first visit, or the first open after a build. When there is nothing new, Home is up in
   1.19 s, and taking the data out of app.js did not shorten that: 1.28 and 1.43 s (section 10). Nothing has been timed on his own phone.
3. THE SPLIT THE TITLE ASKS FOR IS WORTH 0.27 s FOR THE SCREENS' OWN CODE, and 0.66 s with every function that never runs before Home gone
   as well. There is no seam to cut along: the eleven blocks read 25 to 104 of AppMain's names each. It needs AppMain's state moved out
   first, and ES-module chunks, which change ten files, seven of them the tools that decide whether a build may ship (sections 7 and 9).
   It does not fit this batch.
4. TWO OTHER CHANGES GIVE MORE WHERE THEY APPLY, each in one file, with no new file and no build, landing or gate tool touched (section 10):
   - index.html, for a FIRST VISIT: load the four Firebase files after Home instead of in front of it. Home at 3.61 s for 4.47, 0.86 s
     sooner.
   - sw.js, for a RETURNING player on a line slower than the job's: make the 3 s wait count the whole file. With a copy of the app already
     on the phone, a new build at 0.4 Mbit/s was waited for in full, Home at 11.4 s; with the fix it was 4.0 and 4.7 s. This is a fault in
     what ships today.

   Neither helps a returning player's first open after a build on the job's own line, which a cut would shorten by its 0.26 to 0.49 s. The
   only thing measured that does more there is showing the cached app at once (0.66 s for 3.65), and that is Kunal's call, because he would
   see the old build first.

If a cut is wanted all the same, build the art only, as a static file like lessons.js (section 6). The 150 minutes the job holds for stage 2
fit that and nothing larger.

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
| V | first visits against return visits, the real service worker in control, on a server whose own line is shaped (section 10) | 13:48, and 14:06 to 14:08 | 3.2 to 3.6, and 1.9 to 3.5 |
| N | the shipped sw.js in Node against a slow line, no browser (section 10) | 14:08 to 14:09 | 3.3 to 3.7 |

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
| state, refs and memos (413 useState, 256 useRef, 25 useMemo) | 694 | 32,380 |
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
- between that and Home's commit: the skins and themes, the CHOSEN piece set's entry (3 reads: AppMain looks it up on every render), and nine
  reads of one Classic-skin Discover drawing (Discover is drawn under Home). No puzzle, no classic card, no Medieval art. Home's own
  "890 tactical puzzles" is typed text, not a count;
- the opening book is a string, which that build cannot watch; its only reader, bookHas(), did not run before Home in run C.

So Home runs about a third of the file, and of the 402 KB of data it reads only the themes, the skins, the chosen piece set's entry and one
Discover drawing.

## 4. Home on screen, before and after each cut

Medians, with the lowest and highest run in brackets. "Change" is the difference from the baseline loaded in the SAME block, so the
machine's drift is out of it. Gzip runs: T0 to T2 and S; plain runs: T0 to T2. A bundle's md5 is the app.js that was served. Every run
downloads app.js into an empty cache with the Firebase files blocked, as a gate does; section 10 has the starts with those files, and the
starts with a service worker.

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
a second is 0.23 s (measured 0.26), and 104,302 bytes is 0.50 s (measured 0.49). So for the cuts nobody built, sections 5 and 9 give bytes
over 209,715. The 0.80 s after the download did not move measurably with either data cut (0.73 s for the art, 0.81 s for all the data,
8 runs each).

### The 12 seconds in the job were the harness, not the phone

The job's `homeOnScreen_s` (12.2, 12.1, 12.9) is on the same profile, and three things in it are not on a phone:

1. THE HARNESS SENDS FILES UNCOMPRESSED (python's http.server); GitHub Pages sends them gzipped. Same bundle, same profile, same machine:
   9.47 s plain against 3.66 s gzipped. That is 5.8 s.
2. GATE 370'S STOPWATCH STARTS BEFORE THE BROWSER DOES ITS OPENING: 11.02 s and 10.78 s on that stopwatch were 9.53 s and 9.43 s on the
   page's own clock (run K). That is 1.4 to 1.5 s.
3. lessons.js was still in front of app.js: 234,858 bytes uncompressed, 1.1 s of the same line. Batch 17 moved it.

Added to the 3.66 s they come to 12.0 s; the job's three runs read 12.1 to 12.9.

HOW I KNOW PAGES SENDS GZIP, and what I could not check: gate 370's own header says so ("the harness server sends the files uncompressed,
so the bytes saved here are 3.5x what Pages saves"), and the 12 November speed check that opened this work timed "files gzipped as GitHub
Pages serves them" and read 4.03 s on a slower line. I could not read the header myself: this machine's proxy refuses every *.github.io
host (403 at 13:43Z). A public thread from January 2022 puts Pages' gzip at about level 5
(https://github.com/privatenumber/minification-benchmarks/pull/76); at that level the baseline is 508,337 bytes, not 504,655.

## 5. The cuts considered

Lowest risk first. "Home, gzip" is the 3.66 s of today less the cut's bytes over 209,715 a second; the ones marked M were measured.

| cut | gzip off | plain off | Home, gzip | who needs it, and what would load it | what it costs |
|---|---:|---:|---:|---|---|
| 1. the three optional piece sets | 42,256 | 125,443 | 3.46 s (3.52 M, 3 runs) | a player who chose Merida, Chessnut or Spatial, and the Look sheet's previews. Asked for after Home's first paint | that player's board starts in the Classic pieces and changes in front of him on a cold open |
| 2. the Discover art, Medieval and Classic | 5,163 | 73,883 | 3.64 s | Discover. After Home's first paint | the tiles show their plain icon until it lands. Almost nothing is saved: the drawings are repetitive, and gzip already takes them to 5 KB |
| 3. the generated puzzles | 32,486 | 104,128 | 3.51 s | Puzzles, its path, count and tiers. After Home; Puzzles must wait for it | the list, the generated half and the tiers are built while app.js runs and would be refilled in place; anything that reads a count or an index before then is wrong |
| 4. the opening book | 19,047 | 27,058 | 3.57 s | a review's "Book" grade. After Home; a review must wait for it | a review that starts without it grades book moves as ordinary ones, and the grade is stored |
| 5. the classic games' cards | 6,604 | 15,137 | 3.63 s | the brilliancies library and its tile. After Home | the tile and its count wait |
| 6. TacticsTrainer and NotationTrainer | 10,094 | 46,870 | 3.61 s | two pages of Discover, on the tap | code, so it needs M3 of section 7 |
| 7. the preview gallery | 22,045 | 75,046 | 3.56 s | a developer's account only, when its switch is on | code that reads 82 of AppMain's names, and it is the tool Kunal checks builds with |
| 8. the drawing code of Review, puzzles and the drill, lessons, Play and the coach | 56,063 | 234,634 | 3.39 s | each screen, on its first open | section 9: M3, and AppMain's state passed to eleven components |
| 9. the 309 functions never called before Home (6 is among them) | 82,721 | 256,497 | 3.27 s | whatever calls them | M3, and a cut through the core those functions share |
| 1 and 2: THE ART | 48,304 | 198,554 | 3.38 s M | after Home's first paint | section 6 |
| 1 to 5: ALL EIGHT DATA TABLES | 104,302 | 344,336 | 3.15 s M | after Home; Puzzles, a review and the library wait | the costs of 3, 4 and 5 |
| 8 and 9 together | 138,786 | 491,131 | 3.00 s | | section 9 |

The costs in 3 and 4 are read from the source, not measured: the prototype refills the tables and was only timed, never played.

## 6. If a cut is wanted anyway

The art (cuts 1 and 2) as a static file, mechanism M1, asked for after Home's first paint: Home 3.38 s for 3.66 s. It is the only cut with a
complete fallback in app.js, so no screen ever waits for it, and it touches the fewest tools: the file's name in sw.js (the precache list
and the network-first rule) and in fastgate.sh's SHIPPED list. Rules it would be built to:

- a board asks for the chosen set and draws the Classic one until it is there. Today's line, `PIECE_SETS[pieceSet]||PIECE_IMG`, would take an
  empty set as present and draw a board with no pieces, so the check has to be for the pieces, not for the name;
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
"BUNDLE_MD5 hashes app.js only" for any file the app loads, lessons.js included, which no gate log vouches for today (gates.sh never names it).

## 8. The failure I would most expect on his phone

His phone is a returning visitor: the installed Home Screen app, with the service worker (sw.js, cache `chess-trainer-v5`) in control and a
new build each time a batch lands.

### 8.1 The second file does not arrive, and the screen that waits for it waits for ever

I expect this one first because the app can already do it. The loader a split would copy is libLoad() (chess.jsx, batch 17), and run L made
its file fail and then come back:

| moment | what Discover shows | requests for lessons.js so far |
|---|---|---:|
| 3 s after the tap | "Loading the lessons…", over the whole screen | 4 |
| 12 s after | the same | 5 |
| 22 s after | the same, with no way to try again | 5 |
| the network back for 6 s | the same | 5 |
| Home, then Discover again, 5 s later | the same | 5 |

The app asks four times in nine seconds (0.3, 1.8, 4.8 and 9.3 s; the fifth request, at 0.35 s, is by its time the service worker's own
install) and then never again: the promise neither resolves nor fails, so only closing the app helps. With the service worker in control
and a copy in its cache a failed request is answered from that cache, so today it takes a first open, or a phone that has cleared its
storage, with a bad line in the first ten seconds. A split puts every screen it moves in the same position, and the first open
after the split lands is one where the new file cannot be cached yet.

### 8.2 Yesterday's app.js beside today's second file

sw.js asks the network first for app.js, lessons.js, index.html and page opens, decides for each request on its own, and serves a cached copy
when the first byte has not come in 3 s. Every other file is served from the cache if it is there.

- THE FIRST OPEN AFTER A SPLIT LANDS is safe with any mechanism: either yesterday's app.js runs, whole, or today's runs and asks for a file
  the old worker has no rule for, so it is fetched and stored.
- A LATER BUILD THAT LEAVES THE SECOND FILE ALONE is safe whatever mix is served. That is why the file must not carry the build stamp.
- A BUILD THAT CHANGES THE SECOND FILE can give one open of old app.js with the new file, or the reverse, when one request's first byte
  misses the 3 s and the other's does not. With art every mix is harmless. With M3 it is not: yesterday's app.js asks for chunk names that
  the new deploy may have removed, and unless the worker had already stored them that screen cannot open until the next start.
- THE SERVICE WORKER FIX IN SECTION 10 MAKES THAT MIX COMMON ON A SLOW LINE, because the big file would miss the wait and the small one would
  not. So that fix comes first, and any split built after it must treat an old app.js beside a new file as normal.

### 8.3 What he would see with the art cut of section 6 (designed, not built)

| case | what he sees |
|---|---|
| the art file is late | Home as today. A board opened before it lands draws the Classic pieces, all of them, and changes to his set when it lands. Only a player who chose Merida, Chessnut or Spatial can see any difference |
| it never arrives | the Classic pieces for that open; the Look sheet's three optional sets have no preview; the next board asks again |
| old app.js beside a new art file, or the reverse | nothing: any version of the art fits any version of the app |

## 9. What a split by screen would need (the split the title asks for)

There is no module to cut along, and the size of the problem can be counted. AppMain (chess.jsx from line 6753 to the end) declares 1,608
names in its own scope: 408 state values, 411 setters, 256 refs, 280 handlers, 25 memos and 228 other values. Its return reads 946 of them.
The drawing code of the screens in the job's title, block by block in the minified bundle:

| block of AppMain's return | gzip off | plain off | names of AppMain it reads |
|---|---:|---:|---:|
| Review: the list of games and the progress panel | 9,624 | 39,047 | 95 |
| Discover and lessons | 7,725 | 31,112 | 64 |
| Review: the panel under the board | 6,527 | 27,373 | 104 |
| Play: online | 5,744 | 25,639 | 71 |
| Review: the summary | 5,534 | 21,397 | 25 |
| Play: the setup sheet | 4,457 | 18,621 | 64 |
| the drill and online puzzles | 4,210 | 21,366 | 75 |
| the coach | 3,991 | 16,935 | 37 |
| the player bars (Play and Review) | 3,218 | 11,421 | 53 |
| Puzzles: the path | 2,351 | 9,300 | 35 |
| Puzzles: the board | 2,187 | 12,423 | 42 |
| **all eleven cut out together** | **56,063** | **234,634** | |

(For scale: Home's own block is 3,949 gzipped, the board 4,758.) So:

- THE GAIN IS SMALL FOR WHAT IT COSTS. Moving every one of these out is 0.27 s of download. Moving the 309 functions that never run before
  Home as well is 0.66 s together (138,786 gzipped, 491,131 plain). The floor in section 4 saves 1.50 s because it also empties
  AppMain's handlers and React's unused functions, which a split by screen does not reach.
- IT NEEDS, in this order: somewhere outside AppMain for its state to live, so a component loaded later can read and set it (25 to 104 names
  each, handlers among them, which read further names in turn); mechanism M3 and its whole column in section 7; a "loading" and a "could
  not load" state on the first open of five screens that open from memory today; and every gate on those screens run again on the new
  build.
- NONE OF IT FITS THIS BATCH, and it is not one job. The only screen code that already stands alone is TacticsTrainer and
  NotationTrainer: 0.05 s.

If AppMain is ever broken up for its own sake, the order this table suggests is the Review summary first (25 names, the most
self-contained), then the coach and the puzzle path. The download would be a side effect, not the reason.

## 10. What would help Home more

Run V used the real index.html and sw.js, the service worker installed and in control, his data, CPU 4x, and a line shaped on the server, so
it slows the worker's own requests too (Chromium's network slowing does not reach them). The four Firebase files, which
the harness blocks in a gate, came from a local copy on the same line, marked cacheable for a year. "A new build" is the same bundle with
other bytes, so it has to come down again. Home in ms, every clean run:

| open | what is different | Home on screen, gzip | median |
|---|---|---|---:|
| first visit | today | 4559, 4469, 4405 | 4.47 s |
| first visit | the Firebase files after Home | 3502, 3609, 3855 | **3.61 s** |
| first visit | the art out of app.js | 4284 (one run) | 4.28 s |
| first visit | all eight data tables out | 3864 (one run) | 3.86 s |
| return, nothing new | today | 1085, 1189, 1252 | 1.19 s |
| return, nothing new | all eight data tables out | 1279, 1430 | 1.35 s |
| return, nothing new | the Firebase files after Home | 1128, 1178 | 1.15 s |
| return, a new build | today | 3486, 3717, 3650 | 3.65 s |
| return, a new build | all eight data tables out | 3092 (one clean run) | 3.09 s |
| return, a new build | the cached app at once (shows the OLD build) | 600, 661, 1262 | 0.66 s |
| return, a new build, 0.4 Mbit/s and 400 ms | today | 11379 (one clean run) | 11.4 s |
| return, a new build, 0.4 Mbit/s and 400 ms | the 3 s wait counts the whole file (shows the OLD build) | 3963, 4703 | 4.3 s |

Three rows of V are left out for a fault in my probe that can be seen in them. All variants were served from one address, so a browser's
late check for a newer sw.js could be answered with another variant's: two rows show the old build where that variant's worker serves the
new one (605 and 3906), and one has a worker's re-install on the line (3568). Because that leaves today's slow line with one clean run,
run N asks the same question without a browser: the shipped sw.js (md5 `1442fa6f3b6f`), driven in Node the way gate 161 drives it, with
Node's own fetch on a shaped line and a cached copy in hand.

| line | sw.js | the worker answers | its last byte arrives |
|---|---|---|---|
| 0.4 Mbit/s, 400 ms, twice | as shipped | at 0.46 and 0.44 s, with the network's file | at 10.10 and 10.09 s |
| 0.4 Mbit/s, 400 ms, twice | the wait counts the whole file | at 3.00 and 3.00 s, with the cached copy | at 3.00 and 3.00 s |
| 1.6 Mbit/s, 150 ms | as shipped | at 0.24 s, with the network's file | at 2.65 s |
| 1.6 Mbit/s, 150 ms | the wait counts the whole file | at 2.62 s, with the network's file | at 2.63 s |

### In the order I would do them

1. **Load the Firebase files after Home (index.html).** Its module script in the head imports four files, 178,790 bytes gzipped, and on a
   first visit they share the line with app.js: 0.85 s of link time, and 0.86 s measured. That is over three times the art cut. On a return
   visit they come from the phone's cache and it makes no difference. What it costs: the files have run 0.2 to 0.3 s after Home today, and
   would have run 2.2 to 2.6 s after it; the sign-in state is known at 6.4 and 6.6 s instead of 5.2 and 5.1. Until the files have run, the
   page's bridge answers sign-in and online play with "cloud-not-ready", so the change has to make those calls wait instead. Whether a
   sign-in coming back by redirect still lands was not tested.
2. **Make the service worker's 3 s count the whole file (sw.js, one arm).** fetch() answers at the first byte, so the timer is cleared 0.4 s
   into a ten-second download and the copy in the cache is never used. ERR-09 (#550) set out to end exactly that wait, and its comment says it
   did. On the job's own line the new build is still the one served, because app.js is in at 2.6 s; on a slower one it shows at the next
   open, which ERR-09 already accepted. One thing to time when it is built: the page would get the file whole instead of reading it as it
   comes down, so on a line that beats the 3 s Home may come a little later than today. Not measured. Gate 161 needs a network that answers
   at once and finishes late.
3. **Show the cached app at once and say when a new one is ready (sw.js and a line in the app). KUNAL'S CALL, priced here and not
   proposed.** It takes the download out of every open but the first: 0.66 s for 3.65 s. But the first open after a landing would show the
   old build until he taps, and #323 was built precisely so that a new build shows on the next open.
4. **A host that sends brotli.** The baseline is 405,803 bytes in brotli (quality 11) for 504,655 in gzip: 98,852 off, nearly what all eight
   data tables save, with no change to the app. As far as I know GitHub Pages does not send it (the 2022 thread in section 4 says so of its network; I
   could not check), and another host means another address, with everything a phone stored under the old one left behind. Not for this.
5. **The 0.80 s after the download** is paid on every open and no cut along data moved it. In run D, app.js's own top level took 67 ms
   and the first render was one React task of 674 ms, 163 of them V8 compiling functions on first use and 76 layout. If Home's start is
   worked on again, that task is what an ordinary open waits for.

## 11. Not measured, corrections, and work this found

NOT MEASURED

- His phone, or any iPhone. Every time here is headless Chromium on a container with the page's thread slowed 4x. Safari compiles and caches
  scripts its own way. The one thing from his phone is the orchestrator's reading of his #556 recording of 19 December (the parent job,
  look_556): "Home painted at once on SCR, but no timing was taken". SCR is a card of the preview gallery, so it says nothing about a cold
  start.
- GitHub Pages' and Google's real response headers: this machine's proxy refuses both hosts. The Firebase files in run V are version 10.12.2
  from the npm package, gzipped by the test server; connection set-up time to either host is not in any run.
- Sign-in, sync and a sign-in redirect coming back with the Firebase files loaded after Home. Only the time was measured. Shown since, with the
  files stubbed: section 12.3.
- What the sw.js fix does to Home on a line that beats the 3 s (section 10, item 2). Measured since: section 12.1.
- The art cut on screen with an optional piece set chosen, and any gate on any cut bundle. The prototypes were timed, and photographed 2.5 s
  after Home at T0, where the baseline, the piece-set cut and the all-data cut gave the same picture byte for byte (`a43befbdba6c`).
- Run C and run D are one run each, and the load over them was not printed.

CORRECTIONS

- The job's 12.1 to 12.9 s is an uncompressed figure on gate 370's own stopwatch. On the same profile, gzipped as a phone receives it, the
  same start is 3.66 s on this tree (section 4).
- The job says one iife cannot split. True for code; data can leave without ES modules, as lessons.js did at #311.
- sw.js's comment at ERR-09 says a returning player on a slow line gets the cached copy after 3 s. That holds only when the network has not
  answered at all (section 10).

WORK THIS FOUND, for the lead to file or drop. None of it was built here.

1. index.html loads four Firebase files in front of Home (section 10, item 1).
2. sw.js's 3 s wait ends at the first byte, so a slow download is waited for in full with a copy in the cache (section 10, item 2). Gate 161
   cannot see it: its network either answers whole or never answers.
3. libLoad() gives up for the session after four tries in nine seconds, and "Loading the lessons…" has no way out (section 8.1).
4. Gate 370 block D times Home on uncompressed transfer, the only gate that slows the network. Its comparison is still fair (both bundles are
   sent the same way), but its seconds are about 2.6 times what the same line gives a phone, and this job's size was read from them.

### Every timing run (Home, ms), so a figure can be traced

| run, load | baseline | piece sets | art | all data | floor | floor and data |
|---|---:|---:|---:|---:|---:|---:|
| T0 gzip, 2.7 to 3.2 | 3615 | 3665 | 3364 | 3209 | - | - |
| T1 gzip, 2.1 to 2.5 | 3371 | 3205 | 3171 | 2896 | 2033 | 1389 |
| T2 gzip, 2.9 to 3.5 | 4035 | 3516 | 3450 | 2958 | 2366 | 1526 |
| S1 gzip, 3.4 to 3.6 | 3591 | | 3326 | 3089 | | |
| S2 gzip, 3.3 to 3.5 | 3669 | | 3283 | 3220 | | |
| S3 gzip, 3.3 to 3.8 | 3674 | | 3736 | 3114 | | |
| S4 gzip, 3.7 to 4.0 | 3693 | | 3576 | 3191 | | |
| S5 gzip, 4.0 to 4.3 | 3653 | | 3390 | 3307 | | |
| T0 plain, 1.7 to 2.7 | 9472 | 8962 | | 7844 | | - |
| T1 plain, 2.3 to 2.6 | 9483 | 8799 | | 7698 | | 2947 |
| T2 plain, 2.2 to 3.1 | 9318 | 8780 | | 7623 | | 3054 |

A dash is a floor bundle that never painted (section 1); an empty cell was not run. The scripts are in the batch's scratch folder and not in
the repository: `f-b12/tools` (cut-data.js makes a cut, probe.js times it, covstrip.js makes the floor) and `f-b12r/tools` (shaped.js and
visits.js are run V, swline.js is run N, blocks.js and joint.js count section 9). Their raw output is beside them in `out/`.

## 12. Stage 2: what was built instead of a split

Three of the changes this study found, each its own commits: the service worker's wait (part A), the lessons loader (part B) and the Firebase
files after Home (part C).

### 12.1 Part A: the service worker's 3 seconds count the whole file (sw.js)

What a player notices: with the app on his phone and a slow line, Home opens in 4 to 5 seconds instead of waiting for the whole download,
and the new build shows the next time he opens it. On an ordinary line nothing changes.

The rule, for app code only (app.js, lessons.js, index.html, opening the page): the network is asked first, as before. The new file is handed
over when its last byte is in; if that takes more than 3 s the copy on the phone goes out, and the download carries on behind it and is stored
for the next open. With nothing stored the network's answer is passed on as it comes, and an error answer at once, both as before. Three rules
came out of building it:

- NOTHING NEW. When the answer carries the stored copy's ETag, the stored copy goes out at that answer. The first cut had no such rule and an
  open with nothing new came 0.07 s later (1.05 to 1.13 s), because the page waited for a whole file it already had. It was not timed again on
  a quiet machine after the rule went in; gate 161 holds the rule itself.
- NO ROOM. Storing the file is apart from serving it. Tied together, a phone with no room left would have opened the old build for ever.
- A CACHE THAT CANNOT BE READ counts as nothing stored. Asked first, it would otherwise have turned the network's good answer into an error.

Home on screen, the shipped worker against the new one, taken in turn on one line (CPU 4x):

| line | open | shipped worker | new worker | run, load |
|---|---|---|---|---|
| 1.6 Mbit/s, 150 ms | a new build | 3.50 s (3503, 3427, 3504, 3524) | 3.55 s (3486, 3684, 3475, 3612) | c-acct, 2.8 to 4.3 |
| 1.6 Mbit/s, 150 ms | a new build | 3.53 s (3560, 3495, 3491, 3603, 3528) | 3.58 s (3451, 3409, 3654, 3578, 3849) | a-beats, 2.5 to 3.5 |
| no limit | a new build | 0.76 s (756, 754, 872, 729, 783) | 0.78 s (784, 701, 844, 850, 729) | a-beats, 2.4 to 3.5 |

A third run is left out: other work took the machine's load from 3.4 to 8.2 while it went, and the new worker read 0.3 s later in it (3.56 against
3.88 s). In c-acct a variant that hands the file over once half of it is in and the rest is on time read 3.47 s. It was not taken: 0.08 s is not
worth a page that can be left with half a file when the line breaks. This worker never gives half a file while there is a stored copy.

The new worker read 0.05 s later both times, inside the lead's limit of 0.15 s. On the line this is for, 0.4 Mbit/s and 400 ms with a copy on the phone, Home was 11.4 s
with the shipped worker (one clean run) and 4.0 and 4.7 s with the new one (section 10). In Node, the shipped worker answers there at 0.48 s
with a file whose last byte comes at 10.1 s; the new one answers at 3.01 s with the stored copy.

A page and an app from two different builds, which the wait makes more common on a slow line, were opened both ways round (#556's page with this
app, this page with #556's app, 375x761): Home opens and Sign in signs in, both times.

Gate 161 now has a network that answers at one time and finishes at another: 19 lines green, 4 of the 19 red on the shipped worker. Three breaks,
all caught.

What it costs once: changing sw.js makes every phone install the worker again, and an install asks for its whole list, the 5.6 MB engine
(gzip) included. That happens after every change to that file and is not new.

### 12.2 Part B: the lessons loader asks again and says when it failed (chess.jsx)

What a player notices: when the lessons cannot be loaded, "Loading the lessons…" gives way after a few seconds to "The lessons did not load",
"Check your connection." and a Try again button. Offline the line is "You are offline. They will load when you are back online." The lessons
then come by themselves when the line is back; he does not have to close the app. A lesson tapped on Home also gets Not now, which goes back.

| when the lessons are not there | what the loader does |
|---|---|
| a screen that needs them is opened, or a review or a tapped lesson needs them | a round: four tries, at once and 1.5, 3 and 4.5 s after each failure, as before |
| all four fail | it says so, and one quiet try goes out every 15 s while the screen stays open |
| Try again, the phone back online, or the app looked at again | a new round at once |
| a request is still out | nothing else is asked, whoever wants it |
| a request has had no answer for 20 s | it says so; only Try again, the phone back online or the app looked at again asks beside it; the old answer still counts if it comes |

A lesson tapped and then left (Not now, or the tab bar) no longer opens by itself when the lessons arrive later. The notice lies over the screen
under the tab bar, so neither the bar nor any board moves. It is 0.6 KB of app.js on the wire.

Gate 434: every way back at 375x761, and the words and buttons at 320x568 (Classic and Medieval), on a laptop and sideways. Its two browser runs
before the merge read every line about the app green; what was red in them the gate had caused itself, first by refusing the service worker's file
(a console line), then by letting the real worker in, whose install asks for the lessons too. Its browser has no worker now. The counts of the run on
the merged tree stand in its header.
Picture: `claude/agents/shots/434-lessons-did-not-load-kunal761.png`.

### 12.3 Part C: the Firebase files come after Home (index.html; three button labels in chess.jsx)

What a player notices: on a FIRST visit Home is up 0.9 s sooner. On a phone with an account nothing changes: its files are in its cache and it
asks for them where it does today. A tap on Sign in before the files are in is kept: the button says "Opening sign-in…" and Google's page
opens when they are.

The four files are asked for once Home is drawn. They are asked for at once, beside app.js as today, when the start needs them: the phone has an
account (ct_owner in its storage, so its sync and its Pro look come no later), an invite (?g=), a server review's link (?review=) or a sign-in
coming back from Google by redirect. And any call that needs them asks for them itself.

The page's bridge answered 23 calls with "cloud-not-ready" until the files had run. Each now waits, up to 20 s, and is made once with its own
arguments; it answers "cloud-not-ready", with the message the app has today, only when the files cannot be loaded. Seven more were watches that
did nothing if they came early; each is now made when the files are in, unless it was stopped before that.

Timed on one line (1.6 Mbit/s, 150 ms, CPU 4x; run c-time, load 3.0 to 4.6, unless the row says otherwise):

| open | | before | after |
|---|---|---|---|
| first visit | Home | 4.53 s (4534, 4415, 4582) | **3.63 s** (3625, 3604, 3805) |
| first visit | sign-in state known | 5.34 s (5218, 5339, 5561) | 6.50 s (6359, 6560, 6503) |
| return, a new build, no account | Home | 3531, 3566 | 4177, 3450 |
| return, nothing new, no account | Home | 1435 | 1241 |
| return, nothing new, an account (c-acct, load 2.8 to 4.3) | Home | 0.71 s (719, 707, 694, 732) | 0.72 s (713, 664, 799, 730) |
| the same | sign-in state known | 1.19 s (1356, 1050, 1319, 1069) | 1.02 s (965, 912, 1068, 1067) |

The 4177 is one slow start of the page itself: its first paint came at 888 ms against 268 to 276 in the other three, before anything this part
changed had run.

Gate 435, with the four files stubbed and held back, refused, or never answering: a first visit (Home first, then the files; also when a
picture on the page never arrives); two taps on Sign in before they are in (one pop-up, signed in; refused by the browser, one redirect); the
same in the Home Screen app (one redirect, its mark left); back from Google by redirect, with the account and empty; a returning signed-in
player's sync, down and up; an invite joined; a server review's link watched; all 23 calls and 7 watches; the files refused, and back; the
files never answering; and the page and the app from two sides of this change, both ways. 45 lines, all green (bundle f3b92e29cd8a, 16:18Z).

NOT SHOWN: Google itself, a sign-in with the real Firebase files (the timing runs load them, the gate stubs them), and Safari. A browser opens a
pop-up only for a short time after a tap. If the files take longer than that it refuses, and the app goes on by redirect, as it does today when a pop-up is refused (the gate plays that refusal). How long
Safari allows is not measured.
