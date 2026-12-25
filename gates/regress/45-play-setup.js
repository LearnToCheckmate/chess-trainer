// RENUMBERED BY THE BUILD SESSION, 2026-09-14. This file was authored as 43-play-setup.js. The build session had
// CONTROL-RECORD: 463595ec 2026-11-20 total=51 red=6 scope=trial:0c76fe88f75a how=batch 13, Kunal's q10 START_REST re-key, CT_PS_BLOCKS=A: the tree before (beb7d657, Coach mode beside White and Black) - TC-PS-006 red at all six geometries (Start game measured 463 at 320x568 and 448 elsewhere against 485 / 500); on the re-keyed tree 27c5fcac6c76 51/0
// CONTROL-RECORD: 08f5354 2026-11-14 total=271 red=19 scope=trial:03fd6b5bafb0 how=#550 helper B, Kunal's q44 re-keys: a88ba8c (before the Time dropdown and the opponent screen, built as r0c) - TC-PS-006 at all six (Start game 731 / 681, not 463 / 448), TC-PS-008 at all six (no opponent screen, Viktor off screen), TC-PS-009 at four (Start game pushed below the fold), TC-PS-018 at three (Viktor at 532, off the right edge); on r1 (490ee70b5ab6, 08f5354's tree) 267 of 267
// CONTROL-RECORD: f41fd3c 2026-11-03 total=190 red=4 scope=trial:078c3f87ef2b how=#547 item (141)'s pre-fix bundle, the bot row with no 'more' chip and the strongest bot off its edge: TC-PL-047 red x4 at kunal730 and se (run nc141) [#547 close-out, ratchet]
// CONTROL-RECORD: 096531f 2026-11-06 total=100 red=3 scope=blocks:C how=gate mutant hands the page a box-returning function in place of gates/lib.js INK_RECT, served trial cd7e18670623 - TC-INV-02f red at se, kunal730 and 430, 97 green [#549 item (20)]
// already committed and pushed gates/regress/43-tcrl-analysis.js (TC-RL batch 1) the same afternoon,
// so 43 AND 44 were both spoken for by the time these two lanes arrived. Theirs moved rather than mine
// because 43-tcrl-analysis is referenced by name in a pushed commit, in gates/logs/, in RUN-LOG.md and
// in claude/stories/README.md, and renaming it would rewrite the record of what was measured and when.
// Nothing else changed: gates.sh runs gates/regress/*.js in NAME order, so the number is ordering only.
//
// ── EVERY chess.jsx CITATION IN THIS FILE WAS RE-MEASURED AT #544 AND FIFTEEN OF THEM HAD DRIFTED [item (7) of
// directOpening_2026_10_28_batch4; the separateButSameFamily_gate45CitationDrift half of
// jobs/gate-61-storage-and-cap-assertions-cannot-fail-as-written-2026-09-29, found by that job's antagonist A
// on the rotating audit]. They are comments and one assertion string, so nothing was ever red - and that is the
// whole problem: they send the next reader to the wrong code, which is #399's control-recipe lesson recurring.
// The drift is not uniform (the job measured +168 for the 286-317 block and +561 for the header's setup-sheet),
// so no single offset could have fixed them; each was pinned by searching chess.jsx for its own distinctive
// text. WHAT MOVED, old -> new: 2000 -> 2575 useState('computer'); 4514 -> 6592 data-ct="setup-sheet";
// 4513 -> 6591 its fixed overlay parent; 4554 -> 6732 the personas row's overflowX; 4573 -> 6762 the
// pill(!timeCtrl) "No clock" span; 4597 -> 6812 data-ct="setup-start"; 4598 -> 6813 the footer under it;
// 4895 -> 7349 data-ct="play-opening"; 4106 -> 8295 setPColor(boardGame.turn) on the review action row;
// 1547 -> 2122 BOTS Viktor elo:2350; 990 -> 1557 ELO_MIN/ELO_MAX; 994 -> 1561 TIME_CONTROLS;
// 2164 -> 2853 pColor useState('w'); 4898 -> 6990 the MENU's data-ct="setup-opp-*" spans; 4656 -> 6701 this
// SHEET's own opponent list.
// AND THE DURABLE FORM IS THE ANCHOR, NOT THE NUMBER: where a site has a data-ct it is now named beside the
// line, because a selector survives an edit above it and a line number does not. A citation that cannot be
// kept correct should not be the only way to find the code [#493's R18 on CLAUDE.md's own copy-pasted
// prescription]. These numbers are true of chess.jsx md5 1b41d1d1e765, which is origin/main's.
//
// regress/45-play-setup.js  (authored as 43-play-setup.js)   PLAY SETUP - the sheet where a game is configured and started.
//
// WHY THIS GATE EXISTS. Play setup gates 100% of Play's value: every single game in the app starts here, and a
// broken setup sheet blocks the core loop outright. It had ZERO stories and ZERO cases before this file. It is
// also the screen with the proven break history at short heights - A-13 on #372, where the Computer sheet scrolled
// 312px in the 375x679 column (then taken for Kunal's phone; R19 settled 375x761) and "Start game" sat at 931 in a 679-tall viewport.
//
// WHAT THE SUITE ALREADY COVERS, so this file does not duplicate it: gates/regress/30-p1-fixes.js asserts A-13 -
// that the setup sheet does not scroll and the build line is on screen - but ONLY with PASS & PLAY selected, and
// only at 375x679, 390x844 and 375x640. Pass & Play is the SHORTEST of the three variants and the only one that
// fits. The DEFAULT opponent is Computer (chess.jsx:2575, useState('computer')), which adds a persona row, a
// colour row and a strength slider, and that variant has never been measured. This gate measures it.
//
// WHAT IT GUARDS
//   1. Reachability of "Start game" at every geometry, measured correctly (see MEASUREMENT RULES below). This is
//      the assertion the whole screen hangs off: a start button a thumb cannot get to is a dead app.
//   2. That the setup overlay is a real scroll container, so a sheet taller than the phone is always recoverable.
//   3. That NOTHING spills horizontally and the DOCUMENT never scrolls - the spill that cannot be recovered.
//   4. The five opponent personas, their exact Elos, and that each is reachable (the row scrolls sideways).
//   5. The strength slider's range and its two-way sync with the personas.
//   6. Exactly one colour, exactly one time control, exactly one opponent selected at a time.
//   7. The footer line, which is the only thing on screen that states what is about to start.
//   8. "Play from here" arriving from a review: the banner, the preselected side, and the changed button label.
//   9. That Start actually starts, and that "‹ Home" leaves without starting.
//
// MEASUREMENT RULES BAKED IN. Three false findings came out of breaking these in one night, so they are not
// optional and the helpers below are the reference implementation:
//   (a) #root carries overflow-y:auto by design (index.html: "The app scrolls inside here ... the page never
//       does"), so document.scrollingElement NEVER scrolls in this app. Reading docScrollY and concluding that
//       something below the fold is unreachable measures nothing. Worse here: the setup screen is a
//       position:fixed overlay with its own overflowY:auto, so it is not even inside #root's scroll flow, and
//       L.over() - which skips fixed and absolute children - cannot see this screen AT ALL. Any Play-setup
//       assertion written on L.over() is asserting about the screen behind the overlay.
//   (b) An element below the fold is unreachable only when NO USER-scrollable ancestor can bring it on screen.
//       So: collect ancestors whose COMPUTED overflow is auto/scroll, scroll them for real, re-read the rect,
//       restore. Never scrollIntoView() - script can scroll an overflow:hidden box and a finger cannot.
//   (c) On screen is not the same as under the finger. Every reach assertion is paired with a hit test:
//       document.elementFromPoint at the centre of the control's VISIBLE area must land on the control.
//   (d) Playwright's locator.click() auto-scrolls its target into view, so a control a thumb cannot reach passes
//       for the harness. Every rect here is measured BEFORE anything is clicked, and the drive taps are done with
//       an in-page .click() that is honest about being programmatic - reachability is proved separately, by (b).
//   (e) getBoundingClientRect() includes CSS transforms. Nothing on this screen is transformed today; if that
//       changes, these numbers are boxes and not paint.
//
// SELECTORS. The setup sheet carries exactly ONE data-ct in the whole build: [data-ct="setup-sheet"] on the inner
// column (chess.jsx:6592). Nothing else on this screen is hooked - not the opponent tiles, not the personas, not
// the time pills, not the colour buttons, not the slider, not the Start button, not the footer line. So every
// other control here is addressed by its exact rendered text, scoped inside [data-ct="setup-sheet"]. No selector
// in this file is invented; each string was harvested from chess.jsx and confirmed in the live DOM.
// NOTE for whoever hooks this screen later: [data-ct="play-context"] is NOT the setup banner. It is the live
// game's opening/status row (chess.jsx:7349), it renders UNDER the overlay while setup is open, and its text
// there is a single non-breaking space. claude/stories/TEST-CASES-REVIEW.md TC-RL-086 names it as the carrier of [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
// the "Continuing from your reviewed position" string; it is not, and a gate written from that case would be
// asserting on the wrong element. The banner has no data-ct at all - see PS-I.
//
// CASES IMPLEMENTED (claude/stories/PLAY-SETUP-LANE-2026-09-14.md): [R18 #550: that path was never in this repository - no commit in any history holds it - so the citation is kept and listed with its reason in gates/verify-log.sh --citations ALLOW]
//   PS-A  TC-PS-001 002 003 004 005 006 007      PS-F  TC-PS-026 027 028
//   PS-B  TC-PS-008 009 010                      PS-G  TC-PS-029 030 031 032 033
//   PS-C  TC-PS-011 012 013 014                  PS-H  TC-PS-034 035 036
//   PS-D  TC-PS-015 016 017 018 019              PS-I  TC-PS-037 038 039 040
//   PS-E  TC-PS-020 021 022 023 024 025          PS-J  TC-PS-041 042 043
//
// NEGATIVE CONTROLS - one per asserted property, each a one-line chess.jsx change applied to a SCRATCH COPY only.
// Every one was built with gates/build.sh and this gate was run against it; the RED lines are recorded beside it.
// A green that has never been disproved is worth nothing, and two gates were caught passing their own breakage.
//   P1 Start reachable            chess.jsx:6591  overlay  overflowY:'auto' -> 'hidden'
//        -> 17 FAIL: TC-PS-003 at all six geos, TC-PS-007 at five, TC-PS-010 at all six.
//   P2 personas reachable         chess.jsx:6732  row      overflowX:'auto' -> 'hidden'
//        -> TC-PS-017 red at all three geos: Astrid and Viktor hit=false with nowhere left to scroll.
//   P3 one time control selected  chess.jsx:6762  "No clock" pill(!timeCtrl) -> pill(false)     -> TC-PS-030 red x3.
//   P4 footer names the choices   chess.jsx:6813  footer   the colour term -> a constant "White" -> TC-PS-028 red x3.
//   P5 Start label from a review  chess.jsx:6812  label    the setupFromFEN ternary -> the plain Start label
//        -> TC-PS-040 red at both geos.
//   P6 side-to-move preselected   chess.jsx:8295  handler  setPColor(boardGame.turn) -> setPColor('w')
//        -> TC-PS-037 and TC-PS-039 red at both geos: the banner says White and White is preselected.
//   P7 persona Elos               chess.jsx:2122  BOTS     Viktor elo:2350 -> 2300               -> TC-PS-016 red x3.
//   P8 Start starts a game        chess.jsx:6812  handler  drop setPlaySetup(false)              -> TC-PS-041 red x2.
//
// P1 IS THE ONE THAT MATTERS, and it discriminates in the right way: with the overlay's scroll removed, every
// rect-AT-REST number stays byte-identical - Start game still measures 874..922 at 320x568 - so TC-PS-006 and the
// whole geometry table stay green. Only the REACH assertions move: onScreen false, hit false. That is the proof
// that this gate tests REACHABILITY and not position, which was the distinction three false findings turned on.
// SAID OUT LOUD SO NOBODY READS IT AS COVERAGE: on the P1 bundle TC-PS-007 stays GREEN at 430x932, because that is
// the one geometry where Start game is already on screen at rest and the claim is vacuous there. TC-PS-010 - the
// same claim after a persona has been chosen, which pushes Start below the fold at 430 too - is what catches it.
// A reachability assertion is only a test on a screen where something is genuinely out of reach.
'use strict';
// CONTROL-RECORD: 107530f 2026-11-11 total=271 red=3 scope=trial:1aaa8b5f2858 how=#550 answer a5: the tree before the equalised opponent-tile icons (Online 19.5, Computer 18.42, Pass & Play 16.25) - the promoted TC-INV-02e line red at se, kunal730 and 430, everything else green; the a5 trial b19697cd53cb reads 271 pass, 0 fail
// CONTROL-RECORD: c01d2be9 2026-12-14 total=131 red=4 scope=trial:e54172a3d5dc how=batch 17 B4 QA14, CT_PS_BLOCKS=C: the Pass & Play icon's eq box widened (chess.jsx _EQ_BOX human [4,19] -> [4,21]) so it paints 19.59 against 21.88 - TC-INV-02e red at se, kunal730, kunal761 (the geometry this commit adds) and 430; the tree's trial 6f98563e3985 131/0
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 338 s when it last ran: some thirty-four browsers one after another, nearly all of it fixed settles with the machine
// idle. Each block at each size goes on gates/drive/stage.js now, two wide, in the order they always ran in, through the same steps and settles. No line reads two browsers
// together. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});

