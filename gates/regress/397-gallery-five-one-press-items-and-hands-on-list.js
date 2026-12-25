'use strict';
// GEOMETRY: his phone upright (kunal761) and sideways (w761h375) for the two iPhone items, the iPad upright (w820h1180) and sideways (w1180h820),
//   and a computer window (w1100h800) for the three others; the static block at kunal761 and at se (320x568).
// INPUT SPACE: VISITS the Preview gallery from Home, its item list (window.__ctGalItems) and hands-on list (window.__ctGalHands) as the app built them,
//   each of the five Record buttons pressed with the clock run fast (ct_galx) and the page kept at the end (ct_galstay; a recording otherwise loads the page again), the iPhone items cut to
//   their first card (ct_walkn 1) so the opening sound is reached quickly, the three newer items played whole. NEVER VISITS: a real iPad or
//   computer (the screens are the named sizes), sound actually leaving a speaker (headless Chromium has no output: what is read is that the app
//   asked for the test notes, window.__ctTestSound, and showed the line), his own games, a second device.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// CONTROL-RECORD: f7dda2f1 2026-12-21 total=11 red=9 scope=trial:60e4fa2e63a5 how=THE TREE BEFORE (5e2f8fc4's chess.jsx, CT_APP; the gate is at this commit): red on the five Record buttons and the hands-on opener (a), the five items and their cards (b: none exposed), the tap steps of BRX (f), and the harness threw at the missing hands-on opener so the hands-on, small-phone, sound and three whole-item lines never ran there (they are green only on the head, 44 pass 0 fail at trial 70681648c4b1)
// gates/regress/397-gallery-five-one-press-items-and-hands-on-list.js - THE GALLERY IS FIVE ONE-PRESS ITEMS (ONE PER DEVICE AND ORIENTATION) AND A SHORT HANDS-ON LIST.
// TC-R557qa47a..g. Batch 18 QA47 (jobs/the-next-preview-gallery-set-one-press-per-device-and-orientation-the-app-makes-every-move-2026-12-20; his words
// 9:12pm and 9:20pm EST Sat 19 Dec 2026: "one-click items ... different machines, different landscapes", "try to just make those moves automatically yourself",
// and the ringer was off).
//  TC-R557qa47a above the line: the five Record buttons in his order (iPhone upright, iPhone sideways, iPad upright, iPad sideways, the computer screen)
//               then the hands-on opener, nothing else; each Record button names its device and is enabled; the hands-on list is folded until asked for.
//  TC-R557qa47b the items as the app built them: five keys in order, the iPhone ones sound:true and the others not; the iPhone items hold every card of their
//               orientation; the iPad sideways item holds every sideways card; the iPad upright and the computer items hold upright cards only, in queue
//               order; the computer leaves out the four that are the phone's own (NOT_DESK); and no hands-on id is a card.
//  TC-R557qa47c the hands-on list: opened by its button, it holds its items (HANDS_NEED, in that order), each caption 60..260 characters and starting with what to do,
//               and every Desk sitting carried into QA47 (206 207 144 146 210) and Airplane mode, the tap outside the menu and iOS Larger Text are named.
//               Tapping one holds its caption on the bar (hide and back controls present) and the hide control clears it.
//  TC-R557qa47d THE TEST SOUND: pressing either iPhone item shows the opening frame, then a SOUND frame whose line asks for the ringer on and the volume up,
//               plays the test notes (twice) before the first card, and the other three items play none.
//  TC-R557qa47e each of iPad upright, iPad sideways and the computer screen plays EVERY card of its item in order, each through its last step, and ends on
//               RECORDING COMPLETE, with zero app errors.
//  TC-R557qa47h on the computer screen everything each step names was drawn on the screen.
//  TC-R557qa47f nothing in the five items makes a move for him to make: no step of any card of any item carries a tap pause (the app makes every move).
//  TC-R557qa47g at 320x568 the five Record buttons and the hands-on opener are all on screen or reachable by scrolling the panel, each 44 tall or more.
const L=require('../lib');const ST=require('../drive/stage')(L,{width:2});   // two of the items at a time [batch 18, B66]: the iPad's and the computer's have grown to about eight, three and seven minutes, and one after the other they outran gates.sh's 900 seconds
const ONLY=(process.env.CT_G397_ONLY||'').split(',').filter(Boolean);
const KEYS=['up','sw','pdu','pds','dsk'];
const NAMES={up:/iPhone/,sw:/iPhone/,pdu:/iPad upright/,pds:/iPad sideways/,dsk:/computer screen/};
const GEO={up:'kunal761',sw:'w761h375',pdu:'w820h1180',pds:'w1180h820',dsk:'w1100h800'};
const HANDS_NEED=['HND-DEV','HND-ON','HND-PH','HND-GIP','HND-IPD','HND-AIR','HND-OUT','HND-SHR','HND-ICN','HND-WEB','HND-SCN','HND-CPY','HND-PRV','HND-LTX','HND-CC'];   /* RE-KEYED [batch 18 QA47, B7]: + Copy moves in a lesson (LS4, it needs a real finger) and what is synced (AC6); [batch 18 SC5, B18]: + sharing a picture (RV80), which this list did not have yet, and three pictures of his own for the scan (SC5); [batch 18, B66]: + the new icon on his Home Screen (WB14) and the front page of the website (WB17), which are no screens of the app */
const NOT_DESK=['WAI','RDY','SWP','GIP','VRV'];   /* RE-KEYED: what the computer item leaves out - the long review and its card, a finger across the board, the game he plays while he looks, and the speaker in a review's bubble, which the one beside the board does not have */
const openGallery=async(b)=>{await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.page.waitForTimeout(500);};
L.run(async()=>{await L.serve();
  if(!ONLY.length||ONLY.includes('static'))ST.play('static',async()=>{
    const b=await L.launch({geo:'kunal761',name:'g397-static',store:{ct_pool:'3'}});await b.open();await openGallery(b);
    const m=await b.page.evaluate(()=>{const P=document.querySelector('[data-ct="gallery-panel"]');const line=document.querySelector('[data-ct="gal-line"]');const lt=line?line.getBoundingClientRect().top:Infinity;
      const above=[...(P?P.querySelectorAll('button'):[])].filter(x=>{const r=x.getBoundingClientRect();return r.height>0&&r.top<lt&&!/^Close the preview gallery$/.test(x.getAttribute('aria-label')||'')&&!/gallery-blurb-more/.test(x.getAttribute('data-ct')||'');}).map(x=>({d:x.getAttribute('data-ct')||'',t:(x.innerText||'').trim(),dis:!!x.disabled}));
      return {above,handsShown:document.querySelectorAll('[data-ct="hand-card"]').length,items:window.__ctGalItems||null,hands:window.__ctGalHands||null,gal:window.__ctGallery||null};});
    const want=['gal-rec-up','gal-rec-sw','gal-rec-pdu','gal-rec-pds','gal-rec-dsk','gal-hands'];
    L.say(JSON.stringify(m.above.map(x=>x.d))===JSON.stringify(want),'TC-R557qa47a above the line: the five Record buttons in his order, then the hands-on opener, nothing else ('+m.above.map(x=>x.d).join(', ')+')',m.above.map(x=>x.d));
    const rec=m.above.filter(x=>/^gal-rec-/.test(x.d));
    L.say(rec.length===5&&rec.every((x,i)=>NAMES[KEYS[i]].test(x.t)&&!x.dis)&&/upright/i.test(rec[0].t)&&/sideways/i.test(rec[1].t),'TC-R557qa47a each Record button names its device and is enabled ('+rec.map(x=>x.t.slice(0,38)).join(' ; ')+')',rec.map(x=>x.t));
    L.say(m.handsShown===0,'TC-R557qa47a the hands-on list is folded until asked for ('+m.handsShown+' shown)',m.handsShown);
    const it=m.items||[];const gal=m.gal||[];const ids=g=>gal.filter(x=>x.g===g).map(x=>x.id);const cardsOf=k=>(it.find(x=>x.k===k)||{cards:[]}).cards;
    L.say(it.length===5&&JSON.stringify(it.map(x=>x.k))===JSON.stringify(KEYS),'TC-R557qa47b five items, in order ('+it.map(x=>x.k).join(',')+')',it.map(x=>x.k));
    L.say(it.length===5&&it[0].sound&&it[1].sound&&!it[2].sound&&!it[3].sound&&!it[4].sound,'TC-R557qa47b only the two iPhone items open with the test sound',it.map(x=>x.sound));
    L.say(JSON.stringify(cardsOf('up'))===JSON.stringify(ids('up'))&&cardsOf('up').length>0&&JSON.stringify(cardsOf('sw'))===JSON.stringify(ids('sw'))&&cardsOf('sw').length>0&&ids('wd').length>0&&JSON.stringify(cardsOf('pds'))===JSON.stringify(ids('wd').concat(ids('sw'))),'TC-R557qa47b the iPhone items hold every card of their orientation, and iPad sideways its own card and then every sideways card ('+cardsOf('up').length+', '+cardsOf('sw').length+', '+cardsOf('pds').length+')');
    const up=ids('up');const pdu=cardsOf('pdu'),dsk=cardsOf('dsk');
    /* RE-KEYED [batch 18, B66]: since LY37 to LY40 the two iPad items and the computer play a card of their own first */
    L.say(ids('pd').length>0&&JSON.stringify(pdu)===JSON.stringify(ids('pd').concat(up))&&JSON.stringify(dsk)===JSON.stringify(ids('wd').concat(up.filter(x=>!NOT_DESK.includes(x))))&&NOT_DESK.every(x=>up.includes(x)),'TC-R557qa47b iPad upright holds its own card and then every upright card, and the computer its own and the same in queue order without the '+NOT_DESK.length+' that are the phone\'s own ('+pdu.length+' and '+dsk.length+' of '+up.length+')',{pdu,dsk});
    const handIds=(m.hands||[]).map(h=>h.id);
    L.say(handIds.length>0&&handIds.every(h=>!gal.some(c=>c.id===h)),'TC-R557qa47b no hands-on item is a card in the queue ('+handIds.length+' items)',handIds);
    /* RE-KEYED: a step has no pause to wait in any more (gate 468 plays both phone recordings to their end with no touch); what is read here is that no step's words ask him to do something */
    const tap=gal.flatMap(c=>c.steps.filter(s=>s.tap||/^(Tap|Play the|Press|Open|Turn|Swipe|Now you)\b|\byou (tap|press|play|swipe) now\b/.test(s.l||'')).map(s=>s.id));
    L.say(gal.length>0&&gal.flatMap(c=>c.steps).every(s=>(s.l||'').length>0)&&tap.length===0,'TC-R557qa47f no step of any card asks him to tap (the app makes every move): '+(tap.join(', ')||'none of '+gal.flatMap(c=>c.steps).length+' steps'),tap);
    // the hands-on list
    await b.page.locator('[data-ct="gal-hands"]').click();await b.page.waitForTimeout(300);
    const h=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="hand-card"]')].map(x=>({id:x.getAttribute('data-hand'),t:(x.innerText||'')})));
    L.say(h.length===HANDS_NEED.length&&JSON.stringify(h.map(x=>x.id))===JSON.stringify(HANDS_NEED),'TC-R557qa47c the hands-on list opens with its '+HANDS_NEED.length+' items ('+h.map(x=>x.id).join(', ')+')',h.map(x=>x.id));
    const caps=(m.hands||[]).map(x=>x.c);
    L.say(caps.length===HANDS_NEED.length&&caps.every(c=>c.length>=60&&c.length<=260),'TC-R557qa47c every caption says what to do in 60..260 characters ('+caps.map(c=>c.length).join(',')+')',caps.map(c=>c.length));
    const all=(m.hands||[]).flatMap(x=>x.looks).join(',');
    const need=['AC4','AC5','LY4','ON1','ON2','ON3','PL5','RV21','RV37','RV15','RV2','LY15','LY18','RV13','QA23','ON4','ON5','LS4','AC6','PZ9','RV80','SC5','WB14','WB17'];
    const miss=need.filter(x=>!all.includes(x));
    L.say(miss.length===0,'TC-R557qa47c the Desk sittings carried (206 207 144 146 210), Airplane mode, the tap outside the menu, Larger Text, Copy moves, what is synced, sharing a picture, his own three photos, the new icon and the front page are all named by an item (missing: '+(miss.join(', ')||'none')+')',miss);
    await b.page.locator('[data-hand="HND-AIR"]').click();await b.page.waitForTimeout(500);
    const cap=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rec-cap"]');return c?{t:c.innerText,done:!!c.querySelector('[data-ct="rec-cap-done"]'),back:!!c.querySelector('[data-ct="rec-cap-back"]')}:null;});
    L.say(!!cap&&/Airplane mode/.test(cap.t)&&cap.done&&cap.back,'TC-R557qa47c tapping an item holds its caption on the bar with the hide and back controls ('+(cap?cap.t.replace(/\n/g,' | ').slice(0,90):'no bar')+')',cap);
    if(cap&&cap.done){await b.page.locator('[data-ct="rec-cap-done"]').click();await b.page.waitForTimeout(300);}
    L.say(await b.page.evaluate(()=>!document.querySelector('[data-ct="rec-cap"]')),'TC-R557qa47c the hide control clears it');
    L.say(b.errs.length===0,'TC-R557qa47 zero app errors (static)',b.errs.slice(0,3));await b.browser.close();
  });
  if(!ONLY.length||ONLY.includes('small'))ST.play('small',async()=>{
    const b=await L.launch({geo:'se',name:'g397-small',store:{ct_pool:'3'}});await b.open();await openGallery(b);
    /* below 640 tall the iPad, computer and hands-on controls fold under ONE line (gate 249 TC-GL-007: six buttons pushed the first card out of its clip at 320x568): up, sideways and that line are above, and opening it shows the other four */
    const rd=()=>b.page.evaluate(()=>{const out=[];const P=document.querySelector('[data-ct="gallery-panel"]');
      for(const d of ['gal-rec-up','gal-rec-sw','gal-more','gal-rec-pdu','gal-rec-pds','gal-rec-dsk','gal-hands']){const e=document.querySelector('[data-ct="'+d+'"]');if(!e){out.push({d,miss:true});continue;}const r0=e.getBoundingClientRect();out.push({d,h:Math.round(r0.height)});}
      return {out,cw:P?P.scrollWidth<=P.clientWidth+1:false};});
    const r0=await rd();const folded=r0.out.filter(x=>!x.miss).map(x=>x.d);
    L.say(JSON.stringify(folded)===JSON.stringify(['gal-rec-up','gal-rec-sw','gal-more'])&&r0.out.filter(x=>!x.miss).every(x=>x.h>=44),'TC-R557qa47g at 320x568 the two iPhone buttons and ONE line for the rest are on screen, each 44 tall or more ('+folded.join(', ')+')',r0);
    await b.page.locator('[data-ct="gal-more"]').click();await b.page.waitForTimeout(300);
    const r=await rd();
    L.say(r.out.length===7&&r.out.every(x=>!x.miss&&x.h>=44)&&r.cw,'TC-R557qa47g opened, the five Record buttons and the hands-on opener are each 44 tall or more and nothing spills sideways ('+r.out.map(x=>x.d.replace('gal-','')+':'+(x.h||'-')).join(' ')+')',r);
    L.say(b.errs.length===0,'TC-R557qa47 zero app errors (small)',b.errs.slice(0,3));await b.browser.close();
  });
  // THE OPENING SOUND, on each of the five items: the two iPhone items must show the line and play the notes twice before their first card; the others none
  for(const k of KEYS){if(ONLY.length&&!ONLY.includes('sound')&&!ONLY.includes(k))continue;if(ONLY.length&&!ONLY.includes('sound')&&['pdu','pds','dsk'].includes(k))continue;
    if(!ONLY.length&&['pdu','pds','dsk'].includes(k))continue;   // the newer three are played whole below, and their sound line is read there
    ST.play('sound '+k,async()=>{const b=await L.launch({geo:GEO[k],name:'g397-snd-'+k,store:{ct_pool:'3',ct_galx:'25',ct_galstay:'1',ct_walkn:'1'}});await b.open();await openGallery(b);
    await b.page.evaluate(()=>{window.__g397caps=[];new MutationObserver(()=>{const c=document.querySelector('[data-ct="rec-cap"]');if(c){const t=(c.innerText||'').replace(/\s+/g,' ');const a=window.__g397caps;if(a[a.length-1]!==t)a.push(t);}}).observe(document.body,{subtree:true,childList:true,characterData:true});});
    await b.page.locator('[data-ct="gal-rec-'+k+'"]').click();
    const t0=Date.now();let done=false;while(Date.now()-t0<120000){await b.page.waitForTimeout(500);done=await b.page.evaluate(()=>(window.__g397caps||[]).some(t=>/RECORDING COMPLETE/.test(t)));if(done)break;}
    const r=await b.page.evaluate(()=>({caps:window.__g397caps||[],snd:window.__ctTestSound||0,log:window.__ctGalLog||[]}));
    const iph=(k==='up'||k==='sw');
    const iSound=r.caps.findIndex(t=>/TEST SOUND/.test(t)),iCard=r.log.findIndex(x=>x.k==='card'),iS=r.log.findIndex(x=>x.k==='sound');
    if(iph){
      L.say(done&&iSound>=0&&/ringer ON/.test(r.caps[iSound])&&/volume UP/.test(r.caps[iSound]),'TC-R557qa47d '+k+': the SOUND frame asks for the ringer on and the volume up ('+(iSound>=0?r.caps[iSound].slice(0,80):'no sound frame')+')',r.caps.slice(0,4));
      L.say(r.snd===2,'TC-R557qa47d '+k+': the test notes were played twice before the first card ('+r.snd+' plays)',r.snd);
      L.say(iS>=0&&iCard>iS&&r.caps.findIndex(t=>/^🎬?.*START/.test(t)||/RECORD (UP|SIDE)/.test(t))<iSound,'TC-R557qa47d '+k+': order is opening frame, SOUND, then the first card',{iS,iCard});
    }else L.say(done&&iSound<0&&r.snd===0&&iS<0,'TC-R557qa47d '+k+': no sound frame and no test notes',{snd:r.snd});
    L.say(b.errs.length===0,'TC-R557qa47 zero app errors (sound '+k+')',b.errs.slice(0,3));await b.browser.close();});
  }
  // THE THREE NEWER ITEMS, played whole at their own screens
  for(const k of ['pdu','pds','dsk']){if(ONLY.length&&!ONLY.includes(k)&&!ONLY.includes('play'))continue;
    ST.play(k,async()=>{const b=await L.launch({geo:GEO[k],name:'g397-'+k,store:{ct_pool:'3',ct_galx:'25',ct_galstay:'1'}});await b.ctx.addInitScript(require('../drive/aloud').VOICE({ms:60}));/* #557 LS47: headless Chromium has no voice, and five of the cards are about one: a stand-in */await b.open();await openGallery(b);
    const want=await b.page.evaluate((k)=>((window.__ctGalItems||[]).find(x=>x.k===k)||{cards:[]}).cards.map(id=>({id,steps:((window.__ctGallery||[]).find(c=>c.id===id)||{steps:[]}).steps.map(s=>s.id)})),k);
    await b.page.evaluate(()=>{window.__g397done=false;new MutationObserver(()=>{const c=document.querySelector('[data-ct="rec-cap"]');if(c&&/RECORDING COMPLETE/.test(c.innerText||''))window.__g397done=true;}).observe(document.body,{subtree:true,childList:true,characterData:true});});
    await b.page.locator('[data-ct="gal-rec-'+k+'"]').click();
    const t0=Date.now();let done=false;while(Date.now()-t0<600000){await b.page.waitForTimeout(1000);done=await b.page.evaluate(()=>window.__g397done===true);if(done)break;}
    const log=await b.page.evaluate(()=>window.__ctGalLog||[]);const cards=log.filter(x=>x.k==='card').map(x=>x.id);const steps=log.filter(x=>x.k==='step');
    L.say(want.length>0,'TC-R557qa47e PRECONDITION '+k+' has cards ('+want.length+')',want.map(x=>x.id));
    L.say(done&&log.some(x=>x.k==='end'&&x.g===k)&&log.some(x=>x.k==='group'&&x.g===k),'TC-R557qa47e '+k+' ends on RECORDING COMPLETE as its own item ('+(done?'reached':'NOT reached')+' in '+Math.round((Date.now()-t0)/1000)+' s at 25x)',{done});
    L.say(JSON.stringify(cards)===JSON.stringify(want.map(x=>x.id)),'TC-R557qa47e '+k+' played every card of its item in order ('+cards.join(', ')+')',{played:cards,want:want.map(x=>x.id)});
    const short=want.filter(c=>{const got=steps.filter(s=>s.card===c.id).map(s=>s.id);return c.steps.some(id=>!got.includes(id));});
    L.say(short.length===0,'TC-R557qa47e '+k+': each card ran through its last step ('+(short.map(x=>x.id).join(', ')||'all '+want.length)+')',short.map(x=>x.id));
    /* QA47 (batch 18, B7): a step says whether everything its words name was on the screen. Asserted on the computer, which he records; the iPad is parked, so its two are printed */
    {const miss=steps.filter(x=>!x.ok).map(x=>x.id),tapless=log.filter(x=>x.k==='tap'&&!x.ok).map(x=>x.n);if(k==='dsk')L.say(steps.length>0&&miss.length===0&&tapless.length===0,'TC-R557qa47h dsk: everything the '+steps.length+' steps name was on the computer screen, and every control was there to be tapped (missing: '+(miss.join(', ')||'none')+'; taps missed: '+(tapless.join(', ')||'none')+')',{miss,tapless});
      else L.note(k+': steps whose thing was not on the screen: '+(miss.join(', ')||'none')+'; taps missed: '+(tapless.join(', ')||'none'));}
    L.say(!log.some(x=>x.k==='sound'),'TC-R557qa47d '+k+': it opened with no sound frame');
    // the engine's WASM trap is allowed here, as in gates 14 and 393: the item walk plays review cards, and a
    // trapped search is recovered by the app (sfBestLine resolves null); any other page error still fails
    { const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)); L.say(bad.length===0,'TC-R557qa47 zero app errors ('+k+')',bad.slice(0,3)); } await b.browser.close();});
  }
  await ST.all();
},'397-gallery-five-one-press-items-and-hands-on-list');
