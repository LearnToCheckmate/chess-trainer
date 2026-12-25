'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for every journey; 320x568 for the sign-in button while it waits. The question is WHEN
//   the Firebase files load and what a call made before them does, which the screen size does not change.
// INPUT SPACE: VISITS a first visit, a returning signed-in player, an invite link (?g=), a server review's link (?review=, its switch on), a sign-in
//   coming back from Google by redirect (with the account, and empty), the first tap on Sign in while the files are still coming (a browser tab, and
//   the Home Screen app), two taps on it, the files refused, and files that never answer. The page before and after this change mixed with the
//   other's app (block M: a returning visit can be served one from the network and the other from the phone's cache). NEVER VISITS: Google, the real
//   Firebase files, Firestore's rules, Safari (how long after a tap it still opens a pop-up is not measured; block P plays the refusal).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/435-cloud-files-after-home.js - THE FIREBASE FILES COME AFTER HOME, AND EVERY CALL THAT NEEDS THEM WAITS. TC-SP4C-1..13.
// #557 SP4 part C (jobs/spd-04-code-split-the-app-bundle-2026-12-15; claude/agents/SP4-split-design-557.md section 10, item 1).
// WHY: index.html imported the four Firebase files (about 180 KB on the wire) in its head, so on a first visit they shared the line with app.js and
//   Home came 0.86 s later for them (4.47 s against 3.61, CPU 4x, 1.6 Mbit/s, 150 ms). Now they are asked for once Home is drawn - or at once when
//   this start needs them (an account on the device, a link, a sign-in coming back) - and a call made before they have run waits for them instead of answering 'cloud-not-ready'.
// HOW: the four addresses are answered here with stand-ins (gates 171 and 428's way: the page's content security policy still sees www.gstatic.com),
//   and this gate holds them, lets them go, refuses them or never answers. window.__cl keeps every call the stand-ins received.
//  TC-SP4C-1 on a first visit Home's tiles are drawn before any Firebase file is asked for; then all four are, also when a picture on the page
//            never arrives and the page never finishes loading.
//  TC-SP4C-2 Sign in tapped twice while the files are held: no message, no pop-up yet, the button says "Opening sign-in…" whole; when they come, ONE
//            pop-up, and he is signed in. A pop-up the browser refuses by then goes on by redirect, as a refused one does today.
//  TC-SP4C-3 the same first tap in the Home Screen app: one redirect when they come, no pop-up, and the mark for the way back is left.
//  TC-SP4C-4 back from Google by redirect the files are asked for at once, before Home is drawn; with the account he is signed in with no message,
//            and back with nothing the sign-in line says so - with the files slow both times.
//  TC-SP4C-5 a returning signed-in player: the files are asked for at once, as before (his sync and his Pro look come no later); and with the files
//            slow, his account's progress comes down and this device's is saved, once they are in.
//  TC-SP4C-6 an invite link asks for the files at once and joins the game when they are in: the opponent's name is on screen, he has the free side.
//  TC-SP4C-7 a server review's link asks for the files at once and watches that review when they are in.
//  TC-SP4C-8 every call that answered 'cloud-not-ready' waits (23 of them, and since ON8 a block, its end and a report): made early each is made once when the files are in, with its own arguments, and its
//            answer comes back; and when the files cannot be loaded each answers 'cloud-not-ready', as before.
//  TC-SP4C-9 the seven watches: made early each is made when the files are in and can still be stopped; stopped before that it is never made.
//  TC-SP4C-10 the files refused: Home works, Sign in says today's message within seconds, and a later tap, the files back, signs in.
//  TC-SP4C-11 files that never answer: Sign in says today's message after the wait (20 s) and the button is itself again.
//  TC-SP4C-12 the page before this change with this app, and this page with the app before it: Home opens and Sign in signs in, both ways.
//  TC-SP4C-13 zero app errors in every launch.
// CT_G435_ONLY=<letters> runs some blocks (probes and pairs only; never the graded run). CT_INDEX=<path> serves another index.html (the controls).
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=45 red=1 scope=trial:25ab6ef4c873 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--cloud-files-after-home.json, break the-files-come-in-front-of-home-again: every start asks for the files at once, so a first visit shares its line with them again and Home comes later - red: TC-SP4C-1; the real code (bundle 25ab6ef4c873) 45 of 45 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=45 red=7 scope=trial:57d4be24220f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--cloud-files-after-home.json, break an-early-call-is-refused: a call made before the files have run is refused as it used to be, and now there are seconds in which that can happen: the first tap on Sign in fails - red: TC-SP4C-11, TC-SP4C-2, TC-SP4C-3, TC-SP4C-10; the real code (bundle 25ab6ef4c873) 45 of 45 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=45 red=4 scope=trial:57d4be24220f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--cloud-files-after-home.json, break a-link-waits-for-home: an invite, a review link and the way back from Google wait for Home before the files are asked for, so the game or the account comes later than it does today - red: TC-SP4C-5, TC-SP4C-4, TC-SP4C-6; the real code (bundle 25ab6ef4c873) 45 of 45 in the same run
const L=require('../lib');const fs=require('fs'),path=require('path'),vm=require('vm'),cp=require('child_process'),os=require('os');
const ONLY=process.env.CT_G435_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
const REF_SHA='135b2e43';   // the app as it shipped before this change (#556's close-out)
const GS='https://www.gstatic.com/firebasejs/10.12.2/';const UID='u-gate-435',NAME='Gate Player';
const IDX=process.env.CT_INDEX||path.join(L.ROOT,'index.html');const PAGE=fs.readFileSync(IDX,'utf8');
const WAITS=['signIn','gameCreate','gameJoin','mmFind','proCheckout','proPortal','friendRequest','friendAccept','friendDecline','friendRemove','blockAdd','blockEnd','reportSend','handleMine','handleClaim','handleResolve','handlesOf','askWhy','reviewQueue','reviewStop','nearbyJoin','nearbyMine','nearbyLeave'/* SS6 of batch 18's final read (B43): his own entry is asked for, and Stop waits like the rest */,'tourHas','tourSee','tourCreate','tourJoin','tourLeave','tourStart','tourPlay','tourLeft','tourWrite'/* PL19 */,'deleteAccount','feedbackSend'];
const WATCHES={gameWatch:1,proWatch:0,friendsWatch:0,blocksWatch:0,reviewWatch:1,nearbyList:1,tourList:0,tourWatch:1,tourGame:1};   // how many arguments come before the callback
// ── the stand-ins: an account that is signed in at the start or signs in by a tap, and documents kept in memory ──
const STUB=(cfg)=>({
  'firebase-app.js':'window.__cl=window.__cl||{calls:[],watch:[]};export function initializeApp(c){return {options:c};}',
  'firebase-functions.js':'export function getFunctions(){return {};} export function httpsCallable(f,n){return async function(d){window.__cl.calls.push("fn:"+n);return {data:null};};}',
  'firebase-auth.js':'const P='+JSON.stringify(cfg)+';const S=[];const USER={uid:'+JSON.stringify(UID)+',displayName:'+JSON.stringify(NAME)+',email:"gate435@example.test",photoURL:null,getIdToken(){return Promise.resolve("t");}};\n'+
    'const W=()=>(window.__cl=window.__cl||{calls:[],watch:[]});const A={currentUser:P.signedIn?USER:null,authStateReady(){return Promise.resolve();}};window.__cl=W();\n'+
    'const inn=()=>{A.currentUser=USER;S.forEach(f=>{try{f(USER);}catch(e){}});return {user:USER};};export function getAuth(){return A;} export class GoogleAuthProvider{setCustomParameters(){}}\n'+
    'export function signInWithPopup(){W().calls.push("popup");return P.popup?Promise.reject({code:P.popup}):Promise.resolve(inn());} export function signInWithRedirect(){W().calls.push("redirect");return new Promise(()=>{});}\n'+
    'export function getRedirectResult(){W().calls.push("getRedirectResult");return Promise.resolve(P.redirect==="user"?inn():null);}\n'+
    'export function onAuthStateChanged(a,cb){S.push(cb);setTimeout(()=>{try{cb(A.currentUser);}catch(e){}},0);return ()=>{};} export async function signOut(){A.currentUser=null;S.forEach(f=>f(null));} export async function reauthenticateWithPopup(){} export async function deleteUser(){}\n',
  'firebase-firestore.js':'const D=new Map(Object.entries('+JSON.stringify(cfg.docs||{})+'));const W=()=>(window.__cl=window.__cl||{calls:[],watch:[]});const C=(x)=>x===undefined?undefined:JSON.parse(JSON.stringify(x));const subs=new Set();\n'+
    'const snap=(p)=>({id:p.split("/").pop(),ref:{path:p},exists(){return D.has(p);},data(){return D.has(p)?C(D.get(p)):undefined;}});const mix=(p,d,m)=>{const b=(m&&D.has(p))?C(D.get(p)):{};for(const k of Object.keys(d||{})){const v=d[k];if(v&&v.__u)b[k]=(Array.isArray(b[k])?b[k]:[]).concat(v.__u);else if(v!==undefined)b[k]=C(v);}D.set(p,b);W().calls.push("write:"+p);for(const s of [...subs])if(s.t.path===p)setTimeout(s.fire,0);};\n'+
    'export function getFirestore(){return {};} export function doc(a,...p){return {path:p.join("/")};} export function collection(a,...p){return {path:p.join("/"),coll:true};} export function query(c){return c;} export function where(){return {};} export function arrayUnion(...i){return {__u:i};} export function arrayRemove(){return {};}\n'+
    'export async function getDoc(r){W().calls.push("read:"+r.path);return snap(r.path);} export async function getDocs(q){const ds=[...D.keys()].filter(p=>p.indexOf(q.path+"/")===0&&p.slice(q.path.length+1).indexOf("/")<0).map(snap);return {docs:ds,empty:!ds.length,size:ds.length,forEach(f){ds.forEach(f);}};}\n'+
    'export async function setDoc(r,d,o){mix(r.path,d,!!(o&&(o.merge||o.mergeFields)));} export async function updateDoc(r,d){mix(r.path,d,true);} export async function deleteDoc(r){D.delete(r.path);} export async function addDoc(c,d){const p=c.path+"/a"+D.size;mix(p,d);return {id:p.split("/").pop(),path:p};} export async function runTransaction(a,f){const w=[];const out=await f({get:async(r)=>{W().calls.push("read:"+r.path);return snap(r.path);},set(r,d,o){w.push([r.path,d,!!(o&&(o.merge||o.mergeFields))]);return this;},update(r,d){w.push([r.path,d,true]);return this;},delete(r){w.push([r.path]);return this;}});for(const [p,d,m] of w){if(d===undefined)D.delete(p);else mix(p,d,m);}return out;}\n'+
    'export function onSnapshot(t,cb){W().watch.push(t.path);const s={t,fire:async()=>{try{cb(t.coll?await getDocs(t):snap(t.path));}catch(e){}}};subs.add(s);setTimeout(s.fire,0);return ()=>{subs.delete(s);};}\n'+
    'window.__cldoc=(p)=>D.has(p)?C(D.get(p)):null;'});