// ---------------------------------------------------------------------------------------------------------
// THE MEASUREMENT. One canonical reach function, used by every reachability claim in this file.
// Scrolls BOTH axes of every user-scrollable ancestor (the persona row scrolls sideways), re-reads the rect,
// hit-tests, then puts every scroll position back so the next measurement starts from rest.
// ---------------------------------------------------------------------------------------------------------
const REACH=(b,txt,opt)=>b.page.evaluate(([t,exact])=>{
  const sh=document.querySelector('[data-ct="setup-sheet"]');
  if(!sh)return {found:false,noSheet:true};
  const cand=[...sh.querySelectorAll('button,span,input')].filter(x=>{const q=x.getBoundingClientRect();return q.width>1&&q.height>1;});
  const first=(x)=>(x.innerText||'').trim().split('\n')[0];
  const el=cand.find(x=>first(x)===t)||(exact?null:cand.find(x=>first(x).startsWith(t)));
  if(!el)return {found:false,saw:cand.map(first).filter(Boolean).slice(0,30)};
  const r0=el.getBoundingClientRect();
  // (b) USER-scrollable ancestors only: computed overflow auto|scroll AND actual room to move.
  const scs=[];let p=el.parentElement;
  while(p&&p!==document.documentElement){const st=getComputedStyle(p);
    const y=/auto|scroll/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+1;
    const x=/auto|scroll/.test(st.overflowX)&&p.scrollWidth>p.clientWidth+1;
    if(y||x)scs.push({el:p,y,x});p=p.parentElement;}
  const saved=scs.map(s=>[s.el.scrollTop,s.el.scrollLeft]);
  // two passes: scrolling an outer box moves the inner one, so the inner correction needs re-applying
  for(let pass=0;pass<2;pass++)for(let i=scs.length-1;i>=0;i--){
    const q=scs[i].el,pr=q.getBoundingClientRect(),er=el.getBoundingClientRect();
    if(scs[i].y)q.scrollTop =Math.max(0,Math.min(q.scrollHeight-q.clientHeight,q.scrollTop +(er.bottom-pr.bottom)+8));
    if(scs[i].x)q.scrollLeft=Math.max(0,Math.min(q.scrollWidth -q.clientWidth ,q.scrollLeft+(er.right -pr.right )+8));}
  const r=el.getBoundingClientRect();
  // (c) on screen is not under the finger: hit-test the centre of the VISIBLE area
  const hx=Math.round(r.left+r.width/2),hy=Math.round((Math.max(0,r.top)+Math.min(innerHeight,r.bottom))/2);
  const hit=document.elementFromPoint(hx,hy);
  const out={found:true,label:first(el),
    restTop:Math.round(r0.top),restBottom:Math.round(r0.bottom),restRight:Math.round(r0.right*10)/10,
    restOn:r0.top>=-0.5&&r0.bottom<=innerHeight+0.5&&r0.left>=-0.5&&r0.right<=innerWidth+0.5,
    top:Math.round(r.top),bottom:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right),
    w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,
    onScreen:r.top>=-0.5&&r.bottom<=innerHeight+0.5&&r.left>=-0.5&&r.right<=innerWidth+0.5,
    scrollers:scs.length,hit:!!(hit&&(hit===el||el.contains(hit))),hitWas:hit?(hit.tagName.toLowerCase()+(hit.getAttribute&&hit.getAttribute('data-ct')?'['+hit.getAttribute('data-ct')+']':'')):null,
    vh:innerHeight,vw:innerWidth};
  scs.forEach((s,i)=>{s.el.scrollTop=saved[i][0];s.el.scrollLeft=saved[i][1];});
  return out;},[txt,!!(opt&&opt.exact)]);

// The overlay that carries the sheet: its scroll range IS the answer to "what does the sheet do when it is
// taller than the phone". Measured on the PARENT of setup-sheet, which is the fixed overlay (chess.jsx:6591).
const SHEET=(b)=>b.page.evaluate(()=>{
  const s=document.querySelector('[data-ct="setup-sheet"]');if(!s)return null;
  const p=s.parentElement,ps=getComputedStyle(p),sr=s.getBoundingClientRect();
  return {w:Math.round(sr.width*10)/10,h:Math.round(sr.height*10)/10,
    pos:ps.position,overflowY:ps.overflowY,maxScroll:Math.round(p.scrollHeight-p.clientHeight),
    vh:innerHeight,vw:innerWidth,
    docScrollY:Math.round(scrollY),
    docScroll:Math.round(document.documentElement.scrollHeight-document.documentElement.clientHeight),
    docScrollW:document.documentElement.scrollWidth};});

