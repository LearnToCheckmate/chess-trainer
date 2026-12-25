// gates/lib.js - the one harness library. Every gate, audit and drive script uses this so that a
// finding is always measured the same way. CommonJS, no deps beyond the Playwright that ships with
// the container (global) or playwright-core (executablePath from PLAYWRIGHT_BROWSERS_PATH).
//
//   const L=require('./lib');
//   const b=await L.launch({geo:'kunal761'});   // 375x761 with ct_safe 51,31 = Kunal's phone (R19, settled 2026-10-03). NEW GATES USE IT.
//   'kunal730' is the superseded 375x730 column kept for the gates pinned there, 'kunal' is 375x679 (shorter-phone column) [#546, #548]; or '390' (390x844), or {w,h,safe}. geo is REQUIRED.
//   await b.open();                             // serves the repo (or CT_APP) and waits for the app to mount
//   L.launch({geo,engineFail:'pool'})           // make the engine's review-pool workers FAIL, so the review takes sfEval1 on the analysis
//   L.launch({geo,engineFail:'all'})            // worker; 'all' = every Stockfish worker fails, so the app uses its built-in engine.
//   await b.engineFail()                        // {mode,created,failed}: a gate driving it MUST assert failed>0 (see ENGINE FAILURE below)
//   L.launch({geo,dev:false})                  // the PLAYER view: the developer tools are off (default ON for gates; #550 wording check)
//   L.launch({geo,engDet:false})               // the engine as a real device runs it (timed searches); default is repeatable (#551, ct_engdet)
//   L.launch({app:'path/to/bundle.js'})          // per-launch bundle. Launches IN SEQUENCE in one process may use different bundles:
//                                               // serve() restarts on a different bundle (#545). Two bundles OPEN AT ONCE in one process
//                                               // are not supported - the second launch closes the first one's server.
//   await b.tile('Play'); await b.tab('Review'); await b.tapText(/^Pass & Play$/);
//   const bd=b.board();                         // {x,y,w,h,sq,flip} of the painted board grid, or null
//   await b.move('e2','e4');                    // tap the piece, then the target (never press the source twice)
//   const m=await b.metrics();                  // {board, over, vw, vh, errs}  over = bottom-most laid-out child - viewport
//   await b.shot('play-after-e4');              // gates/shots/<name>.png (CT_SHOTS overrides the dir)
//   L.say(ok,'what');  ... L.done();            // PASS/FAIL lines; done() exits 1 on any FAIL
//   await L.gameOverArms(label,{ending,steps,read,back,forward})  // a game-over reading at the terminal ply AND steps back AND
//                                               // forward again; a gate using it must compose a board AND a non-board ending (see GAME-OVER)
//
// RULES BAKED IN (from HANDOFF): overflow is measured from the bottom-most laid-out child of #root, not
// scrollHeight (clamped, #354); a move is piece-tap then target-tap (#343 trap); measure AFTER interaction
// (#370 k8 rule); Kunal's geometry is 375x761 with insets 51/31 (R19); height binds hardest in the shorter columns (#364).
'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process'),net=require('net'),crypto=require('crypto');
const SIGNS=require('./drive/signs');
const ROOT=path.resolve(__dirname,'..');
const SHOTS=process.env.CT_SHOTS||path.join(__dirname,'shots');
// ── OBSERVED INPUTS [#545, item (29); jobs/the-premise-checks-read-the-gates-source-instead-of-asking-them-to-declare-
// their-inputs-2026-10-07]. gates/fastgate.sh decides a records commit cannot change a browser gate's verdict by
// PARSING each gate's source for the files it reads, and that parser has been out-grammared three times (quoted
// literals, then require(), then a fixture read with fs.readFileSync through a path.join whose first segment is a
// variable). A parser has a grammar and anything outside it is silently declared covered. So this harness OBSERVES
// instead: from the moment a gate requires this file, every repository path opened through fs (readFileSync,
// readFile, readdirSync, existsSync, statSync, openSync, createReadStream, fs.promises.readFile) is recorded, and
// done() prints the set - plus every module require() loaded from the repository - as one note line before the
// summary, so every gate log carries what that gate actually read. Paths under node_modules, gates/logs,
// gates/shots and gates/.site are left out (dependencies, outputs, and serve()'s temporary copy of the bundle,
// whose source - app.js or CT_APP - is recorded where serve() reads it). CT_INPUTS_OUT=<file> also writes the set there,
// one path per line, for a tool to read. WHAT IT CANNOT SEE: a read made in a child process, a read made before
// this file was required, and a file the browser fetches by URL rather than through fs - the bundle reaches the
// browser through serve(), which reads it here, so it is seen. It does not yet feed gates/fastgate.sh; see the job.
const _inputs=new Set();
const _inRepo=(f)=>{try{if(typeof f!=='string'&&!(f instanceof URL)&&!Buffer.isBuffer(f))return;const a=path.resolve(String(f instanceof URL?f.pathname:f));const r=path.relative(ROOT,a);
  if(!r||r.startsWith('..')||path.isAbsolute(r))return;if(/(^|\/)node_modules(\/|$)|^gates\/(logs|shots|\.site)(\/|$)/.test(r))return;_inputs.add(r);}catch(e){}};