// ── the wire: mode 'hold' (no answer until release), 'ok', 'fail'; at: when each file was first asked for, on the page's own clock ──
const wire=async(b,cfg,mode)=>{const net={mode,at:{},held:[],release(){const h=net.held.splice(0);net.mode='ok';h.forEach(f=>f());},files(){return Object.keys(net.at);}};const S=STUB(cfg);
  await b.ctx.route(u=>u.href.startsWith(GS),async(r)=>{const f=r.request().url().slice(GS.length).split('?')[0];if(!(f in net.at))net.at[f]=Date.now();if(net.mode==='hold')await new Promise(ok=>net.held.push(ok));
    if(net.mode==='fail'||S[f]==null)await r.abort('failed').catch(()=>{});else await r.fulfill({status:200,contentType:'application/javascript',body:S[f]}).catch(()=>{});});return net;};
const TIMER=(m)=>{window.__homeAt=null;const chk=()=>{if(window.__homeAt!=null)return;const ok=[...document.querySelectorAll('div')].some(d=>d.children.length===0&&d.textContent.trim()==='Review'&&d.getBoundingClientRect().width>0);if(ok)window.__homeAt=Date.now();};
  new MutationObserver(chk).observe(document,{subtree:true,childList:true});
  if(m==='standalone'){try{Object.defineProperty(Navigator.prototype,'standalone',{configurable:true,get(){return true;}});}catch(e){}const mm=window.matchMedia.bind(window);window.matchMedia=function(q){if(/display-mode:\s*standalone/.test(String(q)))return {matches:true,media:q,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){},onchange:null,dispatchEvent(){return false;}};return mm(q);};}};