// Selection state without knowing the theme: --ac is the accent every selected control borders itself with.
// #550 helper B, Kunal's q44 (run-answers q44-answer): the five personas and the Strength slider are on the sheet's own 'Choose your opponent'
// screen (opened by the Computer tile, left by '\u2039 Back', data-ct bot-back), and the time control is ONE dropdown ([data-ct="setup-time"]
// select). So the helpers go to the screen that carries what they are asked about, and the time 'pills' are the dropdown's options
// (selected = the selected option). The assertions below read the same quantities as before.
const PERSONA=/^(Pip|Rosa|Milo|Astrid|Viktor)$/;
const onBots=(b)=>b.page.evaluate(()=>!!document.querySelector('[data-ct="bot-back"]'));
const toBots=async(b)=>{if(!(await onBots(b))){await b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="setup-sheet"]');const e=sh&&[...sh.querySelectorAll('button')].find(x=>(x.innerText||'').trim().split('\n')[0]==='Computer');if(e)e.click();});await b.settle(450);}};
const toMain=async(b)=>{if(await onBots(b)){await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="bot-back"]');if(e)e.click();});await b.settle(400);}};
const GROUP=async(b,re)=>{if(PERSONA.test('Pip')&&new RegExp(re.source).test('Pip'))await toBots(b);else await toMain(b);return GROUP0(b,re);};
const GROUP0=(b,re)=>b.page.evaluate((src)=>{
  const r=new RegExp(src);const sh=document.querySelector('[data-ct="setup-sheet"]');if(!sh)return null;
  const probe=document.createElement('span');probe.style.color='var(--ac)';sh.appendChild(probe);
  const ac=getComputedStyle(probe).color;probe.remove();
  const els=[...sh.querySelectorAll('button,span')].filter(x=>{const q=x.getBoundingClientRect();
    return q.width>1&&q.height>1&&r.test((x.innerText||'').trim().split('\n')[0])&&getComputedStyle(x).borderTopWidth!=='0px';});
  const sel=sh.querySelector('[data-ct="setup-time"] select');const row=sel&&sel.closest('[data-ct="setup-time"]');
  const opts=sel?[...sel.options].filter(o=>r.test(o.textContent.trim())):[];
  if(opts.length){const q=row.getBoundingClientRect();return {ac,items:opts.map(o=>({t:o.textContent.trim(),on:o.selected,h:Math.round(q.height*10)/10,w:Math.round(q.width*10)/10}))};}
  return {ac,items:els.map(x=>{const cs=getComputedStyle(x),q=x.getBoundingClientRect();
    return {t:(x.innerText||'').trim().split('\n')[0],on:cs.borderTopColor===ac,h:Math.round(q.height*10)/10,w:Math.round(q.width*10)/10};})};},re.source);

// Everything horizontal that cannot be recovered on a phone. The persona row and the sheet scroll sideways ON
// PURPOSE, so they are excluded the way gate 40 excludes the review's move strip; what is asserted is that
// nothing ESCAPES the viewport and that the document itself never gains a horizontal scroll.
const HSPILL=(b)=>b.page.evaluate(()=>{
  const sh=document.querySelector('[data-ct="setup-sheet"]');if(!sh)return null;
  const vw=innerWidth,bad=[];
  const inScroller=(e)=>{let p=e.parentElement;while(p&&p!==document.documentElement){const s=getComputedStyle(p);
    if(/auto|scroll/.test(s.overflowX)&&p.scrollWidth>p.clientWidth+1)return true;p=p.parentElement;}return false;};
  for(const e of sh.querySelectorAll('*')){
    const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none')continue;
    const r=e.getBoundingClientRect();if(r.width<1||r.height<1)continue;
    if(r.right>vw+0.5&&!inScroller(e))bad.push({tag:e.tagName.toLowerCase(),right:Math.round(r.right*10)/10,t:(e.innerText||'').replace(/\s+/g,' ').trim().slice(0,26)});}
  return {vw,docScrollW:document.documentElement.scrollWidth,bad:bad.slice(0,5)};});

const FOOT=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="setup-sheet"]');if(!s)return null;
  const d=[...s.querySelectorAll('div')].filter(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&/·/.test(x.innerText||'')&&!/^Build/.test((x.innerText||'').trim()));
  return d.length?d[d.length-1].innerText.replace(/\s+/g,' ').trim():null;});
const START_LABEL=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="setup-sheet"]');if(!s)return null;
  const bs=[...s.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>1&&q.height>1;});
  return bs.length?bs[bs.length-1].innerText.replace(/\s+/g,' ').trim():null;});
const SLIDER=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="setup-sheet"]');if(!s)return null;
  const i=s.querySelector('input[type=range]');if(!i)return null;const q=i.getBoundingClientRect();
  const lab=[...s.querySelectorAll('span')].find(x=>/^≈ \d+ Elo$/.test((x.innerText||'').trim())&&!x.closest('button'));
  return {min:i.min,max:i.max,step:i.step,value:i.value,w:Math.round(q.width*10)/10,label:lab?lab.innerText.trim():null};});
const SET_SLIDER=(b,v)=>b.page.evaluate((v)=>{const i=document.querySelector('[data-ct="setup-sheet"] input[type=range]');
  if(!i)return false;const set=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
  set.call(i,String(v));i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}));return true;},v);
// (d) a drive tap, deliberately programmatic and deliberately NOT locator.click(): reachability is proved by
// REACH() above, never by the fact that the harness managed to press something.
const TAP=async(b,t,wait)=>{if(PERSONA.test(t))await toBots(b);else if(!/^(Start game|Play this position)$/.test(t))await toMain(b);   /* #553 (his pick A on card 87): the start button lost its play sign, so it is named by its words */
  const ok=await b.page.evaluate((s)=>{const sh=document.querySelector('[data-ct="setup-sheet"]');
    if(!sh)return false;const el=[...sh.querySelectorAll('button,span')].find(x=>(x.innerText||'').trim().split('\n')[0]===s);
    if(el){el.click();return true;}
    const sel=sh.querySelector('[data-ct="setup-time"] select');const o=sel&&[...sel.options].find(x=>x.textContent.trim()===s);if(!o)return false;
    const set=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value').set;set.call(sel,o.value);sel.dispatchEvent(new Event('change',{bubbles:true}));return true;},t);
  await b.settle(wait==null?450:wait);return ok;};
const openSetup=async(b)=>{await b.home();await b.tile('Play');await b.settle(600);};

const PGN='[White "Morphy"] [Black "Duke"] 1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 *';
const GEOS=['se','kunal','kunal730','kunal761','390','430'];
// Measured on #386. Both tables are the POINT of this lane: an assertion that runs at one width is not a test.
// "rest" = where Start game sits before anything is scrolled, in the DEFAULT (vs Computer) configuration.
/* #408 MOVED EVERY NUMBER IN THIS TABLE BY EXACTLY +29, AND THE TABLE IS A RECORD RATHER THAN A REQUIREMENT -
   which is the distinction this gate's own header turns on ("this gate tests REACHABILITY and not position").
   R-BS-2 of the board-scan spec reserves the scan message row so the sheet stops moving when a scan starts
   (measured on the shipped #407 release: the sheet's content height jumped 938 -> 966 the moment a scan began,
   28px under the player's thumb). The reserve is 21px of row plus its 8px top margin, and it sits above Start
   game, so Start game moved down by that 29 at EVERY geometry: se 874 -> 903, kunal 808 -> 837, kunal730 and
   kunal761 844 -> 873, 390 and 430 827 -> 856. Uniform, because the reserve is a fixed height and not a
   proportion. TC-PS-007 - a thumb can still reach it by scrolling the overlay's own range - stayed GREEN at all
   six, which is what says this is a cost and not a defect.
   THE COST IS WORTH SEEING PLAINLY: 29px of sheet is now spent on every setup, on every screen, to reserve
   space for a message from a feature whose cloud function is still not deployed (flag
   scan-board-cloud-function-never-deployed). Two cheaper shapes were measured and not taken at #408 - merging
   the message into the helper line's existing row (about +3.5px, but it changes when that helper copy shows,
   and R-BS-6 is AMBER with a recommendation to change nothing), and dropping the helper line's own 7px margin
   (+22px). Flag scan-row-collapses-on-second-tap carries all three with their numbers, because the row's final
   shape is one decision and not three separate nudges. */
// RE-KEYED by formatting audit FMT-A-06/B-05/B-07 (Kunal's pick 12 Nov), measured on trial d2b943f841ec: the overlay's gutters are 12 (were 16), so the
// sheet is 8 wider; its top row starts at TOP_Y 2 (was 8) and Start game is 44 high (was 48), so Start game rests 22 or 23 higher (6 at 390 and
// 430). Was START_REST {se:903,kunal:837,kunal730:873,kunal761:873,'390':856,'430':856}, SHEET_W {se:288,kunal:343,kunal730:343,kunal761:343,'390':358,'430':398}.
// RE-KEYED by #550 helper B (jobs/pages-that-scroll-must-fit-on-one-screen-2026-11-11, AUD-R17), measured on trial bbd1354f35d0: on a phone
// the sheet keeps one 8 rhythm (was 10 under 720 tall, 16 at 720 and over), the helper caption sits in the reserved scan row, the opponent
// icons are 32 and the clock note is one line, so Start game rests at 681 from 375x679 up and 731 at 320x568 - on screen at 375x730 and
// taller (gate 159 TC-INV-08p asserts it fits his phone), still below the fold at 375x679 and 320x568, where TC-PS-007's scroll reaches it.
// Was START_REST {se:881,kunal:814,kunal730:850,kunal761:850,'390':850,'430':850}.
// RE-KEYED by #550 helper B, Kunal's q44: with the personas and the slider on their own screen and the time control one row, the sheet fits
// every phone in this set, 320x568 included, and Start game rests at 448 (463 at 320x568, where the scan buttons' words take two lines).
// Was START_REST {se:731,kunal:681,kunal730:681,kunal761:681,'390':681,'430':681}.
// RE-KEYED by batch 13, Kunal's q10 (Desk, 19 Nov; jobs/coach-mode-...-2026-11-03, TC-R252a): Coach mode is a full-width row of its own
// under White and Black on the Computer sheet (44 and the 8 above it), so Start game rests 52 lower at every geometry 640 and taller, and 22
// lower at 320x568, where the sheet's rows sit 4 apart and the scan buttons' padding is 9 so it still fits (gate 159 TC-INV-08p). Measured on
// trial 27c5fcac6c76. Was START_REST {se:463,kunal:448,kunal730:448,kunal761:448,'390':448,'430':448}.
// RE-KEYED by batch 18 HM22 (seat B8; the second app audit's B4-09): under the Coach mode switch one line says what it does (13px at 1.3, 4 above it), where the sheet has 680 of height
// for it, so Start game rests 21 lower at 375x730 and taller and where it was at 320x568 and 375x679. Was START_REST {se:485,kunal:500,kunal730:500,kunal761:500,'390':500,'430':500}.
const START_REST={se:485,kunal:500,kunal730:521,kunal761:521,'390':521,'430':521};
const SHEET_W   ={se:296,kunal:351,kunal730:351,kunal761:351,'390':366,'430':406};

// CT_PS_BLOCKS=A,B  runs only the named blocks. It exists for the NEGATIVE CONTROLS - proving eight one-line
// breakages red means eight gate runs, and the "Play from here" block costs a full Stockfish analysis each time.
// Unset (the suite's own case) runs everything, so gates.sh is never selective by accident.
const ONLY=(process.env.CT_PS_BLOCKS||'').split(',').map(x=>x.trim()).filter(Boolean);
const blk=(k)=>!ONLY.length||ONLY.indexOf(k)>=0;

L.run(async()=>{
await L.serve();   // two first launches at once would each start the bundle's server

// =========================================================================================================
// PS-A  The sheet as it arrives, at every geometry. TC-PS-001..007.
// The DEFAULT opponent is Computer, so this is the screen every user actually meets - and the variant
// 30-p1-fixes.js does not measure.
// =========================================================================================================
if(blk('A'))for(const geo of GEOS)ST.play('A '+geo,async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'ps-a-'+geo}));await b.open();
  await openSetup(b);
  const sh=await SHEET(b);
  L.say(!!sh,geo+': TC-PS-001 the Play tile on Home opens [data-ct="setup-sheet"] - the only data-ct this whole screen carries',sh);
  L.say(!!sh&&Math.abs(sh.w-SHEET_W[geo])<0.6,geo+': TC-PS-002 the sheet is '+SHEET_W[geo]+' wide - the measured number, not "the same as last time". It is the viewport less the overlay\'s 12px gutters (16 before FMT-B-05), capped at maxWidth 420',{measured:sh&&sh.w,want:SHEET_W[geo]});
  L.say(!!sh&&sh.pos==='fixed'&&/auto|scroll/.test(sh.overflowY),
    geo+': TC-PS-003 the setup screen is a position:fixed overlay that scrolls ITSELF (overflowY '+(sh&&sh.overflowY)+'). This is what makes a sheet taller than the phone recoverable at all, and it is why L.over() - which skips fixed children of #root - cannot see this screen. Any Play-setup assertion built on L.over() is measuring the screen behind the overlay.',sh);
  // #548 item (84), jobs/two-assertions-pin-docscrolly-which-is-zero-by-design-2026-09-28: TC-PS-004 USED TO ASSERT docScroll===0 AND
  // docScrollY===0, which this app holds at 0 BY DESIGN (#root is the scroller; measured 0 at 11 geometries while #root overflowed by
  // 118px), so it could not fail. It now asserts the reading the job asked for: the overlay's OWN scroll range is at least the sheet's
  // excess over the viewport, so a sheet taller than the phone can be scrolled whole into view by the layer TC-PS-003 names.
  L.say(!!sh&&sh.maxScroll>=Math.max(0,sh.h-sh.vh)-1,
    geo+': TC-PS-004 the overlay can scroll the WHOLE sheet into view - its scroll range ('+(sh&&sh.maxScroll)+'px) covers the sheet\'s excess over the viewport ('+(sh?Math.max(0,Math.round(sh.h-sh.vh)):null)+'px). The document is never the scroller here (#root is), so reading docScroll would say "nothing scrolls" whatever the sheet did.',sh);
  const hs=await HSPILL(b);
  L.say(!!hs&&hs.bad.length===0&&hs.docScrollW<=hs.vw+0.5,
    geo+': TC-PS-005 nothing in the sheet escapes the RIGHT edge and document.scrollWidth stays at '+(hs&&hs.vw)+'. Vertical spill inside a scroller is fine; horizontal spill past the viewport cannot be recovered on a phone (flag sweep372-other-lines-320).',hs);

  const st=await REACH(b,'Start game');
  L.note(geo+': Start game at rest '+st.restTop+'..'+st.restBottom+' in a '+st.vh+'-tall viewport; the overlay can scroll '+sh.maxScroll+'px');
  L.say(st.found&&Math.abs(st.restTop-START_REST[geo])<2,
    geo+': TC-PS-006 Start game sits at y='+START_REST[geo]+' at rest, measured. Since Kunal\'s q44 (#550 helper B) it is on screen at rest at every geometry here, 320x568 included - and 30-p1-fixes.js A-13 does not see this because it only ever selects Pass & Play, the one variant short enough to fit.',{measured:st.restTop,want:START_REST[geo],restOn:st.restOn});
  L.say(st.found&&st.onScreen&&st.hit,
    geo+': TC-PS-007 and a thumb CAN get to it: scrolling only the overlay\'s own user-scrollable range brings Start game fully on screen ('+st.top+'..'+st.bottom+' of '+st.vh+') and document.elementFromPoint at the centre of it lands on the button itself, not on something layered over it. Below the fold is not unreachable; not hit-testable is.',st);
  L.say(b.errs.length===0,geo+': zero app errors on the setup screen',b.errs.slice(0,3));
  await b.shot('ps-a-'+geo);
  await b.close();
});

