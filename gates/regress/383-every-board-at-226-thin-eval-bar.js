'use strict';
// CONTROL-RECORD: ccf11f83 2026-12-20 total=37 red=1 scope=trial:4f87919bcf18 how=batch 18 B3 re-run: the job's break gates/pairs/breaks/383-thin-bar-keeps-the-old-band.diff applied to the tree and built (trial, CT_APP, all geometries) - TC-R557eb3 red at the app geometry (board top 234, not 226); the other 36 lines green, the diff's mutation is the old 8+6 bar band
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3' (the pooled Stockfish path); the single-worker and built-in
// fallbacks are not visited. The assertions read board and bar geometry only, never an engine number.
// gates/regress/383-every-board-at-226-thin-eval-bar.js - THE GAME AGAINST THE COMPUTER GETS THE THIN EVAL BAR, AND REVIEW HOLDS 226 WITH ITS
// GRAPH OFF. TC-R557eb1..eb4.
//
// WHY [#557 LY23, batch 18 B4; jobs/every-board-starts-at-226-the-computer-game-gets-the-thin-eval-bar-and-review-holds-226-without-its-graph-2026-12-20].
// His #556 recording (Sat 19 Dec): every board starts 226 points from the top of his screen except two - the game against the computer at 234,
// because the eval bar above its board is 17 tall, and Review with the eval graph off, which moved up. His pick on layout picture 2: "Yes, and
// Review too" - the computer game's bar 8 tall so its board starts at 226, and Review keeps its board at 226 with the graph off. The second
// REPLACES his earlier q21 answer A (the room above the strip closed with the graph off), which gate 344's TC-R555q21a pinned until this build.
// MEASURED ON THE TREE BEFORE (trial e8e40a1aa0f3, the lead's head 40ffdf54): the game against the computer 234 in the Home Screen app ('app',
// L.HOME_SCREEN_APP), 226 at 375x761 (the moves box above absorbs), its bar 17; Review with the graph off 166 at 375x761 (225.5 with it on).
//
// WHAT IT ASSERTS, each line prefixed with its geometry (kunal761 = 375x761 his phone, app = his phone from the Home Screen icon, 390 = 390x844,
// se = 320x568):
//  TC-R557eb1 PRECONDITION / DENOMINATOR: the state was reached - the game against the computer four plies in, with its board and its bar above the
//             board (eval-bar-h); Review on move 10 with its board and its top player bar, once with the graph on and once with it off - one line
//             per state per geometry, so a state not measured is a red, never a silent pass.
//  TC-R557eb2 the game against the computer: the bar above the board is 8 tall (within 0.5) and the full board width, and the board is the full width.
//  TC-R557eb3 the game against the computer: at kunal761, app and 390 the board's top is 226 (within 1); at se, where the board-size rule outranks the
//             height, at or above 226 with the button row (play-toolbar) on the screen.
//  TC-R557eb4 Review with the graph off: the board's top equals the top with the graph on (within 1) at every geometry, and no eval graph is drawn;
//             at kunal761 and 390 it is 226 (within 1) and the room above the strip (rev-graph-top) is still open (as tall as with the graph on,
//             within 1). In the app and at se Review's tall fit is not taken (gate 344's APP_OPEN; the board sits under the top bar), so there the
//             line asserts only the equality.
//  and zero app errors in each launch.
// NOT COVERED: sideways and a laptop (the bar above the board is portrait only - evalTop is !wide - so neither has the bar this job changes); the
// pass-and-play game (no eval bar); his look on his phone.
// CONTROLS: gates/pairs/jobs/every-board-starts-at-226-the-computer-game-gets-the-thin-eval-bar-and-review-holds-226-without-its-graph-2026-12-20.json
// (the bar back at 17 and 5; the thin bar with the old 22 band kept under it; Review closing the room with the graph off again).
const L=require('../lib');const R=require('../drive/review'),P=require('../drive/play');
R.shareAnalysis();
const GEOS=(process.env.CT_G383_GEOS||'kunal761,app,390,se').split(',');
const TARGET=226;
const LAUNCH=(geo,name,st)=>{const s=Object.assign({ct_pool:'3'},st);return geo==='app'?L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,s)}))):L.launch({geo,name,store:s});};
const READ=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const r1=v=>Math.round(v*10)/10;
  const R=e=>{if(!e)return null;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return null;const r=e.getBoundingClientRect();return {x:r1(r.left),t:r1(r.top),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const q=k=>R(document.querySelector('[data-ct="'+k+'"]'));
  const bd=R(g);
  return {vw:innerWidth,vh:innerHeight,board:bd&&bd.w>1?bd:null,bar:q('eval-bar-h'),room:q('rev-graph-top'),graph:q('eval-graph'),pbar:q('pbar-top'),foot:q('play-toolbar')};};
L.run(async()=>{
  for(const geo of GEOS){const tall=geo!=='se';const T=n=>geo+' '+n+': ';
    // ── the game against the computer
    {const b=await LAUNCH(geo,'g383-'+geo+'-play',{});let m=null,err=null;
      try{await b.open();await P.states['cpu-4ply'](b);await b.settle(1400);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,160);}
      const ok=!err&&!!m&&!!m.board&&!!m.bar;
      L.say(ok,T('play')+'TC-R557eb1 PRECONDITION the game against the computer was reached with its board and the eval bar above it'+(err?' ('+err+')':''),m);
      if(ok){const bd=m.board,br=m.bar;
        L.say(Math.abs(br.h-8)<=0.5&&Math.abs(br.w-bd.w)<=0.5&&br.b<=bd.t&&Math.abs(bd.w-m.vw)<=0.5&&Math.abs(bd.x)<=0.5,T('play')+'TC-R557eb2 the eval bar above the board is '+br.h+' tall (8, 17 before LY23) and '+br.w+' wide over a '+bd.w+' board (the screen '+m.vw+'), ending at '+br.b+' over the board\'s top '+bd.t,{bar:br,board:bd});
        if(tall)L.say(Math.abs(bd.t-TARGET)<=1,T('play')+'TC-R557eb3 the board\'s top is '+bd.t+' (226 within 1; 234 in the Home Screen app before LY23)',bd);
        else L.say(bd.t<=TARGET+1&&!!m.foot&&m.foot.b<=m.vh+0.5,T('play')+'TC-R557eb3 short screen: the board\'s top '+bd.t+' is at or above 226 and the button row ends at '+(m.foot&&m.foot.b)+' on the '+m.vh+' screen',{board:bd,foot:m.foot});}
      L.say(b.errs.length===0,T('play')+'TC-R557eb zero app errors',b.errs.slice(0,3));await b.browser.close();}
    // ── Review on move 10, the graph on and then off
    const rv={};
    for(const [k,st] of [['on',{}],['off',{ct_graphsize:'none',ct_evalgraph:'0'}]]){const nm='review, the graph '+k;
      const b=await LAUNCH(geo,'g383-'+geo+'-rev-'+k,st);let m=null,err=null;
      try{await R.states['moves-ply10'](b);await b.settle(1800);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,160);}
      const ok=!err&&!!m&&!!m.board&&!!m.pbar&&(k==='off'?!m.graph:true);
      L.say(ok,T(nm)+'TC-R557eb1 PRECONDITION Review was reached on move 10 with its board and its top player bar'+(k==='off'?', and no eval graph is drawn':'')+(err?' ('+err+')':''),m&&{board:m.board,pbar:m.pbar,graph:m.graph});
      if(ok)rv[k]=m;
      L.say(b.errs.length===0,T(nm)+'TC-R557eb zero app errors',b.errs.slice(0,3));await b.browser.close();}
    if(rv.on&&rv.off){const a=rv.on.board,o=rv.off.board;
      if(tall&&geo!=='app'){const ra=rv.on.room,ro=rv.off.room;
        L.say(Math.abs(o.t-TARGET)<=1&&Math.abs(o.t-a.t)<=1&&!!ra&&!!ro&&ro.h>=1&&Math.abs(ro.h-ra.h)<=1&&Math.abs(o.w-rv.off.vw)<=0.5,geo+' review: TC-R557eb4 with the graph off the board\'s top is '+o.t+' (226 within 1, and '+a.t+' with the graph on), the room above the strip still holds '+(ro&&ro.h)+' ('+(ra&&ra.h)+' with the graph on), the board '+o.w+' wide',{on:{board:a,room:ra},off:{board:o,room:ro}});}
      else L.say(Math.abs(o.t-a.t)<=1&&Math.abs(o.w-a.w)<=0.5,geo+' review: TC-R557eb4 with the graph off the board\'s top is '+o.t+', as with the graph on ('+a.t+'), and the board as wide ('+o.w+' and '+a.w+') - Review\'s tall fit is not taken here (gate 344 APP_OPEN), so 226 is not asserted',{on:a,off:o});}
    else L.say(false,geo+' review: TC-R557eb4 NOT MEASURED - a Review state was not reached (see its PRECONDITION line)');
  }
});