for(const fn of ['readFileSync','readFile','readdirSync','readdir','existsSync','statSync','lstatSync','openSync','createReadStream']){
  const orig=fs[fn];if(typeof orig!=='function')continue;
  fs[fn]=function(f,...rest){_inRepo(f);return orig.call(this,f,...rest);};
}
if(fs.promises&&typeof fs.promises.readFile==='function'){const o=fs.promises.readFile;fs.promises.readFile=function(f,...rest){_inRepo(f);return o.call(this,f,...rest);};}
function observedInputs(){for(const k of Object.keys(require.cache))_inRepo(k);return [..._inputs].sort();}
const NET_NOISE=/ERR_TUNNEL_CONNECTION_FAILED|ERR_CONNECTION_RESET|ERR_NAME_NOT_RESOLVED|ERR_CONNECTION_REFUSED|ERR_FAILED|net::ERR|gstatic|googleapis|firebase|Failed to load resource/i;
const BLOCK=/gstatic\.com|googleapis\.com|firebaseio|firebase\.com|api\.chess\.com|lichess\.org|fonts\.g|google-analytics|googletagmanager|cloudfunctions/;
// WHAT HOLDS TODAY (prompts/common R19, settled 2026-10-03): iPhone 15 Pro Max at Larger Text is 375x812 points, and
// with the 51px top inset the installed-PWA viewport is 375x761. That is Kunal's phone, emulated as 'kunal761' (full
// height + ct_safe 51,31), and NEW GATES USE 'kunal761'. Its Play numbers differ from the no-inset columns because
// headless Chromium has no real env() padding.
// THE TWO SUPERSEDED FIGURES, kept as columns and as history [#548 item (157), #549 item (23)]. 2026-09-12: 375x679
// was emulated as the usable area with NO ct_safe (with both, the review board read 293 against the 349 then
// reported; with 679 alone, 349 and the Pass & Play board 351, both matching HANDOFF). 2026-09-13: a feedback session
// gave the layout viewport as 375x730, and the 679 was traced to a readout that subtracted the 51pt status bar a
// second time. R19 corrects both. 'kunal730' was the documented default for new gates here until R19, and it is kept
// as a historical column because 43 gate files still pin numbers measured there; 'kunal' stays 375x679 as the
// shorter-phone column. Each pinned assertion moves to 761 deliberately, one gate at a time, rather than having
// every expected number change at once inside an unrelated build.
// EACH ENTRY CARRIES A ONE-LINE `why` [#549 item (111); jobs/harness-names-three-of-seven-geometries-2026-09-27]. The
// orchestrator ruled on 2026-11-04 (decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-2026-11-04,
// on Kunal's word) that THIS table, not prompts/uat-internal-challenger's 3.3 list, is the one authoritative geometry
// list: it names every geometry the lane uses, 375x761 as his phone (R19), each with a one-line why.
// gates/audit/geometry-sets.sh G6 refuses an entry without one, so a new column cannot arrive unexplained.
const GEOS={
kunal761:{w:375,h:761,safe:'51,31',label:'375x761 with ct_safe 51,31',why:"Kunal's phone (R19, settled 2026-10-03): iPhone 15 Pro Max at Larger Text, 375x812pt less the 51px top inset. NEW GATES USE IT."},
kunal730:{w:375,h:730,safe:'',label:'375x730 = superseded by R19 (which settled 375x761), kept for gates pinned here',why:'the 2026-09-13 layout-viewport reading R19 superseded; kept as a column because gates still pin numbers measured here; no longer a member of THE DRILL SEVEN or THE LESSON THREE (kunal761 took its place, batch 18 QA33).'},
kunal:{w:375,h:679,safe:'',label:'375x679 = shorter-phone column',why:'the 2026-09-12 usable-area figure (the 51pt bar subtracted twice); kept as the shorter-phone column CLAUDE.md names.'},
'390':{w:390,h:844,safe:'',label:'390x844',why:'the wider-phone column CLAUDE.md names; a member of THE DRILL SEVEN and THE LESSON THREE.'},
'430':{w:430,h:932,safe:'',label:'430x932',why:'the widest-and-tallest column outside TA-7, for layouts that only fail with spare width and height (gates 38, 39, 45, 47, 48, 49).'},
se:{w:320,h:568,safe:'',label:'320x568',why:'the narrowest named screen and the shortest of THE DRILL SEVEN, where width and height both run out first; a member of THE DRILL SEVEN and THE LESSON THREE.'},
// #406, from SIT run 5: "a geometry list has TWO axes and this project has only ever laddered one". Every
// geometry above either is narrow AND short or wide AND tall, so NO size in this list, in the headless UAT's
// nine, or in #404's own sweep table had width >= 360 AND height <= 600. That corner is where the lesson
// board - which is fit to HEIGHT - stays 270.88px wide while the viewport is 375 or 390 wide, so a row sized
// to the board overhangs a screen nothing can scroll. Measured there: the counted "Other lines (2)" button ran
// 18.91px off a 360x568 screen, 11.41px off 375x568 and 3.91px off 390x568, unchanged from #403, while #404's
// viewport-width threshold could not reach it by construction. `short375` is that corner, and it is a real
// phone shape: a 375-wide device in a browser with a large toolbar, or any 16:9 Android at 375dp.
short375:{w:375,h:568,safe:'',label:'375x568 = the wide-and-short corner nothing used to cover',why:'the wide-and-short corner (#406): width >= 360 AND height <= 600, where the height-fit lesson board leaves rows to overhang.'},
// #545, item (40) [jobs/harness-names-three-of-seven-geometries-2026-09-27]: the four geometries of THE DRILL SEVEN
// (claude/stories/USER-STORIES.md; gate 51's ALLGEOS, which that gate calls TA-7) that had no name here, so a gate
// reached them only by typing a WxH literal. Named, not swept: no gate's geometry list changes by being given a name.
w360:{w:360,h:640,safe:'',label:'360x640 (TA-7)',why:'a member of THE DRILL SEVEN (prompts/test-authoring TA-7), driven by gate 51; named so no gate reaches it by a WxH literal.'},w375h667:{w:375,h:667,safe:'',label:'375x667 (TA-7)',why:'a member of THE DRILL SEVEN (prompts/test-authoring TA-7), driven by gate 51; named so no gate reaches it by a WxH literal.'},
w414:{w:414,h:896,safe:'',label:'414x896 (TA-7)',why:'a member of THE DRILL SEVEN (prompts/test-authoring TA-7), driven by gate 51; named so no gate reaches it by a WxH literal.'},w440:{w:440,h:956,safe:'',label:'440x956 (TA-7)',why:'a member of THE DRILL SEVEN (prompts/test-authoring TA-7), driven by gate 51; named so no gate reaches it by a WxH literal.'},
// #554 B3, item 111 part (2) [jobs/entry-two-the-coverage-ratchet-2026-10-10]: EVERY GEOMETRY A GATE USED TO WRITE AS AN INLINE {w,h},
// NAMED, so launch() can refuse an inline geometry and this table is the only geometry vocabulary. Named, not swept: each is the size
// some gate already launched at (gates/coverage-pins.tsv's inline:WxH tokens from the #553 full log, the {w,h} literals in gates/,
// and the computed tables of gates 252, 253 and 270). Key w<W>h<H>; a trailing i is the same size WITH ct_safe 51,31. TWO SIZES
// HAVE TWO KEYS, told apart by safe only: 375x761 (kunal761 with insets, w375h761 bare), 730x375 (w730h375, w730h375i) and 375x730
// (kunal730 bare, w375h730i with insets - gate 63 computes it, which the static sweep missed and the after-run of gate 63 caught).
w320h520:{w:320,h:520,safe:'',label:'320x520',why:'a phone 320x520 that gates 48, 53 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w320h540:{w:320,h:540,safe:'',label:'320x540',why:'a phone 320x540 that gates 11, 48, 53, 75 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w320h548:{w:320,h:548,safe:'',label:'320x548',why:'a phone 320x548 that gates 184, 228, 238, 252, 253 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h520:{w:375,h:520,safe:'',label:'375x520',why:'a phone 375x520 that gates 11, 48, 53 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h536:{w:375,h:536,safe:'',label:'375x536',why:'a phone 375x536 that gate 11 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h640:{w:375,h:640,safe:'',label:'375x640',why:'a phone 375x640 that gate 30 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h647:{w:375,h:647,safe:'',label:'375x647',why:'a phone 375x647 that gates 252, 253 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h600:{w:375,h:600,safe:'',label:'375x600',why:'batch 18 LS14 (gate 409): a 600-tall phone at his width, where the lesson keeps today\'s layout because C2 would cost the board its size (lessonC2Fits).'},
w375h631:{w:375,h:631,safe:'',label:'375x631',why:'batch 18 LS14 (gate 409): the first height at 375 wide where the lesson takes C2 with a whole board (lessonC2Fits: 375 + 194 + 62).'},
w320h600:{w:320,h:600,safe:'',label:'320x600',why:'batch 18 LS14 (gate 409): the narrowest phone at 600 tall, where the lesson takes C2 with a whole board (his Desk 244 B, from about 600 tall).'},
w390h650:{w:390,h:650,safe:'',label:'390x650',why:'batch 18 LS14 (gate 409): a wide phone just over the C2 line (646 at 390 wide), where LY21 left the board 381 of 390.'},
w375h761:{w:375,h:761,safe:'',label:'375x761',why:'a phone 375x761 that gates 57, 67, 72, 73, 75, 90 and 7 more wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h812:{w:375,h:812,safe:'',label:'375x812',why:'a phone 375x812 that gates 15, 49, 77, 90, 184, 236 and 4 more wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w390h568:{w:390,h:568,safe:'',label:'390x568',why:'a phone 390x568 that gates 48, 53 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w390h797:{w:390,h:797,safe:'',label:'390x797',why:'a phone 390x797 that gates 238, 252 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w412h839:{w:412,h:839,safe:'',label:'412x839',why:'a phone 412x839 that gate 252 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w430h873:{w:430,h:873,safe:'',label:'430x873',why:'a phone 430x873 that gates 238, 252 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w480h320:{w:480,h:320,safe:'',label:'480x320',why:'a sideways phone or tablet 480x320 that gate 64 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w568h320:{w:568,h:320,safe:'',label:'568x320',why:'a sideways phone or tablet 568x320 that gates 48, 64, 128, 174, 175, antagonist373-menu2 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w667h375:{w:667,h:375,safe:'',label:'667x375',why:'a sideways phone or tablet 667x375 that gates 62, 64, 114, 127, 128, 149 and 3 more wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w700h1000:{w:700,h:1000,safe:'',label:'700x1000',why:'a tablet or desktop window 700x1000 that gate 19 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w600h960:{w:600,h:960,safe:'',label:'600x960',why:'batch 18 LY37 (gate 19, its last part): a window 600 or a little more wide and 1.6 times as tall. It is no upright iPad, and there the band under the bottom bar is under 40 points, so that bar still draws its own small graph; at 620x995 and every larger size of that shape the band has the graph (measured 24 Dec 2026).'},
w720h900:{w:720,h:900,safe:'',label:'720x900',why:'a tablet or desktop window 720x900 that gate 222 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w730h375:{w:730,h:375,safe:'',label:'730x375',why:'a sideways phone or tablet 730x375 that gates 16, 39, 47, 48, 62, 63 and 12 more wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w730h375i:{w:730,h:375,safe:'51,31',label:'730x375 with ct_safe 51,31',why:'a sideways phone or tablet 730x375 with insets 51,31 that gates 48, 63 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w375h730i:{w:375,h:730,safe:'51,31',label:'375x730 with ct_safe 51,31',why:'a phone 375x730 with insets 51,31 that gate 63 computes (its land730i column opened portrait, then rotated) and wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w761h375:{w:761,h:375,safe:'',label:'761x375',why:'a sideways phone or tablet 761x375 that gates 113, 114, 120, 121, 122, 127 and 9 more wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w812h375:{w:812,h:375,safe:'',label:'812x375',why:'a sideways phone or tablet 812x375 that gates 184, 245, 256, 270 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w820h1180:{w:820,h:1180,safe:'',label:'820x1180',why:'a tablet or desktop window 820x1180 that gates 141, 171 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w744h1133:{w:744,h:1133,safe:'',label:'744x1133',why:'batch 18 LY37 (gate 591): the smallest iPad upright (iPad mini), where a phone layout ends and the one rule for an upright iPad begins.'},
w768h1024:{w:768,h:1024,safe:'',label:'768x1024',why:'batch 18 LY37 (gate 591): the shortest iPad upright (4 to 3), where the screen height decides the board and nothing is left for taller rows.'},
w834h1194:{w:834,h:1194,safe:'',label:'834x1194',why:'batch 18 LY37 (gate 591): the 11 inch iPad Pro upright, one of the four sizes his answer on question 282 is closed on.'},
w750h1522:{w:750,h:1522,safe:'',label:'750x1522',why:'batch 18 LY37 (gate 22, block band): a phone whose page the browser shows at half its size (50 percent) has a page twice as wide and twice as tall. By its shape it is no iPad, so Review keeps the column with the reserved band under the board there, which no iPad draws any more.'},
w1024h1366:{w:1024,h:1366,safe:'',label:'1024x1366',why:'batch 18 LY37 (gate 591): the largest iPad upright, where Puzzles, Review and a game stopped their board at 820 and 900 of 1024.'},
 w1032h1376:{w:1032,h:1376,safe:'',label:'1032x1376',why:'the 13-inch iPad held upright (the M4 and M5 iPad Pro, the 13-inch iPad Air shows 1024x1366): 344 points taller than wide, too little for rows of 52 under a board at 226. #557 LY37: Puzzles redrew without end there (found by B3), gate 591 and gates/drive/settle.js.'},
 w810h1080:{w:810,h:1080,safe:'',label:'810x1080',why:'the 10.2-inch iPad held upright, the iPad most people have: a full board leaves 270 points for everything else. #557 LY37, gate 591.'},
 w810h1010:{w:810,h:1010,safe:'',label:'810x1010',why:'the 10.2-inch iPad held upright in Safari, whose status bar and one row of tools leave the page 1010 of the 1080. #557 LY37 (question 48), gates 585 to 587.'},
 w768h954:{w:768,h:954,safe:'',label:'768x954',why:'the shortest iPad held upright (9.7 inch, the mini up to the fifth) in Safari, which leaves the page 954 of the 1024. #557 LY37 (question 48), gates 585 to 587.'},
w840h1050:{w:840,h:1050,safe:'',label:'840x1050',why:'a tablet or desktop window 840x1050 that gate 222 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w844h390:{w:844,h:390,safe:'',label:'844x390',why:'a sideways phone or tablet 844x390 that gates 35, 39, 47, 62, 64, 114 and 10 more wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w932h430:{w:932,h:430,safe:'',label:'932x430',why:'a sideways phone or tablet 932x430 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w956h440:{w:956,h:440,safe:'',label:'956x440',why:'a sideways phone or tablet 956x440 that gate 48 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w960h970:{w:960,h:970,safe:'',label:'960x970',why:'a tablet or desktop window 960x970 that gate 141 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w960h971:{w:960,h:971,safe:'',label:'960x971',why:'a tablet or desktop window 960x971 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w960h1080:{w:960,h:1080,safe:'',label:'960x1080',why:'a tablet or desktop window 960x1080 that gate 222 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1000h1080:{w:1000,h:1080,safe:'',label:'1000x1080',why:'a tablet or desktop window 1000x1080 that gate 222 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1025h1261:{w:1025,h:1261,safe:'',label:'1025x1261',why:'a tablet or desktop window 1025x1261 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1063h1134:{w:1063,h:1134,safe:'',label:'1063x1134',why:'a tablet or desktop window 1063x1134 that gate 135 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1063h1267:{w:1063,h:1267,safe:'',label:'1063x1267',why:'a tablet or desktop window 1063x1267 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1063h1381:{w:1063,h:1381,safe:'',label:'1063x1381',why:'a tablet or desktop window 1063x1381 (#557, gates 135, 143): as wide as 1063x1134 and tall enough for the evaluation graph over a board of the window\'s width in Review (32 to 34 points; 24 are needed), which the shorter ones are not.'},
w1024h768:{w:1024,h:768,safe:'',label:'1024x768',why:'batch 18 LY39 (gate 593): the smallest iPad held sideways (4 to 3), where the board leaves the narrowest right column, 236 beside Puzzles.'},
w1080h810:{w:1080,h:810,safe:'',label:'1080x810',why:'a desktop window 1080x810 that gate 270 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1100h800:{w:1100,h:800,safe:'',label:'1100x800',why:'a desktop window 1100x800 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1100h1000:{w:1100,h:1000,safe:'',label:'1100x1000',why:'a desktop window 1100x1000 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1180h820:{w:1180,h:820,safe:'',label:'1180x820',why:'a desktop window 1180x820 that gates 142, 270 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1230h1510:{w:1230,h:1510,safe:'',label:'1230x1510',why:'a tablet or desktop window 1230x1510 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1230h1511:{w:1230,h:1511,safe:'',label:'1230x1511',why:'a tablet or desktop window 1230x1511 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1230h1512:{w:1230,h:1512,safe:'',label:'1230x1512',why:'a tablet or desktop window 1230x1512 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1280h600:{w:1280,h:600,safe:'',label:'1280x600',why:'a desktop window 1280x600 that gates 141, 142, 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1280h620:{w:1280,h:620,safe:'',label:'1280x620',why:'a desktop window 1280x620 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1280h720:{w:1280,h:720,safe:'',label:'1280x720',why:'a desktop window 1280x720 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1280h800:{w:1280,h:800,safe:'',label:'1280x800',why:'a desktop window 1280x800 that gates 158, 174, 222, 227 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1360h900:{w:1360,h:900,safe:'',label:'1360x900',why:'batch 18 LY33 (gate 493): the computer window the app audit measured the Tactics pieces in (A6-10), one of the three sizes its job is closed on.'},
w1366h648:{w:1366,h:648,safe:'',label:'1366x648',why:'a desktop window 1366x648 that gates 141, 142, 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1366h700:{w:1366,h:700,safe:'',label:'1366x700',why:'a desktop window 1366x700 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1366h1024:{w:1366,h:1024,safe:'',label:'1366x1024',why:'a desktop window 1366x1024 that gate 270 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1440h780:{w:1440,h:780,safe:'',label:'1440x780',why:'a desktop window 1440x780 that gates 141, 142, 143, 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1440h900:{w:1440,h:900,safe:'',label:'1440x900',why:'a desktop window 1440x900 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1920h970:{w:1920,h:970,safe:'',label:'1920x970',why:'a desktop window 1920x970 that gates 141, 142, 143, 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w1920h1080:{w:1920,h:1080,safe:'',label:'1920x1080',why:'a desktop window 1920x1080 that gates 143, 149, 222 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w2560h1320:{w:2560,h:1320,safe:'',label:'2560x1320',why:'a desktop window 2560x1320 that gate 149 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
w2560h1440:{w:2560,h:1440,safe:'',label:'2560x1440',why:'a desktop window 2560x1440 that gate 143 wrote as an inline {w,h} until #554 named it (item 111), so launch() can refuse an inline geometry.'},
/* #557 batch 18 B5, WB6 (jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23): THE COMMON ANDROID SIZES, AS CHROME SHOWS A PAGE ON THEM. The app never scrolls the
   page itself, so Chrome's address bar never goes away, and what is left of the screen is: its height less the status bar (24), the address bar (56; from 600 wide a tab strip of
   40 over it) and the three buttons at the foot (48); on a phone held sideways the three buttons stand at the side (48) instead. READ 23 Dec 2026: status_bar_height_default 24dp,
   navigation_bar_height 48dp and navigation_bar_width 48dp in AOSP's core/res/res/values/dimens.xml (github.com/aosp-mirror/platform_frameworks_base, main);
   default_action_bar_height 56dp in Chromium's components/browser_ui/styles/android/java/res/values/dimens.xml and tab_strip_height 40dp in
   chrome/browser/ui/android/toolbar/java/res/values-sw600dp/dimens.xml (github.com/chromium/chromium, main). As a check: Playwright's own figure for a Pixel 5 (393x851) is 393x727
   and 802x293. A phone that is swiped instead of having three buttons shows 24 to 48 more; the app put on the Home Screen, or in a store's shell, has the 56 of the address bar too. */
w360h512:{w:360,h:512,safe:'',label:'360x512 (360x640 in Chrome)',why:'batch 18 WB6 (gate 515): the small Android screen (Galaxy S5, Moto G4 and Nexus 5 in the list Playwright carries), 360x640, upright in Chrome.'},w592h280:{w:592,h:280,safe:'',label:'592x280 (640x360 in Chrome)',why:'batch 18 WB6 (gate 515): the same held sideways.'},
w360h672:{w:360,h:672,safe:'',label:'360x672 (360x800 in Chrome)',why:'batch 18 WB6 (gate 515): a narrow, tall Android screen, 20 by 9, 360x800, upright in Chrome.'},w752h280:{w:752,h:280,safe:'',label:'752x280 (800x360 in Chrome)',why:'batch 18 WB6 (gate 515): the same held sideways.'},
w384h726:{w:384,h:726,safe:'',label:'384x726 (384x854 in Chrome)',why:'batch 18 WB6 (gate 515): an Android screen between the narrow and the wide ones, 384x854, upright in Chrome.'},w806h304:{w:806,h:304,safe:'',label:'806x304 (854x384 in Chrome)',why:'batch 18 WB6 (gate 515): the same held sideways.'},
w412h787:{w:412,h:787,safe:'',label:'412x787 (412x915 in Chrome)',why:'batch 18 WB6 (gate 515): the wide Android screen (Pixel 6, 7 and 8 in the list Playwright carries), 412x915, upright in Chrome.'},w867h332:{w:867,h:332,safe:'',label:'867x332 (915x412 in Chrome)',why:'batch 18 WB6 (gate 515): the same held sideways.'},
w673h673:{w:673,h:673,safe:'',label:'673x673 (673x841 in Chrome)',why:'batch 18 WB6 (gate 515): a foldable, open, 673x841, upright in Chrome.'},w841h505:{w:841,h:505,safe:'',label:'841x505 (841x673 in Chrome)',why:'batch 18 WB6 (gate 515): the same held sideways.'},
w800h1112:{w:800,h:1112,safe:'',label:'800x1112 (800x1280 in Chrome)',why:'batch 18 WB6 (gate 515): an Android tablet, 800x1280, upright in Chrome.'},w1280h632:{w:1280,h:632,safe:'',label:'1280x632 (1280x800 in Chrome)',why:'batch 18 WB6 (gate 515): the same held sideways.'},
/* ONE PHONE THAT FOLDS, both ways round of its fold: Google Play asks from April 2027 that an app fills any screen and keeps its place when the phone is folded, turned or resized (developer.android.com,
   "Elevating apps: New adaptive quality standards on Google Play", 18 Nov 2026, read 23 Dec 2026). The screens are the Galaxy Z Fold 5's in Chrome's own device list, 344x882 closed and 690x829
   open (front_end/models/emulation/EmulatedDevices.ts, ChromeDevTools/devtools-frontend, main, read 23 Dec 2026), less the status bar (24) and the address bar (56): the lead's sizes, "about 700
   by 750 open, about 350 wide closed". */
w344h802:{w:344,h:802,safe:'',label:'344x802 (a folding phone closed, 344x882, in Chrome)',why:'batch 18 WB6 (gate 515): a folding phone closed, the outer screen of a Galaxy Z Fold 5 in Chrome.'},
w690h749:{w:690,h:749,safe:'',label:'690x749 (the same phone open, 690x829, in Chrome)',why:'batch 18 WB6 (gate 515): the same phone open, nearly square.'},
/* #557 batch 18 B50, the final read's layout-home-1, -3, -7 and -9: PAGES NO GATE HAD, on which it saw a small board, a cut page or small words. Reckoned as the ones above; Safari's bars stay up,
   for the page never scrolls: on an iPhone SE 667 less the status bar (20), the address bar (50) and the row at the foot (44); on an iPhone 15 852 leaves 659. */
w375h553:{w:375,h:553,safe:'',label:'375x553 (an iPhone SE in Safari)',why:'batch 18 WB6 (gate 515, B50): the shortest page of an iPhone still sold widely, 375x667 less the bars of Safari; a game against a person had a board of 297 there.'},
w360h568:{w:360,h:568,safe:'',label:'360x568 (360x640, the app from the store)',why:'batch 18 WB6 (gate 515, B50): the small Android screen without an address bar.'},
w393h659:{w:393,h:659,safe:'',label:'393x659 (an iPhone 15 in Safari)',why:'batch 18 WB6 (gate 515, B50): a common iPhone in Safari, where the board was drawn 379 wide and grew to 393 a frame later.'},
w585h746:{w:585,h:746,safe:'',label:'585x746 (half the screen of an 11-inch iPad, in Safari)',why:'batch 18 WB6 (gate 515, B50): the app beside another one on an iPad: wider than any phone and as short.'},
w601h839:{w:601,h:839,safe:'',label:'601x839 (a small Android tablet, 601x1007, in Chrome)',why:'batch 18 WB6 (gate 515, B50): the tablets of 7 to 8.7 inches, just past the width where the upright iPad layout begins; Puzzles ran 39 off both sides.'},
w1007h433:{w:1007,h:433,safe:'',label:'1007x433 (the same tablet held sideways, in Chrome)',why:'batch 18 WB6 (gate 515, B50): low and just over 1000 wide, where New game was drawn at three quarters of its size.'}};
// THE DRILL SEVEN as GEOS names, in gate 51's order. gates/audit/geometry-sets.sh G4 holds this equal to gate 51's
// ALLGEOS, so a gate that iterates L.TA7 cannot silently cover six.
/* the six Android screens of WB6: [the screen, its page upright in Chrome, its page held sideways] */
const ANDROID=[['360x640','w360h512','w592h280'],['360x800','w360h672','w752h280'],['384x854','w384h726','w806h304'],['412x915','w412h787','w867h332'],['673x841','w673h673','w841h505'],['800x1280','w800h1112','w1280h632']];
const FOLD=['w344h802','w690h749'];   // the folding phone of WB6, closed and open
const SMALLTAB=['w601h839','w1007h433'];   // a small Android tablet, upright and sideways
const TA7=['se','w360','w375h667','kunal761','390','w414','w440'];   // the phone member kunal761 (R19) since batch 18 B3, QA33; was kunal730

// #480. WHAT THIS CONTAINER IS, PRINTED INTO EVERY LOG, BECAUSE THE PINS DEPEND ON IT AND NOTHING RECORDED IT.
// gates/package.json pins esbuild, react and react-dom and NO BROWSER. pw() below resolves whatever playwright
// the image happens to carry, so every absolute pixel assertion in this suite is a function of an unrecorded
// variable. MEASURED 2026-10-06 on ONE bundle (origin/main's own app.js, md5 fb10dbef9591): gate 12-hint reads
// the puzzle board 361 wide at 375x679 in this container and 375 in the logs committed for #475, #476 and #477,
// and the full suite reddened ELEVEN sections, ten of them pins that moved. Two containers, one bundle, two
// verdicts, and no artefact in the repository could tell the two apart - so a run could not know whether its
// red was its own change or its machine, and two consecutive runs spent a build slot finding that out.
//
// THE CAUSE, measured rather than hypothesised: the app asks for `system-ui, -apple-system, Segoe UI, Roboto,
// sans-serif` (index.html:59) and `'Segoe UI',system-ui,sans-serif` (chess.jsx, many sites). In THIS container
// fc-list carries 103 fonts and NONE matches "segoe", and fc-match resolves BOTH `Segoe UI` and `system-ui` to
// Inter. Inter is about 7.2% wider than Chromium's own sans-serif default here: the reference string below
// measures 373.42px under the app's stack against 348.28px under bare sans-serif, a 25.14px spread on one line.
// Gate 48's failure is a two-track min-content row short by 23.82px, which is the same quantity and order.
//
// AND IT REFINES THE HYPOTHESIS IT CAME FROM, which blamed `Segoe UI` alone: `system-ui` resolves to Inter here
// too, identical to three decimals, so the variable is BOTH families collapsing onto one substituted font and
// not one missing name. That much is measured and stands.
//
// *** #485 WITHDRAWS THE REST OF THIS PARAGRAPH [R18]. *** It read: "index.html asks for `system-ui` FIRST ...
// Naming only Segoe UI would send the next reader looking for a font the app does not even ask for first on its
// primary surface." BOTH CLAUSES ARE WRONG, and the second is backwards. MEASURED: index.html's ONLY font
// declaration is at line 59, INSIDE THE `#boot` RULE - the boot splash, which is gone once the app mounts. The
// app's primary surface sets its own stack as an INLINE style on its root, `'Segoe UI', system-ui, sans-serif`
// at chess.jsx:5288, plus ~92 per-element declarations; `getComputedStyle(document.body).fontFamily` on the
// puzzle screen reads "Times New Roman", because nothing in the app styles body at all. So the app DOES ask for
// Segoe UI first, on the only surface that matters, and a reader sent to index.html lands on the splash screen.
// Recorded rather than quietly deleted because this paragraph is why six runs looked at index.html.
//
// AND THE QUANTITY NAMED BELOW IS A PROXY, NOT THE DRIVER. The width figure this function prints is real and
// comparable, but the board moves on text HEIGHT: DejaVu Sans is WIDER than Inter (402.12 against 373.42) and
// restores the pinned board exactly. See gates/fonts.conf for the full measurement and the per-clause controls.
//
// NOTE THE METHOD, because the obvious one is wrong: document.fonts.check('16px "Segoe UI"') returns TRUE in
// this container for every family tried, including families fc-list does not have at all, so it CANNOT answer
// "is this font present". Width of a fixed string is the measurement that can; two families that resolve to one
// font return the same number to three decimals. That is why this prints NUMBERS and not a boolean.
//
// THIS DOES NOT MAKE THE PINS RIGHT and it is deliberately not a fix for them. Re-pinning 375 to 361 is
// forbidden for the reason gate 40's job already gives: it destroys the evidence that the quantity is
// container-dependent, and afterwards a genuine board regression passes. Making the assertions RELATIVE is
// test-authoring's, and must not be done by a run holding the pen to unblock itself. This makes the variable
// VISIBLE IN THE ARTEFACT so the next run knows in one line whether its red is its own.
const FP_REF='It’s mate in 2 — start with the most forcing check.';  // fixed forever; the number is only comparable against itself
let _tcSaid=false,_fpSaid=false;

// #485: PIN THE FONT THE PINS WERE CALIBRATED AGAINST, BEFORE ANY BROWSER STARTS.
// The whole argument, the per-clause controls and what this does NOT claim are in gates/fonts.conf;
// read that file before changing this. Short version: these images install no face the app asks for;
// /etc/fonts/conf.d/56-prefer-inter.conf - a regular file among symlinks - redirects nine families
// including system-ui and sans-serif to Inter; Inter's taller line boxes make the puzzle column
// overflow; and chess.jsx's board fit loop absorbs the overflow by shrinking the board 375 -> 361.
// Seven containers in a row could not gate any tree because of it. Pinning the face takes gate 12-hint
// from 22/2 to 24/0 on origin/main's own bundle with no assertion touched.
//
// TWO THINGS THIS BLOCK USED TO SAY THAT WERE WRONG, corrected on two upheld antagonist vetoes [R18]:
// it blamed "36 Inter faces" for the redirect (installing a face does not redirect anything - the
// config file does), and it said the fix "binds the generic chain", which it does not: fc-match Arial
// is Liberation Sans with and without the pin, so Chromium's CSS sans-serif KEYWORD is untouched and
// what is pinned is the system-ui/unknown-family chain.
// IT IS A DEFAULT ON PURPOSE. CLAUDE.md: "ask of any harness default: what does it do when I forget?"
// Forgetting here must give the DETERMINISTIC fonts, not the image's accident - a run that forgets is
// exactly the run that spends its slot rediscovering this. So it is opt-OUT, never silent, and every
// gate log says which fontconfig produced its numbers.
const FC_CONF=path.join(__dirname,'fonts.conf');
let _fcState='image default (no fontconfig pinned)';
(function pinFontconfig(){
  if(process.env.CT_NOFC==='1'){_fcState='DISABLED by CT_NOFC=1 - fonts come from the image';return;}
  if(process.env.FONTCONFIG_FILE){_fcState='caller-supplied FONTCONFIG_FILE='+process.env.FONTCONFIG_FILE;return;}
  if(!fs.existsSync(FC_CONF)){_fcState='gates/fonts.conf MISSING - fonts come from the image';return;}
  process.env.FONTCONFIG_FILE=FC_CONF;_fcState='gates/fonts.conf';
})();
// AND ASSERT THE FACE, because naming the CONFIG asserts something nobody checked. Both antagonists of
// #485 found this from different doors: the line used to print the config PATH, which says the pin is in
// force and not that it WORKED. Measured failure modes it could not see - a container with no DejaVu
// Sans; a malformed fonts.conf (a double hyphen in its comment is enough) which fontconfig refuses
// SILENTLY and then falls back to the image default; and a missing include. In every one of those the
// path is still printed and the numbers are Inter's. So resolve it and say the FACE.
const FC_WANT='DejaVu Sans';
let _fcFace='not resolved';
(function resolveFace(){
  try{
    const out=cp.execSync('fc-match "sans-serif"',{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
    const m=out.match(/"([^"]+)"/);_fcFace=m?m[1]:(out||'UNRESOLVED');
  }catch(e){_fcFace='UNRESOLVED ('+e.message+')';}
})();
function pwVersion(){
  for(const m of ['/opt/node22/lib/node_modules/playwright','playwright','playwright-core']){
    try{return require(m+'/package.json').version+' ('+m+')';}catch(e){}
  }
  return 'UNRESOLVED';
}
async function sayToolchain(browser){
  if(_tcSaid)return;_tcSaid=true;
  let cv='?';try{cv=browser.version();}catch(e){cv='unavailable: '+e.message;}
  console.log('     toolchain: playwright '+pwVersion()+'  chromium '+cv+'  [no browser is pinned in gates/package.json]');
  // THE FACE LINE IS PROVENANCE AND IS NO LONGER THE FONT PIN'S ASSERTION [#544, item (21);
  // jobs/libjs-asserts-the-resolved-font-face-with-fc-match-in-a-host-subprocess-which-cannot-see-what-the-
  // browser-resolved-2026-10-27, P1, from antagonist B of #538 escalated on antagonist A's measurement, with two
  // more faces measured by #539's pair]. WHY IT CANNOT BE THE ASSERTION: `fc-match` is a HOST subprocess and the
  // numbers every text-derived pin rests on come from the BROWSER. #538's antagonist A measured fc-match
  // answering "DejaVu Sans" for all nine families /etc/fonts/conf.d/56-prefer-inter.conf aliases to Inter -
  // INCLUDING "Segoe UI" - with and without the pin, while the browser moved that family from 373.42 to 322.15
  // on the same reference string. gates/fonts.conf:89 already recorded that the two disagree.
  // AND IT PRINTED A CLEAN LINE STRAIGHT THROUGH THIS PROJECT'S WORST GATING FAILURE, measured on the committed
  // artefact: claude/agents/gatelogs/537-all.log:113 reads `fontconfig: gates/fonts.conf -> sans-serif resolves
  // to "DejaVu Sans"`, `grep -c MISMATCH` over that whole log is ZERO, and ten gates reddened on main's own
  // unchanged bundle. sans-serif resolved correctly in #537; what moved was Segoe UI resolving to Inter through
  // the system alias - the one slot this reading does not look at.
  // THE MARKER IS NO LONGER CONDITIONED ON THE PIN BEING LOADED, which is the other half of the same defect
  // [#539's antagonist B, finding (1); antagonist A called it the eleventh costume of this project's recorded
  // trap - the check conditioned on the thing it is checking]. It used to fire only when
  // _fcState==='gates/fonts.conf', so in the three states where the pin is NOT in force the harness printed the
  // face `Inter` with no marker at all. MEASURED AT #544 in this container, all four states:
  //   gates/fonts.conf pinned          fc-match "sans-serif" -> DejaVu Sans
  //   CT_NOFC=1                        fc-match "sans-serif" -> Inter
  //   caller FONTCONFIG_FILE malformed fc-match "sans-serif" -> Inter
  //   caller FONTCONFIG_FILE missing   fc-match "sans-serif" -> Inter
  // All three degraded states printed `Inter` and could not print a marker. They can now.
  console.log('     fontconfig: '+_fcState+'  ->  sans-serif resolves to "'+_fcFace+'"'+
              ((_fcFace!==FC_WANT)
                ? '   *** OFF THE PINNED FACE: this is not '+FC_WANT+', so the host fontconfig in force is not the calibrated one'+
                  (_fcState==='gates/fonts.conf'?' EVEN THOUGH THE PIN IS LOADED - check gates/fonts.conf parses (xmllint) and that '+FC_WANT+' is installed':' (state: '+_fcState+')')+
                  '. PROVENANCE ONLY: the assertion that decides whether the pins are in calibration is the in-browser relation below. ***'
                : '')+
              '   [#485, demoted to provenance at #544 - the browser, not fc-match, is what the pins depend on]');
}
// The one number that explains a moved pixel pin. Printed once per process, so every gate section carries it.
async function sayTextMetrics(page){
  if(_fpSaid)return;_fpSaid=true;
  try{
    const r=await page.evaluate((ref)=>{
      const cv=document.createElement('canvas').getContext('2d');
      const w=(spec)=>{cv.font=spec;return +cv.measureText(ref).width.toFixed(2);};
      return {app:w('16px system-ui'),segoe:w('16px "Segoe UI"'),sans:w('16px sans-serif'),
              bogus:w('16px "CTNoSuchFamily-ZZ9"')};
    },FP_REF);
    // READ THE SENTINEL NARROWLY. An unknown family falls through to Chromium's DEFAULT (here 322.15, which is
    // Times); so app===bogus means the app's first choice fell ALL THE WAY THROUGH. It does NOT detect absence,
    // and this container is exactly why: "Segoe UI" is absent from all 103 installed fonts, yet it measures
    // 373.42 rather than 322.15, because FONTCONFIG SUBSTITUTES Inter instead of letting it fall through. So a
    // font can be missing and still produce a confident, stable, wrong-against-the-pins number. The comparable
    // artefact is the NUMBER, across containers; the sentinel only catches the fall-through case.
    // #485: THIS SENTINEL WAS POINTED AT THE WRONG SLOT AND SAID SO IN ITS OWN MESSAGE. It compared
    // `app` (system-ui) against the sentinel and called system-ui "the app's first-choice family". The
    // app's first family is 'Segoe UI' (chess.jsx:5288); system-ui is its SECOND. So it reported on the
    // fallback while claiming to report on the first choice. Both families are now tested and NAMED, and
    // a fall-through on the first family alone is NOT a fault - it is the normal, correct outcome for an
    // uninstalled face, and the stack moves on to system-ui. Only ALL of them falling through is.
    const ftSegoe=Math.abs(r.segoe-r.bogus)<0.01, ftSysui=Math.abs(r.app-r.bogus)<0.01;
    // ── THE FONT PIN'S ASSERTION, AND IT IS AN L.say RATHER THAN A PRINT SINCE #544 [item (21)]. ────────────
    // gates/fonts.conf's own "WHAT THIS DOES NOT CLAIM (5)" says nothing in this suite fails loudly when the
    // instrument is wrong. This is the thing that does. It is the IN-BROWSER RELATION, which is the only
    // reading that moved when the pin moved, and it is asserted in EVERY state rather than only under the pin.
    // MEASURED AT #544, four fontconfig states x the four printed quantities, one browser launch each:
    //                                   system-ui   "Segoe UI"   sans-serif   sentinel
    //   gates/fonts.conf pinned           402.12      322.15       348.28      322.15
    //   CT_NOFC=1                         373.42      373.42       348.28      322.15
    //   caller conf malformed             373.42      373.42       348.28      322.15
    //   caller conf missing               373.42      373.42       348.28      322.15
    // So "Segoe UI" EQUALS the sentinel if and only if the pin is in force, and it is the one quantity that
    // separates all four states. sans-serif reads 348.28 in every one of them, which is why a sans-serif-based
    // reading - host or browser - cannot be the assertion.
    // GET THE POLARITY RIGHT, because the natural reading is backwards and #539's antagonist B measured why.
    // An uninstalled face falling through is the NORMAL, CORRECT outcome and this file says so twelve lines
    // above; 322.15 is the fall-through sentinel; and in #537 the defect was Segoe UI FAILING to fall through,
    // reading 373.42 because fontconfig substituted Inter. So the FAULT is `Segoe UI != sentinel`, and the
    // intuitive "falling through means trouble" would red every healthy run and stay green on #537.
    // WHAT IT COSTS AND WHY THAT IS THE POINT: one assertion per gate process, so every gate in the suite now
    // carries it and ANY of them goes red if the instrument is wrong. That is the loud failure this job asks
    // for, and it is deliberately NOT exempted under CT_NOFC=1: that switch is for diagnosis, and a log
    // produced with the pin off must not be able to authorise a push.
    // DECLARED LIMIT: in a container that genuinely SHIPS "Segoe UI" this assertion reads red. That is the
    // right answer rather than a false alarm - every absolute text-derived pin in this suite was calibrated
    // where the face is absent - but it is a statement about the container, so the detail prints all four
    // numbers and the fontconfig state beside the verdict.
    say(ftSegoe,
      'TC-SUITE-233 FONT PIN: the app stack\'s FIRST family "Segoe UI" falls through to the sentinel ('+r.bogus+
      '), which is true if and only if the calibrated fontconfig is in force. It read '+r.segoe+
      '. A value ABOVE the sentinel means a system alias substituted a face - Inter in these images at 373.42 - '+
      'and every absolute text-derived pin in this suite is then OFF CALIBRATION [#537 reddened ten gates on '+
      'main\'s own unchanged bundle this way, with the face line printing clean]',
      {segoe:r.segoe,sentinel:r.bogus,systemUi:r.app,sansSerif:r.sans,fontconfig:_fcState,fcMatchFace:_fcFace});
    // ── THE LINE THE SUITE FOOTER PARSES IS FORMATTED TO TWO DECIMALS HERE, BY CONSTRUCTION
    // [antagonist A of #544, finding F10]. `w()` above returns `+(...).toFixed(2)` - a NUMBER - so a width of
    // 348.30 prints as "348.3" and one of 322.00 as "322", while gates/gates.sh's calibration gate parses this
    // line with a regex that requires two decimals. Not reachable on today's quartet, all four of which carry
    // two; a TRAP for the next recalibration, where one one-decimal value would make the footer permanently red
    // for the wrong reason - "calibration NOT COMPARED" on an honest tree. Fixed at the PRODUCER because that is
    // the end that can guarantee the format. NOT by making `w()` return a string: gates/fontpin-control.sh greps
    // the detail object for `"segoe":[0-9.]+`, which a quoted value would no longer match, so the numbers stay
    // numbers everywhere except in this one printed line.
    const f2=(v)=>Number(v).toFixed(2);
    console.log('     text metrics @16px over the reference string: system-ui '+f2(r.app)+'  "Segoe UI" '+f2(r.segoe)+
                '  sans-serif '+f2(r.sans)+'  (fall-through sentinel '+f2(r.bogus)+')'+
                (ftSegoe&&ftSysui?'  *** BOTH \'Segoe UI\' AND system-ui fell ALL THE WAY THROUGH: the app root has no face of its own ***'
                 :ftSysui?'  -- system-ui (the app stack\'s SECOND family) fell all the way through'
                 :ftSegoe?'  -- \'Segoe UI\' (the app stack\'s first family) is unresolvable, so the root renders system-ui; expected in these images'
                 :''));
    if(Math.abs(r.app-r.sans)>0.5)
      console.log('     NOTE: the app\'s stack and bare sans-serif differ by '+(r.app-r.sans).toFixed(2)+
                  'px on one line here, so every absolute text-derived pin in this suite is container-dependent [#480].');
  }catch(e){console.log('     text metrics: unavailable ('+e.message+')');}
}
function pw(){
  try{return require('/opt/node22/lib/node_modules/playwright');}catch(e){}
  try{return require('playwright');}catch(e){}
  const core=require('playwright-core');const bp=process.env.PLAYWRIGHT_BROWSERS_PATH||'/opt/pw-browsers';
  const d=fs.readdirSync(bp).find(x=>/^chromium-\d+$/.test(x));
  core._ctExec=d?path.join(bp,d,'chrome-linux','chrome'):undefined;return core;
}
function freePort(){return new Promise(r=>{const s=net.createServer();s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>r(p));});});}

// A site dir is the repo with one file swapped: app.js -> the bundle under test (CT_APP, default the repo's app.js).
// Symlinks for everything else, so index.html, lessons.js, sw.js and the engine are always the repo's own.
// A SITE DIR WHOSE PROCESS IS GONE IS SWEPT ON THE NEXT START, AND A PROCESS REMOVES ITS OWN ON EXIT [#546, item (33);
// jobs/gates-site-dirs-cleanup, flag gates-site-dirs-leak-on-abnormal-exit-2026-09-18]. close() removed the dir, but a
// gate that threw past it, called process.exit() first, or was killed left .site/<pid>-<tag> behind for ever (one was
// there at #546's start, pid 32347, dead). The sweep keys on the LEADING PID of each entry and removes it only when that
// process does not exist (kill(pid,0) -> ESRCH), so a concurrent gate's live dir is never touched; EPERM means alive.
function sweepStaleSites(){
  const root=path.join(__dirname,'.site');let gone=0;
  try{for(const e of fs.readdirSync(root)){const m=/^(\d+)(?:-|$)/.exec(e);if(!m)continue;const pid=+m[1];if(pid===process.pid)continue;
    let alive=true;try{process.kill(pid,0);}catch(err){alive=err.code==='EPERM';}
    if(!alive){fs.rmSync(path.join(root,e),{recursive:true,force:true});gone++;}}}catch(e){}
  return gone;
}
const _ownSites=new Set();
process.on('exit',()=>{try{if(_srv&&_srv.proc)_srv.proc.kill();}catch(e){}for(const d of _ownSites){try{fs.rmSync(d,{recursive:true,force:true});}catch(e){}}});
function siteDir(app,tag){
  const swept=sweepStaleSites();if(swept)console.log('     swept '+swept+' stale site dir(s) left by a process that no longer exists [#546]');
  const d=path.join(__dirname,'.site',String(process.pid)+(tag?'-'+tag:''));fs.rmSync(d,{recursive:true,force:true});fs.mkdirSync(d,{recursive:true});_ownSites.add(d);
  /* batch 17 SP1: since the lesson library loads after Home's first paint, index.html no longer carries <script src="./lessons.js">. A bundle
     from before that (a control, gate 147's reference, any CT_APP from an older tree) reads window.CTLESSONS as it loads, so for such a bundle
     the site's index.html is a COPY with that tag put back in front of app.js - the page it shipped with. A bundle that loads the library
     itself carries the string '__ctLibP' (chess.jsx libLoad). Printed when it happens, so a run says which page it served. */
  const legacy=(()=>{try{return fs.readFileSync(app,'utf8').indexOf('__ctLibP')<0;}catch(e){return false;}})();
  for(const f of fs.readdirSync(ROOT)){if(f==='.git'||f==='gates'||f==='app.js'||(legacy&&f==='index.html'))continue;fs.symlinkSync(path.join(ROOT,f),path.join(d,f));}
  if(legacy){let h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');if(h.indexOf('src="./lessons.js"')<0)h=h.replace('<script src="./app.js"></script>','<script src="./lessons.js"></script>\n  <script src="./app.js"></script>');fs.writeFileSync(path.join(d,'index.html'),h);
    console.log('     index.html: the bundle loads no lesson library itself (no __ctLibP), so lessons.js is put back before app.js, as its own tree shipped it [batch 17 SP1]');}
  fs.copyFileSync(app,path.join(d,'app.js'));return d;
}
let _srv=null;
async function serve(opts={}){
  // WHICH BUNDLE IS SERVED, SAID OUT LOUD, BECAUSE A SILENT SUBSTITUTION COST A WHOLE PASS.
  //
  // gates/.pin-app.js used to be served by DEFAULT whenever CT_APP was unset - it pinned the bundle an audit
  // was measuring while a new build landed in app.js. gates.sh always names its bundle explicitly, so the
  // suite was immune; a bare `node gates/regress/<x>.js` was not. On 2026-09-14 that trap took four ad-hoc
  // measurements against a #372 bundle from two days earlier and reported them as the current build - after
  // a written warning in gates/pending/README.md had been sitting there saying exactly that would happen.
  // A warning you have to already know to read is not a guard.
  //
  // So the pin is now OPT-IN (CT_PIN=1) and never silent, and EVERY launch prints the bundle it is serving
  // with the stamp read out of the file. If a run's output does not say what it measured, it is not evidence.
  const pinned=path.join(__dirname,'.pin-app.js');
  const usePin=process.env.CT_PIN==='1'&&fs.existsSync(pinned);
  const app=path.resolve(opts.app||process.env.CT_APP||(usePin?pinned:path.join(ROOT,'app.js')));
  // ONE SERVER PER BUNDLE, NOT PER PROCESS [#545, item (48); jobs/two-launches-with-different-bundles-in-one-
  // process-serve-the-first-one-twice-2026-10-02]. This memo used to return the cached server whatever `app` was asked
  // for, so a before/after script launching two bundles in one process measured the FIRST one twice - and printed no
  // bundle line for the second, because the line below was skipped with it. The cache is now reused only when the
  // requested bundle is the SAME FILE WITH THE SAME BYTES as the one it serves; anything else closes it and serves the
  // new one, with its own bundle line. The site dir is keyed on the bundle's md5 as well as the pid, so the two
  // cannot share a directory either. Controlled by gates/audit/two-bundles-one-process.sh.
  let _want='?';try{_want=crypto.createHash('md5').update(fs.readFileSync(app)).digest('hex');}catch(e){}
  if(_srv&&!opts.fresh){
    if(_srv.app===app&&_srv.md5===_want)return _srv;
    console.log('     bundle changed in this process ('+path.relative(ROOT,_srv.app)+' -> '+path.relative(ROOT,app)+'): closing the old server and serving the new bundle');
    _srv.close();
  }
  try{
    const head=fs.readFileSync(app,'utf8');
    const m=head.match(/#\d{3,4} - 20\d\d-\d\d-\d\d \d\d:\d\d ET/);
    const how=opts.app?'opts.app':(process.env.CT_APP?'CT_APP':(usePin?'CT_PIN=1 -> .pin-app.js':'default app.js'));
    // md5 BESIDE the stamp, because a stamp is not a bundle id: build.sh embeds the minute in the stamp via
    // --define:__BUILD__, so one build number can name several bundles (#439 has three) and four of eight
    // numbers on main name more than one. CLAUDE.md's rule is "cite the bundle md5"; this is where a log gets it.
    let _md5='?';try{_md5=crypto.createHash('md5').update(fs.readFileSync(app)).digest('hex').slice(0,12);}catch(e){}
    console.log('     bundle: '+path.relative(ROOT,app)+'  md5 '+_md5+'  stamp '+(m?m[0]:'NONE')+'  ('+how+')');
    if(!m)console.log('     WARNING: that bundle carries no build stamp at all.');
  }catch(e){console.log('     bundle: '+app+'  (could not be read: '+e.message+')');}
  const dir=siteDir(app,_want.slice(0,12));const port=await freePort();
  const p=cp.spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{cwd:dir,stdio:'ignore'});
  // THE SERVER DOES NOT HOLD THE PROCESS OPEN [#546, item (65); jobs/an-adhoc-probe-that-finishes-never-exits-2026-09-27].
  // Its child handle kept Node's event loop alive, so a probe that finished - printed its own COMPLETE line - never exited:
  // seven residents at #424, the oldest 2h17m, and a sequential `node a; node b` never reached b. unref() lets the loop end
  // when the work does; the exit handler above kills the server on the way out. While a browser is open its own sockets
  // keep the loop alive, so a gate in progress is unaffected.
  p.unref();
  const url='http://127.0.0.1:'+port+'/';
  for(let i=0;i<50;i++){try{await new Promise((res,rej)=>{const s=net.connect(port,'127.0.0.1',()=>{s.end();res();});s.on('error',rej);});break;}catch(e){await new Promise(r=>setTimeout(r,100));}}
  _srv={url,dir,app,md5:_want,port,proc:p,close(){try{p.kill();}catch(e){}fs.rmSync(dir,{recursive:true,force:true});_srv=null;}};
  return _srv;
}
const sq2xy=(sq)=>({f:sq.charCodeAt(0)-97,r:parseInt(sq[1],10)-1});

async function launch(opts={}){
  // AN OMITTED GEOMETRY IS AN ERROR, NOT A QUIET 375x679 [#546, item (34); jobs/harness-default-geo-and-comment]. A launch
  // with no geo used to take the 'kunal' column (375x679) while this file's own header called that his phone, so a probe
  // that forgot the argument measured the wrong height with nothing saying so. Which geometry a default SHOULD be is the
  // open R19 ordering question and is not decided here; refusing the omission means nothing has to be.
  if(opts.geo==null)throw new Error('L.launch: no geo given - name one ({geo:\'kunal761\'} is Kunal\'s phone, 375x761 with insets, per R19; see GEOS); an omitted geometry no longer defaults to 375x679');
  // AN INLINE {w,h} IS REFUSED HERE, AT THE HARNESS [#554 B3, item 111 part (2), control (d); jobs/entry-two-the-coverage-ratchet-2026-10-10]:
  // GEOS is the only geometry vocabulary, so the coverage ratchet pins names. Resolve one with L.geoKey(geo) or L.geoOpts(opts).
  if(typeof opts.geo!=='string')throw new Error('L.launch: an inline geometry is refused ('+JSON.stringify(opts.geo).slice(0,80)+') - pass a GEOS key, or L.geoKey({w,h,safe}) / L.geoOpts(opts), which resolve to one [#554 item 111]');
  const geo=Object.prototype.hasOwnProperty.call(GEOS,opts.geo)?GEOS[opts.geo]:null;
  if(!geo)throw new Error('unknown geo '+opts.geo);
  coverageRecord(opts,geo);
  if(opts.engineFail!=null&&opts.engineFail!=='pool'&&opts.engineFail!=='all'&&opts.engineFail!=='review')throw new Error('L.launch: engineFail must be \'pool\', \'all\' or \'review\', not '+JSON.stringify(opts.engineFail));
  const srv=await serve(opts);
  const P=pw();const launchOpts={headless:true};if(P._ctExec)launchOpts.executablePath=P._ctExec;
  // #550 REAL SCALED WINDOW (opts.realScale, US-R151 / gate 143): deviceScaleFactor emulation keeps the viewport a whole number of
  // CSS px, so it cannot reproduce a desktop at 125% or 150%, where 100dvh is fractional (1267.33 at a 1063x1267 window at 1.5) while
  // clientHeight is rounded. With realScale Chromium itself runs at that scale (--force-device-scale-factor) in a geo.w x geo.h window
  // and the context has NO emulated viewport, so the page gets the same fractional viewport his desktop Chrome gives it. Desktop, not
  // mobile: no isMobile, no iPhone user agent. MEASURED here: 1063x1267 at 1.5 reads innerHeight 1267 and 100dvh 1267.33.
  const _rs=opts.realScale||0;
  if(_rs)launchOpts.args=['--force-device-scale-factor='+_rs,'--window-size='+geo.w+','+geo.h];
  const browser=await P.chromium.launch(launchOpts);
  await sayToolchain(browser);
  // #550 SCREEN, BESIDE THE VIEWPORT [jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11]: a geo or
  // opts.screen {w,h} sets window.screen apart from the page, which is how an installed iOS app reports a 375x761 page on a
  // 375x812 screen. Absent, Playwright's default applies and nothing changes for any existing gate.
  const _scr=opts.screen||geo.screen||null;
  const ctx=_rs?await browser.newContext({viewport:null,hasTouch:true,userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome CTGATE'}):await browser.newContext({viewport:{width:geo.w,height:geo.h},..._scr?{screen:{width:_scr.w,height:_scr.h}}:{},deviceScaleFactor:opts.dpr||1,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 CTGATE'});
  if(!opts.network)await ctx.route(u=>BLOCK.test(u.href),r=>r.abort());
  // #551 batch 12 (jobs/the-engine-plays-the-same-line-every-time-under-test-2026-11-15): EVERY LAUNCH RUNS THE ENGINE REPEATABLY
  // unless the gate asks otherwise. ct_engdet=1 makes the app's timed Stockfish searches node-count searches on a cleared table and
  // zeroes the built-in engine's jitter (chess.jsx, search engDetSearch), so the same position gives the same line on a busy machine
  // and a quiet one. opts.engDet:false launches the app as a real device runs it (the 'go movetime' clock), which is how
  // gates/regress/166-engine-repeatable.js proves real play keeps its normal settings. A gate's own store can still override it.
  // #555 B2, AUD-H21 (his 'welcome' answer): a FIRST open now shows a one-screen welcome over Home (chess.jsx welcomeOn) until a level is
  // picked or skipped. Every gate written before it opens a fresh store and expects Home, so the harness answers it by DEFAULT, the way a
  // player who has opened the app once has: ct_welcome 'harness'. opts.welcome:true launches a true first open (no ct_welcome), which is
  // what gates/regress/341-first-open-welcome.js drives; a gate's own store can still set or clear it.
  const store=Object.assign({},geo.safe?{ct_safe:geo.safe}:{},opts.engDet===false?{}:{ct_engdet:'1'},opts.welcome?{}:{ct_welcome:'harness'},opts.store||{});
  // #353 harness hole: addInitScript re-runs on every navigation; seed once per origin, guarded by a marker.
  /* #554 item 84 (his q2 pick A): a move printed on screen carries a piece icon - an element - inside its sentence (the app's sanTx wraps the
     sentence in one span[data-san] holding span[data-san-piece] icons), so a message is no longer a LEAF element. __ctLeaf(e) is what every gate
     means by 'a leaf with this text': no children, or children that are only that wrapper and its icons. On a page with no icons it is exactly
     e.children.length===0, so it reads every older bundle as before. */
  await ctx.addInitScript(()=>{try{window.__ctLeaf=(e)=>{if(!e||e.nodeType!==1)return false;if(e.hasAttribute('data-san')||e.hasAttribute('data-words')||e.closest('[data-san-piece],sm-tx,sm-sg'))return false;for(const c of e.children){if(!(/^SM-/.test(c.tagName)/* batch 18 HM31: a sign drawn as his picture, gates/drive/signs.js */||c.hasAttribute('data-san')||c.hasAttribute('data-san-piece')||c.hasAttribute('data-words')/* batch 18 LS43: a text with dots under its chess words is one span[data-words] */))return false;}return true;};}catch(e){}});
  /* #557 batch 18 (HM31): a sign in a text is drawn as his picture, and a test reads it as the sign it stands for - gates/drive/signs.js says why and how */
  await ctx.addInitScript(SIGNS.IN_PAGE);
  /* #557 batch 18 (WB6): the size a word and a button are DRAWN at, window.__ctDrawn - gates/drive/drawn.js says why and how */
  await ctx.addInitScript(require('./drive/drawn').IN_PAGE);
  await ctx.addInitScript((st)=>{try{if(!sessionStorage.getItem('ct_seeded')){for(const k in st)localStorage.setItem(k,typeof st[k]==='string'?st[k]:JSON.stringify(st[k]));sessionStorage.setItem('ct_seeded','1');}}catch(e){}},store);
  // ── ENGINE FAILURE [#549, item (108); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-
  // route-reaches-the-single-worker-fallback-2026-10-21]. Every gate that reviews a game forces ct_pool, and ct_pool=1
  // still takes the POOL branch with one block (#377), so no launch could reach the paths a device takes when the engine
  // worker itself fails: sfEval1 on the analysis worker when the pool has no live worker, and the built-in minimax engine
  // when no Stockfish worker can start at all. This option reaches both WITHOUT an app change, by wrapping window.Worker
  // before the page's scripts run:
  //   engineFail:'all'  - constructing any stockfish-*.js worker THROWS, which every `new Worker` site in chess.jsx
  //                       catches (the mount worker, ensureAna, ensurePool), so sfReady never becomes true.
  //   engineFail:'pool' - a stockfish worker is real until it is sent `setoption name Hash value ...`, which ensurePool
  //                       sends - and, since e6aeb3ac (#554, his q10 answer B: REVIEW_HASH_MB on the single-worker path too),
  //                       ensureAna, ONCE, before any pool slot exists (importGame awaits ensureAna before ensurePool). So the
  //                       FIRST worker to set Hash is spared (the analysis worker; S.spared counts it) and every later one is a
  //                       pool slot [#554 B5: gate 86 TC-R151 read path 'builtin' because the route killed the analysis worker
  //                       too - measured on f4cfdbf8's bundle 47c224e35e5c]. The mount worker never sets Hash; that worker is then
  //                       terminated and its onerror fired, which is exactly what a worker that dies does - the slot is
  //                       marked dead, ensurePool resolves with no live slot after its own ~9 s wait, and the review
  //                       falls back to sfEval1. The analysis worker and the mount worker stay alive.
  //   engineFail:'review' - [#550 a32] a stockfish worker is real until it is sent `go depth 16`, the review's search (sfEvalOn's
  //                       DCAP and sfEval1's depth) and nothing else's; that worker then dies the same way. Every review engine -
  //                       each pool slot and the analysis worker - dies on its first review search, which is an engine that stops
  //                       answering MID-REVIEW: the case the review's failure panel exists for. A Play game never sends it.
  // KNOW ITS LIMIT: 'pool' recognises the pool by the message the app sends it AND by ORDER (the first Hash-setter is taken
  // to be the analysis worker). If ensurePool stops setting Hash the route silently fails nothing; if something makes a
  // pool slot before ensureAna's worker, the route kills the analysis worker and spares a slot, and the review then reads
  // path 'pool', which gate 86's TC-R151 path line reddens; so a gate that drives it must assert `(await b.engineFail()).failed>0` in its own
  // L.say - a fallback that was never taken is reported, never credited (CLAUDE.md, "assert the collection is
  // non-empty"). An unknown mode is an error, not a quiet normal launch (checked at the top of launch, before a browser starts).
  // ── PRO THE WAY A SUBSCRIBER GETS IT [#550 SEC-01; docs/security-privacy-2026-11-12]. The app has no browser switch for Pro any more
  // (ct_pro and ct_protest are gone), so a gate that needs a Pro screen (the Medieval skin, the Coach) cannot seed one. opts.pro installs
  // a stand-in window.CTCloud before the page's scripts run - the shape gates 96/100/103 use, pinned with a setter that ignores
  // index.html's own bridge assignment - that signs in a fake player and whose proWatch answers TRUE: the same path as a live
  // customers/{uid}/subscriptions entry, and nothing the production page can be talked into from localStorage. Every other bridge
  // method is a quiet no-op (subscriptions return an unsubscribe). KNOW ITS LIMIT: the launch is SIGNED IN, which a ct_pro launch was
  // not; a gate that measures something sign-in changes must say so. window.__ctProStub is the readout.
  // ── THE DEV TOOLS [#550 wording check TXT-05..11; Kunal "Only you", 12 Nov 2026]. The preview gallery, the Home dev row, the Layout
  // readout and overlay, the New features switches, the brilliant-gate numbers, the build stamp, the feedback sheet and the Puzzles unlock
  // code render only while the app's devOn is true: users/{uid}.dev on his own signed-in account, or window.__ctDevHarness, which only
  // this harness defines (before the page's scripts run; the app reads it once at mount and nothing in the app or its store sets it).
  // ON BY DEFAULT, so every gate written before #550 keeps reaching the tools it drives (b.card, the readout, the dev row). dev:false
  // is the PLAYER's view, which gate 148 asserts. KNOW ITS LIMIT: a default-on hook means no other gate sees the player view.
  if(opts.dev!==false){
    await ctx.addInitScript(()=>{try{Object.defineProperty(window,'__ctDevHarness',{value:true,configurable:false,writable:false});}catch(e){}});
  }else console.log('     dev: off - the player view (no developer tools)');
  if(opts.pro){
    console.log('     pro: a stand-in CTCloud signs in a fake subscriber (proWatch answers true) - Pro the way a subscriber gets it');
    await ctx.addInitScript(()=>{try{
      if(window.__ctProStub)return;const me={uid:'u-gate-pro',name:'Gate Pro',email:'',photo:''};const S=window.__ctProStub={proWatchCalls:0};
      const unsub=()=>()=>{};
      const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},30);},
        proWatch(cb){S.proWatchCalls++;setTimeout(()=>{try{cb(true);}catch(e){}},40);return ()=>{};},
        /* AC19 (batch 18): an account whose document was there and is not any more reads as deleted, and the app signs him out. So once the app has saved, the next start of the page finds a document: an empty one, which changes nothing on this device */
        load:async()=>{try{return sessionStorage.getItem('__ctProDoc')==='1'?{ctProgress:{}}:null;}catch(e){return null;}},save:async(d)=>{try{if(d&&d.ctProgress)sessionStorage.setItem('__ctProDoc','1');}catch(e){}},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},
        friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},
        gameWatch:unsub(),nearbyList:unsub(),tourHas:async()=>true,tourList(cb){setTimeout(()=>{try{cb({open:[],mine:[]});}catch(e){}},0);return ()=>{};} /* PL19: the page is open and nobody has made a tournament; gates/drive/tour.js has some */,tourWatch:unsub(),gameLeave(){},mmCancel(){}};
      const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
      Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
    }catch(e){}});
  }
  if(opts.engineFail){
    console.log('     engineFail: '+opts.engineFail+' (stockfish workers are made to fail by the harness; read b.engineFail() for the count)');
    await ctx.addInitScript((mode)=>{try{
      const RW=window.Worker;if(!RW||window.__ctEngineFail)return;
      const S=window.__ctEngineFail={mode,created:0,failed:0,spared:0};let hashSeen=0;
      const W=function(url,o){
        if(!/stockfish/i.test(String(url)))return new RW(url,o);
        S.created++;
        if(mode==='all'){S.failed++;throw new Error('ct engineFail:all - '+url);}
        const w=new RW(url,o);const pm=w.postMessage.bind(w);let dead=false;
        w.postMessage=function(m){
          if(dead)return;
          /* 'pool' spares the FIRST worker that sets Hash: since e6aeb3ac (#554, his q10 B) ensureAna sends Hash too, and importGame awaits
             ensureAna (the one analysis worker) before it calls ensurePool, so the first Hash-setter is the analysis worker and every later
             one a pool slot. Without this the route killed the analysis worker as well and the review fell to the built-in engine. */
          if(mode==='pool'&&typeof m==='string'&&/^setoption name Hash value /.test(m)&&++hashSeen===1){S.spared++;return pm(m);}
          if(typeof m==='string'&&(mode==='pool'?/^setoption name Hash value /:/^go depth 16$/).test(m)){
            dead=true;S.failed++;try{w.terminate();}catch(e){}
            setTimeout(()=>{let ev;try{ev=new ErrorEvent('error',{message:'ct engineFail:'+mode});}catch(e){ev={type:'error',message:'ct engineFail:'+mode};}try{if(typeof w.onerror==='function')w.onerror(ev);}catch(e){}},0);
            return;
          }
          return pm(m);
        };
        return w;
      };
      W.prototype=RW.prototype;window.Worker=W;
    }catch(e){}},opts.engineFail);
  }
  {const was=ctx.newPage.bind(ctx);ctx.newPage=async(...a)=>SIGNS.reader(await was(...a));}   // HM31: every page of this context, a test's second one too
  const page=await ctx.newPage();
  // ── REAL INSETS [batch 14, jobs/short-upright-boards-sized-to-height-2026-11-12]. ct_safe (the 'safe' of a geo) hands the app the
  // NUMBERS 51/31 and pads nothing: env(safe-area-inset-*) stays 0 in headless Chromium, so every padding the app writes with env()
  // is missing and the app is told (safeFake) to count the whole height as room. opts.realInsets '<top>,<bottom>' instead makes
  // Chromium itself report those insets to env() (CDP Emulation.setSafeAreaInsetsOverride, set before the first navigation and kept
  // across reloads), so the page pads exactly as his phone does and the app measures them the way it does on the phone. Use it
  // WITHOUT a geo 'safe'. HOME_SCREEN_APP below is his phone in the Home Screen app, the whole recipe. MEASURED: a probe div of
  // height env(safe-area-inset-top) reads 51 and one of env(safe-area-inset-bottom) reads 31.
  // #555 B2 (jobs/landscape-puzzles-panel-runs-7px-under-the-tab-rail-with-real-side-insets-2026-12-08): an optional third and fourth
  // value set the LEFT and RIGHT insets, '<top>,<bottom>,<left>,<right>' - every notched iPhone held sideways reports 47 on both sides
  // and 21 at the bottom ('0,21,47,47'). Two values keep left and right at 0, exactly as before.
  if(opts.realInsets){const iv=String(opts.realInsets).split(',').map(Number);const [it,ib]=iv;const il=iv.length>2?iv[2]:0,ir=iv.length>3?iv[3]:0;
    if(!(it>=0&&ib>=0&&il>=0&&ir>=0)||iv.length<2||iv.length>4)throw new Error('L.launch: realInsets must be "<top>,<bottom>" or "<top>,<bottom>,<left>,<right>", not '+JSON.stringify(opts.realInsets));
    if(geo.safe)throw new Error('L.launch: realInsets with a geo that also sets ct_safe ('+geo.safe+') would count the insets twice');
    const cdp=await ctx.newCDPSession(page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:it,bottom:ib,left:il,right:ir}});
    console.log('     realInsets: env(safe-area-inset-top/bottom'+(iv.length>2?'/left/right':'')+') = '+it+'/'+ib+(iv.length>2?'/'+il+'/'+ir:'')+' (Chromium reports them; the page pads as on a phone)');}
  const errs=[],noise=[];
  page.on('console',m=>{if(m.type()==='error'){const t=m.text();(NET_NOISE.test(t)?noise:errs).push(t.slice(0,300));}});
  page.on('pageerror',e=>errs.push('PAGEERROR '+String(e).slice(0,300)));
  const b={browser,ctx,page,geo,errs,noise,url:srv.url,bundleMd5:srv.md5,name:opts.name||'run',
    async open(p){await page.goto(srv.url+(p||'index.html'),{waitUntil:'domcontentloaded'});
      await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});
      await page.waitForTimeout(opts.settle||900);await sayTextMetrics(page);
      // HM12 (batch 18, B1): the app checks its store before it reads it and sets aside what is of the wrong kind. A gate that did not mean to seed a bad
      // value and shows this line has found a check that is too strict - or a seed no version of the app ever wrote. A note, never an assertion.
      try{const as=await page.evaluate(()=>(window.__ctAside||[]).slice());if(as.length)console.log('     store check: this start set aside '+as.join(', ')+' (HM12, storeCheck in chess.jsx)');}catch(e){}
      return b;},
    async stamp(){return page.evaluate(()=>{const m=document.documentElement.innerHTML.match(/#\d{3,4} - 20\d\d-\d\d-\d\d \d\d:\d\d ET/);return m?m[0]:null;});},
    async settle(ms){await page.waitForTimeout(ms==null?600:ms);},
    // ENGINE FAILURE readout (see launch): null when the launch did not ask for engineFail.
    async engineFail(){return page.evaluate(()=>window.__ctEngineFail?Object.assign({},window.__ctEngineFail):null);},
    // visible element whose own trimmed text matches; buttons first
    loc(re,opts2={}){const r=re instanceof RegExp?re:new RegExp('^'+String(re).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$');return page.locator(opts2.sel||'button, [role=button], a, div, span',{hasText:r}).filter({has:page.locator(':scope')}).last();},
    async tapText(re,opts2={}){const r=re instanceof RegExp?re:new RegExp('^\\s*'+String(re).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\s*$');
      // choose the smallest visible element whose innerText matches, so a tile is not chosen over its label
      // in-viewport matches win; an off-screen match is scrolled into view first (a long roadmap, a menu sheet)
      const h=await page.evaluateHandle((src)=>{const re=new RegExp(src[0],src[1]);const all=[...document.querySelectorAll('button,[role=button],a,div,span,label')];let best=null,ba=1e12,bestOff=null,baOff=1e12;for(const el of all){const t=(el.innerText||'').trim();/* batch 13 (icons-only rows): a wordless BUTTON also answers to its aria-label, its glyph still to its glyph */if(!re.test(t)&&!(el.tagName==='BUTTON'&&!/[A-Za-z0-9]/.test(t)&&re.test(el.getAttribute('aria-label')||'')))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const st=getComputedStyle(el);if(st.visibility==='hidden'||st.pointerEvents==='none')continue;const a=r.width*r.height;const off=(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth);if(off){if(a<baOff){baOff=a;bestOff=el;}}else if(a<ba){ba=a;best=el;}}if(!best&&bestOff){bestOff.scrollIntoView({block:'center'});return bestOff;}return best;},[r.source,r.flags]);
      const el=h.asElement();if(!el)throw new Error('tapText: nothing visible matches '+r);
      await page.waitForTimeout(120);const box=await el.boundingBox();
      // #545 item (80): PORTED FROM fdca93d (#441). #441 was held, and 364f700 reverted main to #439, which took this fix
      // back out; it never re-landed, so the job's `fixedIn: #441` was false on main for a month. Text below is #441's.
      // #441 (job `taptext-clicks-outside-the-viewport-for-any-element-straddling-the-bottom-edge-2026-09-30`):
      // tapText used to judge "off screen" as FULLY outside the viewport and then click the box CENTRE
      // unconditionally, so any element with `top <= innerHeight < top+height/2` was never scrolled and the
      // click landed BELOW the viewport - silently. #440 hit it on gate 32: the review sheet's counts row sits
      // at top 711.41 in a 730-tall viewport, so its centre was unreachable while the row was plainly on
      // screen and reachable by a finger. MEASURED: 157 method call sites across 48 files share this
      // (`grep -ron '\.tapText(' gates/` --include=*.js); the job that reported it says 105 across 30 and
      // that is corrected on the job.
      //
      // THE FIX IS DELIBERATELY *AFTER* SELECTION, AND THE FIRST VERSION OF IT WAS NOT - THAT COST A SUITE.
      // The `off` test above does TWO jobs: it decides which candidate WINS (an in-viewport match beats an
      // off-screen one, and bestOff is used only `if(!best&&bestOff)`) and it decides whether to scroll. #441
      // first widened `off` itself to mean "the click point is outside the viewport", which also made any
      // element STRADDLING an edge ineligible to be `best` - so wherever a regex matches more than one
      // element, tapText silently began choosing a DIFFERENT one. Gate 37-strip-sync went 6 red on exactly
      // that: after its forward-to-end chevron tap the strip selector read null and the next tap found
      // nothing. It is the same mistake as the defect this build ships a fix for - re-banding the grade
      // LABELS emptied every pool that SELECTED on them - one level up, in the harness. Ask of a predicate
      // not "is this more correct" but "what does this CHOOSE".
      // So selection above is byte-identical to pre-#441, and everything below runs on the ALREADY-CHOSEN
      // element: if its click point lies outside the viewport, scroll it into view and re-read the box; then
      // clamp the point into the viewport, because after a scroll an element may still straddle an edge and a
      // finger would tap the part that IS on screen. The clamp is NOT a silent rescue - if the clamped point
      // is not inside the element, it throws rather than clicking whatever is underneath, which would be a
      // false green.
      const vp=page.viewportSize()||{width:geo.w,height:geo.h};
      let bx=box;
      const outside=(bb)=>{const cx=bb.x+bb.width/2,cy=bb.y+bb.height/2;
        return cx<0||cx>vp.width||cy<0||cy>vp.height;};
      if(outside(bx)){await el.evaluate(e=>e.scrollIntoView({block:'center'}));await page.waitForTimeout(150);
        bx=await el.boundingBox()||bx;}
      const px=Math.min(Math.max(bx.x+bx.width/2,0.5),vp.width-0.5);
      const py=Math.min(Math.max(bx.y+bx.height/2,0.5),vp.height-0.5);
      if(px<bx.x||px>bx.x+bx.width||py<bx.y||py>bx.y+bx.height)
        throw new Error('tapText: '+r+' is at '+JSON.stringify(bx)+' and no point of it is inside the '+vp.width+'x'+vp.height+' viewport');
      await page.mouse.click(px,py);await page.waitForTimeout(opts2.wait==null?500:opts2.wait);return bx;},
    async allTexts(){return page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;}).map(x=>(x.innerText||x.getAttribute('aria-label')||x.title||'').replace(/\s+/g,' ').trim()).filter(Boolean));},
    async tapCt(id,wait){const el=page.locator('[data-ct="'+id+'"]').last();await el.waitFor({state:'visible',timeout:8000});const box=await el.boundingBox();await page.mouse.click(box.x+box.width/2,box.y+box.height/2);await page.waitForTimeout(wait==null?500:wait);return box;},
    async tile(name){return b.tapText(new RegExp('^'+name+'\\n')).catch(()=>b.tapText(name));},
    async tab(name){const bt=page.locator('div[style*="position: fixed"][style*="bottom: 0px"] button',{hasText:new RegExp('^'+name+'$')}).last();await bt.waitFor({state:'visible',timeout:8000});await bt.click();await page.waitForTimeout(500);},
    async onHome(){return page.evaluate(()=>!![...document.querySelectorAll('div')].find(d=>/(^|\n)Play\n/.test(d.innerText||'')&&d.getBoundingClientRect().height<400&&d.getBoundingClientRect().height>60&&!d.querySelector('[data-ct="side-top"]')));},   // #557 B2: NOT a box holding a sideways game's own top row - since LY24 that row reads 'Play' (its title), so at 761x375 the game's 375-tall column matched and home() returned without going Home (gate 149 TC-R225 pp-m0 at 761x375)
    async tabBarVisible(){return page.locator('div[style*="position: fixed"][style*="bottom: 0px"] button',{hasText:/^Home$/}).last().isVisible().catch(()=>false);},
    // back to the Home overlay from anywhere: the tab bar where there is one, the house in the Play bar (#371),
    // the back arrow on a review, else a reload (the app always boots on Home)
    async home(){if(await b.onHome())return;
      const vis=async(sel)=>page.locator(sel).last().isVisible().catch(()=>false);
      const has=async(re)=>page.evaluate((s)=>{const r=new RegExp(s);return [...document.querySelectorAll('button')].some(x=>r.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0);},re.source);
      if(await vis('[data-ct="setup-home"]')){await b.tapCt('setup-home');}    // the Play setup sheet (covers the tab bar): its Home corner (batch 18 LY24: the house, was '‹ Home')
      else if(await has(/^‹ Home$/)){await b.tapText(/^‹ Home$/);}            // a bundle from before batch 18
      else if(await vis('[data-ct="play-home"]')){await b.tapCt('play-home');} // a live game: the house in the top bar (#371)
      else if(await vis('[data-ct="rev-back"]')){await b.tapCt('rev-back');await b.settle(300);}
      if(!(await b.onHome())){try{await page.locator('div[style*="position: fixed"][style*="bottom: 0px"] button',{hasText:/^Home$/}).last().click({timeout:2500});}catch(e){}}
      if(!(await b.onHome())){await b.open();}
      await page.waitForTimeout(300);},
    // the painted board: the CSS grid with repeat(8, …) columns; returns geometry and orientation
    async board(){return page.evaluate(()=>{const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));let best=null;for(const e of els){const r=e.getBoundingClientRect();if(r.width<40)continue;if(!best||r.width>best.w){const kids=[...e.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'';const br=kids[63]?(kids[63].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);best={x:r.left,y:r.top,w:r.width,h:r.height,sq:r.width/8,flip,kids:e.children.length};}}return best;});},
    async sqCenter(sq){const bd=await b.board();if(!bd)throw new Error('no board on screen');const {f,r}=sq2xy(sq);const col=bd.flip?7-f:f,row=bd.flip?r:7-r;return {x:bd.x+(col+0.5)*bd.sq,y:bd.y+(row+0.5)*bd.sq,bd};},
    async tapSq(sq){const c=await b.sqCenter(sq);await page.mouse.click(c.x,c.y);await page.waitForTimeout(160);return c;},
    async move(from,to,wait){await b.tapSq(from);await b.tapSq(to);await page.waitForTimeout(wait==null?450:wait);},
    // overflow the way the fit loop measures it: bottom-most laid-out child of #root vs the viewport (#354)
    // #545 item (44) [jobs/bench-inner-scrollers-invisible-to-the-overflow-rule-2026-09-28]: over() measures the bottom-most
    // laid-out child of #root against the viewport, which is right about the PAGE and blind to every INNER scroller - the Play
    // setup sheet hid 273px inside its own scroller at 375x730 while over() read 0. This is the second measurement the job
    // asks for, BESIDE over() and not instead of it: every element whose computed overflow-y or overflow-x is auto or scroll
    // and that has room to scroll, with how much it hides on each axis. #root is included and named, since it is a scroller too.
    async innerScrollers(){return page.evaluate(()=>{const out=[];for(const el of document.querySelectorAll('*')){const st=getComputedStyle(el);
      const ay=/auto|scroll/.test(st.overflowY),ax=/auto|scroll/.test(st.overflowX);if(!ay&&!ax)continue;
      const hy=ay?el.scrollHeight-el.clientHeight:0,hx=ax?el.scrollWidth-el.clientWidth:0;if(hy<=1&&hx<=1)continue;
      out.push({id:(el.id?'#'+el.id:'')+(el.getAttribute('data-ct')?'['+el.getAttribute('data-ct')+']':'')||el.tagName.toLowerCase(),hiddenY:Math.round(hy),hiddenX:Math.round(hx),scrollTop:Math.round(el.scrollTop)});}
      return out;});},
    async over(){return page.evaluate(()=>{const root=document.getElementById('root');let bottom=0;const walk=(el,depth)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(depth<4)walk(c,depth+1);}};walk(root,0);return {bottom:Math.round(bottom*10)/10,vh:innerHeight,over:Math.round((bottom-innerHeight)*10)/10,scrollY:Math.round(scrollY),docScroll:Math.round(document.documentElement.scrollHeight-document.documentElement.clientHeight)};});},
    async metrics(){const board=await b.board(),over=await b.over();return {board:board?{w:Math.round(board.w*10)/10,top:Math.round(board.y*10)/10,left:Math.round(board.x*10)/10,flip:board.flip}:null,over,vw:geo.w,vh:geo.h,errs:errs.length};},
    async texts(){return page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;}).map(x=>(x.innerText||x.getAttribute('aria-label')||x.title||'').replace(/\s+/g,' ').trim()).filter(Boolean));},
    async cts(){return page.evaluate(()=>[...document.querySelectorAll('[data-ct]')].map(x=>{const r=x.getBoundingClientRect();return x.getAttribute('data-ct')+'@'+Math.round(r.left)+','+Math.round(r.top)+' '+Math.round(r.width)+'x'+Math.round(r.height);}));},
    async rect(sel){return page.evaluate((s)=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height,text:(e.innerText||'').slice(0,80)};},sel);},
    async text(sel){return page.evaluate((s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;},sel);},   // the FULL text (rect() keeps 80 chars)
    async shot(name,o={}){fs.mkdirSync(SHOTS,{recursive:true});const p=path.join(SHOTS,name+'.png');await page.screenshot(Object.assign({path:p},o));return p;},
    // open the Preview gallery from Home and run one card by its id token (e.g. 'k10'), holding for `hold` ms
    // id may be an item id ('k10'; the FIRST card with that id), a card number (4 -> the 4th card) or a RegExp on the card title
    async card(id,hold){await b.home();
      // #548 item (162), jobs/preview-gallery-button-gone-after-running-a-card-2026-11-03: Home hides its dev row (and so the
      // Preview gallery button) while a gallery instruction bar is up - kept by the orchestrator's ruling on item (120), bounded by
      // the bar's own timer - so a second b.card() right after a first one timed out waiting for a button the app had hidden on
      // purpose. Wait the bar out first (a state card's hold is at most ~13s); a held manual bar is hidden with its own control.
      {const hide=page.locator('[data-ct="rec-cap-done"]');if(await hide.count().catch(()=>0)){await hide.first().click().catch(()=>{});await page.waitForTimeout(200);}
       await page.waitForFunction(()=>!document.querySelector('[data-ct="rec-cap"]'),null,{timeout:20000}).catch(()=>{});}
      const gb=page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await page.waitForTimeout(400);
      // ── THE NUMERIC BRANCH IS SCOPED TO THE STATE CARDS, BECAUSE THE GALLERY RENDERS TWO LISTS THAT BOTH
      // NUMBER FROM ONE [#544 item (35); jobs/b-card-ordinal-is-ambiguous-now-that-the-gallery-has-two-lists-
      // numbering-from-1-2026-10-01, P1, filed by antagonist A of #451 BEFORE that build's push, as a latent
      // fault that build had just created].
      // #451 split one gallery list into two. Kunal's ask queue (SC) renders FIRST in DOM order as
      // `1 · PHONE ·`, `2 · KEV ·`, and the state cards (TS) follow as `1 · k10 ·` through `8 · y3 ·`. So
      // `^N · ` plus `.first()` resolves to the ASK card for any N the queue has reached, and the ask queue is
      // DESIGNED to grow and shrink - that is the whole point of #451. The moment the queue reaches three
      // cards, b.card(3) stops reaching the k11 demo-end fixture and silently drives an ask card instead:
      // 11-lesson and 35-width-containment, which are the numeric callers, would measure the wrong screen.
      // WHY THE COUNT GUARD IS NOT THE ANSWER, which is the sharp half of the job: gate 15's EXPECTED_N reds
      // first, but it reds on the COUNT and not on the collision - so the natural fix is to bump EXPECTED_N
      // and send two gates to the wrong screen with NO assertion naming why. That is #451's own worst mistake
      // ("what I had removed was the ROUTE IN, not a duplicate assertion") repeated one turn later.
      // NOT RENUMBERED, AND THAT IS THE OPENING'S OWN INSTRUCTION: the job offers 'scope the numeric branch,
      // or renumber TS from 11', and renumbering means editing chess.jsx. This is the selector fix.
      // ONLY THE NUMERIC BRANCH MOVES. The id-token branch already matches `^\d+ · <id> · `, which is
      // unambiguous across both lists, and a RegExp is the caller's own business.
      const numeric=(typeof id==='number');
      const re=id instanceof RegExp?id:(numeric?new RegExp('^'+id+' · '):new RegExp('^\\d+ · '+String(id).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+' · '));
      const c=(numeric?page.locator('button[data-ct="state-card"]'):page.locator('button')).filter({hasText:re}).first();
      await c.waitFor({state:'visible',timeout:8000});await c.click();await page.waitForTimeout(hold==null?1500:hold);},
    /* #547 item (173): the gallery's close control, keyed on its OWN identity (aria-label, added at #547 item (174)) and not on
       its glyph, because the held instruction bar's Hide control is the same glyph and .last() was right only by DOM order.
       Bundles older than (174) carry no label, so the glyph's last match stays as their fallback. */
    async galleryClose(){const byId=page.locator('button[aria-label="Close the preview gallery"]');if(await byId.count())return byId.first();return page.locator('button',{hasText:/^\u2715$/}).last();},
    async cardTitles(){await b.home();const gb=page.locator('button[title="Preview gallery (dev)"]');await gb.click();await page.waitForTimeout(400);const t=await page.evaluate(()=>[...document.querySelectorAll('button')].map(x=>(x.innerText||'').split('\n')[0]).filter(x=>/^\d+ · /.test(x)));await (await b.galleryClose()).click();return t;},
    /* #451: cardTitles() returns EVERY card in the gallery, which since #451 is Kunal's ask queue PLUS the eight
       fixed states the harness drives (chess.jsx, const TS). Gate 14 wants the whole list - it checks the US-R
       journey card exists - so cardTitles() is unchanged. askTitles() is the QUEUE only, for the gate that pins
       what Kunal is actually being asked for. Scoped by data-ct because the two lists are deliberately
       indistinguishable by title: five gates locate the state cards by their original labels and relabelling them
       would break those gates silently. */
    async askTitles(){await b.home();const gb=page.locator('button[title="Preview gallery (dev)"]');await gb.click();await page.waitForTimeout(400);const t=await page.evaluate(()=>[...document.querySelectorAll('button[data-ct="ask-card"]')].map(x=>(x.innerText||'').split('\n')[0]));await (await b.galleryClose()).click();return t;},
    async close(){try{await browser.close();}catch(e){}}
  };
  return b;
}
let _fails=0,_pass=0;
// ── COVERAGE: WHAT THIS GATE WAS HANDED, ONE LINE PER GATE [#550 helper A; jobs/entry-two-the-coverage-ratchet-2026-10-10
// theFIX part (1), THE PILOT PART ONLY]. Every launch() records the geometry it was given (a GEOS name, or inline:WxH for an
// inline {w,h}) and its configuration (each option that changes what the page is: engineFail, dev:off, pro, realScale, network,
// screen, and the KEYS - never the values - of opts.store; `default` when none), and done() prints them as one line,
// `COVERAGE <label> geos=<a,b> configs=<c,d>`, before the pass/fail line. `-` means the gate launched no browser through this
// harness, which is reported, never credited as covering anything. SINCE #554: gates/coverage-ratchet.js reads the line against
// gates/coverage-pins.tsv (B2, parts (3)(4)), and launch() refuses an inline {w,h} (B3, part (2)), so every geometry token is a GEOS
// name; the inline:WxH form below is reachable no more and stays only so an old register token still reads. `states=` is not
// recorded. Controlled by gates/gates.sh --selftest COV1-COV8.
const _cov={geos:[],configs:[]};
function coverageRecord(opts,geo){
  const g=typeof opts.geo==='object'?'inline:'+geo.w+'x'+geo.h:String(opts.geo);
  const c=[];
  if(opts.engineFail)c.push('engineFail='+opts.engineFail);
  if(opts.dev===false)c.push('dev=off');
  if(opts.pro)c.push('pro');
  if(opts.realScale)c.push('realScale='+opts.realScale);
  if(opts.network)c.push('network');
  if(opts.screen)c.push('screen='+opts.screen.w+'x'+opts.screen.h);
  if(opts.realInsets)c.push('realInsets='+opts.realInsets);
  const sk=Object.keys(opts.store||{}).sort();if(sk.length)c.push('store='+sk.join('+'));
  const cs=c.length?c.join('+'):'default';
  if(!_cov.geos.includes(g))_cov.geos.push(g);
  if(!_cov.configs.includes(cs))_cov.configs.push(cs);
}
function coverageLine(label){return 'COVERAGE '+(label||'GATE')+' geos='+(_cov.geos.join(',')||'-')+' configs='+(_cov.configs.join(',')||'-');}
// ── THE GAME-OVER COMPOSITION RULE [#550 helper A; jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30, theFix's
// harness half]. The play chrome at game over is decided by a predicate with a GAME-keyed and a PLY-keyed half (the pre-#473
// `(isOver||playEnd)`), and a gate that ends a game and reads only at the terminal ply exercises one half: at the terminal ply
// the previewed position IS the final one, so either form gives the same verdict, and on a resignation `playEnd` is true at
// every ply, so the ply term is never operative there either. The job's rule, as the harness enforces it:
//   (a) EVERY game-over reading is taken TWICE OR MORE - at the terminal ply and `steps` plies back - and again after stepping
//       forward to the terminal ply. gameOverArms() does the stepping itself, so a gate cannot take the terminal reading alone
//       through it, and it asserts each step in its OWN L.say (the ply moved by exactly one; Forward restored the terminal ply),
//       so a dead Back button reddens by name instead of turning the back readings into terminal readings under another name.
//   (b) A GATE THAT COMPOSES ANY ARM COMPOSES BOTH KINDS OF ENDING: a BOARD ending (checkmate, stalemate - the position is
//       terminal) and a NON-BOARD ending (resign, flag, draw - the game is over and the position is not). done() reddens a gate
//       that used one kind only, because the two reach different terms of the same predicate.
// Usage:  const r=await L.gameOverArms('pp-mate',{ending:'checkmate',steps:2,read:async()=>({ply:..., ...}),
//                                                 back:async()=>tap Back, forward:async()=>tap Forward});
//         r.terminal, r.back[0] (one ply back), r.back[1] (two back), r.forward (terminal again) - assert on them as usual.
// read() must return an object with a numeric `ply` (the PREVIEWED ply); everything else in it is the gate's.
// done() prints `GAMEOVER <label> board=<arms> nonboard=<arms>` before the COVERAGE line, only when an arm was composed.
// WHAT THIS DOES NOT DO, said rather than implied: it cannot see a game-over assertion made WITHOUT it, so gates 10, 16 and 65
// and the older arms of gate 46 are not held to it, and nothing refuses a new gate that ends a game and never calls it. That
// detection (a gate that reaches a game-over state through gates/drive/play.js without composing an arm) is the next part.
// Controlled by gates/gates.sh --selftest GO1-GO5.
const GO_KIND={checkmate:'board',stalemate:'board',resign:'nonboard',flag:'nonboard',draw:'nonboard'};
const _go={board:[],nonboard:[]};
async function gameOverArms(label,o){
  o=o||{};const kind=GO_KIND[o.ending];
  if(!kind)throw new Error('L.gameOverArms('+label+'): ending must be one of '+Object.keys(GO_KIND).join(', ')+' - got '+o.ending);
  for(const k of ['read','back','forward'])if(typeof o[k]!=='function')throw new Error('L.gameOverArms('+label+'): '+k+' must be a function');
  const steps=o.steps==null?1:o.steps;
  if(!(Number.isInteger(steps)&&steps>=1))throw new Error('L.gameOverArms('+label+'): steps must be an integer >= 1');
  _go[kind].push(label);
  const terminal=await o.read();
  const tp=terminal&&terminal.ply;
  say(typeof tp==='number'&&tp>=steps,'GAME-OVER ARM '+label+' ('+o.ending+'): DENOMINATOR - the terminal reading names its ply ('+tp+') and the game has at least '+steps+' to step back through',{ply:tp,steps});
  const back=[];let prev=tp;
  for(let i=1;i<=steps;i++){
    await o.back();const r=await o.read();back.push(r);
    const p=r&&r.ply;
    say(typeof prev==='number'&&p===prev-1,'GAME-OVER ARM '+label+' ('+o.ending+'): Back step '+i+' really moved the previewed ply ('+prev+' -> '+p+') - if this is the red line, back['+(i-1)+'] is a reading of the wrong ply and says nothing',{before:prev,after:p});
    prev=p;
  }
  for(let i=1;i<=steps;i++)await o.forward();
  const forward=await o.read();
  say(!!forward&&forward.ply===tp,'GAME-OVER ARM '+label+' ('+o.ending+'): Forward x'+steps+' restored the terminal ply ('+(forward&&forward.ply)+' vs '+tp+')',{terminal:tp,forward:forward&&forward.ply});
  return {terminal,back,forward};
}
function gameOverLine(label){return 'GAMEOVER '+(label||'GATE')+' board='+(_go.board.join(',')||'-')+' nonboard='+(_go.nonboard.join(',')||'-');}
function gameOverVerdict(){ // called by done(): the (b) half of the rule
  const nb=_go.board.length,nn=_go.nonboard.length;
  if(!nb&&!nn)return;
  console.log(gameOverLine(_doneLabel));
  if(!nb||!nn)say(false,'HARNESS GAME-OVER COMPOSITION: this gate composed game-over arms on a '+(nb?'BOARD':'NON-BOARD')+' ending only ('+(nb?_go.board:_go.nonboard).join(',')+'); the rule (jobs/no-gate-mates-a-game-and-then-steps-the-ply-2026-09-30) is that a gate composing any arm composes both a board ending (checkmate/stalemate) and a non-board one (resign/flag/draw), because they reach different terms of the same predicate');
}
let _doneLabel='GATE';
// EVERY GATE IS OBSERVED, NOT ONLY THE ONES THAT CALL done() [#546, item (86); jobs/the-premise-checks-read-the-gates-source-
// instead-of-asking-them-to-declare-their-inputs-2026-10-07, whatIsLeft (2)]. gates.sh now preloads this file into every
// gate with `node -r`, so the fs recorder above is live from the first byte even in a gate that never requires it (68, 72,
// 75 and 79 on the tree of #546). A gate that never reaches done() gets its inputs line printed here on exit instead, so
// every section of a suite log carries one - and gates.sh reddens a section that does not.
// AND A GATE THAT ASSERTED AND THEN STOPPED IS RED [#546, antagonist A's veto V1]. serve()'s child is unref'd since item (65),
// so a gate whose work stalls on a promise that never settles no longer hangs to gates.sh's `timeout 900` - node simply
// exits 0, and the line above would then hand gates.sh the one 'inputs observed' line its RED test looks for. A stopped gate
// read green. So when L.say ran and done() never did, this hook prints a FAIL and sets the exit code: the assertions after
// the stall never ran, and that is reported, never credited. Gates that never call L.say (68, 72, 75, 79) are unaffected.
let _doneRan=false;
process.on('exit',(code)=>{if(!_doneRan&&(_pass+_fails)>0){process.stdout.write('FAIL HARNESS: this gate ran '+(_pass+_fails)+' assertion(s) and exited (code '+code+') without reaching done() - every assertion after the point it stopped never ran\n');_fails++;if(!code)process.exitCode=1;}});
process.on('exit',()=>{if(_doneRan||process.env.CT_OBSERVE_EXIT!=='1')return;try{const ins=observedInputs();process.stdout.write('     inputs observed ('+ins.length+' repository files read through fs or require): '+ins.join(' ')+'\n');}catch(e){}});
function say(ok,msg,detail){const line=(ok?'PASS ':'FAIL ')+msg+(detail!==undefined?'  ['+(typeof detail==='string'?detail:JSON.stringify(detail))+']':'');console.log(line);if(ok)_pass++;else _fails++;return ok;}
function note(msg){console.log('     '+msg);}
/* A TEST THAT ASKED NOTHING DOES NOT END GREEN [#557 QA49, batch 18, B17; found by B16 in QA50]: a switch with a value the test does not know (CT_U_GEOS=kunal716) left the list it walks empty, and the run ended
   "0 pass, 0 fail" with exit 0 - gates 120, 121, 172, 196 and 344, seen on 24 Dec 2026, each without opening a browser. gates.sh calls such a section red; a single run, a pairs run and a seat at its
   desk had only the exit code. For the tests of gates/regress alone: the reports beside the suite (gates/measure-*.js) end through here too, and asking nothing is what they do. */
const askedNothing=()=>!_pass&&!_fails&&/[\\/]gates[\\/]regress[\\/][^\\/]+$/.test((require.main&&require.main.filename)||'');
function done(label){_doneRan=true;const ins=observedInputs();console.log('     inputs observed ('+ins.length+' repository files read through fs or require): '+ins.join(' '));if(process.env.CT_INPUTS_OUT){try{require('fs').writeFileSync(process.env.CT_INPUTS_OUT,ins.join('\n')+'\n');}catch(e){}}_doneLabel=label||'GATE';gameOverVerdict();console.log(coverageLine(label));const none=askedNothing();if(none)console.log('NOTHING WAS ASKED: this run of the test made no check, so it says nothing of the app - a switch with a value the test does not know?');console.log((label||'GATE')+': '+_pass+' pass, '+_fails+' fail');if(_srv)_srv.close();process.exit(_fails||none?1:0);}
async function run(fn,label){try{await fn();}catch(e){say(false,'harness threw: '+(e&&e.stack?e.stack.split('\n').slice(0,3).join(' | '):e));}done(label);}
/* THE TEN GRADES, IN DISPLAY ORDER - THE ONE HAND-TYPED COPY IN THE HARNESS [#548, item (20);
   jobs/grade-ladder-has-five-independent-copies]. Five gates each carried their own literal of this list (gates 19, 20, 26,
   33, 66: eight copies), so freezing the denominator meant editing it in eight places and missing one was silent. It is
   deliberately NOT read from chess.jsx's GRADE_LADDER: a list the gates read from the thing under test cannot see a grade go
   missing (the title of the job: deleting the tenth summary row left 35 of 36 suites green). It is an external expectation a
   human edits, and every gate that walks the ladder imports it from here. Frozen so a gate cannot mutate it for the next.
   NO COPY STAYS OUTSIDE since #549 item (1): gate 19's chip scan receives this list as a page.evaluate argument, and gate 67's
   ALL_GRADES is [...GRADES]. */
const GRADES=Object.freeze(['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Miss','Mistake','Blunder']);
// INK_RECT [#548 item (144); jobs/row-fit-needs-a-glyph-rect-instrument-2026-09-29 is the specification]: the GLYPH's own rect, not
// the box it sits in. A control's box on a flex-fill row is set by the row, so asserting the box against the row cannot fail; the ink
// is the union of the client rects of the element's own text nodes (Range.getClientRects) and of the painted shapes inside any SVG
// (getClientRects of path/line/circle/ellipse/rect/polyline/polygon/text). It is a FUNCTION SOURCE so it runs in the page:
//   const r=await b.page.evaluate(new Function('el','return ('+L.INK_RECT+')(el)'), handle)   or embed it in an evaluate string.
// Returns {l,t,r,b,w,h,n} in CSS px, or null when nothing is painted. n is the number of rects unioned, so a caller can refuse n=0.
const INK_RECT=`function(el){let l=Infinity,t=Infinity,r=-Infinity,bt=-Infinity,n=0;const add=(q)=>{if(q.width<0.01&&q.height<0.01)return;l=Math.min(l,q.left);t=Math.min(t,q.top);r=Math.max(r,q.right);bt=Math.max(bt,q.bottom);n++;};
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let tn;while((tn=w.nextNode())){if(!tn.nodeValue.trim())continue;const rg=document.createRange();rg.selectNodeContents(tn);for(const q of rg.getClientRects())add(q);}
  const _sw=(k)=>{try{const cs=getComputedStyle(k);if(!cs.stroke||cs.stroke==='none')return 0;const w=parseFloat(cs.strokeWidth)||0;if(!(w>0))return 0;const m=k.getScreenCTM();const sc=m?Math.hypot(m.a,m.b):1;return w*sc/2;}catch(e){return 0;}};   /* #550 antagonist A round 2 (P1): a STROKED shape paints half its stroke width past its outline, and getClientRects reads the outline only - so a stroked circle read 2px shorter than it paints and an icon sized to the stroke-less reading was the tallest on screen */
  for(const k of el.querySelectorAll('svg path,svg line,svg circle,svg ellipse,svg rect,svg polyline,svg polygon,svg text')){const h=_sw(k);for(const q of k.getClientRects())add(h?{left:q.left-h,top:q.top-h,right:q.right+h,bottom:q.bottom+h,width:q.width+2*h,height:q.height+2*h}:q);}
  return n?{l,t,r,b:bt,w:r-l,h:bt-t,n}:null;}`;
// #549 item (31): THE IMPORTED-ACCOUNT GAMES LIVE IN INDEXEDDB NOW (database 'ct', object store 'acctgames', one
// record per account id), migrated out of localStorage['ct_acctgames'] on launch. A gate that reads the store reads
// it HERE, so it reads what the app holds: {map:{id:rows}, from:'idb'|'ls'|'both'|'none', idb:<the IndexedDB map or
// null>, ls:<the localStorage map or null>, migrated:<ct_acctgames_migrated or null>}. `map` is the union, IndexedDB
// rows first - the same precedence the app's own load gives a store found in both places. Seeding is unchanged: put
// ct_acctgames in `store` and the app migrates it on load, which is itself the path a returning player takes.
// Never throws; a store it cannot open reads as idb:null, which is NOT the same answer as an empty store.
// #553 jobs/widen-the-input-space part (b): THE REVIEW THE APP JUST BUILT, read through its one seam (window.__ctReview, chess.jsx,
// #549 item (55)) so a per-ply property over a real review costs one page.evaluate per game instead of one tap per ply. Returns a JSON
// copy {plies, positions, analysis, summary, openingName, meta, startFen, plyBase, engine:{path}}, or null when the seam is absent or holds no analysis - and
// null is NOT an empty review: a caller asserts it is not null before asserting anything over it (gate 239 TC-R420 PRECONDITION).
async function readReview(page){
  return page.evaluate(()=>{const v=window.__ctReview;if(!v||!Array.isArray(v.analysis)||!Array.isArray(v.plies))return null;
    try{return JSON.parse(JSON.stringify({plies:v.plies,positions:v.positions||null,analysis:v.analysis,summary:v.summary||null,openingName:v.openingName||null,meta:v.meta||null,startFen:v.startFen||null,plyBase:v.plyBase||0,engine:v.engine?{path:v.engine.path||null}:null}));}
    catch(e){return {unreadable:String(e).slice(0,200)};}});
}
async function acctGames(page){
  return page.evaluate(()=>new Promise(res=>{
    let ls=null;try{const v=localStorage.getItem('ct_acctgames');if(v!=null)ls=JSON.parse(v)||{};}catch(e){ls=null;}
    const migrated=(()=>{try{return localStorage.getItem('ct_acctgames_migrated');}catch(e){return null;}})();
    const fin=(idb)=>{const map={};
      [idb||{},ls||{}].forEach(M=>Object.keys(M).forEach(id=>{const seen=new Set((map[id]||[]).map(g=>(g.src||'')+':'+(g.date||0)+':'+(g.white||'')+':'+(g.black||'')));
        map[id]=(map[id]||[]).concat((M[id]||[]).filter(g=>!seen.has((g.src||'')+':'+(g.date||0)+':'+(g.white||'')+':'+(g.black||''))));}));
      res({map,idb,ls,migrated,from:idb&&ls?'both':idb?'idb':ls?'ls':'none'});};
    try{
      if(typeof indexedDB==='undefined'){fin(null);return;}
      const t=setTimeout(()=>fin(null),4000);
      const rq=indexedDB.open('ct');
      // Opening a database that does not exist would CREATE it empty, at version 1 with no store - and the app's own
      // open at version 1 would then never run its upgrade. So a missing database is aborted here and read as empty.
      let absent=false;
      rq.onupgradeneeded=()=>{absent=true;try{rq.transaction.abort();}catch(e){}};
      rq.onerror=()=>{clearTimeout(t);fin(absent?{}:null);};
      rq.onsuccess=()=>{const db=rq.result;
        if(!db.objectStoreNames.contains('acctgames')){clearTimeout(t);db.close();fin({});return;}
        const tx=db.transaction('acctgames','readonly'),out={};const c=tx.objectStore('acctgames').openCursor();
        c.onsuccess=()=>{const k=c.result;if(k){out[String(k.key)]=k.value||[];k.continue();}};
        tx.oncomplete=()=>{clearTimeout(t);db.close();fin(out);};tx.onerror=()=>{clearTimeout(t);db.close();fin(null);};};
    }catch(e){fin(null);}
  }));
}
// HIS PHONE IN THE HOME SCREEN APP, AS IT REALLY LAYS OUT [batch 14]: iOS reports a 375x761 LAYOUT viewport on the 375x812 screen,
// index.html's shell (ct_fullh stands in for navigator.standalone, which Chromium never sets) sizes html and body to the 812 it
// paints (window.__ctFullH), and env() reports the insets 51 above and 31 below. kunal761 (375x761 with ct_safe) is none of those
// three. Spread it into a launch through L.geoOpts, which names its geometry (w375h761; launch() refuses the inline object, #554 item 111):
// L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{store:Object.assign({},L.HOME_SCREEN_APP.store,mine)}))).
// geoIs(geo,w,h) [#553 B3, jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]: is this
// GEOS KEY the geometry of that width and height? Gates branch on a geometry by its PROPERTIES, not its name (the r19 audit's A4 arms),
// so a renamed key cannot silently make a branch unreachable. Every GEOS entry has its own w x h (geoIs-selftest in
// gates/audit/r19-phone-geometry.sh checks it), so geoIs(k,320,568) is true exactly when k is the key the old k==='se' named; a value that
// is not a key string (an object, 'land', undefined) is false, as the old string comparison was.
/* #554 B3, item 111 part (2) (jobs/entry-two-the-coverage-ratchet-2026-10-10, theFIX (2) and control (d)): THE GEOS NAMES ARE THE ONLY
   GEOMETRY VOCABULARY. launch() refuses an inline {w,h} (see its first lines), so a gate names its geometry: a GEOS key, or
   L.geoKey({w,h,safe}), which resolves an object to THE key with the same w, h and safe (and screen, if the object carries one) and
   THROWS when GEOS has none - a new size is added to GEOS, with its why, before any gate can launch at it. L.geoOpts(opts) is the same
   for a whole launch-options object (gates that build one with Object.assign, and L.HOME_SCREEN_APP). A resolved launch is the same
   launch: launch() reads only w, h and safe off a geometry (a label is never read), and the key has exactly those. What changes is
   the COVERAGE token, inline:WxH -> the key, and gates/coverage-ratchet.js counts a key of that w x h as covering an inline:WxH pin. */
function geoKey(geo){if(geo==null||typeof geo==='string')return geo;
  const k=geoKeyOf(geo);if(typeof k==='string')return k;
  throw new Error('L.geoKey: no GEOS key is '+(geo&&geo.w)+'x'+(geo&&geo.h)+(geo&&geo.safe?' with ct_safe '+geo.safe:'')+' - add it to GEOS in gates/lib.js (with a one-line why) and launch at its name; launch() takes no inline {w,h} [#554 item 111]');}
function geoOpts(opts){return Object.assign({},opts,{geo:geoKey(opts&&opts.geo)});}
function geoKeyOf(geo){if(geo==null||typeof geo==='string')return geo;if(typeof geo!=='object')return geo;
  const sc=(a,b)=>(!a&&!b)||(!!a&&!!b&&a.w===b.w&&a.h===b.h);
  for(const k of Object.keys(GEOS)){const g=GEOS[k];if(g.w===geo.w&&g.h===geo.h&&(g.safe||'')===(geo.safe||'')&&sc(g.screen,geo.screen))return k;}
  return geo;}
const geoIs=(geo,w,h)=>{if(typeof geo!=='string'||!Object.prototype.hasOwnProperty.call(GEOS,geo))return false;const g=GEOS[geo];return g.w===w&&g.h===h;};
const HOME_SCREEN_APP={geo:{w:375,h:761,safe:'',label:'375x812 Home Screen app: 761 layout viewport, the 812 shell, real insets 51/31'},screen:{w:375,h:812},realInsets:'51,31',store:{ct_fullh:'1'}};
module.exports={geoKey,geoOpts,geoKeyOf,geoIs,HOME_SCREEN_APP,coverageRecord,coverageLine,gameOverArms,gameOverLine,launch,serve,say,note,done,run,GEOS,TA7,ANDROID,FOLD,SMALLTAB,ROOT,SHOTS,NET_NOISE,observedInputs,GRADES,INK_RECT,acctGames,readReview};
