'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; game 1's moves are scripted by
// the gallery's state card (_autogame) and game 2's are made on the board, and what is read is the board's width and the page's overflow, not the engine's numbers.
// gates/regress/330-play-entry-sized-before-first-paint.js - PLAY'S BOARD IS SIZED BEFORE ITS FIRST PAINT: ENTERING A GAME THAT ALREADY HAS
// MOVES NEVER PAINTS A FRAME OF THE PAGE OVER THE SCREEN, AND THE BOARD IS PAINTED AT ONE WIDTH. TC-R555pe-a..d.
//
// WHY [#555 B2; jobs/play-entry-paints-two-frames-before-its-fit-loop-shrinks-the-board-at-320x568-2026-12-01]: the fit loop trims Play's board
// from an animation-frame tick AFTER paint, so entering a game four plies in painted the board too big and the page over the screen: measured at
// #554 per frame at 320x568, 320 over 28 -> 296 over 4 -> 280 over 0, two painted frames, on main as well (it predates #554). The fix is gate
// 304's for Review (chess.jsx, search 'REVIEW'S BOARD IS SIZED BEFORE ITS FIRST PAINT', now also 'AND PLAY'S'): the loop's own step in
// synchronous layout-effect passes on the commit where the Play fit screen turns on.
// WHAT IT READS: the bundle under test, at 320x568 (se), 375x679 (kunal) and kunal761, in two games (THE ROUTES NOW, below): a
// requestAnimationFrame recorder (gate 304's: the page's bottom-most in-flow box under #root, four levels deep, against innerHeight, and the
// widest 8-column board) from before each game's first frame to 12 s (game 1) and about 9 s (game 2) after it.
//  TC-R555pe-a DENOMINATOR the recorder ran and saw Play's board (the player bar pbar-top on screen with an 8-column board) in both games;
//  TC-R555pe-b no recorded frame inside either game has the page over the screen by more than half a pixel (the largest is printed);
//  TC-R555pe-c in each game the board is painted at one width from its first frame;
//  TC-R555pe-d zero app errors.
// THE ROUTES NOW [batch 18 QA13, jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card-2026-10-01; before QA47 flushes the gallery's ask
// cards]: both games came from the ask card PLY (PLY-2 at 8 s, PLY-3 at 20 s), a card in Kunal's queue. They are two launches now.
//  Game 1, four plies in, is a HARNESS-ONLY state and not a player's route: the gallery's state card k8 (the same _autogame e4 e5 Nf3 Nc6, "Not
//  things I need from you", pinned by gates 15 and 249), with the recorder started before the tap, because the card's game starts on the tap. It
//  stays in the gallery because no player route reaches the transition it measures (B6, batch 17, measured 15 Dec 2026 at 320x568 on the tree
//  before the fix, 4d66198b^'s chess.jsx, trial 12f323cfc2af, and on d837557114f2: a 4-ply game against the computer left for Home and resumed
//  painted one frame at 320 wide, 0 over, on BOTH trees, so a resume route would be green on the defect).
//  Game 2, from a set-up position, is the player's route: the board scan of the position PLY-3 set up, "White moves next", "I am White", Analyze
//  (both sides his), the recorder started on the last scan step, then Bc4 and Nf6 on the board. Its lines were green on the tree before the fix
//  by the card and are a guard, not the lines the breaks redden.
// KNOW ITS LIMIT: headless Chromium; the gallery's route into a game with moves (the job's own); a game started from the setup sheet at move 0
// was measured clean before the fix and is gate 75's.
// CONTROL-RECORD: d7640170 2026-12-08 total=19 red=2 scope=trial:fa7c261f4bad how=(run at 8cabf9de) #555 B2: THE TREE BEFORE (0734614c's chess.jsx, the pre-paint refit for Review only) - TC-R555pe-b and -c red at se for PLY-2 (320 over 28 -> 296 over 4 -> 280); PLY-3 and the other two phones green (width-bound, painted clean before and after). The fix (trial 8c99c9509fd9) 19/0 [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
// CONTROL-RECORD: 4d7cd4a4 2026-12-23 total=19 red=2 scope=trial:c51c6a44b16c how=QA13 (batch 18, B4), the two games moved off the ask card PLY (game 1 by the state card k8, game 2 by the board scan): 4d7cd4a4's chess.jsx with the pairs break gates/pairs/breaks/555-pe-play-not-prefitted.diff (the pre-paint refit covers Review only) - TC-R555pe-b and -c red at se for game 1; game 2 and the other two phones green, as on the card route. Pairs CHECKED at 4d7cd4a4 (3 of 3 breaks CAUGHT at 320x568, 2 FAIL each); the real tree 19/0 (pairs bundle d6e0b4011e7a, trial e85e7579f56f)
const L=require('../lib');
const SC=require('../drive/scan');
const SETUP3='r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';   // the position the gallery's PLY-3 set up
const GEOS=(process.env.CT_G9PE_GEOS||'se,kunal,kunal761').split(',');
const RECF=()=>{window.__gpe=[];const t0=performance.now();let on=true;window.__gpeStop=()=>{on=false;};
  const f=()=>{const root=document.getElementById('root');let bottom=0;
    const walk=(el,depth)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(depth<4)walk(c,depth+1);}};
    if(root)walk(root,0);const over=Math.round((bottom-innerHeight)*10)/10;
    const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const g=gs.sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const w=g?Math.round(g.getBoundingClientRect().width*100)/100:null;
    const pb=document.querySelector('[data-ct="pbar-top"]');const play=!!pb&&pb.getBoundingClientRect().height>0&&w!=null;
    /* QA13 (batch 18): the marker that says which stretch of frames is which. 'card' while the gallery's instruction bar is up (the state card's
       game starts on the tap that raises it); 'pre' while the New Game sheet or a scan step is up (the scanned game starts on the commit that
       takes them down); '' otherwise. It read the bar's PLY-2 / PLY-3 caption while both games came from the PLY ask card. */
    const pre=!!document.querySelector('[data-ct="setup-start"]')||!!document.querySelector('[role="dialog"][aria-label="Check the board"],[role="dialog"][aria-label^="Who moves next"]');
    const step=document.querySelector('[data-ct="rec-cap"]')?'card':(pre?'pre':'');
    const last=window.__gpe[window.__gpe.length-1];if(!last||last.over!==over||last.w!==w||last.play!==play||last.step!==step)window.__gpe.push({t:Math.round(performance.now()-t0),over,w,play,step});
    if(on)requestAnimationFrame(f);};requestAnimationFrame(f);};
