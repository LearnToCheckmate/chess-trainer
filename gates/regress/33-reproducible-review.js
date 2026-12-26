// regress/33-reproducible-review.js  THE ONLY GUARD ON THE STUCK-WORKER TIMEOUT. Rebuilt from repro373.js, which
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: 375x730 (kunal730, where it was written): it is the guard on the stuck-worker timeout, an engine property the screen size does not change.
// CONTROL-RECORD: f77b636 2026-11-03 total=24 red=1 scope=trial:3853c4cf2a59 how=#547 control run j102nc: a bundle carrying a double-escaped \\uXXXX string - TC-SUITE-366 red [#547 close-out, ratchet]
// CONTROL-RECORD: 95094b0 2026-11-07 total=24 red=1 scope=trial:37813a0d7b03 how=#549 (30): the pool's silence ceiling at 4 s - the stuck-worker timeout assertion red (4000 ms); harness stopped after the source block
// CONTROL-RECORD: 95094b0 2026-11-07 total=24 red=1 scope=trial:0dc15b092637 how=#549 (30): depth 14 in the no-pool loop - the single-worker depth-16 assertion red; harness stopped after the source block
// CONTROL-RECORD: 66491a6e 2026-11-26 total=26 red=1 scope=trial:8d7b8a13c621 how=#553 B2, the re-keyed pool locator (block-bodied interval since 1f873e84): fba9427d's tree with the pool's silence ceiling at 4000 - the stuck-worker timeout line red (4000 ms); the tree itself (41ef17a7fd22) 26/0
// CONTROL-RECORD: 66491a6e 2026-11-26 total=26 red=1 scope=trial:435546fb765d how=#553 B2, the re-keyed pool locator: fba9427d's tree with DCAP 14 - the pool depth-16 line red (14)
// CONTROL-RECORD: 66491a6e 2026-11-26 total=26 red=1 scope=trial:7d7aca217ca1 how=#553 B2, the single-worker calls found by the review's own _fen and MT: fba9427d's tree with the no-pool loop at depth 14 - the single-worker depth-16 line red; 1f873e84^ (d1f33d4aa388) 26/0 where the old locator read 23/1 on explainLine's ly/hy(lt(n),l,1,1)
// CONTROL-RECORD: d76455f2 2026-12-03 total=26 red=3 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - the three 10.Nxb5 verdict lines red (no move line at ply 19); the re-key 26/0 on 47c224e35e5c
// CONTROL-RECORD: 8497634c 2026-12-08 total=32 red=3 scope=trial:86e9c640293b how=#555 B1 (jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21) run D on engineFail 'pool': a trial bundle of the #555 tree (src 5f2842350804) whose sfEval1 fallback searches depth 6 instead of 16 (the pool untouched) - red: the static single-worker depth-16 line, and run D's verdict-count line (Great 4,0 -> 2,0, Best 4,3 -> 6,6) and accuracy line (86.0/82.9 against 89.7/79.8); runs A, B, C, the ROUTE line and 10.Nxb5 green. The unmutated tree reads 32/0 (base bundle b27a22462f41)
// CONTROL-RECORD: fe25c184 2026-12-10 total=32 red=3 scope=trial:3fdb222fbf7f how=#555 B2 job 51 re-key (the pool depth is the identifier REV_DCAP in the bundle): the head tree with REV_DCAP 14 - the pool depth line reads 14 through the identifier, and the two fallback-agreement lines; the head trial 28932855fbdc 32/0 and the tree before (trial 28d9d436296b, a literal 16 at the site) 32/0
// CONTROL-RECORD: 0b642105 2026-12-26 total=33 red=3 scope=trial:93630caa9696 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--33.json, break the-review-searches-to-depth-14: the review's search depth is 14, not 16: at 14 the engine prefers 15...Nxd7 in the Opera game, never sees the mate, and the famous move is mislabelled - red: "the pool searches to depth 16 (14). At 14 the engine prefers 15...Nxd7, never...", "the review on the sfEval1 fallback (analysis worker, pool dead) returns the...", "the sfEval1 fallback agrees with the pool run on accuracy within 1.0 point..."; each of them passes on the code as it stands (33 of 33 in the checks' own run, q)
// lived in a sandbox that no longer exists and was never in git.
//
// What it protects, in the retiring build chat's own words: the review's stuck-worker timeout was
// `Math.max(4000, movetime*8)`, and at 4 seconds it was cutting real searches short and STORING A SHALLOW
// DEPTH-14 OPINION AS THE ANSWER. That is what made a move that walks into mate read as "Great", and what made
// the same game score 84.6% on one run and 58.4% on the next. It is 20 seconds now. If anyone lowers it again,
// verdicts rot silently and nothing else in this suite notices, because every other gate reviews a game once and
// believes whatever comes back.
//
// The method has to be two FRESH contexts, sequentially, with localStorage cleared: the eval cache (ct_evalcache)
// would otherwise hand the second run the first run's answers and the gate would pass on a broken engine.
//   - the two accuracy figures agree within 1.0 point
//   - the verdict counts are identical, category by category
//   - the two run times are within 12 s of each other
// About two minutes. Run at his real 375x730.
//
// NEGATIVE CONTROL, RUN 2026-09-13, AND WHAT IT CHANGED. BUILD-CONTEXT asks every suite to prove it still fails
// against a deliberately broken build. A bundle was built with the guard put back to 4 s and this gate was run
// against it: IT PASSED, 8 of 8. The behavioural half cannot see the regression on this machine, because a whole
// 33-ply review finishes here in 9 to 10 seconds with a 3-worker pool, so no single search ever approaches even
// the broken 4-second ceiling. The bug bit on a slower device. Two conclusions were drawn rather than one:
//   1. the reproducibility assertions stay - they are the right shape and would catch non-determinism from any
//      cause - but they must not be described as protecting the timeout, because they measurably do not;
//   2. the constant itself is guarded DIRECTLY, in the BUNDLE UNDER TEST rather than in the source, since the
//      bundle is what ships. That check fails against the broken bundle, which is what makes this gate honest.
//
// #377, AND WHAT THIS GATE CAUGHT BY GOING RED ON ITS OWN AUTHOR'S FIX. Two more faults were found through this
// gate, in this order. First, by reading the source: #375 only ever fixed the POOL path. The review falls back to
// sfEval1 whenever the pool has one worker (hardwareConcurrency 2 or 3, or ct_pool=1), and that fallback was
// still 'go movetime' behind a 4 s guard - the exact pair #375 was written to remove. This gate could not have
// seen it, because it forced ct_pool=3 for both of its runs: it exercised the fixed path twice. It runs a third
// review at ct_pool=1 now.
// Second, that third run then FAILED against the fix, and it was right to. Putting both paths on depth 16 was not
// enough, because what differed was the transposition TABLE and not the search: the table was cleared only at
// each worker's block start, and block boundaries fall wherever (positions)/(workers) puts them, so a position's
// depth-16 score was a function of the DEVICE. Three workers and one worker returned Best 5,5 vs 7,6 and Black
// 57.7 vs 58.8 on the same build. The app now clears the table on a fixed cadence tied to the position index and
// aligns the blocks to it. The lesson worth keeping: the assertion that looked too strong was the true one, and
// weakening it to match the code would have buried a real defect.
'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #555 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: they compare review numbers across runs; its run at ct_pool=1 is still the pool with one block (gates/lib.js), not the single-worker fallback.
const fs=require('fs'),path=require('path');
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const PGN='[Event "Opera Game"] [White "Morphy"] [Black "Duke Karl / Count Isouard"] [WhiteElo "2600"] [BlackElo "1800"] [Result "1-0"] 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
// TEN, IN LADDER ORDER [#545, item (74); jobs/repro-gate-reads-nine-of-ten-grades]. Excellent was missing, so the only
// comparison in the suite that checks two engine paths agree never compared it, and the anti-vacuity line below said
// "all 9 verdict counts were read" because CATS was both the thing counted and the number it was compared to. The
// guard that a stale list makes RED is `present` below: the grade rows the summary actually prints, found by shape
// (a label line followed by two whole-number lines) and never by this list.
const CATS=[...L.GRADES];

