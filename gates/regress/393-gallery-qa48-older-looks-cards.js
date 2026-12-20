'use strict';
// CONTROL-RECORD: ccf11f83 2026-12-20 total=37 red=2 scope=trial:7a7c950a220a how=batch 18 B3 re-run: break gates/pairs/breaks/393-rvq-quick-never-picked.diff (the Quick pick never taken, trial, CT_APP, kunal761 and se) - TC-R557qa48b (after the Quick pick the card still reads Deep) red at 375x761 and 320x568; 35 lines green
// GEOMETRY: his phone (kunal761 375x761, insets 51/31) and the small phone (se 320x568), upright. The two cards are in the UPRIGHT group.
// INPUT SPACE: VISITS the Preview gallery from Home with eight stored games for one account (ct_acctgames, nothing fetched; the newest a real
//   four-ply game so its review runs), each of the two QA48 cards played from its own ask-card at the card's own clock (an ask-card plays its steps in real time),
//   the caption read every 250 ms and the screen each step names read beside it. NEVER VISITS: his own games, the real length of a Deep review
//   on a phone (the card waits 92 s of its own clock for it; here the game is four plies), chess.com, a second device, any other card.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'.
// gates/regress/393-gallery-qa48-older-looks-cards.js - TWO OLDER LOOKS THAT STAND HAVE A CARD, AND EACH CARD DRIVES THE SCREEN ITS CAPTION NAMES.
// TC-R557qa48a..e. Batch 18 QA48 (jobs/the-44-older-looks-and-sittings-go-into-the-next-gallery-set-closed-where-replaced-carded-where-they-stand-2026-12-20;
// his Desk 222 pick A, 12:04pm ET Sun 20 Dec 2026: the phone looks that earlier batches left waiting on him go into batch 18's gallery set).
//  TC-R557qa48a RVQ and RVA are in the queue, upright group, look L20, jobs RV20 and RV23, with the step ids this gate expects.
//  TC-R557qa48b RVQ (RV20): the Deep review opens (summary up), Quick is then picked on the same card, and when the card is shown again its
//               button reads Deep with data-kept 1 - and BEFORE the Quick pick the same card read Deep with data-kept 0 (so kept is the Quick pick's doing).
//  TC-R557qa48c RVA (RV23), account chips: there are chips, and no 'Remove ...' control is inside the chips row (the denominator is the chip count).
//  TC-R557qa48d RVA, the gear: the Accounts sheet opens with at least one Remove button 44 tall or more, then a tap outside closes it,
//               and the account is still stored (nothing was removed).
//  TC-R557qa48e every caption showed in the card's order, the card's last caption is 'End of card' and the bar then goes, zero app errors.
const L=require('../lib');
const GEOS=(process.env.CT_G393_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const ONLY=(process.env.CT_G393_CARDS||'').split(',').map(s=>s.trim()).filter(Boolean);
const pg=(w,bl,res,mv)=>['[Event "Game"]','[Date "2026.09.01"]','[White "'+w+'"]','[Black "'+bl+'"]','[Result "'+res+'"]','',mv||''].join('\n');
const GAMES=[{src:'cc',acct:'alpha',white:'alpha',black:'opp1',wr:'win',tc:'blitz',date:1757000003000,pgn:pg('alpha','opp1','1-0','1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0')},
 {src:'cc',acct:'alpha',white:'opp2',black:'alpha',wr:'draw',tc:'rapid',date:1757000002000,pgn:pg('opp2','alpha','1/2-1/2')},
 {src:'cc',acct:'alpha',white:'alpha',black:'opp3',wr:'resigned',tc:'bullet',date:1757000001000,pgn:pg('alpha','opp3','0-1')}];
for(let i=4;i<=8;i++)GAMES.push({src:'cc',acct:'alpha',white:'alpha',black:'opp'+i,wr:i%2?'win':'draw',tc:'blitz',date:1757000000000-i*1000,pgn:pg('alpha','opp'+i,i%2?'1-0':'1/2-1/2')});
const STORE={ct_pool:'3',ct_ccuser:'',ct_liuser:'',ct_accts:['cc:alpha'],ct_acctgames:{'cc:alpha':GAMES},ct_bril_reset_v1:'1'};
const CARDS=[
 {id:'RVQ',n:30,h:138000,steps:['RVQ-1','RVQ-2','RVQ-3','RVQ-4','RVQ-5']},
 {id:'RVA',n:31,h:27000,steps:['RVA-1','RVA-2','RVA-3','RVA-4']},
];
const CAP=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rec-cap"]');if(!e)return null;const d=e.querySelectorAll(':scope > div');
  const head=d.length>=2?(d[d.length-2].innerText||''):'';const body=d.length>=1?(d[d.length-1].innerText||''):'';return {head:head.replace(/\s+/g,' ').trim(),body:body.replace(/\s+/g,' ').trim()};});
