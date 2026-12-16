'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the review layout (board, move list, toolbar) at one ply, not any engine number.
// gates/regress/112-review-streamlined.js - THE STREAMLINED REVIEW: BOARD EDGE TO EDGE, THE MOVE LIST UNDER IT, A BOTTOM TOOLBAR. TC-R192a..e, US-R125.
//
// WHY [#550, answer a21 of directOpening_2026_11_11_batch10; Kunal on the Desk, B10-Q21: "Option B: the move list under the board";
// jobs/a-streamlined-board-view-like-chesscoms-2026-11-11, mockup claude/agents/shots/550-65-mock-B-375x761.png]. Review on a phone was a
// board narrowed by an eval bar beside it, an eval graph band, a transport row and the move strip at the foot of the screen. His pick:
// a header (back, Game Review, more) where the height allows, the eval bar ABOVE an edge-to-edge board, the move strip straight under
// the board, the move's explanation, and a bottom toolbar of Back, Analyze, Key move and Forward.
//
// WHAT IT ASSERTS on the Opera game at 10.Nxb5 (ply 19), at kunal761 (his phone), 390x844 and se (320x568):
//  (a) TC-R192a the board is as wide as the screen where the width binds (375 at kunal761, 390 at 390x844) and the eval bar is the
//      horizontal one above it (eval-bar-h, no eval-bar-v).
//  (b) TC-R192b RE-KEYED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
//      build__1796689671409-q18-answer: 'the moves strip, sitting right on top of the top player bar']: the move strip sits straight ABOVE the top
//      player bar (within 12px), and the explanation band (rev-compact) under the BOTTOM player bar (within 12px), where the top row is shown (700
//      tall and over); under the tall fit (se) the strip keeps its place under the bottom bar, as before. WAS: the strip under the bottom bar.
//  (c) TC-R192c the toolbar is First, Back, Key move, Analyze, [Flip at 375 and 390 wide, LY20], Forward, Last (his mockup's two middle buttons swapped so the star is not beside Forward - A3-1), every button at least 44px tall, on screen and below rev-compact.
//  (d) TC-R192d the header row (rev-head: back, Game Review, more) is there at 700px tall and over, and on a shorter screen back and more
//      sit in the top player bar instead - either way exactly one back and one more are on screen.
//  (e) TC-R192e the board does not move: its width and top are the same at plies 0, 19 and 33, after the engine line is switched on
//      and off, and in and out of analysis.
// DENOMINATOR per geometry: the review was reached at ply 19 and the board is measured.
// CONTROL-RECORD: e7c5583 2026-11-11 total=25 red=12 scope=trial:28378590a526 how=#550 answer a21: the tree before the streamlined review (eval bar beside a 349 board, the strip at the foot) - TC-R192a, b and c red at all three geometries, d at kunal761 and 390x844, and e at se (the old board moved in analysis there); d at se, the denominators and the error lines green (corrected from 'a-d at all three' on antagonist A round 3, A3-10, by the run's own FAIL lines). On t61 (the build that carries the engine-off regrowth) 25 of 25 green
// CONTROL-RECORD: 386d5b5 2026-11-11 total=25 red=6 scope=trial:2f17c3b52792 how=#550 antagonist A round 3: the tree before its fixes (Analyze beside the star, the floor counting per-ply chips, the strip gap at 390) - TC-R192c red at all three geometries, TC-R192e at kunal761 and se, TC-R192b at 390x844
// CONTROL-RECORD: e4a169a 2026-11-12 total=25 red=12 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: kunal761: TC-R192a the eval bar is above the board and the board is th
const L=require('../lib');const R=require('../drive/review');
const GEOS=[{g:'kunal761',w:375,head:true},{g:{w:390,h:844},w:390,head:true,label:'390x844'},{g:'se',w:null,head:false}];
const read=(b)=>b.page.evaluate(()=>{const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.height>0?{x:r.left,y:r.top,w:r.width,h:r.height,b:r.bottom}:null;};
  const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8/.test(d.style.gridTemplateColumns)).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
  const tb=document.querySelector('[data-ct="rev-toolbar"]');const btns=tb?[...tb.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return {l:x.getAttribute('aria-label')||'',y:r.top,b:r.bottom,h:r.height,x:r.left,r:r.right};}):[];
  const vis=s=>[...document.querySelectorAll(s)].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;}).length;
  return {vw:innerWidth,vh:innerHeight,board:bd?{y:bd.top,w:Math.round(bd.width*100)/100,b:bd.bottom}:null,evh:q('[data-ct="eval-bar-h"]'),evv:q('[data-ct="eval-bar-v"]'),pb:q('[data-ct="pbar-bottom"]'),pt:q('[data-ct="pbar-top"]'),strip:q('[data-ct="strip-row"]'),cmp:q('[data-ct="rev-compact"]'),tb:q('[data-ct="rev-toolbar"]'),btns,head:q('[data-ct="rev-head"]'),backs:vis('[data-ct="rev-back"]'),mores:vis('[data-ct="rev-more"]'),
    /* #550 #432 sweep round 5: the header row counted by its WORDS as well - a painted element reading exactly 'Game review' or 'Analysis' whose top is
       above the board's - so the short-screen absence half of TC-R192d does not read only the rev-head hook this build added with the gate */
    titles:bd?[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom<=bd.top+0.5&&/^(Game review|Analysis)$/.test((e.innerText||'').trim());}).length:-1};});
