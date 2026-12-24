'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761) as the upright reference plus the computer windows it builds: it is about board pages on a computer window.
// gates/regress/149-desktop-board-pages.js - BOARD PAGES ON A COMPUTER WINDOW: ONE CENTRED GROUP THAT FITS, AND NO FLIP AT SQUARE. US-R157 / TC-R225a..g.
//
// WHY [#550, docs/desktop-check-2026-11-12, Kunal 12 Nov on his computer: "when I expand the screen, it looks like this and it looks messy and
// loses all alignment"; he accepted the rule - board pages wider than tall keep the sideways layout, board, column (capped at 520) and corner
// buttons centred as one group]. DSK-03/04 centred the row; these are the board-page findings that were left: DSK-05 the Tactics & strategy
// panel beside the board stretched to the tab rail (870 wide at 1920x970); DSK-10 the lesson column scrolled on laptop heights (278px at the
// demo's end at 1280x600); DSK-11 the Review More sheet scrolled (194px at 1280x600); DSK-12 the layout flipped the instant the width passed
// the height; and the anchored Home and menu buttons sat 11px over the end of the sideways top player bar in a game against the computer
// (the group's pad left out the eval bar, and the bar's slot was 100 for buttons that need 102).
// WHAT IT READS: the bundle under test (CT_APP) at 1280x600, 1366x648, 1440x780, 1920x970 and 2560x1320 (laptops and monitors less Chrome's
// bars) and kunal761. Everything is found by its words or by its role, not by the hooks this build adds (#432): the Tactics panel by its
// Tactics/Strategy tab buttons, the lesson column as the scroller '.ctside', the fold button by its words 'Other lines', the More sheet by
// data-ct rev-sheet (which predates this build), the corner buttons by their aria-labels.
// WHAT IT ASSERTS:
//  (a) TC-R225a Tactics & strategy sideways: the panel beside the board is at most 520 wide and board plus panel are centred in the space
//      left of the tab rail (|dx| <= 4).
//  (b) TC-R225b a sideways lesson's column does not scroll at the end of the demo or at the start of practice on a laptop height (1280x600,
//      1366x648, 1440x780), because the branch chips fold behind one 'Other lines (n)' button; TC-R225c that button opens the chips in place
//      (the branches box appears) - so nothing was removed; and at 1920x970 the chips are shown as before (no button). (On those heights the
//      'What we're trying to do' box also folds to its title, opened by a tap, and the move list scrolls inside itself; not asserted here.)
//  (c) TC-R225d the lesson footer sits under the column, not under the board (its left edge within 30px of the column's, its right edge
//      within 30px of the column's), at every size.
//  (d) TC-R225e the Review More sheet does not scroll at 1280x600, 1366x648 and 1440x780 and its rows are in two columns.
//  (e) TC-R225f in a sideways game (against the computer, and Pass and Play) and the sideways Review the top player bar ends at least 4px
//      before the anchored Home (or menu) button.
//  (f) TC-R225g a window dragged across square does not swap layouts: from 1100x1000 (sideways) to 990x1000 stays sideways, to 900x1000 goes
//      upright, back to 1010x1000 stays upright, to 1100x1000 sideways again.
//  (g) TC-R225h his phone is unchanged: at kunal761 a game against the computer is upright (no sideways column) with the board 375 wide, and
//      the More sheet is one column.
//  (h) TC-R225i [cg4, jobs/desktop-check-remaining-2026-11-12 DSK-03/DSK-05; rule.md item 3 puts the tab rail in the centred group]: on
//      Puzzles and on Tactics & strategy sideways, at the five sizes and 1920x1080, the full-height tab rail starts within 0..16px of the
//      column's right edge (no empty band; it was 121px on Puzzles and 126px on Tactics at 1920x1080, 182/327 at 1920x970/2560x1320) and
//      the window's left margin (to the board) equals its right margin (from the rail) within 4. The rail is found as the full-height tab
//      bar narrower than 120, which predates this build. Phones are not in this block: there the tab bar is the bottom row (TC-R225h).
//      #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): Puzzles and Tactics & strategy are board screens and
//      draw NO tab bar now, on a computer window too, so TC-R225i asserts the rail is absent (and, on Puzzles, the margins still match);
//      TC-R225a centres board and panel in the window; TC-R225k's precondition (the rail found) became 'no rail drawn'.
// KNOW ITS LIMIT: Linux Chromium with the gates' pinned fonts, not his Windows Chrome with Segoe UI (heights run a little taller here, so a fit
// here is pessimistic for his machine); one lesson (the Italian Game); DSK-07 (the Review bottom bar) needs his say and is not built.
// CONTROL-RECORD: bcc4eff 2026-11-13 total=116 red=47 scope=trial:9f4f6f823150 how=#550 t0, the branch tip before these fixes (faa82a9): TC-R225a x5 (panel 598 to 1158 wide), b x11 (278/85, 230/37, 98px over at the three laptop heights; no fold button), d x8 (footer from 615 against the column at 687 at 1280x600, 985 against 1192 at 1920x970), e x6 (sheet 194/155/46 over, one column), f x16 (Review bar 11px over the menu; Home 2px into the bar in Pass and Play, 11 against the computer, at every size), g x1 (990x1000 went upright, 1010x1000 sideways) red; TC-R225c's tall-window arm and h stay green there (unchanged by design), the fold-opens arm does not run (no button: named, not credited); on t3 450fed03791b 119/0 (three more lines: the fold opens at the three laptop heights)
// CONTROL-RECORD: 50bc8e6 2026-11-13 total=147 red=8 scope=trial:2abbad95b07e how=#550 jobs/sideways-lesson-corner-buttons-overlap-the-note-box-2026-11-13: the merged tip's bundle (before the 56px lesson column top) - TC-R225j (written TC-R225i then; renamed at the merge with cg4, which took that id) gap -5 at 1280x620, 1366x700, 1100x800 and 1440x900, demo end and practice (buttons end at 50, note box from 45); the stray-glyph lines and every older line green; on t5 bade581b40e6 147/0
// CONTROL-RECORD: 55ca2c7 2026-11-13 total=147 red=12 scope=trial:85be94e89bc2 how=#550 cg4, the branch tip (claude/exciting-noether-v1swj8 55ca2c7) with the rail at right:0: TC-R225i red at all six sizes on Puzzles (band 41/60/31/176/321/121px, right margin 0) and on Tactics (46/65/36/181/326/126px); every other line green. On t1 93ac17e053d5 147/0
// CONTROL-RECORD: f901598 2026-11-13 total=64 red=13 scope=env:CT_149_TAC_ONLY=1 how=#550 helper B (jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13): the branch tip (claude/exciting-noether-v1swj8 f901598, trial 1b47cb7113e5) - TC-R225k 'ONE menu button' red at all nine sizes (two: the page-level one at x 1868 at 1920x1080, 1228 at 1280x720, 709 at 761x375) and 'nothing under or over the rail' red at 1280x600, 1440x780, 1280x720, 1440x900 and 761x375 (the page-level menu inside the rail's box); every older Tactics line green. On t1 2ffe57b0de6d 64/0
// CONTROL-RECORD: e118d13 2026-11-14 total=224 red=3 scope=trial:971a642f4b4b how=#550 helper lessons: the tip before the lesson column's 56 became a margin - TC-R225m red at 667x375, 761x375 and 844x390 (the scrolled column's text under the corner buttons; at 932x430 the box is under them and its text is not); on 91fbf4cfb67b 224/0
// CONTROL-RECORD: c4c4314 2026-11-14 total=232 red=4 scope=trial:b9385584684e how=#550 helper lessons, the sideways 'Your move' prompt: the tip before practice resets the column's scroll - TC-R225n red at 667x375, 761x375, 844x390 and 932x430 (prompt at -74..-3, column scrolled 87-142); on 00237321fbe1 232/0
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=64 red=14 scope=env:CT_149_TAC_ONLY=1 how=on trial bundle 7bde72647b3e, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13.json, run at base 3bd69f73; the real tree bundle b949cf1cc338 passed every checked line): break page-level-menu-is-back, the original defect: the page-level menu is drawn again on sideways Tactics (beside the group at 1920, under the rail's Home tab on laptops) - red: TC-R225k
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=64 red=9 scope=env:CT_149_TAC_ONLY=1 how=on trial bundle 38400bd0dbdd, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13.json, run at base 3bd69f73; the real tree bundle b949cf1cc338 passed every checked line): break no-menu-of-its-own, the other way to get it wrong: Tactics's own bar menu is dropped as well, so there is no menu button at all - red: TC-R225k
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=64 red=3 scope=env:CT_149_TAC_ONLY=1 how=on trial bundle aa62d5c7dea1, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13.json, run at base 3bd69f73; the real tree bundle b949cf1cc338 passed every checked line): break back-on-the-widest-windows, the guard narrowed so the second button returns only at 1700 wide and over (1920x1080, 2560x1320), where it sits beside the group - red: TC-R225k
// CONTROL-RECORD: ca534edd 2026-12-08 total=232 red=27 scope=trial:af4fb08dfbf4 how=#555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04), THE TREE BEFORE (4b19a401's chess.jsx, the tab rail drawn on Puzzles and Tactics & strategy sideways): TC-R225i red on both pages at the six computer sizes (the rail found), TC-R225k 'draws NO tab rail' red at all nine Tactics sizes, TC-R225a (centred in the window, not left of the rail) red at the six sizes; every other line green. The fix (trial b88e6aaf9e56) 223/0
// CONTROL-RECORD: ca534edd 2026-12-15 total=64 red=21 scope=env:CT_149_TAC_ONLY=1 how=batch 17 QA20 (jobs/gate-149-needs-a-control-record-at-its-223-assertions-2026-12-14), the tree before the tab bar job (4b19a401's chess.jsx built as trial f6ea8b84ebc5): TC-R225k red at all nine Tactics sizes (draws NO tab rail), TC-R225i and TC-R225a red at the computer sizes on the Tactics page; on the current tree trial 6da30bb53e11 55/0 (the gate text is ca534edd's, 223 lines in the full run; a TAC_ONLY run is a subset so total stays under it)
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
// CONTROL-RECORD: efdc7792 2026-12-21 total=55 red=6 scope=env:CT_149_TAC_ONLY=1,trial:60a0dd9534ff how=#557 B2 (gate 149 after LY24), a break shifting the Tactics group 60px left (translateX on its fixed container): TC-R225a red at all six computer sizes (centre 576 against 636 at 1280x600); the real tree 55/0
// CONTROL-RECORD: efdc7792 2026-12-21 total=215 red=20 scope=trial:c4a3e1bf9d3a how=#557 B2, a break putting the sideways top bar 40px up over its top row (games and Review): TC-R225f red at the 4 Review sizes and 12 game lines (2 corner buttons met), plus the 4 TC-R225m reds that are red on the real tree too (B6's, LS12); the real tree (734d7e59dca6) 211/4
// CONTROL-RECORD: efdc7792 2026-12-21 total=215 red=4 scope=trial:4f83af987f8b how=#557 B2, 78f58995's chess.jsx (LY24 landed, the tree the 23 reds were read on) under the re-keyed gate and lib.onHome: only the 4 TC-R225m lines red (B6's) - TC-R225a, TC-R225f and the 761x375 pp-m0 precondition green, so those 19 reds were the pins, not the app
// CONTROL-RECORD: 17a7e2db 2026-12-21 total=222 red=17 scope=trial:c9f32a87283b how=#557 B6 (LS12 merged onto the run branch), TC-R225m re-keyed from /^(Home|Menu and settings)$/ (one button since q3) to the sideways lesson's top row /^(Close lesson|Menu and settings)$/: a break that does not draw the lesson's top row (lesson-side-top behind false&&) - the TC-R225m practice-m0 PRECONDITION red at 667x375, 761x375, 844x390 and 932x430 (btns 0) and TC-R225j's corner PRECONDITION red at the four laptop sizes; the real merged tree (trial 3d98d889d0ad) 241/0
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=55 red=9 scope=trial:a2c5249ee27c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13.json, break page-level-menu-is-back: the original defect: the page-level menu is drawn again on sideways Tactics (beside the group at 1920, under the rail's Home tab on laptops) - red: TC-R225k; the real code (bundle 5b3075314e62) 55 of 55 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=55 red=9 scope=trial:58309dd1a6e9 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13.json, break no-menu-of-its-own: the other way to get it wrong: Tactics's own bar menu is dropped as well, so there is no menu button at all - red: TC-R225k; the real code (bundle 5b3075314e62) 55 of 55 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=55 red=3 scope=trial:72cba25cf7e7 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13.json, break back-on-the-widest-windows: the guard narrowed so the second button returns only at 1700 wide and over (1920x1080, 2560x1320), where it sits beside the group - red: TC-R225k; the real code (bundle 5b3075314e62) 55 of 55 in the same run
const L=require('../lib');const LS=require('../drive/lesson');const P=require('../drive/play');const R=require('../drive/review');
// ── TWO WINDOWS AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 500 s: one browser a window
// size and screen, one after another, nearly all of it fixed settles with the machine idle. Each launch goes on gates/drive/stage.js now, two wide, in the order they
// always ran in, through the same steps and settles, and the Opera Game of the five Review windows is analysed once and shared (drive/review.js shareAnalysis: they read
// the More sheet's rows and the bar beside the menu, not the analysis). No line reads two launches together. No L.say line and no wait is changed.
// CT_STAGE_SERIAL=1 drives one window at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});R.shareAnalysis();
/* #550 helper A, r19 audit A4 [jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]:
   a geometry is asked by its ENTRY (w, h), never its key or label, so a renamed GEOS key throws here instead of silently skipping a branch. */
const geoOf=(geo)=>{const g=typeof geo==='string'?L.GEOS[geo]:geo;if(!g||!(g.w>0))throw new Error('no geometry '+JSON.stringify(geo));return g;};
const isPhone=(geo)=>{const g=geoOf(geo);return g.w===375&&g.h===761;};   // Kunal's phone, R19
const G=(w,h)=>({w,h,safe:'',label:w+'x'+h});
const LAP=[[1280,600],[1366,648],[1440,780]];
const ALL=[...LAP,[1920,970],[2560,1320]];
const rail=(b)=>b.page.evaluate(()=>{const r=document.querySelector('.ctside');if(!r||getComputedStyle(r).display!=='flex')return null;const q=r.getBoundingClientRect();
  const fold=[...document.querySelectorAll('button')].find(x=>/^♟ Other lines \(\d+\)/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0);
  const br=[...r.querySelectorAll('div')].find(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&(d.innerText||'').trim()==='Branches from this opening');
  const f=[...document.querySelectorAll('div')].find(d=>getComputedStyle(d).position==='fixed'&&d.getBoundingClientRect().bottom>=innerHeight-1&&[...d.querySelectorAll('button')].some(x=>/Play or pause|More for this lesson/.test(x.getAttribute('aria-label')||'')));
  const fr=f?f.getBoundingClientRect():null;
  return {over:r.scrollHeight-r.clientHeight,l:Math.round(q.left),r:Math.round(q.right),fold:fold?(fold.innerText||'').trim():null,branches:!!br,foot:fr?{l:Math.round(fr.left),r:Math.round(fr.right)}:null};});
const tabRail=(b)=>b.page.evaluate(()=>{const t=document.querySelector('[data-ct="tabbar"]');if(!t)return null;const r=t.getBoundingClientRect();return r.height>=innerHeight-1&&r.width<120?{l:Math.round(r.left),r:Math.round(r.right)}:null;});
const BAND=[...ALL,[1920,1080]];
// (a3) TC-R225k [#550 helper B, jobs/tactics-sideways-paints-a-second-page-level-menu-button-2026-11-13]: ONE menu button on Tactics &
//      strategy sideways, and no glyph under or over the tab rail. Every painted button named 'Menu and settings' (or reading ☰) is counted,
//      wherever it sits; and each tab of the rail is hit-tested at its centre and must answer with itself, with no menu button's box crossing
//      the rail. It was two buttons at 1920x1080 (the page-level one at x 1868) and, at 1280x720, 1440x900 and 761x375, one hidden under
//      the rail's Home tab with a faint ☰ above it.
const oneMenu=async(b,tag)=>{const m=await b.page.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.right>0&&r.bottom>0&&r.left<innerWidth&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden'&&getComputedStyle(e).display!=='none';};
    const menus=[...document.querySelectorAll('button')].filter(x=>(/^menu and settings$/i.test(x.getAttribute('aria-label')||'')||/^☰$/.test((x.innerText||'').trim()))&&vis(x)).map(x=>{const r=x.getBoundingClientRect();return {l:Math.round(r.left),t:Math.round(r.top),r:Math.round(r.right),b:Math.round(r.bottom)};});
    const t=document.querySelector('[data-ct="tabbar"]');if(!t)return {menus,rail:null,tabs:[]};const rr=t.getBoundingClientRect();
    const tabs=[...t.querySelectorAll('button')].filter(vis).map(x=>{const r=x.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {name:(x.getAttribute('aria-label')||x.innerText||'').trim().replace(/\s+/g,' '),self:!!h&&(x===h||x.contains(h))};});
    return {menus,rail:{l:Math.round(rr.left),t:Math.round(rr.top),r:Math.round(rr.right),b:Math.round(rr.bottom)},tabs};});
  L.say(!m.rail,tag+': TC-R225k Tactics & strategy draws NO tab rail (#555: a board screen draws no tab bar; the rail until then) ('+JSON.stringify(m.rail)+')',m.rail);
  L.say(m.menus.length===1,tag+': TC-R225k Tactics & strategy paints ONE menu button ('+m.menus.length+': '+JSON.stringify(m.menus)+')',m.menus);
  if(m.rail){const over=m.menus.filter(q=>q.r>m.rail.l&&q.l<m.rail.r&&q.b>m.rail.t&&q.t<m.rail.b);const lost=m.tabs.filter(x=>!x.self).map(x=>x.name);
    L.say(m.tabs.length>0&&lost.length===0&&over.length===0,tag+': TC-R225k every rail tab answers its own tap and no menu button sits under or over the rail (tabs hit elsewhere: '+(lost.join(', ')||'none')+'; menus crossing the rail: '+over.length+')',{lost,over});}};
