'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions DEPEND on that branch: the coach game asks for a hint and the engine's view and is then reviewed.
// gates/regress/170-coach-mode.js - COACH MODE: A GAME AGAINST THE APP'S OWN COMPUTER WITH A TEACHER'S NOTES, HINTS, TAKEBACKS AND THE
// ENGINE'S VIEW ON REQUEST, SAVED WITH ITS NOTES AND OPENED IN REVIEW WITH THEM - AND NOWHERE ELSE.
// US-R164 / TC-R235a..j.
//
// WHY [batch 13; jobs/coach-mode-a-game-against-the-app-with-a-teachers-notes-hints-takebacks-and-the-engine-on-request-2026-11-03;
// Kunal's answer questions/CHESSCOM-GAMES 'Both', 3 Nov 2026]: he wants coaching inside a live game as a training exercise with a
// teacher, and the app's own games are where that wrongs nobody. Nothing of it existed.
// WHAT IT READS: the bundle under test (CT_APP), at 375x761+51,31 (kunal761) and 320x568 (se), AFTER interaction - a coach game is
// started from the New Game sheet, four plies are played, two notes are written, a hint is asked for, the engine's view is opened, a
// move is taken back, two more plies are played, the game is resigned and opened in Review, and then opened again from More > Saved coach games.
// THE BOARD: its rect (left, top, width) is read before the first control is used and after each one; every reading must be the same.
// THE GUARD (TC-R235j): the New Game sheet has no Coach row for Pass & Play or Online; a Pass & Play game started while Coach mode
// is still switched on carries no coach row, no note mark and no engine text; nor does a computer game started with it off.
// HOW A LINE IS FOUND: by what the screen says or by a data-ct the PLAYER'S route reaches; TC-R235g reads the saved game out of the
// phone's own store (ct_coachgames) and TC-R235h/i read the note back off the Review screen, so the store is not its own witness.
// KNOW ITS LIMIT: (1) no LIVE ONLINE game is entered - the harness has no second player; the guard is measured on the Online sheet and
// its sign-in screen, and on a Pass & Play game. The More sheet itself is not rendered for an online game (chess.jsx, the sheet's own
// `opponent!=='online'`), which is read from source and not measured here. (2) The engine's view is checked for SHAPE (an evaluation
// and a legal-looking move) and for WHEN it shows, not for the quality of the move. (3) One opponent (Pip), one colour (White).
// SINCE KUNAL'S DESK ANSWERS OF 19 NOV 2026 (run-questions build__1795066268355-q10, q12, q14; US-R178 / TC-R252a..c):
//  TC-R252a (q10) the Coach mode switch is a full-width row of its own under White and Black (found by their words), and every row of the New
//           game sheet but the developer's build line is on screen at rest with Start game answering a tap - at 320x568 too.
//  TC-R252b (q12) the engine's view is a CARD FLOATING OVER THE BOARD: the element painting its words (found by the words, not by the hook) sits
//           in an absolute box inside the board's rect, outside the board grid and outside the status slot; the status line carries no engine
//           text; nothing on the page moves (the top row, both player bars, the board and the moves box, to 0.1px). TC-R235e reads the card now.
//  TC-R252c (q14) saved coach games follow the account: block (k), kunal761 only, two stubbed devices on one in-memory account (gate 145's
//           method; nothing reaches Firebase) - device 1 backs its game up with the note, device 2 keeps its own and takes the account's, lists
//           both under More > Saved coach games with no reload, opens device 1's game in Review with its note, and backs both up.
// CT_G170_GEO=kunal761|se runs one geometry. CT_G170_SYNC=0 leaves block (k) out (a diagnosis aid only).
// CONTROL-RECORD: 89c4ccf6 2026-11-19 total=93 red=6 scope=trial:fcfab98b3d3e how=batch 13 pair break guard-dropped: coachLive and Start stop asking who the opponent is - a Pass & Play game started with the switch on has the Note row and the Engine's view and is saved as a coach game; three TC-R235j lines red at each size; the real tree 52eb63c4578a 93/0
// CONTROL-RECORD: 89c4ccf6 2026-11-19 total=93 red=12 scope=trial:10c720ac3262 how=batch 13 pair break notes-not-saved: playedPgn is handed no notes - TC-R235g (the store's PGN has no comment), three TC-R235h lines and two TC-R235i lines red at each size
// CONTROL-RECORD: 89c4ccf6 2026-11-19 total=93 red=6 scope=trial:feb9f9a9dab0 how=batch 13 pair break engine-unasked: an effect runs coachEngine on every position where it is the player's move - the TC-R235e precondition, the hint line and the after-takeback line red at each size ('Engine: +1.0. Best move: e5.' with nothing asked)
// CONTROL-RECORD: 89c4ccf6 2026-11-19 total=93 red=2 scope=trial:f3d19b8e5d4d how=batch 13 control note-sheet-in-flow (gates/pairs/breaks/coach-note-sheet-in-flow.diff, not in the pair): the note sheet's backdrop is laid out in the page instead of fixed - TC-R235c 'the board has not moved under the note sheet' red at both sizes (192 wide where it was 375 and 298)
// CONTROL-RECORD: c6c3fda9 2026-11-20 total=109 red=2 scope=trial:9702367f94d4 how=batch 13 pair break row-beside-the-colours (q10 undone: Coach mode a third button beside White and Black), run by the grading machine at c6c3fda9 when these lines read TC-R249 (renumbered TC-R252 at b79e8447, no other change): TC-R252a 'a full-width row of its own' red at both sizes (row 243.3..363 against 12..363 at 375; 206.7..308 against 12..308 at 320); the real tree 68367e38e97d 109/0
// CONTROL-RECORD: c6c3fda9 2026-11-20 total=109 red=3 scope=trial:73a2222f80a5 how=batch 13 pair break engine-in-the-status-line (q12 undone: the engine's words in the status slot, no card): TC-R252b 'on a card floating over the board' red at both sizes (the words found 255x20 at 60,14 INSIDE the status slot) and TC-R235e 'not cut' red at 320 (213 wide in 200)
// CONTROL-RECORD: c6c3fda9 2026-11-20 total=109 red=5 scope=trial:0649bb173e0c how=batch 13 pair break games-not-synced (q14 undone: ct_coachgames out of SYNC_KEYS): all five TC-R252c lines red at kunal761 (device 1 backs up 0 games; device 2 holds and lists 1; no 0-1 row to open; its backup carries 0); block (k) runs at kunal761 only, so se reads nothing for it by design
// CONTROL-RECORD: 1202ea10 2026-11-20 total=109 red=9 scope=trial:0c76fe88f75a how=batch 13, the tree before Kunal's q10/q12/q14 (beb7d657's chess.jsx, built as a trial): TC-R252a 'row of its own' red at both sizes (the switch 251.3..363 beside White and Black at 375), TC-R252b red at both sizes (the engine's words INSIDE the status slot), all five TC-R252c lines red (no coach game reaches the account); its sheet fits 320x568 (TC-R252a usable stays green there, named, not credited); the real tree 27c5fcac6c76 109/0 (the pair's real try at 1202ea10)
// CONTROL-RECORD: 1202ea10 2026-11-20 total=52 red=1 scope=trial:7ff4dbc8b825 how=batch 13 control gates/pairs/breaks/coach-sheet-not-tightened.diff (not in the pair; _tight forced false), CT_G170_GEO=se CT_G170_SYNC=0: TC-R252a 'the New game sheet is usable at 568 tall' red (the summary line under Start game ends at 576); at 375x761 the tightening does not apply, so the control is run at 320x568 only
// CONTROL-RECORD: 1202ea10 2026-11-20 total=103 red=7 scope=trial:e7db6ce01664 how=batch 13 control gates/pairs/breaks/coach-engine-card-in-flow.diff (not in the pair; the card laid out in the board's row instead of absolute), CT_G170_SYNC=0: TC-R252b 'floating over the board', 'on top' (kunal761) and 'nothing jumps', and TC-R235e 'the board has not moved' red (the board pushed to x 179.5 at 375, 161 at 320)
// CONTROL-RECORD: 34d8f671 2026-11-21 total=109 red=2 scope=trial:2c12447bd1ed how=batch 13, the re-key for playFit (at 320x568 the move list of a game against the computer is a sheet behind Moves, his q29): a broken build with the noted move's underline removed (chess.jsx, the move list's textDecoration underline dotted -> none) - TC-R235c 'exactly those two moves are underlined' red at kunal761 and at se, so the se line still sees the defect through the opened sheet; the gate as it was before this re-key read 107/2 on the landing head's trial d13ddd35cf00 (both se TC-R235c lines: the list read and tapped while its sheet was closed), and the re-keyed gate reads 109/0 there. The form-before/form-after control on 54754943 would not be honest: before playFit there is no sheet and the re-keyed gate taps nothing extra, so it reads the same as the old one
// CONTROL-RECORD: d76455f2 2026-12-03 total=111 red=11 scope=trial:7deb03cef163 how=#554 B2 q19 C, the grade sheet drawn empty (f4cfdbf8's chess.jsx with {_gradeEls(true)} removed from rev-grade-sheet, built as trial #990) - TC-R235h (note, moves 2 and 3), TC-R235i and TC-R252c red at kunal761 and se (the explanation null); the re-key 111/0 on 47c224e35e5c
// CONTROL-RECORD: 302b7301 2026-12-08 total=117 red=2 scope=trial:3bcfdd285290 how=#555 B3, the tree before the dot (a545fd5e's chess.jsx, no rev-why-dot): TC-R235h 'move 1 has his coach note, so the why chip carries one small dot' red at kunal761 and se (dots 0); moves 2 and 3 pass there, as they must. The fixed bundle 308ee741761b reads 117 pass, 0 fail
// CONTROL-RECORD: a3885605 2026-12-08 total=121 red=2 scope=trial:743a91a7c9b1 how=(the whole gate, all three geometries; run at 0d495a69, the commit that adds the sideways block) #555 B3, a mutant: chess.jsx line 15226's why chip guard `revStream&&!anaMode` made `inReview&&!anaMode`, so the chip and its dot are drawn sideways where the tree draws none: TC-R235h 'move 1 ... no why chip and so no dot' red (1 chips, 1 dots) and 'move 2 ... no dot' red (1 chip); the precondition and the zero-errors line pass there. The fixed trial bundle 2147353bb3ea reads 121 pass, 0 fail in the whole gate (117 before + 4); the mutant reads 119 pass, 2 fail
// CONTROL-RECORD: 0b642105 2026-12-26 total=62 red=1 scope=env:CT_G170_GEO=kunal761,trial:27dd39de0773 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/a-dot-on-the-why-chip-at-a-move-with-his-coach-note-2026-12-04--555.json, break dot-never-drawn: the dot is never painted, so his note is not signalled at move 1 - red: TC-R235h; each of them passes on the code as it stands (121 of 121 in the checks' own run, q)
// SELECTOR-OPENED: rev-why-dot reading=presence B6 batch 17: the h block needs exactly one dot read through this hook on move 1 (dots===1); the no-dot reads sit behind that presence
// THE TREE WITH THE SUBJECT REMOVED (a9bdace0's own app.js dd8b009fc3f8, before coach mode): 2 pass, 8 fail and the harness throws at the first
// missing control (the note text box) - red, but for a missing control and not for a wrong one, which is why the four one-change breaks above
// are the controls and this is only the record that the set does not pass with its subject gone.
const L=require('../lib');
const gsOpen=async(RV_,b)=>{const up=await RV_.gradeSheet(b,true);const q19=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-compact"][data-q19="1"]'));return q19?!!up:'n/a';};   /* #554 q19 C (65bdd101): opens the grade sheet; true or false where q19 C applies, 'n/a' where it does not */
const P=require('../drive/play');
const R=require('../drive/review');
const near=(a,b)=>!!a&&!!b&&Math.abs(a.x-b.x)<=0.5&&Math.abs(a.y-b.y)<=0.5&&Math.abs(a.w-b.w)<=0.5;
const br=(r)=>r?(Math.round(r.w*10)/10+' at '+Math.round(r.x*10)/10+','+Math.round(r.y*10)/10):'none';
const has=(b,sel)=>b.page.evaluate((s)=>{const e=document.querySelector(s);if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1;},sel);
const count=(b,sel)=>b.page.evaluate((s)=>document.querySelectorAll(s).length,sel);
const tap=async(b,sel,wait)=>{const ok=await b.page.evaluate((s)=>{const e=document.querySelector(s);if(!e||e.disabled)return false;e.scrollIntoView({block:'center',inline:'center'});return true;},sel);
  if(!ok)return false;await b.settle(120);const box=await b.page.locator(sel).first().boundingBox();if(!box)return false;await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.settle(wait==null?450:wait);return true;};
const hintSquares=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const out=[];[...g.children].slice(0,64).forEach((sq,i)=>{if([...sq.querySelectorAll('div')].some(d=>/rgba\(255, ?200, ?30/.test(d.style.background||'')))out.push('abcdefgh'[i%8]+(8-Math.floor(i/8)));});return out.sort();});
const slot=async(b)=>((await P.status(b)).txt||'');
const fit=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-opening"]');if(!e)return null;const r=e.getBoundingClientRect();return {sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight,l:r.left,r:r.right,vw:innerWidth};});
// batch 13 q12: the engine's view, found by its words: the smallest painted element whose text is the engine's line, and the box it floats in
const engCard=(b)=>b.page.evaluate(()=>{const re=/^(Engine: |Engine is looking|The chess engine did not start)/;const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
  const cand=[...document.querySelectorAll('body *')].filter(e=>!['SCRIPT','STYLE'].includes(e.tagName)&&vis(e)&&re.test((e.innerText||'').trim())&&![...e.children].some(c=>vis(c)&&re.test((c.innerText||'').trim())));
  if(!cand.length)return null;const e=cand[0];const txt=(e.innerText||'').replace(/\s+/g,' ').trim();
  let box=e;while(box&&box!==document.body&&!/absolute|fixed/.test(getComputedStyle(box).position))box=box.parentElement;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const br=g?g.getBoundingClientRect():null;const cr=(box&&box!==document.body?box:e).getBoundingClientRect();
  const over=!!br&&cr.left>=br.left-0.5&&cr.right<=br.right+0.5&&cr.top>=br.top-0.5&&cr.bottom<=br.bottom+0.5&&!(g&&g.contains(box));
  const h=document.elementFromPoint(cr.left+cr.width/2,cr.top+cr.height/2);const hb=box&&box!==document.body?box:e;
  const r=(q)=>Math.round(q.width)+'x'+Math.round(q.height)+' at '+Math.round(q.left)+','+Math.round(q.top);
  return {txt,floats:!!box&&box!==document.body,pos:box&&box!==document.body?getComputedStyle(box).position:'in flow',over,inSlot:!!e.closest('[data-ct="play-opening"],[data-ct="board-chrome"]'),
    box:r(cr),board:br?r(br):null,hit:!!h&&(h===hb||hb.contains(h)),hitWho:h?(h.getAttribute('data-ct')||h.tagName):'none',sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight};});
