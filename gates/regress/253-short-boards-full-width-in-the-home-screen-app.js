'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures board widths in the installed app.
// gates/regress/253-short-boards-full-width-in-the-home-screen-app.js - ON A SHORT PHONE'S HOME SCREEN APP, REVIEW AND PASS & PLAY GIVE THE
// BOARD THE FULL WIDTH; PHONES WITH A HOME INDICATOR KEEP THEIR BOTTOM BAND. TC-R460a..f, US-R174.
//
// WHY [#554 batch 15 item 2; jobs/short-upright-boards-sized-to-height-2026-11-12, reopened; decisions/the-screen-fit-and-board-size-job-goes-
// first-in-batch-15-2026-11-27; decisions/the-board-is-as-big-as-the-screen-allows-on-every-screen-2026-11-11]. With item 1's shell the installed
// app paints its whole screen, and measured there (installed: navigator.standalone, real insets, no ct_fullh, no ct_safe) Review was 313 of 320 at
// 320x568, and Pass & Play 371 of 375 at 375x667 and 288 of 320 at 320x568, while Play against the computer was full width at both. Review's fit
// now gives a no-home-indicator phone's 8px bottom pad to the board after its thin row (amber-554-review-flush-small-phone), and Pass & Play takes
// Play's q29 order (amber-554-pass-and-play-board-full-width).
// WHAT IT ASSERTS (each state reached first):
//  a  Review (moves-ply10 and analysis), 320x568 installed (page 548, insets 20/0): the board 320 wide at x 0, the button row on the 568 edge.
//  b  Review on his 375x812 installed (insets 51/31): the board 375 and the button row still ending 8px above 812 (the home indicator's band kept).
//  c  Pass & Play at 375x667 installed (page 647, 20/0): the board 375 wide at x 0.
//  d  Pass & Play at 320x568 installed: the board 320 wide at x 0, the move list a closed sheet out of the column.
//  e  ... and its Moves button opens the sheet with the game's moves in it, closes it again, and the board does not move.
//  f  Pass & Play on his 375x812 installed: the board 375 (unchanged).
//  g  [#555 B3, the job's batch 16 GAP 'the lesson board at 320x568 installed is still 295 of 320'] a lesson (the Italian Game) at 320x568 and
//     375x667 installed and on his 375x812: in the demo at ply 0, at the end of the line and in practice before the first move, the board is the full
//     width at x 0 (320, 375, 375), the moves line and the note under it, and the icon row's foot at or above the page's bottom. MEASURED, not built at
//     #555: the 295 the job recorded on #554's tree (Q28's count row under the icon row) is 320 on this tree, because #554 B4e / #555 B3 moved
//     Lesson N of M into the top row (his q17), which gave the column the 44 + 3 the count row took.
// CONTROL-RECORD: e519e244 2026-12-01 total=25 red=9 scope=trial:df89f592a953 how=#554 item 2: item 1 alone (the shell, without the flush step and Pass & Play in playFit) - all four TC-R460a lines red (Review 313 at x 3.5, the row ending at 560), TC-R460c (371 at x 2), TC-R460d both (288 at x 16, the list in the column) and both TC-R460e; his-phone lines b and f green
// CONTROL-RECORD: 16157971 2026-12-08 total=37 red=3 scope=trial:996f3f213177 how=#555 B3, CT_G253_ONLY=lesson-se,lesson-s667,lesson-his: the Lesson N of M row back under the icon row (lessonCountFold false) - TC-R460g's width line red at 320x568 in all three states (278.9 at x 20.6); 375x667 and his 375x812 green (the row fits there). The tree (trial 56ac26734e36) 37/0; origin/main 61b1c57e (trial e54f719a35b8) also 37/0 - the 295 is not on main either, it was #554 seat B1's tree before Q28 landed
// CONTROL-RECORD: a685175e 2026-12-08 total=39 red=3 scope=trial:5a953550e238 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/short-upright-boards-sized-to-height-2026-11-12--555.json, run at base 15c04624; the real tree bundle 943047a4e7f6 passed every checked line): break lesson-count-row-back-under-the-icon-row, the column reserves the Lesson N of M row's 3 + 44 under the icon row again (first cut as lessonCountFold false, 278.9 at x 20.6; re-cut at #555 B3's dead-code removal, which deleted lessonCountFold and the row, as the same 47 in the bottom reserve) - red: TC-R460g
// CONTROL-RECORD: a685175e 2026-12-08 total=39 red=24 scope=trial:08419d577ef3 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/short-upright-boards-sized-to-height-2026-11-12--555.json, run at base 15c04624; the real tree bundle 943047a4e7f6 passed every checked line): break lesson-short-layout-off, the lesson goes back to the layout before Q28 (the row under the board, no top row, no fixed icon row): the board shrinks at the short sizes and the order of the rows is gone - red: TC-R460g
// CONTROL-RECORD: a685175e 2026-12-08 total=61 red=4 scope=trial:05d7e9bd2ffc how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/short-upright-boards-sized-to-height-2026-11-12--short-boards-in-the-home-screen-app-554.json, run at base 15c04624; the real tree bundle 8686a534ec06 passed every checked line): break no-flush-step, Review's fit stops at the thin row again, so the 8px bottom pad stays and the board is 313 of 320 on a 320x568 Home Screen app - red: TC-R460a
// CONTROL-RECORD: a685175e 2026-12-08 total=61 red=5 scope=trial:541d58de9001 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/short-upright-boards-sized-to-height-2026-11-12--short-boards-in-the-home-screen-app-554.json, run at base 15c04624; the real tree bundle 8686a534ec06 passed every checked line): break pass-and-play-left-out, Pass & Play is left out of playFit again, so its board is 371 of 375 at 375x667 and 288 of 320 at 320x568 with the move list in the column - red: TC-R460c, TC-R460d, TC-R460e
// CONTROL-RECORD: f36c94f8 2026-12-09 total=13 red=6 scope=env:CT_G253_ONLY=lesson-se how=#555 B2, THE TREE BEFORE q1 (048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board at 48) on the q1 re-key: TC-R460g the board 320 at x 0 where the three-line box leaves 278.88, and the order (the note under the board) in all three states; the fix green
// CONTROL-RECORD: 6a0b9ce6 2026-12-09 total=13 red=3 scope=trial:64cd1168f1af how=#555 B2, the board-max rule, CT_G253_ONLY=lesson-se: the tree before it (7aea262e's chess.jsx) - TC-R460g red at demo-m0, demo-end and practice-m0 (278.9 of 320 at x 20.6), 10/3; the fix (trial 6542cbe49cf1) full gate 61/0
// CONTROL-RECORD: 8c733574 2026-12-23 total=37 red=6 scope=trial:0c861d79a197 how=batch 18 B4 LS14, CT_G253_ONLY=lesson-se,lesson-s667,lesson-his on the pairs break 387-moves-line-under-the-board (the moves line drawn under the board again where the layout is C2): TC-R460g's order line red in all three states at the installed 375x667 and 375x812 (each must be C2), the installed 320x568 green (today's layout); the tree (trial 8d62be810172) full gate 61/0. The key it replaced, flowFoot===(vh>=700), was red at the installed 375x667 on the lead's head c33dda82 (trial a8c30ec8cd94, 3 red) and on this tree (58/3)
const L=require('../lib');const R=require('../drive/review'),P=require('../drive/play'),D=require('../drive/lesson');
const PH={se:{n:'320x568',w:320,sh:568,h:548,it:20,ib:0},s667:{n:'375x667',w:375,sh:667,h:647,it:20,ib:0},his:{n:'375x812',w:375,sh:812,h:761,it:51,ib:31}};
const ONLY=(process.env.CT_G253_ONLY||'').split(',').filter(Boolean);
async function launch(p,nm){const b=await L.launch({geo:L.geoKey({w:p.w,h:p.h,safe:'',label:p.n+' installed'}),screen:{w:p.w,h:p.sh},name:'253-'+nm,store:{ct_pool:'3'}});
  await b.ctx.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{get(){return true;},configurable:true});}catch(e){}});
  const cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:p.it,bottom:p.ib,left:0,right:0}});return b;}