// =========================================================================================================
// PS-B  What choosing an opponent does to the geometry. TC-PS-008..010.
// RE-KEYED by #550 helper B for Kunal's q44: the personas live on their own 'Choose your opponent' screen (the Computer tile opens it), in rows
// that wrap rather than a row that scrolls sideways. What used to be pinned here - the persona row growing 95 -> 170 and pushing Start game
// below the fold at all six geometries - is the defect q44 removed, so the assertions are now that the screen opens, that every persona and
// Start game are on screen at rest, and that choosing the strongest one (whose blurb makes his card taller) still leaves Start game on screen.
// =========================================================================================================
if(blk('B'))for(const geo of GEOS)ST.play('B '+geo,async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'ps-b-'+geo}));await b.open();await openSetup(b);
  await toBots(b);
  const title=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="top-title"]');return t?(t.innerText||'').trim():null;});
  const before=await REACH(b,'Start game');
  const rowBefore=(await GROUP(b,/^(Pip|Rosa|Milo|Astrid|Viktor)$/)).items.filter(x=>x.h>40);
  const vis0=[];for(const n of ['Pip','Rosa','Milo','Astrid','Viktor'])vis0.push(await REACH(b,n));
  await TAP(b,'Viktor',500);
  const rowAfter=(await GROUP(b,/^(Pip|Rosa|Milo|Astrid|Viktor)$/)).items.filter(x=>x.h>40);
  const after=await REACH(b,'Start game');
  const vk0=rowBefore.find(x=>x.t==='Viktor'),vk1=rowAfter.find(x=>x.t==='Viktor');
  L.say(title==='Choose your opponent'&&rowBefore.length===5&&vis0.every(x=>x.restOn),
    geo+': TC-PS-008 the Computer tile opens "Choose your opponent" and all five personas are on screen at rest - no sideways swipe to find one ('+vis0.map(x=>x.label+(x.restOn?'':' OFF')).join(', ')+')',{title,rest:vis0.map(x=>[x.label,x.restOn])});
  L.say(!!vk0&&!!vk1&&vk1.h>vk0.h&&before.restOn&&after.restOn,
    geo+': TC-PS-009 choosing Viktor grows his card ('+(vk0&&vk0.h)+' -> '+(vk1&&vk1.h)+', his blurb) and Start game stays on screen at rest ('+before.restTop+' -> '+after.restTop+' of '+after.vh+')',{before:before.restTop,after:after.restTop,vk:[vk0&&vk0.h,vk1&&vk1.h]});
  L.say(after.onScreen&&after.hit,
    geo+': TC-PS-010 it is still reachable and still hit-testable in the taller sheet ('+after.top+'..'+after.bottom+' of '+after.vh+')',after);
  await b.close();
});

