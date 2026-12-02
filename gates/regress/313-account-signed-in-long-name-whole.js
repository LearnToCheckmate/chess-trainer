'use strict';
// gates/regress/313-account-signed-in-long-name-whole.js - SIGNED IN WITH A LONG NAME, THE ACCOUNT SHEET AND THE MENU SHOW IT WHOLE. US-R147 / TC-R563a..c.
//
// WHY [#554 seat B4; jobs/the-account-sheet-signed-in-cuts-a-long-name-and-the-menu-hides-synced-aud-h16-2026-12-01, AUD-H16 (P3) of
// docs/app-audit-2026-11-11, its signed-in half; needsHisPick false]: with a 38-letter name and a 55-letter email the Account sheet cut both
// with an ellipsis, and the menu's account row cut '☁ synced' off the end of the email line, with Sign out 80x30 beside it. The fix: the name
// and email wrap whole in both places, and in the menu Sign out goes under the name, 44 tall.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568, signed in through gate 171's Firebase stand-in (the Firebase
// modules served from a route; a pop-up that signs in at once) with a long-named account. Every element is found by its words (the name,
// the email, 'synced', 'Sign out') - never by a data-ct this build added (CLAUDE.md, #432).
//  TC-R563a the Account sheet shows the name and the email whole: each one's text fits its own box (no clip, no ellipsis) inside the screen.
//  TC-R563b the menu's account row shows the name, the email and '☁ synced' whole and on screen.
//  TC-R563c the menu's Sign out is at least 44 tall.
// ON THE REAL TREE: 13 pass, 0 fail on trial f4cf9a86a54d (chess.jsx 661477f2facb, commit ee6af568), 2 Dec 2026 about 12:35am ET.
// CONTROL-RECORD: ee6af568 2026-12-02 total=13 red=6 scope=trial:cc5c85715e4f how=#554 seat B4 AUD-H16: THE TREE BEFORE (e9c289c2's chess.jsx, 5070760889cb) - TC-R563a, b and c red at kunal761 and 320x568: the sheet's name 375 and email 420 wide behind an ellipsis, the menu's '☁ synced' at x 435-505 past a 375 screen, Sign out 80x30; the PRECONDITIONs and error lines green on both
const L=require('../lib');
const GS='https://www.gstatic.com/firebasejs/10.12.2/';
const NAME='Maximiliana Konstantinopoulou Featherston';   // 38 letters, as the audit's
const EMAIL='maximiliana.konstantinopoulou.featherston1@example.test';   // 55 characters
const STUB={
  'firebase-app.js':'export function initializeApp(c){return {options:c};}',
  'firebase-functions.js':'export function getFunctions(){return {};} export function httpsCallable(){return async function(){return {data:null};};}',
  'firebase-firestore.js':['getFirestore','doc','collection','query','where','arrayUnion','arrayRemove'].map(n=>'export function '+n+'(){return {};}').join('\n')+'\n'+
    'export async function getDoc(){return {exists(){return false;},data(){return null;}};}\nexport async function getDocs(){return {docs:[],empty:true,forEach(){}};}\n'+
    ['setDoc','updateDoc','addDoc','deleteDoc','runTransaction'].map(n=>'export async function '+n+'(){return null;}').join('\n')+'\nexport function onSnapshot(){return function(){};}',
  'firebase-auth.js':`
const subs=[];const A={currentUser:null,authStateReady(){return Promise.resolve();}};
const USER={uid:'u-gate-313',displayName:${JSON.stringify(NAME)},email:${JSON.stringify(EMAIL)},photoURL:null,getIdToken(){return Promise.resolve('t');}};
function signedIn(){A.currentUser=USER;subs.forEach(cb=>{try{cb(USER);}catch(e){}});return {user:USER};}
export function getAuth(){return A;}
export class GoogleAuthProvider{setCustomParameters(p){this.p=p;}}
export function signInWithPopup(){return Promise.resolve(signedIn());}
export function signInWithRedirect(){return new Promise(()=>{});}
export function getRedirectResult(){return Promise.resolve(null);}
export function onAuthStateChanged(a,cb){subs.push(cb);setTimeout(()=>{try{cb(A.currentUser);}catch(e){}},0);return ()=>{};}
export async function signOut(){A.currentUser=null;subs.forEach(cb=>cb(null));}
export async function reauthenticateWithPopup(){} export async function deleteUser(){}
`};
// every element whose OWN text holds `str`: is the text whole (its box does not clip it, no ellipsis cuts it) and inside the screen?
const whole=(b,str)=>b.page.evaluate((str)=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){if(n.textContent.indexOf(str)<0)continue;const e=n.parentElement;const q=e.getBoundingClientRect();if(!(q.width>0&&q.height>0))continue;
    let hid=false;for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(s.visibility==='hidden'||s.display==='none'){hid=true;break;}}if(hid)continue;
    const r=document.createRange();r.selectNodeContents(n);const t=r.getBoundingClientRect();const s=getComputedStyle(e);
    // the clip: the nearest ancestor (or self) that hides overflow must contain the text's own ink box
    let clip=null;for(let x=e;x&&x!==document.body;x=x.parentElement){const cs=getComputedStyle(x);if(cs.overflowX!=='visible'||cs.overflowY!=='visible'){clip=x.getBoundingClientRect();break;}}
    const inClip=!clip||(t.left>=clip.left-0.5&&t.right<=clip.right+0.5&&t.top>=clip.top-0.5&&t.bottom<=clip.bottom+0.5);
    const ell=s.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+0.5;
    out.push({tag:e.tagName,txt:n.textContent.slice(0,70),w:+t.width.toFixed(1),l:+t.left.toFixed(1),r:+t.right.toFixed(1),t:+t.top.toFixed(1),b:+t.bottom.toFixed(1),inClip,ell,onScreen:t.left>=-0.5&&t.right<=innerWidth+0.5&&t.top>=-0.5&&t.bottom<=innerHeight+0.5});}
  return out;},str);
