'use strict';
// gates/regress/339-home-one-look-and-feel-button.js (placeholder number; the lead numbers it)
// TC-R555h06 (jobs/app-audit-findings-2026-11-11, AUD-H06; his answer 'one' on B10-STYLE-BUTTON: "One 'Look and feel' button on Home
// opening the picker, with skin chosen inside it").
//
// Before #555 Home's foot row carried two appearance buttons side by side with two behaviours: 'Colors & pieces' opened the Look and feel
// picker, and 'Style' cycled the skin blind (or, without Pro, opened the account sheet). On every phone column this gate reads Home's
// buttons BY WHAT THEY SAY (text or aria-label), never by a hook this build added:
//   a  no button on Home names Style (text 'Style:' or an aria-label beginning 'Style')                      - the second button is gone
//   b  exactly one Home button names the look, and it reads 'Look and feel', at least 44 tall, inside the screen
//   c  a tap on it opens the Look and feel sheet ([data-ct="look"], there since #367) and that sheet has its Style row - so the style is
//      still one tap further, not lost
//   d  as a player WITHOUT Pro: Look and feel -> Style -> the Playful card opens the account sheet with "Playful is a Pro style" - the
//      upgrade route the old chip carried is still reachable from Home
// KNOW ITS LIMIT: as Pro, the skin switch inside the Style sheet is gate 92's and gate 119's; this gate does not re-read it.
// CONTROL-RECORD: 454980b3 2026-12-09 total=25 red=8 scope=trial:00bbd4aee66e how=(run at cfbd31b1) #555 B2, THE TREE BEFORE (c82411db's chess.jsx, trial head.js): Home carries the Style chip beside 'Colors & pieces' - TC-R555h06a and h06b red at all four phones; c and d green (the Look and feel sheet and its Style route were already there)
const L=require('../lib');const H=require('../drive/home');
const GEOS=(process.env.CT_G990_GEOS||'kunal761,390,kunal,se').split(',');
const homeBtns=(b)=>b.page.evaluate(()=>{const ov=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');if(!ov)return null;
  return [...ov.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect();return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),a:e.getAttribute('aria-label')||'',
    x:r.x,y:r.y,w:r.width,h:r.height,b:r.bottom,r:r.right};}).filter(x=>x.w>0&&x.h>0);});
L.run(async()=>{
  for(const geo of GEOS){const b=await L.launch({geo,name:'g990-'+geo});await b.open();let err=null,bs=null;
    try{await H.states['home-bottom'](b);await b.settle(500);bs=await homeBtns(b);}catch(e){err=String(e).slice(0,160);}
    L.say(!err&&!!bs&&bs.length>3,geo+': TC-R555h06 DENOMINATOR Home is up with its buttons read ('+(bs?bs.length:0)+')',{err});
    if(!bs){await b.close();continue;}
    const style=bs.filter(x=>/Style:/.test(x.t)||/^Style\b/.test(x.a));
    L.say(style.length===0,geo+': TC-R555h06a no button on Home names Style ('+style.length+': '+style.map(x=>x.a||x.t).join(' | ')+')',style);
    const look=bs.filter(x=>/Look and feel|Colou?rs & pieces/.test(x.t+' '+x.a));
    const vw=await b.page.evaluate(()=>innerWidth),vh=await b.page.evaluate(()=>innerHeight);
    L.say(look.length===1&&/^Look and feel$/.test(look[0].t)&&look[0].h>=44-0.5&&look[0].x>=-0.5&&look[0].r<=vw+0.5&&look[0].y>=0&&look[0].b<=vh+0.5,
      geo+': TC-R555h06b exactly one Home button names the look, and it reads Look and feel, at least 44 tall, on screen ('+look.map(x=>'"'+x.t+'" '+Math.round(x.w)+'x'+Math.round(x.h*10)/10).join(', ')+')',look);
    let sheet=null;try{await H.states['home-look'](b);await b.settle(400);
      sheet=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="look"]');if(!r)return null;return {styleRow:[...r.querySelectorAll('button')].some(x=>/^Style/.test((x.innerText||'').replace(/\s+/g,' ').trim()))};});}catch(e){err=String(e).slice(0,160);}
    L.say(!!sheet&&sheet.styleRow,geo+': TC-R555h06c a tap on it opens the Look and feel sheet, and the sheet has its Style row',{sheet,err});
    let acct=null;try{await H.states['home-style'](b);await b.settle(500);acct=await b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));}catch(e){err=String(e).slice(0,160);}
    L.say(!!acct&&/Playful is a Pro style/.test(acct),geo+': TC-R555h06d without Pro, Look and feel -> Style -> Playful opens the account sheet saying Playful is a Pro style',{found:acct&&/Pro style/.test(acct),err});
    L.say(b.errs.length===0,geo+': TC-R555h06 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'339-home-one-look-and-feel-button');
