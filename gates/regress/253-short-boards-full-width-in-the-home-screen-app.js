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
// KNOW ITS LIMIT: the lesson at 320x568 (295 of 320) is not asserted - it is the job's second-pass part.
// CONTROL-RECORD: e519e244 2026-12-01 total=25 red=9 scope=trial:df89f592a953 how=#554 item 2: item 1 alone (the shell, without the flush step and Pass & Play in playFit) - all four TC-R460a lines red (Review 313 at x 3.5, the row ending at 560), TC-R460c (371 at x 2), TC-R460d both (288 at x 16, the list in the column) and both TC-R460e; his-phone lines b and f green
const L=require('../lib');const R=require('../drive/review'),P=require('../drive/play');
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
});