L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  // (a2) TC-R225i Puzzles sideways on a computer window: the tab rail is part of the centred group (rule.md item 3), so there is no empty band
  //      between the column and the rail (121px at 1920x1080 with the rail at right:0), and the window's left and right margins match.
  for(const [w,h] of (process.env.CT_149_TAC_ONLY?[]:BAND))ST.play('Puzzles '+w+'x'+h,async()=>{const tag=w+'x'+h;   // CT_149_TAC_ONLY=1 runs the Tactics blocks (a, a3) alone
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-pz'});await b.open();let ok=true;try{await b.tile('Puzzles');await b.settle(900);try{await b.tapText(/^(▶ )?(Continue|Start|Solve|Next puzzle)/i,{wait:900});}catch(e){}await b.settle(900);}catch(e){ok=false;}
    const m=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((x,y)=>y.width-x.width)[0];
      const c=document.querySelector('.ctside');const cr=c&&getComputedStyle(c).display!=='none'?c.getBoundingClientRect():null;if(!g||!cr)return null;return {vw:innerWidth,board:{l:Math.round(g.left),r:Math.round(g.right)},col:{l:Math.round(cr.left),r:Math.round(cr.right)}};});
    const tr=m?await tabRail(b):null;
    L.say(ok&&!!m,tag+': TC-R225 PRECONDITION Puzzles is up sideways, its board and its column found',{m,tr});
    if(m){const right=Math.max(m.board.r,m.col.r);L.say(!tr&&Math.abs(m.board.l-(m.vw-right))<=4,tag+': TC-R225i Puzzles: no tab rail (#555) and the board and column are one centred group - the window margins match (left '+m.board.l+', right '+(m.vw-right)+')',{m,tr});}
    L.say(b.errs.length===0,tag+': TC-R225 zero app errors (Puzzles)',b.errs.slice(0,3));await b.close();}
  );
  // (a) Tactics & strategy
  for(const [w,h] of BAND)ST.play('Tactics '+w+'x'+h,async()=>{const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-tac'});await b.open();let ok=true;try{await LS.states['tactics'](b);await b.settle(1200);}catch(e){ok=false;}
    const m=await b.page.evaluate(()=>{const tb=(t)=>[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()===t&&x.getBoundingClientRect().width>0);
      const a=tb('Tactics')||tb('🎯 Tactics'),s=tb('Strategy')||tb('♟ Strategy');const bars=[...document.querySelectorAll('button')].filter(x=>/^(🎯 )?Tactics$|^(♟ )?Strategy$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0).map(x=>x.getBoundingClientRect());
      const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((x,y)=>y.width-x.width)[0];
      if(!bars.length||!g)return null;const row=(a||s)&&(a||s).parentElement?(a||s).parentElement.getBoundingClientRect():null;let pl=Math.min(...bars.map(x=>x.left),row?row.left:1e9),pr=Math.max(...bars.map(x=>x.right),row?row.right:0);
      /* #557 B2 (LY24 moved the Tactics/Strategy switch onto the card's first line, so the tabs' own row stopped spanning the panel - 361 of its 520 at 1280x600, the board unmoved at 70..670): the PANEL is the widest box that holds the tabs and starts right of the board (the column beside it), so the centring is read off the group itself, not off the switch */
      {const g0=g;let col=null;for(let e=(a||s);e&&e!==document.body;e=e.parentElement){const q=e.getBoundingClientRect();if(q.left>=g0.right-1&&q.width>0&&q.right<=innerWidth+1&&(!col||q.width>=col.width))col=q;}if(col){pl=Math.min(pl,col.left);pr=Math.max(pr,col.right);}}
      return {vw:innerWidth,board:{l:Math.round(g.left),r:Math.round(g.right),w:Math.round(g.width)},panel:{l:Math.round(pl),r:Math.round(pr),w:Math.round(pr-pl)}};});
    L.say(ok&&!!m&&m.board.w>=h*0.9,tag+': TC-R225 PRECONDITION Tactics & strategy is up sideways, its board the window height and its two tabs found by their words',m);
    if(m){L.say(m.panel.w<=520,tag+': TC-R225a the panel beside the board is at most 520 wide ('+m.panel.w+')',m.panel);
      const cx=(m.board.l+m.panel.r)/2,want=(m.vw-8)/2;L.say(Math.abs(cx-want)<=4||m.panel.r>=m.vw-8-14,tag+': TC-R225a board and panel are centred in the window (no tab rail since #555; centre '+cx+', space centre '+want+')',{cx,want});
      const tr=await tabRail(b);L.say(!tr,tag+': TC-R225i Tactics & strategy draws no tab rail (#555: a board screen draws no tab bar; the rail was in the centred group until then) ('+JSON.stringify(tr)+')',{tr,panel:m.panel,board:m.board});}
    if(ok)await oneMenu(b,tag);
    L.say(b.errs.length===0,tag+': TC-R225 zero app errors (Tactics)',b.errs.slice(0,3));await b.close();}
  );
  for(const [w,h] of [[1280,720],[1440,900],[761,375]])ST.play('Tactics menu '+w+'x'+h,async()=>{const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-tac1'});await b.open();let ok=true;try{await LS.states['tactics'](b);await b.settle(1200);}catch(e){ok=false;}
    L.say(ok,tag+': TC-R225k PRECONDITION Tactics & strategy is up sideways',null);if(ok)await oneMenu(b,tag);
    L.say(b.errs.length===0,tag+': TC-R225k zero app errors (Tactics)',b.errs.slice(0,3));await b.close();}
  );
  if(process.env.CT_149_TAC_ONLY){await ST.all();return;}
  // (b)(c) the lesson column
  for(const [w,h] of [...LAP,[1920,970]])ST.play('lesson '+w+'x'+h,async()=>{const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-les'});await b.open();
    for(const st of ['demo-end','practice-m0']){let ok=true;try{await LS.states[st](b);await b.settle(1200);}catch(e){ok=false;}
      const m=await rail(b);L.say(ok&&!!m,tag+' '+st+': TC-R225 PRECONDITION the sideways lesson is up, its column found',m);if(!m)continue;
      if(h<900){L.say(m.over<=1,tag+' '+st+': TC-R225b the column beside the board does not scroll ('+m.over+'px over)',m);
        L.say(!!m.fold&&!m.branches,tag+' '+st+': TC-R225b the branch chips fold behind one button ("'+m.fold+'")',m);
        if(m.fold&&st==='demo-end'){await b.page.locator('button:visible',{hasText:/Other lines \(/}).first().click().catch(()=>{});await b.settle(600);const m2=await rail(b);
          L.say(!!m2&&m2.branches,tag+' '+st+': TC-R225c the button opens the chips in place (branches box '+(m2&&m2.branches?'shown':'absent')+')',m2);
          await b.page.locator('button:visible',{hasText:/Other lines \(/}).first().click().catch(()=>{});await b.settle(400);}}
      else L.say(!m.fold&&m.branches,tag+' '+st+': TC-R225c on a tall window the chips are shown as before (no fold button, branches box shown)',m);
      L.say(!!m.foot&&Math.abs(m.foot.l-m.l)<=30&&Math.abs(m.foot.r-m.r)<=30,tag+' '+st+': TC-R225d the lesson footer sits under the column ('+JSON.stringify(m.foot)+' against the column '+m.l+'..'+m.r+')',m);}
    L.say(b.errs.length===0,tag+': TC-R225 zero app errors (lesson)',b.errs.slice(0,3));await b.close();}
  );
  // (h2) TC-R225j [#550 jobs/sideways-lesson-corner-buttons-overlap-the-note-box-2026-11-13]: in a sideways lesson on a computer the anchored Home
  // and menu buttons (found by their aria-labels) end at least 6px above the first bordered box of the lesson column (the note box), wherever
  // the two overlap across; and no '☰' glyph is painted anywhere but inside a menu button (the checker saw a faint one above Home).
  for(const [w,h] of [[1280,620],[1366,700],[1100,800],[1440,900]])ST.play('lesson corner '+w+'x'+h,async()=>{const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-corner'});await b.open();
    for(const st of ['demo-end','practice-m0']){let ok=true;try{await LS.states[st](b);await b.settle(1000);}catch(e){ok=false;}
      const m=await b.page.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^(Home|Menu and settings)$/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>0).map(x=>x.getBoundingClientRect());
        const col=document.querySelector('.ctside');if(!col||!bt.length)return null;
        const box=[...col.querySelectorAll('div')].filter(d=>{const q=d.getBoundingClientRect();return q.width>40&&q.height>10&&parseFloat(getComputedStyle(d).borderTopWidth)>0;}).map(d=>d.getBoundingClientRect()).sort((a,c)=>a.top-c.top)[0];
        if(!box)return null;const over=bt.filter(q=>q.left<box.right&&q.right>box.left);const gap=over.length?Math.min(...over.map(q=>box.top-q.bottom)):null;
        const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const stray=[];while((n=tw.nextNode())){if(!/\u2630/.test(n.textContent))continue;const el=n.parentElement;const bb=el.closest('button');
          if(bb&&/Menu/.test(bb.getAttribute('aria-label')||''))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();const cs=getComputedStyle(el);
          if(q.width>0&&q.height>0&&cs.visibility!=='hidden'&&+cs.opacity>0)stray.push(el.tagName+'@'+Math.round(q.left)+','+Math.round(q.top));}
        return {btnBottom:Math.round(Math.max(...bt.map(q=>q.bottom))),boxTop:Math.round(box.top),across:over.length,gap:gap==null?null:Math.round(gap*10)/10,stray};});
      L.say(ok&&!!m&&m.across>0,tag+' '+st+': TC-R225 PRECONDITION the sideways lesson is up, its corner buttons sit across its note box ('+JSON.stringify(m)+')',m);
      if(m&&m.across)L.say(m.gap>=6,tag+' '+st+': TC-R225j the corner buttons end at least 6px above the note box (gap '+m.gap+')',m);
      if(m)L.say(m.stray.length===0,tag+' '+st+': TC-R225j no stray menu glyph is painted outside a menu button ('+(m.stray.join(' ')||'none')+')',m.stray);}
    L.say(b.errs.length===0,tag+': TC-R225 zero app errors (corner)',b.errs.slice(0,3));await b.close();}
  );
  // (h3) TC-R225m [#550 helper lessons; jobs/sideways-lesson-corner-buttons-overlap-the-note-box-2026-11-13, its remainder 'the tab-rail
  // state ... was not probed']: on a phone held sideways the lesson column SCROLLS, and entering practice leaves it scrolled (87 to 142px,
  // measured). Its 56px top was padding, so the scrolled note box rode up under the corner Home and menu: at 932x430 and 844x390 its text
  // painted under both (the note box at -28..47 against buttons 6..50). TC-R225j cannot see it - it reads the first bordered box's RECT, which
  // scrolls with the content whether or not the scroller clips it. So this reads what can PAINT there: every visible text node in the
  // column, cut to the column's own clip (its top and bottom), must not meet a corner button; and its denominator first (both buttons
  // and the column found, the column scrolled - a column at scroll 0 cannot show this defect). The stray menu glyph is re-asked here.
  for(const [w,h] of [[667,375],[761,375],[844,390],[932,430]])ST.play('lesson phone '+w+'x'+h,async()=>{const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-phone-side'});await b.open();let ok=true;
    try{await LS.states['practice-m0'](b);await b.settle(1000);}catch(e){ok=false;}
    // TC-R225n [#550 helper lessons, the sideways 'Your move' prompt]: 'Now I'll try it' sits below the column's fold here, so reaching it
    // scrolls the column (the drive's tap does, as a finger would); practice must still OPEN on its prompt. Read before anything else scrolls.
    const pn=await b.page.evaluate(()=>{const col=document.querySelector('.ctside');if(!col)return null;const cr=col.getBoundingClientRect();
      const tw=document.createTreeWalker(col,NodeFilter.SHOW_TEXT);let x,t=null;while((x=tw.nextNode()))if(/^\s*Your move/.test(x.textContent)){t=x;break;}if(!t)return {col:true,found:false,scroll:Math.round(col.scrollTop)};
      const g=document.createRange();g.selectNodeContents(t);const q=g.getBoundingClientRect();
      return {col:true,found:true,scroll:Math.round(col.scrollTop),max:col.scrollHeight-col.clientHeight,at:[Math.round(q.top),Math.round(q.bottom)],clip:[Math.round(cr.top),Math.round(cr.bottom)],visible:q.top>=cr.top-0.5&&q.bottom<=cr.bottom+0.5};});
    L.say(ok&&!!pn&&pn.found&&pn.max>0,tag+' practice-m0: TC-R225n PRECONDITION practice is up, its prompt found, and the column can scroll ('+JSON.stringify(pn)+')',pn);
    L.say(!!pn&&pn.found&&pn.visible,tag+' practice-m0: TC-R225n practice opens with its "Your move" prompt on screen in the column (at '+(pn&&pn.at)+', column '+(pn&&pn.clip)+', scrolled '+(pn&&pn.scroll)+')',pn);
    // TC-R225m needs the column SCROLLED (a player reading down): scroll it to its foot, as a finger would, then read.
    await b.page.evaluate(()=>{const col=document.querySelector('.ctside');if(col)col.scrollTop=col.scrollHeight;});await b.settle(400);
    // [#557 B6, LS12 take 3] the corner Home went at LY24's q3 and a sideways lesson's top row (lesson-side-top) now heads its column: the back
    // chevron 'Close lesson' beside the name, and the menu. Those two are what the column's text must not paint under, so they are the pair
    // asked for (the old /^(Home|Menu and settings)$/ found one button since q3, so the precondition below was red on every tree).
    const m=await b.page.evaluate(()=>{const bt=[...document.querySelectorAll('button')].filter(x=>/^(Close lesson|Menu and settings)$/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>0).map(x=>x.getBoundingClientRect());
      const col=document.querySelector('.ctside');if(!col||bt.length<2)return {btns:bt.length,col:!!col};const cr=col.getBoundingClientRect();
      const tw=document.createTreeWalker(col,NodeFilter.SHOW_TEXT);let n;const under=[];
      while((n=tw.nextNode())){if(!n.textContent.trim())continue;const el=n.parentElement;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
        const g=document.createRange();g.selectNodeContents(n);for(const q of g.getClientRects()){const t=Math.max(q.top,cr.top),bo=Math.min(q.bottom,cr.bottom);if(bo-t<1)continue;
          for(const k of bt)if(q.left<k.right&&q.right>k.left&&t<k.bottom&&bo>k.top)under.push(n.textContent.trim().slice(0,24)+'@'+Math.round(q.left)+','+Math.round(t));}}
      const tw2=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const stray=[];while((n=tw2.nextNode())){if(!/\u2630/.test(n.textContent))continue;const el=n.parentElement;const bb=el.closest('button');
        if(bb&&/Menu/.test(bb.getAttribute('aria-label')||''))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();const cs=getComputedStyle(el);
        if(q.width>0&&q.height>0&&cs.visibility!=='hidden'&&+cs.opacity>0)stray.push(el.tagName+'@'+Math.round(q.left)+','+Math.round(q.top));}
      return {btns:bt.length,col:true,colTop:Math.round(cr.top),scroll:Math.round(col.scrollTop),btnBottom:Math.round(Math.max(...bt.map(k=>k.bottom))),under,stray};});
    L.say(ok&&m.btns===2&&m.col&&m.scroll>0,tag+' practice-m0: TC-R225m PRECONDITION the sideways lesson is in practice with its column scrolled to its foot ('+JSON.stringify({btns:m.btns,col:m.col,scroll:m.scroll})+')',m);
    if(m.col&&m.btns===2){L.say(m.under.length===0,tag+' practice-m0: TC-R225m no text of the scrolled column paints under the top row Close lesson or menu ('+(m.under.slice(0,4).join(' | ')||'none')+'; column clips at '+m.colTop+', buttons end at '+m.btnBottom+')',m);
      L.say(m.stray.length===0,tag+' practice-m0: TC-R225m no stray menu glyph is painted outside a menu button ('+(m.stray.join(' ')||'none')+')',m.stray);}
    L.say(b.errs.length===0,tag+': TC-R225m zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // (d) the Review More sheet, (e) the Review corner slot
  for(const [w,h] of [...LAP,[1920,970],['kunal761']])ST.play('Review '+w+(h?'x'+h:''),async()=>{const ph=typeof w==='string'&&isPhone(w);const tag=ph?w:w+'x'+h;
    const b=await L.launch({geo:L.geoKey(ph?w:G(w,h)),name:'dsk149-rev',store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,6);await b.settle(900);}catch(e){ok=false;}
    L.say(ok,tag+': TC-R225 PRECONDITION the Opera Game is reviewed, ply 6');
    if(!ph){const c=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pbar-top"]');const m=document.querySelector('button[aria-label="Menu and settings"]');if(!t||!m)return null;const tq=t.getBoundingClientRect(),mq=m.getBoundingClientRect();return {bar:Math.round(tq.right),menu:Math.round(mq.left),barTop:Math.round(tq.top),menuBot:Math.round(mq.bottom),meet:!(tq.right<=mq.left-4||tq.top>=mq.bottom||tq.bottom<=mq.top),vw:innerWidth};});
      /* #557 B2 (RV42, take 4): sideways Review's menu is in a top row of its own ABOVE the bar, so the bar runs the column's width under it; what must never happen is the bar MEETING the menu (beside it with less than 4 between, or overlapping it) - read as boxes, not as the bar's right edge alone */
      L.say(!!c&&!c.meet&&c.bar<=c.vw,tag+': TC-R225f the sideways Review top bar does not meet the menu button (beside it with 4 or more between, or wholly under it) ('+JSON.stringify(c)+')',c);}
    let sh=null;try{await b.tapCt('rev-more',700);sh=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-sheet"]');if(!s)return null;
      const bs=[...s.querySelectorAll('button')].filter(x=>/^(Show best move|Hide best move|Flip board|Copy this game|New game|Menu and settings)$/.test((x.innerText||'').trim())).map(x=>Math.round(x.getBoundingClientRect().left));
      return {over:s.scrollHeight-s.clientHeight,cols:[...new Set(bs)].length,n:bs.length};});}catch(e){}
    L.say(!!sh&&sh.n>=4,tag+': TC-R225 PRECONDITION the More sheet is open and its rows found by their words',sh);
    if(sh&&!ph&&h<900){L.say(sh.over<=1,tag+': TC-R225e the More sheet does not scroll ('+sh.over+'px over)',sh);L.say(sh.cols===2,tag+': TC-R225e its rows are in two columns ('+sh.cols+')',sh);}
    if(sh&&ph)L.say(sh.cols===1,'kunal761: TC-R225h his phone\'s More sheet is one column ('+sh.cols+')',sh);
    L.say(b.errs.length===0,tag+': TC-R225 zero app errors (Review)',b.errs.slice(0,3));await b.close();}
  );
  // (e) the corner slot in a game
  for(const [w,h] of [...ALL,[761,375]])ST.play('games '+w+'x'+h,async()=>{const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'dsk149-play'});await b.open();
    for(const st of ['cpu-4ply','pp-m0']){let ok=true;try{await P.states[st](b);await b.settle(900);}catch(e){ok=false;}
      const c=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pbar-top"]');const vis=e=>e&&e.getBoundingClientRect().width>0;const hm=[...document.querySelectorAll('button[aria-label="Home"]')].find(vis);if(!t||!hm)return null;
        /* #557 B2 (LY24 q3, his sideways pick G): a sideways game's Home and menu are its own top row (side-top), Home at the LEFT, above the bar - so 'the bar ends before Home' no longer describes the layout; what must not happen is the bar MEETING a corner button (Home or the menu): beside it with under 4 between, or overlapping it */
        const tq=t.getBoundingClientRect();const corner=[hm,...[...document.querySelectorAll('button[aria-label="Menu and settings"]')].filter(vis)].map(e=>e.getBoundingClientRect());
        const meets=corner.filter(q=>!(tq.right<=q.left-4||tq.left>=q.right+4||tq.top>=q.bottom||tq.bottom<=q.top)).length;
        return {bar:Math.round(tq.right*10)/10,home:Math.round(hm.getBoundingClientRect().left*10)/10,barTop:Math.round(tq.top),homeBot:Math.round(hm.getBoundingClientRect().bottom),corners:corner.length,meets,vw:innerWidth};});
      L.say(ok&&!!c,tag+' '+st+': TC-R225 PRECONDITION the sideways game is up, its top bar and Home button found',c);
      if(c)L.say(c.corners>=2&&c.meets===0&&c.bar<=c.vw,tag+' '+st+': TC-R225f the top player bar meets neither Home nor the menu (bar right '+c.bar+' top '+c.barTop+', Home left '+c.home+' foot '+c.homeBot+', '+c.corners+' corner buttons, '+c.meets+' met)',c);}
    L.say(b.errs.length===0,tag+': TC-R225 zero app errors (Play)',b.errs.slice(0,3));await b.close();}
  );
  // (f) the dead band at square
  ST.play('across square',async()=>
  { const b=await L.launch({geo:L.geoKey(G(1100,1000)),name:'dsk149-band'});await b.open();let ok=true;try{await P.states['cpu-4ply'](b);await b.settle(900);}catch(e){ok=false;}
    const side=()=>b.page.evaluate(()=>{const r=document.querySelector('.ctside');return !!r&&getComputedStyle(r).display==='flex';});
    const seq=[];for(const [w,h] of [[1100,1000],[990,1000],[900,1000],[1010,1000],[1100,1000]]){await b.page.setViewportSize({width:w,height:h});await b.settle(700);seq.push([w+'x'+h,await side()]);}
    L.say(ok&&seq[0][1]===true&&seq[2][1]===false,'TC-R225 PRECONDITION a game against the computer is sideways at 1100x1000 and upright at 900x1000 ('+JSON.stringify(seq)+')',seq);
    L.say(seq[1][1]===true&&seq[3][1]===false&&seq[4][1]===true,'TC-R225g dragging across square does not swap layouts: 990x1000 stays sideways, 1010x1000 stays upright, 1100x1000 is sideways again ('+seq.map(x=>x[0]+'='+(x[1]?'sideways':'upright')).join(', ')+')',seq);
    L.say(b.errs.length===0,'TC-R225 zero app errors (band)',b.errs.slice(0,3));await b.close();}
  );
  // (g) his phone
  ST.play('his phone',async()=>
  { const b=await L.launch({geo:'kunal761',name:'dsk149-phone'});await b.open();let ok=true;try{await P.states['cpu-4ply'](b);await b.settle(900);}catch(e){ok=false;}
    const m=await b.page.evaluate(()=>{const r=document.querySelector('.ctside');const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect().width).sort((x,y)=>y-x)[0];return {side:!!r&&getComputedStyle(r).display==='flex',board:Math.round((g||0)*100)/100};});
    L.say(ok&&!m.side&&Math.abs(m.board-375)<=1,'kunal761: TC-R225h his phone is unchanged - a game against the computer is upright with the board 375 wide (board '+m.board+', sideways '+m.side+')',m);
    L.say(b.errs.length===0,'kunal761: TC-R225 zero app errors (phone)',b.errs.slice(0,3));await b.close();}
  );
  await ST.all();
},'149-desktop-board-pages');