// =========================================================================================================
// PS-C..PS-H  The controls. Driven at four geometries - the 568 floor, 375x730, Kunal's real phone (kunal761,
// 375x761, R19) and a tall one - because these are state assertions with a geometry component, not pure layout.
// [batch 17 B4, QA14; jobs/invariant-2-measures-the-box-not-the-ink, its fresh checker's note (1) of 14 Nov: "gate 45
// block C runs at se, kunal730 and 430, never at kunal761" - so the promoted TC-INV-02e setup-tile ink line had never
// been read on his phone. kunal730 stays for the numbers already pinned there; kunal761 is added, not substituted.]
// =========================================================================================================
if(blk('C'))for(const geo of ['se','kunal730','kunal761','430'])ST.play('C '+geo,async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'ps-c-'+geo}));await b.open();await openSetup(b);

  // ---- PS-C the three opponent tiles. TC-PS-011..014
  const opp=await GROUP(b,/^(Online|Computer|Pass & Play)$/);
  const oppOn=opp.items.filter(x=>x.on);
  L.say(opp.items.length===3,geo+': TC-PS-011 three opponent tiles - Online, Computer, Pass & Play',opp.items.map(x=>x.t+' '+x.w+'x'+x.h));
  L.say(oppOn.length===1&&oppOn[0].t==='Computer',
    geo+': TC-PS-012 exactly ONE is selected on arrival and it is Computer (chess.jsx:2575 useState(\'computer\')). This is why the default screen is the tall one, and why measuring only Pass & Play measures the variant nobody lands on.',opp.items);
  L.say(opp.items.every(x=>x.h>=44),geo+': TC-PS-013 every opponent tile is at least 44px tall (measured '+opp.items[0].h+')',opp.items.map(x=>x.h));
  // TC-INV-02f [#549 item (20); jobs/invariant-2-measures-the-box-not-the-ink]: THE FIRST GATE THAT CALLS gates/lib.js INK_RECT,
  // on the job brief's second worked example. The three tiles' icons are each a 26x26 svg box, so a box reading says they match;
  // INK_RECT reads the painted shapes. The ASSERTION is about the INSTRUMENT, not the icons: every icon is found, INK_RECT unions at
  // least one painted rect, and the ink is at least 0.5px shorter than the box - a helper that returned the box would read 26 = 26 and
  // go red here (its control is the CONTROL-RECORD for TC-INV-02f). The icons' own spread is REPORTED by the TC-INV-02e line beside
  // it and never fails, by the orchestrator's ruling of 4 Nov: promotion waits on the app defects the ink measure finds.
  // RE-KEYED batch 18 HM28 (his answer to question 333): his carved pictures fill the three tiles, so the drawings are read where they still stand, in a page whose pictures do not come; the pictures are three of one size.
  const pics=await b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="setup-sheet"]');return [...(sh?sh.querySelectorAll('button'):[])].filter(x=>/^(Online|Computer|Pass & Play)$/.test((x.innerText||'').trim())).map(x=>{const i=x.querySelector('img[data-cv]'),q=i&&i.getBoundingClientRect();return {t:x.innerText.trim(),w:q?q.width:0,h:q?q.height:0,on:!!i&&i.complete&&i.naturalWidth>0};});});
  L.say(pics.length===3&&pics.every(x=>x.on&&x.w===x.h&&x.h===pics[0].h&&x.h>=26),geo+': TC-INV-02e the three opponent tiles show his pictures, all of one size ('+pics.map(x=>x.t+' '+x.h).join(', ')+')',pics);
  const c=await L.launch(L.geoOpts({geo,name:'ps-c-drawn-'+geo}));await c.ctx.route(/\/icons\//,(r)=>r.abort());await c.open();await openSetup(c);
  const modeInk=await c.page.evaluate((src)=>{const INK=new Function('return ('+src+')')();const sh=document.querySelector('[data-ct="setup-sheet"]');if(!sh)return [];
    return [...sh.querySelectorAll('button,span')].filter(x=>/^(Online|Computer|Pass & Play)$/.test((x.innerText||'').trim().split('\n')[0])&&getComputedStyle(x).borderTopWidth!=='0px').map(x=>{
      const s=x.querySelector('svg'),q=s&&s.getBoundingClientRect(),k=s&&INK(s);
      return {t:(x.innerText||'').trim().split('\n')[0],box:q?Math.round(q.height*100)/100:null,ink:k?Math.round(k.h*100)/100:null,n:k?k.n:0};});},L.INK_RECT);await c.close();
  L.say(modeInk.length===3,geo+': TC-INV-02f PRECONDITION the three opponent tiles were found for the ink read ('+modeInk.length+')',modeInk);
  L.say(modeInk.length===3&&modeInk.every(x=>x.box>0&&x.n>0&&typeof x.ink==='number'&&x.ink<=x.box-0.5),
    geo+': TC-INV-02f gates/lib.js INK_RECT reads the GLYPH, not its box: on each opponent tile icon it unions at least one painted rect and reads an ink height at least 0.5px under the svg box ('+modeInk.map(x=>x.t+' box '+x.box+' ink '+x.ink+' n'+x.n).join(' | ')+')',modeInk);
  {const ik=modeInk.map(x=>x.ink).filter(x=>typeof x==='number');const isp=ik.length>1?Math.max(...ik)-Math.min(...ik):0;
   const bx=modeInk.map(x=>x.box).filter(x=>typeof x==='number');const bsp=bx.length>1?Math.max(...bx)-Math.min(...bx):0;
   /* #550 answer a5 [the orchestrator's ruling a5]: PROMOTED. The three icons now paint one height (AppIcon eq), so a spread past 1px is red */
   L.say(ik.length===3&&isp<=1.0,geo+': TC-INV-02e the Play setup opponent tiles\' icons PAINT one height - ink spread '+isp.toFixed(2)+'px, ceiling 1px (box spread '+bsp.toFixed(2)+'px; '+modeInk.map(x=>x.t+' '+x.ink).join(', ')+')',modeInk);}
  await TAP(b,'Pass & Play',500);
  const noSlider=await SLIDER(b);
  const pp=await SHEET(b);
  L.say(noSlider===null,geo+': TC-PS-014 Pass & Play drops the persona row, the colour row and the strength slider - there is no input[type=range] on screen at all, which is exactly why its sheet fits ('+pp.h+' tall, overlay scroll '+pp.maxScroll+') where the Computer sheet does not');
  await TAP(b,'Computer',500);

  // ---- PS-D the five personas. TC-PS-015..019
  const per=await REACH(b,'Pip');
  L.say(per.found,geo+': TC-PS-015 the persona row is on screen');
  const names=['Pip','Rosa','Milo','Astrid','Viktor'],elos=[500,900,1300,1900,2350];
  const chips=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="setup-sheet"]');
    return [...s.querySelectorAll('button')].filter(x=>/≈ \d+ Elo/.test(x.innerText||'')).map(x=>(x.innerText||'').replace(/\s+/g,' ').trim());});
  const ok=names.every((n,i)=>chips.some(c=>c.startsWith(n+' ≈ '+elos[i]+' Elo')));
  L.say(chips.length===5&&ok,geo+': TC-PS-016 five personas, each naming its exact Elo: Pip 500, Rosa 900, Milo 1300, Astrid 1900, Viktor 2350',chips);
  const reaches=[];for(const n of names)reaches.push(await REACH(b,n));
  const atRest=reaches.filter(x=>x.restOn).map(x=>x.label);
  L.say(reaches.every(x=>x.onScreen&&x.hit),
    geo+': TC-PS-017 every one of the five can be brought fully on screen AND is hit-testable there - the row is a horizontal scroller, so the ones off the right edge are swiped to, not lost. Reached by scrolling the row for real, never by scrollIntoView.',reaches.map(x=>x.label+' rest.right='+x.restRight+' -> '+x.left+'..'+x.right+' hit='+x.hit));
  L.say(reaches[4].restOn,
    geo+': TC-PS-018 Viktor IS visible at rest - his right edge is at '+reaches[4].restRight+' against a '+reaches[4].vw+'px viewport (since q44 the personas wrap on their own screen; before it the strongest opponent always cost a sideways swipe). Visible at rest here: '+atRest.join(', '),{restRight:reaches[4].restRight,vw:reaches[4].vw,atRest});
  await TAP(b,'Milo',500);
  const perOn=(await GROUP(b,/^(Pip|Rosa|Milo|Astrid|Viktor)$/)).items.filter(x=>x.on&&x.h>40);
  L.say(perOn.length===1&&perOn[0].t==='Milo',geo+': TC-PS-019 tapping one persona selects exactly one',perOn);

  // ---- PS-E the strength slider. TC-PS-020..025
  let sl=await SLIDER(b);
  L.say(!!sl&&sl.min==='400'&&sl.max==='2400'&&sl.step==='25',
    geo+': TC-PS-020 the strength slider runs 400 to 2400 in steps of 25 (ELO_MIN/ELO_MAX, chess.jsx:1557)',sl);
  L.say(!!sl&&sl.value==='1300'&&sl.label==='≈ 1300 Elo',
    geo+': TC-PS-021 choosing Milo drives the slider to his Elo and the readout to "≈ 1300 Elo" - the persona chips and the slider are one value, not two',sl);
  await SET_SLIDER(b,1900);await b.settle(400);
  const at1900=(await GROUP(b,/^(Pip|Rosa|Milo|Astrid|Viktor)$/)).items.filter(x=>x.on&&x.h>40);
  L.say(at1900.length===1&&at1900[0].t==='Astrid'&&(await FOOT(b)).startsWith('vs Astrid'),
    geo+': TC-PS-022 and it works the other way: dragging the slider onto a persona\'s exact Elo selects that persona',{sel:at1900,foot:await FOOT(b)});
  await SET_SLIDER(b,1925);await b.settle(400);
  const at1925=(await GROUP(b,/^(Pip|Rosa|Milo|Astrid|Viktor)$/)).items.filter(x=>x.on&&x.h>40);
  L.say(at1925.length===0&&(await FOOT(b))==='vs Computer · White · No clock',
    geo+': TC-PS-023 one step off a persona\'s Elo (1925) deselects every chip and the footer falls back to the unnamed "vs Computer". botForElo is an EXACT match (chess.jsx:1550), so only 5 of the slider\'s 81 stops name an opponent - and the app\'s own default, 800, is not one of them.',{sel:at1925,foot:await FOOT(b),elo:(await SLIDER(b)).value});
  await SET_SLIDER(b,2400);await b.settle(400);
  L.say((await SLIDER(b)).label==='≈ 2400 Elo'&&(await FOOT(b))==='vs Computer · White · No clock',
    geo+': TC-PS-024 the slider\'s top end is 2400 but the strongest persona is Viktor at 2350, so the maximum strength in the app has no face and no name',{foot:await FOOT(b)});
  await SET_SLIDER(b,400);await b.settle(400);
  L.say((await SLIDER(b)).label==='≈ 400 Elo'&&(await FOOT(b))==='vs Computer · White · No clock',
    geo+': TC-PS-025 and the bottom end, 400, is below Pip\'s 500 and is equally unnamed',{foot:await FOOT(b)});
  await TAP(b,'Milo',450);

  // ---- PS-F colour. TC-PS-026..028
  const col0=await GROUP(b,/^(White|Black)$/);
  const on0=col0.items.filter(x=>x.on);
  L.say(col0.items.length===2&&on0.length===1&&on0[0].t==='White',
    geo+': TC-PS-026 two colour buttons, White selected by default (chess.jsx:2853 useState(\'w\'))',col0.items);
  L.say(col0.items.every(x=>x.h>=44),geo+': TC-PS-027 both colour buttons are at least 44px tall (measured '+col0.items[0].h+')',col0.items.map(x=>x.h));
  await TAP(b,'Black',400);
  const on1=(await GROUP(b,/^(White|Black)$/)).items.filter(x=>x.on);
  L.say(on1.length===1&&on1[0].t==='Black'&&/· Black ·/.test(await FOOT(b)),
    geo+': TC-PS-028 tapping Black moves the selection and the footer follows it',{sel:on1,foot:await FOOT(b)});
  await TAP(b,'White',400);

  // ---- PS-G time control. TC-PS-029..033
  const tc=await GROUP(b,/^(No clock|\d+ min|\d\+\d)$/);
  const tcOn=tc.items.filter(x=>x.on);
  L.say(tc.items.length===9,geo+': TC-PS-029 nine time controls: No clock plus the eight in TIME_CONTROLS (chess.jsx:1561)',tc.items.map(x=>x.t));
  L.say(tcOn.length===1&&tcOn[0].t==='No clock',geo+': TC-PS-030 No clock is selected on arrival and it is the only one selected',tc.items);
  await TAP(b,'3+1',400);
  const tc2=(await GROUP(b,/^(No clock|\d+ min|\d\+\d)$/)).items.filter(x=>x.on);
  L.say(tc2.length===1&&tc2[0].t==='3+1'&&/· 3\+1$/.test(await FOOT(b)),
    geo+': TC-PS-031 picking one moves the selection and the footer names it',{sel:tc2,foot:await FOOT(b)});
  // THE CROSS-OPPONENT STATE. Two taps from the default screen.
  await TAP(b,'Online',600);
  // #400 CLOSED THIS DEFECT AND THE PIN MOVES WITH IT rather than being deleted (CLAUDE.md). What this used to
  // pin: switching to Online with 3+1 selected showed FOUR "Time per move" pills with NONE selected, because
  // timeCtrl was still {label:'3+1'} so `!timeCtrl` was false and no CORR_CONTROLS label matched - no state on
  // screen said what the game would use, and Continue proceeded anyway. #400 (R-OC-1/R-OC-2) shows the live row
  // for an online game and keeps the selection, so the answer is now on screen. This assertion went RED on the
  // #400 bundle before being rewritten, which is the gate doing its job: it detected the behaviour moving, in the
  // good direction, from a different driver and different geometries than gate 25-online-clocks uses.
  const onlLive=(await GROUP(b,/^(No clock|\d+ min|\d\+\d)$/)).items;
  const onlCorr=(await GROUP(b,/^(No limit|\d days? \/ move)$/)).items;
  const onlSel=[...onlLive,...onlCorr].filter(x=>x.on);
  L.say(onlLive.length===9&&onlSel.length===1&&onlSel[0].t==='3+1',
    geo+': TC-PS-032 the blitz control a player picked SURVIVES the switch to Online, and the live row is on screen there to show it - nine live pills plus the day limits, with exactly one selection across both rows. Before #400 this screen offered no minute clocks for an online game at all and showed four day pills with nothing selected',{live:onlLive.length,corr:onlCorr.length,selected:onlSel});
  L.say(onlCorr.length===3&&!onlCorr.some(x=>x.t==='No limit'),
    geo+': TC-PS-032b the day-limit row no longer carries its own "No limit" null pill - the null option lives ONCE, as "No clock" in the live row above, because two null pills keyed off the same !timeCtrl state both lit up at once and the screen showed two selections for one setting',onlCorr.map(x=>x.t));
  const okDay=await TAP(b,'3 days / move',400);
  // TC-PS-033's STEP, ASSERTED BEFORE ITS CLAIM [#546, item (61); jobs/gate-45-tc-ps-038-and-tc-ps-033-pass-when-the-step-
  // they-test-never-happened-so-each-rests-on-a-neighbouring-assertion-2026-10-23]. TAP returns false on a miss and never
  // throws, and every call site here discarded it - so the case below read "the day limit did not follow you back" over a
  // screen where the day limit was never picked. Now: the tap landed, the day-limit pill is the ONE selection, and no live
  // pill is lit, as its own line, so a miss is a red that names the step.
  const dayLive=(await GROUP(b,/^(No clock|\d+ min|\d\+\d)$/)).items.filter(x=>x.on);
  const dayCorr=(await GROUP(b,/^(No limit|\d days? \/ move)$/)).items.filter(x=>x.on);
  L.say(okDay&&dayCorr.length===1&&dayCorr[0].t==='3 days / move'&&dayLive.length===0,
    geo+': TC-PS-033 PRECONDITION the "3 days / move" tap landed and it is the only selection - no live pill is lit - so the claim below is about a day limit that was really chosen',{tapped:okDay,corr:dayCorr,live:dayLive});
  const okComp=await TAP(b,'Computer',600);
  const back=await GROUP(b,/^(No clock|\d+ min|\d\+\d)$/);
  const footBack=await FOOT(b);
  // #400 CLOSED THIS ONE TOO, and it was the worse half. What it used to pin: pick "3 days / move" under Online,
  // switch back to Computer, and all nine Computer pills read unselected while the FOOTER named the correspondence
  // limit as the time control of a local game against Stockfish - from a list this screen does not offer and
  // cannot select back. #400's R-OC-2 clears a corr limit when the opponent stops being online. NOTE FOR WHOEVER
  // READS THE #400 DIFF: the first version of that fix went on the MENU's opponent spans (chess.jsx:6990) and NOT
  // on this sheet's opponent buttons (chess.jsx:6701), so this very assertion would still have been red - the
  // antagonist pass found it, and this gate would have caught it independently.
  const backSel=back.items.filter(x=>x.on);
  L.say(okComp&&backSel.length===1&&backSel[0].t==='No clock'&&!/\/ move$/.test(footBack),
    geo+': TC-PS-033 a correspondence day-limit does NOT follow the player back into a local game: exactly one live pill is selected ("No clock") and the footer reads "'+footBack+'" with no per-move limit in it. Before #400 nine pills read unselected and the footer named a multi-day limit on a game against Stockfish',{selected:backSel,foot:footBack});
  await TAP(b,'No clock',400);

  // ---- PS-H the footer line. TC-PS-034..036
  await TAP(b,'Milo',450);
  L.say((await FOOT(b))==='vs Milo · White · No clock',
    geo+': TC-PS-034 the footer states the three choices in order - opponent, colour, clock. It is the only line on the screen that says what is about to start.',await FOOT(b));
  await TAP(b,'Pass & Play',550);
  L.say((await FOOT(b))==='Pass & play on one device · No clock'&&(await START_LABEL(b))==='Start game',
    geo+': TC-PS-035 Pass & Play restates itself as "Pass & play on one device · No clock" and keeps the clock choice across the opponent switch',{foot:await FOOT(b),label:await START_LABEL(b)});
  await TAP(b,'Online',600);
  L.say((await FOOT(b))==='Online · play a friend by invite code'&&(await START_LABEL(b))==='Continue →',
    geo+': TC-PS-036 Online names no clock and no colour, and the button becomes "Continue →" because the next screen is where the game is actually made',{foot:await FOOT(b),label:await START_LABEL(b)});
  L.say(b.errs.length===0,geo+': zero app errors across the control sweep',b.errs.slice(0,3));
  await b.close();
});

