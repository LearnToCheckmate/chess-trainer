'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'. Nothing asserted here reads an engine number.
// gates/regress/317-setup-sheet-fits-sideways.js - SIDEWAYS ON A PHONE THE PLAY SETUP SHEET FITS, BUILD LINE AND ALL. TC-R572a..c.
//
// WHY [#554 B2; jobs/play-setup-and-home-scroll-in-landscape-aud-r22-2026-12-01, AUD-R22 P3, the setup half - the Home half is
// docs/run-questions build__1796085192000-q29]: at 761x375 the New game sheet (two columns since DSK-09, fitted to the height by zoom
// with a 0.75 floor) sat on its floor and still scrolled - 391 in 375 against the computer and 422 in 375 online (422 in 390 at
// 844x390), the build line under Start game being what fell off. Fixed sideways on a phone (under 420 tall): the rows 8 apart (12),
// 8 under the build line (16), and online the Time row beside the opponent tiles instead of under them. Nothing is hidden and the
// live-game page under the sheet is not touched.
// WHAT IT ASSERTS, at 761x375 and 844x390, for the sheet against the computer, Pass & Play, online, and the computer's 'Choose your
// opponent' screen. Everything is found by what it says; the sheet's scroller is the fixed layer that holds the 'New game' sheet:
//  a  that scroller does not overflow (scrollHeight within 1 of its height);
//  b  the start button (Start game, or Continue online) is on screen and a tap at its centre lands on it;
//  c  DENOMINATOR the build line ('Build #...') is drawn, and it is whole (not cut by its ellipsis) and inside the screen.
// KNOW ITS LIMIT: headless Chromium; the start button is 33 to 39 tall here because the sheet is zoomed to fit (a finding filed in
// the job's whatIsLeft, deliberately not changed: a taller button brings the overflow back). The board is not on this screen.
// [#557 batch 18 LY27: that was the shrunk column. A phone held sideways draws the sheet in two halves at full size since, Start game 44 tall; gate 502 holds
// the halves, the sizes and Start game's place, and the lines here still ask what they asked: it fits, Start game takes a tap, the build line is whole.]
// CONTROL-RECORD: 44c0069e 2026-12-02 total=43 red=6 scope=trial:969c9e7a86d4 how=#554 B2 AUD-R22: the tree before (lead 90e7e896's chess.jsx) - TC-R572a red for the computer and Choose your opponent at 761x375 (391 in 375) and online at both sizes (422 in 375 and in 390), TC-R572c online at both (build line 396..406); the fix 43/0 on trial ca75db236910, and 43/0 on the merge with lead 6f9dba3c (050fb01ab965)
// CONTROL-RECORD: 44c0069e 2026-12-02 total=43 red=3 scope=trial:b56095d23aed how=#554 B2 AUD-R22 break: the online opponent block's two-row span removed - TC-R572a online at both sizes (396 in 375 and in 390) and TC-R572c online at 761x375 (378..388)
// CONTROL-RECORD: 44c0069e 2026-12-02 total=43 red=2 scope=trial:06e0ea5ded0d how=#554 B2 AUD-R22 break: the rows 12 apart again sideways - TC-R572a for the computer and Choose your opponent at 761x375 (383 in 375)
const L=require('../lib');const P=require('../drive/play');
const GEOS=(process.env.CT_G317_GEOS||'w761h375,w844h390').split(',');
const READ=(b)=>b.page.evaluate(()=>{
  const R=e=>{const q=e.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height};};
  const title=[...document.querySelectorAll('div,span')].find(e=>/^(New game|Choose your opponent)$/.test((e.innerText||'').trim())&&e.getBoundingClientRect().height>0);
  let fx=title;while(fx&&getComputedStyle(fx).position!=='fixed')fx=fx.parentElement;
  const vis=e=>e&&e.getBoundingClientRect().height>0;
  const start=fx?[...fx.querySelectorAll('button')].find(e=>vis(e)&&/^(Start game|Continue)/.test((e.innerText||'').trim())):null;
  let hit=null;if(start){const q=start.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);hit=!!h&&(h===start||start.contains(h));}
  const build=fx?[...fx.querySelectorAll('div')].find(e=>vis(e)&&e.children.length===0&&/^Build #/.test((e.innerText||'').trim())):null;
  return {found:!!fx,sh:fx?fx.scrollHeight:null,ch:fx?fx.clientHeight:null,start:start?Object.assign(R(start),{t2:(start.innerText||'').trim().slice(0,20),hit}):null,
    build:build?Object.assign(R(build),{text:build.innerText.trim(),cut:build.scrollWidth>build.clientWidth+0.5}):null,vh:innerHeight,vw:innerWidth};});
L.run(async()=>{
  for(const geo of GEOS){
    const b=await L.launch({geo,name:'g317-'+geo,store:{ct_pool:'3'}});await b.open();
    if(geo===GEOS[0])L.note('bundle on the page: '+(await b.stamp()));
    const cases=[['computer',async()=>{await P.states.setup(b);}],['pass and play',async()=>{await b.tapText(/^Pass & Play$/);}],['online',async()=>{await b.tapText(/^Online$/);}],
      ['choose your opponent',async()=>{await P.states.setup(b);await P.pickBot(b,'Pip');}]];
    for(const [k,go] of cases){const T=geo+' '+k+': ';
      let ok=true;try{await go();await b.settle(900);}catch(e){ok=false;}
      const r=await READ(b);
      L.say(ok&&r.found,T+'TC-R572a PRECONDITION the New game sheet is up and its scroller found',{found:r.found});
      L.say(r.found&&r.sh<=r.ch+1,T+'TC-R572a the sheet does not scroll ('+r.sh+' in '+r.ch+')',{sh:r.sh,ch:r.ch});
      L.say(!!r.start&&r.start.t>=-0.5&&r.start.b<=r.vh+0.5&&r.start.hit,T+'TC-R572b '+(r.start?r.start.t2:'the start button')+' is on screen and takes a tap ('+(r.start?r.start.t.toFixed(0)+'..'+r.start.b.toFixed(0)+' of '+r.vh+', '+r.start.h.toFixed(1)+' tall':'absent')+')',r.start);
      L.say(!!r.build,T+'TC-R572c DENOMINATOR the build line is drawn',{build:!!r.build});
      L.say(!!r.build&&!r.build.cut&&r.build.t>=-0.5&&r.build.b<=r.vh+0.5&&r.build.l>=-0.5&&r.build.r<=r.vw+0.5,T+'TC-R572c and it is whole and inside the screen ('+(r.build?r.build.t.toFixed(0)+'..'+r.build.b.toFixed(0)+' of '+r.vh+(r.build.cut?', cut':''):'absent')+')',r.build&&{t:r.build.t,b:r.build.b,cut:r.build.cut,text:r.build.text});
    }
    L.say(b.errs.length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'317-setup-sheet-fits-sideways');
