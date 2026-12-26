'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: sideways only (761x375, his phone turned): what it asserts is where the eval graph sits in the landscape layout.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: the graph it places, and its values block, come from the review's analysis.
// gates/regress/127-landscape-eval-graph.js - IN LANDSCAPE THE EVAL GRAPH SITS IN THE RIGHT-HAND SPACE, ON REVIEW AND AGAINST THE COMPUTER,
// AND NOTHING ELSE IS REMOVED TO MAKE ROOM FOR IT. US-R135 / TC-R203a..e.
//
// WHY [#550, jobs/landscape-eval-graph-in-the-right-hand-space-2026-11-12, run-answers build__1794388896663-a36]: Kunal, 11 Nov, beside a
// picture of an eval graph: "for landscape can we add this kind of thing on the space on the right since we have a lot more real estate";
// on the mockups: "I like option B, but I don't want you to remove everything ... keep the buttons, the move list, the graph, everything.
// You just make them fit better. I don't think the buttons all need to be that wide." So: Review, the graph under the move's explanation, a
// tap jumps to that move; against the computer, the graph under the toolbar, growing move by move from the evaluations the bar showed,
// with the opening line, the move strip, the toolbar, the MOVES row and both player bars all kept. Never in a game against a person.
// WHAT IT READS: the bundle under test (CT_APP), at 761x375, 730x375 and 667x375 (the shortest landscape width this suite tests). The board
// is the widest repeat(8,...) grid. Found by what existed before this build (#432): the review's move counter ('10/33') in rev-compact, the
// sideways rail (.ctside), the player bars (pbar-top/-bottom), the play toolbar by its six titles, the ● LIVE readout; the graph by the svg
// inside the rail that draws EvalGraph's dashed midline, so a tree without the graph reds for the graph being absent, not for a hook.
// KNOW ITS LIMIT: whether the graph reads well on his phone in landscape is his look after the landing (the run question with the pictures).
// CONTROL-RECORD: cea4753 2026-11-12 total=53 red=24 scope=trial:37182d5aca90 how=#550 a36: the tree before the graph - TC-R203a, TC-R203b, TC-R203c and Review's rail-scroll TC-R203d red at all three geometries; the preconditions, the kept-rows and board-size lines and TC-R203e green
// CONTROL-RECORD: ef54d07 2026-11-12 total=57 red=2 scope=trial:10a6845dd946 how=#550 antagonist A F1: the graph before the fix (the player's-move points filled with the static material count) - B2's value lines red (largest gap 0.625, newest -0.69 against the bar's -0.9); on 764a0b1dc097 57/0
// CONTROL-RECORD: 9afd7ec 2026-11-12 total=57 red=8 scope=trial:075881d048e1 how=#550 a38: the tree before the full-height board (Review 216, the game 344) - the six TC-R203d board lines red, and B2's precondition and value line (that tree's game at 344 lays the rail out differently)
// CONTROL-RECORD: e49a6f7 2026-11-12 total=57 red=7 scope=trial:10a6845dd946 how=#550 round 6 B2 re-key: the sawtooth graph (the player's-move points from the static count) - B2's value line red (with the tree's 344 board lines); on t113 57/0
// CONTROL-RECORD: 45e1ddb 2026-11-12 total=57 red=36 scope=trial:3ab724514641 how=#550 re-control after the antagonist pair's re-pin (the 340 game rail; 127's toolbar width check): origin/main's own #549 bundle, with no graph and no full-height board - first red: TC-R203a review 761x375 the eval graph is in the rail UNDER the move's
// CONTROL-RECORD: d94b57f7 2026-12-15 total=17 red=8 scope=trial:ddc647bca8df how=LY2 part 2 (batch 17 B4), CT_G127_D_ONLY=1: the tree before (1115f9ac's chess.jsx, the explanation does not give way) - D1 (graph 0 tall), D2 (bottom bar 279..329 / 320..367), D3 (152 / 193 with no scroll) and D6 (rail 329 / 367 of 320) red at Review move 10 and analysis; the fix trial c8ccc4d79c3d 17/0
// CONTROL-RECORD: d94b57f7 2026-12-15 total=17 red=2 scope=trial:6d6c30f42115 how=LY2 part 2 (batch 17 B4), CT_G127_D_ONLY=1: the fix with its fade switched off (the squeezed rev-compact's mask condition false) - D4 red at both states (text hidden past the bottom at move 10, past the top at analysis, no mask)
// CONTROL-RECORD: 5ac0549c 2026-12-21 total=73 red=12 scope=trial:971cca6a581b how=#557 PL9 B4, THE TREE BEFORE (22506c6a's chess.jsx) under TC-R203b/c re-keyed for take 4 (LIVE a button at the moves line's end, the toolbar at the foot): vs computer at 761x375, 730x375 and 667x375 TC-R203c (no LIVE tap, the toolbar over the graph), TC-R203d (no LIVE) and both TC-R203b lines red; review blocks and Pass and Play green; the fix (trial 02513d93ef4e) 73/0
// CONTROL-RECORD: 0b642105 2026-12-26 total=17 red=2 scope=env:CT_G127_D_ONLY=1,trial:ff26b4946d3b how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--127.json, break a-sideways-column-keeps-320-again: the column beside the board keeps 320 of a sideways phone's width, so the board gives way: 347 of 375 at 667 by 375, 248 of 320 at 568 by 320 - red: TC-R203f; each of them passes on the code as it stands (73 of 73 in the checks' own run, q)
const L=require('../lib');
const P=require('../drive/play'),R=require('../drive/review');
const GEOS=[[761,375],[730,375],[667,375]];
const BOARD=(k,w,h)=>h;   /* WB6 (batch 18, B5): the whole height in a game too; it was min(h, w-340) */   /* antagonist A F1: the game's rail keeps 340 so six 44pt buttons fit */   // #550 a38 (his rule, the board as big as the screen allows): the full height; a sideways game's rail keeps 300, so at 667 it is 347. Before a38: 344 and 216
const read=(b)=>b.page.evaluate(()=>{const rail=document.querySelector('.ctside');if(!rail)return null;const rr=rail.getBoundingClientRect();
  const svgs=[...rail.querySelectorAll('svg')].filter(s=>s.querySelector('line[stroke-dasharray="4 3"]')&&s.getBoundingClientRect().width>0);
  const g=svgs[0]||null;const gq=g&&g.getBoundingClientRect();const line=g&&[...g.querySelectorAll('path')].find(p=>p.getAttribute('fill')==='none');
  const pts=line?((line.getAttribute('d')||'').match(/[ML]/g)||[]).length:0;
  const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
  const box=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return q.height>0?{t:Math.round(q.top),b:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right),h:Math.round(q.height)}:null;};
  const tb=['Moves','Back','Forward','Hint','Flip','More'].map(t=>rail.querySelector('button[title="'+t+'"]'));
  const live=[...rail.querySelectorAll('button')].find(s=>/LIVE/.test((s.innerText||'').trim())&&s.getBoundingClientRect().height>0);   /* RE-KEYED #557 PL9 (his pick G, take 4): the step row and its '● LIVE' / 'Move n/m' readout went; LIVE is the tap at the moves line's right end, enabled while a move is previewed */
  const mvr=rail.querySelector('[data-ct="play-moverow"]');const plies=mvr?mvr.children.length:null;
  const cnt=(()=>{const rc=document.querySelector('[data-ct="rev-count"]')||document.querySelector('[data-ct="rev-compact"]') /* #557 RV42: sideways the counter is in the button row at the foot, under the bottom bar, not in rev-compact */;const m=rc&&(rc.innerText||'').match(/\b(\d+)\/(\d+)\b/);return m?+m[1]:null;})();
  const expl=(()=>{const rc=document.querySelector('[data-ct="rev-compact"]');return box(rc);})();
  return {rail:{t:Math.round(rr.top),b:Math.round(rr.bottom),sh:rail.scrollHeight,ch:rail.clientHeight},graph:g?{...box(g),w:Math.round(gq.width),pts}:null,
    board:bd?Math.round(bd.width*100)/100:null,tb:tb.map(box),pbt:box(document.querySelector('[data-ct="pbar-top"]')),pbb:box(document.querySelector('[data-ct="pbar-bottom"]')),
    live:live?{...box(live),t2:(live.innerText||'').trim(),dis:live.disabled}:null,plies,strip:box(rail.querySelector('[data-ct="play-moverow"]')),cnt,expl,vh:innerHeight,vw:innerWidth,docw:document.documentElement.scrollWidth};});