// with the files held, the page as it was before this change never reaches DOMContentLoaded, which b.open waits for (its module script stood in front of
// it), so a held page is opened here and waited for by what is drawn - and the control reads what a player would meet, not a time-out
const openNow=async(b,p)=>{await b.page.goto(b.url+(p||'index.html'),{waitUntil:'commit'});await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await b.settle(900);};
const start=async(name,cfg,mode,opt)=>{const o=opt||{};const b=await L.launch(Object.assign({geo:o.geo||'kunal761',name:'g435'+name,store:Object.assign({ct_pool:'3'},o.store||{})},o.app?{app:o.app}:{}));await b.ctx.addInitScript(TIMER,o.display||'tab');const net=await wire(b,cfg,mode);
  await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});/* no worker: the page alone is asked here */if(o.stuck)await b.ctx.route(/\/stuck-435\.png/,()=>{});const page=o.page||(process.env.CT_INDEX?PAGE:null);if(page)await b.ctx.route(/\/(index\.html)?(\?.*)?$/,r=>r.request().resourceType()==='document'?r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:page}):r.continue());
  if(mode==='hold')await openNow(b,o.open);else await b.open(o.open);return {b,net};};
const cl=(b)=>b.page.evaluate(()=>{const c=window.__cl||{calls:[],watch:[]};return {calls:c.calls.slice(),watch:c.watch.slice(),home:window.__homeAt,ran:!!(window.CTCloud&&window.CTCloud._signIn),ready:!!(window.CTCloud&&window.CTCloud.ready)};});
const until=async(b,ms,f)=>{const t0=Date.now();let v=await f();while(!v&&Date.now()-t0<ms){await b.settle(120);v=await f();}return v?Date.now()-t0||1:0;};
const text=(b)=>b.page.evaluate(()=>document.body.innerText||'');
const sheet=async(b)=>{await b.page.locator('button[title="Sign in"],button[title="Account"]').first().click({timeout:5000});await b.settle(600);};
const BTN=/^\s*(G\s*)?(Sign in with Google|Opening sign-in…)\s*$/;
const button=(b)=>b.page.evaluate((src)=>{const re=new RegExp(src);const e=[...document.querySelectorAll('button')].filter(x=>re.test((x.innerText||'').replace(/\n/g,' '))&&x.getBoundingClientRect().width>0).pop();if(!e)return null;const r=e.getBoundingClientRect();const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();
  return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),l:r.left,r:r.right,top:r.top,b:r.bottom,h:r.height,whole:q.left>=r.left-0.5&&q.right<=r.right+0.5&&q.top>=r.top-0.5&&q.bottom<=r.bottom+0.5&&r.left>=-0.5&&r.right<=innerWidth+0.5&&e.scrollWidth<=e.clientWidth+1};},BTN.source);
