'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; the opponent's replies are scripted by
// the gallery card (_autogame), and what is read is the board's width and the page's overflow, not the engine's numbers.
// gates/regress/330-play-entry-sized-before-first-paint.js - PLAY'S BOARD IS SIZED BEFORE ITS FIRST PAINT: ENTERING A GAME THAT ALREADY HAS
// MOVES NEVER PAINTS A FRAME OF THE PAGE OVER THE SCREEN, AND THE BOARD IS PAINTED AT ONE WIDTH. TC-R555pe-a..d.
//
// WHY [#555 B2; jobs/play-entry-paints-two-frames-before-its-fit-loop-shrinks-the-board-at-320x568-2026-12-01]: the fit loop trims Play's board
// from an animation-frame tick AFTER paint, so entering a game four plies in painted the board too big and the page over the screen: measured at
// #554 per frame at 320x568, 320 over 28 -> 296 over 4 -> 280 over 0, two painted frames, on main as well (it predates #554). The fix is gate
// 304's for Review (chess.jsx, search 'REVIEW'S BOARD IS SIZED BEFORE ITS FIRST PAINT', now also 'AND PLAY'S'): the loop's own step in
// synchronous layout-effect passes on the commit where the Play fit screen turns on.
// WHAT IT READS: the bundle under test, at 320x568 (se), 375x679 (kunal) and kunal761, through the Preview gallery's PLY card (its step PLY-2
// at 8 s enters a game four plies in, _autogame e4 e5 Nf3 Nc6, the job's route; PLY-3 at 20 s enters a set-up position game at move 3): a
// requestAnimationFrame recorder (gate 304's: the page's bottom-most in-flow box under #root, four levels deep, against innerHeight, and the
// widest 8-column board) from 7.5 s to 27 s after the card's tap.
//  TC-R555pe-a DENOMINATOR the recorder ran and saw Play's board (the player bar pbar-top on screen with an 8-column board) in both games;
//  TC-R555pe-b no recorded frame inside either game has the page over the screen by more than half a pixel (the largest is printed);
//  TC-R555pe-c in each game the board is painted at one width from its first frame;
//  TC-R555pe-d zero app errors.
// WHY THE GALLERY CARD STAYS THE ROUTE [QA13, batch 17, B6; jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card-2026-10-01]: that job moves
// gates off dev gallery cards onto the player's route, and this is the one suite gate left on a card that tests a state rather than the gallery.
// It stays, deliberately, because no player route reaches the transition it measures: measured 15 Dec 2026 at 320x568 on the tree before the fix
// (4d66198b^'s chess.jsx, trial 12f323cfc2af) and on the head (d837557114f2), a 4-ply game against the computer left for Home and resumed with
// "Resume your game" painted one frame at 320 wide, 0 over, on BOTH trees (the board was already sized under the Home layer), so a resume route
// would be green on the defect. The card's _autogame switches into Play and plays the moves in, which is the job-of-record's own route.
// KNOW ITS LIMIT: headless Chromium; the gallery's route into a game with moves (the job's own); a game started from the setup sheet at move 0
// was measured clean before the fix and is gate 75's.
// CONTROL-RECORD: d7640170 2026-12-08 total=19 red=2 scope=trial:fa7c261f4bad how=(run at 8cabf9de) #555 B2: THE TREE BEFORE (0734614c's chess.jsx, the pre-paint refit for Review only) - TC-R555pe-b and -c red at se for PLY-2 (320 over 28 -> 296 over 4 -> 280); PLY-3 and the other two phones green (width-bound, painted clean before and after). The fix (trial 8c99c9509fd9) 19/0 [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
const L=require('../lib');
const GEOS=(process.env.CT_G9PE_GEOS||'se,kunal,kunal761').split(',');
const RECF=()=>{window.__gpe=[];const t0=performance.now();let on=true;window.__gpeStop=()=>{on=false;};
  const f=()=>{const root=document.getElementById('root');let bottom=0;
    const walk=(el,depth)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(depth<4)walk(c,depth+1);}};
    if(root)walk(root,0);const over=Math.round((bottom-innerHeight)*10)/10;
    const gs=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));const g=gs.sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
    const w=g?Math.round(g.getBoundingClientRect().width*100)/100:null;
    const pb=document.querySelector('[data-ct="pbar-top"]');const play=!!pb&&pb.getBoundingClientRect().height>0&&w!=null;
    const cap=(document.querySelector('[data-ct="rec-cap"]')||{}).innerText||'';const step=(cap.match(/PLY-\d/)||[''])[0];
    const last=window.__gpe[window.__gpe.length-1];if(!last||last.over!==over||last.w!==w||last.play!==play||last.step!==step)window.__gpe.push({t:Math.round(performance.now()-t0),over,w,play,step});
    if(on)requestAnimationFrame(f);};requestAnimationFrame(f);};
L.run(async()=>{
  for(const gn of GEOS){const T=gn+': ';
    const b=await L.launch({geo:gn,name:'g9pe-'+gn,store:{ct_pool:'3'}});await b.open();
    let rec=null,err=null;
    try{await b.card('PLY',0);const tap=Date.now();await b.page.waitForTimeout(Math.max(0,7500-(Date.now()-tap)));await b.page.evaluate(RECF);
      await b.page.waitForTimeout(19500);rec=await b.page.evaluate(()=>{window.__gpeStop();return window.__gpe;});}catch(e){err=String(e.message||e).slice(0,160);}
    // the two games: from the first frame captioned PLY-2 (resp. PLY-3) on which Play's board shows, to the next step's caption
    const game=(s,nx)=>{if(!rec)return [];const a=rec.findIndex(x=>x.step===s&&x.play);if(a<0)return [];const z=rec.findIndex((x,i)=>i>a&&x.step===nx);return rec.slice(a,z<0?rec.length:z).filter(x=>x.play);};
    const g2=game('PLY-2','PLY-3'),g3=game('PLY-3','PLY-4');
    L.say(!err&&g2.length>0&&g3.length>0,T+'TC-R555pe-a DENOMINATOR the recorder saw Play\'s board in both games ('+g2.length+' and '+g3.length+' changes recorded)',{err,n:rec&&rec.length});
    for(const [nm,gm] of [['four plies in (PLY-2)',g2],['from a set-up position (PLY-3)',g3]]){
      const overs=gm.filter(x=>x.over>0.5);const peak=gm.length?Math.max(0,...gm.map(x=>x.over)):null;
      L.say(gm.length>0&&overs.length===0,T+'TC-R555pe-b entering the game '+nm+' no frame has the page over the screen (largest over '+peak+'px; '+overs.length+' change(s) over)',overs.slice(0,4));
      const ws=[...new Set(gm.map(x=>x.w))];
      L.say(gm.length>0&&ws.length===1,T+'TC-R555pe-c entering the game '+nm+' the board is painted at one width from its first frame ('+ws.join(' -> ')+')',ws);}
    L.say(b.errs.length===0,T+'TC-R555pe-d zero app errors',b.errs.slice(0,3));
    await b.close();}
},'330-play-entry-sized-before-first-paint');