const tapGraph=async(b,frac)=>{const q=await b.page.evaluate((f)=>{const rail=document.querySelector('.ctside');const s=rail&&[...rail.querySelectorAll('svg')].find(x=>x.querySelector('line[stroke-dasharray="4 3"]')&&x.getBoundingClientRect().width>0);if(!s)return null;const r=s.getBoundingClientRect();return {x:r.left+r.width*f,y:r.top+r.height/2};},frac);
  if(!q)return false;await b.page.mouse.click(q.x,q.y);await b.settle(700);return true;};
// ── D. 568x320, THE SHORTEST SIDEWAYS PHONE: THE EXPLANATION GIVES WAY [LY2 part 2, batch 17 B4; jobs/landscape-review-board-full-height-2026-11-12,
// Kunal's B on Desk 192 (12:04am EST Tue 15 Dec 2026): "the explanation gives way"; pictures and B2's measurements in claude/agents/ly2-q1/] ──────────
// MEASURED on the tree before (1115f9ac's chess.jsx, trial ddc647bca8df): at Review move 10 the explanation (rev-compact) was 152 tall, the graph 0
// (not drawn) and the rail 329 of 320; on Review analysis 193, the graph 0, the rail 367 of 320 and the bottom player bar 320..367, below the fold.
// After (trial c8ccc4d79c3d): 109 and 113, the graph 34 tall and drawn, the rail 320 of 320, the bottom bar 270..320 and 274..320 - B2's B to the pixel.
// The board stayed 276 at the top (0) then. Asserted at both states: PRECONDITION the state was reached; D1 the graph is drawn, more than 0 tall and wholly on
// screen; D2 the bottom player bar is wholly on screen; D3 the explanation is at its reduced height - under the graph's top, at least 40 tall, and its
// text runs past it (scrollHeight > clientHeight) inside a box a finger can scroll (overflow-y auto, and scrolling it moves it); D4 nothing is cut
// silently - while text is hidden past an edge the box carries the fade (a mask); D5 the board is 320 wide at top 0, the screen's whole height (RE-KEYED batch 18 WB6, B5: 276 while Review's column kept 292 of the width); D6 the rail itself does
// not scroll. 667x375 and taller are blocks A..C, unchanged. #557 RV42 (take 4, his 4d): at move 10 the sentence is in its bubble and the band
// holds the move and the three best moves, so D3 there reads that band whole above the graph (47 tall now); analysis keeps D3 as written. CT_G127_D_ONLY=1 runs this block alone.
async function blockD(){
  const geo={w:568,h:320,safe:'',label:'568x320'};
  for(const st of ['moves-ply10','analysis']){
    const tag='review '+(st==='analysis'?'analysis':'move 10')+' 568x320';const b=await L.launch({geo:L.geoKey(geo),name:'land-graph-se-'+st,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.states[st](b);await b.settle(2500);}catch(e){ok=false;}
    const r=await read(b);
    const rc=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-compact"]');if(!e)return null;const cs=getComputedStyle(e);return {sh:e.scrollHeight,ch:e.clientHeight,st:e.scrollTop,ovy:cs.overflowY,mask:cs.webkitMaskImage||cs.maskImage||'none'};});
    const egBox=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="eval-graph"]');if(!e)return null;const q=e.getBoundingClientRect();return {t:Math.round(q.top),b:Math.round(q.bottom),h:Math.round(q.height)};});
    L.say(ok&&!!r&&!!r.expl&&!!rc&&!!r.pbb&&(st!=='moves-ply10'||r.cnt===10),'TC-R203 '+tag+' PRECONDITION the review'+(st==='analysis'?'\'s analysis':'')+' is open sideways with its rail, the explanation and the bottom player bar',r&&{cnt:r.cnt,rail:r.rail,expl:r.expl});
    L.say(!!r&&!!r.graph&&r.graph.h>0&&!!egBox&&egBox.h>0&&r.graph.t>=0&&r.graph.b<=r.vh,'TC-R203f '+tag+' D1 the eval graph is drawn and wholly on screen ('+(r&&r.graph?(r.graph.t+'..'+r.graph.b+', '+r.graph.h+' tall'):'not drawn')+' of '+(r&&r.vh)+')',{graph:r&&r.graph,box:egBox});
    L.say(!!r&&!!r.pbb&&r.pbb.t>=0&&r.pbb.b<=r.vh,'TC-R203f '+tag+' D2 the bottom player bar is wholly on screen ('+(r&&r.pbb&&(r.pbb.t+'..'+r.pbb.b))+' of '+(r&&r.vh)+')',r&&r.pbb);
    const cut=!!rc&&rc.sh>rc.ch+1;
    let moved=false;if(cut){moved=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-compact"]');const a=e.scrollTop;e.scrollTop=a>0?0:e.scrollHeight;const m=e.scrollTop!==a;e.scrollTop=a;return m;});}
    if(st==='moves-ply10'){const cards=await b.page.evaluate(()=>document.querySelectorAll('[data-ct="rev-compact"] [data-ct="rev-line-card"]').length);
      L.say(!!r&&!!r.expl&&!!rc&&!cut&&cards===3&&(!r.graph||r.expl.b<=r.graph.t+1),'TC-R203f '+tag+' D3 (#557 RV42, take 4: the sentence is in its bubble, so the band under the bar holds the move and its three best moves) the band is whole, '+(r&&r.expl&&r.expl.h)+' tall ('+(rc&&rc.sh)+' of '+(rc&&rc.ch)+'), with '+cards+' cards, above the graph',{expl:r&&r.expl,rc,cards});}
    else L.say(!!r&&!!r.expl&&!!rc&&cut&&/auto|scroll/.test(rc.ovy)&&moved&&r.expl.h>=40&&(!r.graph||r.expl.b<=r.graph.t+1),'TC-R203f '+tag+' D3 the explanation gives way: '+(r&&r.expl&&r.expl.h)+' tall, under the graph, its text ('+(rc&&rc.sh)+') running on inside a box that scrolls (overflow-y '+(rc&&rc.ovy)+', '+(rc&&rc.ch)+' shown)',{expl:r&&r.expl,rc,moved});
    L.say(!!rc&&(!cut||rc.mask!=='none'),'TC-R203f '+tag+' D4 nothing is cut silently: with text hidden past an edge (scrollTop '+(rc&&rc.st)+') the box draws the fade ('+(rc&&rc.mask.slice(0,40))+')',rc);
    L.say(!!r&&Math.abs(r.board-320)<=0.5&&!!(await b.board())&&Math.abs((await b.board()).y)<=0.5,'TC-R203f '+tag+' D5 the board does not give way: the screen\'s whole height, 320 at the top ('+(r&&r.board)+')',{board:r&&r.board,rect:await b.board()});
    L.say(!!r&&r.rail.sh<=r.rail.ch+1&&r.docw<=r.vw,'TC-R203f '+tag+' D6 the rail itself does not scroll ('+(r&&r.rail.sh)+' of '+(r&&r.rail.ch)+')',r&&r.rail);
    L.say(b.errs.length===0,'TC-R203f '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
}
L.run(async()=>{
  if(process.env.CT_G127_D_ONLY==='1'){L.note('CT_G127_D_ONLY=1: block D alone - a control or a probe, never the whole gate');await blockD();return;}
  for(const [w,h] of GEOS){const geo={w,h,safe:'',label:w+'x'+h};
    // ── A. REVIEW: under the explanation, the rail's width, a tap jumps ────────────────────────────────────────────────────────────
    {const tag='review '+w+'x'+h;const b=await L.launch({geo:L.geoKey(geo),name:'land-graph-rev-'+w,store:{ct_pool:'3'}});await b.open();let ok=true;
     try{await R.states['moves-ply10'](b);await b.settle(1800);}catch(e){ok=false;}
     const r=await read(b);
     L.say(ok&&!!r&&r.cnt===10,'TC-R203 '+tag+' PRECONDITION the review is open at move 10 with its sideways rail',r&&{cnt:r.cnt,rail:r.rail});
     L.say(!!r&&!!r.graph&&!!r.expl&&r.graph.t>=r.expl.b-1,'TC-R203a '+tag+' the eval graph is in the rail UNDER the move\'s explanation (graph top '+(r&&r.graph&&r.graph.t)+', explanation bottom '+(r&&r.expl&&r.expl.b)+')',r&&{graph:r.graph,expl:r.expl});
     L.say(!!r&&!!r.graph&&r.graph.w>=Math.min(240,r.vw*0.3)&&r.graph.h>=34&&r.graph.b<=r.vh&&r.graph.pts>=20,'TC-R203a '+tag+' it is drawn across the right-hand column (the board takes the height since a38, so the column is narrower and the graph at least 34 tall): '+(r&&r.graph&&(r.graph.w+'x'+r.graph.h))+' with '+(r&&r.graph&&r.graph.pts)+' points, on screen',r&&r.graph);
     L.say(!!r&&r.rail.sh<=r.rail.ch+1&&r.docw<=r.vw,'TC-R203d '+tag+' the rail does not scroll to show it ('+(r&&r.rail.sh)+' of '+(r&&r.rail.ch)+') and nothing spills sideways',r&&r.rail);
     L.say(!!r&&Math.abs(r.board-BOARD('review',w,h))<=1,'TC-R203d '+tag+' the board is as big as the screen allows: the full height ('+(r&&r.board)+' against '+BOARD('review',w,h)+')');
     const t1=await tapGraph(b,0.02);const r1=await read(b);const t2=await tapGraph(b,0.98);const r2=await read(b);
     L.say(t1&&t2&&!!r1&&!!r2&&r1.cnt!=null&&r1.cnt<=2&&r2.cnt!=null&&r2.cnt>=30,'TC-R203b '+tag+' a tap on the graph jumps to that move: near its left end '+(r1&&r1.cnt)+', near its right end '+(r2&&r2.cnt),{a:r1&&r1.cnt,b:r2&&r2.cnt});
     L.say(b.errs.length===0,'TC-R203 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
    // ── B. AGAINST THE COMPUTER: under the toolbar, one point per move, nothing removed ─────────────────────────────────────────────
    {const tag='vs computer '+w+'x'+h;const b=await L.launch({geo:L.geoKey(geo),name:'land-graph-cpu-'+w,store:{ct_pool:'3'}});await b.open();let ok=true;
     try{await P.states['cpu-4ply'](b);await b.settle(2500);}catch(e){ok=false;}
     const r=await read(b);
     L.say(ok&&!!r&&!!r.pbt&&!!r.pbb,'TC-R203 '+tag+' PRECONDITION a 4-ply game against the computer in the sideways rail',r&&r.rail);
     const tbb=r&&Math.max(...r.tb.filter(Boolean).map(x=>x.b));
     const tbt=r&&Math.min(...r.tb.filter(Boolean).map(x=>x.t));   /* RE-KEYED #557 PL9 (his pick G, take 4): the graph sits under the opponent's bar, over the moves line with LIVE; the toolbar is the column's foot, under his bar (it was: the graph under the toolbar and over the MOVES row) */
     L.say(!!r&&!!r.graph&&!!r.live&&!!r.pbt&&!!r.pbb&&r.graph.t>=r.pbt.b-1&&r.graph.b<=r.live.t+1&&r.live.b<=r.pbb.t+1&&tbt>=r.pbb.b-1,'TC-R203c '+tag+' the eval graph sits under the opponent\'s bar and above the moves line with LIVE, the toolbar at the foot under his bar (bar bottom '+(r&&r.pbt&&r.pbt.b)+', graph '+(r&&r.graph&&(r.graph.t+'-'+r.graph.b))+', LIVE top '+(r&&r.live&&r.live.t)+', his bar bottom '+(r&&r.pbb&&r.pbb.b)+', toolbar top '+tbt+')',r&&{graph:r.graph,live:r.live});
     L.say(!!r&&!!r.graph&&r.graph.h>=36&&r.graph.w>=r.vw*0.3&&r.graph.pts===4,'TC-R203c '+tag+' it grows move by move: '+(r&&r.graph&&r.graph.pts)+' points for 4 plies, '+(r&&r.graph&&(r.graph.w+'x'+r.graph.h)),r&&r.graph);
     L.say(!!r&&!!r.strip&&r.tb.every(x=>!!x&&x.h>=43.5&&(x.r-x.l)>=43.5&&x.r<=r.vw)&&!!r.live&&r.live.b<=r.vh&&!!r.pbb&&r.pbb.b<=r.vh&&!!r.pbt,'TC-R203d '+tag+' every row is kept and on screen: the move strip, the six toolbar buttons 44 or more tall AND wide and on screen ('+(r&&r.tb.map(x=>x&&(x.h+'x'+(x.r-x.l))).join(','))+'), the MOVES row, both player bars',r&&{tb:r.tb,live:r.live,pbb:r.pbb,strip:r.strip});
     L.say(!!r&&r.rail.sh<=r.rail.ch+1&&r.docw<=r.vw,'TC-R203d '+tag+' the rail does not scroll ('+(r&&r.rail.sh)+' of '+(r&&r.rail.ch)+') and nothing spills sideways',r&&r.rail);
     L.say(!!r&&Math.abs(r.board-BOARD('play',w,h))<=1,'TC-R203d '+tag+' the board is as big as the screen allows ('+(r&&r.board)+' against '+BOARD('play',w,h)+')');
     const t1=await tapGraph(b,0.01);const r1=await read(b);
     L.say(t1&&!!r1&&!!r1.live&&r1.live.dis===false&&r1.plies===1,'TC-R203b '+tag+' a tap at the graph\'s first point previews that move, as Back does (the moves line holds '+(r1&&r1.plies)+' move, LIVE "'+(r1&&r1.live&&r1.live.t2)+'" enabled '+(r1&&r1.live&&!r1.live.dis)+')',r1&&r1.live);   /* RE-KEYED #557 PL9: the 'Move 1/4' readout went with the step row */
     const t2=await tapGraph(b,0.985);/* inside the drawing: its last pixel column is the svg's edge */const r2=await read(b);
     L.say(t2&&!!r2&&!!r2.live&&/LIVE/.test(r2.live.t2)&&r2.live.dis===true&&(r2.plies===3||w<700&&r2.plies===2/* WB6 (batch 18): in the narrow column of a 667 wide phone the line holds as many of the last moves as stand whole, three or two, by how long the computer's moves are written */),'TC-R203b '+tag+' a tap at its last point is the live position again ("'+(r2&&r2.live&&r2.live.t2)+'")',r2&&r2.live);
     L.say(b.errs.length===0,'TC-R203 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
  // ── B2. THE VALUES, NOT JUST THE COUNT (#550 antagonist A, F1: the first build filled the position after each of the player's moves,
  // which the bar never reads, with the static material count, so every other point was a different instrument - a 1.6-pawn sawtooth on
  // a quiet game that pts===4 could not see). A 16-ply quiet game at 761x375; the plotted values are read back out of the svg path. ───────
  {const b=await L.launch({geo:L.geoKey({w:761,h:375,safe:'',label:'761x375'}),name:'land-graph-values',store:{ct_pool:'3'}});await b.open();let ok=true;
   try{await P.states['cpu-m0'](b);let n=0;/* #550 round 6: Pip's replies vary, so each turn tries quiet moves in order until one is played */
     const C=[['e2','e4'],['g1','f3'],['b1','c3'],['d2','d3'],['a2','a3'],['h2','h3'],['c1','e3'],['f1','e2'],['b2','b3'],['g2','g3'],['a3','a4'],['h3','h4'],['e1','d2']];let ci=0;
     for(let k=0;k<8;k++){let done=false;while(!done&&ci<C.length){const [f,t]=C[ci++];await b.move(f,t,0).catch(()=>{});await b.settle(300);if(await P.plies(b)>n){n+=2;await P.waitPlies(b,n).catch(()=>{});await b.settle(1600);done=true;}}}await b.settle(2500);}catch(e){ok=false;}
   const r=await b.page.evaluate(()=>{const rail=document.querySelector('.ctside');const s=rail&&[...rail.querySelectorAll('svg')].find(x=>x.querySelector('line[stroke-dasharray="4 3"]'));if(!s)return null;
     const H=+s.getAttribute('height');/* #553: EvalGraph's vertical pad is min(7,max(5.5,H/4)) (the 5.5 floor since #554 item 115) and was min(7,H/4) since the marks were kept wholly inside the graph's box (was a fixed 4); this reads the y back to pawns with the same pad */const d=([...s.querySelectorAll('path')].find(p=>p.getAttribute('fill')==='none')||{getAttribute:()=>''}).getAttribute('d')||'';
     const ys=[...d.matchAll(/[ML][\d.]+,([\d.-]+)/g)].map(m=>+m[1]);const v=ys.map(y=>Math.round((H/2-y)/(H/2-Math.min(7,Math.max(5.5,H/4)))*6*100)/100);
     const pill=[...document.querySelectorAll('[data-ct="pbar-top"] span')].map(e=>(e.innerText||'').trim()).find(t=>/^[+-]?\d+\.\d$/.test(t));return {v,pill:pill==null?null:+pill};});
   L.say(ok&&!!r&&r.v.length>=12,'TC-R203c 761x375 PRECONDITION a quiet game of 12 plies or more against the computer, its graph read back as values ('+(r&&r.v.length)+' points)',r);
   const cl=(x)=>Math.abs(x)>=5.99;   // the graph clamps at +-6, so a point beside the clamp cannot be checked against its neighbours' midpoint
   const dev=r?r.v.map((x,i)=>(i%2===0&&i>0&&i<r.v.length-1&&!cl(x)&&!cl(r.v[i-1])&&!cl(r.v[i+1]))?Math.abs(x-(r.v[i-1]+r.v[i+1])/2):0):[];const mx=dev.length?Math.max(...dev):null;
   L.say(!!r&&r.v.length>=12&&mx!=null&&mx<=0.5,'TC-R203c 761x375 each point after the player\'s own move sits on the line between the bar\'s readings either side, not on another instrument (largest gap '+mx+' pawns, at most 0.5): '+(r&&r.v.join(' ')),{v:r&&r.v,dev});
   L.say(!!r&&r.pill!=null&&r.v.length>0&&Math.abs(r.v[r.v.length-1]-Math.max(-6,Math.min(6,r.pill)))<=0.15,'TC-R203c 761x375 the newest point is the bar\'s own reading ('+(r&&r.v[r.v.length-1])+' against the bar\'s '+(r&&r.pill)+')',r&&{last:r.v[r.v.length-1],pill:r.pill});
   L.say(b.errs.length===0,'TC-R203 761x375 values: zero app errors',b.errs.slice(0,3));await b.close();}
  // ── C. NEVER IN A GAME AGAINST A PERSON, AND NOT WHEN THE PLAYER HAS TURNED THE BAR OFF ───────────────────────────────────────────
  for(const [nm,go,store] of [['Pass & Play',b=>P.states['pp-1'](b),{ct_pool:'3'}],['vs computer with the eval bar turned off',b=>P.states['cpu-4ply'](b),{ct_pool:'3',ct_hideEval:'1'}]]){
    const b=await L.launch({geo:L.geoKey({w:761,h:375,safe:'',label:'761x375'}),name:'land-graph-none',store});await b.open();let ok=true;try{await go(b);await b.settle(1500);}catch(e){ok=false;}
    const r=await read(b);
    L.say(ok&&!!r&&!!r.pbb,'TC-R203e 761x375 '+nm+' PRECONDITION the sideways game is on screen',r&&r.rail);
    L.say(!!r&&!r.graph,'TC-R203e 761x375 '+nm+': no eval graph',r&&r.graph);
    await b.close();}
  await blockD();
},'127-landscape-eval-graph');
