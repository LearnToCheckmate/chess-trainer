'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with ct_safe 51,31) for the upright group and its sideways turn (761x375, w761h375) for the
//   sideways group; the card list and its groups do not depend on the screen size.
// INPUT SPACE: VISITS the Preview gallery from Home, its card data (window.__ctGallery, the queue as the app built it), the two Record
//   buttons each played to RECORDING COMPLETE with the clock run fast (ct_galx) and the tap pause capped (ct_galtap), and the harness's
//   fixed-state list below the line. NEVER VISITS: his phone's own stored games (cards that look for them find nothing and go on), the
//   real timing of a card (the clock is sped up, so a step's screen may not have finished loading - this gate is about the QUEUE, the
//   order and the end, not about any one screen; the screens are each job's own gate).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/377-gallery-two-record-buttons.js - THE PREVIEW GALLERY IS TWO BUTTONS, AND EVERY LOOK HE OWES HAS A CARD IN ITS GROUP.
// TC-R556qa44a..f. Batch 17 QA44 (jobs/preview-gallery-two-record-buttons-and-a-card-for-every-look-he-owes-2026-12-15; his words 8:38-8:43pm
// EST Tue 15 Dec 2026: "properly flushed, then properly seeded ... organized conveniently for me to just be able to press click once ...
// one in landscape, one in portrait ... Don't land without it"). The looks are claude/agents/qa44/inventory.json's (B3), settled by the
// orchestrator's q10 answers (the lead, 10:38pm ET): OWED below is that settlement.
//  TC-R556qa44a the gallery shows the two Record buttons first (upright, then sideways), and no other control above the line.
//  TC-R556qa44b every owed look has a card in its group (OWED), and every owed job is served by some card (JOBS).
//  TC-R556qa44c no card sits in the wrong group: each card's looks are owed in that card's group.
//  TC-R556qa44d the flush: no 15 Dec PASS step is left (DONE), no Desk item has a card (DESK), and no card is a stub (TO BUILD).
//  TC-R556qa44e each group plays every one of its cards, in order, each through its last step, and ends on RECORDING COMPLETE.
//   SCR and PZS run on their own timers inside r() and have no step list, so 'each card ran through its last step' is EMPTY for those two:
//   for them this gate shows only that they played in order and the group went on to RECORDING COMPLETE, not that they ran to their end.
//  TC-R556qa44f the harness's fixed states are below the line, labelled '^N · <id> ·' as before.
// DESK ALSO HOLDS, since q11 (answer A, the orchestrator 1:06am ET 16 Dec): looks L17 and L10 and jobs RV37, RV15, RV2, ON1 and LY7 -
//   these five are looks the app cannot set up honestly; gate 176 proves RV37, RV15 and RV2 on every suite. RV37, RV15 and RV2 he looks at on a
//   real game in progress of his own, ON1 at his two-device sitting (Desk 207), LY7 at his computer signed out (Desk 206). No in-app stand-in.
// CT_G377_ONLY=static,up,sw narrows a probe run.
// CONTROL-RECORD: afb6fc88 2026-12-16 total=45 red=38 scope=trial:bbb4c82964d0 how=QA44 (batch 17, B2), THE TREE BEFORE: f9a3dcaf's chess.jsx (one Play all button, the 15 Dec PASS steps, DSK/SPD/DSX in the queue, no window.__ctGallery) - red on the two Record buttons (none above the line), the queue it exposes (none), per-look and per-job coverage, the groups and RECORDING COMPLETE; green only on the 8 state cards and the walk below the line, which that tree already had
// CONTROL-RECORD: 3a931f08 2026-12-16 total=43 red=36 scope=trial:bbb4c82964d0 how=QA44 q11 (batch 17, B2), re-run at this text (INP and ONU to the Desk, 29 cards) on THE TREE BEFORE QA44, f9a3dcaf's chess.jsx - red on the two Record buttons, the exposed queue, per-look and per-job coverage, the groups and RECORDING COMPLETE; green on the state cards and the walk below the line
const L=require('../lib');
const ONLY=(process.env.CT_G377_ONLY||'').split(',').filter(Boolean);
// the looks he owes and the group each is recorded in (B3's inventory, the orchestrator's q10 settlement)
const OWED={up:['L01','L03','L05','L06','L07','L08','L09','L11','L12','L13','L14','L15','L16','L18','L19','L20','L21','L22','L23','L24','L25','L26','L27','L28','L29','L30','S03'],
            sw:['L04','S01','S02','S03']};