L.run(async()=>{
  for(const G of GEOS){const tag=G.label||G.g;
    const b=await L.launch({geo:L.geoKey(G.g),name:'stream-'+tag,store:{ct_pool:'3'}});await b.open();
    let ok=true;try{await R.importPgn(b,R.PGN_OPERA);await b.tapText(/^Start review ›$/,{wait:900});await R.goPly(b,19);await b.settle(900);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,140));}
    /* #555 wrap-up (the 10:26Z final suite, red at kunal761 only, green in three earlier runs on the same bundle): while the
       explanation is still coming, the toolbar carries a seventh button, rev-why-graph 'Show the graph while the explanation is
       coming' (chess.jsx, the _whyRow FootBtn), by design. TC-R192c is about the SETTLED toolbar, so wait for that button to go
       (up to 30 s) before reading; if it never goes, the read happens anyway and TC-R192c reports the seven buttons it sees. */
    let whyWait=null;if(ok){const t0=Date.now();whyWait=await b.page.waitForFunction(()=>!document.querySelector('[data-ct="rev-why-graph"]'),null,{timeout:30000}).then(()=>Date.now()-t0,()=>-1);await b.settle(300);}
    if(whyWait!==null)L.note(tag+': waited '+whyWait+' ms for the explanation to arrive (rev-why-graph gone; -1 = it never went)');
    const m=ok?await read(b):null;
    L.say(ok&&!!m&&!!m.board,tag+': TC-R192 DENOMINATOR the review is at 10.Nxb5 and the board is measured',m&&m.board);
    if(!m||!m.board){await b.close();continue;}
    L.say(!!m.evh&&!m.evv&&(G.w==null||Math.abs(m.board.w-G.w)<0.6),tag+': TC-R192a the eval bar is above the board and the board is '+(G.w==null?'as wide as the height allows':'the screen\'s full '+G.w)+' ('+m.board.w+')',{board:m.board,evh:m.evh,evv:m.evv});
    if(!G.head)L.say(!!m.pb&&!!m.strip&&m.strip.y>=m.pb.b-0.5&&m.strip.y-m.pb.b<=12&&!!m.cmp&&m.cmp.y>=m.strip.b-0.5,tag+': TC-R192b under the tall fit (no top row) the move strip keeps its place straight under the bottom player bar ('+(m.strip&&m.pb&&Math.round((m.strip.y-m.pb.b)*10)/10)+'px) and the explanation under the strip',{pb:m.pb,strip:m.strip,cmp:m.cmp});
    else L.say(!!m.pt&&!!m.pb&&!!m.strip&&m.strip.b<=m.pt.y+0.5&&m.pt.y-m.strip.b<=12&&!!m.cmp&&m.cmp.y>=m.pb.b-0.5&&m.cmp.y-m.pb.b<=12,tag+': TC-R192b the move strip sits straight above the top player bar ('+(m.strip&&m.pt&&Math.round((m.pt.y-m.strip.b)*10)/10)+'px) and the explanation band under the bottom player bar ('+(m.cmp&&m.pb&&Math.round((m.cmp.y-m.pb.b)*10)/10)+'px)',{pt:m.pt,pb:m.pb,strip:m.strip,cmp:m.cmp});
    const order=m.btns.map(x=>x.l);
    /* RE-PINNED [#556 landing, LY20; jobs/one-bottom-row-pattern-on-every-board-screen-2026-12-15, his q6 A (Desk 202) and his pick B on
       question 199]: at 375 and 390 wide the row is SEVEN - First, Back, Key move, Analyze, Flip, Forward, Last - each 44 or taller; at 320
       (se) seven cannot each be 44, so the row keeps its six and Flip stays in the ... sheet (gate 376 TC-R556br5 asserts the sheet half).
       WAS: six at every geometry, which suite A of the #556 landing found red at kunal761 and 390x844 on the LY20 bundle (4275ada6993b). */
    const wide=G.w!=null, want=wide?[/^First move$/,/^Previous move$/,/key moment/i,/^Analyze/,/^Flip board$/,/^Next move$/,/^Last move$/]:[/^First move$/,/^Previous move$/,/key moment/i,/^Analyze/,/^Next move$/,/^Last move$/];
    L.say(order.length===want.length&&want.every((re,i)=>re.test(order[i]))&&m.btns.every(x=>x.h>=43.5&&x.y>=0&&x.b<=m.vh+0.5)&&!!m.cmp&&m.tb.y>=m.cmp.b-0.5,tag+': TC-R192c the toolbar is First, Back, Key move, Analyze, '+(wide?'Flip, ':'')+'Forward, Last (Analyze between the star and Forward, A3-1'+(wide?'; Flip before Forward, LY20':'; at 320 Flip stays in the ... sheet, LY20')+'), each 44px or taller, on screen and below the explanation ('+order.join(' | ')+')',{btns:m.btns,cmp:m.cmp,tb:m.tb});
    L.say((G.head?(!!m.head&&m.titles>0):(!m.head&&m.titles===0))&&m.backs===1&&m.mores===1,tag+': TC-R192d '+(G.head?'the header row is there':'no header row on a short screen')+' (by hook, and by its title words above the board: '+m.titles+') and exactly one back and one more are on screen ('+m.backs+', '+m.mores+')',{head:m.head,titles:m.titles,backs:m.backs,mores:m.mores});
    const seen=[];const pin=async(why)=>{const x=await read(b);seen.push({why,y:x.board&&Math.round(x.board.y*100)/100,w:x.board&&x.board.w});};
    await pin('ply 19');await R.goPly(b,0);await pin('ply 0');await R.goPly(b,33);await pin('ply 33');await R.goPly(b,19);
    try{await b.tapCt('rev-fab',800);await pin('analysis');await b.tapText(/Exit analysis$/,{wait:800});await b.settle(900);await pin('after analysis');}catch(e){L.note(tag+' analysis: '+String(e).slice(0,100));}
    const ys=new Set(seen.map(s=>s.y)),ws=new Set(seen.map(s=>s.w));
    L.say(seen.length>=5&&ys.size===1&&ws.size===1,tag+': TC-R192e the board does not move across plies 0, 19 and 33 or in and out of analysis ('+seen.length+' readings: '+[...ws].join('/')+' wide, top '+[...ys].join('/')+')',seen);
    // the engine line is a SETTING (the more sheet): switched on it may take its row from the board, and switched off the board is back exactly
    let eOn=null,eOff=null;try{await R.engineSet(b,true);await b.settle(1200);eOn=(await read(b)).board;await R.engineSet(b,false);await b.settle(1200);eOff=(await read(b)).board;}catch(e){L.note(tag+' engine: '+String(e).slice(0,100));}
    L.say(!!eOn&&!!eOff&&Math.abs(eOff.w-seen[0].w)<0.6&&Math.abs(eOff.y-seen[0].y)<0.6&&seen[0].w-eOn.w<=32,tag+': TC-R192e switching the engine line on takes at most its row from the board ('+(eOn&&eOn.w)+' against '+seen[0].w+') and switching it off puts the board back exactly ('+(eOff&&eOff.w)+')',{eOn,eOff,was:seen[0]});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,tag+': TC-R192 no app error',b.errs.slice(0,3));
    await b.close();
  }
},'112-review-streamlined');
// SELECTOR-OPENED: rev-toolbar reading=presence round 4: TC-R192c needs its four buttons in order
// CONTROL-RECORD: 0a7dc6b 2026-11-14 total=25 red=3 scope=trial:9afd1496d3bb how=#550 #432 sweep round 5 (the header counted by its title words): c112, rev-head renamed AND the header row drawn on every phone height (revHead=revStream) - TC-R192d red at all three geometries, se the defect itself (title words above the board 1); the hook-keyed version (29bb4ce) on the same bundle is 23/2 with se TC-R192d GREEN (its two reds are the presence half at kunal761 and 390x844, reading the missing hook); on t0 6925a0ca4de2 25/0
// CONTROL-RECORD: 23e51d07 2026-12-01 total=25 red=3 scope=trial:10bd1785202d how=#554 item 115 (his Q26 and FB-08): THE TREE BEFORE THE CHANGE, 2638e3af's chess.jsx (the four-button toolbar) built as a trial, CT_SRC that chess.jsx (the gate as run is 23e51d07) - TC-R192c's six-button order red at kunal761, 390x844 and se; every other line green. The fix 25/0 (trial 1777e7944e0a)
// CONTROL-RECORD: 3cc292bc 2026-12-10 total=25 red=2 scope=trial:425964f38c18 how=#555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - TC-R192b red at kunal761 and 390x844 (the strip under the bottom bar); se green (its old reading is kept); on trial 430548cddc07 (the re-keyed tree) green
// SELECTOR-OPENED: rev-head control=0a7dc6b round 5: the short-screen absence half also counts the header by its title words; c112 renamed the hook and drew the header at se, red
// CONTROL-RECORD: 7d4a33fc 2026-12-16 total=25 red=2 scope=trial:9fe7c2d98187 how=#556 landing, the LY20 re-pin of TC-R192c (seven at 375 and 390, six at 320), THE TREE BEFORE: c78d1e41's chess.jsx (no Flip in Review's row) built as a trial - TC-R192c red at kunal761 and 390x844, se green (six there by design), every other line green; on the rebuilt #556 c4c593d519d0 25/0 (subset 556-subset)
