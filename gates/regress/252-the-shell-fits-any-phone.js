'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: it measures the installed shell.
// gates/regress/252-the-shell-fits-any-phone.js - THE INSTALLED APP PAINTS ITS WHOLE SCREEN ON ANY PHONE, WITH NO PATTERN TO MATCH, AND A
// BROWSER TAB AND AN ANDROID INSTALL KEEP THEIR PAGE. TC-INV-15a..g, US-INV-09.
//
// WHY [#554 batch 15 item 1; jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11, reopened;
// decisions/the-screen-fit-and-board-size-job-goes-first-in-batch-15-2026-11-27]. #550 built index.html's full-screen shell and gate 90
// proved it - but gate 90 FORCES it (ct_fullh=1 stands in for the installed app and the insets reach env() before the page loads), so it
// could not see what his phone then showed. His Layout readout at 9:09pm EST Fri 27 Nov 2026: screen 375x812, inner 375x761, installed
// app, safe 51 and 31, "shell page". The signature matched and the shell was off, because it decided once, in the head, and demanded the
// page's shortfall EQUAL the top inset as env() read it at that moment; a reading not final yet turned it off for good. He asked that the
// fix find any phone by itself, for every user. So this gate forces nothing: navigator.standalone is true as on an installed iPhone app
// (an init script, the way iOS sets it), ct_fullh and ct_safe are never set, and the insets reach env() only AFTER the app has loaded.
//
// WHAT IT ASSERTS:
//  A (TC-INV-15a..c) five phones as installed iPhone apps - his 375x812 (page 761, insets 51/31), 390x844 (797, 47/34), 430x932 (873,
//    59/34), 375x667 (647, 20/0) and 320x568 (548, 20/0): the emulator reproduces the condition (page short of the screen); the shell takes
//    the screen height; body, #root and Home's fixed layer run to the screen's bottom edge; and on a tab screen (Discover) the tab bar sits
//    on that edge with the bottom inset counted once (6 + inset of padding).
//  B (TC-INV-15d) the same five phones in a browser tab (no navigator.standalone): nothing changes, the page keeps its height.
//  C (TC-INV-15e) an Android-style install (display-mode standalone, no navigator.standalone) whose page is short by system bars that
//    really take the room (76px, top inset 0): the shell stays off.
//  D (TC-INV-15f) his phone, installed: the review's waiting screen paints its board into the room the shell frees - the tab bar on the
//    812 edge, and the waiting board at least 30px wider than the same phone's 761 page gives it (or that one already at full width).
//  E (TC-INV-15g) the shell keeps its readings (window.__ctFitLog), which the Layout readout prints: a 'head' entry and a 'full' answer.
//  F (TC-INV-15h) his phone, installed, with the emulator answering as iOS does (inner 812 while the shell is on): the shell stays on over
//    eight resize passes, a keyboard switches it off and its close back on [#555 batch 16 job 1].
// KNOW ITS LIMIT: rects, not an iPhone. No rig here renders an installed iOS app; his phone check of the gallery card after the landing
// is the job's whatIsLeft.
// CONTROL-RECORD: 939d00d3 2026-12-01 total=36 red=18 scope=trial:d8dd567c060b how=#554 item 1: origin/main 939d00d3 as it ships (its index.html and app.js, the shell deciding once in the head on an exact inset match) - every TC-INV-15b, 15c and 15g line and both installed 15f lines red at the five phones (shell 0, everything ending at the page height, waiting board 238 both ways); 15a, 15d, 15e and the denominators green
// CONTROL-RECORD: a685175e 2026-12-08 total=42 red=19 scope=trial:e876a3a8ddb2 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11.json, run at base 15c04624; the real tree bundle 3f4414eb2346 passed every checked line): break the-shell-matches-the-inset-once-in-the-head, the decision demands the page's shortfall equal the top inset again and the late re-fits (timed passes, the watched inset probe) are gone, so an inset that reaches env() after the head leaves the shell off for good - the condition his 27 Nov readout showed - red: TC-INV-15b, TC-INV-15c, TC-INV-15g, TC-INV-15h, TC-INV-15f
// CONTROL-RECORD: a685175e 2026-12-08 total=42 red=1 scope=trial:606b173541ef how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11.json, run at base 15c04624; the real tree bundle 3f4414eb2346 passed every checked line): break every-install-takes-the-screen, the iPhone-only rule widened to every standalone install, so an Android app whose system bars really take the room is stretched under them - red: TC-INV-15e
// CONTROL-RECORD: a685175e 2026-12-08 total=42 red=1 scope=trial:d6478f120f83 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11.json, run at base 15c04624; the real tree bundle 3f4414eb2346 passed every checked line): break the-waiting-fit-measures-the-page, the review waiting board's fit measures against the 761 page instead of the shell's 812, so the board stays as small as in a browser tab - red: TC-INV-15f
// CONTROL-RECORD: a685175e 2026-12-08 total=17 red=2 scope=env:CT_G252_PHONES=375x812 how=on trial bundle 6fb0fcd83928, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11--555.json, run at base 15c04624; the real tree bundle 6fb0fcd83928 passed every checked line): break the-shell-switches-off-when-ios-answers, the hold is gone, so a pass that finds the page equal to the screen switches the shell off and the next switches it on again: the loop of his 4 Dec readout - red: TC-INV-15h
// CONTROL-RECORD: a685175e 2026-12-08 total=17 red=1 scope=env:CT_G252_PHONES=375x812 how=on trial bundle 6fb0fcd83928, #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11--555.json, run at base 15c04624; the real tree bundle 6fb0fcd83928 passed every checked line): break a-keyboard-keeps-the-shell-on, the hold ignores the 80 bound, so a keyboard's 312 shortfall keeps the page stretched to the screen under it - red: TC-INV-15h
const L=require('../lib');
const PHONES=[
  {n:'375x812',w:375,sh:812,h:761,it:51,ib:31,his:true},
  {n:'390x844',w:390,sh:844,h:797,it:47,ib:34},
  {n:'430x932',w:430,sh:932,h:873,it:59,ib:34},
  {n:'375x667',w:375,sh:667,h:647,it:20,ib:0},
  {n:'320x568',w:320,sh:568,h:548,it:20,ib:0},
];
const ONLY=(process.env.CT_G252_PHONES||'').split(',').filter(Boolean);
const shot=(b)=>b.page.evaluate(()=>{
  const R=(el)=>{if(!el)return null;const r=el.getBoundingClientRect();return {top:Math.round(r.top*10)/10,bottom:Math.round(r.bottom*10)/10};};
  const home=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');
  const tb=document.querySelector('[data-ct="tabbar"]');
  return {cls:document.documentElement.classList.contains('ct-fullh'),full:window.__ctFullH||0,inner:innerHeight,scr:screen.height,
    body:R(document.body),root:R(document.getElementById('root')),home:R(home),tab:R(tb),tabPadB:tb?parseFloat(getComputedStyle(tb).paddingBottom):null,
    log:(window.__ctFitLog||[]).slice()};});
