'use strict';
// gates/regress/78-inner-scroller-fold.js - THE PRIMARY ACTION'S DISTANCE FROM THE FOLD, MEASURED INSIDE THE SCROLLER WHERE
// over() CANNOT SEE IT. TC-INV-08a..k, US-INV-07 (08d/08e/08k: the Discover -> Tactics board clear of the tab bar and one size on every card; 08f..08j: Puzzles' and Review's primary actions, #549).
//
// WHY [#545, item (44); jobs/bench-inner-scrollers-invisible-to-the-overflow-rule-2026-09-28]. gates/lib.js's over() measures
// the bottom-most laid-out child of #root against the viewport. That is right about the page (#354) and blind to every inner
// scroller: three layout defects - the drill verdict jump, the Play setup sheet hiding 273px at 375x730, and "Start game"
// 191px below the fold on arrival - all read over = 0. This gate is the second measurement the job asks for, kept BESIDE
// over() and not instead of it: L.innerScrollers() reports what each inner scroller hides, and the Play setup sheet's
// primary action is measured against the fold on arrival, unscrolled, at THE DRILL SEVEN (L.TA7).
//
// PINNED, NOT ASSERTED AT ZERO, AND THAT IS THE HONEST STATE. "Start game" is below the fold on arrival at most of the seven
// on main today. The fix is product work: Kunal answered the Decision Desk card play-setup-start-game-on-screen-2026-10-10
// with "options-row" (fold the settings into one Options row), and that build has not happened. So each geometry's distance
// is pinned to the number measured at #545, and a move in EITHER direction is red - a regression grows it, and the
// options-row build shrinks it and must retire its pin in the same commit, writing the new rule from the job's
// START_HERE_2026_10_12_PLAY_SETUP_OPTIONS_ROW acceptance (A: 320x568 with real insets passes on "reachable by scroll"; B:
// 360x640 on arrival with the social tiles hidden; C: the other five on arrival, unscrolled).
// THE REACH IS ASSERTED TOO, so a pinned "below the fold" can never hide "unreachable": the button's own scroller is
// scrolled and the button must then sit on screen - below the fold is not unreachable (CLAUDE.md), and this checks both.
// CONTROL-RECORD: 08f5354 2026-11-14 total=227 red=7 scope=trial:03fd6b5bafb0 how=#550 helper B, TC-INV-08b re-pin for Kunal's q44: a88ba8c (built as r0c) - Start game at 207, 85, 58, -5, -119, -171, -231px past the fold, so every TC-INV-08b line red against the new on-screen pins; on r1 (490ee70b5ab6, 08f5354's tree) 227 of 227
// CONTROL-RECORD: 62ac4a1 2026-11-14 total=227 red=7 scope=trial:0cb1d9d44e51 how=#550 helper B, TC-INV-08b re-pin for d766f3f (Play setup fitted to his phone): chess.jsx at e324617 (the tree before d766f3f, built as c0) - Start game at its old place (357, 235, 190.5, 163.5, 49.5, -2.5, -62.5px past the fold) so all seven TC-INV-08b lines red against the new pins; on 62ac4a1's tree (trial 0dc32a0a7376) 227 of 227 green
// CONTROL-RECORD: 831e068 2026-11-11 total=142 red=8 scope=trial:b19697cd53cb how=#550 answer a12: the a12-only version of this gate (REV_PIN retired, TC-INV-08i asserting on screen) on the tree before the paste row - TC-INV-08i red at all eight geometries, 47.5 to 373.5px below the fold (245.5 on his phone); everything else green
// CONTROL-RECORD: 40515d9 2026-11-11 total=198 red=34 scope=trial:a6ef99c17548 how=#550 answer a26 (with a12's 08i): the tree before the Tactics page's own bar - the new TC-INV-08l and 08m lines red where its controls or back button sit under the tab bar or scrolled away, or #root scrolls; the a26 trial 455ff0ea4f3f reads 198 pass, 0 fail
// CONTROL-RECORD: fe3b8fd 2026-11-14 total=227 red=2 scope=trial:6f396b82e7a9 how=#550 helper app A, TC-INV-08n re-pin 41 -> 57: chess.jsx at d4db161^ (the tree before the Today card), the 320x568 analyze and play tiles 41px past the fold - both TC-INV-08n lines red against 57; on fe3b8fd's tree both read 57 (the seven TC-INV-08b 'Start game' reds there are another change, named in the job); fe3b8fd tree 4d4e3577b7c2 220/7, all seven TC-INV-08b
// CONTROL-RECORD: 6e02e303 2026-11-20 total=22 red=7 scope=trial:baae70df6841 how=batch 13 red repair B3, TC-INV-08b re-pin for Kunal's q10 (the Coach mode row): 8c6b7bba (the tree before 6f2f4667 merged job 4's q10, built as a trial) - Start game at its old place (-61, -148, -175, -238, -352, -404, -464), so all seven TC-INV-08b lines red against the new pins; run on the fold block alone (a copy of this gate holding only the TA7 Start game loop); on the head (trial:0075dfcc49e3) that block 22 of 22
const L=require('../lib');
const P=require('../drive/play');
const D=require('../drive/lesson');
const Z=require('../drive/puzzles');
const R=require('../drive/review');
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 374 s when it last ran: some twenty-five browsers one after another, nearly all of it fixed settles with the machine
// idle (every card of Tactics and Strategy at seven sizes is over half of it). Each size of each block goes on gates/drive/stage.js now, two wide, in the order they always ran in,
// through the same steps and settles - except TC-INV-08p, which provokes a layout in the frame after a card change: it runs first, alone, before anything is on the stage. The three
// printed summaries wait for their own sizes. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one size at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
// measured at #545 on app.js 049b41dfb6f1, px of "Start game"'s bottom past innerHeight on arrival (<= 0: on screen)
// #550 RE-PINNED for the formatting audit (A-07/B-07: Start game 48 -> 44 and the setup sheet's rows, Kunal's pick 12 Nov), measured on t164 dc4dce763f87 -
// every geometry moved UP (by 10..28px); at 414x896 the button is now on screen (-2.5). Still below the fold at five of seven: the options-row build retires it.
// #550 helper B RE-PINNED (jobs/pages-that-scroll-must-fit-on-one-screen-2026-11-11, d766f3f: Play setup fitted to his phone - one 8 rhythm, the
// caption in the scan row, 32px opponent icons, a one-line clock note), measured on trial 0dc32a0a7376 (3c7b19c's tree with the More sheet's
// short-phone fit, which does not touch Play setup): Start game's bottom is 725 at every phone width, so it moved UP 150 (320x568) to 168.5
// (375x730) - ON SCREEN from 375x730 up, still below the fold at 320x568 (207), 360x640 (85) and 375x667 (58), where Kunal's q44 decides.
// The assertion's own sentence ('Below the fold at six of the seven') is now stale and is left BYTE-IDENTICAL on purpose: gates/control-audit.js
// matches records by their exact L.say lines, and editing it turned every earlier control on this gate into ASSERTIONS-MOVED (measured).
// Was {"320x568":357,"360x640":235,"375x667":190.5,"375x730":163.5,"390x844":49.5,"414x896":-2.5,"440x956":-62.5}.
// #550 helper B RE-PINNED AGAIN for Kunal's q44 (the computer's opponents and Strength on their own screen, the time control one dropdown):
// measured on trial 490ee70b5ab6, Start game's bottom is 492 at every phone width (507 at 320x568, where the scan buttons' words wrap), so it
// is ON SCREEN at all seven. Was {"320x568":207,"360x640":85,"375x667":58,"375x730":-5,"390x844":-119,"414x896":-171,"440x956":-231}.
// batch 13 red repair (B3) RE-PINNED for Kunal's q10 (jobs/coach-mode-a-game-against-the-app-with-a-teachers-notes-hints-takebacks-and-the-
// engine-on-request-2026-11-03; merged at 6f2f4667, built in 50129146): the Coach mode switch on a full-width row of its own in the Computer
// sheet, which moves Start game DOWN 52px at every phone width from 360 up and 22px at 320x568 (the sheet tightened under 640 tall), still
// ON SCREEN at all seven (bottom 544 from 360 up, 529 at 320x568). Measured on the batch 13 head 6e02e303 (trial 0075dfcc49e3). The same row
// is what gate 45's Start game rest was re-keyed for (6f09ab5a). Was {"320x568":-61,"360x640":-148,"375x667":-175,"375x730":-238,"390x844":-352,"414x896":-404,"440x956":-464}.
// batch 18 B3, QA33 (jobs/registers-canonise-375x730-after-r19-settled-761-2026-10-06): THE DRILL SEVEN's phone member is 375x761 with insets
// 51,31 (L.TA7 kunal761, prompts/common R19) in place of 375x730, so the 375x730 pin (-186) left with it and 375x761 was MEASURED, not derived:
// Start game's bottom 544 on a 761 viewport, -217, on trial a298cc24cc66 (the #557 head 5a9859a1). The other six are unchanged on that trial.
const FOLD_PIN={"320x568":-39,"360x640":-96,"375x667":-123,"375x761":-197.4,"390x844":-280.4,"414x896":-332.4,"440x956":-392.4}   /* 19.6 lower on the four tall phones since batch 18: the three pills You and one opponent, the computer and Online carry his carved pictures there (HM28); still well above the fold */;
L.run(async()=>{
  // TC-INV-08p THE TACTICS BOARD CAP IS RE-MEASURED WHEN THE LAYOUT SETTLES AFTER THE FIRST FRAME [#550 item (99);
  // jobs/the-tactics-board-cap-is-measured-once-per-change-with-no-animation-frame-retry-2026-11-07, whose outcome named this as NO CONTROL].
  // fit() (chess.jsx TacticsTrainer) measures the board's top once in the card-change layout effect, then again on the next two animation
  // frames and on document.fonts.ready. Nothing in the app settles late on its own in headless Chromium, so the late layout is PROVOKED:
  // on Discover -> Tactics at Kunal's phone, a hook armed just before "Next motif" waits for the card change's commit (a MutationObserver,
  // so after the layout effect), then in the NEXT animation frame - after the app's own first-frame re-measure, which was registered
  // earlier - pushes the board down by the room below it plus 40px (padding-top on the board's parent: a layout change above the board, as a late font or a row
  // settling would make). Only a re-measure in a LATER frame can see it. PRECONDITION, so the control is known to move the measured
  // quantity [#416]: the board's top moved by about 40 against the card before. Then the board must still end above the tab bar.
  // CT_G78_08P_ONLY=1 runs this block alone.
  // #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): the Tactics page draws no tab bar now, so this block and
  // TC-INV-08d/08l below read 'the tab bar' as the screen's foot (innerHeight) where none is drawn; their words are unchanged.
  // CONTROL-RECORD: 951cc9b 2026-11-13 total=4 red=1 scope=trial:41836edc5c77 how=#550 item (99), CT_G78_08P_ONLY=1: t5c, chess.jsx with fit()'s retries removed (the pre-6239001 one-measure effect) - the clear-of-the-tab-bar line red (the board 40px under it); the precondition, error and font-pin lines green
  // CONTROL-RECORD: 951cc9b 2026-11-13 total=4 red=1 scope=trial:10ff5e69dc21 how=#550 item (99), CT_G78_08P_ONLY=1: t5b, fit() re-measured on the FIRST frame only (no second frame, no fonts.ready) - the same line red, 40px under, so the block needs the second-frame re-measure itself; on the fix 983bc1598719 4/0 (128px above)
  // CT_G78_PRIM_ONLY=1 [#553 B1, jobs/review-analyze-game-sits-below-the-fold-with-stored-games-at-six-of-seven-geometries-2026-11-07's pair]
  // skips this block and runs only the primary-actions loop below (TC-INV-08f..08j at Kunal's phone and the seven columns).
  if(!process.env.CT_G78_PRIM_ONLY){const g='kunal761';const b=await L.launch(L.geoOpts({geo:g,name:'tactics-late-settle'}));await b.open();let ok=true;
   const rd=()=>b.page.evaluate(()=>{const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);
     const bar=document.querySelector('[data-ct="tabbar"]')||{getBoundingClientRect:()=>({top:window.innerHeight,height:0,bottom:window.innerHeight})};if(!gs.length||!bar)return null;const r=gs[0].getBoundingClientRect();const ab=document.querySelector('[data-ct="tactics-above"]');return {top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,barTop:Math.round(bar.getBoundingClientRect().top*10)/10,above:ab?Math.round(ab.getBoundingClientRect().top*10)/10:null};});
   try{await D.states['tactics'](b);await b.settle(600);
     await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>/^Show answer$/.test((x.getAttribute('aria-label')||(x.innerText||'').trim()||'')));if(x)x.click();});await b.settle(600);}catch(e){ok=false;}
   const m0=ok?await rd():null;   // card 1 with its answer shown, so the next tap is "Next motif" - a CARD CHANGE, which is what re-runs fit()
   const push=m0?Math.round(Math.max(40,m0.barTop-m0.bottom+40)):0;   // far enough that a board NOT re-measured ends 40px under the tab bar: at kunal761 the board is width-bound with room below it
   if(m0){await b.page.evaluate((push)=>{const tgt=()=>{const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);return gs[0]?gs[0].parentElement:null;};
       const mo=new MutationObserver(()=>{mo.disconnect();requestAnimationFrame(()=>{const ab=document.querySelector('[data-ct="tactics-above"]');if(ab){ab.style.marginTop=(parseFloat(getComputedStyle(ab).marginTop)||0)+push+'px';window.__late08p=true;window.__above08p=true;return;}const p=tgt();if(p){p.style.paddingTop=push+'px';window.__late08p=true;}});});
       mo.observe(document.getElementById('root'),{subtree:true,childList:true,characterData:true,attributes:true});
       const x=[...document.querySelectorAll('button')].find(x=>/^Next motif/.test((x.getAttribute('aria-label')||(x.innerText||'').trim()||'')));window.__next08p=!!x;if(x)x.click();},push);
     await b.settle(900);}
   const m1=m0?await rd():null;const late=await b.page.evaluate(()=>!!window.__late08p&&!!window.__next08p);
   // #555 B2x: SINCE f94a1df1 (the one board height for Tactics and Strategy) THE CARD BOX IS ABOVE THE BOARD (tactics-above, height upH) and
   // fit() counts the board's room from THAT box's top, not the board's - so a push between the box and the board (the board's parent, where
   // this block used to push) is a place fit() by design does not measure, and the board ended 40px under the foot on the #555 bundle
   // c8766586b794 while every re-measure ran. The late layout is now provoked ABOVE what fit() measures: the box's own top margin grows by the
   // push (a row above it settling late). The question is unchanged - is the layout re-measured in a later frame - and so is the line below.
   // On a bundle with no tactics-above (before f94a1df1) the push stays on the board's parent and the precondition reads the board's top.
   const above=await b.page.evaluate(()=>!!window.__above08p);const dq=above?(m0&&m1&&m0.above!=null&&m1.above!=null?m1.above-m0.above:null):(m0&&m1?m1.top-m0.top:null);
   L.say(!!m0&&!!m1&&late&&dq!=null&&Math.abs(dq-push)<=2,'TC-INV-08p '+g+' PRECONDITION the late layout was provoked: '+(above?'the card box above the board':'the board\'s top')+' moved '+(dq!=null?Math.round(dq*10)/10:'?')+'px after the first frame of the card change (pushed '+push+'px, enough that an unre-measured board ends 40px under the tab bar)',{m0,m1,late,push,above});
   L.say(!!m1&&m1.bottom<=m1.barTop,'TC-INV-08p '+g+' after a layout that settles AFTER the first frame, the board was re-measured: it ends '+(m1?(m1.barTop-m1.bottom>=0?(Math.round((m1.barTop-m1.bottom)*10)/10+'px above'):(Math.round((m1.bottom-m1.barTop)*10)/10+'px UNDER')):'?')+' the tab bar',{m0,m1});
   L.say(b.errs.length===0,'TC-INV-08p '+g+' zero app errors',b.errs.slice(0,3));
   await b.close();}
  if(process.env.CT_G78_08P_ONLY)return;
  await L.serve();const prims=[],folds=[],cards8=[];   // two first launches at once would each start the bundle's server; the sizes of the three blocks a printed summary waits for
  // TC-INV-08f..08j [#549, item (90); jobs/bench-inner-scrollers-invisible-to-the-overflow-rule-2026-09-28, Q2 as the orchestrator
  // ruled it on 4 Nov 2026 (decisions/the-orchestrators-calls-on-the-jobs-batch-8-left-out-for-them-2026-11-04): "on Puzzles (the
  // list of packs) the control that opens the first pack; on Review (the import box) its import button; each named by selector".
  // Puzzles: the roadmap on a fresh store, "▶ Start training" (it opens the first unsolved puzzle of the first tier). Review: the
  // import box's "⚡ Analyze Game", on the list screen with no stored games AND with the drive's seeded games (the state a player
  // with an account arrives in). Found BY TEXT, not by a hook. THE FOLD here is the top of the fixed tab bar when it is on
  // screen (it covers whatever sits under it), else innerHeight - both are printed. Stored-games Review is a known below-the-fold
  // defect, so it is PINNED as 08b is: a move either way is red, and the build that fixes it retires the pin.
  // measured at #549 on trial 1d1679f9c883 (HEAD afc6977): px of "⚡ Analyze Game"'s bottom past the fold, stored games, SETTLED (identical on two runs)
  // RE-PINNED at #549 item (100) [jobs/labels-truncate-in-shared-rows-2026-09-24], a pin moving WITH a fix and the reason stated: the
  // stored-games rows now REFLOW their opponent name and the line under it instead of ellipsising them, so the seeded rows are taller
  // (at 375x761 124/72/72px -> 156/104/88px), the games list reaches more of its min(46vh,340px) cap, and the import box below it sits
  // lower: 375x761 200.3 -> 260.3, 360x640 320.3 -> 334.6, 375x667 294.3 -> 321.1, 375x730 231.3 -> 287, 390x844 94.3 -> 177.3,
  // 414x896 28.5 -> 105.5, 440x956 -26.5 -> 47.5; 320x568 unchanged (the list was already at its cap there). Measured on trial
  // 4d7c48fa1578 (gate 78 subset log, then re-run). NOT ONLY A MOVE AT ONE COLUMN, said plainly: at 440x956 the import button was 26.5px
  // ABOVE the fold and is now 47.5px below it, so on that one geometry a player with stored games now scrolls to reach it; at every
  // other column it was already below the fold (200.3px on Kunal's phone). Named in the job's outcome for him to weigh.
  // #550 item (72) RE-PIN, measured twice on trial a0cfb40ec1d4 and once on t12 f0477c0d12aa (before (72)) to attribute it: item (72) took the
  // games row's brilliant pill under the WON badge and EST to the approximately sign (cf05c35), so the wider rows are shorter and the import
  // box sits closer to the fold: 375x761 260.3 -> 245.5, 375x730 287 -> 276.5, 390x844 177.3 -> 162.5, 414x896 105.5 -> 100.8; 320x568,
  // 360x640, 375x667 and 440x956 unchanged (identical on both runs; t12, the tree before (72), reads the old pins exactly). Still below the
  // fold at every column but 440x956's 47.5 - item (95) owns where the box goes (q12).
  const REV_PIN={"320x568":373.5,"360x640":334.6,"375x667":321.1,"375x730":276.5,"390x844":162.5,"414x896":100.8,"440x956":47.5,
    // [#549 fix round 4, A8-R4] Kunal's phone joins this loop. Its key carries the insets (w x h + safe), read from the GEOS entry, so
    // it can never collide with a no-inset column of the same size. Measured at #549 on trial 27d9c9980e1b (settled, first read 870.5) and again on c738ab207551 (HEAD 376ccde): 200.3 both.
    "375x761+51,31":245.5};
  const pv={};
  const find=(re)=>b=>b.page.evaluate((src)=>{const re=new RegExp(src);const btn=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').trim())&&x.getBoundingClientRect().height>2);
    const bar=document.querySelector('[data-ct="tabbar"]');const t=bar?bar.getBoundingClientRect():null;const fold=t&&t.height>0&&t.top<innerHeight?t.top:innerHeight;
    if(!btn)return {found:false,fold,vh:innerHeight};const q=btn.getBoundingClientRect();return {found:true,top:Math.round(q.top*10)/10,bottom:Math.round(q.bottom*10)/10,fold:Math.round(fold*10)/10,vh:innerHeight,bar:!!t};},re.source);
  const reachOf=(re)=>b=>b.page.evaluate((src)=>{const re=new RegExp(src);const btn=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').trim())&&x.getBoundingClientRect().height>2);
    const bar=document.querySelector('[data-ct="tabbar"]');const t=bar?bar.getBoundingClientRect():null;const fold=t&&t.height>0&&t.top<innerHeight?t.top:innerHeight;
    let sc=null;for(let p=btn.parentElement;p;p=p.parentElement){const st=getComputedStyle(p);if(st.touchAction==='none')return {blocked:true};if(/auto|scroll/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+1){sc=p;break;}}
    const q0=btn.getBoundingClientRect();const need=Math.max(0,q0.bottom-fold+2);if(sc&&need>0)sc.scrollTop+=need;
    const q=btn.getBoundingClientRect();const hit=document.elementFromPoint(q.left+q.width/2,Math.min(innerHeight-1,Math.max(0,q.top+q.height/2)));
    return {top:Math.round(q.top),bottom:Math.round(q.bottom),fold:Math.round(fold),owns:!!hit&&(hit===btn||btn.contains(hit))};},re.source);
  const SURF=[
    {key:'puzzles',label:'Puzzles roadmap (fresh store)',re:/^Start training$/,name:'"Start training"',go:b=>Z.states['roadmap'](b),pinned:false},
    {key:'review-empty',label:'Review list (no stored games)',re:/^⚡ Analyze [Gg]ame$/,name:'"⚡ Analyze Game"',go:b=>R.states['list-empty'](b),pinned:false},
    // #550 answer a12 (item 95): REV_PIN IS RETIRED. The paste row now sits above Import (Option A, docs/mockup-q12-paste-2026-11-11), so with
    // stored games "⚡ Analyze Game" is on screen on arrival at every column (measured on trial a6ef99c17548: its row top 123..128 at every
    // geometry, the tab bar at 512..900) and TC-INV-08i asserts that, as 08g and 08h do. REV_PIN above is kept as the record of what it was.
    // RV41 (#557, jobs/the-review-list-folds-its-setup-into-one-add-games-row-2026-12-20): with stored games the PGN box, Analyze, the import row,
    // the accounts and the note fold into one Add games row, so the primary action on arrival is that row (it opens them); Analyze is checked
    // inside it by gate 389. With no stored games the row starts open, so review-empty still carries Analyze.
    {key:'review-stored',label:'Review list (stored games)',re:/^Add games(\s|$)/,name:'"Add games"',go:b=>R.states['list-stored'](b),pinned:false}];
  for(const g of [...new Set(['kunal761',...L.TA7])]){   /* de-duplicated: kunal761 is in L.TA7 since batch 18 QA33 */
    const geo=L.GEOS[g];const n=geo.w+'x'+geo.h+(geo.safe?'+'+geo.safe:'');
    prims.push(ST.play('primary actions '+n,async()=>{
    const b=await L.launch(L.geoOpts({geo:g,name:'prim-'+n}));await b.open();
    for(const s of SURF){
      let reached=true;try{await s.go(b);}catch(e){reached=false;}
      // SETTLE PAST THE GRADING [CLAUDE.md, "text that arrives late"]: with stored games each row GROWS when its background grade
      // lands (78px to 140 and 97 in this container, the last one seconds later), pushing the button down ~16-46px - so a single
      // early read is a coin flip. Poll until the button's bottom holds for eight 500ms samples (cap 25s; three was too few at 440x956, where the last grade
      // landed after a 1.5s lull and moved it 11.7px) and print the first read.
      let r=reached?await find(s.re)(b):null;const first=r&&r.found?r.bottom:null;
      if(r&&r.found){let same=0;for(let t=0;t<50&&same<8;t++){await b.page.waitForTimeout(500);const r2=await find(s.re)(b);if(!r2.found)break;same=(r2.bottom===r.bottom)?same+1:0;r=r2;}}
      L.say(reached&&!!r&&r.found,n+' '+s.key+': TC-INV-08f the '+s.label+' was reached and carries '+s.name+' - the denominator, so a missing button reads red and not as on screen',{reached,button:r});
      if(!r||!r.found)continue;
      const past=Math.round((r.bottom-r.fold)*10)/10;pv[n+' '+s.key]=past;
      const sc=await b.innerScrollers();
      L.note('    '+n+' '+s.key+': '+s.name+' bottom '+r.bottom+' against the fold '+r.fold+' (tab bar top; innerHeight '+r.vh+'; first read '+first+') -> '+(past>0?past+'px BELOW the fold':'on screen')+';  inner scrollers: '+(sc.map(x=>x.id+' hides '+x.hiddenY+'px').join(', ')||'none'));
      if(!s.pinned){
        L.say(past<=0,n+' '+s.key+': TC-INV-'+(s.key==='puzzles'?'08g':s.key==='review-stored'?'08i':'08h')+' on arrival, unscrolled, '+s.name+' sits above the fold ('+(past<=0?(-past)+'px clear':past+'px BELOW it')+')',{past,bottom:r.bottom,fold:r.fold,inner:sc});
      } else if(REV_PIN&&Object.prototype.hasOwnProperty.call(REV_PIN,n)){
        L.say(Math.abs(past-REV_PIN[n])<=0.5,n+' '+s.key+': TC-INV-08i with stored games '+s.name+' sits '+past+'px past the fold on arrival, as pinned ('+REV_PIN[n]+'). A known below-the-fold defect pinned, not passed; a move either way is red',{past,pin:REV_PIN[n],inner:sc});
      } else L.note('    TC-INV-08i NOT ASSERTED at '+n+': no REV_PIN for it.');
      const reach=await reachOf(s.re)(b);
      L.say(!reach.blocked&&reach.top>=0&&reach.bottom<=reach.fold&&reach.owns,n+' '+s.key+': TC-INV-08j and '+s.name+' is REACHABLE - after its own scroller is scrolled it sits above the fold and owns its centre',reach);
    }
    await b.close();
    }));
  }
  const primSaid=Promise.all(prims).then(()=>{
  L.note('    PRIMARY ACTIONS MEASURED (px past the fold on arrival): '+JSON.stringify(pv));
  });
  if(process.env.CT_G78_PRIM_ONLY){await primSaid;await ST.all();return;}
  const got={};
  for(const g of L.TA7){
    const geo=L.GEOS[g];const n=geo.w+'x'+geo.h;
    folds.push(ST.play('New game '+n,async()=>{
    const b=await L.launch(L.geoOpts({geo:g,name:'fold-'+n}));await b.open();
    let reached=true;try{await P.states['setup'](b);}catch(e){reached=false;}
    const m=reached?await b.metrics():null;
    const sc=reached?await b.innerScrollers():[];
    const r=reached?await b.page.evaluate(()=>{const btn=[...document.querySelectorAll('button')].find(x=>/^Start game$/.test((x.innerText||'').trim()));
      if(!btn)return null;const q=btn.getBoundingClientRect();return {top:Math.round(q.top*10)/10,bottom:Math.round(q.bottom*10)/10,vh:innerHeight};}):null;
    L.say(reached&&!!r,n+': TC-INV-08a the Play setup sheet was reached and carries "Start game" - the denominator, so a missing button reads red and not as on-screen',{reached,button:r});
    if(!r){await b.close();return;}
    const past=Math.round((r.bottom-r.vh)*10)/10;got[n]=past;
    const hidden=sc.reduce((a,x)=>a+x.hiddenY,0);
    L.note('    '+n+': Start game bottom '+r.bottom+' on a '+r.vh+'px viewport -> '+(past>0?past+'px BELOW the fold':'on screen ('+(-past)+'px above the fold)')+';  over() reads '+(m&&m.over?m.over.over:'?')+';  inner scrollers: '+(sc.map(x=>x.id+' hides '+x.hiddenY+'px').join(', ')||'none'));
    if(FOLD_PIN&&Object.prototype.hasOwnProperty.call(FOLD_PIN,n)){
      L.say(Math.abs(past-FOLD_PIN[n])<=0.5,n+': TC-INV-08b "Start game" sits '+past+'px past the fold on arrival (0 or less is on screen), as pinned ('+FOLD_PIN[n]+'). Below the fold at six of the seven, a known defect waiting on the options-row build. A move in either direction is red, so that build retires this pin',{past,pin:FOLD_PIN[n],innerHiddenY:hidden,overReads:m&&m.over?m.over.over:null});
    } else {
      L.note('    TC-INV-08b NOT ASSERTED at '+n+': no FOLD_PIN for it yet.');
    }
    // REACH: scroll the button's own finger-scrollable ancestor and require it fully on screen.
    const reach=await b.page.evaluate(()=>{const btn=[...document.querySelectorAll('button')].find(x=>/^Start game$/.test((x.innerText||'').trim()));
      let sc=null;for(let p=btn.parentElement;p;p=p.parentElement){const st=getComputedStyle(p);if(st.touchAction==='none')return {blocked:true};if(/auto|scroll/.test(st.overflowY)&&p.scrollHeight>p.clientHeight+1){sc=p;break;}}
      const q0=btn.getBoundingClientRect();const need=Math.max(0,q0.bottom-innerHeight+2);if(sc&&need>0)sc.scrollTop+=need;
      const q=btn.getBoundingClientRect();const hit=document.elementFromPoint(q.left+q.width/2,Math.min(innerHeight-1,Math.max(0,q.top+q.height/2)));
      return {top:Math.round(q.top),bottom:Math.round(q.bottom),vh:innerHeight,owns:!!hit&&(hit===btn||btn.contains(hit))};});
    L.say(!reach.blocked&&reach.top>=0&&reach.bottom<=reach.vh&&reach.owns,n+': TC-INV-08c and it is REACHABLE - after its own scroller is scrolled it sits fully on screen and owns its centre, so the pin above can never hide "unreachable" behind "below the fold"',reach);
    await b.close();
    }));
  }
  const foldSaid=Promise.all(folds).then(()=>{
  L.note('    FOLD MEASURED (px past the fold on arrival): '+JSON.stringify(got));
  });
  // TC-INV-08d/08e [#549, item (87); jobs/tactics-landing-overflows-104px-and-sits-under-the-tab-bar-2026-09-28; Kunal's default
  // (5) on questions/B8-SMALL-DEFAULTS, 4 Nov 2026: "Tactics keeps the board clear of the tab bar, as Lessons and Puzzles do"].
  // Discover -> Tactics, both of its tabs, AT REST (#root unscrolled): the board is the thing that screen is for, and its bottom
  // must sit at or above the fixed tab bar's top, read on the LIVE elements. Before #549 it ran 14px under at 375x730, 65 at
  // 375x679 and 119.5 at 320x568. The board is found as the widest 8-column grid, NOT by the data-ct hook #549 added, so this
  // assertion reads the same element on a bundle that predates the fix (CLAUDE.md, the selector-its-own-build-adds rule).
  // [#549 fix round 4, A1-R4 and A2-R4] EVERY CARD, NOT THE FIRST ONE, AND THE STRATEGY TAB PROVEN REACHED. The first version read
  // only the landing motif and the first strategy card, so it could not see that the 12th motif (Decoy, whose idea runs a line
  // longer) put the board 4.8px under the bar on #548 and shrank it 367.5 -> 356 on Kunal's phone once the fit landed, nor that at
  // 375x730 the width changed card to card. So each tab is now STEPPED THROUGH EVERY CARD (Tactics: "Show answer" then "Next motif";
  // Strategy: "Next"), each card read at rest before it is touched; 08e asserts every card is clear of the bar and 08k asserts the
  // board is ONE width on every card (the board must never jump). 08d is the denominator: the tab's own controls are on screen
  // (Tactics: "Show answer"; Strategy: "‹ Prev" and no "Show answer") - the heading is on both tabs, so it cannot tell them apart -
  // and every card from 1/N to N/N was visited, read from the card's own counter.
  const tgot={};
  // batch 18 QA33 (found on the #557 head c33dda82, 19 red there): since LY21's three-box row (5a9859a1) Previous and Next carry their WORDS
  // where they fit (375 wide and up: innerText 'Previous' / 'Next', aria-label 'Previous motif' / 'Next motif' / 'Previous idea' / 'Next idea')
  // and are icons only at 320 and 360. Every finder in this block and in 08p read the painted text FIRST and the aria-label only when the
  // text was empty, so at 375 and wider it read 'Next' and never found 'Next motif' or 'Previous idea': 08d visited one card, 08l found no
  // Next motif and 08p never changed the card. A control's NAME is its aria-label when it has one, so the six readers now ask for that
  // first and the painted text second (unchanged for a button with no aria-label, which is every bundle before batch 13).
  const readCard=b=>b.page.evaluate(()=>{const root=document.getElementById('root');if(root)root.scrollTop=0;
    const gs=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.split(' ').length===8&&d.getBoundingClientRect().width>100).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width);
    const bar=document.querySelector('[data-ct="tabbar"]')||{getBoundingClientRect:()=>({top:window.innerHeight,height:0,bottom:window.innerHeight})};   /* #555 B2: no tab bar on the Tactics page now - its foot is the screen's */
    // #550 answer a26 (AUD-L01, Option A): the page's heading went into ONE bar - back, the two tabs, the menu - so the denominator's
    // "this is the Tactics page" reads the two tab buttons by their text (not the data-ct the same build added), and the old heading or
    // the new bar's tabs both satisfy it, so the check reads the same page on a bundle from before a26.
    const head=[...document.querySelectorAll('div')].some(d=>/^Tactics & strategy$/i.test((d.innerText||'').trim()))||(['Tactics','Strategy'].every(t=>[...document.querySelectorAll('button')].some(x=>(x.innerText||'').trim()===t)));
    // #550 a26: the page's controls (Hint, Show answer, Next motif, Prev, Next) must end ABOVE the tab bar, and #root must not scroll
    const ctls=[...document.querySelectorAll('button')].filter(x=>/^(💡 ?Hint|Hint|Show answer|Next motif|‹ Prev|Next ›|Previous idea|Next idea)/.test((x.getAttribute('aria-label')||(x.innerText||'').trim()||''))&&x.getBoundingClientRect().height>2).map(x=>({t:(x.getAttribute('aria-label')||(x.innerText||'').trim()||'').slice(0,12),bottom:Math.round(x.getBoundingClientRect().bottom*10)/10}));
    const rsc=root?Math.max(0,root.scrollHeight-root.clientHeight):null;
    const back=[...document.querySelectorAll('button')].find(x=>/^(‹ Back)$/.test((x.innerText||'').trim())||x.getAttribute('aria-label')==='Back');const backTop=back?Math.round(back.getBoundingClientRect().top):null;
    const btn=re=>[...document.querySelectorAll('button')].some(x=>re.test(x.getAttribute('aria-label')||(x.innerText||'').trim()||'')&&x.getBoundingClientRect().height>2);   // batch 13: icons-only RowBtn named by aria-label
    const ctr=[...document.querySelectorAll('span,[data-ct="tactics-count"]')].map(x=>(x.innerText||'').trim()).map(t=>/(?:^|· )(\d+)\/(\d+)$/.exec(t)||/^(?:(?:Motif|Idea) )?(\d+) of (\d+)(?:\s|$)/.exec(t)).find(Boolean);   /* #555 B2x: since 0db9e4e3 (job 3 (b), his q4) the count is in the top row upright, 'Motif N of 13' / 'Idea N of 18' (tactics-count-txt), without its word ('N of M') at a width of 360 or less - the N/M form stays for a bundle before it */   // #555 B1 (AUD-L04): the motif counter is a button now (tactics-count); Strategy's stays a span
    const o={board:!!gs.length,bar:!!bar,head,tacticsCtl:btn(/^Show answer$/),strategyCtl:btn(/^(‹ Prev|Previous idea)$/),card:ctr?+ctr[1]:null,of:ctr?+ctr[2]:null,ctls,rsc,backTop};
    if(!gs.length||!bar)return o;const r=gs[0].getBoundingClientRect(),t=bar.getBoundingClientRect();
    return Object.assign(o,{top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,barTop:Math.round(t.top*10)/10,left:Math.round(r.left*10)/10,right:Math.round(r.right*10)/10,vw:window.innerWidth});});
  const press=(b,re)=>b.page.evaluate(src=>{const re=new RegExp(src);const x=[...document.querySelectorAll('button')].find(x=>re.test((x.getAttribute('aria-label')||(x.innerText||'').trim()||'')));if(x)x.click();return !!x;},re.source);   // batch 13: icons-only RowBtn named by aria-label
  for(const g of [...new Set(['kunal761',...L.TA7])]){   /* de-duplicated: kunal761 is in L.TA7 since batch 18 QA33 */
    const geo=L.GEOS[g];const n=geo.w+'x'+geo.h+(geo.safe?'+'+geo.safe:'');
    cards8.push(ST.play('Tactics and Strategy '+n,async()=>{
    const b=await L.launch(L.geoOpts({geo:g,name:'tactics-'+n}));await b.open();
    let reached=true;try{await D.states['tactics'](b);await b.settle(400);}catch(e){reached=false;}
    for(const tab of ['Tactics','Strategy']){
      if(reached&&tab==='Strategy'){await press(b,/^Strategy$/);await b.settle(400);}
      const cards=[];let m=reached?await readCard(b):null;const first=m;const hintBad=[];let hintN=0;
      const onTab=c=>!!c&&(tab==='Tactics'?c.tacticsCtl&&!c.strategyCtl:c.strategyCtl&&!c.tacticsCtl);
      if(m&&m.board&&m.bar&&onTab(m)&&m.of){
        for(let k=0;k<m.of;k++){
          if(k>0){if(tab==='Tactics'){await press(b,/^Show answer$/);await b.settle(150);if(k===1){const sh=await readCard(b);const nm=sh.ctls.find(x=>/^Next motif/.test(x.t));L.say(!!sh.board&&sh.top===cards[0].top&&sh.w===cards[0].w,n+' Tactics: TC-INV-08l with the answer SHOWN the board does not move ('+cards[0].top+'/'+cards[0].w+' at rest, '+sh.top+'/'+sh.w+' shown) - the board never jumps when the answer appears (antagonist A round 2, P2)',{rest:{top:cards[0].top,w:cards[0].w},shown:{top:sh.top,w:sh.w}});L.say(!!nm&&nm.bottom<=sh.barTop&&sh.rsc!==null&&sh.rsc<=0.5,n+' Tactics: TC-INV-08l with the answer SHOWN "Next motif" ends above the tab bar and the page does not scroll ('+(nm&&nm.bottom)+' against '+sh.barTop+', #root overflow '+sh.rsc+')',{nm,barTop:sh.barTop,rsc:sh.rsc});}await press(b,/^Next motif/);}else await press(b,/^(Next ›|Next idea)$/);await b.settle(300);m=await readCard(b);}
          if(!m||!m.board||!m.bar||!onTab(m))break;cards.push(m);
          // #550 antagonist A round 2 (P1): WITH THE HINT ON (every motif card) the hint is not clipped silently - it fits its box or the box
          // fades at its foot - and the page's controls still end above the tab bar. Hint is a toggle, so it is closed again after the read.
          if(tab==='Tactics'&&await press(b,/Hint$/)){await b.settle(250);/* RE-KEYED [batch 18 TS5, 23 Dec 2026]: the hint opens in the white bubble over the card; read as the dialog of that colour whose words start with the bulb, its own scroller and its fade */const hs=await b.page.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u{1F4A1}/u.test((e.textContent||'').trim()));if(!d)return null;const e=[d,...d.querySelectorAll('*')].find(x=>/auto|scroll/.test(getComputedStyle(x).overflowY))||d;
              return {ch:e.clientHeight,sh:e.scrollHeight,mask:[...d.querySelectorAll('*')].some(x=>/gradient/.test(getComputedStyle(x).backgroundImage)&&x.getBoundingClientRect().height>4)};});const hc=await readCard(b);
            const hctl=hc.ctls.length?Math.max(...hc.ctls.map(x=>x.bottom)):null;
            if(!hs||hs.sh>hs.ch+1&&!hs.mask||hctl===null||hctl>hc.barTop||hc.rsc>0.5)hintBad.push({card:k+1,hs,hctl,barTop:hc.barTop,rsc:hc.rsc});hintN++;
            await press(b,/Hint$/);await b.settle(150);}
        }
      }
      if(tab==='Tactics')L.say(hintN>0&&hintBad.length===0,n+' Tactics: TC-INV-08l with the HINT on, on every card ('+hintN+'), the hint fits its box or fades at its foot, and the controls stay above the tab bar with the page unscrolled (antagonist A round 2, P1: it was clipped to 18px at 320x568 with no fade)',{hintN,hintBad:hintBad.slice(0,4)});
      const seen=cards.map(c=>c.card);const all=!!first&&!!first.of&&cards.length===first.of&&seen.every((c,k)=>c===k+1);
      L.say(!!first&&first.board&&first.bar&&first.head&&onTab(first)&&all,n+' '+tab+': TC-INV-08d Discover -> Tactics was reached, the '+tab+' tab is the one on screen (its own controls are, the other tab\'s are not) with its board and the tab bar found, and every card 1/'+(first&&first.of)+' to '+(first&&first.of)+'/'+(first&&first.of)+' was read - the denominator, so a missed tab or a missing card reads red and not as clear',{first,visited:seen});
      if(!cards.length)continue;
      const unders=cards.map(c=>Math.round((c.bottom-c.barTop)*10)/10);const worst=Math.max(...unders);const wk=unders.indexOf(worst)+1;
      tgot[n+' '+tab]=worst;
      L.say(worst<=0,n+' '+tab+': TC-INV-08e at rest the board is clear of the tab bar on EVERY card ('+cards.length+'): the worst is card '+wk+' at '+(worst<=0?(-worst)+'px above it':worst+'px UNDER it'),{unders});
      // TC-INV-08l [#550 answer a26, AUD-L01 Option A: "there should be no scrolling"]: at rest on EVERY card the page's own controls end at
      // or above the tab bar's top and #root does not scroll; and (08m) the back control is in the first 80px of the screen, not scrolled away.
      const ctlPast=cards.map(c=>c.ctls.length?Math.max(...c.ctls.map(x=>x.bottom))-c.barTop:null);
      L.say(cards.every(c=>c.ctls.length>0)&&ctlPast.every(x=>x!==null&&x<=0),n+' '+tab+': TC-INV-08l at rest the page\'s own controls end above the tab bar on EVERY card ('+cards.length+'; worst '+Math.max(...ctlPast.map(x=>x===null?999:x))+'px past its top)',{ctlPast,first:cards[0].ctls});
      L.say(cards.every(c=>c.rsc!==null&&c.rsc<=0.5),n+' '+tab+': TC-INV-08l and the page does not scroll on any card (#root overflow '+[...new Set(cards.map(c=>c.rsc))].join(', ')+'px)',{rsc:cards.map(c=>c.rsc)});
      L.say(cards.every(c=>c.backTop!==null&&c.backTop>=0&&c.backTop<80),n+' '+tab+': TC-INV-08m the back control is in the first 80px of the screen on every card ('+[...new Set(cards.map(c=>c.backTop))].join(', ')+')',{backTops:cards.map(c=>c.backTop)});
      const ws=[...new Set(cards.map(c=>c.w))];
      // TC-INV-08q [jobs/gate-78-does-not-check-where-the-tactics-board-sits-sideways-2026-11-18]: the board's HORIZONTAL place. 08e reads only
      // its bottom and 08k only its width, so a board shoved 80px sideways passed both (measured at batch 12 with a probe patch). On EVERY card
      // the board's left edge is at or after the screen's left, its right edge at or before the screen's right (the width read is the live
      // innerWidth), it is centred (gap left and gap right within 1px of each other), and its left edge is ONE value across the cards.
      const lefts=[...new Set(cards.map(c=>c.left))];
      const offs=cards.map(c=>typeof c.left!=='number'?999:Math.round(Math.abs(c.left-(c.vw-c.right))*10)/10);
      L.say(cards.length>0&&cards.every(c=>typeof c.left==='number'&&c.left>=-0.5&&c.right<=c.vw+0.5)&&Math.max(...offs)<=1&&lefts.length===1,n+' '+tab+': TC-INV-08q the board sits inside the screen and centred on EVERY card ('+cards.length+'): left '+lefts.join(', ')+'px, right '+[...new Set(cards.map(c=>c.right))].join(', ')+'px of '+(cards[0]&&cards[0].vw)+', worst off-centre '+Math.max(...offs)+'px',{lefts,rights:cards.map(c=>c.right),vw:cards[0]&&cards[0].vw,offs});
      L.say(ws.length===1,n+' '+tab+': TC-INV-08k the board is ONE width on every card ('+ws.join(', ')+'px'+(ws.length>1?', cards '+cards.map((c,k)=>(k+1)+':'+c.w).join(' '):'')+') - the board must never jump between cards',{widths:cards.map(c=>c.w),tops:cards.map(c=>c.top)});
    }
    await b.close();
    }));
  }
  const cardsSaid=Promise.all(cards8).then(()=>{
  L.note('    TACTICS BOARD vs TAB BAR (px under the bar at rest; <= 0 is clear): '+JSON.stringify(tgot));
  });
  // TC-INV-08n [#550 answer a18 on jobs/bench-inner-scrollers-invisible-to-the-overflow-rule-2026-09-28, the orchestrator's ruling a18: "no single
  // control. Home's four tiles (Discover, Puzzles, Review and Play) are its primary actions, so TC-INV-08's Home arm in gate 78 asks that each be
  // fully on screen at rest at 375x761 and at 320x568, with its control; a tile found below the fold is pinned, not passed ... until his answer on
  // Home's layout (the audit's AUD-H01) lands"]. AUD-H01 has landed (the compact footer and tiles) and 320x568 still puts the second row below the
  // fold, so those two are PINNED at the distance measured, and a move either way is red. The tiles are found by their icon hooks (tile-ic-<k>,
  // #366's, not this build's) and their buttons' rects read unscrolled; the fold is the viewport's bottom (Home is drawn over the tab bar).
  /* RE-PINNED 41 -> 57 [#550 helper app A, jobs/gate-78-home-tile-57px-past-the-fold-at-320x568-against-a-pin-of-41-2026-11-14]: a STALE PIN,
     not a regression to undo. Bisected on 320x568 by building chess.jsx at each commit: d4db161^ reads 41 (tile 455.5..609), d4db161 reads 57
     (471.5..625) and nothing after it moves the tile (c6482ed^, c6482ed, fe3b8fd all 57; 690d199 touches only windows 720 wide or more). d4db161
     is the Today card (jobs/build-home-one-today-card, his mockup 77Z8gWxqwyobzVQ6iyGFPG): one 84px card where the 68px streak strip was, the
     16px, and gate 49 re-pinned the column for it in that build (TC-HM-038 pins the card at 84; TC-HM-004/008/016 pin 761 and the tiles at
     306/471.5) while this pin was not re-run. Drawing the card tighter on a short phone puts the tile back at 41 and reds those seven gate-49
     pins of his mockup, so the design stands and the pin moves. What a finger needs: nothing - the tile's top is at 471.5 in a 568 screen, so
     96.5 of its 153.5px are on screen and it is tapped without scrolling; only its caption's foot is below the fold. */
  /* PIN RETIRED [#553, jobs/home-spread-down-to-the-tab-bar-with-a-board-and-play-sign-as-the-play-icon-2026-11-18, his card 86 pick A: 'fix the
     320x568 overflow first'; Amber: flags/amber-553-home-phone-fit-and-spread]: Home is fitted to the window on a phone, so at 320x568 the
     Review and Play tiles are on screen at rest (37.8px clear, measured on the trial 12d354e48f34) and the check is the stricter one: fully on screen. */
  {const HOME_PIN={};   // was {'320x568':{analyze:57,play:57}}   // px past the fold, measured on fe3b8fd's tree (41 before the Today card, 88 before AUD-H01)
   for(const g of ['kunal761','se'])ST.play('Home '+g,async()=>{
     const geo=L.GEOS[g];const n=geo.w+'x'+geo.h+(geo.safe?'+'+geo.safe:'');
     const b=await L.launch(L.geoOpts({geo:g,name:'home-tiles-'+n}));await b.open();await b.settle(1200);
     const t=await b.page.evaluate(()=>{const o={};const ov=document.querySelector('[data-ct="tile-ic-learn"]');const sc=ov&&ov.closest('div[style*="overflow"]');
       for(const k of ['learn','puzzle','analyze','play']){const ic=document.querySelector('[data-ct="tile-ic-'+k+'"]');const bt=ic&&ic.closest('button');if(!bt)continue;const r=bt.getBoundingClientRect();o[k]={top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10};}
       return {tiles:o,fold:innerHeight};});
     const ks=['learn','puzzle','analyze','play'];
     L.say(ks.every(k=>t.tiles[k]),n+': TC-INV-08n DENOMINATOR Home\'s four tiles were found by their icon hooks ('+Object.keys(t.tiles).join(', ')+')',t);
     for(const k of ks){if(!t.tiles[k])continue;const past=Math.round((t.tiles[k].bottom-t.fold)*10)/10;const pin=HOME_PIN[n]&&HOME_PIN[n][k];
       if(pin==null)L.say(past<=0,n+' '+k+': TC-INV-08n at rest the tile is fully on screen ('+(past<=0?(-past)+'px clear':past+'px BELOW the fold')+')',{past,tile:t.tiles[k],fold:t.fold});
       else L.say(Math.abs(past-pin)<=1,n+' '+k+': TC-INV-08n the tile sits '+past+'px past the fold at rest, as PINNED ('+pin+'): a known below-the-fold tile at this geometry after AUD-H01, pinned not passed; a move either way is red',{past,pin});}
     await b.close();});}
  await primSaid;await foldSaid;await cardsSaid;await ST.all();
},'78-inner-scroller-fold');
// THE CONTROL RECORD gates/control-audit.js READS [#546 item (89)]. #545 measured this control and deferred the line so its gated
// tree would not change; its trial bundle did not survive its container, so it was REBUILT from the recipe at #546 with
// gates/build.sh + CT_OUT (app.js untouched) and re-run against this file at a35524b, whose L.say set is today's.
// CONTROL-RECORD: a35524b 2026-10-30 total=22 red=7 scope=trial:f6c76d217316 how=setup-start 20px lower (marginTop 4 -> 24), one change - TC-INV-08b off its FOLD_PIN at all seven geometries, each by 20px [rebuild of #545's 5e17541ffc01]
// CONTROL-RECORD: 2184ab23 2026-12-23 total=187 red=17 scope=trial:6b461e92060a how=batch 18 B3 QA33, THE DRILL SEVEN's phone member kunal761 (L.TA7) with its FOLD_PIN measured at -217: a CSS rule injected into chess.jsx that paints ONLY at height 740-780 and width <= 380 (375x761, not 375x730): the lesson note pushed 24px, Start game 60px, the drill verdict's pz-top divs clipped to 14px (trial 6b461e92060a over the #557 head 5a9859a1's chess.jsx) - TC-INV-08b at 375x761 red (-161 against -217); the other 16 red are red on the head too (trial a298cc24cc66, 171/16: TC-INV-08p kunal761 and TC-INV-08d/08l on Tactics and Strategy at six geometries, pre-existing at 5a9859a1 and not caused by this change)
// CONTROL-RECORD: 8111abe2 2026-12-23 total=175 red=14 scope=trial:c56a4318fa14 how=batch 18 B3 QA33, the finders reading a control's aria-label first: pairs break 78-strategy-tab-unreachable (the Strategy tab button reads Plans at all four sites) on 8111abe2's chess.jsx - TC-INV-08d red on Tactics and on Strategy at all seven geometries (14 lines), every other line green; the real code on the same head 217/0 (trial 9e25bf3b531b). The same run found breaks 78-one-card-narrower and 78-board-under-the-tab-bar BLIND: both change setCap on a line the board's size no longer follows (widths 375 x13 and 320 x13, 160 and 116 above the foot, unchanged), so 08e and 08k are NOT shown able to fail by this record
// CONTROL-RECORD: a9e66ac 2026-11-06 total=54 red=6 scope=trial:7655d031c876 how=the #549 item (87) tree with chess.jsx at bd8c4a7 (no fit to the tab bar), one change - TC-INV-08e red at 320x568 Tactics and Strategy, 360x640 Tactics and Strategy, 375x667 Tactics and 375x730 Tactics
// CONTROL-RECORD: bae7803 2026-11-06 total=142 red=7 scope=trial:c738ab207551 how=the run-head tree 376ccde (per-card fit, no idea-box or title-row reservation), one change against the fix - TC-INV-08k red at 375x761+51,31 Tactics, 320x568 Tactics and Strategy, 360x640, 375x667 and 375x730 Tactics; TC-INV-08e red at 320x568 Tactics (5.3px under on four motifs)
// CONTROL-RECORD: bae7803 2026-11-06 total=126 red=8 scope=trial:7f72a195020d how=the fix with the Strategy tab button relabelled 'Plans' so the gate's click misses - TC-INV-08d red on Strategy at all eight geometries (the tab is proven reached, A2-R4); the run emits 126 lines because the missed tab's 08e and 08k do not run
// CONTROL-RECORD: 6180c2b 2026-11-11 total=224 red=13 scope=trial:8f0c3906c86c how=#550 c_h18, a bundle built for this control: the tree before antagonist A round 2's Tactics hint fix (e856800) with Home's tiles pushed 400px down - TC-INV-08l (hint on every card) red at all five geometries and TC-INV-08n (Home, AUD-H01) red at 375x761 for all four tiles and at 320x568 for all four (two below the fold, two off their 41px pin); every other line green. On t52 (28378590a526) 224 of 224 green
// CONTROL-RECORD: 6ff1c24 2026-11-11 total=142 red=8 scope=trial:e8bb320d6d6d how=#550 item (133): c133, the Puzzles roadmap's '▶ Start training' pushed 900px down (marginTop 12 -> 900) - TC-INV-08g red at all eight geometries (172..584px below the fold); 08f's denominator and 08j's reach-by-scrolling stay green, which is right; good trial 4fe71d55db29 142/0
// CONTROL-RECORD: faa82a9 2026-11-13 total=224 red=8 scope=trial:083703d6aace how=#550 job gate-78-assertions-08f-to-08j-are-uncontrolled (whatIsLeft, 08h): the Review paste row pushed 900px down ONLY when ct_accts is empty - TC-INV-08h red at all eight geometries (139..526px below the fold) while 08i (stored games, same button) and 08j's reach-by-scrolling stay green; 08i's own red is the 831e068 record above; on 342f7329901b 224/0
// CONTROL-RECORD: 84932825 2026-11-24 total=213 red=15 scope=trial:e3ba55b63257 how=#553 his pick A (card 87), THE SUBJECT REMOVED: the tree before ('▶ Start game', '▶ Start training') - TC-INV-08a and TC-INV-08f, the denominators that find each button by its words, red at every geometry they run; on the trial 1dbb02504e31 243/0
// CONTROL-RECORD: 3d06d250 2026-11-24 total=73 red=16 scope=env:CT_G78_PRIM_ONLY=1,trial:8c05470b0d26 how=#553 B3, jobs/gate-78-assertions-08f-to-08j-are-uncontrolled-2026-11-07 (the 15 Nov check's GAP, 08j): Review's paste row given touch-action none, so a finger cannot scroll it into view - TC-INV-08j red on review-empty and review-stored at all eight geometries (blocked), 08f, 08g, 08h and 08i green; the tree (trial 05c97b33af70) 73/0
// CONTROL-RECORD: 3d06d250 2026-11-24 total=73 red=8 scope=env:CT_G78_PRIM_ONLY=1,trial:5945a07f336e how=#553 B3, same job (08g on the line as it now reads): c133 again, the Puzzles roadmap's Start training marginTop 12 -> 900 - TC-INV-08g red at all eight geometries (189..605px below the fold), 08f, 08j and the Review lines green
// CONTROL-RECORD: 362918b6 2026-12-11 total=4 red=1 scope=trial:680aec4106b9 how=#555 B2x, CT_G78_08P_ONLY=1: the head tree with fit()'s later-frame and fonts.ready re-measures removed (one measure in the layout effect) - with the push now above the card box (tactics-above, 200px), the board ends 40px UNDER the foot (426..801), the clear-of-the-foot line red, the precondition green; the #555 bundle c8766586b794 4/0 (101px above) and the a33b4ddf trial 73eff6f2a05f 4/0 by the old route (no tactics-above)
// CONTROL-RECORD: 362918b6 2026-12-11 total=243 red=16 scope=trial:350ef0185a0a how=#555 B2x, the top row's count off by one ('Motif N of 13' / 'Idea N of 18' naming the next card, gate 175's mutant) - TC-INV-08d red on both tabs at all eight geometries (the cards read 2..1, not 1..N), every other line green; the #555 bundle c8766586b794 243/0
// SELECTOR-OPENED: tactics-above reading=fallback B6 batch 17: the late-layout push and its measure use this hook or, without it, the board's top
// SELECTOR-OPENED: tactics-count reading=fallback B6 batch 17: the counter is found among spans by its words (N/M, Motif N of M) as well as by this hook