// One review from a clean slate. Returns {ms, accuracy:[w,b], counts:{cat:[w,b]}, verdict19}.
async function reviewOnce(geo,tag,pool,fail){
  const b=await L.launch(L.geoOpts(Object.assign({geo,name:'repro-'+tag,store:{ct_pool:String(pool||3)}},fail?{engineFail:fail}:{})));
  await b.open();
  await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');}catch(e){}});
  await b.open();                                   // reload so the app starts with no cached review
  await b.tile('Review');
  await b.page.locator('textarea').first().fill(PGN);
  const t0=Date.now();
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:200});
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});
  const ms=Date.now()-t0;
  await b.settle(700);
  const txt=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-summary"]');return s?(s.innerText||'').replace(/ /g,' '):'';});
  // accuracy: the two percentages on the accuracy row, in board order (White then Black)
  const acc=(txt.match(/(\d{1,3}(?:\.\d)?)\s*%/g)||[]).slice(0,2).map(x=>parseFloat(x));
  // counts: the summary prints the label on its own line and the two numbers on the next two lines, so read it
  // line by line with EXACT label matching ("Miss" must not match inside "Mistake"). A regex across newlines is
  // what made the first version of this gate report "0 of 9 categories" and then pass its own comparison on an
  // empty list - a green that asserted nothing, which is the exact failure this suite exists to prevent.
  const rows=txt.split('\n').map(x=>x.trim());
  const counts={};
  for(const c of CATS){
    const i=rows.indexOf(c);
    const w=i>=0?parseInt(rows[i+1],10):NaN, b2=i>=0?parseInt(rows[i+2],10):NaN;
    counts[c]=(Number.isInteger(w)&&Number.isInteger(b2))?[w,b2]:null;
  }
  const present=[];for(let i=0;i+2<rows.length;i++){if(/^[A-Za-z]+$/.test(rows[i])&&/^\d+$/.test(rows[i+1])&&/^\d+$/.test(rows[i+2]))present.push(rows[i]);}
  // the verdict on 10.Nxb5!! (ply 19), the move the shallow-search bug mislabelled
  await b.tapText(/^Start review/,{wait:900});
  await require('../drive/review').navTap(b,'First move').catch(()=>{});   /* #550 a21: in the more sheet in the streamlined review */
  await b.settle(400);
  for(let i=0;i<19;i++){await b.page.locator('[aria-label="Next move"]').first().click({timeout:5000});await b.page.waitForTimeout(130);}
  await b.settle(700);
  await gsOpen(require('../drive/review'),b);   /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19); opened at ply 19, whose verdict is read from the move line */
  const ml=await b.rect('[data-ct="rev-move-line"]');
  const errs=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  const ef=fail?await b.engineFail():null;const pth=await b.page.evaluate(()=>{const rv=window.__ctReview;return rv&&rv.engine&&rv.engine.path;}).catch(()=>null);
  await b.close();
  return {ef,pth,present,ms,acc,counts,ply19:(ml&&ml.text||'').replace(/\s+/g,' ').trim(),errs};
}