const read=(b)=>b.page.evaluate(()=>{const q=s=>document.querySelector('[data-ct="'+s+'"]');const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:Math.round(r.x*10)/10,t:Math.round(r.top*10)/10,b:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10};};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const mp=q('moves-panel');const cs=mp?getComputedStyle(mp):null;
  return {full:window.__ctFullH||0,board:R(g),rtb:R(q('rev-toolbar')),ptb:R(q('play-toolbar')),compact:!!q('rev-compact'),
    mp:mp?{rect:R(mp),sheet:mp.getAttribute('data-sheet')==='1',pos:cs.position,vis:cs.visibility,txt:(mp.innerText||'').replace(/\s+/g,' ').trim().slice(0,80)}:null};});
const want=(k)=>!ONLY.length||ONLY.includes(k);
L.run(async()=>{
  // a, b: Review
  for(const [k,p] of [['se',PH.se],['his',PH.his]]){if(!want(k))continue;
    for(const st of ['moves-ply10','analysis']){const T=p.n+' installed, Review '+st+': ';
      const b=await launch(p,'rev-'+k+'-'+st);let ok=true;try{await R.states[st](b);await b.settle(1200);}catch(e){ok=false;}const r=await read(b);
      L.say(ok&&r.full===p.sh&&r.compact&&!!r.board&&!!r.rtb,T+'TC-R460 PRECONDITION the state was reached under the shell ('+r.full+') with the board and the button row',{full:r.full,board:r.board,rtb:r.rtb});
      if(k==='se'){
        L.say(!!r.board&&Math.abs(r.board.w-320)<=0.5&&Math.abs(r.board.x)<=0.5,T+'TC-R460a the board is the full width: '+(r.board&&r.board.w)+' at x '+(r.board&&r.board.x)+' (313 before)',r.board);
        L.say(!!r.rtb&&Math.abs(r.rtb.b-568)<=0.5,T+'TC-R460a the button row sits on the 568 edge ('+(r.rtb&&r.rtb.b)+'): no 8px band on a phone with no home indicator',r.rtb);
      }else{
        L.say(!!r.board&&Math.abs(r.board.w-375)<=0.5,T+'TC-R460b his phone keeps the full-width board ('+(r.board&&r.board.w)+')',r.board);
        L.say(!!r.rtb&&Math.abs(r.rtb.b-804)<=0.5,T+'TC-R460b and the button row still ends at 804, 8px above 812: the home indicator\'s band kept ('+(r.rtb&&r.rtb.b)+')',r.rtb);
      }
      await b.browser.close();}}
  // c, d, e, f: Pass & Play
  for(const [k,p] of [['s667',PH.s667],['se',PH.se],['his',PH.his]]){if(!want(k))continue;const T=p.n+' installed, Pass & Play: ';
    const b=await launch(p,'pp-'+k);let ok=true;try{await b.open();await P.states['pp-1'](b);await b.settle(1200);}catch(e){ok=false;}const r=await read(b);
    L.say(ok&&r.full===p.sh&&!!r.board&&!!r.ptb,T+'TC-R460 PRECONDITION a Pass & Play game was reached under the shell ('+r.full+')',{full:r.full,board:r.board,ptb:r.ptb});
    const W=p.w;L.say(!!r.board&&Math.abs(r.board.w-W)<=0.5&&Math.abs(r.board.x)<=0.5,T+'TC-R460'+(k==='s667'?'c':(k==='se'?'d':'f'))+' the board is the full width: '+(r.board&&r.board.w)+' of '+W+' at x '+(r.board&&r.board.x),r.board);
    if(k==='se'){
      L.say(!!r.mp&&r.mp.sheet&&r.mp.pos==='fixed'&&r.mp.vis==='hidden','TC-R460d '+T+'the move list is behind its Moves button: a sheet out of the column, closed',{mp:r.mp});
      let op=null,cl=null;try{await P.tapBtn(b,/^Moves$/,700);op=await read(b);await P.tapBtn(b,/^Moves$/,700);cl=await read(b);}catch(e){L.note(T+'Moves tap: '+String(e).slice(0,140));}
      const same=(x)=>!!x&&!!x.board&&Math.abs(x.board.t-r.board.t)<=0.5&&Math.abs(x.board.w-r.board.w)<=0.5;
      L.say(!!op&&op.mp&&op.mp.vis==='visible'&&/\b1\.\s*f3\b/.test(op.mp.txt)&&same(op),'TC-R460e '+T+'Moves opens the sheet with the game\'s moves in it ("'+(op&&op.mp?op.mp.txt.slice(0,30):'')+'"), and the board does not move',{op:op&&op.mp,board:op&&op.board});
      L.say(!!cl&&cl.mp&&cl.mp.vis==='hidden'&&same(cl),'TC-R460e '+T+'Moves closes it again, and the board does not move',{cl:cl&&cl.mp,board:cl&&cl.board});
    }
    L.say(b.errs.length===0,T+'TC-R460 zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
  // g: a lesson (#555 B3)
  for(const [k,p] of [['se',PH.se],['s667',PH.s667],['his',PH.his]]){if(!want(k)&&!want('lesson-'+k))continue;
    for(const st of ['demo-m0','demo-end','practice-m0']){const T=p.n+' installed, lesson '+st+': ';
      const b=await launch(p,'lesson-'+k+'-'+st);let ok=true;try{await b.open();await D.states[st](b);await b.settle(1500);}catch(e){ok=false;}
      const r=await b.page.evaluate(()=>{const q=s=>document.querySelector('[data-ct="'+s+'"]');const R=e=>{if(!e)return null;const x=e.getBoundingClientRect();return {x:Math.round(x.x*10)/10,t:Math.round(x.top*10)/10,b:Math.round(x.bottom*10)/10,w:Math.round(x.width*10)/10};};
        const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
        return {full:window.__ctFullH||0,board:R(g),top:R(q('lesson-top')),line:R(q('lesson-moves-line')),note:R(q('lesson-note')),row:R(q('lesson-icon-row')),vh:innerHeight,flowFoot:!!document.querySelector('[data-ct="lesson-footer"][data-flow="1"]')};});
      L.say(ok&&r.full===p.sh&&!!r.board&&!!r.top&&!!r.line&&!!r.note&&!!r.row,T+'TC-R460g PRECONDITION the lesson state was reached under the shell ('+r.full+') with its top row, board, moves line, note and icon row',r);
      const _gw=p.w,_gx=0;   /* RE-PINNED [#555 B2, his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized"]: q14's option B - under 700 tall the Lesson N of M row is the More sheet's first row again (as on main), so at 320x568 the lesson board is 320 again (top 144.1, a four-line box) and in the installed 320x568 320 (top 145, three lines), measured on trial 6542cbe49cf1 (was 278.88 at x 20.56 at se) */ /* WAS: */   /* [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec: the text box sits above the board and is never under three lines, so on the installed 320x568 (548 under a 20 inset) the board gives up 41 - 278.88 at x 20.56, was 320. RAISED WITH HIM as question 555-q-lesson-short-board in seat B2's report (keep the three-line floor, or fold the Lesson row into the More sheet under 700 tall as main did); re-pin again when he answers] */
      L.say(!!r.board&&Math.abs(r.board.w-_gw)<=0.5&&Math.abs(r.board.x-_gx)<=0.5,T+'TC-R460g the board is the full width: '+(r.board&&r.board.w)+' of '+p.w+' at x '+(r.board&&r.board.x)+' (295 of 320 at 320x568 on #554\'s tree)',r.board);
      const _up=!!r.line&&!!r.board&&r.line.b<=r.board.t+0.5;   /* batch 18 LS14 RE-KEY (his C2): where the screen is 700 tall and up the moves line is ABOVE the board and the icon row right under it; under 700 the order is as before */
      L.say(!!r.board&&!!r.top&&!!r.line&&!!r.note&&!!r.row&&r.top.b<=r.note.t+0.5&&_up===(k!=='se')&&(_up?(r.note.b<=r.line.t+0.5&&r.line.b<=r.board.t+0.5&&r.board.b<=r.row.t+0.5&&r.flowFoot===true):(r.note.b<=r.board.t+0.5&&r.board.b<=r.line.t+0.5&&r.line.b<=r.row.t+0.5&&r.flowFoot===false&&r.vh<700)) /* RE-KEYED batch 18 LS14 (B4) after LY21 (his Desk 230 A and 244 B: C2 from about 600 tall, where the board fits whole - lessonC2Fits): the installed 375x667 (647 under its inset) is C2 now, its footer in the flow, as his 375x812; the installed 320x568 keeps today's layout. Was flowFoot===(vh>=700), red at the installed 375x667 on LY21's tree (trial a8c30ec8cd94) and on this one (8d62be810172). The layout each phone must have is named (se: today's; s667 and his: C2), so neither can pass in the other's */&&r.row.b<=p.sh+0.5,T+'TC-R460g top row, note, '+(_up?'moves line, board and icon row (LS14, his C2: the moves line above the board, the rows under it)':'board, moves line and icon row (#555 q1: the note above the board)')+' in that order, nothing overlapping, the icon row ending at '+(r.row&&r.row.b)+' of '+p.sh,r);
      L.say(b.errs.length===0,T+'TC-R460g zero app errors',b.errs.slice(0,3));
      await b.browser.close();}}
});
