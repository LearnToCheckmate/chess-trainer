'use strict';
// gates/regress/139-one-top-row-standard.js - ONE TOP ROW, ONE TITLE, ONE BUTTON HEIGHT, ONE BOARD TOP. US-R147 / TC-R215a..h.
//
// WHY [#550, docs/formatting-audit-2026-11-12, P1 findings FMT-A-01, A-02, A-03, A-05, A-06, B-01, B-02, B-03; Kunal 12 Nov, "All in this
// batch, top first", and on the titles "I prefer it being center aligned on the screen titles"; run-answers a42, his board rule]: the
// screen title changed place, size and typeface screen to screen; back and menu came in four sizes and three distances from the edge, none
// 44x44 on most screens; Tactics' buttons were 38 and 36 high where every other board screen uses 44; the lesson's close X moved between
// demo and practice and practice showed two ⋯; the Tactics board jumped 78.5px between its two tabs; and the online game shrank its board
// to 192 at game over and scrolled the page.
// WHAT IT READS: the bundle under test (CT_APP), at kunal761, 375x667, 320x568 and sideways 761x375. Every element is found by WHAT IT IS
// (its accessible name, its glyph or its words), never by a data-ct this build added (CLAUDE.md, #432: a check that reads only what the fix
// added cannot see the defect the fix removes). The corners are the top-left back (aria-label Back/Home/Back to games, or the words
// '‹ Home') and the top-right menu (aria-label 'Menu and settings', or Review's '⋯' More); the title is the screen's own words.
// THE STANDARD (chess.jsx TOP_EDGE, TOP_BTN, TOP_TITLE): corners >= 44x44 at 8 from their edge (+-1); title centre within 2 of the screen
// centre, 18px weight 800, one font family on every screen; Tactics/Strategy action buttons 44 high; the Tactics and Strategy boards at one
// top; the Tactics answer opens over the board, which neither moves nor shrinks; the lesson X is the bar's first button and ⋯ its last, in
// demo and practice, with one ⋯ on screen; on a short phone the lesson's row under the board folds into the bar (Now I'll try it is a bar
// button, Other lines in the ⋯ sheet) and the board is the screen width at 320x568; the online game over keeps the board 375 on his phone
// with no page scroll (gate 100's stand-in cloud, a finished game).
// KNOW ITS LIMIT: on a short phone (375x667, 320x568) the Review board has no header row - back and ⋯ live in its top player bar, which
// sits at the board's edge, and the title is not shown (#351, Kunal: 'relocate them') - so there only the 44x44 size is asserted.
// THE REST OF THE AUDIT (TC-R215i..r, the same build, formatting audit FMT-A-02/A-04/A-06..A-14, B-04..B-08, Kunal's pick 12 Nov): Puzzle
// training, free play and both drills carry the standard corners (back 'Back to Roadmap' / 'Back to Review', words in the accessible name,
// and the menu) with no board smaller than before (i); the top row sits at TOP_Y (2) under the safe area on every upright screen (j) -
// AT kunal761 A SCREEN THAT PADS BY THE APP'S OWN safeTop (the Review summary) READS 51 + 2, because headless Chromium has no env() and
// ct_safe drives only safeTop; on his phone both read the inset + 2, so 2 or 53 is accepted there and nowhere else; one sheet header (l);
// the online game's actions in the one secondary style (m); the 12 gutter on pages with no board (n); list rows radius 12 and a Gambits row
// the height of an Openings row (o); one section label (p); 44pt tap targets (q); the main buttons 44 high radius 12 (r).
// CONTROL-RECORD: 9a6a5c6 2026-11-12 total=227 red=123 scope=trial:749a261311ba how=#550 the tree before this build (HEAD 9a6a5c6, built as t0): 38x30 menus and left/off-centre titles in four sizes (TC-R215a 57 red, b 33), 38- and 36-high Tactics buttons (c 9), the Tactics board 78.5 lower than Strategy's and short of the width at 375x667/320x568 (d 5), the answer in a box under the board (e 3), X mid-bar in the demo and two ⋯ in practice (f 9), the 320x568 lesson board 270.9 with the row under it (g 5), the online game-over board 192 and the page scrolling 80 (h 2) - every case red; on a43f44594f3b 233/0
// CONTROL-RECORD: faa82a9 2026-11-12 total=385 red=82 scope=trial:9f4f6f823150 how=#550 formatting audit, the rest (TC-R215i..r): the branch tip before it (HEAD faa82a9, built as t0) - no menu and a 119x44 / 102x44 back at 4 on the puzzle pages and drills (i 28 red), the top row at 13, 8, 51.5, 66 and 84 (j 30), 30x30 and 32x32 sheet X and titles 15 to 21 in two fonts (l 6), four solid-coloured online actions (m 1), gutters 18 and 3.8 (n 8), radius 11 and a 59.6 Gambits row (o 2), five section-label styles (p 1), tabs 43, code box 38 and counter 39 (q 5), footer 50/52 and Start game 48 (r 1) - every new case red, a..h and every precondition green; on 8034b0e23279 and on the final d2b943f841ec 401/0
// CONTROL-RECORD: 3bcb406 2026-11-13 total=9 red=2 scope=env:CT_139_CG_ONLY=1 how=#550 cg8 (jobs/formatting-audit-p1s-2026-11-12 FMT-B-02): the branch tip's tree (trial 85be94e89bc2, the fit loop on the lobby) - TC-R215s 'the lobby board is the screen width' red at kunal761 (337 at x 19) and 320x568 (192 at x 64); the PRECONDITIONS, Join-reachable and error lines green. On t2 ece1e34c6e1c 9/0
// CONTROL-RECORD: a4772ec 2026-11-13 total=26 red=10 scope=env:CT_139_CG_ONLY=1 how=#550 cg6 (jobs/formatting-audit-p2-p3-2026-11-12 A-07/A-08/A-09/A-11/B-06/B-08): the branch tip's tree (trial 85be94e89bc2) - TC-R215t x3 (note box and moves panel 8, Account sheet 18 and Pro card 14, Solved box 10), u (note 3.8..371.3 against 0..375), v (Try again rgb(74,103,65) against Flip's white 8%), w (lobby labels 14px/700/0.5px against 12.5px/700/1px), x (Sign in 42), y (chips 27) red, with cg8's two TC-R215s board lines; the PRECONDITIONS and error lines green. On t3 e5f06132dab0 26/0
// CONTROL-RECORD: fa4ab50 2026-11-13 total=29 red=1 scope=env:CT_139_CG_ONLY=1 how=#550 helper B (jobs/fmt-a11-menu-rows-and-fmt-b06-summary-chips-still-under-44-2026-11-13, FMT-B-06's summary chips): the branch tip's tree (f901598, trial 1b47cb7113e5) - TC-R215z red (Train this opening and Sharpen with puzzles, box 28, both missed 21.5 above and below the centre); its PRECONDITION, the error line and every older cg line green. On t2 369fa0924e37 29/0, the summary's card (193..325.5), chips (286.5..314.5) and the block under it (341.5) at the same place on both bundles
// CONTROL-RECORD: 73f6b8a 2026-11-14 total=429 red=2 scope=trial:692a88d140da how=#550 helper B (jobs/review-board-back-and-menu-are-44x30-at-320x568-gate-139-red-on-the-branch-2026-11-14): the tap-area re-key of TC-R215a's player-bar case, run on the tree before b99cd85 (b99cd85^, built as r9) - the Review board corners at 320x568 drawn 44x44 from y -4 with the eval bar over their foot, so the 5x5 grid misses its bottom row at y 40 for the menu and the back (2 red); every other line green. On the tip e2c5a60 (trial 1a6d12ac1fec) 429 of 429 green
// CONTROL-RECORD: 3e5b8a9 2026-11-14 total=35 red=2 scope=env:CT_139_CG_ONLY=1,trial:77d96f6b90d6 how=#550 helper app A, TC-R215zz (the Review summary's grade counts, jobs/menu-legal-links-are-40-tall-under-the-44-minimum-2026-11-14 second half): the tree before it - every enabled count's tap 28.5, both TC-R215zz lines red (kunal761, se); the fix's bundle 8aae2a70c1a1 35/0
// CONTROL-RECORD: 29daa8c2 2026-12-01 total=435 red=10 scope=trial:c287fdf3e363 how=#554 B4g: the lesson lines re-keyed to Q28 (item 116), run on the tree before item 116 (29daa8c2, Close in the foot bar, the 'MOVES' label over the moves), CT_SRC its chess.jsx - TC-R215f red at kunal761, 375x667 and 320x568 in demo, demo-end and practice (Close is the bar's first button, not the top row's left) and TC-R215p's lesson line red ('MOVES' painted); the rest green. The lead head 2c3284d1 435/0 (trial f317fdd66f4b), where it had read 411/24 before the re-key
// CONTROL-RECORD: cc278cb4 2026-12-08 total=435 red=10 scope=trial:4d5cd1816b51 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the gate's last change (29daa8c2's chess.jsx): the lesson's close X and ⋯ not where the top-row standard puts them - red: TC-R215f, TC-R215p; run against the trial bundle with CT_SRC that tree's chess.jsx
// CONTROL-RECORD: f36c94f8 2026-12-09 total=435 red=3 scope=trial:37d051ea59ae how=#555 B2 seat 4, the re-keyed TC-R215g (the 320 lesson board floor 310 under q1's three-line text box): HEAD's chess.jsx with the text box's floor raised from three lines to five (noteL Math.max(3 -> 5, and the narrowing give-back stops at 5) - the board 262.9 of 320, TC-R215g red at demo-m1, demo-end and practice-m0; the tree before q1 stays green (its board is 320), so the control is this mutant
// CONTROL-RECORD: 6a0b9ce6 2026-12-09 total=435 red=3 scope=trial:64cd1168f1af how=#555 B2, the board-max rule (TC-R215g: the lesson board the full width at 320x568): the tree before it (7aea262e's chess.jsx) - TC-R215g red at demo-m1, demo-end and practice-m0 (310.9 of 320), 432/3; the fix (trial 6542cbe49cf1) 435/0
// CONTROL-RECORD: 7bf6fc84 2026-12-10 total=438 red=3 scope=trial:fd1499456445 how=(run at bfff0b74) #555 B1, the re-keyed TC-R215c (Hint and Show answer 44 high): HEAD c3b7b417's chess.jsx with the Hint button (RowBtn ct tactics-hintbtn) forced to height 36 - TC-R215c 'Hint and Show answer are 44 high' red at kunal761, 375x667 and 320x568 (Hint 36, Show answer 44); every other line green. On the head (trial 96b01fe22dca) 438/0, where it read 430/5 before the re-key
// CONTROL-RECORD: 9448bcbb 2026-12-15 total=45 red=4 scope=env:CT_139_CG_ONLY=1,trial:292011995a53 how=#556 B3 LY7 (jobs/formatting-audit-p1s-2026-11-12 FMT-B-03), TC-R215zy on the tree before (the landed bundle 292011995a53, the Back a 68x40 radius-10 pill at y 476 / 397 under the board): the 44x44 and the corner-in-the-top-row cases red at kunal761 and 320x568 (4 red), precondition and tap cases green; the fix (trial 510fc145184b) 448/0 over the whole gate, gate 31 15/0
// CONTROL-RECORD: 7bf6fc84 2026-12-10 total=438 red=2 scope=trial:66d22c96891b how=(run at bfff0b74) #555 B1, the re-keyed TC-R215a Tactics edge inset at 320x568 (>= 4): HEAD c3b7b417's chess.jsx with the Tactics top bar's side padding at <=340 wide set from 4 to 0 - Back and Menu 44x44 at 0 from the edge, TC-R215a Tactics 320x568 menu and back both red; every other line green. On the head 438/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=448 red=9 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B6) TC-R215f (the bar ends More, Flip, Forward in the demo; More, Flip in practice) red in demo-m1, demo-end and practice-m0 at kunal761, 375x667 and 320x568. Trial 448/0
// CONTROL-RECORD: 318cae6f 2026-12-21 total=45 red=2 scope=env:CT_139_CG_ONLY=1,trial:af5efc5dcbf0 how=batch 18 B4, the LS13 follow-up re-key of TC-R215t/u to the lesson's note bubble: ee0357ef's chess.jsx with the close fix and the bubble drawn at radius 12 and 8 further in on its left (left INS+7) - TC-R215t (12px / 12px) and TC-R215u (insets 16 / 8) red, the PRECONDITION and every other line green; the fix (trial f61426f2b937) 45/0
// CONTROL-RECORD: 5c4e9ce8 2026-12-22 total=446 red=4 scope=trial:49aa72c0c5fe how=batch 18 B3 LY21, the finder BEFORE its re-key on the LY21 tree (the drawn words 'Previous' and 'Next' read first, so the arrows went unnamed): TC-R215c 'Next motif is 44 high' and 'Strategy Prev and Next are 44 high' red at kunal761 and 375x667 (442/4; the subset log of that run was not archived, so no path is cited [R18, #557: the path cited here did not exist]); the re-keyed finder reads the accessible name first
// CONTROL-RECORD: a5c00f11 2026-12-24 total=38 red=12 scope=env:CT_139_ONLY=Tactics,trial:c2033978791b how=batch 18 B31, the lines re-keyed in the check round: gates/pairs/breaks/139-a-finished-card-loses-its-tabs.diff, a finished card draws no tabs, so with the answer closed nothing opens Strategy - red at kunal761, 375x667 and 320x568: the tabs line, the PRECONDITION that Strategy opens, and TC-R215d and TC-R215c on Strategy; the real code (bundle 2b5e907c4fa9) green on the same blocks
// CONTROL-RECORD: a5c00f11 2026-12-24 total=38 red=3 scope=env:CT_139_ONLY=Tactics,trial:b568af3e51e4 how=batch 18 B31, TC-R215e on the bubble's own box: gates/pairs/breaks/433-the-bubble-hangs-over-the-board.diff, the answer's bubble hung from the board's top edge down over its first ranks - red at kunal761, 375x667 and 320x568 (the line had read the box of no height that the bubble stands on, which is at the board's top whatever the bubble covers); the real code (bundle 2b5e907c4fa9) green
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
const H=require('../drive/home'),D=require('../drive/lesson'),Z=require('../drive/puzzles'),R=require('../drive/review'),P=require('../drive/play'),M=require('../drive/menu'),B=require('../drive/bubble');
// ── TWO LAUNCHES AT A TIME [batch 18 QA50, #557; jobs/the-next-twenty-slowest-tests-are-made-faster-2026-12-23] ── 556h read this gate at 612 s: some seventy browsers
// one after another, nearly all of it fixed settles with the machine idle. Each launch goes on gates/drive/stage.js now, two wide, in the order they always ran in,
// through the same steps and settles; TC-R215b's one title typeface, which reads every screen of its loop together, waits for all of them, and a block whose last line
// compares its own launches (the lobby labels, the three sheets, the section labels) stays one block. The Opera Game is analysed once and shared (drive/review.js
// shareAnalysis): nothing here is about the analysis. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 runs one launch at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});R.shareAnalysis();
// CT_139_ONLY=<names between commas> runs only the blocks whose name begins with one of them ('Tactics 375x667,online game over'): a short run or a control, never the whole gate. TC-R215b's one typeface, which reads
// every screen together, is then left out, and said so; a name no block has is a red.
const ONLY=(process.env.CT_139_ONLY||'').split(',').map(w=>w.trim()).filter(Boolean),ONLYRAN=[];
if(ONLY.length){const all=ST.play;ST.play=(n,f)=>ONLY.some(w=>n.startsWith(w))?(ONLYRAN.push(n),all(n,f)):Promise.resolve();}
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'100-online-review-rating.js'),'utf8');
const STUB=new Function('return ('+src.slice(src.indexOf('const STUB=')+'const STUB='.length,src.indexOf('\nL.run(')).trim().replace(/;$/,'')+')')();
const GEOS=[['kunal761','kunal761'],['375x667',{w:375,h:667,safe:'',label:'375x667'}],['320x568','se']];
const LAND={w:761,h:375,safe:'',label:'761x375'};
// screen -> [driver, title words or null, has a back]
const SCREENS=[['Discover',b=>H.states.discover(b),/^Discover$/,false],['Openings list',b=>D.states['openings-list'](b),/^Openings$/,true],
  ['Puzzles roadmap',b=>Z.states.roadmap(b),/^Puzzles$/,false],['Review list',b=>R.states['list-stored'](b),/^Game review$/i,false],
  ['Review summary',b=>R.states.summary(b),/^Game review$/i,true],['Review board',b=>R.states['moves-ply10'](b),/^Game review$/i,true],
  ['Play setup',b=>P.states.setup(b),/^New [Gg]ame$/,true],['Game vs computer',b=>P.states['cpu-4ply'](b),null,true],['Tactics',b=>D.states.tactics(b),null,true]];
