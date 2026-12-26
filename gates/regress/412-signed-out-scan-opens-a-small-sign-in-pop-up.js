'use strict';
// gates/regress/412-signed-out-scan-opens-a-small-sign-in-pop-up.js - SCAN ASKS NOBODY TO SIGN IN; THE SMALL SIGN-IN WINDOW IT HAD IS PLAY NEARBY'S.
//
// RE-KEYED batch 18 SC5 [jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23]. The file keeps its name. It was built for SC3 (his Desk 236 A, 21 Dec): signed out, a tap on
// Scan with camera opened a small pop-up "Sign in to scan a board" (Sign in, Not now), because a photo was read by a service that only an account may call. The phone reads the
// photo itself now, so nobody needs an account for it: signed out or signed in, a tap goes straight to the camera or the photos. The window itself stays in the app for the doors
// that do need an account (AC8, gate 439: Friends, Play nearby, Tournaments), and what this gate asserted of it is asserted on Play nearby's.
// WHAT IT ASSERTS, at kunal761 (375x761, insets 51/31) and se (320x568), on the New Game sheet:
//  a  PRECONDITION: signed out is reached (no window up, the Account sheet not open) and both scan buttons are painted.
//  b  signed out, a tap on Scan with camera and one on Upload a photo each ask the phone for a picture at once: no window, no Account sheet, no word about signing in, and the
//     sheet has not moved (the Scan button's rect is unchanged).
//  c  Play nearby, signed out: the window comes under its own title; both its buttons are at least 44 tall, inside the screen, and nothing is cut.
//  d  Sign in: the window goes and the Account sheet opens.
//  e  Not now closes it, and a tap outside it closes it; neither opens anything.
//  f  SIGNED IN (the harness signs in through CTCloud._emit, the same seam onAuthStateChanged uses): the two scan buttons do what they did signed out.
// KNOW ITS LIMIT: the camera itself and iOS's own file sheet are not exercised; asking for a picture is read as the input's click() being called.
// CONTROL: none has run on this shape yet (the record of 22 Dec was of the window on Scan); its two breaks are in gates/pairs/jobs/signed-out-scan-opens-a-small-sign-in-pop-up-2026-12-21.json.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line depends on it: the window, the Account sheet and the file picker ask nothing of an engine. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 0b642105 2026-12-26 total=12 red=1 scope=env:CT_G412_GEOS=kunal761,trial:0e633eafe763 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/signed-out-scan-opens-a-small-sign-in-pop-up-2026-12-21.json, break scan-asks-to-sign-in-again: signed out, a tap on either scan button opens the small sign-in window again instead of asking for a picture - red: "kunal761 b signed out, Scan with camera and Upload a photo each ask the phone..."; each of them passes on the code as it stands (23 of 23 in the checks' own run, k1)
const L=require('../lib');const P=require('../drive/play');
const GEOS=(process.env.CT_G412_GEOS||'kunal761,se').split(',');
const WIN='[data-ct="scan-signin"]';
async function pop(b){return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="scan-signin"]');if(!e)return null;const r=e.getBoundingClientRect();
  const q=s=>{const x=e.querySelector(s);if(!x)return null;const t=x.getBoundingClientRect();return {x:t.left,y:t.top,w:t.width,h:t.height,text:x.innerText.trim(),cut:x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1};};
  const all=[...e.querySelectorAll('*')].some(x=>x.scrollWidth>x.clientWidth+1||x.scrollHeight>x.clientHeight+1);
  return {x:r.left,y:r.top,w:r.width,h:r.height,right:r.right,bottom:r.bottom,text:e.innerText.replace(/\s+/g,' ').trim(),go:q('[data-ct="scan-signin-go"]'),no:q('[data-ct="scan-signin-no"]'),cut:all||e.scrollHeight>e.clientHeight+1,vw:innerWidth,vh:innerHeight};});}
const acctOpen=b=>b.page.evaluate(()=>/Sign in with Google|Sign-in unavailable here/.test(document.body.innerText)&&!document.querySelector('[data-ct="scan-signin"]'));
const camRect=b=>b.rect('[data-ct="scan-camera"]');
// the two pickers count their click() and open nothing: 0 is the camera's, 1 the photos'
const count=b=>b.page.evaluate(()=>{window.__picks=[0,0];[...document.querySelectorAll('input[type=file]')].slice(0,2).forEach((i,n)=>{i.click=function(){window.__picks[n]++;};});return document.querySelectorAll('input[type=file]').length;});
const picks=b=>b.page.evaluate(()=>window.__picks||null);
// a button found by its words, tapped where it is painted; false when it is not there (the assertion after it goes red and the gate carries on)
async function tap(b,words,ms,inside){const h=await b.page.evaluate(([w,inside])=>{const e=[...document.querySelectorAll((inside?inside+' ':'')+'button')].find(x=>(x.innerText||'').replace(/\s+/g,' ').trim().endsWith(w)&&x.getBoundingClientRect().width>1);if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},[words,inside||'']);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(ms||400);return true;}
const says=b=>b.page.evaluate(()=>/Sign in to /.test(document.body.innerText));
// both scan buttons, one after the other: what each asked for, and what else came up
async function scans(b){const n=await count(b),r0=await camRect(b);const c=await tap(b,'Scan with camera'),p1=await picks(b),w1=await pop(b),a1=await acctOpen(b);const u=await tap(b,'Upload a photo'),p2=await picks(b),w2=await pop(b),a2=await acctOpen(b),said=await says(b),r1=await camRect(b);
  return {n,c,u,p1,p2,up:!!w1||!!w2||a1||a2,said,still:!!r0&&!!r1&&['x','y','w','h'].every(k=>Math.abs(r0[k]-r1[k])<0.5),r0,r1};}
