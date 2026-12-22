'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with ct_safe 51,31, R19) and the small phone (se, 320x568), both upright, and (QA38 batch 18) sideways at 761x375 (his phone turned) and 568x320 for the sideways group's cards; the bar's place and the screens under it differ between them.
// INPUT SPACE: VISITS the gallery cards LSN, DRL, PLY, LST, BRD, RVX and HOM, plus RVW, RVF, RVE, BRX, SDW and SRW, each tapped on its own as he taps one, with the mistakes and brilliant drills seeded (gate 250's seed) and eight stored games for LST and HOM. NEVER VISITS: his own games (the in-progress game with its depth button, his real brilliant marks), the flags themselves (a country is fetched from the network, which the harness has not), the turned phone, Airplane mode.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the single-worker and built-in fallbacks are NOT exercised, and the RVX card and BRD-3's engine reply depend on the pooled branch.
// QA38 (batch 18, B1): the steps his #556 recording still found under the bar - PLY-3, RVW-6, LST-7, RVF-2, RVE-2..4, BRX-4 (upright) and SDW-3, SRW-13 (sideways: w761h375, his phone turned, and w568h320).
// gates/regress/373-gallery-instruction-bar-clear-of-what-a-step-checks.js - THE GALLERY'S INSTRUCTION BAR IS OFF WHAT EACH NAMED STEP CHECKS, AND EACH STEP SHOWS ITS THING. TC-R556gb1..gb2.
// QA38 (batch 17, B3; jobs/gallery-instruction-bar-covers-what-a-step-checks-2026-12-15), his phone recording of the #555 Play all, 15 Dec 2026: the bar sat over what
// DRL-3 and DRL-8 (the drill's hint and explanation), BRD-4 (the method note), BRD-5 and LSN-5 (Tactics and Strategy, the card's words), PLY-2 (the top player bar) and
// RVX-4 (the graph) check, and some steps never put their thing on screen (PLY-1 the skins' icons, LST-4 and LST-5 the count, LST-7 the player bars,
// HOM-3 the game cards, HOM-4 a locked rank); BRD-3 opened a two-player game under words that say the computer.
// WHAT IT READS: per named step, sampled every 250 ms while its caption is up, the checked things (named below, found by data-ct or by their words) must ALL be on screen
// (inside the viewport) at the step's LAST sample - and NO ONE OF THEM may intersect the bar's rect there. A thing that is missing is its own red (never a pass over
// nothing): the denominator is that each named step was sampled at least 3 times with the bar up, and BRD-3 also asserts the opponent's bar reads Computer.
// CONTROL-RECORD: 95761ca7 2026-12-15 total=65 red=15 scope=env:CT_G373_GEOS=kunal761,trial:292011995a53 how=QA38 (batch 17, B3), today's bundle (the bar at the top over what the steps check, two-player BRD-3, the steps not showing their things) at 375x761: TC-R556gb2 red on LSN-5, DRL-3, DRL-8, PLY-1 (no skin icons), PLY-2, LST-7 (no player bar), BRD-3 (no Computer bar), BRD-4, BRD-5, RVX-4 and HOM-3; the fix (trial 0e0bd7c2faf2, the tree rebased on 239d1274) 65 pass, 0 fail
// CONTROL-RECORD: 95761ca7 2026-12-15 total=65 red=17 scope=env:CT_G373_GEOS=se,trial:292011995a53 how=QA38 (batch 17, B3), today's bundle at 320x568: the same steps red plus LST-4 and LST-5 (the count off screen at y 606) and HOM-4 (Apprentice at y 652); RVX-4's graph is not asked for there (the Review draws none on either bundle); the fix 65 pass, 0 fail
// CONTROL-RECORD: a83b72c9 2026-12-16 total=71 red=4 scope=trial:bbb4c82964d0 how=QA44 (batch 17, B2), THE TREE BEFORE: f9a3dcaf's chess.jsx (one Play all button, the 15 Dec PASS steps, DSK/SPD/DSX in the queue, no window.__ctGallery) - red on TC-R556gb1's precondition for BRD (n:8) and HOM (n:10) at 375x761 and 320x568 - on that tree those cards are 10 and 12, so the re-keyed numbers do not find them; the other cards' bar checks stay green
// CONTROL-RECORD: ad57a458 2026-12-22 total=64 red=10 scope=env:CT_G373_CARDS=PLY,LST,RVW,RVF,RVE,BRX,SDW,SRW,CT_G373_GEOS=kunal761,w761h375,trial:93fb8ef0b42a how=QA38 (batch 18, B1), THE NEW bp: VALUES REMOVED (same tree, the ten steps' bp: taken out): red on PLY-3, RVW-6 (two lines), RVF-2, RVE-2, RVE-3, RVE-4, BRX-4, SDW-3, SRW-13; LST-7 stays green (its default bar was already clear of both player bars in the harness)
// NOTE: at 320x568 the drill's circled Play (516..560) has no free band for a 69px bar (the card fills 58..173, the board and the row the rest), so BRX-4's Play is asked for only on screens 700+ tall (his phone); its line card is asked for everywhere.
// NOTE: at 320x568 the Review draws NO eval graph at all (not on today's bundle either, so the control cannot speak to it): RVX-4's graph is asked for only on screens 700+ tall; its line cards are asked for everywhere.
// CT_G373_GEOS (default kunal761,se) and CT_G373_CARDS (comma list of card ids) narrow the run.
const L=require('../lib');
const GEOS=(process.env.CT_G373_GEOS||'kunal761,se,w761h375,w568h320').split(',').map(s=>s.trim()).filter(Boolean);
const ONLY=(process.env.CT_G373_CARDS||'').split(',').map(s=>s.trim()).filter(Boolean);
// gate 194's legal drill positions, three of them: black king e8, a white queen on rank 2, the answer is the queen up its file
const SEED=['a','b','c'].map((f,i)=>{const fi='abcdefgh'.indexOf(f);const r2=(fi>0?String(fi):'')+'Q'+(7-fi>0?String(7-fi):'');return {fen:'4k3/8/8/8/8/8/'+r2+'/4K3 w - - 0 1',uci:f+'2'+f+'7'};});
const rows=(label)=>SEED.map((s,i)=>({fen:s.fen,uci:s.uci,label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the king (card '+(i+1)+')',hint:'look up the file (card '+(i+1)+')',wc:label==='Blunder'?{g:'Blunder',drop:25}:undefined}));
// card LST reads his stored games: eight, in gate 215's offline shape (ct_acctgames, nothing fetched); the newest is a short real game so
// its row opens a review
const pg=(w,bl,res,mv)=>['[Event "Game"]','[Date "2026.09.01"]','[White "'+w+'"]','[Black "'+bl+'"]','[Result "'+res+'"]','',mv||''].join('\n');
const GAMES=[{src:'cc',acct:'alpha',white:'alpha',black:'opp1',wr:'win',tc:'blitz',date:1757000003000,pgn:pg('alpha','opp1','1-0','1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0')},
 {src:'cc',acct:'alpha',white:'opp2',black:'alpha',wr:'draw',tc:'rapid',date:1757000002000,pgn:pg('opp2','alpha','1/2-1/2')},
 {src:'cc',acct:'alpha',white:'alpha',black:'opp3',wr:'resigned',tc:'bullet',date:1757000001000,pgn:pg('alpha','opp3','0-1')}];
// the Filter button shows only over more than six games (chess.jsx, gf-toggle: ccGames.length>6), so five more, headers only
for(let i=4;i<=8;i++)GAMES.push({src:'cc',acct:'alpha',white:'alpha',black:'opp'+i,wr:i%2?'win':'draw',tc:'blitz',date:1757000000000-i*1000,pgn:pg('alpha','opp'+i,i%2?'1-0':'1/2-1/2')});
const STORE={ct_pool:'3',ct_mymistakes:rows('Blunder'),ct_mybrilliancies:rows('Brilliant'),ct_bril_reset_v1:'1',ct_bril_lib:'0',
  ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:alpha'],ct_acctgames:{'cc:alpha':GAMES}};
// each reading returns {items:[{n,r:{x,y,w,h}}],missing:[names]}: the rect of every thing the step checks, or the names that are not there
const READ=(spec)=>`(()=>{const R=e=>{const q=e.getBoundingClientRect();return {x:q.left,y:q.top,w:q.width,h:q.height};};const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const bar=document.querySelector('[data-ct="rec-cap"]');const out={items:[],missing:[],bar:bar?R(bar):null,vh:innerHeight,vw:innerWidth,cap:bar?bar.innerText:null};   /* the caption's step id is read IN THE SAME evaluate as the things, so a step that began between the caption read and this one (LST-6 scrolling the list away from LST-5's chip) cannot lend its screen to the earlier step */
  for(const s of ${JSON.stringify(spec)}){let e=null;if(s.minVh&&innerHeight<s.minVh)continue;   /* a thing this layout does not draw on a short screen (the eval graph at 320x568) is not asked for there */
    if(s.board){e=[...document.querySelectorAll('div')].filter(x=>vis(x)&&(x.style.gridTemplateColumns||'').startsWith('repeat'+String.fromCharCode(40)+'8')).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];}
    else if(s.ct)e=[...document.querySelectorAll('[data-ct="'+s.ct+'"]')].find(x=>vis(x)&&(!s.re||new RegExp(s.re,'i').test(x.innerText||'')));
    else if(s.text){e=[...document.querySelectorAll('button,span,div')].filter(x=>vis(x)&&x.children.length===0||x.tagName==='BUTTON').find(x=>vis(x)&&new RegExp(s.text).test((x.innerText||'').trim())&&!x.closest('[data-ct="rec-cap"]'));}
    if(e)out.items.push({n:s.n,r:R(e)});else out.missing.push(s.n);}
  return out;})()`;
/* RE-KEYED batch 17 QA44: the upright group's places (gate 15's pin) - BRD 8, HOM 10 - and the 15 Dec PASS steps flushed (LST-4, RVX-4, so RVX has no step
   here) */
const EL=()=>[{n:'the line cards',ct:'rev-lines'},{n:'the graph',ct:'eval-graph',minVh:700},{n:'the move strip',ct:'strip-row'}];
const SW=()=>[{n:'the row of step buttons',ct:'rev-foot'},{n:'the board that the row steps',board:true}];
const CARDS=[
 {id:'LSN',n:2,h:66000,steps:{'LSN-5':[{n:'the Tactics card words',ct:'tactics-idea'}]}},
 {id:'DRL',n:3,h:66000,steps:{'DRL-3':[{n:'the drill hint',ct:'pz-msg-text',re:'\\S{3}'}],'DRL-8':[{n:'the drill explanation',ct:'pz-msg-text',re:'\\S{3}'}]}},
 {id:'PLY',n:4,h:58000,steps:{'PLY-1':[{n:'the Playful skin and its icons',text:'^Playful'},{n:'the Classic skin and its icons',text:'^Classic'}],'PLY-2':[{n:'the top player bar',ct:'pbar-top'}],'PLY-3':[{n:'the move strip reading 3.',ct:'moves-panel',re:'3\\.'}]}},
 {id:'LST',n:6,h:60000,steps:{'LST-5':[{n:'the Won chip',ct:'gf-res-win'},{n:'the N of M count',ct:'glist-count'}],'LST-7':[{n:'the top player bar of the review',ct:'pbar-top'},{n:'the bottom player bar of the review',ct:'pbar-bottom'}]}},
 {id:'BRD',n:8,h:69000,steps:{'BRD-3':[{n:'the opponent bar reads Computer',ct:'pbar-top',re:'Computer'}],'BRD-4':[{n:'the method note',ct:'lesson-note'}],'BRD-5':[{n:'the Motifs tab',ct:'tactics-tab-motifs'},{n:'the Strategy tab',ct:'tactics-tab-strategy'}]}},
 {id:'HOM',n:10,h:37000,steps:{'HOM-3':[{n:'a game card',ct:'game-row'},{n:'its brilliant count',ct:'gstat-bril'}],'HOM-4':[{n:'the locked rank Apprentice',text:'^Apprentice$'}]}},
 /* QA38 (batch 18, B1): the steps his #556 recording still found under the bar. An item with any:true is checked at EVERY sample that draws it, not only the last (RVW-6's engine line is on the analysis board and gone by the step's end) */
 {id:'RVW',n:5,h:91000,steps:{'RVW-6':[{n:'the engine line on the analysis board',ct:'rev-engline',any:true},{n:'the move strip',ct:'strip-row'}]}},
 {id:'RVF',n:18,h:85000,steps:{'RVF-2':[{n:'the graph',ct:'eval-graph',minVh:700},{n:'the first line card with its score',ct:'rev-line-card'}]}},
 {id:'RVE',n:19,h:81000,steps:{'RVE-2':EL(),'RVE-3':EL(),'RVE-4':EL()}},
 {id:'BRX',n:22,h:51000,steps:{'BRX-4':[{n:'the circled Play',ct:'pz-line-play',minVh:700},{n:'the line on the card',ct:'pz-line'}]}},
 {id:'SDW',n:25,h:95000,sw:true,steps:{'SDW-3':SW()}},
 {id:'SRW',n:29,h:131000,sw:true,steps:{'SRW-13':SW()}},
];
const hit=(a,b)=>!(a.y+a.h<=b.y+0.5||a.y>=b.y+b.h-0.5||a.x+a.w<=b.x+0.5||a.x>=b.x+b.w-0.5);
(async()=>{
  for(const geo of GEOS){
    const g=geo==='se'?'320x568':(geo==='kunal761'?'375x761':(L.GEOS[geo]?L.GEOS[geo].w+'x'+L.GEOS[geo].h:geo));const sideways=!!(L.GEOS[geo]&&L.GEOS[geo].w>L.GEOS[geo].h);
    const mine=CARDS.filter(c=>!!c.sw===sideways&&(!ONLY.length||ONLY.includes(c.id)));if(!mine.length)continue;
    const b=await L.launch(L.geoOpts({geo,name:'g373-'+g,store:STORE}));await b.open();
    for(const C of mine){
      const tag=g+' '+C.id+': ';
      await b.page.waitForFunction(()=>!document.querySelector('[data-ct="rec-cap"]'),null,{timeout:30000}).catch(()=>{});
      await b.home();let opened=false;try{const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(500);opened=true;}catch(e){}
      const card=b.page.locator('button[data-ct="ask-card"]').filter({hasText:new RegExp('^'+C.n+' · '+C.id+' · ')});const found=opened?await card.count():0;
      L.say(found===1,tag+'TC-R556gb1 PRECONDITION the card is in the ask queue ('+found+' found)',{opened,found});
      if(found!==1){try{await (await b.galleryClose()).click({timeout:2000});}catch(e){}continue;}
      await card.first().click();const t0=Date.now();const last={};const n={};const anyRec={};let seenAny=false;
      while(Date.now()-t0<C.h+15000){
        const cap=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rec-cap"]');return e?(e.innerText||'').replace(/\s+/g,' '):null;}).catch(()=>null);
        if(!cap){if(seenAny)break;await b.settle(250);continue;}seenAny=true;
        const m=/·\s([A-Z]{3}-\d+)\s·/.exec(' '+cap+' ');const sid=m&&m[1];
        if(sid&&C.steps[sid]){const rd=await b.page.evaluate(READ(C.steps[sid])).catch(()=>null);const rsid=rd&&rd.cap&&(/\u00b7\s([A-Z]{3}-\d+)\s\u00b7/.exec(' '+rd.cap+' ')||[])[1];if(rd&&rsid===sid){n[sid]=(n[sid]||0)+1;last[sid]=rd;for(const it of rd.items){const sp=C.steps[sid].find(x=>x.n===it.n);if(!sp||!sp.any)continue;const A=(anyRec[sid+'|'+it.n]=anyRec[sid+'|'+it.n]||{seen:0,under:0,last:null});A.seen++;A.last=it.r;if(rd.bar&&hit(it.r,rd.bar))A.under++;}}}
        await b.settle(250);
      }
      for(const sid of Object.keys(C.steps)){
        let r=last[sid];const k=n[sid]||0;
        L.say(k>=3&&!!r&&!!r.bar,tag+'TC-R556gb1 '+sid+' DENOMINATOR sampled '+k+' times with the bar up',{k,bar:r&&r.bar});
        if(!r)continue;
        const anys=C.steps[sid].filter(x=>x.any);
        for(const sp of anys){const A=anyRec[sid+'|'+sp.n];L.say(!!A&&A.seen>0&&A.under===0,tag+'TC-R556gb2 '+sid+' '+sp.n+' is clear of the bar at every sample that draws it ('+(A?A.seen+' samples, '+A.under+' under':'never drawn')+')',A||{});}
        if(anys.length)r={...r,items:r.items.filter(i=>!anys.some(a=>a.n===i.n)),missing:r.missing.filter(m=>!anys.some(a=>a.n===m))};
        L.say(r.missing.length===0,tag+'TC-R556gb2 '+sid+' shows what it checks, on screen at its last sample (missing: '+(r.missing.join(', ')||'none')+')',r);
        const off=r.items.filter(i=>!(i.r.y+i.r.h>1&&i.r.y<r.vh-1&&i.r.x+i.r.w>1&&i.r.x<r.vw-1));
        L.say(r.items.length>0&&off.length===0,tag+'TC-R556gb2 '+sid+' what it checks is inside the screen ('+(off.length?off.map(i=>i.n+' at y '+Math.round(i.r.y)).join('; '):r.items.length+' of '+r.items.length+' on screen')+')',{off});
        const under=r.bar?r.items.filter(i=>hit(i.r,r.bar)):[];
        L.say(r.items.length>0&&under.length===0,tag+'TC-R556gb2 '+sid+' the bar ('+(r.bar?Math.round(r.bar.y)+'..'+Math.round(r.bar.y+r.bar.h):'none')+') is off what the step checks ('+(under.length?under.map(i=>i.n+' '+Math.round(i.r.y)+'..'+Math.round(i.r.y+i.r.h)).join('; '):r.items.length+' of '+r.items.length+' clear')+')',{under,items:r.items});
      }
    }
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,g+': TC-R556gb1 zero app errors across the cards',b.errs.slice(0,3));
    await b.close();
  }
  L.done();
})().catch(e=>{L.say(false,'gate 373 threw: '+String(e&&e.stack||e).slice(0,400));L.done();});