L.run(async()=>{
  for(const gn of GEOS){const T=gn+': ';
    // game 1, four plies in: the harness state card k8 (the gallery's _autogame e4 e5 Nf3 Nc6, the job's own route; see the header)
    let rec2=null,err=null;const errs=[];
    {const b=await L.launch({geo:gn,name:'g9pe-'+gn+'-k8',store:{ct_pool:'3'}});await b.open();
     try{await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.page.waitForTimeout(400);
       const c=b.page.locator('button[data-ct="state-card"]').filter({hasText:/^\d+ \u00b7 k8 \u00b7 /}).first();await c.waitFor({state:'visible',timeout:8000});
       await b.page.evaluate(RECF);await c.click();await b.page.waitForTimeout(12000);
       rec2=await b.page.evaluate(()=>{window.__gpeStop();return window.__gpe;});}catch(e){err=String(e.message||e).slice(0,160);}
     errs.push(...b.errs);await b.close();}
    // game 2, from a set-up position: the board scan of the same position PLY-3 set up, both sides his (Analyze), then Bc4 and Nf6 on the board
    let rec3=null;
    {const b=await L.launch({geo:gn,name:'g9pe-'+gn+'-scan',store:{ct_pool:'3'}});await b.open();
     try{await SC.scan(b,{fen:SETUP3});const ck=await SC.check(b);const n=ck?await SC.next(b):'no check screen';
       const a1=await SC.answer(b,'turn','White'),a2=await SC.answer(b,'side','White');
       await b.page.evaluate(RECF);await b.page.waitForTimeout(300);const st=await SC.start(b,'Analyze');
       if(n!=='ok'||a1!=='ok'||a2!=='ok'||st!=='ok')throw new Error('the scan route stopped: next '+n+', turn '+a1+', side '+a2+', start '+st);
       await b.page.waitForTimeout(1500);await b.move('f1','c4',1150);await b.move('g8','f6',1150);await b.page.waitForTimeout(5000);
       rec3=await b.page.evaluate(()=>{window.__gpeStop();return window.__gpe;});}catch(e){err=(err?err+' | ':'')+String(e.message||e).slice(0,160);}
     errs.push(...b.errs);await b.close();}
    // the two games: game 1 from the first frame under the card's bar on which Play's board shows; game 2 the frames on which Play's board shows
    // after the last frame that still had the sheet or a scan step up
    const g2=(()=>{if(!rec2)return [];const a=rec2.findIndex(x=>x.step==='card'&&x.play);return a<0?[]:rec2.slice(a).filter(x=>x.play);})();
    const g3=(()=>{if(!rec3)return [];let a=-1;rec3.forEach((x,i)=>{if(x.step==='pre')a=i;});return a<0?[]:rec3.slice(a+1).filter(x=>x.play);})();
    L.say(!err&&g2.length>0&&g3.length>0,T+'TC-R555pe-a DENOMINATOR the recorder saw Play\'s board in both games ('+g2.length+' and '+g3.length+' changes recorded)',{err,n2:rec2&&rec2.length,n3:rec3&&rec3.length});
    for(const [nm,gm] of [['four plies in (the gallery\'s game)',g2],['from a set-up position (the board scan)',g3]]){
      const overs=gm.filter(x=>x.over>0.5);const peak=gm.length?Math.max(0,...gm.map(x=>x.over)):null;
      L.say(gm.length>0&&overs.length===0,T+'TC-R555pe-b entering the game '+nm+' no frame has the page over the screen (largest over '+peak+'px; '+overs.length+' change(s) over)',overs.slice(0,4));
      const ws=[...new Set(gm.map(x=>x.w))];
      L.say(gm.length>0&&ws.length===1,T+'TC-R555pe-c entering the game '+nm+' the board is painted at one width from its first frame ('+ws.join(' -> ')+')',ws);}
    L.say(errs.length===0,T+'TC-R555pe-d zero app errors',errs.slice(0,3));}
},'330-play-entry-sized-before-first-paint');
