'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: its review card plays a fresh review of a game.
// gates/regress/250-gallery-look-cards-play-to-their-end.js - THE FIVE GALLERY CARDS FOR HIS LOOKS PLAY EVERY CHECK, CAPTIONED, TO THEIR END.
// TC-GL-020..023, US-GL-08.
//
// WHY [#554 B3, batch 15 n26; jobs/set-up-the-jobs-that-wait-on-his-look-as-preview-gallery-cards-2026-11-30]. 35 built jobs wait on his
// look on his phone, and his rule of 16 Nov 2026 is that anything he needs to check is set up in the Preview gallery first, so all he does is
// record. #554 put them on five self-playing cards (chess.jsx, the ask queue SC): LSN (lessons and Tactics), DRL (puzzles and the two
// drills), PLY (play and the look), RVW (a game's review) and LST (the Review list). Each card plays one step per check and the bar at the
// top names the check as it plays (the step id, e.g. 'LSN-3', and its words); the last step reads 'End of card'. A recording he sends is
// only worth anything if every check's caption shows, in order, over the screen that check is about, and the card runs to its end.
//
// WHAT IT READS: the bundle under test (CT_APP), at 375x761 with his insets (kunal761) and 320x568 (se), with the mistakes and brilliant
// drills seeded with three legal cards each (gate 194's positions), so the drill steps have something to open. Each card is tapped on its
// own in the gallery (as he taps one), and the instruction bar ([data-ct="rec-cap"]) is read every 250ms until it goes.
//  TC-GL-020 PRECONDITION the card is in the gallery's ask queue, found by its label '<n> · <ID> · '.
//  TC-GL-021 every step's caption appears, in the card's order, with the words this file pins for it (the words name the check, so a
//            caption that loses its check's name is red here, not only a missing step).
//  TC-GL-022 the card reaches its end: the 'End of card' step shows last and then the bar goes, within the card's hold plus 15 s.
//  TC-GL-023 the screen each step names is the screen on show under its caption: per step, a DOM reading of that screen (the lesson
//            footer, the hint words, the Tactics board, the drill counter and its chooser, the Look and feel sheet, the review strip
//            reading '3. Bc4' for the set-up game, the menu sheet, the review summary, the engine line, the games list ...), true at
//            some sample of the step ('any') or at its last sample ('last', where the step's point is that a thing has gone).
//  TC-GL-024 [QA37, batch 17] LSN-1, LSN-2 and LSN-7 play with no lesson intro sheet ('Got it, play') over the lesson, at any sample.
//  and zero app errors.
// CT_G250_GEOS (default kunal761,se) and CT_G250_CARDS (default all five, comma list of ids) narrow the run; gates/pairs runs PLY and DRL.
// STEPS THAT NEED HIM (turn the phone sideways, Airplane mode) are captioned and pinned here like any other; what he sees then is his.
// CONTROL-RECORD: 1b2b31c6 2026-12-15 total=45 red=6 scope=env:CT_G250_CARDS=LSN,trial:292011995a53 how=QA37 (batch 17, B3), today's bundle (the LSN card's _picker leaving the lesson intro sheet up): TC-GL-024 red on LSN-1, LSN-2 and LSN-7 at 375x761 and 320x568 (the sheet up at 26, 27 and 55 of 26, 27 and 55 samples); the fix (trial 26022b521c6f, chess.jsx 94ea03ccd18f) 45 pass, 0 fail
// CONTROL-RECORD: 083b8c98 2026-12-08 total=39 red=2 scope=env:CT_G250_CARDS=RVW,trial:3bcfdd285290 how=#555 B3, the tree before the RVW-7 caption (a545fd5e's chess.jsx): TC-GL-021 RVW-7 red at 375x761 and 320x568. The fixed bundle reads 39 pass, 0 fail
// CONTROL-RECORD: 2c71be5a 2026-12-01 total=13 red=10 scope=trial:c99ccda23e3f how=#554 B3, THE SUBJECT REMOVED: the five look cards deleted from SC (EXP and AUD already gone) - every card's TC-GL-020 precondition red at kunal761 and 320x568, the font pin and the two zero-errors lines green
// CONTROL-RECORD: c4eeead6 2026-12-10 total=31 red=1 scope=env:CT_G250_CARDS=PLY,trial:b59b50960da5 how=#555 B2, the tree before the PLY-4 step's Start review (the one board height tree, b2913c7a + jobs 2/3/78): TC-GL-023 PLY-4 red at 375x761 - a tall phone draws the move strip above the player bar only off the summary, so the strip the caption names is not on the page while the summary is up (46 samples, none reads 3. Bc4); green at 320x568, where the strip still sat unseen under the summary. The fix (the card's step taps Start review, trial b2a84c1bb728) 31/0
// CONTROL-RECORD: 9674ef81 2026-12-01 total=179 red=4 scope=trial:e434e1e4a9f3 how=#554 item 116 fallout (seat B5), LSN-2 re-keyed to the lesson ⋯ sheet's Copy moves row: the lead head before the fix (50279598 + item 30, the card's step still clicking aria 'Copy moves', which an upright lesson has only inside the closed ⋯ sheet) - TC-GL-021 and TC-GL-023 LSN-2 red at 375x761 and 320x568; the fix 179/0 (trial a74862839544); the tree before item 116 (29daa8c2, trial dbceec659901) on the OLD gate 179/0, so the red was item 116's
// CONTROL-RECORD: 61403b86 2026-12-03 total=179 red=8 scope=trial:47c224e35e5c how=#554 B2 q19 C, the f4cfdbf8 bundle itself, which has no RVW-3 sheet line - TC-GL-023 RVW-3, RVW-4, RVW-5 and RVW-7 red at 375x761 and 320x568; with the RVW card lines (61403b86, trial db2e507cb0a4) 179/0
// CONTROL-RECORD: c8763450 2026-12-09 total=39 red=2 scope=env:CT_G250_CARDS=RVW,trial:b0d2c35a2c44 how=#555 B2, the tree before the RVW-3 caption (its old words 'the sentence under the board says what the moves do') on the new pin: TC-GL-021 RVW-3 red at 375x761 and 320x568; every other RVW line green. The fix (trial 90e35c2cd346) 179/0 in full
// CONTROL-RECORD: a83b72c9 2026-12-16 total=141 red=8 scope=trial:bbb4c82964d0 how=QA44 (batch 17, B2), THE TREE BEFORE: f9a3dcaf's chess.jsx (one Play all button, the 15 Dec PASS steps, DSK/SPD/DSX in the queue, no window.__ctGallery) - red on TC-GL-021 for LSN, DRL, RVW and LST at 375x761 and 320x568 - the flushed steps (LSN-4/6, DRL-1/4, RVW-5, LST-1/4/6) still show, so each card's step list is longer than the one this text pins
// SELECTOR-OPENED: gf-res-win reading=presence B6 batch 17: steps LST-4 and LST-5 check this hook present (and pressed) at those steps of the card's walk
// SELECTOR-OPENED: lesson-sheet-copy reading=presence B6 batch 17: step LSN-2 checks the row's words (Copied) read through this hook
// Real code (#554 B3, 1 Dec 2026): 175/4 on trial b08fb252fab4 before the eight seeded games (LST-4/5: no Filter under seven games), then CT_G250_CARDS=LST 39/0 with them; the earlier trial 0bd74c8dcbc5 read 165/14 (RVW-6 left the line on because the card had switched it on; LST had no games) and both were fixed in the cards and the seed. Resumed seat (after the restart): trial d937e11b581a of 1d779ffe read 107/4 - PLY-4 now analyses by its
// button, the review summary (fixed, zIndex 500) stayed over Home after PLY ended, so RVW and LST could not be opened (TC-GL-020 red, both
// geometries); PLY-5 now leaves the review first (0a1147b6), and trial c341c35fcda5 reads 179/0.
const L=require('../lib');
// ── THE TWO GEOMETRIES ARE WALKED AT ONCE [batch 18 QA3, #557; jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18] ──
// 556g read this gate at 672 s of the suite's 900. Its time is the cards' own length: each plays on the app's timer, once per geometry, one
// geometry after the other. No card is shortened and no step is dropped. Each geometry is walked in its own browser, exactly as before, on a
// stage two wide (gates/drive/stage.js); the second starts 25 s behind the first, so the two never begin the same step in the same second
// (the review card's analysis above all). Lines of the two interleave in the log and each carries its geometry, as before. What changed in
// this file is the geometry loop's first line and the lines after its end; no L.say line is changed, added or removed.
// CT_STAGE_SERIAL=1 walks them one after the other, as it was.
const ST=require('../drive/stage')(L,{width:2});const QA3_BEHIND_MS=25000;
const GEOS=(process.env.CT_G250_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const vis=`const vis=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};`;
const q=(sel)=>`(()=>{${vis}return [...document.querySelectorAll('${sel}')].some(vis);})()`;
// the app's own text, WITHOUT the instruction bar: the bar carries the step's words, and a reading that included them would find the
// check's own caption (PLY-4's '3. Bc4' read itself on the first pairs run, BLIND on the move-one break - the check and the thing
// checked were the same object)
const txt=(re)=>`(()=>{const r=document.getElementById('root');if(!r)return false;const c=document.querySelector('[data-ct="rec-cap"]');const all=r.innerText||'';const cap=c&&r.contains(c)?(c.innerText||''):'';return ${re}.test(cap?all.split(cap).join(' '):all);})()`;
// THE CARDS: id, the label's number, its hold, and per step the words its caption must carry and the reading of its screen.
/* QA39 (batch 17, B6): DRL-2, PLY-5 and RVW-7 - the steps that asked him to turn the phone - moved to card 17 SDW (gate 374), so their rows
   left this list and each card's h is its new length (DRL 56 s, PLY 45 s, RVW 91 s). */
/* RE-KEYED batch 17 QA44: the 15 Dec PASS steps are flushed from the gallery (LSN-4, LSN-6, DRL-1, DRL-4, RVW-5, LST-1, LST-4, LST-6) and from this list;
   the five cards keep their places 2-6 in the upright group (gate 15's pin) */
const CARDS=[
 {id:'LSN',n:2,h:66000,steps:[
  {id:'LSN-1',noIntro:true,w:/footer icons are one size/,chk:q('[data-ct="lesson-footer"]')},
  {id:'LSN-2',noIntro:true,w:/Copy moves from the lesson's ⋯ sheet: its row says Copied/,chk:`(()=>{const e=document.querySelector('[data-ct="lesson-sheet-copy"]');return !!e&&/Copied/i.test(e.innerText||'');})()`},   /* #554 item 116 fallout: re-keyed to the ⋯ sheet's Copy moves row (the chip beside Analyze is gone since Q28); the reading is the row itself, so 'Copy failed' or a tap on nothing reads false */
  {id:'LSN-3',w:/Practice with hints on: the hint words sit inside the note box/,chk:`(()=>{${vis}const e=document.querySelector('[data-ct="lesson-hint-words"]');return vis(e)&&(e.innerText||'').trim().length>3;})()`},
  {id:'LSN-5',w:/Tactics: the Pawn fork card/,chk:q('[data-ct="tactics-board"]')},
  {id:'LSN-7',noIntro:true,w:/Airplane mode ON now: the offline words/,chk:q('[data-ct="lesson-footer"]')},
  {id:'LSN-8',w:/Airplane mode off again\. End of card/,end:true},
 ]},
 {id:'DRL',n:3,h:56000,steps:[
  /* RE-KEYED batch 18 LY24 (jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his A2): 700 tall and over the drill's count is the count row under the
     buttons (drill-count-row), so DRL-3, DRL-5 and DRL-7 read it there first; under 700 tall it is pz-top's top row as before */
  {id:'DRL-3',w:/Practice your mistakes: the hint names this position's idea/,chk:`(()=>{const t=document.querySelector('[data-ct="drill-count-row"]')||document.querySelector('[data-ct="pz-top"]');return !!document.querySelector('[data-ct="drill-counter"]')&&!!t&&/\\b\\d+ of 3\\b/.test(t.innerText||'');})()`},
  {id:'DRL-5',w:/Next: Prev and Next sit clear of the tab bar/,chk:`(()=>{const t=document.querySelector('[data-ct="drill-count-row"]')||document.querySelector('[data-ct="pz-top"]');return !!t&&/\\b2 of 3\\b/.test(t.innerText||'');})()`},
  {id:'DRL-6',w:/Your brilliant moves: the counter opens a chooser/,chk:q('[data-ct="drill-pick"]')},
  {id:'DRL-7',w:/The last number picked: that card is on the board/,chk:`(()=>{const t=document.querySelector('[data-ct="drill-count-row"]')||document.querySelector('[data-ct="pz-top"]');return !!t&&/\\b3 of 3\\b/.test(t.innerText||'')&&!document.querySelector('[data-ct="drill-pick"]');})()`,mode:'last'},
  /* RE-KEYED batch 18, B14, 24 Dec 2026 [LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on picture H; the
     caption was changed with the app in 4c5d50d1]: Show move's words open in the white bubble over the card, its tail at the move, and no more button shows the rest. The pin read 'Show move: the
     explanation, and more shows all of it', the words of before LY26. TC-GL-023 reads what the new caption names: the drill is up AND a white dialog on the screen says 'Play <the move>'
     (it read the drill's counter alone, which is there before Show move is tapped as well). */
  {id:'DRL-8',w:/Show move: the explanation opens in the white bubble over the card, its tail at the move/,chk:`(()=>{${vis}return !!document.querySelector('[data-ct="drill-counter"]')&&[...document.querySelectorAll('[role="dialog"]')].some(e=>vis(e)&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/\\bPlay [KQRBN]?[a-h]?[1-8]?x?[a-h][1-8]/.test(e.textContent||''));})()`},
  {id:'DRL-9',w:/^End of card$/,end:true},
 ]},
 {id:'PLY',n:4,h:45000,steps:[
  {id:'PLY-1',w:/Look and feel: Playful and Classic each show their own icons/,chk:q('[data-ct="look"]')},
  {id:'PLY-2',w:/A game four moves in: the board sits between the two player bars/,chk:q('[data-ct="play-toolbar"],[data-ct="play-ctlrow"]')},
  {id:'PLY-3',w:/A game from a set-up position: 3\. Bc4 Nf6, numbered from move 3/,chk:q('[data-ct="play-toolbar"],[data-ct="play-ctlrow"]')},
  {id:'PLY-4',w:/Analyze it: the review strip reads 3\. Bc4 Nf6, not 1\./,chk:`(()=>[...document.querySelectorAll('[data-ct="strip-row"]')].some(e=>/\\b3\\.\\s*Bc4\\b/.test(e.innerText||'')))()`},
  {id:'PLY-6',w:/^End of card$/,end:true},
 ]},
 {id:'RVW',n:5,h:91000,steps:[
  {id:'RVW-1',w:/While it analyses: the waiting line says what it waits for/,chk:txt('/analy[sz]|engine|Loading/i')},
  {id:'RVW-2',w:/Summary: White and Black over their numbers; Best, Excellent and Good/,chk:q('[data-ct="rev-summary"]')},
  {id:'RVW-3',w:/Move 7: the white bubble, opened by the why chip, says what the moves do/ /* RE-KEYED RV64 (batch 18): was 'the grade sheet'. */ /* #555 B2: re-pinned with the caption (was 'the sentence under the board says what the moves do') */,chk:`(()=>{const e=document.querySelector('[data-ct="rev-why-txt"]');return !!e&&(e.innerText||'').trim().length>8;})()`},
  {id:'RVW-4',w:/Next tapped: one move on, never the star/,chk:q('[data-ct="rev-why-txt"]')},
  {id:'RVW-6',w:/Engine line off, the analysis board, then Exit: the engine line stays off/,chk:`(()=>{${vis}return ![...document.querySelectorAll('[data-ct="rev-engline"]')].some(vis)&&![...document.querySelectorAll('button')].some(b=>(b.innerText||'').trim()==='\\u2715 Exit analysis');})()`,mode:'last'},
  {id:'RVW-8',w:/^End of card$/,end:true},
 ]},
 {id:'LST',n:6,h:60000,steps:[
  {id:'LST-2',w:/A game card: three rows and its depth button/,chk:q('[data-ct="depth-menu"]')},
  {id:'LST-3',w:/Fetch and Analyze game: white words on the deeper blue/,chk:`(()=>!document.querySelector('[data-ct="depth-menu"]')&&!!document.querySelector('[data-ct="paste-analyze"]')&&!!document.querySelector('[data-ct="import-fetch"]'))()` /* RV41 (#557): the step opens Add games, so Fetch and Analyze are there to see */,mode:'last'},
  {id:'LST-5',w:/Won picked: only your wins/,chk:q('[data-ct="gf-res-win"][aria-pressed="true"]')},
  {id:'LST-7',w:/Your newest game: each player's flag beside the name/,chk:`(()=>!document.querySelector('[data-ct="games-section"]')&&!!document.querySelector('[data-ct="rev-summary"],[data-ct="rev-head"],[data-ct="pbar-top"]'))()`},
  {id:'LST-8',w:/^End of card$/,end:true},
 ]},
];
const ONLY=(process.env.CT_G250_CARDS||'').split(',').map(s=>s.trim()).filter(Boolean);
// gate 194's legal drill positions, three of them: black king e8, a white queen on rank 2, the answer is the queen up its file
const SEED=['a','b','c'].map((f,i)=>{const fi='abcdefgh'.indexOf(f);const r2=(fi>0?String(fi):'')+'Q'+(7-fi>0?String(7-fi):'');return {fen:'4k3/8/8/8/8/8/'+r2+'/4K3 w - - 0 1',uci:f+'2'+f+'7'};});
const rows=(label)=>SEED.map((s,i)=>({fen:s.fen,uci:s.uci,label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the king (card '+(i+1)+')',hint:'look up the file (card '+(i+1)+')',wc:label==='Blunder'?{g:'Blunder',drop:25}:undefined}));
// card LST reads his stored games: eight, in gate 215's offline shape (ct_acctgames, nothing fetched); the newest is a short real game so
// its row opens a review
const pg=(w,bl,res,mv)=>['[Event "Game"]','[Date "2026.09.01"]','[White "'+w+'"]','[Black "'+bl+'"]','[Result "'+res+'"]','',mv||''].join('\n');
const GAMES=[{src:'cc',acct:'alpha',white:'alpha',black:'opp1',wr:'win',tc:'blitz',date:1757000003000,pgn:pg('alpha','opp1','1-0','1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0')},
 {src:'cc',acct:'alpha',white:'opp2',black:'alpha',wr:'draw',tc:'rapid',date:1757000002000,pgn:pg('opp2','alpha','1/2-1/2')},
 {src:'cc',acct:'alpha',white:'alpha',black:'opp3',wr:'resigned',tc:'bullet',date:1757000001000,pgn:pg('alpha','opp3','0-1')}];
// the Filter button shows only over more than six games (chess.jsx, gf-toggle: ccGames.length>6), so five more, headers only
for(let i=4;i<=8;i++)GAMES.push({src:'cc',acct:'alpha',white:'alpha',black:'opp'+i,wr:i%2?'win':'draw',tc:'blitz',date:1757000000000-i*1000,pgn:pg('alpha','opp'+i,i%2?'1-0':'1/2-1/2')});
const STORE={ct_pool:'3',ct_mymistakes:rows('Blunder'),ct_mybrilliancies:rows('Brilliant'),ct_bril_reset_v1:'1',ct_bril_lib:'0',
  ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:alpha'],ct_acctgames:{'cc:alpha':GAMES}};
const CAP=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rec-cap"]');if(!e)return null;const d=e.querySelectorAll(':scope > div');
  const head=d.length>=2?(d[d.length-2].innerText||''):'';const body=d.length>=1?(d[d.length-1].innerText||''):'';return {head:head.replace(/\s+/g,' ').trim(),body:body.replace(/\s+/g,' ').trim()};});
(async()=>{
  await L.serve();   // [QA3] the stage is two wide: the bundle's server is started once, before two first launches could each start it
  const walk=async(geo)=>{
    const g=geo==='se'?'320x568':(geo==='kunal761'?'375x761':geo);
    const b=await L.launch(L.geoOpts({geo,name:'g250-'+g,store:STORE}));await b.open();
    for(const C of CARDS){
      if(ONLY.length&&!ONLY.includes(C.id))continue;
      const tag=g+' '+C.id+': ';
      // wait out any previous card's bar, then open the gallery from Home
      await b.page.waitForFunction(()=>!document.querySelector('[data-ct="rec-cap"]'),null,{timeout:30000}).catch(()=>{});
      await b.home();
      let opened=false;try{const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(500);opened=true;}catch(e){}
      const card=b.page.locator('button[data-ct="ask-card"]').filter({hasText:new RegExp('^'+C.n+' \u00b7 '+C.id+' \u00b7 ')});
      const found=opened?await card.count():0;
      L.say(found===1,tag+'TC-GL-020 PRECONDITION the card is in the ask queue as "'+C.n+' \u00b7 '+C.id+' \u00b7 ..." ('+found+' found)',{opened,found});
      if(found!==1){try{await (await b.galleryClose()).click({timeout:2000});}catch(e){}continue;}
      await card.first().click();const t0=Date.now();
      const seen=[];const res={};let gone=false,goneAt=null;
      while(Date.now()-t0<C.h+15000){
        const c=await CAP(b).catch(()=>null);
        if(!c){if(seen.length){gone=true;goneAt=Date.now()-t0;break;}await b.settle(250);continue;}
        const m=/\u00b7\s([A-Z]{3}-\d+)\s\u00b7/.exec(' '+c.head+' ');const sid=m?m[1]:null;
        if(sid&&(!seen.length||seen[seen.length-1].id!==sid))seen.push({id:sid,words:c.body,at:Date.now()-t0});
        const st=sid&&C.steps.find(s=>s.id===sid);
        if(st&&st.chk){const v=await b.page.evaluate(st.chk).catch(()=>false);const r=res[sid]||(res[sid]={any:false,last:false,n:0,intro:0});r.n++;if(v)r.any=true;r.last=!!v;if(st.noIntro&&r.n>1){/* the sheet is closed 60 ms after the step starts, so the step's FIRST sample can still catch it going; every later one must not */const up=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(x=>/^Watch the moves$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>1));if(up)r.intro++;}}
        await b.settle(250);
      }
      const ids=seen.map(s=>s.id);
      const want=C.steps.map(s=>s.id);
      L.say(JSON.stringify(ids)===JSON.stringify(want),tag+'TC-GL-021 every step\'s caption showed, in the card\'s order ('+ids.length+' of '+want.length+': '+ids.join(',')+')',{seen:seen.map(s=>s.id+'@'+s.at)});
      for(const st of C.steps){
        const s=seen.find(x=>x.id===st.id);
        L.say(!!s&&st.w.test(s.words),tag+'TC-GL-021 '+st.id+' is captioned with the words that name its check',{want:String(st.w),got:s?s.words:null});
        if(st.chk){const r=res[st.id];const ok=!!r&&(st.mode==='last'?r.last:r.any);
          L.say(ok,tag+'TC-GL-023 '+st.id+' plays over the screen its caption names ('+(st.mode==='last'?'at its last sample':'at some sample')+', '+(r?r.n:0)+' samples)',{r});}
        if(st.noIntro){const r=res[st.id];L.say(!!r&&r.n>=4&&r.intro===0,tag+'TC-GL-024 [QA37] '+st.id+' plays with no lesson intro sheet (Watch the moves) over the lesson: it was up at '+(r?r.intro:'?')+' of '+(r?r.n-1:0)+' samples after the first (the footer reading above is the denominator: the lesson is on screen)',{r});}
      }
      const last=seen[seen.length-1];const endStep=C.steps.find(s=>s.end);
      L.say(!!last&&last.id===endStep.id&&endStep.w.test(last.words)&&gone,tag+'TC-GL-022 the card reaches its end: "'+(last?last.words:'-')+'" shows last and the bar then goes ('+(goneAt===null?'never':goneAt+'ms')+', hold '+C.h+'ms)',{last,gone,goneAt});
    }
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,g+': zero app errors across the cards',b.errs.slice(0,3));
    await b.close();
  }
  GEOS.forEach((geo,i)=>ST.play(geo,async()=>{if(i&&ST.width>1)await new Promise(r=>setTimeout(r,i*QA3_BEHIND_MS));await walk(geo);}));
  await ST.all();
  L.done();
})().catch(e=>{L.say(false,'gate 250 threw: '+String(e&&e.stack||e).slice(0,400));L.done();});