const corners=(b,title)=>b.page.evaluate((tsrc)=>{const vw=innerWidth,vh=innerHeight;
  const vis=e=>{const r=e.getBoundingClientRect();if(!(r.width>0&&r.height>0))return false;const c=document.elementFromPoint(Math.min(vw-1,Math.max(0,r.left+r.width/2)),Math.min(vh-1,Math.max(0,r.top+r.height/2)));return !!c&&(e.contains(c)||c.contains(e));};
  const bs=[...document.querySelectorAll('button')].filter(vis).filter(e=>e.getBoundingClientRect().top<140);
  const R=e=>{const r=e.getBoundingClientRect();return {x:+r.left.toFixed(1),r:+(vw-r.right).toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1),y:+r.top.toFixed(1),br:getComputedStyle(e).borderRadius};};
  const menu=bs.filter(e=>/^menu and settings$|^more$/i.test(e.getAttribute('aria-label')||'')||/^[☰⋯]$/.test((e.innerText||'').trim())).map(R).sort((a,c)=>a.r-c.r)[0]||null;
  const back=bs.filter(e=>/^(back|home|back to games|roadmap|back to roadmap|back to journey|back to review)$/i.test(e.getAttribute('aria-label')||'')||/^(‹|←|⌂)/.test((e.innerText||'').trim())).map(e=>({...R(e),al:e.getAttribute('aria-label')||(e.innerText||'').trim()})).sort((a,c)=>a.x-c.x)[0]||null;
  let title=null;if(tsrc){const re=new RegExp(tsrc);const t=[...document.querySelectorAll('div,span')].filter(e=>!e.closest('button')&&re.test((e.innerText||'').trim())&&e.getBoundingClientRect().top<140&&vis(e)).sort((a,c)=>a.getBoundingClientRect().top-c.getBoundingClientRect().top)[0];
    if(t){const s=getComputedStyle(t);const rg=document.createRange();rg.selectNodeContents(t);const q=rg.getBoundingClientRect();title={cx:+((q.left+q.right)/2-vw/2).toFixed(1),fs:parseFloat(s.fontSize),fw:+s.fontWeight,ff:s.fontFamily.split(',')[0].replace(/"/g,'').trim()};}}
  return {menu,back,title,vw};},title?title.source:null);
const ok44=c=>!!c&&c.w>=43.5&&c.h>=43.5;
/* #550 helper A, r19 audit A4a/A4b/A4d [jobs/r19-phone-geometry-audit-is-red-on-the-branch-and-a4c-reads-short-as-a-dead-geos-key-2026-11-14]:
   every geometry test below asks the geometry ENTRY (its w, h or safe inset) and never its key or label, so a renamed key throws here
   instead of silently skipping the branch. gOf resolves a GEOS key or an inline {w,h} entry and refuses anything else. */
const gOf=(geo)=>{const g=typeof geo==='string'?L.GEOS[geo]:geo;if(!g||!(g.w>0))throw new Error('gate 139: no geometry '+JSON.stringify(geo));return g;};
const safeTop=(geo)=>{const s=gOf(geo).safe;return s?parseFloat(String(s).split(',')[0])||0:0;};
const TOP_Y=2;const atY=(y,geo)=>y!=null&&(Math.abs(y-TOP_Y)<=1||(safeTop(geo)>0&&Math.abs(y-(safeTop(geo)+TOP_Y))<=1));   // see the header: 53 only where the app pads by its own safeTop at kunal761
const at8=(v)=>v!=null&&Math.abs(v-8)<=1;
// #555 B1 (gate 346; Kunal's q4 answer): Tactics' top row is now FIVE items - Back, Previous, 'Motif N of 13', Next, Menu - and at 320x568 the corner
// buttons keep 44x44 but sit 4 from the screen edge, not 8: the board is as big as it can be and rows give way. So at 320x568 on Tactics ONLY the
// edge inset is >= 4 (read at 3.9, one decimal of slack); every other screen and geometry, and Tactics at kunal761 and 375x667, still keep 8 (+-1).
const edgeOk=(v,nm,gn)=>(nm==='Tactics'&&gn==='320x568')?(v!=null&&v>=3.9):at8(v);
L.run(async()=>{
  await L.serve();const after=[];   // two first launches at once would each start the bundle's server; after: the lines that read several launches
  // ── TC-R215s [cg8, jobs/formatting-audit-p1s-2026-11-12, FMT-B-02's unbuilt half]: THE ONLINE LOBBY BOARD IS THE SCREEN WIDTH. Signed in
  //    through gate 100's stand-in cloud (no game), Play -> Online -> Continue: at kunal761 the lobby board was 337 at x 19 (the fit loop took
  //    38px off it to fit the lobby card) and at 320x568 192 at x 64, where the game it opens is edge to edge. Asserted: the board is the
  //    screen width at x 0, and the lobby's last control (Join) is reachable by scrolling the app's scroller (below the fold is not
  //    unreachable) and ends on screen (the lobby shows no tab bar; above it if one is shown). Found by its words ('Play online', 'Join'), not by a hook.
  for(const [gn,geo] of [['kunal761','kunal761'],['320x568','se']])ST.play('online lobby '+gn,async()=>{const tag='online lobby '+gn;
   const b=await L.launch({geo:L.geoKey(geo),name:'top139-lobby',store:{ct_pool:'3'}});await b.ctx.addInitScript(STUB);await b.open();let ok=true;
   try{await P.states['online-continue'](b);await b.page.waitForFunction(()=>/Play online/.test(document.body.innerText||''),{timeout:15000});await b.settle(1500);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,120));}
   const r=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
     const root=document.getElementById('root');root.scrollTop=root.scrollHeight;const j=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()==='Join'&&x.getBoundingClientRect().width>0);
     const tb=document.querySelector('[data-ct="tabbar"]');const jr=j&&j.getBoundingClientRect();const out={w:g?+g.width.toFixed(1):null,x:g?+g.left.toFixed(1):null,vw:innerWidth,join:jr?+jr.bottom.toFixed(1):null,tab:tb&&tb.getBoundingClientRect().height>0?+tb.getBoundingClientRect().top.toFixed(1):innerHeight};root.scrollTop=0;return out;});
   L.say(ok&&r.w!=null&&r.join!=null,'TC-R215s '+tag+' PRECONDITION the signed-in lobby (Play online, Join) is on screen with its board',r);
   L.say(r.w!=null&&Math.abs(r.w-r.vw)<=1&&Math.abs(r.x)<=1,'TC-R215s '+tag+' the lobby board is the screen width ('+r.w+' of '+r.vw+' at x '+r.x+')',r);
   L.say(r.join!=null&&r.tab!=null&&r.join<=r.tab+0.5,'TC-R215s '+tag+' Join is reachable by scrolling and ends on screen, above the tab bar if one is shown (bottom '+r.join+', limit '+r.tab+')',r);
   L.say(b.errs.length===0,'TC-R215s '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // ── TC-R215zy [#556 B3 LY7, jobs/formatting-audit-p1s-2026-11-12, FMT-B-03]: THE SIGNED-OUT ONLINE SCREEN'S BACK IS THE TOP ROW'S 44x44 CORNER. Play -> Online -> Continue
  //    with no account (no stub): the Back (data-ct online-back, aria-label Back) is the row's left corner - 44x44 at x TOP_EDGE (8), y TOP_Y (2),
  //    the same box Home takes on every other Play screen - not a 68x40 pill under the board (radius 10, y 476 at kunal761 and 397 at 320x568),
  //    and tapping it opens the setup sheet. PRECONDITION first: the screen is the sign-in one (its words), the menu corner is on screen.
  for(const [gn,geo] of [['kunal761','kunal761'],['320x568','se']])ST.play('online sign-in '+gn,async()=>{const tag='online sign-in '+gn;
   const b=await L.launch({geo:L.geoKey(geo),name:'top139-signedout',store:{ct_pool:'3'}});await b.open();let ok=true;
   try{await P.states['online-continue'](b);await b.page.waitForFunction(()=>/Sign in with Google/.test(document.body.innerText||''),{timeout:15000});await b.settle(800);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,120));}
   const r=await b.page.evaluate(()=>{const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {x:+q.left.toFixed(1),y:+q.top.toFixed(1),w:+q.width.toFixed(1),h:+q.height.toFixed(1),br:getComputedStyle(e).borderTopLeftRadius};};
     const bs=[...document.querySelectorAll('button[aria-label="Back"]')].filter(x=>x.getBoundingClientRect().width>0);
     return {n:bs.length,back:R(bs[0]),menu:R([...document.querySelectorAll('button[aria-label="Menu and settings"]')].find(x=>x.getBoundingClientRect().width>0))};});
   L.say(ok&&r.n>=1&&!!r.menu,'TC-R215zy '+tag+' PRECONDITION the sign-in screen (Sign in with Google) shows a Back and the menu corner',r);
   const bk=r.back;
   L.say(!!bk&&Math.abs(bk.w-44)<=0.6&&Math.abs(bk.h-44)<=0.6,'TC-R215zy '+tag+' the Back is a 44x44 corner ('+(bk&&bk.w+'x'+bk.h)+')',r);
   L.say(!!bk&&!!r.menu&&at8(bk.x)&&atY(bk.y,geo)&&Math.abs(bk.y-r.menu.y)<=0.6&&bk.br==='12px','TC-R215zy '+tag+' the Back sits at x '+(bk&&bk.x)+' y '+(bk&&bk.y)+' in the top row with the menu at y '+(r.menu&&r.menu.y)+', radius '+(bk&&bk.br)+' (8, TOP_Y, same row, 12)',r);
   try{await b.tapCt('online-back',700);}catch(e){}
   const t=await b.texts();const sh=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-sheet"] [data-ct="setup-home"]');return !!e&&e.getBoundingClientRect().width>1;});L.say(t.some(x=>/^‹ Home$/.test(x))||sh,'TC-R215zy '+tag+' tapping the Back opens the setup sheet (its Home corner is shown; batch 18 LY24: the house, was the words ‹ Home)');
   L.say(b.errs.length===0,'TC-R215zy '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // ── TC-R215t..y [cg6, jobs/formatting-audit-p2-p3-2026-11-12, the parts not built], at kunal761, every element found by its words or role:
  //    t (A-09) one card radius, 12: the lesson note box and moves panel (8 on the tip), the puzzle Solved box (10), the Account sheet (18) and
  //      its Pro card (14); u (A-08) the lesson note box takes the same left and right edges as the row and the moves panel under the board
  //      (3.8 against 0); v (A-07) the practice Try again is the secondary style, Flip's background (it was green); w (B-08) the online lobby's
  //      labels are the one section label - the Play setup 'Opponent' label's size, weight, spacing and case (14/700/0.5 against 12.5/700/1);
  //      x (A-11) the Account sheet's Sign in button is 44 tall (42); y (B-06) the Review More sheet's count chips are 44 tall (27).
  //    NOT BUILT, measured instead (A-12): at 320x568 the mistakes drill board is 302 because its goal box keeps three lines (54px of text in
  //    a 74 box) over the board; 320 needs 18px that only cutting that text to two lines would give, so it stays (gate 123 pins 302).
  ST.play('lesson note, moves, Try again',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-cg6-les',store:{ct_pool:'3'}});await b.open();let ok=true;try{await D.states['demo-m1'](b);await b.settle(1200);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),r:+q.right.toFixed(1),br:getComputedStyle(e).borderTopLeftRadius};};
     /* RE-KEYED [batch 18 B4, the LS13 follow-up; jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: since LS13 the lesson's
        note is drawn in RV39's white bubble (a dialog), and the bordered box it used to be is now only the invisible room it sits in - so the
        note is found by its words as the dialog that shows them, not as a bordered box (which no longer exists, 3 red on 11048cf2 and after) */
     const note=[...document.querySelectorAll('[role="dialog"]')].find(d=>/^1\. e4\s/.test((d.innerText||'').trim())&&d.getBoundingClientRect().height>40);
     const mv=[...document.querySelectorAll('div.scroll')].filter(d=>/^1\.\s*e4/.test((d.innerText||'').trim())&&d.getBoundingClientRect().width>200).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];   // the outermost scroller holding the moves
     /* RE-KEYED [#554 B4g; item 116, his Q28 'This is good': the row under the board became the lesson's icon row at the foot, so the
        row whose edges the note box and the moves panel share is that row, found by its buttons' names (Now I'll try it ... More for this
        lesson); before Q28 it was the row under the board (Now I'll try it, Flip), which this finder still finds on an older tree] */
     const bs=[...document.querySelectorAll('button')].filter(x=>(/Now I'll try it|^⟳ Flip$/.test((x.innerText||'').trim())||/^(Now I'll try it|Back a move|Play or pause|Forward a move|Flip board|Analyze this line|More for this lesson)$/.test(x.getAttribute('aria-label')||''))&&x.getBoundingClientRect().width>0).map(R);   /* batch 13: Flip is an icon-only RowBtn named 'Flip board' */
     /* since Q28 the row is the icon row in the fixed foot: its EDGES are the foot's own box (the buttons sit 8 in from them, as every icon row
        does), so the foot is what the note box and the moves panel line up with; before Q28 the row under the board had no container of its own
        and its buttons' span was its edge */
     const more=[...document.querySelectorAll('button[aria-label="More for this lesson"]')].find(x=>x.getBoundingClientRect().width>0);let foot=null;for(let a=more&&more.parentElement;a;a=a.parentElement)if(getComputedStyle(a).position==='fixed'){foot=a;break;}if(!foot&&more)foot=more.closest('[data-ct="lesson-footer"][data-flow="1"]');   /* batch 18 LS14: at 700 tall and up the foot is in the column under the board (its box, 0 to the screen's width, is the edge), not fixed */
     return {note:note?R(note):null,mv:mv?R(mv):null,row:foot?R(foot):(bs.length?{l:Math.min(...bs.map(x=>x.l)),r:Math.max(...bs.map(x=>x.r))}:null)};});
   L.say(ok&&!!r.note&&!!r.mv&&!!r.row,'TC-R215t lesson demo kunal761 PRECONDITION the note (its bubble, since LS13), the moves panel and the row under the board are found by their words',r);
   /* t: one radius per kind - the moves panel is a card (12), the note is Review's bubble (RV39 draws it 16; LS13 made the lesson's note that
      same bubble, his pick 'Yes, as drawn'). u: the moves panel shares the row's left and right edge, and the bubble sits centred over them,
      the same inset each side (8 today) and never more than 12 in - the A-08 rule (one column edge) for a bubble that is inset by design */
   L.say(!!r.note&&!!r.mv&&r.note.br==='16px'&&r.mv.br==='12px','TC-R215t lesson demo kunal761 the note bubble is Review\'s bubble radius 16 and the moves panel the card radius 12 ('+(r.note&&r.note.br)+' / '+(r.mv&&r.mv.br)+')',r);
   const _il=r.note&&r.row?+(r.note.l-r.row.l).toFixed(1):null,_ir=r.note&&r.row?+(r.row.r-r.note.r).toFixed(1):null;
   L.say(!!r.note&&!!r.mv&&!!r.row&&Math.abs(_il-_ir)<=0.5&&_il>=0&&_il<=12&&Math.abs(r.mv.l-r.row.l)<=0.5&&Math.abs(r.mv.r-r.row.r)<=0.5,'TC-R215u lesson demo kunal761 the row and the moves panel share one left and right edge and the note bubble sits centred over them, one inset each side, 12 or less (bubble '+(r.note&&r.note.l+'..'+r.note.r)+' insets '+_il+' / '+_ir+', row '+(r.row&&r.row.l+'..'+r.row.r)+', moves '+(r.mv&&r.mv.l+'..'+r.mv.r)+')',r);
   try{await D.states['practice-m0'](b);await b.settle(1200);}catch(e){}
   const t=await b.page.evaluate(()=>{const f=(re)=>[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0);const a=f(/^↻( Try again| Again)?$/)||[...document.querySelectorAll('button[aria-label="Try again"]')].find(x=>x.getBoundingClientRect().width>0)/* batch 13: icons only */,fl=[...document.querySelectorAll('button[aria-label="Flip board"]')].find(x=>x.getBoundingClientRect().width>0);
     return {again:a?getComputedStyle(a).backgroundColor:null,flip:fl?getComputedStyle(fl).backgroundColor:null};});
   L.say(!!t.again&&!!t.flip,'TC-R215v lesson practice kunal761 PRECONDITION Try again and Flip are on screen',t);
   L.say(!!t.again&&t.again===t.flip,'TC-R215v lesson practice kunal761 Try again is the secondary style, Flip\'s background ('+t.again+' / '+t.flip+')',t);
   L.say(b.errs.length===0,'TC-R215t lesson kunal761 zero app errors',b.errs.slice(0,3));await b.close();}
  );
  ST.play('Account sheet',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-cg6-acct'});await b.open();let ok=true;try{await M.states['menu-skin-pro'](b);await b.settle(800);}catch(e){ok=false;}
   const a=await b.page.evaluate((NAME)=>{const t=[...document.querySelectorAll('span')].find(x=>(x.innerText||'').trim()==='Account'&&x.getBoundingClientRect().width>0);if(!t)return null;const sh=t.parentElement.parentElement;
     const g=[...sh.querySelectorAll('button')].find(x=>/Sign in with Google|Sign-in unavailable/.test(x.innerText||'')&&x.getBoundingClientRect().width>0);const pro=[...sh.querySelectorAll('div')].find(d=>(d.innerText||'').includes(NAME+' Pro')&&getComputedStyle(d).borderTopWidth!=='0px'&&d.getBoundingClientRect().height>0);
     return {sheet:getComputedStyle(sh).borderTopLeftRadius,pro:pro?getComputedStyle(pro).borderTopLeftRadius:null,signin:g?+g.getBoundingClientRect().height.toFixed(1):null};},require('../app-settings').appName());   // WB1 (batch 18): the name from app-settings.json
   L.say(ok&&!!a&&a.pro!=null&&a.signin!=null,'TC-R215t Account sheet kunal761 PRECONDITION the sheet, its Pro card and its Sign in button are found by their words',a);
   L.say(!!a&&a.sheet==='16px'&&a.pro==='12px','TC-R215t Account sheet kunal761 the sheet is radius 16 (a sheet: FMT-A-04, re-keyed at batch 18 LY3 on Desk 245 A, his pick - was 12 under A-09) and the Pro card radius 12 ('+(a&&a.sheet)+' / '+(a&&a.pro)+')',a);
   L.say(!!a&&a.signin!=null&&a.signin>=43.5,'TC-R215x Account sheet kunal761 Sign in with Google is a 44 tap area ('+(a&&a.signin)+')',a);
   L.say(b.errs.length===0,'TC-R215t Account sheet zero app errors',b.errs.slice(0,3));await b.close();}
  );
  ST.play('puzzle solved',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-cg6-pz'});await b.open();let ok=true;try{await Z.states['train-solved'](b);}catch(e){ok=false;}
   /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: the Solved words are in the white bubble, 'the same white bubble as Game review and lessons', which is radius 16 (RV39, LS13);
      it was a box of the card at 12 (FMT-A-09) */
   const v=await b.page.evaluate(()=>[...document.querySelectorAll('[role=dialog]')].filter(d=>/^🎉/.test((d.textContent||'').trim())&&getComputedStyle(d).backgroundColor==='rgb(245, 243, 238)'&&d.getBoundingClientRect().width>0).map(d=>getComputedStyle(d).borderTopLeftRadius));
   L.say(ok&&v.length===1,'TC-R215t puzzle solved kunal761 PRECONDITION the Solved bubble is on screen ('+v.length+')',v);
   L.say(v.length>0&&v.every(x=>x==='16px'),'TC-R215t puzzle solved kunal761 the Solved bubble is radius 16, as Game review\'s and the lessons\' ('+v.join(', ')+')',v);await b.close();}
  );
  ST.play('lobby labels',async()=>
  {let lab=null,sec=null;
   {const b=await L.launch({geo:'kunal761',name:'top139-cg6-lab'});await b.open();try{await P.states.setup(b);await b.settle(800);}catch(e){}
    sec=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div,span')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&/^Opponent$/i.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0);if(!e)return null;const s=getComputedStyle(e);return [s.fontSize,s.fontWeight,s.letterSpacing,s.textTransform].join('/');});await b.close();}
   {const b=await L.launch({geo:'kunal761',name:'top139-cg6-lob',store:{ct_pool:'3'}});await b.ctx.addInitScript(STUB);await b.open();try{await P.states['online-continue'](b);await b.page.waitForFunction(()=>/Play online/.test(document.body.innerText||''),{timeout:15000});await b.settle(1000);}catch(e){}
    lab=await b.page.evaluate(()=>[...document.querySelectorAll('div')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^or (start a private game|join with a code)$/i.test((d.innerText||'').trim())).map(d=>{const s=getComputedStyle(d);return [s.fontSize,s.fontWeight,s.letterSpacing,s.textTransform].join('/');}));await b.close();}
   L.say(!!sec&&lab.length===2,'TC-R215w online lobby kunal761 PRECONDITION the Play setup label and the two lobby labels are found by their words ('+sec+'; '+lab.join(', ')+')',{sec,lab});
   L.say(!!sec&&lab.length===2&&lab.every(x=>x===sec),'TC-R215w online lobby kunal761 the lobby labels are the section label ('+lab.join(', ')+' against '+sec+')',{sec,lab});}
  );
  ST.play('Review More',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-cg6-more',store:{ct_pool:'3'}});await b.open();let ok=true;try{await R.states['more-sheet'](b);await b.settle(600);}catch(e){ok=false;}
   const c=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-sheet"] button')].filter(x=>/^\d+\s*\S.*›$/.test((x.innerText||'').trim().replace(/\n/g,' '))&&x.getBoundingClientRect().width>0).map(x=>+x.getBoundingClientRect().height.toFixed(1)));
   L.say(ok&&c.length>0,'TC-R215y Review More sheet kunal761 PRECONDITION the count chips are found by their words ('+c.length+')',c);
   L.say(c.length>0&&c.every(h=>h>=43.5),'TC-R215y Review More sheet kunal761 the count chips are 44 tap areas ('+c.join(', ')+')',c);
   L.say(b.errs.length===0,'TC-R215y Review More sheet zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // ── TC-R215z [#550 helper B, jobs/fmt-a11-menu-rows-and-fmt-b06-summary-chips-still-under-44-2026-11-13, FMT-B-06's other half]: the Review
  //    summary's coach chips 'Train this opening' and 'Sharpen with puzzles' were 28 tall at kunal761. Each is found by its words, scrolled to
  //    the middle of the summary's scroller, and hit-tested 21.5 above and below its centre: both points must answer with the chip (a 44 tap
  //    area). The chip's own box may stay 28 - the fix is a tap area, so nothing on the summary moves; the box heights are printed.
  ST.play('summary chips',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-cgB-chips',store:{ct_pool:'3'}});await b.open();let ok=true;try{await R.states.summary(b);await b.settle(800);}catch(e){ok=false;}
   const c=[];for(const re of ['^Train this opening$','^Sharpen with puzzles$']){
     const r=await b.page.evaluate((src)=>{const x=[...document.querySelectorAll('button')].find(e=>new RegExp(src).test((e.innerText||'').trim())&&e.getBoundingClientRect().width>0);if(!x)return null;
       x.scrollIntoView({block:'center'});const q=x.getBoundingClientRect();const cx=q.left+q.width/2,cy=q.top+q.height/2;
       const hit=(y)=>{const h=document.elementFromPoint(cx,y);return !!h&&(h===x||x.contains(h));};
       return {name:src.replace(/[\^$]/g,''),h:+q.height.toFixed(1),up:hit(cy-21.5),dn:hit(cy+21.5)};},re);
     if(r)c.push(r);}
   L.say(ok&&c.length>=1&&c.some(x=>x.name==='Sharpen with puzzles'),'TC-R215z Review summary kunal761 PRECONDITION the coach chips are found by their words ('+c.map(x=>x.name).join(', ')+')',c);
   L.say(c.length>0&&c.every(x=>x.up&&x.dn),'TC-R215z Review summary kunal761 the coach chips are 44 tap areas - a tap 21.5 above and below the centre lands on the chip ('+c.map(x=>x.name+' box '+x.h+(x.up&&x.dn?' ok':' MISSED'+(x.up?'':' above')+(x.dn?'':' below'))).join('; ')+')',c);
   L.say(b.errs.length===0,'TC-R215z Review summary zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // ── TC-R215zz [#550 helper app A, jobs/menu-legal-links-are-40-tall-under-the-44-minimum-2026-11-14, its second half]: the Review summary's
  //    grade counts are buttons (a tap jumps to that grade's first move). They were 28 tall at a 34 pitch, so no 44 tap fitted. Every enabled
  //    count is scrolled to the middle of the summary's own scroller (so the pinned footer is not over it) and hit-tested down its centre
  //    line: the span that answers with THAT count must be 44, at kunal761 and 320x568. The count's own box stays 28.
  for(const gk of ['kunal761','se'])ST.play('grade counts '+gk,async()=>{const b=await L.launch({geo:L.geoKey(gk),name:'top139-gradecount-'+gk,store:{ct_pool:'3'}});await b.open();let ok=true;try{await R.states.summary(b);await b.settle(900);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{const head=document.querySelector('[data-ct="grade-head"]');if(!head)return null;const list=head.parentElement;
     let sc=list;while(sc&&!(sc.scrollHeight>sc.clientHeight+1&&/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;if(!sc)return null;
     const out=[];for(const bt of [...list.querySelectorAll('button')].filter(x=>!x.disabled)){let q=bt.getBoundingClientRect();const sq=sc.getBoundingClientRect();sc.scrollTop+=(q.top+q.height/2)-(sq.top+sq.height/2);q=bt.getBoundingClientRect();
       const cx=q.left+q.width/2;let n=0;for(let y=q.top-14;y<=q.bottom+14;y+=0.5){const h=document.elementFromPoint(cx,y);if(h&&(h===bt||bt.contains(h)))n+=0.5;}out.push({t:bt.textContent,h:+q.height.toFixed(1),tap:n});}
     return out;});
   L.say(ok&&!!r&&r.length>=4,'TC-R215zz Review summary '+gk+' PRECONDITION the enabled grade counts are found under the grade header ('+(r?r.length:0)+')',r);
   L.say(!!r&&r.length>0&&r.every(x=>x.tap>=44),'TC-R215zz Review summary '+gk+' every grade count is a 44 tap area down its centre line ('+(r?r.map(x=>x.t+':'+x.tap).join(' '):'none')+'; boxes '+(r?[...new Set(r.map(x=>x.h))].join('/'):'-')+')',r);
   L.say(b.errs.length===0,'TC-R215zz Review summary '+gk+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  if(process.env.CT_139_CG_ONLY){await ST.all();return;}   // CT_139_CG_ONLY=1 runs the #550 cg blocks (TC-R215s..) alone
  const fams=new Set(),heads=[];
  for(const [gn,geo] of GEOS)for(const [nm,go,title,hasBack] of SCREENS)heads.push(ST.play('head '+nm+' '+gn,async()=>{const tag=nm+' '+gn;
    const b=await L.launch({geo:L.geoKey(geo),name:'top139',store:{ct_pool:'3'}});await b.open();let ok=true;try{await go(b);await b.settle(900);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,120));}
    const c=await corners(b,title);
    L.say(ok,'TC-R215 '+tag+' PRECONDITION the screen is reached',{ok});
    const inBar=nm==='Review board'&&gOf(geo).h<700;   // on a short phone Review keeps back and ⋯ inside its top player bar (#351, no header row); they are the standard size there, at the bar's edge
    // #550 helper B (jobs/review-board-back-and-menu-are-44x30-at-320x568-gate-139-red-on-the-branch-2026-11-14; the lead's ruling): IN THE
    // PLAYER BAR THE 44 IS A TAP AREA, AND IT IS MEASURED AS ONE. b99cd85 (helper app A, FMT-B-03 follow-up) draws Review's back and more
    // 44x30 inside the 32px bar under 640 tall, keeping a 44x44 tap area through an invisible ::after (ct-hitdn), because a drawn 44 there
    // either started at y -4 with the eval bar painting over its last 5px (a 44x35 tap area) or would cost board height. So in the bar
    // this line no longer reads the DRAWN box (printed below, not asserted): it finds the top of the button's hit area along its centre
    // line, lays a 44x44 square from there centred on the button, and hit-tests a 5x5 grid over it, 4px in from its edges (the corners -
    // inside the radius-12 rounding - edge midpoints and centre among them) - every point must resolve to the button (or its ::after) and no point may lie above y 0 (no safe-area inset here).
    // The glyph's ink must also be on screen and not covered: the centre of its Range hit-tests to the button. Same instrument as gate
    // 144's TC-R220f. Off the bar nothing changes: the drawn box is asserted >= 44x44 at 8 from the edge as before.
    const tapArea=(ct)=>b.page.evaluate((ct)=>{const e=document.querySelector('[data-ct="'+ct+'"]');if(!e)return null;const r=e.getBoundingClientRect();
      const own=(x,y)=>{if(y<0||y>=innerHeight||x<0||x>=innerWidth)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};
      const cx=r.left+r.width/2;let top=r.top+r.height/2;if(!own(cx,top))return {drawn:[+r.width.toFixed(1),+r.height.toFixed(1)],ok:false,why:'centre not the button'};
      while(top-0.5>=0&&own(cx,top-0.5))top-=0.5;
      const pts=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++){const x=cx-22+4+i*9,y=top+4+j*9;   /* 4 in from each edge of the 44 square: a drawn 44x44 button has radius 12 and Chromium hit-tests the rounded corner, so a point 0.5 in from a corner misses a correct button (measured at 375x667) */pts.push({x:+x.toFixed(1),y:+y.toFixed(1),hit:own(x,y)});}
      const rg=document.createRange();rg.selectNodeContents(e);const q=rg.getBoundingClientRect();const ink=q.width>0?own(q.left+q.width/2,q.top+q.height/2)&&q.top>=0:false;
      return {drawn:[+r.width.toFixed(1),+r.height.toFixed(1)],top:+top.toFixed(1),miss:pts.filter(p=>!p.hit).map(p=>p.x+','+p.y),ink,ok:top>=0&&pts.every(p=>p.hit)&&ink};},ct);
    if(inBar){for(const [k,ct,on] of [['menu','rev-more',true],['back','rev-back',hasBack]]){if(!on)continue;const t=await tapArea(ct);
        L.note('TC-R215a '+tag+' '+k+' drawn '+(t&&t.drawn?t.drawn.join('x'):'none')+' (printed, not asserted: in the bar the 44 is the tap area)');
        L.say(!!t&&t.ok,'TC-R215a '+tag+' the '+k+' (in the player bar) has a 44x44 tap area from y '+(t&&t.top)+' - all 25 grid points answer to it, none above y 0, and its glyph is on screen and uncovered ('+(t?(t.miss&&t.miss.length?'missed at '+t.miss.slice(0,6).join(' '):(t.why||'every point hits'))+(t.ink===false?', glyph covered or off screen':''):'not found')+')',t);}}
    else{L.say(ok44(c.menu)&&edgeOk(c.menu.r,nm,gn),'TC-R215a '+tag+' the menu is top-right, >=44x44, '+((nm==='Tactics'&&gn==='320x568')?'>=4 (q4, gate 346: five-item row)':'8')+' from the right edge ('+(c.menu?c.menu.w+'x'+c.menu.h+' at '+c.menu.r:'none')+')',c.menu);
    if(hasBack)L.say(ok44(c.back)&&edgeOk(c.back.x,nm,gn),'TC-R215a '+tag+' the back is top-left, >=44x44, '+((nm==='Tactics'&&gn==='320x568')?'>=4 (q4, gate 346: five-item row)':'8')+' from the left edge ('+(c.back?c.back.w+'x'+c.back.h+' at '+c.back.x:'none')+')',c.back);}
    if(c.menu&&c.back)L.say(c.menu.br===c.back.br&&c.menu.br==='12px','TC-R215a '+tag+' back and menu share one corner radius, 12 ('+c.back.br+' / '+c.menu.br+')',{b:c.back.br,m:c.menu.br});
    if(!inBar){const ys=[c.menu&&c.menu.y,hasBack&&c.back?c.back.y:null].filter(v=>v!=null);L.say(ys.length>0&&ys.every(y=>atY(y,geo)),'TC-R215j '+tag+' the top row is at y '+TOP_Y+' under the safe area ('+(ys.join(' / ')||'no corners')+')',ys);}
    if(title&&!inBar){L.say(!!c.title&&Math.abs(c.title.cx)<=2,'TC-R215b '+tag+' the title is centred on the screen ('+(c.title?'off by '+c.title.cx:'not found')+')',c.title);
      L.say(!!c.title&&c.title.fs===18&&c.title.fw===800,'TC-R215b '+tag+' the title is 18px weight 800 ('+(c.title?c.title.fs+'/'+c.title.fw:'-')+')',c.title);if(c.title)fams.add(c.title.ff);}
    L.say(b.errs.length===0,'TC-R215 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  ));
  if(ONLY.length)L.note('CT_139_ONLY='+ONLY.join(',')+': only the blocks of that name, and TC-R215b\'s one title typeface is not read');else after.push(Promise.all(heads).then(()=>{
  L.say(fams.size===1,'TC-R215b one title typeface on every screen and geometry ('+[...fams].join(' | ')+')',[...fams]);
  }));
  // Home: the menu joins the standard (the account button stays as it is)
  ST.play('Home',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-home'});await b.open();await H.states.home(b);await b.settle(600);
   const m=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^menu and settings$/i.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>0);if(!e)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {w:r.width,h:r.height,br:s.borderRadius,bg:s.backgroundColor};});
   L.say(!!m&&m.w>=43.5&&m.h>=43.5&&m.br==='12px'&&/0\.08\)$/.test(m.bg),'TC-R215a Home kunal761 the menu is the standard 44x44 square button, radius 12, white 8% ('+JSON.stringify(m)+')',m);await b.close();}
  );
  // sideways: the fixed corner buttons
  for(const [nm,go] of [['Discover',b=>H.states.discover(b)],['Puzzles roadmap',b=>Z.states.roadmap(b)]])ST.play('sideways '+nm,async()=>{const b=await L.launch({geo:L.geoKey(LAND),name:'top139-land'});await b.open();try{await go(b);await b.settle(900);}catch(e){}
   const c=await corners(b,null);
   // #550 helper B (jobs/landscape-puzzle-prev-next-unnamed-and-under-the-tab-bar-2026-11-03): sideways these pages take the right-hand tab rail (gate 158), so
   // the right EDGE the menu keeps its 8 from is the rail's left edge, read here from the painted rail (0 when the tab bar is a bottom row)
   const rw=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="tabbar"][data-side="1"]');return t?+(innerWidth-t.getBoundingClientRect().left).toFixed(1):0;});const mr=c.menu?+(c.menu.r-rw).toFixed(1):null;
   L.say(ok44(c.menu)&&at8(mr),'TC-R215a '+nm+' 761x375 sideways the menu is >=44x44 at 8 from the right edge'+(rw?' of the page (the tab rail starts '+rw+' from the screen edge)':'')+' ('+(c.menu?c.menu.w+'x'+c.menu.h+' at '+mr:'none')+')',{menu:c.menu,rail:rw});await b.close();}
  );
  // Tactics and Strategy: one board top, full width, 44pt actions, the answer over the board
  for(const [gn,geo] of GEOS)ST.play('Tactics '+gn,async()=>{const b=await L.launch({geo:L.geoKey(geo),name:'top139-tac'});await b.open();let ok=true;try{await D.states.tactics(b);await b.settle(900);}catch(e){ok=false;}
    const rd=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
      const NM=/^(Hint|Show answer|Next motif →|‹ Prev|Next ›|Next motif|Previous idea|Next idea)$/;const nm=x=>{const a=x.getAttribute('aria-label')||'';return NM.test(a)?a:((x.innerText||'').trim()||a);};   /* RE-KEYED batch 18 LY21 (his Desk 229 A): Previous and Next now carry the words 'Previous' and 'Next' beside their arrows, so the drawn text no longer names them - the accessible name is read first (it is what it was), then the text */
      const act=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>0&&NM.test(nm(x))).map(x=>({t:nm(x),/* batch 13: icons-only RowBtn, named by aria-label */h:+x.getBoundingClientRect().height.toFixed(1)}));
      const root=document.getElementById('root');return {top:g?+g.top.toFixed(1):null,w:g?+g.width.toFixed(1):null,bottom:g?g.bottom:null,act,sh:root.scrollHeight-root.clientHeight,vw:innerWidth};});
    const t=await rd();
    L.say(ok&&t.top!=null,'TC-R215 Tactics '+gn+' PRECONDITION the Tactics board is on screen',t);
    // RE-KEYED [#555 B1, gate 346]: the set rd() reads now also holds the top row's 'Next motif' button, so the old '=== 2' count tripped on it. Select exactly the buttons named
    // here: Hint and Show answer each present once and 44 high (nothing dropped), and Next motif (the top row's button, 44 high) asserted beside them where it is on screen.
    const hs=t.act.filter(a=>/^(Hint|Show answer)$/.test(a.t)),nx=t.act.filter(a=>/^Next motif( →)?$/.test(a.t));
    L.say(hs.length===2&&new Set(hs.map(a=>a.t)).size===2&&hs.every(a=>Math.abs(a.h-44)<=0.5),'TC-R215c Tactics '+gn+' Hint and Show answer are 44 high ('+hs.map(a=>a.t+' '+a.h).join(', ')+')',hs);
    if(nx.length)L.say(nx.every(a=>Math.abs(a.h-44)<=0.5),'TC-R215c Tactics '+gn+' Next motif (top row) is 44 high ('+nx.map(a=>a.t+' '+a.h).join(', ')+')',nx);
    L.say(t.w!=null&&Math.abs(t.w-t.vw)<=1&&t.sh<=1,'TC-R215d Tactics '+gn+' the board is the screen width ('+t.w+' of '+t.vw+') and the page does not scroll ('+t.sh+')',t);
    let a=null;try{await b.tapText(/^Show answer$/);await b.settle(700);a=await rd();}catch(e){}
    /* batch 18 B31: the bubble itself (the dialog that says the answer). This read the first box whose words start with the answer, which since LY26 is the box of no height on the board's edge that the bubble
       stands on: 226 to 226 whatever the bubble covered, so the line under it could not fail */
    const up=await b.page.evaluate(B.READ,{says:'^(Answer: |✓ )',dialog:true}).catch(()=>null);const ov=up&&up.bub?{top:up.bub.box.t,bottom:up.bub.box.b,label:up.bub.label}:null;
    L.say(!!a&&a.top===t.top&&a.w===t.w&&a.sh<=1,'TC-R215e Tactics '+gn+' showing the answer moves nothing: board top '+t.top+' -> '+(a&&a.top)+', width '+t.w+' -> '+(a&&a.w),a);
    /* RE-KEYED [batch 18 LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on picture
       H, Sat 19 Dec 2026: 'never the board ... Today Tactics' answer covers the bottom of the board, the king on g2 included']: this read 'the answer opens OVER
       the board' (#550 a42); it opens over the task card now, its foot at or above the board's top. The row under the board keeps its three on a finished card
       (the app audit's item a, 23 Dec 2026), so with the answer up the set is Hint, Show answer and Next motif, each 44 high - it was Next motif alone. */
    L.say(!!ov&&!!a&&ov.top>=0&&ov.bottom-ov.top>=44&&ov.bottom<=a.top+0.5,'TC-R215e Tactics '+gn+' the answer opens over the card, never the board ('+(ov?Math.round(ov.top)+'..'+Math.round(ov.bottom):'no bubble')+', the board from '+(a?a.top:'-')+')',ov);
    L.say(!!a&&a.act.length===3&&['Hint','Show answer','Next motif'].every(n=>a.act.some(x=>x.t.replace(/ →$/,'')===n))&&a.act.every(x=>Math.abs(x.h-44)<=0.5),'TC-R215c Tactics '+gn+' with the answer up Hint, Show answer and Next motif are 44 high ('+(a&&a.act.map(x=>x.t+' '+x.h).join(', '))+')',a&&a.act);
    /* RE-KEYED [batch 18 B31, red in the check round at 375x667 and 320x568; LY26 again, his picture H: 'while open it covers the task card'. The two tabs are in that card's head]: this tapped Strategy with
       the answer still open. On his phone the card is 168 tall here and the bubble leaves the tabs in sight; on a short phone (124 and 80) it covers them, the tap met the bubble, the page stayed Tactics, and
       TC-R215d compared the Tactics board with itself. A player closes the answer with its x, and the tabs are there: that is asked now at every size, then the tap, then that the page IS Strategy (its
       tab is the pressed one and the count under the board says Idea), and both lines after it need that. */
    const tabs=(m)=>['Tactics','Strategy'].map(n=>(m?B.byName(m,new RegExp('^'+n+'$'))[0]:null)||null),say=(m)=>tabs(m).map((x,i)=>['Tactics','Strategy'][i]+(x?(x.hit?' under its own centre':' COVERED'):' NOT THERE')).join(', ');
    let cl=null,s=null,sm=null;try{await B.tapClose(b,up);cl=await b.page.evaluate(B.READ,{says:'^(Answer: |✓ )',dialog:true});}catch(e){}
    L.say(!!up&&!!up.bub&&!!cl&&!cl.bub&&tabs(cl).every(x=>x&&x.hit),'TC-R215c Tactics '+gn+' the answer goes with its x and the tabs Tactics and Strategy are there to tap ('+(cl?(cl.bub?'the answer is STILL up; ':'')+say(cl):'not read')+')',{open:ov,tabs:tabs(cl)});
    try{const g=tabs(cl)[1];if(g){await b.page.mouse.click(g.l+g.w/2,g.t+g.h/2);await b.page.waitForFunction(()=>[...document.querySelectorAll('button')].some(x=>x.getBoundingClientRect().width>0&&/^Idea \d+ of \d+/.test(x.getAttribute('aria-label')||'')),null,{timeout:5000}).catch(()=>{});await b.settle(900);s=await rd();sm=await b.page.evaluate(B.READ,{});}}catch(e){}
    const idea=sm?B.byName(sm,/^Idea \d+ of \d+/)[0]:null,there=!!s&&!!idea&&!!tabs(sm)[1]&&tabs(sm)[1].pr==='true';
    L.say(there,'TC-R215c Strategy '+gn+' PRECONDITION a tap on Strategy opens Strategy ('+(sm?'the count says '+(idea?idea.n.split(',')[0]:'NO IDEA')+', the pressed tab is '+(['Tactics','Strategy'].filter((n,i)=>tabs(sm)[i]&&tabs(sm)[i].pr==='true').join(' and ')||'NEITHER'):'not read')+')',{idea,tabs:tabs(sm)});
    L.say(there&&s.top===t.top&&s.w===t.w,'TC-R215d Tactics '+gn+' the Strategy board sits at the Tactics board\'s top and size ('+t.top+'/'+t.w+' vs '+(s&&s.top)+'/'+(s&&s.w)+')',s);
    L.say(there&&s.act.length===2&&s.act.every(x=>Math.abs(x.h-44)<=0.5),'TC-R215c Strategy '+gn+' Prev and Next are 44 high ('+(s&&s.act.map(x=>x.t+' '+x.h).join(', '))+')',s&&s.act);
    L.say(b.errs.length===0,'TC-R215 Tactics '+gn+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // the lesson's bottom bar: X first, ⋯ last, one ⋯, in demo and practice; the short phone fold
  for(const [gn,geo] of GEOS)for(const st of ['demo-m1','demo-end','practice-m0'])ST.play('lesson '+st+' '+gn,async()=>{const tag='lesson '+st+' '+gn;const b=await L.launch({geo:L.geoKey(geo),name:'top139-les',store:{ct_pool:'3'}});await b.open();let ok=true;try{await D.states[st](b);await b.settle(1200);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,120));}
    /* RE-KEYED [#554 B4g; item 116, his Q28]: the bar's buttons sit in a row (lesson-icon-row) INSIDE the fixed foot, not directly in it, and the
       foot can hold a second row under it (the Lesson N of M row) - so the bar is the row of buttons, inside a position:fixed ancestor in the
       bottom 140px, that holds 'More for this lesson'; and Close left the bar for the top row's left (Q28), so it is read there (closeTL). */
    const r=await b.page.evaluate(()=>{const vw=innerWidth;const fx=x=>{for(let a=x.parentElement;a;a=a.parentElement)if(getComputedStyle(a).position==='fixed')return true;return false;};
      const cand=[...document.querySelectorAll('button[aria-label]')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&((q.top>innerHeight-140&&fx(x))||!!x.closest('[data-ct="lesson-footer"][data-flow="1"] [data-ct="lesson-icon-row"]'));});   /* batch 18 LS14 (his C2): at 700 tall and up the bar's row is the icon row in the column under the board, not a fixed bar at the foot */
      const more=cand.find(x=>x.getAttribute('aria-label')==='More for this lesson');const mt=more?more.getBoundingClientRect().top:null;
      const f=cand.filter(x=>mt!=null&&Math.abs(x.getBoundingClientRect().top-mt)<4).sort((a,c)=>a.getBoundingClientRect().left-c.getBoundingClientRect().left).map(x=>x.getAttribute('aria-label'));
      const cl=[...document.querySelectorAll('button[aria-label="Close lesson"]')].find(x=>x.getBoundingClientRect().width>0);const cq=cl&&cl.getBoundingClientRect();
      const closeTL=!!cq&&cq.top<70&&cq.left<=16&&![...document.querySelectorAll('button')].some(x=>{const q=x.getBoundingClientRect();return x!==cl&&q.width>0&&Math.abs(q.top-cq.top)<4&&q.left<cq.left;});
      /* RE-KEYED [#556 landing, batch 17 QA43]: the lesson foot row's More became the drawn svg More (RowIcon 'more'), so it no longer carries the
         text ⋯ and this count read 0 on the QA43 bundle in suite A (556-all.log). A More is now a visible button whose text is ⋯ OR whose label is
         More / More for this lesson - by what it is, not by which glyph draws it - so two Mores (the old practice defect) still read 2. */
      const dots=[...document.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&(/^[⋯]$/.test((x.innerText||'').trim())||/^more( for this lesson)?$/i.test(x.getAttribute('aria-label')||''));}).length;
      const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];const root=document.getElementById('root');
      return {f,closeTL,dots,w:g?+g.width.toFixed(1):null,vw,sh:root.scrollHeight-root.clientHeight};});
    L.say(ok&&r.f.length>=2,'TC-R215 '+tag+' PRECONDITION the lesson bar is on screen ('+r.f.join(', ')+')',r);
    /* RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A, which supersedes FMT-A-05's "⋯ far right" on these rows): the bar ends with Flip, and in
       the demo with Forward after it; under 360 the demo's Flip is in the More sheet, so its bar ends More, Forward. ⋯ stays in the bar, once. */
    const _end=r.f.includes('Forward a move')?(r.f.includes('Flip board')?['More for this lesson','Flip board','Forward a move']:['More for this lesson','Forward a move']):['More for this lesson','Flip board'];
    L.say(r.closeTL&&_end.every((x,i)=>r.f[r.f.length-_end.length+i]===x)&&!r.f.includes('Close lesson'),'TC-R215f '+tag+' the close X is the top row\'s far left (Q28: it left the bar) and the bar ends '+_end.join(', ')+' (pick A) ('+r.f.join(', ')+'; close top-left '+r.closeTL+')',r);
    L.say(r.dots===1,'TC-R215f '+tag+' one ⋯ on the screen ('+r.dots+')',r.dots);
    if(gOf(geo).w===320){/* RE-PINNED [#555 B2, his q1 final answer]: the three-line text box above the board takes 9 of it at 320x568 (310.88, was 320); the floor is 310 here, raised with him as question 555-q-lesson-short-board *//* RE-PINNED [#555 B2, his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized"]: q14's option B - under 700 tall the Lesson N of M row is the More sheet's first row again (as on main), so at 320x568 the lesson board is 320 again (top 144.1, a four-line box) and in the installed 320x568 320 (top 145, three lines), measured on trial 6542cbe49cf1 (the floor was 310) */L.say(r.w!=null&&r.w>=319.5&&r.sh<=1,'TC-R215g '+tag+' on a short phone the lesson board is the full width ('+r.w+' of '+r.vw+'), no page scroll ('+r.sh+')',r);
      if(st!=='practice-m0')L.say(r.f.includes("Now I'll try it"),'TC-R215g '+tag+' Now I\'ll try it is a button in the bar ('+r.f.join(', ')+')',r.f);
      if(st==='demo-end'){await b.page.click('button[aria-label="More for this lesson"]').catch(()=>{});await b.settle(600);
        const ln=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].find(d=>/Other ways this can go/.test(d.innerText||'')&&d.querySelectorAll('button').length>0&&d.getBoundingClientRect().height>0);return !!e;});
        L.say(ln,'TC-R215g '+tag+' Other lines is reached through ⋯ (the sheet lists the lines)',ln);}}
    L.say(b.errs.length===0,'TC-R215 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // the online game over: board full width on his phone, no page scroll
  ST.play('online game over',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-online',store:{ct_pool:'3'}});await b.ctx.addInitScript(STUB);await b.open('index.html?g=ABCDE');let ok=true;
   try{await b.page.waitForSelector('[data-ct="pbar-rating-w"]',{timeout:20000});await b.settle(4500);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];const root=document.getElementById('root');
     const over=/You lost|You won|Draw/.test(document.body.innerText||'');const rev=[...document.querySelectorAll('button')].some(x=>/Review this game/.test((x.getAttribute('aria-label')||'')+' '+(x.innerText||''))&&x.getBoundingClientRect().height>=43.5);
     return {w:g?+g.width.toFixed(1):null,vw:innerWidth,sh:root.scrollHeight-root.clientHeight,over,rev};});
   L.say(ok&&r.over&&r.rev,'TC-R215 online game over kunal761 PRECONDITION the finished game is on screen with Review this game',r);
   L.say(r.w!=null&&Math.abs(r.w-r.vw)<=1,'TC-R215h online game over kunal761 the board stays the screen width ('+r.w+' of '+r.vw+')',r);
   L.say(r.sh<=1,'TC-R215h online game over kunal761 the page does not scroll ('+r.sh+')',r);
   // FMT-B-04/B-07: the actions in the one secondary style - at most ONE filled button (the accent primary), each 44 high, radius 12 - where
   // they were Review blue, Rematch accent, Flip purple and Leave grey. Found by the panel's data-ct, which is older than this build.
   const ac=await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="online-over-actions"]');if(!p)return null;return [...p.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>0).map(x=>{const s=getComputedStyle(x),q=x.getBoundingClientRect();return {t:x.getAttribute('aria-label')||(x.innerText||'').trim(),bg:s.backgroundColor,h:+q.height.toFixed(1),br:s.borderRadius};});});
   L.say(!!ac&&ac.length>=3,'TC-R215m online game over kunal761 PRECONDITION the action panel is on screen ('+(ac?ac.length:0)+' buttons)',ac);
   if(ac){const neutral=x=>/^rgba\(255, 255, 255, 0\.(0[5-9]|1\d?)\d*\)$/.test(x.bg);const fill=ac.filter(x=>!neutral(x));
     L.say(fill.length<=1,'TC-R215m online game over kunal761 one filled button at most, the rest the secondary style ('+ac.map(x=>x.t+' '+x.bg).join('; ')+')',ac);
     L.say(ac.every(x=>Math.abs(x.h-44)<=0.5&&x.br==='12px'),'TC-R215m online game over kunal761 every action is 44 high, radius 12 ('+ac.map(x=>x.h+'/'+x.br).join(', ')+')',ac);}
   L.say(b.errs.length===0,'TC-R215 online game over zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // ── TC-R215i/j: PUZZLE TRAINING, FREE PLAY AND THE DRILLS - the standard corners, at TOP_Y, and no board smaller than before.
  {const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'],UCIS=['b2b7','c2c7','d2d7'];
   const rows=(label,n)=>FENS.slice(0,n).map((f,i)=>({fen:f,uci:UCIS[i],label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',...(label==='Brilliant'?{}:{wc:{g:'Blunder',drop:25}})}));
   const drill=(re)=>async b=>{await b.tile('Review');await b.settle(700);await b.tapText(re,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});};
   const PZS=[['Puzzle training',b=>Z.states.train(b),{},/Roadmap|Journey/],['Free play',b=>Z.states['free-play'](b),{},/Roadmap|Journey/],
     ['Mistakes drill',drill(/find the move you missed/),{ct_mymistakes:rows('Blunder',3)},/Review/],['Brilliant drill',drill(/can you spot them again\?/),{ct_mybrilliancies:rows('Brilliant',1),ct_bril_reset_v1:'1',ct_bril_lib:'0'},/Review/]];   // batch 13 (jobs/brilliancy-library-and-motif-coverage-2026-09-23): since the famous-games shelf, the Your brilliant moves tile opens the library even for a store of one kind; this gate is about the DRILL, so its brilliant store seeds ct_bril_lib '0' and the tile starts the drill at once, as gate 72's stores have since #550 (gates 118 and 168 cover the library)
   // the board on the tree before this build (trial 9f4f6f823150, the branch tip): the floor, never smaller (his board rule)
   const FLOOR={kunal761:375,'375x667':375,'320x568':320,land:375},FLOOR_MK_SE=288;
   for(const [gn,geo] of [...GEOS,['land',LAND]])for(const [nm,go,st,word] of PZS)ST.play('puzzles '+nm+' '+gn,async()=>{{const tag=nm+' '+gn;const up=gn!=='land';
    const b=await L.launch({geo:L.geoKey(geo),name:'top139-pz',store:{ct_pool:'3',...st}});await b.open();let ok=true;try{await go(b);await b.settle(1000);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,120));}
    const c=await corners(b,null);
    const r=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];const root=document.getElementById('root');
      const ctr=document.querySelector('[data-ct="drill-counter"]');const q=ctr&&ctr.getBoundingClientRect();return {w:g?+g.width.toFixed(1):null,sh:root.scrollHeight-root.clientHeight,ctr:q&&q.width>0?+q.height.toFixed(1):null};});
    L.say(ok&&r.w!=null,'TC-R215 '+tag+' PRECONDITION the screen is up with its board',r);
    L.say(ok44(c.back)&&(!up||at8(c.back.x))&&word.test(c.back.al||''),'TC-R215i '+tag+' the back is the 44x44 corner'+(up?' at 8 from the left':'')+' and names the place in its accessible name ('+(c.back?c.back.w+'x'+c.back.h+' at '+c.back.x+', "'+c.back.al+'"':'none')+')',c.back);
    L.say(ok44(c.menu)&&(!up||at8(c.menu.r)),'TC-R215i '+tag+' the menu is the 44x44 corner'+(up?' at 8 from the right':'')+' ('+(c.menu?c.menu.w+'x'+c.menu.h+' at '+c.menu.r:'none')+')',c.menu);
    if(c.menu&&c.back)L.say(c.menu.br==='12px'&&c.back.br==='12px','TC-R215i '+tag+' both corners radius 12 ('+c.back.br+' / '+c.menu.br+')',{b:c.back.br,m:c.menu.br});
    if(up)L.say(!!c.back&&!!c.menu&&atY(c.back.y,geo)&&atY(c.menu.y,geo),'TC-R215j '+tag+' the top row is at y '+TOP_Y+' ('+(c.back&&c.back.y)+' / '+(c.menu&&c.menu.y)+')',{b:c.back,m:c.menu});
    const fl=(nm==='Mistakes drill'&&gOf(geo).w===320)?FLOOR_MK_SE:FLOOR[gn];
    L.say(r.w!=null&&r.w>=fl-0.5&&r.sh<=1,'TC-R215i '+tag+' the board is '+r.w+', not smaller than the '+fl+' it was, and the page does not scroll ('+r.sh+')',r);
    if(nm==='Mistakes drill'&&up)L.say(r.ctr!=null&&r.ctr>=43.5,'TC-R215q '+tag+' the card counter is a 44pt target ('+r.ctr+')',r.ctr);
    L.say(b.errs.length===0,'TC-R215 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
   );}
  // ── TC-R215l: ONE SHEET HEADER - Menu, Look and feel, the lesson intro card: the X 44x44 radius 12, the title 18px weight 700 in one face and colour.
  ST.play('sheet headers',async()=>
  {const hd=[];for(const [nm,go,how] of [['Menu',b=>M.states['menu-discover'](b),'prev'],['Look and feel',b=>M.states['menu-look'](b),'prev'],['Lesson intro',b=>D.states.intro(b),'first']]){   // the X is the hit-testable 'Close' whose title is its row's text (Menu, Look and feel) or the card's first line (the intro)
    const b=await L.launch({geo:'kunal761',name:'top139-sheet'});await b.open();let ok=true;try{await go(b);await b.settle(800);}catch(e){ok=false;}
    const h=await b.page.evaluate((how)=>{const xs=[...document.querySelectorAll('button[aria-label="Close"]')].filter(x=>{const q=x.getBoundingClientRect();if(!(q.width>0))return false;const c=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!c&&(x===c||x.contains(c));});
      const x=xs.filter(x=>how!=='prev'||(x.previousElementSibling&&/\S/.test(x.previousElementSibling.innerText||''))).pop();if(!x)return null;const q=x.getBoundingClientRect(),xs2=getComputedStyle(x);const t=how==='prev'?x.previousElementSibling:x.parentElement.firstElementChild;if(!t)return {x:{w:q.width,h:q.height,br:xs2.borderRadius}};const ts=getComputedStyle(t);
      return {x:{w:+q.width.toFixed(1),h:+q.height.toFixed(1),br:xs2.borderRadius},t:{txt:(t.innerText||'').trim().slice(0,24),fs:parseFloat(ts.fontSize),fw:+ts.fontWeight,ff:ts.fontFamily.split(',')[0].replace(/"/g,'').trim(),col:ts.color}};},how);
    L.say(ok&&!!h&&!!h.t,'TC-R215l '+nm+' kunal761 PRECONDITION the sheet is open with its X and title',h);
    if(h&&h.t){L.say(ok44(h.x)&&h.x.br==='12px','TC-R215l '+nm+' kunal761 the close X is 44x44 radius 12 ('+h.x.w+'x'+h.x.h+' '+h.x.br+')',h.x);
      L.say(h.t.fs===18&&h.t.fw===700,'TC-R215l '+nm+' kunal761 the title "'+h.t.txt+'" is 18px weight 700 ('+h.t.fs+'/'+h.t.fw+')',h.t);hd.push(h.t);}
    await b.close();}
   L.say(hd.length===3&&new Set(hd.map(t=>t.ff+'|'+t.col)).size===1,'TC-R215l the three sheet titles share one face and one colour ('+hd.map(t=>t.ff+' '+t.col).join(' | ')+')',hd);}
  );
  // ── TC-R215n/o/p/q/r: gutters, list rows, section labels, tap targets, main buttons (no board on these pages)
  const edges=(b)=>b.page.evaluate(()=>{const vw=innerWidth,vh=innerHeight;const els=[...document.querySelectorAll('div,button')].filter(e=>{const q=e.getBoundingClientRect();if(!(q.width>=vw*0.8&&q.width<vw-2&&q.top>=50&&q.top<vh*0.8&&q.height>0))return false;const s=getComputedStyle(e);return s.position!=='fixed';});
    if(!els.length)return null;const L=Math.min(...els.map(e=>e.getBoundingClientRect().left)),R=Math.max(...els.map(e=>e.getBoundingClientRect().right));return {l:+L.toFixed(1),r:+(vw-R).toFixed(1),n:els.length};});
  for(const gn of ['kunal761','320x568']){const geo=GEOS.find(g=>g[0]===gn)[1];
   for(const [nm,go] of [['Home',b=>H.states.home(b)],['Openings list',b=>D.states['openings-list'](b)],['Puzzles roadmap',b=>Z.states.roadmap(b)],['Review list',b=>R.states['list-stored'](b)]])ST.play('gutters '+nm+' '+gn,async()=>{{
    const b=await L.launch({geo:L.geoKey(geo),name:'top139-gut'});await b.open();try{await go(b);await b.settle(800);}catch(e){}
    const e=await edges(b);L.say(!!e&&Math.abs(e.l-12)<=1&&Math.abs(e.r-12)<=1,'TC-R215n '+nm+' '+gn+' the page sits 12 from each screen edge ('+(e?e.l+' / '+e.r:'nothing measured')+')',e);await b.close();}}
   );}
  ST.play('list rows',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-rows'});await b.open();const rh={};
   for(const [nm,st] of [['Openings','openings-list'],['Gambits','gambits-list']]){try{await D.states[st](b);await b.settle(700);}catch(e){}
    rh[nm]=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>innerWidth*0.8&&q.height>0&&/[♔♚]/.test(x.innerText||'');}).slice(0,12).map(x=>({h:+x.getBoundingClientRect().height.toFixed(1),br:getComputedStyle(x).borderRadius})));}
   const all=[...(rh.Openings||[]),...(rh.Gambits||[])];
   L.say((rh.Openings||[]).length>0&&(rh.Gambits||[]).length>0,'TC-R215o PRECONDITION the Openings and Gambits rows are measured ('+(rh.Openings||[]).length+' / '+(rh.Gambits||[]).length+')',rh);
   L.say(all.length>0&&all.every(x=>x.br==='12px'),'TC-R215o the list rows are radius 12 ('+[...new Set(all.map(x=>x.br))].join(', ')+')',all);
   // a one-line row: the modal height of each list (a lesson whose NAME runs to two lines is 71 on both trees - the name, not the chip)
   const mode=a=>{const m={};a.forEach(x=>{m[x.h]=(m[x.h]||0)+1;});return +Object.keys(m).sort((p,q)=>m[q]-m[p])[0];};
   const mo=mode(rh.Openings||[]),mg=mode(rh.Gambits||[]);
   L.say(!!mo&&Math.abs(mo-mg)<=0.5&&Math.abs(mo-58)<=0.5,'TC-R215o a one-line Gambits row is the height of an Openings row, 58 ('+mg+' against '+mo+')',rh);await b.close();}
  );
  ST.play('section labels',async()=>
  {const lab=[];for(const [nm,go,re] of [['Play setup',b=>P.states.setup(b),/^Opponent$/i],['Puzzles roadmap',b=>Z.states.roadmap(b),/^YOUR JOURNEY/i],['Lesson',b=>D.states['demo-m1'](b),/^MOVES$/i]]){   /* #554 B4g: since Q28 (item 116) the lesson's moves are one line under the board with NO 'Moves' label, so the lesson has no section label - its line below asserts that absence; the label style is held on Play setup and Puzzles */
    const b=await L.launch({geo:'kunal761',name:'top139-lab'});await b.open();try{await go(b);await b.settle(800);}catch(e){}
    const t=await b.page.evaluate((src)=>{const re=new RegExp(src,'i');const e=[...document.querySelectorAll('div,span')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&re.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0);if(!e)return null;const s=getComputedStyle(e);return {fs:parseFloat(s.fontSize),fw:+s.fontWeight,ls:s.letterSpacing,tt:s.textTransform,ff:s.fontFamily.split(',')[0]};},re.source);
    if(nm==='Lesson'){const up=await b.page.evaluate(()=>[...document.querySelectorAll('div,span')].filter(e=>e.getBoundingClientRect().width>0&&getComputedStyle(e).textTransform==='uppercase'&&(e.innerText||'').trim()).map(e=>(e.innerText||'').trim().slice(0,20)));
      L.say(!t&&up.length===0,'TC-R215p Lesson: no section label on the lesson since Q28 (its moves are one line, unlabelled) - no uppercase label painted ('+JSON.stringify(up)+')',{t,up});await b.close();continue;}
    L.say(!!t,'TC-R215p '+nm+' PRECONDITION the section label is found',t);if(t)lab.push(t);await b.close();}
   L.say(lab.length===2&&new Set(lab.map(t=>[t.fs,t.fw,t.ls,t.tt,t.ff].join('|'))).size===1,'TC-R215p one section-label style on Play setup and Puzzles ('+lab.map(t=>t.fs+'/'+t.fw+'/'+t.ls+'/'+t.ff).join(' | ')+')',lab);}
  );
  ST.play('tabs, the code box',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-tap'});await b.open();await H.states.home(b);await b.tile('Discover');await b.settle(600);
   const tb=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="tabbar"] button')].map(x=>+x.getBoundingClientRect().height.toFixed(1)));
   L.say(tb.length===5&&tb.every(h=>h>=43.5),'TC-R215q the five tabs are 44pt targets ('+tb.join(', ')+')',tb);
   try{await Z.states['roadmap-bottom'](b);await b.settle(500);}catch(e){}
   const pin=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('input')].find(x=>/Unlock code/.test(x.placeholder||'')&&x.getBoundingClientRect().width>0);return e?+e.getBoundingClientRect().height.toFixed(1):null;});
   L.say(pin!=null&&pin>=43.5,'TC-R215q the Unlock code box is 44 tall, as the Unlock button beside it ('+pin+')',pin);await b.close();}
  );
  ST.play('main buttons',async()=>
  {const b=await L.launch({geo:'kunal761',name:'top139-main',store:{ct_pool:'3'}});await b.open();const mb=[];
   try{await R.states.summary(b);await b.settle(800);mb.push(...await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-summary-foot"] button')].map(x=>({t:(x.innerText||'').trim(),h:+x.getBoundingClientRect().height.toFixed(1),br:getComputedStyle(x).borderRadius}))));}catch(e){}
   try{await P.states.setup(b);await b.settle(800);const st=await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="setup-start"]');return x?{t:(x.innerText||'').trim(),h:+x.getBoundingClientRect().height.toFixed(1),br:getComputedStyle(x).borderRadius}:null;});if(st)mb.push(st);}catch(e){}
   L.say(mb.length===3,'TC-R215r PRECONDITION the summary footer and Start game are measured ('+mb.map(x=>x.t).join(', ')+')',mb);
   L.say(mb.length>0&&mb.every(x=>Math.abs(x.h-44)<=0.5&&x.br==='12px'),'TC-R215r the main buttons are 44 high, radius 12 ('+mb.map(x=>x.t+' '+x.h+'/'+x.br).join('; ')+')',mb);await b.close();}
  );
  if(ONLY.length)L.say(ONLYRAN.length>0,'CT_139_ONLY names '+ONLYRAN.length+' block(s): '+ONLYRAN.join(', '));
  await Promise.all(after);await ST.all();
},'139-one-top-row-standard');
// SELECTOR-OPENED: drill-counter reading=presence round 2: the counter height is read and pinned; missing is red
// SELECTOR-OPENED: online-over-actions reading=precondition round 2: the PRECONDITION reads red on absence
