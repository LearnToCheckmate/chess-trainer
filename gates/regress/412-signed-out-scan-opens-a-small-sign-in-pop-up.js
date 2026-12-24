'use strict';
// gates/regress/412-signed-out-scan-opens-a-small-sign-in-pop-up.js - SIGNED OUT, SCAN WITH CAMERA OPENS A SMALL POP-UP (batch 18 SC3, Kunal's Desk 236 A).
//
// jobs/signed-out-scan-opens-a-small-sign-in-pop-up-2026-12-21. Signed out, a tap on Scan with camera used to open the Account sheet with a line at the
// bottom ("Sign in to scan a board."). It now opens a small pop-up headed "Sign in to scan a board" with two buttons: Sign in (closes the pop-up and opens the
// Account sheet) and Not now (closes it); a tap outside closes it too. Signed in, Scan is exactly as before: no pop-up, the file picker is asked for.
// WHAT IT ASSERTS, at kunal761 (375x761, insets 51/31) and se (320x568), on the New Game sheet (where the Scan button is):
//  a  PRECONDITION: signed out is reached (no signed-in state; the Account sheet's sign-in button is the one a signed-out app shows) and the Scan entry is painted.
//  b  tap Scan: the pop-up shows, with its heading; the Account sheet does NOT open; the board/sheet behind is where it was (the Scan button's rect is unchanged).
//  c  both buttons are at least 44 tall, inside the screen, and nothing is cut (no element's scroll size exceeds its box).
//  d  Sign in: the pop-up goes and the Account sheet opens, and its sign-in line carries no "Sign in to scan a board" text (that line goes).
//  e  Not now closes it, and a tap outside it closes it.
//  f  SIGNED IN (the harness signs in through CTCloud._emit, the same seam onAuthStateChanged uses - gate 28's way): the tap shows no pop-up and opens the picker.
// KNOW ITS LIMIT: the camera itself and iOS's own file sheet are not exercised; the picker is read as the input's click() being called.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line depends on it: the pop-up, the Account sheet and the file picker ask nothing of an engine. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: a55f9d82 2026-12-22 total=27 red=16 scope=trial:fccca4036737 how=THE TREE BEFORE (7f22881b's chess.jsx = fccca4036737, built as a trial bundle): every line that needs the pop-up goes red (b heading, Account not opened, c buttons/44/inside-screen, d no scan line, e Not now and tap outside) at both geometries, and the gate carries on
const L=require('../lib');const P=require('../drive/play');
const GEOS=(process.env.CT_G412_GEOS||'kunal761,se').split(',');
const POP='[data-ct="scan-signin"]';
async function pop(b){return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="scan-signin"]');if(!e)return null;const r=e.getBoundingClientRect();
  const q=s=>{const x=e.querySelector(s);if(!x)return null;const t=x.getBoundingClientRect();return {x:t.left,y:t.top,w:t.width,h:t.height,text:x.innerText.trim(),cut:x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1};};
  const all=[...e.querySelectorAll('*')].some(x=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1);
  return {x:r.left,y:r.top,w:r.width,h:r.height,right:r.right,bottom:r.bottom,text:e.innerText.replace(/\s+/g,' ').trim(),go:q('[data-ct="scan-signin-go"]'),no:q('[data-ct="scan-signin-no"]'),cut:all||e.scrollHeight>e.clientHeight+1,vw:innerWidth,vh:innerHeight};});}