// =========================================================================================================
// THE ERRS ALLOWANCE, ANCHORED AND SHARED [#546, item (62)]. Block I filtered /RuntimeError: unreachable/ anywhere in the
// text and block J allowed nothing, so the two blocks measured "no app error" by two different rules. The engine trap
// arrives as exactly 'PAGEERROR RuntimeError: unreachable' (lib.js prefixes page errors; measured in 545-all.log).
const ERR_ALLOWED=/^PAGEERROR RuntimeError: unreachable\b/;
// AND THE COLLECTOR IS SHOWN ALIVE. "zero errors" over a listener that stopped listening is an empty denominator, so
// each block ends by throwing one error of its own in the page and asserting the collector caught it.
const ERRS_LIVE=async(b,tag)=>{const n0=b.errs.length;
  await b.page.evaluate(()=>{setTimeout(()=>{throw new Error('ct-errs-probe');},0);});await b.settle(200);
  const got=b.errs.slice(n0).some(e=>/ct-errs-probe/.test(e));
  L.say(got,tag+': the error collector is live - an error thrown in the page now is caught, so the zero above is a measurement',{caught:got});};
// PS-I  "Play from here" - setup arriving from a review. TC-PS-037..040.
// [#547, item (22)] the two 429cdb8 records below read FAULT on 29b60c2 (gate 45's L.say set changed after 429cdb8), so both
// controls were RE-RUN on the current file (unchanged since 29b60c2) and re-recorded naming 29b60c2; the 429cdb8 lines are retired.
// CONTROL-RECORD: 29b60c2 2026-11-03 total=13 red=4 scope=blocks:I how=trial bundle 9150269e7094 renames the banner's text ('Continuing' -> 'Carrying on') so the banner is not found - TC-PS-037 and TC-PS-038 red at se and kunal730, 9 green [#547 item (22), re-run of #546 item (61)'s control]
// CONTROL-RECORD: 29b60c2 2026-11-03 total=88 red=6 scope=blocks:C how=gate mutant aims the day-limit tap at '9 days / move', which does not exist, so TAP misses - TC-PS-033 PRECONDITION and TC-PS-033 red at se, kunal730 and 430, 82 green, served trial df679e0fb534 [#547 item (22), re-run of #546 item (61)'s control]
// Two geometries: the 568 floor and Kunal's real phone. Each needs a real analysis, so this is the slow block.
// =========================================================================================================
if(blk('I'))for(const geo of ['se','kunal730'])ST.play('I '+geo,async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'ps-i-'+geo,store:{ct_pool:'3',ct_revmig339:'1',ct_revCompact:'1'}}));await b.open();
  await b.tile('Review');
  await b.page.locator('textarea').first().fill(PGN);
  await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});
  await b.settle(400);
  await b.tapText(/^Start review/,{wait:900}).catch(()=>{});
  await b.settle(500);
  // three plies in, so the side to move is BLACK and the preselect is a real claim rather than the default
  for(let i=0;i<3;i++){await b.page.locator('[aria-label="Next move"]').first().click();await b.settle(220);}
  const ply=await b.text('[data-ct="rev-move-line"]');
  await b.tapCt('rev-more',800);
  await b.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:1000});
  await b.settle(500);
  const ban=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="setup-sheet"]');if(!s)return null;
    const d=[...s.querySelectorAll('div')].find(x=>/Continuing from your reviewed position/.test(x.innerText||'')&&x.children.length<=2);
    const pc=document.querySelector('[data-ct="play-context"]');
    return {sheet:true,present:!!d,ct:d?d.getAttribute('data-ct'):null,
      t:d?d.innerText.replace(/\s+/g,' ').trim():null,h:d?Math.round(d.getBoundingClientRect().height):null,
      pcPresent:!!pc,pcInk:pc?pc.innerText.replace(/[\s\u00a0]+/g,''):null};});
  L.note(geo+': came from '+JSON.stringify(ply));
  L.say(!!ban&&ban.present&&/^♟ Continuing from your reviewed position\. You'll play Black \(the side to move\)(?: —|:) switch the color below if you'd rather take the other side\.$/.test(ban.t),
    geo+': TC-PS-037 the setup sheet opens with the banner, word for word, naming the side to move',ban);
  /* ban.present FIRST [#546, item (61)]: ct is null when the banner is ABSENT, so without it this line passed over a
     screen with no banner at all and only TC-PS-037's red said so. */
  L.say(!!ban&&ban.present&&ban.ct===null&&ban.pcPresent&&ban.pcInk==='',
    geo+': TC-PS-038 the banner carries NO data-ct. [data-ct="play-context"] IS in the DOM - it is the live game\'s opening row rendering under the overlay - and it carries no ink at all there (its text is a lone non-breaking space). TEST-CASES-REVIEW.md TC-RL-086 names play-context as the carrier of this string; it is not, and a gate written from that case asserts on the wrong element.',ban);
  const col=(await GROUP(b,/^(White|Black)$/)).items;
  L.say(col.filter(x=>x.on).length===1&&col.find(x=>x.on).t==='Black'&&(await FOOT(b))==='vs Computer · Black · No clock',
    geo+': TC-PS-039 the colour preselected is the SIDE TO MOVE at that ply (Black after 2.Nf3), not the reviewer\'s own side, and the footer agrees. US-RF28 (claude/stories/REVIEW-SUITE-FULL.md) asks for "my side"; this is what the build does (chess.jsx:8295 setPColor(boardGame.turn)).',{col,foot:await FOOT(b)});
  const st=await REACH(b,'Play this position');
  L.say((await START_LABEL(b))==='Play this position'&&st.found&&st.onScreen&&st.hit,
    geo+': TC-PS-040 the button relabels itself "Play this position", and it is reachable and hit-testable at '+st.top+'..'+st.bottom+' of '+st.vh+' (at rest it sits at '+st.restTop+', below the fold at both geometries)',st);
  await b.shot('ps-i-'+geo);
  const bad=b.errs.filter(e=>!ERR_ALLOWED.test(e));
  L.say(bad.length===0,geo+': no app error beyond the allowed engine trap',bad.slice(0,2));
  await ERRS_LIVE(b,geo+' I');
  await b.close();
});