const right=(s)=>s.n===2&&s.c&&s.u&&String(s.p1)==='1,0'&&String(s.p2)==='1,1'&&!s.up;
L.run(async()=>{
  for(const geo of GEOS){
    const T=geo+' ';
    const b=await L.launch({geo:L.geoKey(geo),name:'g412-'+geo,store:{ct_pool:'3'}});await b.open();
    await P.states['setup'](b);await b.settle(300);
    const cam0=await camRect(b),up0=await b.rect('[data-ct="scan-upload"]');
    L.say(!!cam0&&cam0.w>0&&cam0.h>0&&!!up0&&up0.w>0&&(await pop(b))===null&&!(await acctOpen(b)),T+'a PRECONDITION signed out (no window, no Account sheet) with Scan with camera and Upload a photo painted',{cam0,up0});
    const s0=await scans(b);
    L.say(right(s0)&&!s0.said,T+'b signed out, Scan with camera and Upload a photo each ask the phone for a picture at the first tap: no window, no Account sheet, no word about signing in (camera, photos asked: '+s0.p1+' then '+s0.p2+')',s0);
    L.say(s0.still,T+'b and the sheet has not moved (Scan button '+JSON.stringify(s0.r0&&[s0.r0.x,s0.r0.y])+' -> '+JSON.stringify(s0.r1&&[s0.r1.x,s0.r1.y])+')');
    // c the window, on the door that keeps it
    const t0=await tap(b,'Play nearby');const p=await pop(b);
    L.say(t0&&!!p&&/^Sign in to play nearby/.test(p.text)&&!(await acctOpen(b)),T+'c Play nearby, signed out, shows the small window under its own title, and not the Account sheet ("'+(p?p.text:'nothing')+'")',p&&p.text);
    L.say(!!p&&!!p.go&&!!p.no&&p.go.text==='Sign in'&&p.no.text==='Not now'&&p.go.h>=44&&p.no.h>=44,T+'c its two buttons are Sign in and Not now, each at least 44 tall ('+(p&&p.go&&p.go.h)+' and '+(p&&p.no&&p.no.h)+')',p&&[p.go&&p.go.text,p.no&&p.no.text]);
    L.say(!!p&&!!p.go&&!!p.no&&p.x>=-0.5&&p.right<=p.vw+0.5&&p.y>=-0.5&&p.bottom<=p.vh+0.5&&!p.cut&&!p.go.cut&&!p.no.cut,T+'c the window is inside the screen and nothing in it is cut',p&&{x:p.x,right:p.right,y:p.y,bottom:p.bottom,cut:p.cut});
    // e Not now, and a tap outside; then d, which leaves the sheet up
    const n1=p?await tap(b,'Not now',300,WIN):false;const gone=(await pop(b))===null&&!(await acctOpen(b));
    L.say(!!p&&n1&&gone,T+'e Not now closes it and opens nothing');
    const t1=await tap(b,'Play nearby');const e1=await pop(b);await b.page.mouse.click(4,b.geo?Math.min(b.geo.h-4,200):200);await b.settle(300);
    L.say(t1&&!!e1&&(await pop(b))===null&&!(await acctOpen(b)),T+'e a tap outside it closes it and opens nothing');
    const t2=await tap(b,'Play nearby');const e2=await pop(b);const g=e2?await tap(b,'Sign in',400,WIN):false;
    L.say(t2&&!!e2&&g&&(await pop(b))===null&&(await acctOpen(b)),T+'d Sign in closes it and opens the Account sheet');
    await b.close();
    // f signed in
    const c=await L.launch({geo:L.geoKey(geo),name:'g412f-'+geo,store:{ct_pool:'3'}});await c.open();
    await P.states['setup'](c);await c.settle(300);
    const si=await c.page.evaluate(()=>{const C=window.CTCloud;if(!C||!C._emit)return false;C._emit({uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:null});return !!C.user;});
    await c.settle(300);
    L.say(si===true,T+'f PRECONDITION signed in through CTCloud._emit');
    const s1=await scans(c);
    L.say(right(s1)&&s1.still,T+'f signed in, the two buttons do the same ('+s1.p1+' then '+s1.p2+')',s1);
    await c.close();
  }
});
