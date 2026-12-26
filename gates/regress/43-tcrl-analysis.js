// regress/43-tcrl-analysis.js  TC-RL BATCH 1: US-R04, a pasted game is analysed with visible progress.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#550 item (59); jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool' or 'all', driven by gate 34) are NOT exercised here. Its assertions DEPEND on that branch: its progress and reproducibility readings are the pooled review's; the single worker's timing and its result are unmeasured here.
//
// The first batch of the 92-case Review lane suite (TEST-CASES-REVIEW.md, staged in the tracker artifact's
// `docs` collection as `test-cases-review` after the build session flagged that it could not read it).
// Cases TC-RL-001 .. TC-RL-011.
//
// CODED HERE: 001, 002, 003, 005, 006, 007, 010, 011 — eight of the eleven.
// DELIBERATELY NOT CODED, and named so the absence is a record rather than a gap:
//   TC-RL-004  K15 ANSWERED [#546 item (68) sweep]: decisions/k15-long-game-wait, "Improve the wait, do not cap
//              the game". A 200-ply review IS a supported case, so this is owed as a case, not parked - the wait
//              itself is what he asked to improve. Still uncoded here; the label is what changed.
//   TC-RL-008  K16 ANSWERED: decisions/k16-backgrounding, "It must finish, or pick up where it left off", and his
//              note says the current behaviour is already right on his device - "PIN IT WITH A GATE". Headless
//              Chromium still cannot stop the run, so the pin needs a route this sandbox does not have yet.
//   TC-RL-009  K14 BUILT AT #550 (answer a32: the mockup 550-136-k14-2 approved): the failure panel with Try again and
//              Back to games is asserted by gates/regress/110-review-fail-panel.js (TC-R190), which induces the failure
//              with lib's engineFail:'review'. Nothing of it is asserted here.
//
// WHAT IS PINNED AND WHAT IS DELIBERATELY NOT. The doc measured the summary arriving in 15-27 s across six
// geometries. That number is a property of the MACHINE, not of the app, so pinning it here would make this
// gate red on a slow container and green on a fast one - the opposite of a regression test. What is pinned
// instead is what the app CONTROLS: the exact shape of the progress line, that the engine element is on
// screen, that the percentage never goes backwards, that no second analysis can be started over a running
// one, and that two cold runs of the same game give byte-identical accuracy. Elapsed time is REPORTED on
// every run so a real slowdown is visible to a reader without being asserted against.
// ── NEGATIVE CONTROL RE-RUN AT #423, BECAUSE TC-RL-006's ASSERTION CHANGED AND A CONTROL BELONGS TO THE
//    ASSERTION IT WAS RUN AGAINST. Same break as NC-A below, rebuilt on the #423 bundle: the progress line's
//    {pct} -> {100-pct}. Trial bundle md5 d3937726f2c9 (from app.js c243fbd805ff; the escape in the bundle is
//    the literal `\xB7`, not a raw byte, which is what the anchor has to match).
//      shipped  33 pass / 0 fail    TC-RL-006 readings 15 -> 26 -> 32 -> 41 -> 47 -> 56 -> 71
//      control  31 pass / 2 fail    and ONLY these two, reproducing #401's recorded result exactly:
//                                   TC-RL-002 samples [91,68,56,29,15,6,0], six backwards steps named;
//                                   TC-RL-006 readings 85 -> 74 -> 68 -> 62 -> 59 -> 47 -> 38, six named.
//    The rewritten assertion is MORE sensitive than the one it replaces, not less: the control now fails on six
//    adjacent pairs where the old form compared a single before/after pair (94 -> 6).
//
// ── NEGATIVE CONTROL, run 2026-09-16 at #401. ────────────────────────────────────────────────────────────────
// This gate was the LAST in the suite with no recorded control anywhere - not in this header, not in any
// RUN-LOG row. The audit that named seven uncontrolled gates was wrong about five of them and right about this
// one and 35-width-containment; see flag gates-without-a-negative-control update6.
//
//   NC-A  chess.jsx:5335  the progress line  {pct}% -> {100-pct}%
//         Chosen deliberately so the SHAPE of the line is byte-identical and only the VALUE regresses. Trial
//         bundle md5 7994b6f156d0, built with CT_OUT; chess.jsx restored and md5-verified to 688815d19019.
//         -> 2 FAIL, and only these two: TC-RL-002 (samples came back 94, 79, 68, 53, 47, 24, 12, 9, 3, 0 -
//            monotonically DOWN) and TC-RL-006 (six taps in the middle of the progress screen took it 94 -> 6).
//         -> AND TC-RL-001 STAYED GREEN, which is the whole point of choosing this break. That assertion reads
//            the line as "Analyzing your game <n>% · checking every move, in those words" - a SHAPE - and a
//            percentage running backwards satisfies it perfectly. This is #385's coach chip in miniature: the
//            regex was never the thing doing the work, and if this gate had only had TC-RL-001 it would have
//            reported green on a progress bar counting down to zero. The value assertions are what earn the
//            green here, and now that is demonstrated rather than assumed.

