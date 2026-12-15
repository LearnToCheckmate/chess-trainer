'use strict';
// gates/regress/341-first-open-welcome.js (placeholder number; the lead numbers it)
// TC-R555h21 (jobs/app-audit-findings-2026-11-11, AUD-H21; his answer 'welcome' on B10-FIRST-OPEN: "Add a one-screen welcome asking level
// (new, club, strong) that sets Play strength and the first lesson").
//
// Every other gate opens with the welcome already answered (gates/lib.js seeds ct_welcome 'harness'); this one launches a TRUE first open
// (L.launch opt welcome:true, no ct_welcome in the store) and reads the screen by its words:
//   a  on a first open the welcome is up over Home: 'Welcome!', three level buttons (New to chess, I play sometimes, I'm a strong player)
//      and Skip for now, each at least 44 tall and wholly inside the screen, and nothing on it scrolls (one screen)
//   b  'I play sometimes' closes it, sets the computer's strength to 1200 (ct_elo) and records the pick (ct_welcome club); Home's NEW HERE
//      card then opens the Queen's Gambit, the club player's first lesson
//   c  after that pick a reload shows no welcome (it is asked once) - read BEFORE any lesson is opened, which would hide it anyway
//   d  Skip for now closes it, records 'skip' and leaves the strength at the app's default (800)
//   e  a RETURNING player (puzzle progress in the store, no ct_welcome - everyone who opened the app before #555) never sees it
// CONTROL-RECORD: 454980b3 2026-12-09 total=37 red=24 scope=trial:00bbd4aee66e how=(run at cfbd31b1) #555 B2, THE TREE BEFORE (c82411db's chess.jsx): no welcome on a first open - a (x3), b (x2) and d red at all four phones; c and e green (no welcome is trivially absent after a reload and for a returning player)
// SELECTOR-OPENED: welcome reading=presence B6 batch 17: TC-R555h21a needs the welcome read through this hook up, over the whole screen, with its words
const L=require('../lib');
const GEOS=(process.env.CT_G993_GEOS||'kunal761,390,kunal,se').split(',');
const read=(b)=>b.page.evaluate(()=>{const w=document.querySelector('[data-ct="welcome"]');if(!w||w.getBoundingClientRect().height<=0)return {up:false};
  const bs=[...w.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,r:r.right};});
  const sc=[w,...w.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)).length;
  const r=w.getBoundingClientRect();
  return {up:true,t:(w.innerText||'').replace(/\s+/g,' '),bs,sc,cover:r.x<=0.5&&r.y<=0.5&&r.right>=innerWidth-0.5&&r.bottom>=innerHeight-0.5,vw:innerWidth,vh:innerHeight};});
const ls=(b,k)=>b.page.evaluate((k)=>localStorage.getItem(k),k);
const LV=[/^\S+ New to chess/,/^\S+ I play sometimes/,/^\S+ I.m a strong player/,/^Skip for now$/];
L.run(async()=>{
  for(const geo of GEOS){
    {const b=await L.launch({geo,name:'g993-'+geo,welcome:true});await b.open();await b.settle(800);const m=await read(b);
      L.say(m.up&&/Welcome!/.test(m.t)&&m.cover,geo+': TC-R555h21a a first open shows the welcome over the whole screen ('+(m.up?'up':'not up')+')',{t:m.t&&m.t.slice(0,80)});
      const found=LV.map(re=>(m.bs||[]).find(x=>re.test(x.t))||null);
      L.say(found.every(Boolean),geo+': TC-R555h21a its three levels and Skip for now are there ('+(m.bs||[]).map(x=>x.t.slice(0,22)).join(' | ')+')',m.bs);
      L.say(found.every(x=>x&&x.h>=44-0.5&&x.x>=-0.5&&x.r<=m.vw+0.5&&x.y>=-0.5&&x.b<=m.vh+0.5)&&m.sc===0,geo+': TC-R555h21a each is at least 44 tall and wholly on the screen, and nothing on it scrolls ('+found.map(x=>x?Math.round(x.y)+'..'+Math.round(x.b):'-').join(', ')+'; scrollers '+m.sc+')',{found,sc:m.sc});
      if(found[1]){await b.page.locator('[data-ct="welcome"] button',{hasText:'I play sometimes'}).click();await b.settle(600);}
      const m2=await read(b);const elo=await ls(b,'ct_elo'),wk=await ls(b,'ct_welcome');
      L.say(!m2.up&&elo==='1200'&&wk==='club',geo+': TC-R555h21b I play sometimes closes it, sets the strength to 1200 and records club (ct_elo '+elo+', ct_welcome '+wk+')',{up:m2.up,elo,wk});
      /* the reload comes BEFORE NEW HERE is tapped: opening a lesson writes ct_lastlesson, which alone would hide the welcome, so a reload after it could not tell 'asked once' from 'the player now has a lesson' (pairs break asked-on-every-open came out BLIND that way) */
      await b.page.reload();await b.settle(1200);const m3=await read(b);
      L.say(!m3.up,geo+': TC-R555h21c after a pick a reload shows no welcome',{up:m3.up});
      let lesson=null;try{const nh=b.page.locator('button',{hasText:/^NEW HERE/i}).first();await nh.click();await b.settle(1500);lesson=await b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));}catch(e){lesson='ERR '+String(e).slice(0,100);}
      L.say(!!lesson&&/Queen.s Gambit/.test(lesson)&&!/Italian Game/.test(lesson.slice(0,400)),geo+': TC-R555h21b Home\'s NEW HERE then opens the Queen\'s Gambit, the club player\'s first lesson',{lesson:lesson&&lesson.slice(0,120)});
      L.say(b.errs.length===0,geo+': TC-R555h21 zero app errors (pick)',b.errs.slice(0,3));await b.close();}
    {const b=await L.launch({geo,name:'g993s-'+geo,welcome:true});await b.open();await b.settle(800);const m=await read(b);
      if(m.up){await b.page.locator('[data-ct="welcome"] button',{hasText:'Skip for now'}).click();await b.settle(500);}
      const m2=await read(b);const elo=await ls(b,'ct_elo'),wk=await ls(b,'ct_welcome');
      L.say(m.up&&!m2.up&&wk==='skip'&&(elo===null||elo==='800'),geo+': TC-R555h21d Skip for now closes it, records skip and leaves the strength at 800 (ct_elo '+elo+', ct_welcome '+wk+')',{elo,wk});
      await b.close();}
    {const b=await L.launch({geo,name:'g993r-'+geo,welcome:true,store:{'chesstrainer.progress.v1':{solved:{g0:1},streak:1,best:1,xp:10,online:0,onlineIds:{}}}});await b.open();await b.settle(900);const m=await read(b);
      L.say(!m.up,geo+': TC-R555h21e a returning player (puzzle progress, no ct_welcome) never sees the welcome',{up:m.up});
      await b.close();}
  }
},'341-first-open-welcome');