// the boxes of the coach game screen that must not move when the card comes (q12: nothing on the page jumps)
const layout=(b)=>b.page.evaluate(()=>{const out={};const R=(e)=>{const q=e.getBoundingClientRect();return [Math.round(q.left*10)/10,Math.round(q.top*10)/10,Math.round(q.width*10)/10,Math.round(q.height*10)/10];};
  for(const k of ['board-chrome','pbar-top','pbar-bottom']){const e=document.querySelector('[data-ct="'+k+'"]');if(e)out[k]=R(e);}
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(g)out.board=R(g);
  const m=document.querySelector('[data-coach-ply="1"]');const p=m&&m.parentElement&&m.parentElement.parentElement;if(p)out.moves=R(p);   // the box holding every move of the list (each move sits in its own numbered span)
  return out;});
const saved=(b)=>b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_coachgames')||'[]');}catch(e){return null;}});
const more=async(b)=>{await P.tapBtn(b,/^More$/,450);};
const coachRows=(b)=>b.page.evaluate(()=>({sheet:!!document.querySelector('[data-ct="more-sheet"]'),note:!!document.querySelector('[data-ct="more-coach-note"]'),eng:!!document.querySelector('[data-ct="more-coach-engine"]'),tb:!!document.querySelector('[data-ct="more-takeback"]')}));
const NOTE1='Good first move, it takes the centre',NOTE3='Develop the knight before the bishop';
const ENG=/^Engine: (?:[+-]\d+\.\d|-?M\d+)\. Best move: (?:O-O(?:-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)[+#]?\.$/;
// batch 13 q14: the stubbed account, as gate 145 does it (nothing reaches Firebase)
function mergeInto(doc,sv){for(const d of sv){for(const k of Object.keys(d)){if(k==='ctProgress'){doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);}else doc[k]=d[k];}}return doc;}
const signIn=(b,doc,uid)=>b.page.evaluate(([doc,uid])=>{const C=window.CTCloud;window.__saved=[];C._load=()=>Promise.resolve(doc?JSON.parse(JSON.stringify(doc)):null);C._save=(d)=>{window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};
  C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:uid||'gate-uid',name:'Gate',email:'gate@example.test',photo:null});},[doc,uid]);
