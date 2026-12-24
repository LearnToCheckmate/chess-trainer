'use strict';
// GEOMETRY: his phone in the Home Screen app (L.HOME_SCREEN_APP: 375x761 layout in the 375x812 shell, real insets 51/31), his phone as the
//   suite measures it (kunal761) and 320x568 (se) - the width where Review keeps six and the online game's Chat stays under the row.
// INPUT SPACE: VISITS Review at move 10 (the Opera Game), Play vs the computer four plies in, Pass & Play one move in, Puzzles (puzzle 1),
//   the mistakes drill (card 1, gate 177's driver), a lesson's demo at move 4 and its practice at move 0, Tactics (card 1) and an online
//   game in progress (gate 103's stand-in cloud, ?g=ABCDE). NEVER VISITS: a finished game (its row is Review and Rematch by decision,
//   q-play-flip-gameover), the solved drill's line row, Strategy (no row of its own), the sideways rows (the same order is built in the
//   same code; not read here), a tablet.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/376-one-bottom-row-order.js - ONE BOTTOM-ROW ORDER ON EVERY BOARD SCREEN (pick A).
// TC-R556br1..br5. Batch 17 LY20 (jobs/one-bottom-row-pattern-on-every-board-screen-2026-12-15; his q6 = Desk 202 A, about 3:40pm EST
// Tue 15 Dec 2026, on B4's mock-ups claude/agents/ly20-q/). His words (12:52pm EST): "So the buttons should be consistent. Shouldn't we make
// this across the board for all the screens?" Pick A: back arrows at the left end, the screen's own buttons in the middle, then Flip, then the
// forward arrows at the right end; where a screen has no arrows, Flip is the last button.
//  TC-R556br1 PRECONDITION each screen was reached and its row is on screen with its buttons.
//  TC-R556br2 the row's buttons, by their names (aria-label), are exactly pick A's order for that screen and width.
//  TC-R556br3 every button in the row is at least 44 wide (Review's gap is 7 so its seven are 44.7 on his phone; B4 measured 43.8 at 8).
//  TC-R556br4 the row's Flip draws the app's own flip icon and turns the board (the board's text changes, and a second tap puts it back).
//  TC-R556br6 [QA44] sideways (761x375) every board screen reaches a Flip - in its row, or in its ⋯ sheet - and the Flip turns the board.
//  TC-R556br5 at 320 wide Review keeps six and Flip is in its ... sheet; the online game's Chat & video call is in the row at every width
//             (run question q8, Option 1: B4's 35.6 at 320 was the layout before ON1; five are 59.2 here and the board stays 320). The graph button that shows while Review's explanation loads is gate 299's (it is in the
//             explanation's own box now).
// CT_G376_ONLY=<screen,...> and CT_G376_GEOS narrow a probe run; CT_G376_ONLY=side runs the sideways block alone.
// CONTROL-RECORD: 0b7517de 2026-12-16 total=154 red=37 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - TC-R556br2 (the order) red on every screen at app, kunal761 and se where base's order differs, TC-R556br4 (Flip draws the flip icon and turns the board) red where base's row has no Flip (Review, Puzzles, the drill, Tactics); br3 and br5 cannot go red on base (its rows are wide and have no Flip at 320) - see the second record. The trial ce65786b6336 (0b7517de's chess.jsx) 165/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=165 red=7 scope=trial:bc5e56ac2ca7 how=LY20 (batch 17, B2), a MUTANT of the LY20 tree (Review's gap back to 8, Flip forced into Review's row at 320, Chat under the online row at 320): TC-R556br3 red at app and kunal761 Review (43.8-43.9 each) and se Review (37.7), br2 and br5 red at se Review (Flip in the row) and se online (Chat not in the row); every other line green
// CONTROL-RECORD: 67616c24 2026-12-16 total=21 red=1 scope=env:CT_G376_ONLY=side,trial:92d524364365 how=QA44 (batch 17, B2), THE TREE BEFORE: 8529a7e9's chess.jsx (sideways Tactics has Hint and Show answer and no Flip) - TC-R556br6 red at w761h375 tactics (no Flip control anywhere); the other six screens green there (their Flip in the row or the ⋯ sheet). Trial 7fcf26d73706 (67616c24's chess.jsx) 22/0
const L=require('../lib');const R=require('../drive/review'),P=require('../drive/play'),Z=require('../drive/puzzles'),D=require('../drive/lesson');const LY=require('../drive/layout');R.shareAnalysis();
const fs=require('fs'),path=require('path');const src=fs.readFileSync(path.join(__dirname,'103-online-flag-auto-end.js'),'utf8');
const STUB=new Function('return ('+src.slice(src.indexOf('const STUB=')+'const STUB='.length,src.indexOf('\nconst results=')).trim().replace(/;$/,'')+')')();
const GEOS=(process.env.CT_G376_GEOS||'app,kunal761,se').split(',');const ONLY=(process.env.CT_G376_ONLY||'').split(',').filter(Boolean);
const KEY=/^Next key moment|^No key mome/;
// [screen, how, row data-ct, the order at 360 and up, the order at 320 (null: the same)]
const SC=[
  ['review',b=>R.states['moves-ply10'](b),'rev-row1',['First move','Previous move',KEY,'Analyze this position','Flip board','Next move','Last move'],['First move','Previous move',KEY,'Analyze this position','Next move','Last move']],
  ['play',async b=>{await b.open();await P.states['cpu-4ply'](b);},'play-ctlrow',['Back','Moves','Hint','More','Flip','Forward'],null],
  ['pass-and-play',async b=>{await b.open();await P.states['pp-1'](b);},'play-ctlrow',['Back','Moves','Hint','More','Flip','Forward'],null],
  ['puzzles',async b=>{await b.open();await Z.states['train'](b);},'pz-row',['Previous move','Hint','Show move','Reset','Flip','Next move'],null],
  ['drill',async b=>{await b.open();await LY.drivers.own.states['drill'](b);},'drill-row',['Hint','Show move','Reset','Flip'],null],
  ['lesson-demo',async b=>{await b.open();await D.states['demo-m4'](b);},'lesson-icon-row',['Back a move',"Now I'll try it",'Play or pause','Analyze this line','More for this lesson','Flip board','Forward a move'],['Back a move',"Now I'll try it",'Play or pause','More for this lesson','Forward a move']],
  ['lesson-practice',async b=>{await b.open();await D.states['practice-m0'](b);},'lesson-icon-row',['Hints','Try again','Analyze this line','More for this lesson','Flip board'],null],
  ['tactics',async b=>{await b.open();await D.states['tactics'](b);},'tactics-row',['Hint','Show answer','Flip'],null],
  ['online',null,'online-actions',['Resign','Offer a draw','Leave',/^Chat & video call/,'Flip the board'],null],   // q8 Option 1 (the lead, pending his answer): the five at 320 too
];
const READ=(row)=>{const r=[...document.querySelectorAll('[data-ct="'+row+'"]')].find(e=>e.getBoundingClientRect().height>0);if(!r)return null;
  const rr=r.getBoundingClientRect();
  const bs=[...r.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&getComputedStyle(x).visibility!=='hidden';}).sort((a,c)=>a.getBoundingClientRect().left-c.getBoundingClientRect().left);
  const g=document.querySelector('[data-ct="tactics-board"]')||[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const tk=[...document.querySelectorAll('[data-ct="online-talk-open"]')].find(e=>e.getBoundingClientRect().height>0);
  return {vw:innerWidth,row:{t:rr.top,b:rr.bottom},btns:bs.map((x,i)=>{const q=x.getBoundingClientRect();x.setAttribute('data-g376',String(i));return {n:x.getAttribute('aria-label')||x.title||x.innerText.trim(),w:Math.round(q.width*10)/10,flipInk:!!x.querySelector('path[d^="M8 21V3"]')};}),
    board:g?(g.innerText||'')+'|'+[...g.querySelectorAll('img,svg')].length:null,graphInRow:!!r.querySelector('[data-ct="rev-why-graph"]'),talk:tk?(()=>{const q=tk.getBoundingClientRect();return {t:q.top,w:q.width,inRow:r.contains(tk)};})():null};};