const acctOpen=b=>b.page.evaluate(()=>/Sign in with Google|Sign-in unavailable here/.test(document.body.innerText)&&!document.querySelector('[data-ct="scan-signin"]'));
const camRect=b=>b.rect('[data-ct="scan-camera"]');
async function tapCam(b){await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="scan-camera"]');if(e)e.click();});await b.settle(350);}
// a tap on a pop-up element that may be missing: false (and the assertion after it goes red on its own) rather than a throw that hides every later line
async function tapSel(b,sel,ms){const ok=await b.page.evaluate(q=>{const e=document.querySelector(q);if(!e)return false;e.click();return true;},sel);await b.settle(ms||350);return ok;}
L.run(async()=>{
  for(const geo of GEOS){
    const T=geo+' ';
    const b=await L.launch({geo:L.geoKey(geo),name:'g412-'+geo,store:{ct_pool:'3'}});await b.open();
    await P.states['setup'](b);await b.settle(300);
    const cam0=await camRect(b);
    const signedOut=await b.page.evaluate(()=>!document.querySelector('[data-ct="scan-signin"]'));
    L.say(!!cam0&&cam0.w>0&&cam0.h>0&&signedOut&&!(await acctOpen(b)),T+'a PRECONDITION signed out (Account sheet not open) with the Scan with camera entry painted',cam0);
    await tapCam(b);
    const p=await pop(b);
    L.say(!!p&&/^Sign in to scan a board/.test(p.text),T+'b tapping Scan with camera shows the pop-up headed "Sign in to scan a board"',p&&p.text);
    L.say(!(await acctOpen(b)),T+'b ... and the Account sheet is not opened by it');
    const cam1=await camRect(b);
    L.say(!!cam0&&!!cam1&&Math.abs(cam1.x-cam0.x)<0.5&&Math.abs(cam1.y-cam0.y)<0.5&&Math.abs(cam1.w-cam0.w)<0.5&&Math.abs(cam1.h-cam0.h)<0.5,T+'b the sheet behind has not moved (Scan button '+JSON.stringify(cam0&&[cam0.x,cam0.y])+' -> '+JSON.stringify(cam1&&[cam1.x,cam1.y])+')');
    L.say(!!p&&!!p.go&&!!p.no&&p.go.text==='Sign in'&&p.no.text==='Not now',T+'c the two buttons are Sign in and Not now',p&&[p.go&&p.go.text,p.no&&p.no.text]);
    L.say(!!p&&!!p.go&&!!p.no&&p.go.h>=44&&p.no.h>=44,T+'c both buttons are at least 44 tall ('+(p&&p.go&&p.go.h)+' and '+(p&&p.no&&p.no.h)+')');
    L.say(!!p&&p.x>=-0.5&&p.right<=p.vw+0.5&&p.y>=-0.5&&p.bottom<=p.vh+0.5&&!p.cut&&!p.go.cut&&!p.no.cut,T+'c the pop-up is inside the screen and nothing in it is cut',p&&{x:p.x,right:p.right,y:p.y,bottom:p.bottom,cut:p.cut});
    // d Sign in
    await tapSel(b,'[data-ct="scan-signin-go"]');
    L.say((await pop(b))===null&&(await acctOpen(b)),T+'d Sign in closes the pop-up and opens the Account sheet');
    const said=await b.page.evaluate(()=>/Sign in to scan a board/.test(document.body.innerText));
    L.say(!said,T+'d ... and the Account sheet has no "Sign in to scan a board" line at its bottom (that line goes)');
    await b.close();
    // e Not now, and a tap outside
    const c=await L.launch({geo:L.geoKey(geo),name:'g412e-'+geo,store:{ct_pool:'3'}});await c.open();
    await P.states['setup'](c);await c.settle(300);
    await tapCam(c);const e0=await pop(c);
    await tapSel(c,'[data-ct="scan-signin-no"]',300);
    L.say(!!e0&&(await pop(c))===null&&!(await acctOpen(c)),T+'e Not now closes the pop-up and opens nothing');
    await tapCam(c);const e1=await pop(c);
    await c.page.mouse.click(4,c.geo?Math.min(c.geo.h-4,200):200);await c.settle(300);
    L.say(!!e1&&(await pop(c))===null&&!(await acctOpen(c)),T+'e a tap outside the pop-up closes it');
    // f signed in
    await c.page.evaluate(()=>{window.__picks=0;const i=document.querySelectorAll('input[type=file]')[0];if(i)i.click=function(){window.__picks++;};});
    const si=await c.page.evaluate(()=>{const C=window.CTCloud;if(!C||!C._emit)return false;C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});return true;});
    await c.settle(300);
    L.say(si===true,T+'f PRECONDITION signed in through CTCloud._emit');
    await tapCam(c);
    const f=await c.page.evaluate(()=>({picks:window.__picks,pop:!!document.querySelector('[data-ct="scan-signin"]')}));
    L.say(f.pop===false&&f.picks===1,T+'f signed in, Scan opens no pop-up and asks for the camera picker once',f);
    await c.close();
  }
});
