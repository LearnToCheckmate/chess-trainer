'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the review board on tablets.
// gates/regress/270-ipad-landscape-review-between-the-strips.js - IN THE INSTALLED APP ON A TABLET HELD SIDEWAYS, REVIEW'S BOARD SITS BETWEEN
// THE STATUS BAR AND THE BOTTOM STRIP, WITH NO PAGE SCROLL; A PHONE HELD SIDEWAYS KEEPS ITS FULL-HEIGHT BOARD. TC-R467a..c.
//
// WHY [#554; jobs/in-the-ipad-home-screen-app-landscape-reviews-board-uses-the-full-screen-height-under-the-status-bar-and-the-bottom-strip-
// 2026-11-25, his iPad report of 25 Nov]. Review sized the sideways board to the full page height: in the Home Screen app on his iPad rank 8
// sat under the status bar, rank 1 under the bottom strip, and a scroll bar showed. Measured here at 1180x820 installed (navigator.standalone,
// insets 24/20 through CDP after load): the board ran 24-844 and #root scrolled 24.
// WHAT IT ASSERTS, Review moves-ply10, at three tablets installed with insets 24/20 (1180x820, 1080x810, 1366x1024):
//  a  the board's top is at or below the top inset and its bottom at or above the page less the bottom inset (within 0.5px);
//  b  #root does not scroll (scrollHeight - clientHeight <= 1);
//  c  a phone held sideways (812x375, insets 0/21, left/right 59) keeps the board 374.95 tall - #553's ruling (gate 245).
// CONTROL-RECORD: 0ab1e9fb 2026-12-01 total=13 red=6 scope=trial:be1a6ac11695 how=#554 n94: the tree before - at each tablet TC-R467a (24-844, 24-812, 24-1048) and TC-R467b (#root 24) red; the preconditions, zero errors and the phone line green. The fix 13/0 (trial 2dcb59beea5d)
// CONTROL-RECORD: 07180a5e 2026-12-08 total=14 red=6 scope=trial:cca4390e4c50 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/in-the-ipad-home-screen-app-landscape-reviews-board-uses-the-full-screen-height-under-the-status-bar-and-the-bottom-strip-2026-11-25--554.json, CHECKED at base 52c47fe5; the real tree bundle 1fde0322eba2): break the-tablet-board-takes-the-full-height, the sideways tablet board is sized to the full page height again - the gate's one run over every situation
const L=require('../lib');const R=require('../drive/review');
const TABS=[{n:'1180x820',w:1180,h:820},{n:'1080x810',w:1080,h:810},{n:'1366x1024',w:1366,h:1024}];
const read=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const q=g&&g.getBoundingClientRect();
  const pr=document.createElement('div');pr.style.cssText='position:fixed;top:0;height:env(safe-area-inset-top)';document.body.appendChild(pr);const it=pr.getBoundingClientRect().height;pr.style.cssText='position:fixed;bottom:0;height:env(safe-area-inset-bottom)';const ib=pr.getBoundingClientRect().height;pr.remove();
  const rt=document.getElementById('root');return {t:q?Math.round(q.top*100)/100:null,b:q?Math.round(q.bottom*100)/100:null,h:q?Math.round(q.height*100)/100:null,ih:innerHeight,it,ib,scroll:rt?rt.scrollHeight-rt.clientHeight:null};});
async function open(p,ins,stand){const b=await L.launch({geo:L.geoKey({w:p.w,h:p.h,safe:'',label:p.n}),screen:{w:p.w,h:p.h},name:'270-'+p.n,store:{ct_pool:'3'}});
  if(stand)await b.ctx.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{get(){return true;},configurable:true});}catch(e){}});
  const cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:ins});
  let ok=true;try{await b.open();await R.states['moves-ply10'](b);await b.settle(1500);}catch(e){ok=false;L.note(p.n+': '+String(e).slice(0,140));}return {b,ok};}
L.run(async()=>{
  for(const p of TABS){const T=p.n+' installed sideways: ';const {b,ok}=await open(p,{top:24,bottom:20,left:0,right:0},true);const r=await read(b);
    L.say(ok&&r.it===24&&r.ib===20&&r.h>0,T+'TC-R467 PRECONDITION Review is up with insets 24/20 read back through env()',r);
    L.say(r.t>=r.it-0.5&&r.b<=r.ih-r.ib+0.5,T+'TC-R467a the board sits between the strips: '+r.t+'-'+r.b+' within '+r.it+'-'+(r.ih-r.ib),r);
    L.say(r.scroll!=null&&r.scroll<=1,T+'TC-R467b the page does not scroll (#root '+r.scroll+')',r);
    L.say(b.errs.length===0,T+'TC-R467 zero app errors',b.errs.slice(0,3));await b.browser.close();}
  {const p={n:'812x375',w:812,h:375};const {b,ok}=await open(p,{top:0,bottom:21,left:59,right:59},false);const r=await read(b);
    L.say(ok&&Math.abs(r.h-374.95)<=0.5,'812x375 phone sideways: TC-R467c the board keeps its full height ('+r.h+', 374.95 expected)',r);await b.browser.close();}
});