// =========================================================================================================
// PS-J  Leaving the screen - the only two ways out. TC-PS-041..043.
// CONTROL-RECORD: b4d4792 2026-10-30 total=19 red=2 scope=blocks:J how=trial bundle 4348d577958a flips the board for every computer game whatever colour was chosen - both TC-PS-042 WHITE POSE lines red, the Black-only TC-PS-042 green [#546 item (62)]
// CONTROL-RECORD: 8c9a628 2026-11-05 total=190 red=2 scope=trial:b139fbd4a4f9 how=#548 control for item (84): setup-sheet marginBottom -400 plus a 130vh block in play - TC-PS-043b red at se and kunal730; TC-PS-004 itself did NOT go red on this bundle, so this record does not show the (84) assertion can fail
// CONTROL-RECORD: 569e158 2026-11-06 total=79 red=10 scope=blocks:K how=trial nc 9457a7d0659c is HEAD before #549 item (39), the selected tile printing bt.elo - the ten TC-PS-044 (6) tile lines red at kunal761 and se, 69 green; a second trial 5f2fbf25893d with the bar reading bot.elo gave 59/20, the (4) and (6) bar lines red [#549 item (39)]
// CONTROL-RECORD: cc278cb4 2026-12-08 total=111 red=5 scope=trial:b83b32558dbf how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): '▶ ' put back on Start game and Play this position (blocks C and I, CT_PS_BLOCKS=C,I) - red: TC-PS-035, TC-PS-040; CT_SRC the mutant's chess.jsx
// =========================================================================================================
if(blk('J'))for(const geo of ['se','kunal730'])ST.play('J '+geo,async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'ps-j-'+geo}));await b.open();await openSetup(b);
  await TAP(b,'Milo',450);await TAP(b,'Black',400);
  await TAP(b,'Start game',1500);
  const after=await b.page.evaluate(()=>({sheet:!!document.querySelector('[data-ct="setup-sheet"]'),
    home:!!document.querySelector('[data-ct="play-home"]')}));
  const bd=await b.board();
  // TC-PS-041 IS THREE PROPERTIES AND NOW THREE LINES [#546, item (62); jobs/gate-45s-colour-assertion-only-ever-taps-
  // black-so-a-build-that-always-flips-the-board-passes-it-2026-10-23]. One welded L.say could not say WHICH failed.
  L.say(!after.sheet,geo+': TC-PS-041 Start game dismisses the setup sheet',{after});
  L.say(!!bd,geo+': TC-PS-041b and lands on a painted board',{board:bd&&{x:Math.round(bd.x),y:Math.round(bd.y),w:Math.round(bd.w)}});
  L.say(after.home,geo+': TC-PS-041c with the live Play chrome (the play-home control) on screen',{after});
  L.say(!!bd&&bd.flip===true,
    geo+': TC-PS-042 and the colour chosen is honoured - Black was selected, so the board comes up flipped',{flip:bd&&bd.flip});
  // TC-PS-043's NEGATIVE HALF, ASSERTED: leaving setup starts nothing, so the live game's move row is the same text
  // before the sheet opens and after "‹ Home" closes it. And Home is identified by its own control, not by a text
  // heuristic that any panel reading "Play" satisfies.
  const rowBefore=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
  await openSetup(b);
  await b.tapCt('setup-home',700);   // batch 18 LY24: the sheet's Home is the house corner (data-ct setup-home), the '‹ Home' pill is gone
  const left=await b.page.evaluate(()=>!!document.querySelector('[data-ct="setup-sheet"]'));
  const rowAfter=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
  const homeScreen=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-menu"]');if(!e)return false;const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight;});
  L.say(!left&&homeScreen,geo+': TC-PS-043 "‹ Home" leaves setup and returns to Home - identified by Home\'s own menu control on screen',{sheetStill:left,homeMenu:homeScreen});
  L.say(rowBefore!==null&&rowAfter===rowBefore,geo+': TC-PS-043b and starts nothing - the live game\'s move row reads the same before the sheet opened and after it closed',{before:rowBefore,after:rowAfter});
  const badJ=b.errs.filter(e=>!ERR_ALLOWED.test(e));
  L.say(badJ.length===0,geo+': no app error beyond the allowed engine trap, leaving the screen (the same anchored allowance as block I)',badJ.slice(0,3));
  await ERRS_LIVE(b,geo+' J');
  await b.close();
});
// TC-PS-042's OTHER HALF [#546, item (62)]. The block above only ever taps Black, so a build that ignored the choice and
// always flipped the board passed it. White is also the DEFAULT and the side Kunal plays most.
if(blk('J'))for(const geo of ['se','kunal730'])ST.play('J white '+geo,async()=>{
  const b=await L.launch(L.geoOpts({geo,name:'ps-j-white-'+geo}));await b.open();await openSetup(b);
  const okW=(await TAP(b,'Milo',450))&&(await TAP(b,'White',400));
  await TAP(b,'Start game',1500);
  const bd=await b.board();
  L.say(okW&&!!bd&&bd.flip===false,
    geo+': TC-PS-042 WHITE POSE the colour chosen is honoured the other way too - White was selected, so the board comes up NOT flipped',{tapped:okW,flip:bd&&bd.flip});
  await b.close();
});

  // TC-PL-047 (US-PL-19), #547 item (141): EVERY COMPUTER OPPONENT CAN BE FOUND. Pre-fix the 520px row sat in a 343px scroller at 375
  // (288 at 320): Astrid cut, Viktor - the strongest - wholly off the edge, nothing saying the row moves.
  for(const size of ['kunal730','se'])ST.play('TC-PL-047 '+size,async()=>{for(const geo of [size]){   // one round: the lines below are as they were, `continue` and all
    const b=await L.launch(L.geoOpts({geo,name:'bot-row-more-'+geo}));await b.open();
    let ok=true;try{await b.tile('Play');await b.tapText(/^Computer$/).catch(()=>{});await b.settle(600);}catch(e){ok=false;}
    const rd=()=>b.page.evaluate(()=>{const tiles=[...document.querySelectorAll('button')].filter(x=>/Elo/.test(x.innerText||'')&&x.getBoundingClientRect().height>30);if(!tiles.length)return null;
      let row=tiles[0].parentElement;while(row&&!(/auto|scroll/.test(getComputedStyle(row).overflowX)))row=row.parentElement;if(!row||row===document.documentElement||row===document.body)row=document.querySelector('[data-ct="bot-row"]');/* #550 q44: the personas wrap on their own screen, so the row is the bot-row itself */if(!row)return null;const rr=row.getBoundingClientRect();
      const last=tiles[tiles.length-1].getBoundingClientRect();const c=document.querySelector('[data-ct="bot-row-more"]');let chip=null;
      if(c){const q=c.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);chip={self:!!h&&(h===c||c.contains(h)),inRow:q.left>=rr.left-0.5&&q.right<=rr.right+0.5,cx:q.left+q.width/2,cy:q.top+q.height/2};}
      return {n:tiles.length,lastIn:last.right<=rr.right+0.5,sl:row.scrollLeft,chip};});
    let r=await rd();
    if(!L.say(ok&&!!r&&r.n===5,geo+': TC-PL-047 PRECONDITION the opponent row is on screen with its five bots and its scroller is found',r)){await b.close();continue;}
    if(!r.lastIn){
      L.say(!!r.chip&&r.chip.self&&r.chip.inRow,geo+': TC-PL-047 the strongest bot is off the row\'s edge, so a "more" chip is painted inside the row and taps to itself',r);
      let k=0;for(;k<4&&r.chip;k++){await b.page.mouse.click(r.chip.cx,r.chip.cy);await b.page.waitForTimeout(300);r=await rd();}
      L.say(r.lastIn&&!r.chip,geo+': TC-PL-047 tapping it brings the last bot fully into the row, and then the chip goes ('+k+' taps)',r);
    }else L.note(geo+': TC-PL-047 every bot fits here, so no chip is required - not credited as a pass');
    await b.close();
  }});