'use strict';
const L=require('../lib');

// THE HORIZONTAL AXIS, MEASURED RATHER THAN READ FROM A QUANTITY PINNED TO ZERO [#546, item (76); jobs/gate-43-asserts-a-
// quantity-the-apps-design-pins-to-zero-2026-10-16]. TC-RL-011's 'does not scroll sideways' read
// document.documentElement.scrollLeft, and index.html sets html,body to overflow:hidden, so that number is 0 on every
// screen of every bundle - three PASS lines per run that could not fail, on the axis CLAUDE.md calls the unrecoverable one.
// This asks the question directly: every painted element whose box crosses EITHER vertical edge of the viewport, unless an
// ancestor can scroll it horizontally (overflow-x auto/scroll with real overflow). `n` is how many painted elements were
// scanned, so an empty walk is visible rather than green.
// CONTROL-RECORD: d9b25e1 2026-10-30 total=37 red=3 scope=full how=gate mutant inserts a 500px-wide painted block into the progress screen before each reading - the three TC-RL-011 spill lines go red at 375x730, 320x568 and 390x844 while the old document scrollLeft reads 0 at all three [#546 item (76)]
// CONTROL-RECORD: 44327f70 2026-11-24 total=37 red=6 scope=full how=#553 B2 (jobs/long-reviews-keep-running-in-the-app-...-2026-11-22), the tree before the waiting screen (bundle 75144b609ca8, 'Checking every move… P%' and six buttons): TC-RL-001 the words, TC-RL-005 eight named buttons, TC-RL-002 no samples, TC-RL-006 both lines (no readings), TC-RL-007 not the waiting screen - red; on the waiting screen (trial ccb9876e6ef7) 37/0, TC-RL-011 over 0 at 375x730, 320x568 and 390x844
// CONTROL-RECORD: b48ad83e 2026-12-26 total=37 red=1 scope=trial:5d34e8c3133f how=#557 QA49 (batch 18, B17), one narrowed run in the browser: THE APP BEFORE before-135b2e43 (chess.jsx of 135b2e43) - red: TC-RL-003; each of them passes on the code as it stands (37 of 37 in the checks' own run, q)
// SELECTOR-OPENED: ana-wait reading=presence B6 batch 17: progress needs the progress words AND this hook; TC-RL-001 needs it
const hspill=(b)=>b.page.evaluate(()=>{const vw=innerWidth,bad=[];let n=0;
  const inScroller=(e)=>{let p=e.parentElement;while(p&&p!==document.body){const s=getComputedStyle(p);if(/auto|scroll/.test(s.overflowX)&&p.scrollWidth>p.clientWidth+1)return true;p=p.parentElement;}return false;};
  for(const e of document.querySelectorAll('#root *')){const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')continue;
    const r=e.getBoundingClientRect();if(r.width<1||r.height<1||r.bottom<0||r.top>innerHeight)continue;n++;
    if((r.right>vw+0.5||r.left<-0.5)&&!inScroller(e))bad.push({tag:e.tagName.toLowerCase(),left:Math.round(r.left*10)/10,right:Math.round(r.right*10)/10,t:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,24)});}
  return {vw,n,bad:bad.slice(0,6),nbad:bad.length};});