async function launch(P,mode){
  // mode 'ios' = an installed iPhone app, 'tab' = a browser tab, 'android' = an Android-style install
  const b=await L.launch({geo:L.geoKey({w:P.w,h:P.h,safe:'',label:P.n+' '+mode}),screen:{w:P.w,h:P.sh},name:'252-'+mode+'-'+P.n,store:{ct_pool:'1'}});
  if(mode==='ios')await b.ctx.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{get(){return true;},configurable:true});}catch(e){}});
  if(mode==='android')await b.ctx.addInitScript(()=>{try{const mm=window.matchMedia.bind(window);window.matchMedia=(q)=>{const r=mm(q);if(/display-mode:\s*standalone/.test(q))return {matches:true,media:q,onchange:null,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){},dispatchEvent(){return false;}};return r;};}catch(e){}});
  await b.open();
  // the insets reach env() only now, after the app has loaded - the moment the old shell could no longer notice them
  const cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:mode==='android'?0:P.it,bottom:mode==='android'?0:P.ib,left:0,right:0}});
  await b.settle(900);
  return b;
}
L.run(async()=>{
  // ── A and E: installed iPhone apps
  for(const P of PHONES){if(ONLY.length&&!ONLY.includes(P.n))continue;const T=P.n+' installed: ';
    const b=await launch(P,'ios');let s=await shot(b);
    L.say(s.inner===P.h&&s.scr===P.sh,T+'TC-INV-15a the emulator reproduces the condition: a '+P.h+' page on a '+P.sh+' screen, navigator.standalone true, no ct_fullh, insets late',{inner:s.inner,screen:s.scr});
    L.say(s.cls&&s.full===P.sh,T+'TC-INV-15b the shell takes the screen height ('+s.full+') with no pattern to match',{cls:s.cls,full:s.full,log:s.log});
    L.say(!!s.body&&s.body.bottom===P.sh&&!!s.root&&s.root.bottom===P.sh&&!!s.home&&s.home.bottom===P.sh,T+'TC-INV-15c body, #root and Home paint to the screen edge '+P.sh+', no band below '+P.h,{body:s.body,root:s.root,home:s.home});
    if(P.his)L.say(s.log.length>0&&/^head /.test(s.log[0])&&s.log.some(x=>/ full$/.test(x)),T+'TC-INV-15g the shell keeps what each pass saw for the Layout readout: '+s.log.slice(0,1).concat(s.log.slice(-1)).join(' | '),{log:s.log});
    let reached=false;try{await b.tapText(/^Discover$/);await b.settle(700);s=await shot(b);reached=!!s.tab&&!s.home;}catch(e){}
    L.say(reached,T+'TC-INV-15c DENOMINATOR a tab screen was reached (Discover: the tab bar mounted and Home gone)',{tab:s.tab,home:s.home});
    L.say(reached&&s.tab.bottom===P.sh&&Math.abs(s.tabPadB-(6+P.ib))<0.6,T+'TC-INV-15c the tab bar sits on the screen edge ('+(s.tab&&s.tab.bottom)+') with the bottom inset counted once ('+s.tabPadB+' = 6 + '+P.ib+')',{tab:s.tab,padB:s.tabPadB});
    await b.browser.close();
  }
  // ── B: browser tabs keep the page
  for(const P of PHONES){if(ONLY.length&&!ONLY.includes(P.n))continue;
    const b=await launch(P,'tab');const s=await shot(b);
    L.say(!s.cls&&s.full===0&&!!s.body&&s.body.bottom===P.h&&!!s.home&&s.home.bottom===P.h,P.n+' browser tab: TC-INV-15d not installed, so nothing changes: the page keeps its '+P.h,{cls:s.cls,body:s.body,home:s.home,log:s.log});
    await b.browser.close();
  }
  // ── C: an Android-style install whose system bars take the room
  {const P={n:'412x915',w:412,sh:915,h:839,it:0,ib:0};if(!ONLY.length||ONLY.includes(P.n)){
    const b=await launch(P,'android');const s=await shot(b);
    const sa=await b.page.evaluate(()=>window.matchMedia('(display-mode: standalone)').matches&&navigator.standalone!==true);
    L.say(sa&&!s.cls&&s.full===0&&!!s.body&&s.body.bottom===P.h,P.n+' Android-style install: TC-INV-15e installed (display-mode standalone) but not an iPhone app, short by 76 with no top inset: the shell stays off and the page keeps its '+P.h,{sa,cls:s.cls,body:s.body,log:s.log});
    await b.browser.close();}}
  // ── F (TC-INV-15h) [#555 batch 16 job 1; rootCause_2026_12_04 on jobs/a-51-point-strip-at-the-bottom-of-every-page-is-never-painted-on-kunals-phone-2026-11-11]:
  // IOS ANSWERS THE SHELL. On his phone, once the shell sizes html and body to 812, iOS hands the page the whole screen (inner 375x812), so
  // a shell that reads "no gap" as "switch off" drops the page back to 761, and the next pass switches it on again - the loop his Layout
  // readout of 4 Dec printed, which cut the bars and left the strip unpainted. Blocks A to E could not see it: the emulator kept inner at
  // 761 whatever the shell did. Here the emulator answers as iOS does - inner 812 while ct-fullh is on, 761 while it is off - over eight
  // resize passes, then a keyboard (inner 500, a shortfall over 80) and its close. Asserted: the shell never changes state across the eight
  // passes, everything ends at 812 after them, the keyboard switches it off, and its close switches it back on and it stays on.
  if(!ONLY.length||ONLY.includes('375x812')){const P=PHONES[0];const T='375x812 installed, iOS answering the shell: ';
    const b=await launch(P,'ios');let s=await shot(b);
    // the page height changes and the SCREEN does not: Playwright's setViewportSize moves screen.height with the page (measured: a 500 page
    // read screen 500), which is no phone, so the page is resized through CDP with the screen pinned at 812
    const cdp=await b.ctx.newCDPSession(b.page);
    const page=async(h)=>{await cdp.send('Emulation.setDeviceMetricsOverride',{width:375,height:h,deviceScaleFactor:1,mobile:true,screenWidth:375,screenHeight:812});
      await b.page.evaluate(()=>{try{window.dispatchEvent(new Event('resize'));if(window.visualViewport)window.visualViewport.dispatchEvent(new Event('resize'));}catch(e){}});};
    L.say(s.cls&&s.full===812,T+'TC-INV-15h DENOMINATOR the shell is on before iOS answers it',{cls:s.cls,full:s.full,log:s.log});
    const states=[],inners=[];
    for(let i=0;i<8;i++){const on=await b.page.evaluate(()=>document.documentElement.classList.contains('ct-fullh'));
      await page(on?812:761);
      await b.page.waitForTimeout(250);
      const r=await b.page.evaluate(()=>({cls:document.documentElement.classList.contains('ct-fullh'),inner:innerHeight,scr:screen.height}));if(r.scr!==812)inners.push('screen'+r.scr);states.push(r.cls);inners.push(r.inner);}
    s=await shot(b);
    L.say(inners.some(x=>x===812),T+'TC-INV-15h DENOMINATOR the emulator handed the page the whole 812 screen at least once ('+inners.join(',')+')',{inners});
    L.say(states.every(x=>x===true),T+'TC-INV-15h the shell stays on across 8 passes of iOS answering it with 812 ('+states.map(x=>x?'on':'off').join(',')+')',{states,inners,log:s.log});
    L.say(s.cls&&s.full===812&&!!s.body&&s.body.bottom===812&&!!s.home&&s.home.bottom===812,T+'TC-INV-15h after the passes body and Home still end at the 812 edge (body '+(s.body&&s.body.bottom)+', Home '+(s.home&&s.home.bottom)+')',{body:s.body,home:s.home,full:s.full});
    await page(500);await b.page.waitForTimeout(300);
    const kb=await b.page.evaluate(()=>document.documentElement.classList.contains('ct-fullh'));
    L.say(kb===false,T+'TC-INV-15h a keyboard (inner 500, short of the screen by 312) switches the shell off',{kb});
    await page(761);await b.page.waitForTimeout(300);
    const back1=await b.page.evaluate(()=>document.documentElement.classList.contains('ct-fullh'));
    await page(812);await b.page.waitForTimeout(300);
    const back2=await b.page.evaluate(()=>document.documentElement.classList.contains('ct-fullh'));
    const klog=await b.page.evaluate(()=>(window.__ctFitLog||[]).slice(-6));
    L.say(back1===true&&back2===true,T+'TC-INV-15h the keyboard closed: the shell switches back on at 761 and stays on when iOS answers it with 812 ('+back1+', '+back2+')',{back1,back2,log:klog});
    await b.browser.close();
  }
  // ── D: his phone, the review's waiting screen, in a browser tab (the 761 page) and installed (the 812 shell)
  if(!ONLY.length||ONLY.includes('375x812')){const P=PHONES[0];const R=require('../drive/review');
    const wait=async(mode)=>{const b=await launch(P,mode);let w=null;
      try{await b.tile('Review');await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');localStorage.removeItem('ct_anapart');}catch(e){}});
        await b.page.locator('textarea').first().fill(R.PGN_OPERA);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:100});
        const t0=Date.now();while(Date.now()-t0<20000){if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="ana-board"]')))break;await b.page.waitForTimeout(150);}
        await b.page.waitForTimeout(600);
        w=await b.page.evaluate(()=>{const q=s=>document.querySelector(s);const bd=q('[data-ct="ana-board"]'),p=q('[data-ct="ana-wait"]'),tb=q('[data-ct="tabbar"]');if(!bd||!p)return null;
          let last=0;for(const c of p.querySelectorAll('*')){const r=c.getBoundingClientRect();if(r.height>0)last=Math.max(last,r.bottom);}
          return {bw:Math.round(bd.getBoundingClientRect().width*10)/10,panelBottom:Math.round(last*10)/10,tabTop:tb?Math.round(tb.getBoundingClientRect().top*10)/10:null,tabBottom:tb?Math.round(tb.getBoundingClientRect().bottom*10)/10:null,full:window.__ctFullH||0};});
      }catch(e){}
      await b.browser.close();return w;};
    const wt=await wait('tab'),wi=await wait('ios');
    L.say(!!wt&&wt.bw>0&&!!wi&&wi.bw>0,'375x812: TC-INV-15f DENOMINATOR the review waiting screen was reached with its board painted, in a browser tab and installed',{tab:wt,installed:wi});
    L.say(!!wi&&wi.full===812&&wi.tabBottom===812,'375x812 installed: TC-INV-15f the waiting screen\'s tab bar sits on the 812 edge (shell '+(wi&&wi.full)+', tab bar bottom '+(wi&&wi.tabBottom)+')',wi);
    // the 51pt the shell frees go to the board: the installed waiting board is wider than the same phone's 761-page one by at least 30px,
    // unless the page one is already at its full width (359)
    L.say(!!wt&&!!wi&&(wi.bw>=wt.bw+30||wt.bw>=358),'375x812 installed: TC-INV-15f the waiting board takes the room the shell frees: '+(wi&&wi.bw)+'px installed against '+(wt&&wt.bw)+'px in the 761 page',{tab:wt,installed:wi});
  }
});