// PS-K  THE NUMBER SHOWN ABOUT THE OPPONENT IS THE NUMBER IT IS SET TO. TC-PS-044 (US-PL-23).
// [#549 item (39); jobs/bench-the-player-bar-prints-the-stale-bot-label-for-every-live-game-2026-10-08, Kunal chose
// "name-stays" on questions/bot-strength-shown-on-tile-and-bar-2026-10-10; it carries the tile half of
// jobs/bot-tile-advertises-the-nominal-rating-while-the-live-strength-is-elsewhere-and-off-screen-2026-09-29.]
// The adaptive ladder moves ct_elo by 50 after every result and leaves the chosen character (ct_bot) where it is.
// For each of the five characters at Kunal's phone and the 320 floor: tap its tile and Start (read point 2), resign
// the game at move 0 - a real player action that scores, see chess.jsx "#466: A BOARD ENDING THE PLAYER DID NOT PLAY"
// (read point 4), then reopen the sheet via Home -> Play and press Start without tapping the tile again (read point 6).
// At every read point the computer's bar ([data-ct^="pbar-rating-"]) must print exactly ct_elo, and at 6 the
// SELECTED tile (the one carrying its blurb, found by its TEXT, not by any hook this build added) must print ct_elo too.
// PRECONDITIONS are their own lines: the tile tap set ct_elo to the nominal value, and the resign MOVED it by -50 -
// without the second, every "equals ct_elo" below would be satisfied by a ladder that never moved.
// A WIN IS NOT DRIVEN: no input in this suite makes the computer lose (see
// jobs/two-elomsg-branches-are-unreachable-by-every-input-in-the-suite-2026-09-29); chess.jsx's ladder line is
// `cpuElo+(winner===pColor?50:-50)`, so the direction does not change which value the readers print. Said by L.note.
// CT_PS_BLOCKS=K runs only this block.
const BOTS_K=[['Pip',500],['Rosa',900],['Milo',1300],['Astrid',1900],['Viktor',2350]];
const RD_K=async(b)=>{await toBots(b);return RD_K0(b);};   // #550 q44: the tiles and the slider are read on 'Choose your opponent' (a no-op once the sheet is closed)
const RD_K0=(b)=>b.page.evaluate(()=>{let elo=null;try{elo=localStorage.getItem('ct_elo');}catch(e){}
  const bar=[...document.querySelectorAll('[data-ct^="pbar-rating-"]')].map(e=>(e.innerText||'').trim());
  const bars=[...document.querySelectorAll('[data-ct="pbar-top"],[data-ct="pbar-bottom"]')].map(e=>(e.innerText||'').replace(/\s+/g,' ').trim());
  const sh=document.querySelector('[data-ct="setup-sheet"]');let tiles=[];
  if(sh)tiles=[...sh.querySelectorAll('button')].map(x=>(x.innerText||'').trim()).filter(t=>/^(Pip|Rosa|Milo|Astrid|Viktor)\n≈ \d+ Elo/.test(t))
    .map(t=>{const ln=t.split('\n');return {name:ln[0],elo:(ln[1].match(/\d+/)||[''])[0],on:ln.length>=3};});
  const sl=sh&&sh.querySelector('input[type="range"]');
  return {elo,bar,bars,tiles,sel:tiles.filter(t=>t.on),slider:sl?sl.value:null};});
if(blk('K')){
  const P=require('../drive/play');
  // Each run is DATA: its geometry and which bot (if any) also gets the re-tap and slider sub-block (ACCEPTANCE C and D).
  // The sub-block belongs to its run, never to a geometry NAME compared in code [#549 veto A1-R2].
  const RUNS_K=[{geo:'kunal761',reTapBot:'Pip'},{geo:'se',reTapBot:null}];
  for(const run of RUNS_K)for(const [bot,nom] of BOTS_K)ST.play('K '+run.geo+' '+bot,async()=>{const geo=run.geo;
    const tag=geo+' '+bot;const b=await L.launch(L.geoOpts({geo,name:'ps-k-'+geo+'-'+bot.toLowerCase()}));await b.open();await openSetup(b);
    let ok=(await TAP(b,'Computer',300))&&(await TAP(b,bot,400))&&(await TAP(b,'White',300));
    const r1s=await RD_K(b);
    ok=ok&&(await TAP(b,'Start game',1500));
    const r2=await RD_K(b);
    /* RE-KEYED AT #550 item (58) [jobs/auditor-424-p2-findings-2026-09-27 second pass]: the New Game sheet's choices are PENDING until Start,
       so the tile tap no longer writes ct_elo while the sheet is up - the sheet's own tile and slider carry the pending strength, and ct_elo
       takes it at Start. Measured on 558424b's bundle 08869263d133 (before) the tap wrote ct_elo at once; on 8030065fed0f it reads 800 until Start. */
    L.say(ok&&r1s.sel.length===1&&r1s.sel[0].name===bot&&r1s.sel[0].elo===String(nom)&&r1s.slider===String(nom)&&r2.elo===String(nom)&&r2.bars.some(t=>new RegExp('\\b'+bot+'\\b').test(t)),tag+': TC-PS-044 PRECONDITION tapping '+bot+' set the sheet\'s strength to its starting '+nom+', Start set ct_elo to it, and the game against '+bot+' is running',{ok,r1s:{elo:r1s.elo,sel:r1s.sel,slider:r1s.slider},elo2:r2.elo,bars:r2.bars});
    L.say(r2.bar.length===1&&r2.bar[0]===r2.elo,tag+': TC-PS-044 (2) at the start the computer\'s bar prints exactly ct_elo',{bar:r2.bar,elo:r2.elo});
    /* RE-KEYED [#557 batch 18 B11, PL14]: a game he has not moved in is called off and moves no strength (gate 488), so he plays 1.e4 before resigning */
    let okR=true;try{await b.move('e2','e4',0);await P.waitPlies(b,2,20000);await b.settle(300);await P.tapBtn(b,/^More$/,500);await P.tapBtn(b,/^Resign$/,600);await P.tapBtn(b,/^Tap again to resign$/,1100);await b.settle(3000);}catch(e){okR=false;}
    const r4=await RD_K(b);
    L.say(okR&&r4.elo===String(Math.max(400,nom-50)),tag+': TC-PS-044 PRECONDITION the resignation moved ct_elo by -50 to '+(nom-50)+' while '+bot+' stays chosen',{okR,elo:r4.elo});
    L.say(r4.bar.length===1&&r4.bar[0]===r4.elo,tag+': TC-PS-044 (4) after the result the computer\'s bar prints exactly ct_elo, not '+bot+'\'s starting '+nom,{bar:r4.bar,elo:r4.elo});
    await openSetup(b);
    const r5=await RD_K(b);
    L.say(r5.sel.length===1&&r5.sel[0].name===bot&&r5.sel[0].elo===r5.elo,tag+': TC-PS-044 (6) on the reopened sheet '+bot+'\'s selected tile prints ct_elo ('+r5.elo+'), the strength it is set to, not its starting '+nom,{sel:r5.sel,elo:r5.elo});
    let okS=true;try{await P.tapStart(b,1500);}catch(e){okS=false;}
    const r6=await RD_K(b);
    L.say(okS&&r6.bar.length===1&&r6.bar[0]===r6.elo&&r6.bars.some(t=>new RegExp('\\b'+bot+'\\b').test(t)),tag+': TC-PS-044 (6) the next game\'s bar still names '+bot+' and prints exactly ct_elo ('+r6.elo+')',{okS,bar:r6.bar,bars:r6.bars,elo:r6.elo});
    if(run.reTapBot===bot){
      // ACCEPTANCE C and D of the job's START_HERE card: tapping the tile again resets to the starting number, and a slider
      // drag off the ladder clears the character (the path that already called setSelBot).
      await openSetup(b);await TAP(b,'Pip',400);const rc=await RD_K(b);
      L.say(rc.slider==='500'&&rc.sel.length===1&&rc.sel[0].elo==='500',tag+': TC-PS-044 tapping Pip\'s tile again resets the strength to its starting 500, and the tile says so',{elo:rc.elo,sel:rc.sel});
      await SET_SLIDER(b,625);await b.settle(400);const rd=await RD_K(b);
      L.say(rd.slider==='625'&&rd.sel.length===0&&rd.tiles.length===5,tag+': TC-PS-044 a slider move off the ladder (625) clears the character: no tile is selected, so none can claim a number',{elo:rd.elo,sel:rd.sel,n:rd.tiles.length});
    }
    L.say(b.errs.filter(e=>!ERR_ALLOWED.test(e)).length===0,tag+': TC-PS-044 zero app errors outside the engine-trap allowance',b.errs.slice(0,3));
    await b.close();
  });
  L.note('TC-PS-044: a WIN is not driven - no input in this suite makes the computer lose; the ladder line is symmetric (+50/-50), so only a loss is measured here');
}
await ST.all();
},'PLAY-SETUP');
// SELECTOR-OPENED: bot-row-more reading=conjoined round 4: the chip-goes line also needs the last bot in the row, which only the chip's taps achieve
// SELECTOR-OPENED: pbar-top reading=presence round 4: the bar must name the bot
// SELECTOR-OPENED: bot-back reading=nav B6 batch 17: the helpers' test for the opponents screen; on absence toMain never leaves it and every main-sheet tap the gate makes misses (red)
// SELECTOR-OPENED: setup-time reading=presence B6 batch 17: the time-control reads and picks go through this hook's select; on absence no option is found and the time lines are red
// SELECTOR-OPENED: top-title reading=presence B6 batch 17: TC-PS-008 compares the title's exact words (Choose your opponent) read through this hook
