'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; the computer's reply in block B is whatever the app's
// engine plays, and no assertion here depends on which move it is - only on the number and the side written before it.
// gates/regress/371-play-moves-numbered-from-the-set-up-position.js - PL8, A GAME FROM A SET-UP POSITION IS NUMBERED FROM ITS OWN MOVE.
//
// WHY [batch 17 PL8, seat B6; jobs/a-game-from-a-set-up-position-numbers-its-moves-from-1-2026-12-15, Kunal's phone recording of the #555 Play all
// 16, Recording A 2:40 to 2:48, gallery step PLY-3]: a game set up at move 3 showed its moves as "1. Bc4 Nf6"; they should read "3. Bc4 Nf6",
// as the review after it already does (PLY-4). The fix (chess.jsx, search PL8): fenPlyBase(fen) gives the plies before a set-up position -
// 2*(fullmove-1), plus one when Black is to move, the same count pgnStart gives a review - and the Play move list and the "Last moves" log
// number from it; a game whose first move is Black's starts "N... ".
//
// WHAT IT READS: the bundle under test (CT_APP) at kunal761.
//   TC-PL8-a (node) fenPlyBase read out of chess.jsx (CT_SRC): no FEN 0; '... w KQkq - 2 3' 4; '... b KQkq - 0 1' 1; '... b - - 0 10' 19.
//   TC-PL8-b (browser) THE PLAYER'S ROUTE WITH BLACK TO MOVE: the board scan (drive/scan.js, the picture's reading doubled at the one seam the
//            deployed bridge uses), answered "Black moves next" and "I am White", then Play. The computer moves first, as Black. The move list,
//            found by what it says (the MOVES panel's text, not a hook this build added), reads "1... <its move>" - the defect wrote "1. <move>",
//            a White number in front of a Black move. PRESENCE FIRST: the panel shows exactly one move before the number is read.
//   TC-PL8-c (browser) THE RECORDING'S GAME [batch 18 QA13, jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card-2026-10-01; before
//            QA47 flushes the gallery's cards]: a Pass and Play game from the recording's own position
//            ('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', a game set up at move 3), then Bc4 and Nf6 moved on the
//            board: the move list reads "3. Bc4 Nf6", never "1. Bc4", and the "Last moves" log (role log) reads 3. and 3... in front of the two
//            moves. RE-KEYED batch 18 SC5: it was entered through the board scan, whose doubled answer carried the move's number; no picture can say
//            it (nor did the server's real answer), so the game is the one the app keeps of an unfinished game (gates/drive/kept.js from), opened by
//            Home's row, and a scan of the same position is held to what is true of it: its first move is number 1.
//            This was b.card('PLY',0) waited to its step PLY-3 (_autogame Bc4 Nf6 from the same position, against the dev-only 'demo'
//            opponent). Same position, same two moves, the same three assertions and the same strings; only the way in moved. Measured on one
//            bundle (trial e85e7579f56f): both routes read the list "3. Bc4 Nf6" and the log "3.Bc43…Nf6".
//   TC-PL8-d (browser) REVIEW'S "PLAY FROM HERE" [the lead's ruling, 11:03am EST 15 Dec 2026]: the Opera Game reviewed (drive/review.js), on
//            ply 8 (after 4...Bxf3, White to move at move 5), More, Play from here, Play this position, then 5.Qxf3 tapped: the move list reads
//            "5. Qxf3 ..." - the FEN it hands Play carries the ply's move number (toFEN wrote '0 1', so Play read "1. Qxf3").
//   TC-PL8-e (browser) THE SAME ROW ON THE ANALYSIS BOARD [batch 18, the PL8 remainder]: from ply 8 (White to move at move 5), Analyze,
//            then three moves off the game (5.gxf3 dxe5 6.Qxd8+), More, Play from here: the new game has Black to move at move 6, so
//            6...Kxd8 (the only legal reply) reads "6... Kxd8" in the move list - never "1..." (the old line) and never "5..." (the review ply's
//            number, which the analysed position has left behind). Moves are pinned to the Opera Game, not read back from the app.
//
// CONTROLS: today's bundle 292011995a53 (before the fix) and CT_SRC = the tree before.
// CONTROL-RECORD: 6b9ff921 2026-12-15 total=11 red=6 scope=trial:292011995a53 how=PL8 THE SUBJECT REMOVED: today's bundle (before the fix), CT_SRC the tree before (35781c67's chess.jsx, no fenPlyBase): TC-PL8-a PRECONDITION red (its value line does not run, hence total 11), TC-PL8-b list '1. Nc6' and log '1.Nc6', TC-PL8-c list '1. Bc4 Nf6' and log '1.Bc41...Nf6', TC-PL8-d '1. Qxf3 dxe5' - every number line red; the presence lines green. Fix trial 0277008e35af: 12 lines (11 TC-PL8 + the font pin) all PASS
// CONTROL-RECORD: c7f79a80 2026-12-22 total=14 red=1 scope=trial:227eb940635e how=PL8 remainder: this tree with the old Play-from-here line restored (analysis board hands toFEN, move 1): TC-PL8-e red, the list read '1... Kxd8 2. Nc3'; its precondition and every other line green. Fix trial 4ba6ea9d4e59: 14 PASS 0 FAIL
// CONTROL-RECORD: 2a1961ce 2026-12-23 total=14 red=7 scope=trial:29a4cea7836f how=QA13 (batch 18, B4), TC-PL8-c moved off the gallery's PLY card onto the board scan's Analyze route: 2a1961ce's chess.jsx with the pairs break gates/pairs/breaks/371-play-ignores-the-set-up-move-number.diff (fenPlyBase returns 0): TC-PL8-c red by the new route, the list '1. Bc4 Nf6' and the log '1.Bc41…Nf6', with TC-PL8-a, both -b lines, -d and -e; every PRECONDITION green. The real tree (pairs bundle b0967298327d; trial e85e7579f56f) 14 PASS 0 FAIL, by the old route and the new, every line but the PRECONDITION's wording the same
const L=require('../lib');
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','..');
const SC=require('../drive/scan');
const SETUP3='r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
const AFTER_E4='rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
function helper(){const src=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8').split('\n');
  const i=src.findIndex(l=>/^function fenPlyBase\(/.test(l));if(i<0)return null;return new Function(src[i]+'\nreturn fenPlyBase;')();}
// the move list as painted: the Play screen's moves panel (its data-ct predates this build), the text of its scrolling list only (not the
// heading row, which a scan game turns into its best-moves row), spaces collapsed; null when the list is not painted
const movesText=(b)=>b.page.evaluate(()=>{const ps=[...document.querySelectorAll('[data-ct="moves-panel"]')].filter(e=>e.getBoundingClientRect().height>0);
  for(const p of ps){const sc=p.querySelector('.scroll');if(sc&&sc.getBoundingClientRect().height>0)return (sc.innerText||'').replace(/\s+/g,' ').trim();}return null;});
// open the list when it is not painted: the control row's Moves button (aria-label "Moves"), as his finger would
async function openMoves(b){if(await movesText(b))return;await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>(e.getAttribute('aria-label')||'')==='Moves'&&e.getBoundingClientRect().height>0);if(x)x.click();});await b.settle(500);}
const logText=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[role="log"][aria-label="Last moves"]');return e?(e.textContent||'').replace(/\s+/g,' ').trim():null;});
L.run(async()=>{
  // ── TC-PL8-a ──
  const f=helper();
  L.say(!!f,'TC-PL8-a PRECONDITION chess.jsx declares fenPlyBase');
  if(f){const got=[f(null),f(SETUP3),f(AFTER_E4),f('8/8/4k3/8/8/4K3/8/8 b - - 0 10')];
    L.say(JSON.stringify(got)==='[0,4,1,19]','TC-PL8-a the plies before a set-up position: none 0, move 3 White to move 4, move 1 Black to move 1, move 10 Black to move 19 ('+got.join(', ')+')',got);}
  // ── TC-PL8-b: the scan route, Black to move ──
  {const b=await L.launch({geo:'kunal761',name:'g371-scan',store:{ct_pool:'3'}});await b.open();
   let st=null;try{st=await SC.through(b,{fen:AFTER_E4,turn:'b',side:'w',kind:'Play'});}catch(e){st='threw '+String(e.message||e).slice(0,120);}
   let mv=null;for(let i=0;i<40;i++){const lg0=await logText(b);if(lg0&&/[a-hNBRQKO]/.test(lg0))break;await b.page.waitForTimeout(250);}
   await b.settle(600);await openMoves(b);mv=await movesText(b);const lg=await logText(b);
   const toks=(mv||'').split(' ').filter(x=>x&&!/^\d+\.+$/.test(x));
   L.say(st==='ok'&&toks.length===1,'TC-PL8-b PRECONDITION the scanned position (1.e4 played, Black to move) is in play and the computer has made its one move ('+JSON.stringify(mv)+')',{st,mv});
   L.say(/^1\.\.\.\s*\S+$/.test(mv||''),'TC-PL8-b the move list numbers Black\'s first move "1... '+(toks[0]||'?')+'", not "1. '+(toks[0]||'?')+'" ('+JSON.stringify(mv)+')',mv);
   L.say(/^1…\s*\S+$/.test(lg||''),'TC-PL8-b the "Last moves" log reads the same ("1… '+(toks[0]||'?')+'"; '+JSON.stringify(lg)+')',lg);
   await b.close();}
  // ── TC-PL8-c: the recording's game (set up at move 3, Bc4 Nf6), kept by the app and opened from Home; and the same position from a photo, which starts at 1 ──
  for(const way of ['kept','photo']){const K=require('../drive/kept'),kept=way==='kept';const b=await L.launch({geo:'kunal761',name:'g371-ply3-'+way,store:kept?{ct_pool:'3',[K.KEY]:K.from(SETUP3,{opp:'human',bot:null})}:{ct_pool:'3'}});await b.open();
   let err=null,mv=null,lg=null,st=null;
   try{if(kept){await K.tapRow(b,700);st='ok';}else st=await SC.through(b,{fen:SETUP3,turn:'w',side:'w',kind:'Analyze'});
     if(st==='ok'){await b.move('f1','c4',400);await b.move('g8','f6',400);
       for(let i=0;i<40;i++){await openMoves(b);const m=await movesText(b);if(m&&/Nf6/.test(m))break;await b.page.waitForTimeout(250);}
       await b.page.waitForTimeout(400);mv=await movesText(b);lg=await logText(b);}}catch(e){err=String(e.message||e).slice(0,160);}
   L.say(!err&&/Bc4/.test(mv||'')&&/Nf6/.test(mv||''),'TC-PL8-c PRECONDITION '+(kept?'the kept game (set up at move 3, both sides his)':'the same position from a photo, Analyze')+' shows Bc4 and Nf6 in the move list ('+JSON.stringify(mv)+')',{err,st,mv});
   if(!kept){L.say(/^1\.\s*Bc4\s+Nf6$/.test(mv||'')&&/^1\.\s*Bc4\s*1…\s*Nf6$/.test(lg||''),'TC-PL8-c a photo cannot say the move\'s number, so there the list and the log start at 1 ('+JSON.stringify(mv)+', '+JSON.stringify(lg)+')',{mv,lg});L.say(b.errs.length===0,'TC-PL8-c zero app errors (from a photo)',b.errs.slice(0,3));await b.close();continue;}
   L.say(/^3\.\s*Bc4\s+Nf6$/.test(mv||'')&&!/(^|\s)1\.\s*Bc4/.test(mv||''),'TC-PL8-c the move list reads "3. Bc4 Nf6", numbered from the set-up position\'s move 3 ('+JSON.stringify(mv)+')',mv);
   L.say(/^3\.\s*Bc4\s*3…\s*Nf6$/.test(lg||''),'TC-PL8-c the "Last moves" log reads "3. Bc4 3… Nf6" ('+JSON.stringify(lg)+')',lg);
   L.say(b.errs.length===0,'TC-PL8-c zero app errors',b.errs.slice(0,3));
   await b.close();}
  // ── TC-PL8-d: Review's Play from here, from ply 8 of the Opera Game ──
  {const R=require('../drive/review');const b=await L.launch({geo:'kunal761',name:'g371-pfh',store:{ct_pool:'3'}});await b.open();
   let err=null,mv=null,offered=false;
   try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,8);await b.tapCt('rev-more',500);offered=(await b.texts()).some(x=>/^(Play the computer from here|Play vs Computer)$/.test(x));
     if(offered){await b.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:900});await b.tapText(/^Play this position$/,{wait:1600});
       await b.move('d1','f3',150);for(let i=0;i<40;i++){await openMoves(b);mv=await movesText(b);if(mv&&/Qxf3\s+\S+/.test(mv))break;await b.page.waitForTimeout(250);}await b.settle(400);mv=await movesText(b);}}
   catch(e){err=String(e.message||e).slice(0,160);}
   L.say(!err&&offered&&/Qxf3/.test(mv||''),'TC-PL8-d PRECONDITION from the review at ply 8 (4...Bxf3) Play the computer from here starts a game and 5.Qxf3 is played in it ('+JSON.stringify(mv)+')',{err,offered,mv});
   L.say(/^5\.\s*Qxf3(\s|$)/.test(mv||'')&&!/(^|\s)1\.\s*Qxf3/.test(mv||''),'TC-PL8-d the move list numbers the game continued from the review at move 5: "5. Qxf3", not "1. Qxf3" ('+JSON.stringify(mv)+')',mv);
   await b.close();}
  // ── TC-PL8-e: Play from here on the analysis board, three moves past ply 8 ──
  {const R=require('../drive/review');const b=await L.launch({geo:'kunal761',name:'g371-ana',store:{ct_pool:'3'}});await b.open();
   let err=null,mv=null,offered=false,inAna=false;
   try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,8);await b.tapCt('rev-fab',900);
     await b.move('g2','f3',500);await b.move('d6','e5',500);await b.move('d1','d8',700);
     inAna=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(x=>/Exit analysis/.test(x.textContent||'')&&x.getBoundingClientRect().height>0));
     await b.tapCt('rev-more',500);offered=(await b.texts()).some(x=>/^(Play the computer from here|Play vs Computer)$/.test(x));
     if(offered){await b.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:900});await b.tapText(/^Play this position$/,{wait:1600});
       await b.move('e8','d8',150);for(let i=0;i<40;i++){await openMoves(b);mv=await movesText(b);if(mv&&/Kxd8/.test(mv))break;await b.page.waitForTimeout(250);}await b.settle(400);mv=await movesText(b);}}
   catch(e){err=String(e.message||e).slice(0,160);}
   L.say(!err&&inAna&&offered&&/Kxd8/.test(mv||''),'TC-PL8-e PRECONDITION the analysis board is 3 moves past ply 8 (5.gxf3 dxe5 6.Qxd8+), Play the computer from here starts a game and 6...Kxd8 is played in it ('+JSON.stringify(mv)+')',{err,inAna,offered,mv});
   L.say(/^6\.\.\.\s*Kxd8(\s|$)/.test(mv||''),'TC-PL8-e the move list numbers the game continued from the analysis board at Black\'s move 6: "6... Kxd8" ('+JSON.stringify(mv)+')',mv);
   await b.close();}
  L.done();
},'371-play-moves-numbered-from-the-set-up-position');