const boardSig=(b)=>b.page.evaluate(()=>{const g=document.querySelector('[data-ct="tactics-board"]')||[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const cells=[...g.children].slice(0,8).map(c=>(c.innerText||'').trim()+':'+(c.querySelector('img,svg')?(c.querySelector('img')?c.querySelector('img').getAttribute('src').slice(-12):(c.querySelector('svg').innerHTML.length)):'-'));return cells.join(',');});
const match=(got,want)=>got.length===want.length&&want.every((w,i)=>w instanceof RegExp?w.test(got[i]):got[i]===w);
L.run(async()=>{
  for(const geo of GEOS)for(const [nm,go,row,wide,narrow] of SC){if(ONLY.length&&!ONLY.includes(nm))continue;const T=geo+' '+nm+': ';
    const opts=geo==='app'?L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name:'g376-'+nm,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'})})):{geo,name:'g376-'+geo+'-'+nm,store:{ct_pool:'3'}};
    const b=await L.launch(opts);let m=null,err=null;
    try{if(!go){await b.ctx.addInitScript(STUB,{meWhite:true,sinceMs:1000,friend:true});await b.open('index.html?g=ABCDE');await b.settle(4000);}else await go(b);await b.settle(1500);m=await b.page.evaluate(READ,row);}catch(e){err=String(e).slice(0,160);}
    const ok=!err&&!!m&&m.btns.length>0;
    L.say(ok,T+'TC-R556br1 PRECONDITION the screen was reached and its row ('+row+') holds '+(m?m.btns.length:0)+' buttons'+(err?' ('+err+')':''),m&&m.btns);
    if(!ok){await b.browser.close();continue;}
    const want=(m.vw<360&&narrow)?narrow:wide;const got=m.btns.map(x=>x.n);
    L.say(match(got,want),T+'TC-R556br2 the row reads '+got.join(' | ')+' (pick A: '+want.map(String).join(' | ')+')',got);
    const small=m.btns.filter(x=>x.w<44);
    L.say(small.length===0,T+'TC-R556br3 every button is 44 wide or more: '+m.btns.map(x=>x.w).join(', '),small);
    const fi=m.btns.findIndex(x=>/^Flip/.test(x.n));
    if(m.vw<360&&(nm==='review'||nm==='lesson-demo')){
      L.say(fi<0,T+'TC-R556br5 at 320 wide the row holds no Flip ('+got.length+' buttons)',got);
      if(nm==='review'){let inSheet=false;try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-more"]');if(e)e.click();});await b.settle(700);inSheet=await b.page.evaluate(()=>[...document.querySelectorAll('button,[role="button"],div')].some(e=>e.getBoundingClientRect().height>0&&/^Flip board$/.test((e.innerText||'').trim())));}catch(e){}
        L.say(inSheet,T+'TC-R556br5 at 320 wide Flip board is in Review\'s ... sheet',inSheet);}
    }else{
      L.say(fi>=0&&m.btns[fi].flipInk,T+'TC-R556br4 the row\'s Flip ('+(fi>=0?m.btns[fi].n:'none')+') draws the app\'s flip icon',fi>=0?m.btns[fi]:null);
      if(fi>=0){const s0=await boardSig(b);await b.page.evaluate((i)=>{const e=document.querySelector('[data-g376="'+i+'"]');if(e)e.click();},fi);await b.settle(700);const s1=await boardSig(b);
        await b.page.evaluate((i)=>{const e=document.querySelector('[data-g376="'+i+'"]');if(e)e.click();},fi);await b.settle(700);const s2=await boardSig(b);
        L.say(!!s0&&s1!==s0&&s2===s0,T+'TC-R556br4 a tap on Flip turns the board and a second puts it back ('+(s0===s1?'unchanged':'turned')+', '+(s2===s0?'back':'not back')+')',{s0:s0&&s0.slice(0,60),s1:s1&&s1.slice(0,60)});}
    }
    if(nm==='online')L.say(!!m.talk&&m.talk.inRow,T+'TC-R556br5 Chat & video call is in the row at this width (q8 Option 1: at 320 too, so the board keeps the screen width)',m.talk);
    L.say(b.errs.length===0,T+'TC-R556br zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
  /* QA44 (B1's sideways drive of the gallery's SRW card, the lead's 11:17pm ET note): EVERY BOARD SCREEN REACHES FLIP SIDEWAYS - in its own row,
     or (where the sideways row has no room for it) in that screen's ⋯ sheet, as Review's has since LY5. TC-R556br6: a Flip control is on the screen
     at rest, or the screen's ⋯ opens a sheet whose Flip is on screen or brought there by the sheet's own scroller; and a tap on it turns the board.
     Read at 761x375 (w761h375), his phone turned. */
  const SIDE=[
    ['review',b=>R.states['moves-ply10'](b),'[data-ct="rev-more"]'],
    ['play',async b=>{await b.open();await P.states['cpu-4ply'](b);},null],
    ['puzzles',async b=>{await b.open();await Z.states['train'](b);},null],
    ['drill',async b=>{await b.open();await LY.drivers.own.states['drill'](b);},null],
    ['lesson-demo',async b=>{await b.open();await D.states['demo-m4'](b);},'[aria-label="More for this lesson"]'],
    ['lesson-practice',async b=>{await b.open();await D.states['practice-m0'](b);},'[aria-label="More for this lesson"]'],
    ['tactics',async b=>{await b.open();await D.states['tactics'](b);},null],
  ];
  const FLIPS=()=>{const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&q.top>=-0.5&&q.bottom<=innerHeight+0.5&&q.left>=-0.5&&q.right<=innerWidth+0.5&&getComputedStyle(e).visibility!=='hidden';};
    return [...document.querySelectorAll('button,[role="button"]')].filter(x=>/^Flip( board| the board)?$/.test((x.getAttribute('aria-label')||x.title||(x.innerText||'').trim()))||x.getAttribute('data-ct')==='lesson-more-flip').map((x,i)=>{x.setAttribute('data-g376f',String(i));let sc=null,p=x.parentElement;while(p&&p!==document.body){const cs=getComputedStyle(p);if(/(auto|scroll)/.test(cs.overflowY)&&p.scrollHeight>p.clientHeight+1&&p.id!=='root'){sc=true;break;}p=p.parentElement;}return {i,ct:x.getAttribute('data-ct')||'',vis:vis(x),scroller:!!sc};});};
  if(!ONLY.length||ONLY.includes('side'))for(const [nm,go,more] of SIDE){const T='w761h375 '+nm+': ';
    const b=await L.launch({geo:'w761h375',name:'g376s-'+nm,store:{ct_pool:'3'}});let err=null;
    try{await go(b);await b.settle(1500);}catch(e){err=String(e).slice(0,140);}
    let f=await b.page.evaluate(FLIPS);let where='the row';
    let pick=f.find(x=>x.vis);
    if(!pick&&more){await b.page.evaluate((sel)=>{const e=document.querySelector(sel);if(e)e.click();},more);await b.settle(800);f=await b.page.evaluate(FLIPS);where='the ⋯ sheet';
      pick=f.find(x=>x.vis);if(!pick){const s2=f.find(x=>x.scroller);if(s2){await b.page.evaluate((i)=>{const e=document.querySelector('[data-g376f="'+i+'"]');if(e)e.scrollIntoView({block:'center'});},s2.i);await b.settle(400);f=await b.page.evaluate(FLIPS);pick=f.find(x=>x.vis);where='the ⋯ sheet, scrolled to';}}}
    L.say(!err&&!!pick,T+'TC-R556br6 a Flip is reachable sideways - '+(pick?'in '+where+' ('+(pick.ct||'no data-ct')+')':'none found ('+f.length+' Flip controls, none on screen'+(more?', with the ⋯ sheet opened':'')+')')+(err?' ('+err+')':''),f);
    if(pick){const s0=await boardSig(b);await b.page.evaluate((i)=>{const e=document.querySelector('[data-g376f="'+i+'"]');if(e)e.click();},pick.i);await b.settle(900);const s1=await boardSig(b);
      L.say(!!s0&&!!s1&&s1!==s0,T+'TC-R556br6 that Flip turns the board ('+(s0===s1?'unchanged':'turned')+')',{s0:s0&&s0.slice(0,50),s1:s1&&s1.slice(0,50)});}
    L.say(b.errs.length===0,T+'TC-R556br zero app errors (sideways)',b.errs.slice(0,3));await b.browser.close();}
},'376-one-bottom-row-order');