const R=require('../drive/review');

// one ply, for TC-RL-003. Result '*' so the head reads "A vs B · *".
const PGN_ONEPLY='[Event "t"]\n[White "A"]\n[Black "B"]\n[Result "*"]\n\n1. e4 *\n';

// start an analysis and DO NOT wait for it - every in-flight case needs the progress screen, not the summary
async function startAnalysis(b,pgn){
  await R.toList(b);
  await b.page.locator('textarea').fill(pgn);
  await b.settle(150);
  await b.tapText(/^⚡ Analyze [Gg]ame$/);
}
// #553 (jobs/long-reviews-keep-running-in-the-app-...-2026-11-22, card 75 option 3 'board'): the line now reads "Analyzing move K of N · P%"
const pct=(b)=>b.page.evaluate(()=>{const m=(document.body.innerText||'').match(/Analyzing move \d+ of \d+ · (\d+)%/);return m?+m[1]:null;});
const progressText=(b)=>b.page.evaluate(()=>{const m=(document.body.innerText||'').match(/Analyzing move \d+ of \d+ · \d+%/);return m?m[0]:null;});
const seen=(b,sel)=>b.page.locator(sel).last().isVisible().catch(()=>false);
const waitSummary=(b,ms)=>b.page.locator('[data-ct="rev-summary"]').last().waitFor({state:'visible',timeout:ms||240000});