const saves=(b)=>b.page.evaluate(()=>window.__saved||[]);
const lastProg=(sv)=>{for(let i=sv.length-1;i>=0;i--)if(sv[i]&&sv[i].ctProgress)return sv[i].ctProgress;return null;};
const J=(x)=>{try{return JSON.parse(x);}catch(e){return null;}};
const ONLY_K=process.env.CT_G170_SYNC;   // '0' leaves block (k) out (a diagnosis aid only; the suite and the pair run it)
const SIDE='w761h375';   // #555 B3: the sideways line (block l) - the Review screen there has no why chip, so its dot has nowhere to be
const GEOS=(process.env.CT_G170_GEO?[process.env.CT_G170_GEO]:['kunal761','se']).filter(g=>g!==SIDE);
const DO_SIDE=!process.env.CT_G170_GEO||process.env.CT_G170_GEO===SIDE;
L.run(async()=>{
  for(const geo of GEOS){
    const T=(id)=>geo+' TC-R235'+id+' ';const T2=(id)=>geo+' TC-R252'+id+' ';
    const b=await L.launch(L.geoOpts({geo,name:'coach170-'+geo,store:{ct_pool:'3'}}));await b.open();
    // ── a. the New Game sheet: Coach mode is chosen with the level, on the Computer's sheet ─────────────────────────────────────────
    await P.states['setup'](b);await b.settle(300);
    const sw0=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-coach"]');if(!e)return null;const r=e.getBoundingClientRect();return {on:e.getAttribute('aria-checked'),txt:(e.innerText||'').replace(/\s+/g,' ').trim(),h:Math.round(r.height*10)/10,w:Math.round(r.width*10)/10,l:r.left,r:r.right,vw:innerWidth,fit:e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1&&[...e.children].every(c=>{const q=c.getBoundingClientRect();return q.left>=r.left-0.5&&q.right<=r.right+0.5;})};});
    L.say(!!sw0&&sw0.on==='false'&&/Coach mode/.test(sw0.txt)&&/Off$/.test(sw0.txt),T('a')+'the Computer sheet offers Coach mode, off until it is chosen ("'+(sw0&&sw0.txt)+'")',sw0);
    L.say(!!sw0&&sw0.h>=44&&sw0.w>=44&&sw0.l>=0&&sw0.r<=sw0.vw+0.5&&sw0.fit,T('a')+'and the button is a full tap target inside the screen, its two lines whole ('+(sw0&&sw0.w)+'x'+(sw0&&sw0.h)+')',sw0);
    // batch 13 q10 (Kunal, Desk 19 Nov): Coach mode on a FULL-WIDTH ROW OF ITS OWN under White and Black. White and Black are found by their words.
    const rw=await b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="setup-sheet"]');const e=document.querySelector('[data-ct="setup-coach"]');if(!sh||!e)return null;
      const bs=[...sh.querySelectorAll('button')].filter(x=>/^(White|Black)$/.test((x.innerText||'').trim()));if(bs.length!==2)return {n:bs.length};
      const w=bs[0].getBoundingClientRect(),k=bs[1].getBoundingClientRect(),c=e.getBoundingClientRect();
      return {n:2,rowL:Math.round(w.left*10)/10,rowR:Math.round(k.right*10)/10,rowB:Math.round(Math.max(w.bottom,k.bottom)*10)/10,cL:Math.round(c.left*10)/10,cR:Math.round(c.right*10)/10,cT:Math.round(c.top*10)/10,cH:Math.round(c.height*10)/10,same:Math.abs(w.top-k.top)<1};});
    L.say(!!rw&&rw.n===2&&rw.same&&Math.abs(rw.cL-rw.rowL)<=1&&Math.abs(rw.cR-rw.rowR)<=1&&rw.cT>=rw.rowB-0.5&&rw.cH>=44,T2('a')+'Coach mode is a full-width row of its own under White and Black (row '+(rw&&rw.cL)+'..'+(rw&&rw.cR)+' at y '+(rw&&rw.cT)+', '+(rw&&rw.cH)+' high; White and Black '+(rw&&rw.rowL)+'..'+(rw&&rw.rowR)+', ending at y '+(rw&&rw.rowB)+')',rw);
    // and the sheet is still usable at this size: every row of it is on screen at rest (the developer's build line aside), Start game answers a tap
    const fitA=await b.page.evaluate(()=>{const sh=document.querySelector('[data-ct="setup-sheet"]');if(!sh)return null;const vh=innerHeight;
      const rows=[...sh.children].filter(c=>c.getAttribute('data-ct')!=='setup-build'&&c.getBoundingClientRect().height>0);const last=rows[rows.length-1];
      const off=rows.filter(c=>c.getBoundingClientRect().bottom>vh+0.5).map(c=>(c.innerText||'').replace(/\s+/g,' ').trim().slice(0,30)+' '+Math.round(c.getBoundingClientRect().bottom));
      const st=document.querySelector('[data-ct="setup-start"]');const q=st?st.getBoundingClientRect():null;const h=q?document.elementFromPoint(q.left+q.width/2,q.top+q.height/2):null;
      return {vh,rows:rows.length,lastB:last?Math.round(last.getBoundingClientRect().bottom*10)/10:null,off,startHit:!!h&&(h===st||st.contains(h)),scrollTop:sh.parentElement.scrollTop};});
    L.say(!!fitA&&fitA.rows>=6&&fitA.off.length===0&&fitA.startHit&&fitA.scrollTop===0,T2('a')+'the New game sheet is usable at '+(fitA&&fitA.vh)+' tall with the row: all '+(fitA&&fitA.rows)+' rows on screen at rest (the last ends at '+(fitA&&fitA.lastB)+(fitA&&fitA.off.length?'; OFF SCREEN: '+fitA.off.join(', '):'')+') and Start game answers a tap',fitA);
    await tap(b,'[data-ct="setup-coach"]',300);
    const sw1=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-coach"]');return e?{on:e.getAttribute('aria-checked'),txt:(e.innerText||'').replace(/\s+/g,' ').trim()}:null;});
    L.say(!!sw1&&sw1.on==='true'&&/On$/.test(sw1.txt),T('a')+'one tap switches it on ("'+(sw1&&sw1.txt)+'")',sw1);
    await P.pickBot(b,'Pip');await P.tapStart(b,900);await P.ensureMovesShown(b);
    // ── b. the game is a coach game: four plies, then the More sheet carries the two coach rows ─────────────────────────────────────
    await b.move('e2','e4',0);await P.waitPlies(b,2);await b.settle(500);await b.move('g1','f3',0);await P.waitPlies(b,4);await b.settle(700);
    const B0=await b.board();
    const pre=await b.page.evaluate(()=>({sheet:!!document.querySelector('[data-ct="coach-note-sheet"]'),marks:document.querySelectorAll('[data-coach-ply][data-note="1"]').length,plies:document.querySelectorAll('[data-coach-ply]').length}));
    L.say(!!B0&&B0.w>200&&!pre.sheet&&pre.marks===0&&pre.plies===4,T('b')+'PRECONDITION four plies are on the board, the board is measured ('+br(B0)+'), and no note or note sheet exists yet',{B0,pre});
    await more(b);const rows=await coachRows(b);
    L.say(rows.sheet&&rows.note&&rows.eng&&rows.tb,T('b')+'the More sheet of a coach game carries Note on a move and Engine\'s view, beside Takeback',rows);
    // ── c. notes: on any move already played ────────────────────────────────────────────────────────────────────────────────────────
    await tap(b,'[data-ct="more-coach-note"]',500);
    const sh=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="coach-note-sheet"]');if(!s)return null;const r=s.getBoundingClientRect();const t=document.querySelector('[data-ct="coach-note-text"]');const tr=t?t.getBoundingClientRect():null;
      return {chips:s.querySelectorAll('[data-ply]').length,on:(s.querySelector('[data-on="1"]')||{getAttribute(){return null;}}).getAttribute('data-ply'),l:r.left,r:r.right,b:r.bottom,vw:innerWidth,vh:innerHeight,box:tr?{t:tr.top,b:tr.bottom,h:tr.height}:null};});
    L.say(!!sh&&sh.chips===4&&sh.on==='4'&&!!sh.box,T('c')+'Note on a move opens a sheet with every move played (4) and a text box, on the last move',sh);
    L.say(!!sh&&sh.l>=-0.5&&sh.r<=sh.vw+0.5&&sh.b<=sh.vh*0.6&&!!sh.box&&sh.box.b<=sh.vh*0.5,T('c')+'the sheet hangs from the top of the screen, its text box in the top half where a keyboard cannot cover it (box bottom '+(sh&&sh.box&&Math.round(sh.box.b))+' of '+(sh&&sh.vh)+')',sh);
    const Bc1=await b.board();L.say(near(B0,Bc1),T('c')+'the board has not moved under the note sheet ('+br(Bc1)+' against '+br(B0)+')',{B0,Bc1});
    await tap(b,'[data-ct="coach-note-sheet"] [data-ply="1"]',300);await b.page.locator('[data-ct="coach-note-text"]').fill(NOTE1);await b.settle(150);await tap(b,'[data-ct="coach-note-save"]',450);
    await more(b);await tap(b,'[data-ct="more-coach-note"]',500);await tap(b,'[data-ct="coach-note-sheet"] [data-ply="3"]',300);await b.page.locator('[data-ct="coach-note-text"]').fill(NOTE3);await b.settle(150);await tap(b,'[data-ct="coach-note-save"]',450);
    /* batch 13 (jobs/short-upright-boards-sized-to-height-2026-11-12, his q29): on 320x568 a game against the computer keeps its move list
       behind the Moves button, as a sheet that starts closed (gates/drive/play.js movesSheet), so the list is opened before it is read and
       tapped, and closed again after; elsewhere the list is in the column and nothing is tapped. */
    const listSheet=await P.movesSheet(b);if(listSheet)await P.tapBtn(b,/^Moves$/,500);
    const mk=await b.page.evaluate(()=>({sheet:!!document.querySelector('[data-ct="coach-note-sheet"]'),marked:[...document.querySelectorAll('[data-coach-ply][data-note="1"]')].map(e=>e.getAttribute('data-coach-ply')+':'+(e.innerText||'').trim()+':'+getComputedStyle(e).textDecorationLine)}));
    L.say(!mk.sheet&&mk.marked.join(' ')==='1:e4:underline 3:Nf3:underline',T('c')+'a note is saved on move 1 and on move 3, the sheet closes, and exactly those two moves are underlined in the list ('+mk.marked.join(' ')+')',mk);
    const Bc2=await b.board();L.say(near(B0,Bc2),T('c')+'the board has not moved after the notes were saved ('+br(Bc2)+')',{B0,Bc2});
    await tap(b,'[data-coach-ply="3"]',500);
    const back=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="coach-note-text"]');const s=document.querySelector('[data-ct="coach-note-sheet"]');return {v:t?t.value:null,on:s&&s.querySelector('[data-on="1"]')?s.querySelector('[data-on="1"]').getAttribute('data-ply'):null,del:!!document.querySelector('[data-ct="coach-note-delete"]')};});
    L.say(back.v===NOTE3&&back.on==='3'&&back.del,T('c')+'tapping the move in the list opens ITS note for editing, with the words that were saved ("'+back.v+'")',back);
    await tap(b,'[data-ct="coach-note-cancel"]',400);
    if(listSheet&&await P.movesShown(b))await P.tapBtn(b,/^Moves$/,500);
    // ── e (first half). the engine's view is NOT there until it is asked for ────────────────────────────────────────────────────────
    const s0=await slot(b);const h0=await hintSquares(b);
    L.say(!/^Engine/.test(s0)&&Array.isArray(h0)&&h0.length===0,T('e')+'PRECONDITION before anything is asked the status line carries no engine text and no square is lit ("'+s0+'")',{s0,h0});
    // ── d. a hint ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    await P.tapBtn(b,/^Hint$/,200);let hs=null;for(let i=0;i<24;i++){await b.settle(250);hs=await hintSquares(b);if(hs&&hs.length)break;}
    L.say(!!hs&&hs.length===2,T('d')+'Hint lights a move ('+(hs&&hs.join('-'))+')',hs);
    const Bd=await b.board();L.say(near(B0,Bd),T('d')+'the board has not moved for the hint ('+br(Bd)+')',{B0,Bd});
    const s1=await slot(b);L.say(!/^Engine/.test(s1),T('e')+'and a hint does not bring the engine\'s view with it ("'+s1+'")',{s1});
    // ── e. the engine's view, on request ────────────────────────────────────────────────────────────────────────────────────────────
    const lay0=await layout(b);
    await more(b);await tap(b,'[data-ct="more-coach-engine"]',300);let ec=null;for(let i=0;i<60;i++){await b.settle(250);ec=await engCard(b);if(ec&&ENG.test(ec.txt))break;}
    const et=ec?ec.txt:'';
    L.say(ENG.test(et),T('e')+'Engine\'s view shows the evaluation and the best move, when it is asked for ("'+et+'")',{et});
    // batch 13 q12 (Kunal, Desk 19 Nov): it is a CARD FLOATING OVER THE BOARD, not the status line. The card is found by WHAT IT SAYS (the
    // smallest element painting the engine's words) and its floating box is the nearest absolute or fixed ancestor - not by the hook q12 added.
    const s3=await slot(b);
    L.say(!!ec&&ec.floats&&ec.over&&!ec.inSlot&&!/^Engine/.test(s3),T2('b')+'the engine\'s words are on a card floating over the board ('+(ec?ec.box+' on the board '+ec.board+', '+ec.pos+(ec.inSlot?', INSIDE the status slot':''):'no element paints them')+'), and the status line does not carry them ("'+s3+'")',ec);
    L.say(!!ec&&ec.hit,T2('b')+'the card is on top where it is painted: its centre answers a tap with the card ('+(ec&&ec.hitWho)+')',ec);
    L.say(!!ec&&ec.sw<=ec.cw+1&&ec.sh<=ec.ch+1,T('e')+'the whole of the engine\'s words is painted on the card - not cut ('+(ec&&ec.sw)+'x'+(ec&&ec.sh)+' in '+(ec&&ec.cw)+'x'+(ec&&ec.ch)+')',ec);
    const Be=await b.board();L.say(near(B0,Be),T('e')+'the board has not moved for the engine\'s view ('+br(Be)+')',{B0,Be});
    const lay1=await layout(b);const moved=Object.keys(lay0).filter(k=>JSON.stringify(lay0[k])!==JSON.stringify(lay1[k]));
    L.say(Object.keys(lay0).length>=4&&moved.length===0,T2('b')+'nothing on the page jumps when the card comes: the top row, both player bars, the board and the moves box are where they were ('+(moved.length?'MOVED: '+moved.map(k=>k+' '+JSON.stringify(lay0[k])+' -> '+JSON.stringify(lay1[k])).join('; '):Object.keys(lay0).length+' boxes unmoved')+')',{lay0,lay1});
    const mo=await b.page.evaluate(()=>!!document.querySelector('[data-ct="more-sheet"]'));L.say(!mo,T('e')+'and the More sheet has closed, so the view is over the game and not over a sheet',{mo});
    // ── f. a takeback ───────────────────────────────────────────────────────────────────────────────────────────────────────────────
    await more(b);await tap(b,'[data-ct="more-takeback"]',700);
    const tk=await b.page.evaluate(()=>({plies:document.querySelectorAll('[data-coach-ply]').length,marked:[...document.querySelectorAll('[data-coach-ply][data-note="1"]')].map(e=>e.getAttribute('data-coach-ply')).join(',')}));
    L.say(tk.plies===2,T('f')+'Takeback gives back the last move and its reply (2 plies left of 4)',tk);
    L.say(tk.marked==='1',T('f')+'the note on the move that was taken back went with it; the note on move 1 stays (marked: '+tk.marked+')',tk);
    const Bf=await b.board();L.say(near(B0,Bf),T('f')+'the board has not moved for the takeback ('+br(Bf)+')',{B0,Bf});
    const s2=await slot(b);const ec2=await engCard(b);L.say(!/^Engine/.test(s2)&&!ec2,T('e')+'the engine\'s view went with the position it was of (status "'+s2+'", card '+(ec2?'"'+ec2.txt+'"':'gone')+')',{s2,ec2});
    await b.move('d2','d4',0);await P.waitPlies(b,4);await b.settle(800);
    // ── g. the game is saved with its notes and what was asked for ──────────────────────────────────────────────────────────────────
    const sv=await saved(b);const row=sv&&sv[0];const tag=row?((/\[CTCoach "([^"]*)"\]/.exec(row.pgn)||[])[1]||''):'';
    L.say(!!sv&&sv.length===1&&!!row&&row.n===4&&row.notes===1,T('g')+'PRECONDITION the phone holds one saved coach game, four plies and one note',sv&&sv.map(x=>({n:x.n,notes:x.notes,res:x.res})));
    L.say(!!row&&row.pgn.indexOf('1. e4 {'+NOTE1+'}')>=0&&row.pgn.indexOf(NOTE3)<0,T('g')+'the saved game carries the note on its move, and not the note of the move that was taken back',row&&row.pgn);
    L.say(/\bh3\b/.test(tag)&&/\be3\b/.test(tag)&&/\bt3\b/.test(tag),T('g')+'and what was asked for before move 3 - the hint, the engine\'s view and the takeback ("'+tag+'")',{tag});
    // ── h. it opens in Review with its notes ────────────────────────────────────────────────────────────────────────────────────────
    await more(b);await P.tapBtn(b,/^Resign$/,600);await P.tapBtn(b,/^Tap again to resign$/,1100);
    let rvOk=true;try{await P.tapBtn(b,/^Review$/,500);await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(800);}catch(e){rvOk=false;}
    const sm=await b.text('[data-ct="rev-coach"]');
    L.say(rvOk&&sm==='Coach game · 1 note',T('h')+'Review opens the game and its summary says it is a coach game with one note ("'+sm+'")',{rvOk,sm});
    let why1=null,why2=null,why3=null,Br1=null,Br2=null,Br3=null,sheetTxt=null,dot1=null,dot2=null,dot3=null;
    /* #555 jobs/a-dot-on-the-why-chip-at-a-move-with-his-coach-note: the dot is measured on the chip's own box, painted, small, and only where a note is */
    const dotAt=(b)=>b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-why-chip"]'),d=document.querySelector('[data-ct="rev-why-dot"]');const cr=c?c.getBoundingClientRect():null,dr=d?d.getBoundingClientRect():null;return {chip:!!c&&getComputedStyle(c).visibility!=='hidden',dots:document.querySelectorAll('[data-ct="rev-why-dot"]').length,inChip:!!(d&&c&&c.contains(d)),w:dr?Math.round(dr.width*10)/10:0,inside:!!(cr&&dr&&dr.left>=cr.left-0.5&&dr.right<=cr.right+0.5&&dr.top>=cr.top-0.5&&dr.bottom<=cr.bottom+0.5),vp:!!(dr&&dr.left>=0&&dr.right<=innerWidth&&dr.top>=0&&dr.bottom<=innerHeight)};});
    /* #554 q19 C (65bdd101): on an upright phone the grade row (rev-move-line, with the N/M counter) and the explanation (rev-why, rev-why-txt) are drawn only in the grade sheet (chess.jsx _q19) */
    let gs170=null;
    try{await R.startReview(b);await R.goPly(b,1);dot1=await dotAt(b);gs170=await gsOpen(R,b);why1=await b.text('[data-ct="rev-why-txt"]');Br1=await b.board();
      await tap(b,'[data-ct="rev-why-txt"]',450);sheetTxt=await b.text('[data-ct="rev-why-sheet"]');if(sheetTxt!=null)await tap(b,'[data-ct="rev-why-sheet"]',350);
      await R.goPly(b,2);why2=await b.text('[data-ct="rev-why-txt"]');Br2=await b.board();dot2=await dotAt(b);
      await R.goPly(b,3);why3=await b.text('[data-ct="rev-why-txt"]');Br3=await b.board();dot3=await dotAt(b);}catch(e){why1=why1||('ERR '+e.message);}
    L.say(gs170!==false,T('h')+'PRECONDITION the grade sheet holding the explanation is open where q19 C draws it there ('+gs170+')',{gs170});
    L.say(!!why1&&why1.indexOf('📝 '+NOTE1)===0,T('h')+'at move 1 the explanation in the grade sheet behind the why chip (q19 C, 65bdd101) leads with its note ("'+why1+'")',{why1});
    /* under q19 C the grade sheet shows the explanation whole, so 'a tap opens the whole of it' is met by the line itself holding the whole note */
    L.say((!!sheetTxt&&sheetTxt.indexOf(NOTE1)>=0)||(gs170===true&&!!why1&&why1.indexOf(NOTE1)>=0),T('h')+'and a tap opens the whole of it ("'+String(sheetTxt||'').slice(0,90)+'")',{sheetTxt});
    L.say(why2!=null&&why2.indexOf('📝')<0&&why2.indexOf(NOTE1)<0,T('h')+'move 2 has no note and shows none ("'+why2+'")',{why2});
    L.say(!!why3&&/^Before this move a hint was asked for, a move was taken back and the engine's view was opened\./.test(why3),T('h')+'move 3 says what was asked for before it ("'+why3+'")',{why3});
    L.say(!!dot1&&dot1.chip&&dot1.dots===1&&dot1.inChip&&dot1.inside&&dot1.vp&&dot1.w>=5&&dot1.w<=10,T('h')+'move 1 has his coach note, so the why chip carries one small dot, painted inside the chip and the screen ('+JSON.stringify(dot1)+')',{dot1});
    L.say(!!dot2&&dot2.chip&&dot2.dots===0,T('h')+'move 2 has no note and its why chip has no dot ('+JSON.stringify(dot2)+')',{dot2});
    L.say(!!dot3&&dot3.chip&&dot3.dots===0,T('h')+'move 3 only records what was asked for (a hint, a takeback, the engine\'s view), which is not a note, and its why chip has no dot ('+JSON.stringify(dot3)+')',{dot3});
    L.say(near(Br1,Br2)&&near(Br1,Br3),T('h')+'the Review board is in one place with a note, without one and with the requests ('+br(Br1)+', '+br(Br2)+', '+br(Br3)+')',{Br1,Br2,Br3});
    // ── i. and again from More > Saved coach games     ──────────────────────────────────────────────────────────────────────────────
    await P.states['setup'](b);await P.pickBot(b,'Pip');await P.tapStart(b,900);await b.settle(400);await more(b);
    const sb=await b.text('[data-ct="more-coach-saved"]');
    L.say(sb==='Saved coach games (1)',T('i')+'in a new game against the computer the More sheet says one coach game is saved ("'+sb+'")',{sb});
    await tap(b,'[data-ct="more-coach-saved"]',500);const lr=await b.text('[data-ct="coach-saved-row"]');
    L.say(!!lr&&/You vs Pip/.test(lr)&&/0-1/.test(lr)&&/1 note\b/.test(lr),T('i')+'the list names the game, its result and its note count ("'+lr+'")',{lr});
    let i1=null,ok2=true;try{await tap(b,'[data-ct="coach-saved-row"]',500);await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(700);await R.startReview(b);await R.goPly(b,1);await gsOpen(R,b);/* q19 C: the note is in the grade sheet */i1=await b.text('[data-ct="rev-why-txt"]');}catch(e){ok2=false;i1=i1||('ERR '+e.message);}
    L.say(ok2&&!!i1&&i1.indexOf('📝 '+NOTE1)===0,T('i')+'a tap opens that game in Review, and move 1 carries its note there too ("'+i1+'")',{ok2,i1});
    const pub=await b.page.evaluate(()=>{const r=window.__ctReview;return r?{own:/\[CTCoach "/.test(r.pgn||'')}:null;});
    // the PGN a player takes away is what Copy PGN (the Review's own sheet) hands the clipboard; the copy is caught at the clipboard call
    let box=null;try{await b.page.evaluate(()=>{window.__clip=null;try{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:(t)=>{window.__clip=t;return Promise.resolve();}}});}catch(e){}
        document.execCommand=function(c){if(c==='copy'&&window.__clip==null){const a=document.activeElement;window.__clip=a?a.value:null;}return true;};});   // headless Chromium refuses the real clipboard
      await b.tapCt('rev-more',450);await b.tapText(/^Copy this game$/);await b.settle(400);box=await b.page.evaluate(()=>window.__clip);await R.closeSheet(b);}catch(e){box=box||null;}
    L.say(!!pub&&pub.own&&box!=null&&box.indexOf('{'+NOTE1+'}')>=0&&box.indexOf('[White "You"]')>=0&&!/CTCoach/.test(box),T('i')+'the PGN a player can take away (Copy this game) keeps the note as a comment and drops the app\'s private tag',{pub,box:box&&box.slice(0,260)});
    // ── j. THE GUARD: only the app's own game against the computer ──────────────────────────────────────────────────────────────────
    await b.home();await b.tile('Play');await b.settle(600);
    if(!(await has(b,'[data-ct="setup-sheet"]'))){try{await P.tapBtn(b,/^More$/,450);await P.tapBtn(b,/^New game$/,600);}catch(e){}}
    await P.tapBtn(b,/^Computer$/,300).catch(()=>{});await P.botBack(b);await b.settle(250);
    const swOn=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="setup-coach"]');return e?e.getAttribute('aria-checked'):null;});
    if((await swOn())==='false')await tap(b,'[data-ct="setup-coach"]',300);   // a reload on the way Home drops the pending choice; it is put back so the guard is measured with it ON
    const stillOn=await swOn();
    L.say(stillOn==='true',T('j')+'PRECONDITION Coach mode is switched on, and the Computer sheet shows it',{stillOn});
    await P.tapBtn(b,/^Pass & Play$/,400);const jp=await count(b,'[data-ct="setup-coach"]');
    L.say(jp===0,T('j')+'the Pass & Play sheet has no Coach row ('+jp+')',{jp});
    await P.tapBtn(b,/^Online$/,500);const jo=await count(b,'[data-ct="setup-coach"]');
    L.say(jo===0,T('j')+'the Online sheet has no Coach row ('+jo+')',{jo});
    await P.tapBtn(b,/^Continue/,1200).catch(()=>{});const jo2=await count(b,'[data-ct^="setup-coach"],[data-ct^="more-coach"],[data-ct^="coach-"],[data-coach-ply]');
    L.say(jo2===0,T('j')+'nor does the Online screen behind it carry any coach control ('+jo2+')',{jo2});
    await b.open();
    // a Pass & Play game with Coach mode still wanted: the switch is tapped on the Computer sheet first, then Pass & Play is chosen
    await P.states['setup'](b);await b.settle(250);if((await swOn())==='false')await tap(b,'[data-ct="setup-coach"]',300);
    const on2=await swOn();
    await P.tapBtn(b,/^Pass & Play$/,400);try{await P.selectTime(b,null);}catch(e){}await P.tapStart(b,900);await P.ensureMovesShown(b);
    await b.move('e2','e4');await b.move('e7','e5');await b.move('g1','f3');await b.settle(500);
    await more(b);const pr=await coachRows(b);const pm=await count(b,'[data-coach-ply]');await P.closeSheet(b);
    const hb=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>(e.getAttribute('title')||'')==='Hint'&&e.getBoundingClientRect().height>0);return x?!!x.disabled:null;});
    L.say(on2==='true'&&pr.sheet&&!pr.note&&!pr.eng&&!pr.tb&&pm===0,T('j')+'a game between two people, started with Coach mode still switched on, has no Note row, no Engine\'s view, no Takeback and no move that opens a note',{on2,pr,pm});
    const sp=await slot(b);L.say(hb===true&&!/^Engine/.test(sp),T('j')+'and its Hint is dead and its status line carries no engine text ("'+sp+'")',{hb,sp});
    const svp=await saved(b);L.say(!!svp&&svp.length===1&&svp[0].n===4,T('j')+'and it was not saved as a coach game (the store still holds the one game of four plies)',svp&&svp.map(x=>({n:x.n,w:x.w,b:x.b})));
    // a computer game with Coach mode switched off
    await P.states['setup'](b);await b.settle(250);
    const on3=await swOn();
    if(on3==='true')await tap(b,'[data-ct="setup-coach"]',300);
    await P.pickBot(b,'Pip');await P.tapStart(b,900);await P.ensureMovesShown(b);await b.move('e2','e4',0);await P.waitPlies(b,2);await b.settle(600);
    await more(b);const cr=await coachRows(b);const cm=await count(b,'[data-coach-ply]');await P.closeSheet(b);
    L.say(cr.sheet&&cr.tb&&!cr.note&&!cr.eng&&cm===0,T('j')+'a computer game started with Coach mode off has Takeback as before and neither coach row',{cr,cm});
    const svc=await saved(b);L.say(!!svc&&svc.length===1,T('j')+'and is not saved as a coach game ('+(svc&&svc.length)+' in the store)',{n:svc&&svc.length});
    // ── k. batch 13 q14 (Kunal, Desk 19 Nov): SAVED COACH GAMES, WITH THEIR NOTES, FOLLOW HIS ACCOUNT TO HIS OTHER DEVICES ─────────────────
    // Two devices in sequence on one ACCOUNT that is an in-memory document in this process, as gate 145 does it: each device's window.CTCloud
    // has _load stubbed to return the document and _save captured, and a save is merged into it field by field inside ctProgress, the way
    // Firestore's setDoc(..., {merge:true}) merges a nested map. Nothing reaches Firebase. kunal761 only (one account round trip is enough).
    let b2=null;
    if(L.geoIs(geo,375,761)&&ONLY_K!=='0'){
      const acct={};
      await signIn(b,null,'gate-uid-170');let p1=null;for(let i=0;i<24;i++){await b.settle(500);p1=lastProg(await saves(b));if(p1&&p1.ct_coachgames)break;}
      const up=J(p1&&p1.ct_coachgames)||[];mergeInto(acct,await saves(b));
      L.say(up.length===1&&up[0].pgn.indexOf('1. e4 {'+NOTE1+'}')>=0&&up[0].notes===1,T2('c')+'device 1, signing in, backs its saved coach game up to the account with its note ('+up.length+' game'+(up.length===1?'':'s')+(up[0]?', '+up[0].notes+' note, the PGN '+(up[0].pgn.indexOf('{'+NOTE1+'}')>=0?'carries':'does NOT carry')+' it':'')+')',up.map(x=>({id:x.id,n:x.n,notes:x.notes})));
      // device 2 has a coach game of its own, older, that device 1 never saw
      const OWN={id:'cdev2own',at:Date.now()-86400000,pgn:'[White "You"]\n[Black "Pip"]\n[Result "*"]\n[CTCoach "on"]\n\n1. d4 {Device two note} d5 *',uc:'w',w:'You',b:'Pip',res:'*',n:2,notes:1};
      b2=await L.launch(L.geoOpts({geo,name:'coach170-dev2',store:{ct_pool:'3',ct_coachgames:[OWN]}}));await b2.open();
      await signIn(b2,acct,'gate-uid-170');let pulled=null;for(let i=0;i<24;i++){await b2.settle(500);pulled=await b2.page.evaluate(()=>window.__ctSyncPulled||null);if(pulled)break;}
      let st2=await saved(b2);
      L.say(!!pulled&&!!st2&&st2.length===2&&st2.some(x=>x.id===up[0].id&&x.pgn.indexOf('{'+NOTE1+'}')>=0)&&st2.some(x=>x.id===OWN.id),T2('c')+'device 2 takes the account\'s coach game, its note in it, and keeps its own: '+(st2?st2.length:0)+' saved ('+(st2||[]).map(x=>x.w+' vs '+x.b+' '+x.notes+' note').join('; ')+')',{pulled,ids:(st2||[]).map(x=>x.id)});
      await P.states['setup'](b2);await P.pickBot(b2,'Pip');await P.tapStart(b2,900);await b2.settle(400);await more(b2);
      const sb2=await b2.text('[data-ct="more-coach-saved"]');
      L.say(sb2==='Saved coach games (2)',T2('c')+'with no reload, More > Saved coach games on device 2 lists both ("'+sb2+'")',{sb2});
      let n2=null,ok3=true;try{await tap(b2,'[data-ct="more-coach-saved"]',500);
        const idx=await b2.page.evaluate(()=>[...document.querySelectorAll('[data-ct="coach-saved-row"]')].findIndex(e=>/\b0-1\b/.test(e.innerText||'')));
        if(idx<0)throw new Error('no 0-1 row');await b2.page.locator('[data-ct="coach-saved-row"]').nth(idx).click();
        await b2.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b2.settle(700);await R.startReview(b2);await R.goPly(b2,1);await gsOpen(R,b2);/* q19 C: the note is in the grade sheet */n2=await b2.text('[data-ct="rev-why-txt"]');}catch(e){ok3=false;n2=n2||('ERR '+e.message);}
      L.say(ok3&&!!n2&&n2.indexOf('📝 '+NOTE1)===0,T2('c')+'and the game played on device 1 opens in Review on device 2 with its note at move 1 ("'+n2+'")',{ok3,n2});
      let p2=null;await b2.page.evaluate(()=>{window.__saved=[];});await b2.page.evaluate(()=>{try{localStorage.setItem('ct_sound',localStorage.getItem('ct_sound')==='0'?'1':'0');}catch(e){}});
      for(let i=0;i<30;i++){await b2.settle(500);p2=lastProg(await saves(b2));if(p2)break;}
      const up2=J(p2&&p2.ct_coachgames)||[];
      L.say(up2.length===2&&up2.some(x=>x.id===up[0].id)&&up2.some(x=>x.id===OWN.id),T2('c')+'device 2\'s next backup carries both games, so neither device\'s game is written over ('+up2.length+': '+up2.map(x=>x.id).join(', ')+')',up2.map(x=>x.id));
      L.say(b2.errs.length===0,T2('c')+'zero app errors on device 2',b2.errs.slice(0,3));await b2.close();
    }
    L.say(b.errs.length===0,T('')+'zero app errors',b.errs.slice(0,3));await b.close();
  }
  // ── l. #555 B3 jobs/a-dot-on-the-why-chip-at-a-move-with-his-coach-note: SIDEWAYS (761x375). Measured: chess.jsx's revStream is `vp.w<600` and upright only, so
  // there is NO why chip sideways - the note is read in the rev-compact line itself - and the dot, which lives inside the chip, must not be drawn anywhere. A saved coach game
  // is seeded into the store (move 1 has his note, move 2 none) and opened from More > Saved coach games, as block (i) does upright.
  if(DO_SIDE){
    const T3=(id)=>SIDE+' TC-R235'+id+' ';
    const G={id:'g170side',at:Date.now()-1000,pgn:'[White "You"]\n[Black "Pip"]\n[Result "0-1"]\n[CTCoach "on"]\n\n1. e4 {'+NOTE1+'} e5 2. Nf3 Nc6 0-1',uc:'w',w:'You',b:'Pip',res:'0-1',n:4,notes:1};
    const b=await L.launch(L.geoOpts({geo:SIDE,name:'coach170-side',store:{ct_pool:'3',ct_coachgames:[G]}}));await b.open();
    const rd=(b)=>b.page.evaluate((n1)=>({compact:((document.querySelector('[data-ct="rev-compact"]')||{}).innerText||'').replace(/\s+/g,' ').trim(),said:((document.querySelector('[data-ct="rev-side-bubble"]')||{}).innerText||'').replace(/\s+/g,' ').trim(),chips:document.querySelectorAll('[data-ct="rev-why-chip"]').length,dots:document.querySelectorAll('[data-ct="rev-why-dot"]').length,vw:innerWidth,vh:innerHeight}),NOTE1);
    let s1=null,s2=null,okS=true;
    try{await P.states['setup'](b);await P.pickBot(b,'Pip');await P.tapStart(b,900);await b.settle(400);await more(b);
      await tap(b,'[data-ct="more-coach-saved"]',500);await tap(b,'[data-ct="coach-saved-row"]',500);
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(700);await R.startReview(b);
      await R.goPly(b,1);await b.settle(500);s1=await rd(b);await R.goPly(b,2);await b.settle(500);s2=await rd(b);}catch(e){okS=false;s1=s1||{err:e.message};}
    L.say(okS&&!!s1&&s1.vw===761&&s1.vh===375&&/^1\. ?e4\b/.test(s1.compact||'')&&s1.said.indexOf(NOTE1)>=0,T3('h')+'PRECONDITION sideways, Review is at move 1 and the coach note is read in the bubble with the words of the move (RV42, take 4) ('+JSON.stringify(s1)+')',{s1});
    L.say(!!s1&&s1.chips===0&&s1.dots===0,T3('h')+'move 1 has his coach note and, sideways, the screen has no why chip and so no dot ('+(s1?s1.chips+' chips, '+s1.dots+' dots':'not read')+')',{s1});
    L.say(!!s2&&/^1(\.\.\.|\u2026) ?e5\b/.test(s2.compact||'')&&s2.compact.indexOf(NOTE1)<0&&s2.said.indexOf(NOTE1)<0&&s2.chips===0&&s2.dots===0,T3('h')+'move 2 has no note and shows none, and no dot ('+JSON.stringify(s2)+')',{s2});
    L.say(b.errs.length===0,T3('')+'zero app errors',b.errs.slice(0,3));await b.close();
  }
},'170-coach-mode');