const tapIn=async(b)=>{await b.page.locator('button:visible',{hasText:BTN}).last().click({timeout:4000});};
const FAILED='Sign-in could not start: the sign-in service did not load. Check your connection and try again.';
const errsOk=(b,T)=>L.say(b.errs.length===0,T+'TC-SP4C-13 zero app errors',b.errs.slice(0,3));
const n=(c,k)=>c.calls.filter(x=>x===k).length;
// the bridge itself, with no browser: index.html's own first script that makes window.CTCloud, run in a node vm, and the files' coming played by hand
const bridge=()=>{const m=/<script>\s*window\.CTCloud = \{[\s\S]*?<\/script>/.exec(PAGE);const src=m?m[0].replace(/^<script>/,'').replace(/<\/script>$/,''):'';const w={};try{vm.runInNewContext(src,{window:w,Promise,Error,setTimeout,clearTimeout,console});}catch(e){L.note('the bridge script threw: '+String(e).slice(0,160));}return w.CTCloud||null;};
const blocks={
  // ── N: every call and every watch, without a browser ──
  N:async()=>{const T='bridge N: ';const settle=(ms)=>new Promise(r=>setTimeout(r,ms));
    {const C=bridge();const have=!!C&&WAITS.concat(Object.keys(WATCHES)).every(k=>typeof C[k]==='function');L.say(have,T+'TC-SP4C-8 PRECONDITION the bridge is made and has the '+WAITS.length+' calls and the '+Object.keys(WATCHES).length+' watches',have?null:{missing:C?WAITS.concat(Object.keys(WATCHES)).filter(k=>typeof C[k]!=='function'):'no bridge'});if(!have)return;}
    const C=bridge();let come;C._when=()=>C.__p||(C.__p=new Promise(ok=>{come=ok;}));const got={},made={};
    for(const k of WAITS){const a=[k+'-1',k+'-2',k+'-3',k+'-4'/* PL19: tourPlay has four */].slice(0,C[k].length);const o=got[k]={a,st:'waiting'};Promise.resolve().then(()=>C[k](...a)).then(v=>{o.st='answered';o.v=v;},e=>{o.st='refused';o.v=String(e&&e.message||e);});}
    await settle(80);const early=WAITS.filter(k=>got[k].st!=='waiting');
    L.say(early.length===0,T+'TC-SP4C-8 made before the files are in, none of the '+WAITS.length+' calls has answered yet (answered early: '+(early.map(k=>k+' '+got[k].v).join(', ')||'none')+')',early);
    for(const k of WAITS)C['_'+k]=function(...a){(made[k]=made[k]||[]).push({a,self:this===C});return Promise.resolve('answer '+k);};if(come)come();await settle(80);
    const bad=WAITS.filter(k=>{const m=made[k]||[];return !(got[k].st==='answered'&&got[k].v==='answer '+k&&m.length===1&&m[0].self&&JSON.stringify(m[0].a)===JSON.stringify(got[k].a));});
    L.say(bad.length===0,T+'TC-SP4C-8 when the files are in each call is made once, with its own arguments, and its answer comes back (wrong: '+(bad.map(k=>k+' '+got[k].st+' '+got[k].v).join(', ')||'none')+')',bad);
    const N=bridge();N._when=()=>Promise.reject(new Error('cloud-not-ready'));const ans=[];for(const k of WAITS)ans.push(await Promise.race([Promise.resolve().then(()=>N[k]('x')).then(()=>k+' answered',e=>String(e&&e.message)),settle(400).then(()=>k+' still waiting')]));
    L.say(ans.every(x=>x==='cloud-not-ready'),T+"TC-SP4C-8 when the files cannot be loaded each call answers 'cloud-not-ready', as before",ans.filter(x=>x!=='cloud-not-ready'));
    // the watches
    const names=Object.keys(WATCHES);const W=bridge();let go;W._when=()=>W.__p||(W.__p=new Promise(ok=>{go=ok;}));const heard={},off={},stop={};
    for(const k of names){const a=Array.from({length:WATCHES[k]},(_,i)=>k+i);stop[k]=[W[k](...a,(v)=>{(heard[k]=heard[k]||[]).push(v);}),W[k](...a,()=>{})];stop[k][1]();}   /* two of each: one kept, one stopped at once */
    for(const k of names)W['_'+k]=function(...a){off[k]=off[k]||{made:0,stopped:0};off[k].made++;const cb=a[a.length-1];cb('news '+k);return ()=>{off[k].stopped++;};};const fns=names.every(k=>typeof stop[k][0]==='function');if(go)go();await settle(80);
    const b1=names.filter(k=>!(off[k]&&off[k].made>=1&&(heard[k]||[]).includes('news '+k))),b2=names.filter(k=>off[k]&&off[k].made>1);
    L.say(fns&&b1.length===0,T+'TC-SP4C-9 each of the '+names.length+' watches made early is made once the files are in, and hears (wrong: '+(b1.join(', ')||'none')+')',b1);
    L.say(fns&&b1.length===0&&b2.length===0,T+'TC-SP4C-9 a watch stopped before the files are in is never made (made all the same: '+(b2.join(', ')||'none')+')',b2);
    for(const k of names)stop[k][0]();const b3=names.filter(k=>!(off[k]&&off[k].stopped>=1));L.say(b3.length===0,T+'TC-SP4C-9 and a watch that was made can still be stopped (not stopped: '+(b3.join(', ')||'none')+')',b3);},
  // ── A: a first visit in a browser tab; two taps on Sign in while the files are held ──
  A:async()=>{const T='kunal761 A: ';const {b,net}=await start('a',{},'hold');const asked=await until(b,9000,async()=>net.files().length===4);const c0=await cl(b);const first=Math.min(...Object.values(net.at));
    L.say(!!c0.home&&asked>0&&first>c0.home,T+'TC-SP4C-1 Home is drawn before any Firebase file is asked for (the first '+(c0.home&&isFinite(first)?(first-c0.home)+' ms after Home':'- not asked or no Home')+'; asked: '+net.files().length+' of 4)',{home:c0.home,at:net.at});
    let ok=true;try{await sheet(b);await tapIn(b);await b.settle(250);await tapIn(b);}catch(e){ok=false;L.note(T+'tap: '+String(e).slice(0,140));}await b.settle(500);const w=await button(b),t1=await text(b),c1=await cl(b);
    L.say(ok&&!!w&&/Opening sign-in…/.test(w.t)&&w.whole&&!t1.includes('could not start')&&c1.calls.length===0,T+'TC-SP4C-2 tapped twice while the files are held: the button says it is opening, whole, and nothing has failed ("'+(w&&w.t)+'")',{w,calls:c1.calls});await b.shot('435-sign-in-waiting-kunal761').catch(()=>{});
    net.release();const inn=await until(b,8000,async()=>(await text(b)).includes(NAME));const c2=await cl(b),t2=await text(b);
    L.say(inn>0&&n(c2,'popup')===1&&n(c2,'redirect')===0&&!/Sign-in (could|did) not/.test(t2),T+'TC-SP4C-2 when the files come there is one pop-up and he is signed in ('+inn+' ms after; pop-ups '+n(c2,'popup')+', redirects '+n(c2,'redirect')+')',{calls:c2.calls.slice(0,12)});errsOk(b,T);await b.close();
    const s=await start('a2',{},'hold',{geo:'se'});try{await sheet(s.b);await tapIn(s.b);}catch(e){L.note('se A: '+String(e).slice(0,140));}await s.b.settle(300);const w2=await button(s.b);
    L.say(!!w2&&/Opening sign-in…/.test(w2.t)&&w2.whole,'320x568 A: TC-SP4C-2 the waiting button is whole ("'+(w2&&w2.t)+'", '+(w2?Math.round(w2.l)+'..'+Math.round(w2.r):'-')+')',w2);errsOk(s.b,'320x568 A: ');await s.b.close();},
  // ── P: the wait was longer than the browser lets a tap open a pop-up ──
  P:async()=>{const T='kunal761 P: ';const {b,net}=await start('p',{popup:'auth/popup-blocked'},'hold');let ok=true;try{await sheet(b);await tapIn(b);}catch(e){ok=false;L.note(T+'tap: '+String(e).slice(0,140));}await b.settle(900);net.release();
    const went=await until(b,8000,async()=>n(await cl(b),'redirect')>0);await b.settle(300);const c=await cl(b),t=await text(b);const mark=await b.page.evaluate(()=>localStorage.getItem('ct_signin_redirect'));
    L.say(ok&&went>0&&n(c,'popup')===1&&n(c,'redirect')===1&&!!mark&&!/Sign-in (could|did) not/.test(t),T+'TC-SP4C-2 a pop-up the browser refuses after the wait goes on by one redirect, with its mark and no message (pop-ups '+n(c,'popup')+', redirects '+n(c,'redirect')+')',{calls:c.calls.slice(0,8),mark});errsOk(b,T);await b.close();},
  // ── S: a picture on the page that never arrives (the page never finishes loading) ──
  S:async()=>{const T='kunal761 S: ';const {b,net}=await start('s',{},'ok',{stuck:true,page:PAGE.replace('<noscript>','<img alt="" src="./stuck-435.png" width="1" height="1"><noscript>')});const asked=await until(b,6000,async()=>net.files().length===4);const c=await cl(b);const rs=await b.page.evaluate(()=>document.readyState);
    L.say(!!c.home&&asked>0&&rs==='interactive',T+'TC-SP4C-1 a picture that never arrives does not hold the files back (asked: '+net.files().length+' of 4 after '+asked+' ms, the page still loading: '+rs+')',{asked,rs});errsOk(b,T);await b.close();},
  // ── B: the Home Screen app: the first tap, then the way back from Google ──
  B:async()=>{const T='kunal761 B: ';const {b,net}=await start('b',{},'hold',{display:'standalone'});let ok=true;try{await sheet(b);await tapIn(b);}catch(e){ok=false;L.note(T+'tap: '+String(e).slice(0,140));}await b.settle(400);const c0=await cl(b);net.release();const went=await until(b,8000,async()=>n(await cl(b),'redirect')>0);const c1=await cl(b);const mark=await b.page.evaluate(()=>localStorage.getItem('ct_signin_redirect'));
    L.say(ok&&c0.calls.length===0&&went>0&&n(c1,'redirect')===1&&n(c1,'popup')===0&&!!mark,T+'TC-SP4C-3 the first tap in the Home Screen app goes to Google by one redirect when the files come, and leaves its mark ('+went+' ms after; redirects '+n(c1,'redirect')+', pop-ups '+n(c1,'popup')+')',{calls:c1.calls.slice(0,8),mark});errsOk(b,T);await b.close();},
  R:async()=>{for(const [k,want] of [['user','signed in'],['empty','told']]){const T='kunal761 R '+k+': ';const {b,net}=await start('r'+k,{redirect:k},'hold',{display:'standalone',store:{ct_signin_redirect:String(Date.now()-4000)}});
      const c0=await cl(b);const first=Math.min(...Object.values(net.at));L.say(net.files().length===4&&!!c0.home&&first<c0.home,T+'TC-SP4C-4 back from Google the files are asked for at once, before Home is drawn ('+(c0.home&&isFinite(first)?(c0.home-first)+' ms before':'-')+')',{at:net.at,home:c0.home});
      await b.settle(1200);net.release();const ran=await until(b,8000,async()=>(await cl(b)).ready);await b.settle(500);try{await sheet(b);}catch(e){L.note(T+'sheet: '+String(e).slice(0,120));}const t=await text(b),c=await cl(b);
      L.say(ran>0&&n(c,'getRedirectResult')===1&&(want==='signed in'?(t.includes(NAME)&&!/Sign-in did not/.test(t)):(!t.includes(NAME)&&/Sign-in did not come back to the app/.test(t))),T+'TC-SP4C-4 with the files slow he is '+(want==='signed in'?'signed in, with no message':'told sign-in did not come back'),{name:t.includes(NAME),said:(t.match(/Sign-in did not[^\n]*/)||[''])[0].slice(0,90),calls:c.calls.slice(0,8)});errsOk(b,T);await b.close();}},
  // ── C: a returning signed-in player ──
  C:async()=>{const T='kunal761 C: ';const {b,net}=await start('c',{signedIn:true,docs:{['users/'+UID]:{updatedAt:1,ctProgress:{ct_hideEval:'1'},pz:{streak:4,streakAt:1790000000000,best:9,xp:120,solved:{}}}}},'hold',{store:{ct_owner:UID}});
    const c0=await cl(b);const first=Math.min(...Object.values(net.at));L.say(net.files().length===4&&!!c0.home&&first<c0.home,T+'TC-SP4C-5 a device with an account asks for the files at once, as before this change ('+(c0.home&&isFinite(first)?(c0.home-first)+' ms before Home':'-')+')',{at:net.at,home:c0.home});
    await b.settle(1500);const p0=await b.page.evaluate(()=>!!window.__ctSyncPulled);net.release();const done=await until(b,9000,()=>b.page.evaluate(()=>!!window.__ctSyncPulled));await b.settle(2500);
    const r=await b.page.evaluate((u)=>({pulled:window.__ctSyncPulled||null,he:localStorage.getItem('ct_hideEval'),doc:window.__cldoc?window.__cldoc('users/'+u):null}),UID);const c=await cl(b);
    L.say(!p0&&done>0&&r.he==='1'&&r.pulled&&r.pulled.applied>0,T+"TC-SP4C-5 with the files slow, his account's progress comes down once they are in ("+done+' ms after; applied '+(r.pulled&&r.pulled.applied)+', the switch he kept there reads '+r.he+')',{pulled:r.pulled,he:r.he});
    L.say(n(c,'write:users/'+UID)>0&&!!r.doc&&!!r.doc.ctProgress,T+"TC-SP4C-5 and this device's progress is saved to it ("+n(c,'write:users/'+UID)+' writes)',{writes:n(c,'write:users/'+UID)});errsOk(b,T);await b.close();},
  // ── G: an invite link, V: a server review's link ──
  G:async()=>{const T='kunal761 G: ';const game={code:'ABCDE',status:'waiting',moves:[],result:null,chat:[],tc:null,clk:null,createdAt:1,updatedAt:1,moveAt:1,w:{uid:'u-other',name:'Friend Of Gate',photo:''}};
    const {b,net}=await start('g',{signedIn:true,docs:{'games/ABCDE':game}},'hold',{open:'index.html?g=ABCDE'});const c0=await cl(b);const mounted=await b.page.evaluate(()=>performance.timeOrigin+performance.getEntriesByType('resource').filter(e=>/\/app\.js/.test(e.name)).map(e=>e.responseEnd)[0]);const first=Math.min(...Object.values(net.at));
    L.say(net.files().length===4&&first<mounted+50,T+'TC-SP4C-6 an invite link asks for the files at once, beside app.js ('+Math.round(first-mounted)+' ms from app.js being in)',{at:net.at,app:mounted,home:c0.home});
    await b.settle(1200);net.release();const joined=await until(b,9000,()=>b.page.evaluate(()=>{const g=window.__cldoc&&window.__cldoc('games/ABCDE');return !!(g&&g.b&&g.status==='active');}));await b.settle(900);const g=await b.page.evaluate(()=>window.__cldoc?window.__cldoc('games/ABCDE'):null),t=await text(b);
    L.say(joined>0&&g.b.uid===UID&&t.includes('Friend Of Gate'),T+'TC-SP4C-6 and he is in the game when they come, on the free side, with his friend named on screen ('+joined+' ms after)',{b:g&&g.b,status:g&&g.status,named:t.includes('Friend Of Gate')});errsOk(b,T);await b.close();},
  V:async()=>{const T='kunal761 V: ';const {b,net}=await start('v',{signedIn:true,docs:{'reviewJobs/job-435':{status:'running',progress:0.4}}},'hold',{open:'index.html?review=job-435',store:{ct_srvreview:'1'}});const c0=await cl(b);const asked=net.files().length;await b.settle(800);net.release();
    const seen=await until(b,8000,async()=>(await cl(b)).watch.includes('reviewJobs/job-435'));L.say(asked===4&&!c0.watch.length&&seen>0,T+"TC-SP4C-7 a server review's link asks for the files at once and watches that review when they are in ("+seen+' ms after)',{asked,seen});errsOk(b,T);await b.close();},
  // ── F: refused, then back; H: never an answer ──
  F:async()=>{const T='kunal761 F: ';const {b,net}=await start('f',{},'fail');await b.settle(800);let ok=true;const c0=await cl(b);try{await sheet(b);await tapIn(b);}catch(e){ok=false;L.note(T+'tap: '+String(e).slice(0,140));}
    const said=await until(b,8000,async()=>(await text(b)).includes(FAILED));const w=await button(b);L.say(ok&&!!c0.home&&said>0&&!!w&&/Sign in with Google/.test(w.t),T+"TC-SP4C-10 with the files refused Home works and Sign in says today's message ("+said+' ms after the tap; the button reads "'+(w&&w.t)+'")',{said,w});
    net.mode='ok';try{await tapIn(b);}catch(e){}const inn=await until(b,8000,async()=>(await text(b)).includes(NAME));L.say(inn>0,T+'TC-SP4C-10 a later tap, the files back, signs in ('+inn+' ms after)',{inn});errsOk(b,T);await b.close();},
  H:async()=>{const T='kunal761 H: ';const {b}=await start('h',{},'hold');let ok=true;try{await sheet(b);await tapIn(b);}catch(e){ok=false;L.note(T+'tap: '+String(e).slice(0,140));}const said=await until(b,26000,async()=>(await text(b)).includes(FAILED));const w=await button(b);
    L.say(ok&&said>15000&&!!w&&/Sign in with Google/.test(w.t),T+"TC-SP4C-11 with no answer at all Sign in says today's message after the wait ("+said+' ms) and the button is itself again ("'+(w&&w.t)+'")',{said,w});errsOk(b,T);await b.close();},
  // ── M: the page and the app from two sides of this change ──
  M:async()=>{let oldApp=null,oldPage=null;try{const buf=cp.execFileSync('git',['show',REF_SHA+':app.js'],{cwd:L.ROOT,maxBuffer:64<<20});oldApp=path.join(os.tmpdir(),'ct435-old-'+process.pid+'.js');fs.writeFileSync(oldApp,buf);oldPage=cp.execFileSync('git',['show',REF_SHA+':index.html'],{cwd:L.ROOT,maxBuffer:64<<20}).toString('utf8');}catch(e){L.note('M: '+String(e).slice(0,140));}
    L.say(!!oldApp&&!!oldPage,'M: TC-SP4C-12 PRECONDITION the page and the app before this change are in the repository ('+REF_SHA+')');if(!oldApp||!oldPage)return;
    for(const [k,o] of [['this page with the app before it',{app:oldApp}],['the page before it with this app',{page:oldPage}]]){const T='kunal761 M '+k+': ';const {b}=await start('m',{},'ok',o);const c0=await cl(b);let ok=true;try{await until(b,6000,async()=>(await cl(b)).ran);await sheet(b);await tapIn(b);}catch(e){ok=false;L.note(T+'tap: '+String(e).slice(0,140));}
      const inn=await until(b,8000,async()=>(await text(b)).includes(NAME));L.say(ok&&!!c0.home&&inn>0,T+'TC-SP4C-12 Home opens and Sign in signs in ('+inn+' ms after the tap)',{home:!!c0.home,inn});errsOk(b,T);await b.close();}
    try{fs.unlinkSync(oldApp);}catch(e){}}};
L.run(async()=>{
  L.note('index.html under test: '+path.relative(process.cwd(),IDX));if(on('N'))await blocks.N();
  // two different bundles cannot be open at once in one process (gates/lib.js), so M, which serves the app before this change, goes last and alone
  const jobs=['H','A','B','C','R','G','V','F','S','P'].filter(on).map(k=>blocks[k]);let i=0;const lane=async()=>{while(i<jobs.length){const j=jobs[i++];try{await j();}catch(e){L.say(false,'a block threw: '+String(e&&e.stack||e).slice(0,300));}}};
  await Promise.all([lane(),lane(),lane()]);if(on('M'))await blocks.M();
},'435-cloud-files-after-home');