const JOBS=['LS4','LS6','TS2','QA10','DR4','PZ7','PZ4','PZ6','PZ2','PZ8','PZ1','PZ5','LY13','LY11','LY19','LY6','PL8','PL4','HM7','RV4','RV5','RV14','RV25','RV36','RV39','RV32','RV7','RV9','RV26','RV35','RV30','RV24','RV27','RV28','RV19','BR2','BR3','BR6','BR9','RV12','RV22','RV18','RV29','LY8','LY14','HM3','PL6','LS7','HM4','LY2','LY10','RV40','LY12','LS9','PL7','TS1','LY20','DR3'];
const DONE=['BRD-1','BRD-2','DRL-1','DRL-4','HOM-1','HOM-2','LSN-4','LSN-6','LST-1','LST-4','LST-6','RVW-5','RVX-2','RVX-3','RVX-4','RVX-5','RVX-6','RVX-7','RVX-8'];
const DESK=['RV8','SC1','SC2','AC4','AC5','LY4','ON3','PL5','ON2','RV21','QA23','RV31','HM9','RV10','RV33','LY15','LY17',
  'L17','L10','RV37','RV15','RV2','ON1','LY7'];
const openGallery=async(b)=>{await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.page.waitForTimeout(500);};
L.run(async()=>{
  if(!ONLY.length||ONLY.includes('static')){
    const b=await L.launch({geo:'kunal761',name:'g377-static',store:{ct_pool:'3'}});await b.open();await openGallery(b);
    const m=await b.page.evaluate(()=>{const P=document.querySelector('[data-ct="gallery-panel"]');const line=document.querySelector('[data-ct="gal-line"]');
      const lt=line?line.getBoundingClientRect().top:Infinity;
      const above=[...(P?P.querySelectorAll('button'):[])].filter(x=>{const r=x.getBoundingClientRect();return r.height>0&&r.top<lt&&!/^Close the preview gallery$/.test(x.getAttribute('aria-label')||'')&&!/gallery-blurb-more/.test(x.getAttribute('data-ct')||'');}).map(x=>(x.getAttribute('data-ct')||'')+'|'+(x.innerText||'').trim().slice(0,40));
      const ts=[...document.querySelectorAll('button[data-ct="state-card"]')].map(x=>{const r=x.getBoundingClientRect();return {t:(x.innerText||'').split('\n')[0],below:r.top>=lt};});
      const wk=document.querySelector('[data-ct="preview-walk"]');
      return {gal:window.__ctGallery||null,above,ts,walkBelow:!!wk&&wk.getBoundingClientRect().top>=lt};});
    L.say(!!m.gal&&m.gal.length>0,'TC-R556qa44 PRECONDITION the gallery exposes its queue (window.__ctGallery): '+(m.gal?m.gal.length:0)+' cards',m.gal&&m.gal.length);
    const gal=m.gal||[];
    /* QA47 (batch 18, B3): the two Record buttons are now the FIRST TWO of five one-press items (iPhone upright, iPhone sideways, iPad upright, iPad sideways, the computer screen) and a sixth control opens the hands-on list; gate 396 owns the five and the list, this line pins that nothing ELSE sits above the line and that the two iPhone buttons still come first, upright then sideways */
    L.say(m.above.length===6&&/^gal-rec-up\|/.test(m.above[0])&&/^gal-rec-sw\|/.test(m.above[1])&&/^gal-rec-pdu\|/.test(m.above[2])&&/^gal-rec-pds\|/.test(m.above[3])&&/^gal-rec-dsk\|/.test(m.above[4])&&/^gal-hands\|/.test(m.above[5]),'TC-R556qa44a above the line: exactly the five Record buttons (iPhone upright, iPhone sideways, iPad upright, iPad sideways, the computer screen) and the hands-on opener ('+m.above.join(' ; ')+')',m.above);
    for(const g of ['up','sw'])for(const look of OWED[g]){const c=gal.filter(x=>x.g===g&&x.looks.includes(look));
      L.say(c.length>0,'TC-R556qa44b look '+look+' has a card in the '+(g==='up'?'upright':'sideways')+' group ('+(c.map(x=>x.id).join(', ')||'none')+')',c.map(x=>x.id));}
    const served=new Set(gal.flatMap(x=>x.jobs));const miss=JOBS.filter(j=>!served.has(j));
    L.say(miss.length===0,'TC-R556qa44b every owed job is served by a card ('+JOBS.length+' jobs; missing: '+(miss.join(', ')||'none')+')',miss);
    const wrong=gal.filter(x=>!(x.g==='up'||x.g==='sw')||x.looks.length===0||x.looks.some(l=>!OWED[x.g]||!OWED[x.g].includes(l)));
    L.say(wrong.length===0,'TC-R556qa44c no card sits in the wrong group: each card\'s looks are owed in its group ('+(wrong.map(x=>x.id+'['+x.g+':'+x.looks.join('/')+']').join(', ')||'none of '+gal.length)+')',wrong);
    const left=gal.flatMap(x=>x.steps.map(s=>s.id)).filter(id=>DONE.includes(id));
    L.say(left.length===0,'TC-R556qa44d flushed: no 15 Dec PASS step is left ('+(left.join(', ')||'none')+')',left);
    const desk=gal.filter(x=>x.jobs.some(j=>DESK.includes(j))||x.looks.some(l=>DESK.includes(l)));
    L.say(desk.length===0,'TC-R556qa44d no Desk-only or not-owed job has a card ('+(desk.map(x=>x.id).join(', ')||'none')+')',desk.map(x=>x.id));
    const stubs=gal.filter(x=>x.stub);
    L.say(stubs.length===0,'TC-R556qa44d no card is a stub still TO BUILD ('+(stubs.map(x=>x.id).join(', ')||'none')+')',stubs.map(x=>x.id));
    const noCap=gal.filter(x=>!x.c||x.c.length<20);
    L.say(noCap.length===0,'TC-R556qa44d every card\'s caption says what to look for (20 characters or more): '+(noCap.map(x=>x.id).join(', ')||'all '+gal.length),noCap.map(x=>x.id));
    // the inventory's 21 harness states: the 8 TS cards (k10, k8, k11 x2, A-06, US-R01, y3 x2) and the full walk's 13 screens (the walk button)
    L.say(m.ts.length===8&&m.ts.every(x=>x.below&&/^\d+ · [A-Za-z0-9-]+ · /.test(x.t))&&m.walkBelow,'TC-R556qa44f the harness fixed states sit below the line: the 8 state cards, each labelled N · id ·, and the full walk ('+m.ts.map(x=>x.t.split(' · ')[1]).join(', ')+'; walk below: '+m.walkBelow+')',m.ts.slice(0,4));
    L.say(b.errs.length===0,'TC-R556qa44 zero app errors (static)',b.errs.slice(0,3));await b.browser.close();
  }
  for(const [g,geo] of [['up','kunal761'],['sw','w761h375']]){if(ONLY.length&&!ONLY.includes(g))continue;
    const b=await L.launch({geo,name:'g377-'+g,store:{ct_pool:'3',ct_galx:'25',ct_galtap:'3000'}});await b.open();await openGallery(b);
    const want=await b.page.evaluate((g)=>(window.__ctGallery||[]).filter(x=>x.g===g).map(x=>({id:x.id,steps:x.steps.map(s=>s.id)})),g);
    // the end caption is up for 12 s of the run's clock (0.5 s at 25x), so it is caught by an observer, not by polling
    await b.page.evaluate(()=>{window.__g377done=false;new MutationObserver(()=>{const c=document.querySelector('[data-ct="rec-cap"]');if(c&&/RECORDING COMPLETE/.test(c.innerText||''))window.__g377done=true;}).observe(document.body,{subtree:true,childList:true,characterData:true});});
    await b.page.locator('[data-ct="gal-rec-'+g+'"]').click();
    const t0=Date.now();let done=false;while(Date.now()-t0<600000){await b.page.waitForTimeout(1000);done=await b.page.evaluate(()=>window.__g377done===true);if(done)break;}
    const log=await b.page.evaluate(()=>window.__ctGalLog||[]);
    const cards=log.filter(x=>x.k==='card').map(x=>x.id);const steps=log.filter(x=>x.k==='step');
    L.say(want.length>0,'TC-R556qa44e PRECONDITION the '+g+' group has cards ('+want.length+')',want.map(x=>x.id));
    L.say(done&&log.some(x=>x.k==='end'&&x.g===g),'TC-R556qa44e the '+(g==='up'?'upright':'sideways')+' group ends on RECORDING COMPLETE ('+(done?'reached':'NOT reached')+' in '+Math.round((Date.now()-t0)/1000)+' s at 25x)',{done});
    L.say(JSON.stringify(cards)===JSON.stringify(want.map(x=>x.id)),'TC-R556qa44e it played every card of the group in order ('+cards.join(', ')+')',{played:cards,want:want.map(x=>x.id)});
    const short=want.filter(c=>{const got=steps.filter(s=>s.card===c.id).map(s=>s.id);return c.steps.some(id=>!got.includes(id));});
    L.say(short.length===0,'TC-R556qa44e each card ran through its last step ('+(short.map(x=>x.id).join(', ')||'all '+want.length)+')',short.map(x=>x.id));
    L.say(b.errs.length===0,'TC-R556qa44 zero app errors ('+g+')',b.errs.slice(0,3));await b.browser.close();
  }
},'377-gallery-two-record-buttons');