const ok=(xs)=>xs.length>0&&xs.every(x=>x.inClip&&!x.ell&&x.onScreen);
L.run(async()=>{
  for(const gk of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo:gk,name:'g313-'+gk}));
    await b.ctx.route(u=>u.href.startsWith(GS),r=>{const f=r.request().url().slice(GS.length);const body=STUB[f];return body!=null?r.fulfill({status:200,contentType:'application/javascript',body}):r.abort();});
    await b.open();let signed=false;
    try{await b.page.locator('button[title="Sign in"],button[title="Account"]').first().click();await b.settle(900);
      await b.page.locator('button:visible',{hasText:/^\s*(G\s*)?Sign in with Google\s*$/}).first().click({timeout:5000});await b.settle(1200);
      signed=await b.page.evaluate((n)=>(document.body.innerText||'').indexOf(n)>=0,NAME);}catch(e){L.note(gk+' sign in: '+String(e).slice(0,140));}
    L.say(signed,'TC-R563 '+gk+' PRECONDITION signed in through the stand-in: the 38-letter name is on screen in the Account sheet');
    const nm=await whole(b,NAME),em=await whole(b,EMAIL);
    L.say(ok(nm)&&ok(em),'TC-R563a '+gk+' the Account sheet shows the name and the email whole - no clip, no ellipsis, inside the screen (name '+JSON.stringify(nm.map(x=>[x.w,x.inClip,x.ell,x.onScreen]))+'; email '+JSON.stringify(em.map(x=>[x.w,x.inClip,x.ell,x.onScreen]))+')',{nm,em});
    try{await b.page.keyboard.press('Escape');await b.settle(400);}catch(e){}
    let menu=false;try{await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button[aria-label="Close"]')].find(e=>e.getBoundingClientRect().width>0);if(x)x.click();});await b.settle(500);
      await b.page.locator('button[aria-label="Menu and settings"]:visible').first().click();await b.settle(900);menu=await b.page.evaluate(()=>/\bMenu\b/.test(document.body.innerText||''));}catch(e){L.note(gk+' menu: '+String(e).slice(0,140));}
    const mn=await whole(b,NAME),me=await whole(b,EMAIL),sy=await whole(b,'synced');
    L.say(menu&&mn.length>0&&me.length>0&&sy.length>0,'TC-R563 '+gk+' PRECONDITION the menu is open and its account row carries the name, the email and "synced" ('+[mn.length,me.length,sy.length].join('/')+')');
    L.say(ok(mn)&&ok(me)&&ok(sy),'TC-R563b '+gk+' the menu\'s account row shows the name, the email and "☁ synced" whole and on screen (synced '+JSON.stringify(sy.map(x=>[x.l,x.r,x.inClip,x.ell,x.onScreen]))+')',{mn,me,sy});
    const so=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/^Sign out$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>0).map(x=>{const q=x.getBoundingClientRect();return {w:+q.width.toFixed(1),h:+q.height.toFixed(1)};}));
    L.say(so.length>0&&so.every(x=>x.h>=43.5),'TC-R563c '+gk+' the menu\'s Sign out is at least 44 tall ('+so.map(x=>x.w+'x'+x.h).join(', ')+')',so);
    L.say(b.errs.length===0,'TC-R563 '+gk+' zero app errors',b.errs.slice(0,3));await b.close();}
});