L.run(async()=>{
  // ---- RUN 1: one cold analysis serves 001, 002, 005 and 011 at the reference geometry -------------------
  const b=await L.launch({geo:'kunal730',name:'tcrl-b1',store:{ct_pool:'3'}});
  await b.open();
  const t0=Date.now();
  await startAnalysis(b,R.PGN_OPERA);

  // TC-RL-001a: the progress line, in the exact words, within 0.8 s of the tap
  await b.settle(800);
  const pt=await progressText(b);
  L.say(!!pt,'TC-RL-001: within 0.8 s the progress line reads "Analyzing move <k> of <n> · <p>%", in those words (#553; was "Checking every move… <p>%")',pt);
  L.say(await seen(b,'[data-ct="ana-engines"]'),'TC-RL-001: the engine readout [data-ct="ana-engines"] is on the progress screen');

  // TC-RL-005: no second analysis can be started over a running one
  const inflight=await b.page.evaluate(()=>({
    textareas:document.querySelectorAll('textarea').length,
    analyze:[...document.querySelectorAll('button')].filter(x=>/Analyze [Gg]ame/.test(x.innerText||'')).length,
    buttons:document.querySelectorAll('button').length}));
  L.say(inflight.textareas===0,'TC-RL-005: the PGN box is gone while the analysis runs (textarea count 0), so a second review cannot be pasted over the first',inflight);
  L.say(inflight.analyze===0,'TC-RL-005: there is no "Analyze Game" button on screen while one is running',inflight);
  /* #553 (card 71 / card 75 option 3, and his "cross out of it"): the waiting screen adds today's puzzle (Try it) and Stop - eight, each named */
  const named=await b.page.evaluate(()=>['ana-suggest-try','ana-stop'].every(k=>document.querySelector('[data-ct="'+k+'"]')));
  L.say(inflight.buttons===8&&named,'TC-RL-005: exactly eight buttons during the analysis - the hamburger, the five tab-bar buttons, today\'s puzzle (Try it) and Stop. Pinned, because "some buttons" is not an assertion',{...inflight,named});

  // TC-RL-011 at the reference geometry: the progress screen does not overflow
  // metrics().over is an OBJECT ({bottom,vh,over,scrollY,docScroll}), not a number. The first run of this
  // gate compared the object to 0 and went red on a screen that overflows by exactly nothing.
  const m1=await b.metrics();
  const hs1=await hspill(b);
  L.say(m1.over.over<=0,'TC-RL-011 (375x730): the progress screen does not overflow the viewport (over '+m1.over.over+')',m1.over);
  L.say(hs1.n>0,'TC-RL-011 (375x730): PRECONDITION the horizontal walk scanned '+hs1.n+' painted elements, so the line below is not over nothing');
  L.say(hs1.nbad===0,'TC-RL-011 (375x730): nothing on the progress screen crosses either side of the viewport where no scroller can bring it back ('+hs1.nbad+' found)',hs1.bad);

  // TC-RL-002: the percentage never goes backwards, sampled every 900 ms until the summary
  const samples=[];
  let done=false;
  const poll=(async()=>{ for(let i=0;i<300&&!done;i++){ const p=await pct(b).catch(()=>null); if(p!=null)samples.push(p); await b.settle(900);} })();
  await waitSummary(b,240000); done=true; await poll;
  const elapsed=Math.round((Date.now()-t0)/1000);
  L.say(true,'TC-RL-001: the summary arrived after '+elapsed+' s (the doc measured 15-27 s on its machine). REPORTED, NOT ASSERTED: this number belongs to the container, not to the app');
  const backwards=samples.map((v,i)=>i&&v<samples[i-1]?{at:i,from:samples[i-1],to:v}:null).filter(Boolean);
  L.say(samples.length>=3,'TC-RL-002: the percentage was sampled at least three times before the summary ('+samples.length+' samples) - fewer than that cannot show a direction',samples);
  L.say(backwards.length===0,'TC-RL-002: every sample is >= the one before it, so the progress percentage never goes backwards',{samples,backwards});

  // the summary text, kept for TC-RL-010
  const sum1=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-summary"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
  const acc=(s)=>{const m=(s||'').match(/White\s+[\d.]+%[\s\S]*?Black\s+[\d.]+%\s*ACCURACY\s*[≈~]?\s*\d+/);return m?m[0].replace(/\s+/g,' '):null;};
  L.say(!!sum1&&/ACCURACY/.test(sum1),'TC-RL-001: the summary carries the accuracy table',sum1&&sum1.slice(0,90));
  const bad1=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(bad1.length===0,'TC-RL-001: zero app errors through a whole cold analysis',bad1.slice(0,3));
  await b.close();

  // ---- TC-RL-011 at two more geometries, abandoned as soon as the progress screen is measured ------------
  for(const g of [{k:'se',label:'320x568'},{k:{w:390,h:844},label:'390x844'}]){
    const c=await L.launch({geo:L.geoKey(g.k),name:'tcrl-b1-'+g.label,store:{ct_pool:'3'}});
    await c.open();
    await startAnalysis(c,R.PGN_OPERA);
    await c.settle(1200);
    const onProgress=await seen(c,'[data-ct="ana-engines"]');
    L.say(onProgress,'TC-RL-011 ('+g.label+'): the progress screen was actually reached, so the two measurements below are of the state the case names');
    const m=await c.metrics();
    const hs=await hspill(c);
    L.say(m.over.over<=0,'TC-RL-011 ('+g.label+'): the progress screen does not overflow the viewport (over '+m.over.over+')',m.over);
    L.say(hs.n>0,'TC-RL-011 ('+g.label+'): PRECONDITION the horizontal walk scanned '+hs.n+' painted elements, so the line below is not over nothing');
    L.say(hs.nbad===0,'TC-RL-011 ('+g.label+'): nothing on the progress screen crosses either side of the viewport where no scroller can bring it back ('+hs.nbad+' found)',hs.bad);
    await c.close();   // abandoned on purpose: waiting out five more full analyses buys nothing this case needs
  }

  // ---- TC-RL-003: a one-ply game --------------------------------------------------------------------------
  const d=await L.launch({geo:'kunal730',name:'tcrl-003',store:{ct_pool:'3'}});
  await d.open();
  await startAnalysis(d,PGN_ONEPLY);
  await waitSummary(d,120000);
  await d.settle(600);
  const one=await d.page.evaluate(()=>{
    const e=document.querySelector('[data-ct="rev-summary"]');
    return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  });
  L.say(!!one,'TC-RL-003: a one-ply game produces a summary at all');
  L.say(!!one&&/A\s*vs\s*B/.test(one),'TC-RL-003: the summary head names both players, "A vs B"',one&&one.slice(0,80));
  /* RE-KEYED batch 18 PL17 (25 Dec 2026): it asked for the '*', a game file's word for no result, which a player cannot read. The names stand alone now, and the table comes right after them. */
  L.say(!!one&&/A\s*vs\s*B\s+White\b/.test(one),'TC-RL-003: an unfinished game has its two names and nothing after them, no result and no * (PL17): the table comes next',one&&one.slice(0,200));
  const badd=d.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  L.say(badd.length===0,'TC-RL-003: zero app errors on a one-ply review',badd.slice(0,3));
  await d.close();

  // ---- TC-RL-006: tapping during the analysis does not disturb it -----------------------------------------
  const e6=await L.launch({geo:'kunal730',name:'tcrl-006',store:{ct_pool:'3'}});
  await e6.open();
  await startAnalysis(e6,R.PGN_OPERA);
  await e6.settle(900);
  /* FIXED AT #423, AND THE RED THAT FORCED IT WAS THIS GATE'S OWN RACE RATHER THAN THE APP'S.
     WHAT FAILED: `FAIL TC-RL-006: ... (18 -> null)` on the #423 suite. `after6` was NULL, not a lower number -
     the percentage element was ABSENT, because the analysis had FINISHED during the taps. Six taps at a 1000ms
     settle is ~7s; this gate's own TC-RL-001 reports the summary arriving after 9s on this container, so the
     margin was one or two seconds and the assertion was a coin flip.
     WHY THAT IS THIS GATE'S DEFECT AND NOT A REGRESSION: the header above refuses to pin elapsed time on the
     stated grounds that it "belongs to the MACHINE, not the app" and would make the gate "red on a slow
     container and green on a fast one". This assertion then depended on the analysis NOT completing within ~7s,
     which is the same machine-dependence through the back door. Completion is not a disturbance, and the app
     did nothing wrong: the summary still arrived, the taps raised no page error, TC-RL-007 passed the same
     pattern with navigation on top, and TC-RL-002 separately sampled [6,29,44,74,91,97,100] - the very property
     this case exists to protect, proven monotonic in the same run. #391's class: a predicate that turns on what
     the machine happens to do, which running the gate twice will not reliably catch.
     THE FIX STRENGTHENS RATHER THAN RELAXES IT. Sample after EVERY tap instead of only at the end, so the case
     now checks monotonicity across up to seven readings rather than two; drop the settle to 400ms so six real
     taps take ~2.4s against a 9s analysis, which restores the margin the case needs; and require at least two
     readings so a container fast enough to finish before the taps goes RED NAMING THAT rather than passing on
     an empty comparison. A null reading after the run has completed is no longer evidence of anything, which is
     correct - it is the absence of a progress screen, not a percentage going backwards. */
  const s6=[]; const b0=await pct(e6); if(b0!=null)s6.push(b0);
  for(let i=0;i<6;i++){ await e6.page.mouse.click(187,365); await e6.settle(400); const v=await pct(e6); if(v!=null)s6.push(v); }
  const back6=s6.filter((v,i)=>i>0&&v<s6[i-1]);
  L.say(s6.length>=2,'TC-RL-006: the progress screen was still up for at least two readings across the six taps, so the comparison below is not made over an empty set (readings '+s6.length+'; a container that finishes the analysis inside ~2.4s makes this case unmeasurable and says so here rather than passing)',{samples:s6});
  L.say(s6.length>=2&&back6.length===0,'TC-RL-006: six taps in the middle of the progress screen never send the percentage backwards ('+s6.join(' -> ')+')',{samples:s6,backwards:back6});
  await waitSummary(e6,240000);
  L.say(true,'TC-RL-006: the summary still arrives after the taps');
  const bad6=e6.errs.filter(x=>!/RuntimeError: unreachable/.test(x));
  L.say(bad6.length===0,'TC-RL-006: the taps raised no page error',bad6.slice(0,3));
  await e6.close();

  // ---- TC-RL-007: leaving the tab and coming back does not restart or lose the run ------------------------
  const e7=await L.launch({geo:'kunal730',name:'tcrl-007',store:{ct_pool:'3'}});
  await e7.open();
  await startAnalysis(e7,R.PGN_OPERA);
  await e7.settle(900);
  await e7.home(); await e7.settle(600);
  await e7.tile('Review'); await e7.settle(800);
  const back=await e7.page.evaluate(()=>({
    progress:/Analyzing move \d+ of \d+/.test(document.body.innerText||'')&&!!document.querySelector('[data-ct="ana-wait"]'),   // #553: the waiting screen's words
    textareas:document.querySelectorAll('textarea').length}));
  L.say(back.progress,'TC-RL-007: going Home and back to Review during an analysis returns to the PROGRESS screen, not to a fresh entry screen',back);
  L.say(back.textareas===0,'TC-RL-007: and the PGN box is still absent, so the run cannot be started over from there',back);
  await waitSummary(e7,240000);
  L.say(true,'TC-RL-007: the summary still arrives after leaving the tab and returning');
  const sum7=await e7.page.evaluate(()=>{const x=document.querySelector('[data-ct="rev-summary"]');return x?(x.innerText||'').replace(/\s+/g,' ').trim():null;});
  const bad7=e7.errs.filter(x=>!/RuntimeError: unreachable/.test(x));
  L.say(bad7.length===0,'TC-RL-007: zero app errors across the navigation',bad7.slice(0,3));
  await e7.close();

  // ---- TC-RL-010: the same game, cold, gives the same answer ----------------------------------------------
  // The doc ran eight fresh contexts. Three are run here - run 1, the TC-RL-007 run, and one more - because
  // each is a full cold analysis and the suite has to finish. THREE IS THE NUMBER THIS GATE CHECKED, said
  // plainly rather than implied: a fourth divergence would not be caught here.
  const e10=await L.launch({geo:'kunal730',name:'tcrl-010',store:{ct_pool:'3'}});
  await e10.open();
  await startAnalysis(e10,R.PGN_OPERA);
  await waitSummary(e10,240000);
  await e10.settle(600);
  const sum10=await e10.page.evaluate(()=>{const x=document.querySelector('[data-ct="rev-summary"]');return x?(x.innerText||'').replace(/\s+/g,' ').trim():null;});
  await e10.close();
  const a1=acc(sum1),a7=acc(sum7),a10=acc(sum10);
  L.say(!!a1&&!!a7&&!!a10,'TC-RL-010: an accuracy line was read from all three cold runs',{a1,a7,a10});
  L.say(a1===a7&&a7===a10,'TC-RL-010: three INDEPENDENT cold browser contexts give a byte-identical accuracy line for the same game - the reproducibility fix still holds',{a1,a7,a10});
  L.say(sum1===sum7&&sum7===sum10,'TC-RL-010: and the whole summary block matches across those three runs, not just the accuracy line',{len:[sum1&&sum1.length,sum7&&sum7.length,sum10&&sum10.length]});
},'TCRL-BATCH-1');