// what each step's screen shows, read by the app's own hooks (never by the caption's words)
const READ=()=>{const vis=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const f=document.querySelector('[data-ct="game-depth"]');
  const chips=document.querySelector('[data-ct="acct-chips"]');
  const sheet=document.querySelector('[data-ct="acct-sheet"]');
  let stored=null;try{stored=JSON.parse(localStorage.getItem('ct_accts')||'null');}catch(e){}
  return {summary:vis(document.querySelector('[data-ct="rev-summary"]')),
    face:f?(f.querySelector('[data-ct="game-depth-face"]')||f).textContent.replace(/[^A-Za-z]/g,''):null,kept:f?f.getAttribute('data-kept'):null,
    chips:chips?chips.querySelectorAll('button,[role="button"],span').length:0,chipsVis:vis(chips),
    rmInChips:chips?[...chips.querySelectorAll('button,[aria-label]')].filter(x=>/^Remove /i.test(x.getAttribute('aria-label')||x.innerText||'')).length:0,
    sheet:vis(sheet),rmH:sheet?[...sheet.querySelectorAll('[data-ct="acct-rm"]')].map(x=>Math.round(x.getBoundingClientRect().height)):[],
    stored:stored?stored.length:null};};
L.run(async()=>{
  for(const geo of GEOS){
    const g=geo==='se'?'320x568':(geo==='kunal761'?'375x761':geo);
    const b=await L.launch(L.geoOpts({geo,name:'g393-'+g,store:STORE}));await b.open();
    for(const C of CARDS){
      if(ONLY.length&&!ONLY.includes(C.id))continue;
      const tag=g+' '+C.id+': ';
      await b.page.waitForFunction(()=>!document.querySelector('[data-ct="rec-cap"]'),null,{timeout:30000}).catch(()=>{});
      await b.home();
      let opened=false;try{const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(500);opened=true;}catch(e){}
      const q=opened?await b.page.evaluate(()=>(window.__ctGallery||[]).map(x=>({id:x.id,g:x.g,looks:x.looks,jobs:x.jobs,steps:x.steps.map(s=>s.id)}))):[];
      const me=q.find(x=>x.id===C.id);
      L.say(!!me&&me.g==='up'&&me.looks.includes('L20')&&JSON.stringify(me.steps)===JSON.stringify(C.steps)&&me.jobs.includes(C.id==='RVQ'?'RV20':'RV23'),tag+'TC-R557qa48a the card is in the queue, upright, look L20, its job named, steps '+C.steps.join(','),me||null);
      const card=b.page.locator('button[data-ct="ask-card"]').filter({hasText:new RegExp('^'+C.n+' \u00b7 '+C.id+' \u00b7 ')});
      const found=opened?await card.count():0;
      L.say(found===1,tag+'TC-R557qa48a PRECONDITION the ask-card "'+C.n+' \u00b7 '+C.id+' \u00b7 ..." is there ('+found+' found)',{opened,found});
      if(found!==1){try{await (await b.galleryClose()).click({timeout:2000});}catch(e){}continue;}
      await card.first().click();const t0=Date.now();
      const seen=[],reads={};let gone=false;
      while(Date.now()-t0<C.h+15000){
        const c=await CAP(b).catch(()=>null);
        if(!c){if(seen.length){gone=true;break;}await b.settle(250);continue;}
        const m=/\u00b7\s([A-Z]{3}-\d+)\s\u00b7/.exec(' '+c.head+' ');const sid=m?m[1]:null;
        if(sid&&(!seen.length||seen[seen.length-1].id!==sid))seen.push({id:sid,words:c.body});
        if(sid){const r=await b.page.evaluate(READ).catch(()=>null);if(r)(reads[sid]||(reads[sid]=[])).push(r);}
        await b.settle(250);
      }
      const R=(id)=>reads[id]||[];
      if(C.id==='RVQ'){
        const up=[...R('RVQ-1'),...R('RVQ-2')];
        L.say(up.length>=2&&up.some(r=>r.summary),tag+'TC-R557qa48b the Deep review opened its summary after the Deep pick ('+up.filter(r=>r.summary).length+' of '+up.length+' samples with the summary up)',{n:up.length});
        const pre=R('RVQ-3').filter(r=>r.face!==null);
        L.say(pre.length>=1&&pre.some(r=>r.face==='Deep'&&r.kept==='0'),tag+'TC-R557qa48b BEFORE the Quick pick the card reads Deep with data-kept 0 ('+pre.length+' samples with the card up)',{pre:pre.slice(0,3)});
        const post=R('RVQ-4').filter(r=>r.face!==null);
        L.say(post.length>=1&&post[post.length-1].face==='Deep'&&post[post.length-1].kept==='1',tag+'TC-R557qa48b AFTER the Quick pick the card still reads Deep and says Quick was set aside (data-kept 1) ('+post.length+' samples)',{post:post.slice(-2)});
      }else{
        const a1=R('RVA-1');
        L.say(a1.length>=1&&a1.some(r=>r.chipsVis&&r.chips>0),tag+'TC-R557qa48c DENOMINATOR the account chips are on screen ('+a1.filter(r=>r.chipsVis).length+' of '+a1.length+' samples, up to '+Math.max(0,...a1.map(r=>r.chips))+' chip parts)',{a1:a1.slice(0,2)});
        L.say(a1.length>=1&&a1.every(r=>r.rmInChips===0),tag+'TC-R557qa48c no Remove control sits inside the chips row ('+a1.map(r=>r.rmInChips).join(',')+')',{a1:a1.slice(0,2)});
        const a2=R('RVA-2');
        L.say(a2.some(r=>r.sheet),tag+'TC-R557qa48d the gear opened the Accounts sheet ('+a2.filter(r=>r.sheet).length+' of '+a2.length+' samples)',{a2:a2.slice(-2)});
        L.say(a2.some(r=>r.sheet&&r.rmH.length>=1&&r.rmH.every(h=>h>=44)),tag+'TC-R557qa48d the sheet holds a Remove button, each 44 tall or more ('+JSON.stringify(a2.filter(r=>r.sheet).slice(-1).map(r=>r.rmH))+')',{a2:a2.slice(-2)});
        const a3=R('RVA-3'),a4=R('RVA-4');
        L.say(a3.length>=1&&!a3[a3.length-1].sheet,tag+'TC-R557qa48d a tap outside closed the sheet (open at the last RVA-3 sample: '+(a3.length?a3[a3.length-1].sheet:'no sample')+')',{a3:a3.slice(-2)});
        L.say([...a3,...a4].length>=1&&[...a3,...a4].every(r=>r.stored===1),tag+'TC-R557qa48d the account is still stored: nothing was removed ('+[...a3,...a4].map(r=>r.stored).join(',')+')',{});
      }
      const ids=seen.map(s=>s.id);
      L.say(JSON.stringify(ids)===JSON.stringify(C.steps),tag+'TC-R557qa48e every caption showed, in the card\'s order ('+ids.join(',')+')',{seen});
      const last=seen[seen.length-1];
      L.say(!!last&&/^End of card$/.test(last.words)&&gone,tag+'TC-R557qa48e the card ends on "End of card" and the bar then goes',{last,gone});
    }
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,g+': TC-R557qa48e zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'393-gallery-qa48-older-looks-cards');