L.run(async()=>{
  // The direct guard, first, because it is instant and it is the one that catches an edit to the constant.
  // esbuild minifies 20000 to 2e4, so match either spelling and read the number back.
  // THREE sites share the shape Math.max(N, movetime*8) and only ONE of them is the review pool's. The other two
  // guard the single analysis worker, whose searches are bounded by `go movetime`, so 8x movetime is a sane
  // ceiling there and 4 s is correct. The pool's search is bounded by DEPTH, so its duration is unbounded and 4 s
  // truncated it. Matching the first occurrence in file order reads an analysis site and calls a healthy bundle
  // broken - which is exactly what it did on the first record run. The pool site is the one immediately followed
  // by the depth constant, so both halves of the #375 reproducibility fix are asserted together: if either the
  // timeout or the depth moves, the verdicts rot and this line goes red.
  const bundle=process.env.CT_APP||path.join(L.ROOT,'app.js');
  const src=fs.readFileSync(bundle,'utf8');
  // NO PAINTED STRING IN THE WHOLE BUNDLE IS A LITERAL ESCAPE SEQUENCE [#547, item (154); jobs/the-escape-sequence-sweep-should-be-
  // bundle-wide-not-gallery-only-2026-10-01, TC-SUITE-366]. A \uXXXX written in JSX TEXT position is not an escape, so the
  // compiler keeps the backslash and the bundle carries it as "\\uXXXX" (an escaped backslash); gate 15's M9 found that class
  // on the gallery only. This reads the bundle under test for the double-escaped form, anywhere. It was 1 on 049b41dfb6f1 (the
  // puzzle hint fill's separator, item (102)), fixed in the same commit, so this line lands green and can only go red on a new one.
  {const esc=src.match(/\\\\u[0-9a-fA-F]{4}/g)||[];const ctx=[];let m;const re=/.{0,40}\\\\u[0-9a-fA-F]{4}.{0,20}/g;while((m=re.exec(src))&&ctx.length<5)ctx.push(m[0]);
   L.say(esc.length===0,'TC-SUITE-366 the bundle under test carries NO double-escaped \\\\uXXXX - no string anywhere in the app is painted as its own escape sequence',{count:esc.length,where:ctx});}
  // THE IDENTIFIER CLASS MUST INCLUDE `$`, AND #457 IS THE BUILD THAT PROVED IT. This regex read `\w+` for
  // both minified identifiers, and `\w` is [A-Za-z0-9_] - it does NOT match `$`, which is a perfectly legal
  // JavaScript identifier character that esbuild uses freely. Measured at #457: origin/main's bundle minified
  // the depth variable to `X` and matched, while the SAME SOURCE VALUES in #457's bundle minified it to `$`
  // (`Math.max(2e4,p*8)),$=16;` against main's `Math.max(2e4,p*8)),X=16;`) and the match returned null - so all
  // THREE assertions below went red, reporting `null ms` and `depth null`, on a bundle whose timeout and depth
  // are byte-identical to main's. A null match is not a measurement: it reported a healthy bundle as broken,
  // which is this project's "a bad selector is a reading, not a measurement" rule, and it is a landmine that
  // fires on whichever future build esbuild happens to hand a `$` to. Widened to [\w$]+ - which STRENGTHENS the
  // locator and leaves both value assertions exactly as they were. Controlled both ways at #457: the widened
  // pattern matches main's bundle at guard 2e4 / depth 16 AND #457's at guard 2e4 / depth 16, and the OLD
  // pattern still matches main while failing #457, which is what pins the cause to the identifier class and
  // not to the values.
  // #549 item (30): THE GUARD IS A SILENCE CEILING NOW (jobs/review-accuracy-and-grade-counts-depend-on-machine-load-2026-10-04), so the
  // pool site reads `<q>=Math.max(2e4,<mt>*8),<t>=setInterval(()=>{Date.now()-<last><q>&&<finish>(null,!1)},250),<D>=16` and the old
  // `setTimeout(...,Math.max(2e4,<mt>*8)),<D>=16` shape is gone. The value assertions below are unchanged; that the ceiling is reset by the
  // worker's output (silence, not wall clock) is gate 86's TC-R150, which is behavioural.
  // #553 B2 (jobs/one-of-his-games-never-finishes-its-review-it-stalls-at-move-68-of-103-2026-11-24): RE-KEYED TO THE SHAPE 1f873e84 GAVE IT.
  // The stall fix (sfEvalOn asks 'isready' after 4 s of quiet) made the interval's body a block - `let <q>=Date.now()-<last>;if(<q>><c>)
  // {<finish>(null,!1);return}if(<q>><ping>&&...){...}` - so the expression-body pattern above returned null on a bundle whose ceiling (2e4)
  // and depth (16) are unchanged (suite 1, 3fe2e06d: these lines red at 'null ms' / 'depth null'). NEW ties the ceiling to the comparison
  // that abandons the search: the variable Math.max is assigned to must be the one `<q>` is tested against before `<finish>(null,!1)`.
  // OLD is kept so the CONTROL-RECORD trials above still read. Both are searched over the whole bundle and EXACTLY ONE site must match.
  const OLD=/Math\.max\((\d+(?:e\d+)?)\s*,\s*[\w$]+\*8\)\s*,\s*[\w$]+\s*=\s*setInterval\(\(\)=>\{Date\.now\(\)-[\w$]+>[\w$]+&&[\w$]+\(null,!1\)\},\d+\)\s*,\s*[\w$]+\s*=\s*(\d+)\s*[,;]/g;
  /* #555 B2 (job 51, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22): RE-KEYED FOR THE SHARED
     DEPTH. The pool's depth is now the top-level REV_DCAP (sfEvalOn's DCAP=REV_DCAP, and the search command is written by revGoCmds), so the
     server review reads the same constant; esbuild does not inline it, so the site reads `<D>=<ident>` where it read `<D>=16`. NEW therefore
     takes a number OR an identifier there, an identifier is resolved to its one top-level `<ident>=<number>` in the bundle, and that same
     identifier must be the one the search command adds the level's plies to ('go depth '+(<ident>+...)) - so the depth this reads is the depth
     the pool's workers are actually sent, not a constant beside them. A number at the site (every bundle before #555 B2) reads as before. */
  /* RE-KEYED batch 18 (RV68, seat B6): RV72 put one statement between the guard and the depth - `<slot>.end=()=><finish>(null,!1);`, what poolClose calls to give a search back - so the
     two were no longer one declaration list, and these three lines read 'null ms' and 'depth null' on a bundle whose guard (20 s) and depth (16) are as they were (seen on 24 Dec 2026 on
     b18-int 57d37e2f, before RV68). That one statement may stand there; nothing else may. */
  const NEW=/([\w$]+)=Math\.max\((\d+(?:e\d+)?),[\w$]+\*8\),[\w$]+=setInterval\(\(\)=>\{let ([\w$]+)=Date\.now\(\)-[\w$]+;if\(\3>\1\)\{[\w$]+\(null,!1\);return\}(?:[^{}]|\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\})*\},\d+\)(?:,|;[\w$]+\.end=\(\)=>[\w$]+\(null,!1\);let )[\w$]+=(\d+|[A-Za-z_$][\w$]*)[,;]/g;
  const escId=(x)=>x.replace(/\$/g,'\\$');
  const resolveD=(d)=>{if(/^\d+$/.test(d))return {d,via:null};const defs=[...src.matchAll(new RegExp('[,;{\\s]'+escId(d)+'=(\\d+)[,;]','g'))].map(x=>x[1]);
    const cmd=new RegExp('"go depth "\\+\\('+escId(d)+'\\+').test(src);return {d:(defs.length===1&&cmd)?defs[0]:null,via:{ident:d,defs,cmd}};};
  const sites=[...[...src.matchAll(OLD)].map(x=>({s:x[0],g:x[1],d:x[2]})),...[...src.matchAll(NEW)].map(x=>{const r=resolveD(x[4]);return {s:x[0],g:x[2],d:r.d,via:r.via};})];
  const m=sites.length===1?sites[0]:null;
  const guard=m?Number(m.g):null, depth=(m&&m.d!=null)?Number(m.d):null;
  if(m&&m.via)L.note('the pool depth is the identifier '+m.via.ident+': one top-level definition ('+m.via.defs.join(',')+'), and the search command adds the level to it: '+m.via.cmd);
  L.say(!!m,'the review pool\'s search is identifiable in the bundle under test (its guard followed by its depth; '+sites.length+' site(s), exactly 1 wanted)',m?m.s.slice(0,160):sites.map(x=>x.s.slice(0,80)));
  L.say(guard!==null&&guard>=20000,'the pool\'s stuck-worker timeout is at least 20 s ('+guard+' ms). At 4 s it cut real searches short and stored a shallow opinion as the answer, which is what made a move that walks into mate read as Great.',bundle);
  L.say(depth===16,'the pool searches to depth 16 ('+depth+'). At 14 the engine prefers 15...Nxd7, never sees the mate, and the famous move is mislabelled; 18 is correct but takes 36 s on this machine.',bundle);

  /* #377: THE SINGLE-WORKER PATH, WHICH THIS GATE USED TO BE BLIND TO.
     The review uses the pool only when it has more than one worker; otherwise it falls back to sfEval1, and
     poolWanted() returns 1 for hardwareConcurrency 2 or 3 and for the ct_pool=1 override. Up to #377 that
     fallback was still the pre-#375 code: 'go movetime' behind a 4 s guard. This gate forced ct_pool=3 for both
     of its runs, so it exercised the fixed path twice and would have gone green on every build that shipped the
     broken one. Both halves are covered now. In the bundle, esbuild hoists the ternary guard, so a depth-mode
     search reads Math.max(<depth>?2e4:4e3, <movetime>*8): the SAME variable must also choose 'go depth' over
     'go movetime', which is what ties the 20 s guard to the fixed-depth search rather than leaving two
     unrelated edits that happen to both be present. */
  const g1=src.match(/Math\.max\((\w+)\?2e4:4e3,\w+\*8\)/);
  const dv=g1&&g1[1];
  const esc=(x)=>x.replace(/\$/g,'\\$');
  // #551 (jobs/the-engine-plays-the-same-line-every-time-under-test-2026-11-15): the timed branch is now a call to engDetSearch, the one
  // place a timed search is written ('go movetime' on a device, 'go nodes' under test), so the same variable must choose 'go depth' over
  // a call to THAT function - which is identified by its body, so a call to anything else does not satisfy this.
  // RV52 (batch 18): the depth may be followed by a bound on the nodes, the second look's (' nodes N' where one is asked for), and still by the same choice.
  const tw=dv?new RegExp('\\('+esc(dv)+'\\?"go depth "\\+'+esc(dv)+'(?:\\+\\([\\w$]+>0\\?" nodes "\\+[\\w$]+:""\\))?:(?:"go movetime "|([\\w$]+)\\([\\w$]+\\))').exec(src):null;
  const twFn=tw&&tw[1];const wired=!!tw&&(!twFn||new RegExp('function '+esc(twFn)+'\\([\\w$]+\\)\\{return [\\w$]+\\(\\)\\?"go nodes "[^}]*:"go movetime "\\+[\\w$]+\\}').test(src));
  L.say(!!g1,'the single-worker search takes a depth, and gets a 20 s guard when it does (was a flat 4 s)',g1&&g1[0]);
  L.say(wired,'the same depth argument chooses "go depth" over "go movetime", so the fixed depth and the 20 s guard are one change and not two',dv);
  // #549 item (30): the single-worker calls are sfEval1(_fen(i),MT,16,<fresh>) now - the fourth argument is the table cadence - so the
  // locator reads `f(g(i),mt,16,x)`; there are three (the no-pool loop and the two retry routes), and every one must ask for 16.
  // #553 B2: RE-KEYED. The shape-only pattern `f(g(i),mt,N,x)` also caught an unrelated call that arrived after #552 - `ly(lt(n),l,1,1)`
  // (the line-explainer's lookup in the 'Best was' sentence), present already on e5435040^'s bundle - so every() went red on a bundle whose
  // three review calls all read 16 (suite 1, 3fe2e06d). The calls are now found by the review's OWN names: the bound retry's pool call
  // `sfEvalOn(_sl2[0],_fen(j),MT,true,_dx)` is the one site of shape `p(q[0],F(j),M,!0,z)`, and it hands over the minified `_fen` (F) and
  // `MT` (M); the single-worker calls are `e(F(i),M,<depth>,<x>)` with those two names (the no-pool loop, the two retry routes and the
  // bound retry's single-worker arm). Exactly one pool site, at least one single-worker call, and every one must ask for 16.
  {const esc2=s=>s.replace(/[$]/g,'\\$');const _ps=[...src.matchAll(/[\w$]+\([\w$]+\[0\],([\w$]+)\([\w$]+\),([\w$]+),!0,[\w$]+\)/g)];
   const _F=_ps.length===1?_ps[0][1]:null,_M=_ps.length===1?_ps[0][2]:null;
   L.say(_ps.length===1,'DENOMINATOR the review\'s bound-retry pool call is found, exactly once, and names the review\'s fen and movetime ('+_ps.length+' site(s): '+_ps.map(x=>x[0]).join(' ')+')',_ps.map(x=>x[0]));
   const _s1=_F?(src.match(new RegExp('[\\w$]+\\('+esc2(_F)+'\\([\\w$]+\\),'+esc2(_M)+',\\d+,(?:[\\w$]+|!0)\\)','g'))||[]):[];
   L.say(_s1.length>=1,'DENOMINATOR the review\'s single-worker calls are found by those names ('+_s1.length+')',_s1);
   L.say(_s1.length>=1&&_s1.every(x=>new RegExp(','+esc2(_M)+',16,(?:[\\w$]+|!0)\\)$').test(x)),'the review asks the single-worker path for depth 16, the same depth the pool uses',_s1.slice(0,4));
   /* RV52: one call more, the second look at a score that stands alone when no pool worker lives - 16 plus the level's REV_AGAIN_DX (5 at Quick), always from a cleared
      table and with the level's bound on its work */
   const _ag=_F?[...src.matchAll(new RegExp('[\\w$]+\\('+esc2(_F)+'\\([\\w$]+\\),'+esc2(_M)+',16\\+([\\w$]+)\\[[\\w$]+\\],!0,[\\w$]+\\[[\\w$]+\\]\\)','g'))]:[];
   L.say(_ag.length===1&&new RegExp('[,; ]'+esc2(_ag[0][1])+'=\\[5,4,3,2\\]').test(src),'and its second look asks that path for 16 plus 5, 4, 3 or 2 by level, from a cleared table and with a bound, in one place ('+_ag.map(x=>x[0]).join(' ')+')',_ag.map(x=>x[0]));}
  L.say(!/trimming to keep this under/.test(src),'the review no longer tells the user it is "trimming" to hit a time target. It was printing that on the pool path, where the budget it claimed to be trimming had been inert since #375 and nothing was trimmed.');

  const geo='kunal730';
  const A=await reviewOnce(geo,'A');
  L.note('run A: '+Math.round(A.ms/1000)+' s, accuracy '+JSON.stringify(A.acc)+', ply19 "'+A.ply19+'"');
  const B=await reviewOnce(geo,'B');
  L.note('run B: '+Math.round(B.ms/1000)+' s, accuracy '+JSON.stringify(B.acc)+', ply19 "'+B.ply19+'"');

  L.say(A.acc.length===2&&B.acc.length===2,'both runs reported an accuracy for each side',{A:A.acc,B:B.acc});
  if(A.acc.length===2&&B.acc.length===2){
    const dW=Math.abs(A.acc[0]-B.acc[0]),dB=Math.abs(A.acc[1]-B.acc[1]);
    L.say(dW<=1.0&&dB<=1.0,'the two runs agree on accuracy within 1.0 point (white '+dW.toFixed(1)+', black '+dB.toFixed(1)+')',{A:A.acc,B:B.acc});
  }
  // ROWS READ = ROWS PRESENT [#545, item (74)]: CATS against what the summary prints, by name, in both runs. A list that
  // drops a grade, or a summary that gains one, is red here - the direction the old self-referential guard could not see.
  const missA=A.present.filter(x=>!CATS.includes(x)),missB=B.present.filter(x=>!CATS.includes(x)),extra=CATS.filter(x=>!A.present.includes(x));
  L.say(A.present.length>0&&missA.length===0&&missB.length===0&&extra.length===0&&A.present.length===CATS.length,
    'TC-R02 the grade rows this gate reads are exactly the grade rows the summary prints ('+A.present.length+' present, '+CATS.length+' read), so no grade is left out of the determinism comparison',{presentA:A.present,printedButNotRead:[...new Set(missA.concat(missB))],readButNotPrinted:extra});
  const readable=CATS.filter(c=>A.counts[c]&&B.counts[c]);
  L.say(readable.length===CATS.length,'all '+CATS.length+' verdict counts were read from the summary in both runs (a partial read would make the comparison below vacuous)',{read:readable,A:A.counts,B:B.counts});
  const differ=readable.filter(c=>A.counts[c][0]!==B.counts[c][0]||A.counts[c][1]!==B.counts[c][1]);
  L.say(differ.length===0,'every verdict count is identical across the two runs',differ.map(c=>c+': A '+A.counts[c]+' vs B '+B.counts[c]));
  const dt=Math.abs(A.ms-B.ms)/1000;
  L.say(dt<=12,'the two run times are within 12 s of each other ('+dt.toFixed(1)+' s apart: '+Math.round(A.ms/1000)+' s and '+Math.round(B.ms/1000)+' s)');
  L.say(!!A.ply19&&A.ply19===B.ply19,'10.Nxb5 gets the same verdict in both runs',{A:A.ply19,B:B.ply19});
  // THE NEGATIVE SET IS THE LADDER'S FOUR BAD GRADES, NOT THREE [#545, item (49); jobs/sweep-for-regexes-checked-in-one-
  // direction-only-2026-10-02]. This read /Blunder|Mistake|Inaccuracy/ and so passed a 10.Nxb5 graded Miss, a grade the
  // app has carried since the ladder grew to ten (gate 20's LADDER). Checked both ways against that ladder, here and
  // in no browser: every bad grade must match and every other grade must not.
  const BAD33=/\b(Blunder|Mistake|Miss|Inaccuracy)\b/;
  const LADDER33=[...L.GRADES];
  const wrong33=LADDER33.filter(g=>BAD33.test(g)!==['Inaccuracy','Miss','Mistake','Blunder'].includes(g));
  L.say(wrong33.length===0,'TC-SUITE-265 the "scored as a mistake" pattern matches exactly the four bad grades of the ten-grade ladder (checked both ways)',{misclassified:wrong33});
  L.say(/Nxb5/.test(A.ply19)&&!BAD33.test(A.ply19),'10.Nxb5 is not scored as a mistake, a miss or an inaccuracy (the shallow-search symptom)',A.ply19);
  L.say(A.errs.length===0&&B.errs.length===0,'no app error beyond the allowed engine trap in either run',[A.errs.slice(0,1),B.errs.slice(0,1)]);

  /* #377: run C is the same game on ONE worker - the path an older phone actually gets. Before #377 this run
     searched by time behind a 4 s guard and could not agree with A; agreeing with it now is the proof that both
     paths search identically, which is the thing the fix claims. Its RUN TIME is deliberately not compared:
     one worker doing the work of three is slower and that is correct - it is currently only fast because it is
     thinking less. What must match is every published verdict. */
  const C=await reviewOnce(geo,'C-1worker',1);
  L.note('run C (ct_pool=1): '+Math.round(C.ms/1000)+' s, accuracy '+JSON.stringify(C.acc)+', ply19 "'+C.ply19+'"');
  const readC=CATS.filter(c=>A.counts[c]&&C.counts[c]);
  L.say(readC.length===CATS.length,'all '+CATS.length+' verdict counts were read from the single-worker run too',{read:readC});
  const differC=readC.filter(c=>A.counts[c][0]!==C.counts[c][0]||A.counts[c][1]!==C.counts[c][1]);
  L.say(differC.length===0,'the SINGLE-WORKER review returns the same verdict counts as the pool review. Until #377 this path was the pre-#375 code and an older phone got a different review out of the same build, with nothing on screen to say which one it had.',differC.map(c=>c+': pool '+A.counts[c]+' vs 1-worker '+C.counts[c]));
  if(A.acc.length===2&&C.acc.length===2){
    const dW=Math.abs(A.acc[0]-C.acc[0]),dB=Math.abs(A.acc[1]-C.acc[1]);
    L.say(dW<=1.0&&dB<=1.0,'the single-worker run agrees with the pool run on accuracy within 1.0 point (white '+dW.toFixed(1)+', black '+dB.toFixed(1)+')',{pool:A.acc,one:C.acc});
  }
  L.say(!!C.ply19&&C.ply19===A.ply19,'10.Nxb5 gets the same verdict on one worker as on three',{pool:A.ply19,one:C.ply19});
  L.say(C.errs.length===0,'no app error beyond the allowed engine trap on the single-worker path',C.errs.slice(0,1));

  /* #555 B1 (jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21):
     RUN D IS THE SINGLE-WORKER FALLBACK ITSELF. Run C's ct_pool=1 still takes the POOL branch with one block (#377), so sfEval1 on the analysis
     worker, the path a device gets when the pool has no live worker, was never run here; the harness route engineFail 'pool' reaches it. Its
     ROUTE line asserts the fallback was taken (workers failed, engine path 'one') before the agreement lines below are credited. */
  const D=await reviewOnce(geo,'D-sfEval1',3,'pool');
  L.note('run D (engineFail pool): '+Math.round(D.ms/1000)+' s, accuracy '+JSON.stringify(D.acc)+', ply19 "'+D.ply19+'"');
  L.say(!!D.ef&&D.ef.failed>0&&D.pth==='one',"ROUTE run D took the single-worker fallback, not the pool: "+(D.ef&&D.ef.failed)+' of '+(D.ef&&D.ef.created)+' stockfish workers failed, engine path '+D.pth,D.ef);
  const readD=CATS.filter(c=>A.counts[c]&&D.counts[c]);
  L.say(readD.length===CATS.length,'all '+CATS.length+' verdict counts were read from the engineFail run too',{read:readD});
  const differD=readD.filter(c=>A.counts[c][0]!==D.counts[c][0]||A.counts[c][1]!==D.counts[c][1]);
  L.say(differD.length===0,'the review on the sfEval1 fallback (analysis worker, pool dead) returns the same verdict counts as the pool review',differD.map(c=>c+': pool '+A.counts[c]+' vs fallback '+D.counts[c]));
  if(A.acc.length===2&&D.acc.length===2){
    const dW=Math.abs(A.acc[0]-D.acc[0]),dB=Math.abs(A.acc[1]-D.acc[1]);
    L.say(dW<=1.0&&dB<=1.0,'the sfEval1 fallback agrees with the pool run on accuracy within 1.0 point (white '+dW.toFixed(1)+', black '+dB.toFixed(1)+')',{pool:A.acc,fallback:D.acc});
  }
  L.say(!!D.ply19&&D.ply19===A.ply19,'10.Nxb5 gets the same verdict on the sfEval1 fallback as on the pool',{pool:A.ply19,fallback:D.ply19});
  L.say(D.errs.length===0,'no app error beyond the allowed engine trap on the sfEval1 fallback',D.errs.slice(0,1));
},'REPRODUCIBLE-REVIEW');
