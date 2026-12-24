'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19) for the walk with no connection, the way back and the waits; that phone, 320x568 (se) and the phone sideways (w812h375) for the lines that
//   say what needs a connection, because a line that is cut or a button off the screen is no help. What works with no connection does not depend on the size.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the app opened once with a connection and opened again with none (the real worker, Playwright's network switch, which reaches the worker too); every lesson, every puzzle, every
//   motif and idea, a card of the mistakes drill, a game against Viktor, a pasted game and a stored one reviewed; the five parts that need a connection, tapped with none, signed out and
//   signed in; the connection back with nothing opened again, the account's files answered here by stand-ins; sites and a cloud that never answer; the worker alone in node.
//   NEVER VISITS: Safari, a real phone in a tunnel, the real Firebase files, Google's sign-in page, chess.com or Lichess, the Coach and the server review (both need an account and say so).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; the two reviews and Viktor are answered by the real Stockfish out of the worker's cache, which is the claim.
// gates/regress/513-the-app-works-offline.js - WB12. TC-WB12a..m, story US-R326.
//
// WHY [batch 18, jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23; his word of Wed 23 Dec 2026 to add what can be built now for the website and the two stores]: after one
// open with a connection the app has to work with none, and the parts that cannot must say so in one line instead of waiting. Found on the tree before: a signed-in player who opened the app
// with no connection stayed signed out until he opened it again; Friends, Play nearby, Tournaments, an online game and a scan (read by a service then; by the phone itself since SC5) asked him to sign in, or waited; and a phone that shows a
// signal and gets nothing through kept every one of them busy for as long as he looked.
//  TC-WB12a PRECONDITION one open with a connection keeps the app, the engine and the pages; then, with none, the app opens again and nothing of it comes from the network.
//  TC-WB12b Home is drawn, with its four ways in.
//  TC-WB12c every lesson opens with its board and its words, one after the other to the last of each page, as many as Discover says; one is watched to its end and practised.
//  TC-WB12d all the puzzles, one after the other to the last; one is solved.
//  TC-WB12e every motif and every idea of Tactics & strategy, and a card of the mistakes drill, solved.
//  TC-WB12f a game against Viktor, who plays with Stockfish: he answers, and nothing says the engine is missing.
//  TC-WB12g a pasted game and a stored one are reviewed, both graded by Stockfish.
//  TC-WB12h fetching games, friends (and Play nearby and Tournaments beside them), online games and signing in each say within 3 s, in one line, that they need a connection, and
//           offer Try again; the line and its buttons are whole on the screen, a button to tap 44 or more; and nothing is still waiting afterwards.
//  TC-WB12i Try again with still no connection says so, so the tap is not dead.
//  TC-WB12j back online, with nothing opened again: the lines are gone, his new games come, the account on this device is signed in by itself, and Try again opens what the tap was for.
//  TC-WB12k a phone that shows a signal and gets nothing through: each wait ends, with a line that says to check the connection and Try again.
//  TC-WB12l (node) the worker keeps the app before the engine, so a first visit cut short keeps it; at each open it asks for what is missing and for nothing else.
//  TC-WB12n the file of the app breaks off on a first visit: the screen says so and it is asked for again by itself; where it never comes the wait ends with a line and Try again.
//  TC-WB12m zero app errors.
// CT_G513_ONLY=<letters> runs some blocks (W the worker in node, L lessons, Z puzzles, G drills, game and reviews, D the five parts signed out, I signed in, R the way back, H the waits, E the app's own file breaks off;
//   probes and parts of a run). CT_SW=<path> runs block W against another sw.js (the control).
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=22 scope=trial:65fa10569d44 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23.json, break the-doors-do-not-ask-for-a-connection: Friends, Play nearby, Tournaments, an online game and a scan ask him to sign in, or wait, with no connection, as before - red: TC-WB12h, TC-WB12i, TC-WB12j; the real code (bundle abbd13763da4) 57 of 57 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=1 scope=trial:b47786b79cc5 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23.json, break back-online-needs-a-restart: an app opened with no connection never asks for the account's files again by itself, so its player stays signed out until he opens it anew - red: TC-WB12j; the real code (bundle abbd13763da4) 57 of 57 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=4 scope=trial:ec305eeb8116 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23.json, break a-wait-has-no-end: a request nobody answers keeps the button busy for ever - red: TC-WB12k; the real code (bundle abbd13763da4) 57 of 57 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=2 scope=trial:30391d273a4f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23.json, break the-install-waits-for-the-engine: a first visit cut short before the 7 MB engine is in keeps nothing at all - red: TC-WB12l; the real code (bundle abbd13763da4) 57 of 57 in the same run
// CONTROL-RECORD: 9f3742b8 2026-12-24 total=5 red=3 scope=env:CT_G513_ONLY=W,CT_SW=sw.js@7ebd9c52 how=block W through gates/drive/worker.js (#557 WB12, seat B12): the service worker before WB12 (HM15's, md5 83bd2b838d06), whose install had the 7 MB engine in it - TC-WB12l a first visit cut short keeps nothing (the install still going), and the two lines of a file that is not there (the install fails on it). On the worker before the one set (b18-int c3d44714) the five lines are green, as on the tree's. The browser blocks are held by the pairs file's breaks
const fs=require('fs'),path=require('path');
const L=require('../lib');const SWD=require('../drive/worker');const LS=require('../drive/lesson');const PZ=require('../drive/puzzles');const PL=require('../drive/play');const RV=require('../drive/review');const LY=require('../drive/layout');
const ONLY=process.env.CT_G513_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
const ROOT=path.join(__dirname,'..','..'),SW=process.env.CT_SW||path.join(ROOT,'sw.js');
const one=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,160);
const launch=(geo,name,opt)=>L.launch(L.geoOpts(Object.assign({geo,name:'g513-'+name},opt||{},{store:Object.assign({ct_pool:'3'},(opt&&opt.store)||{})})));
const noWorker=(b)=>b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});   // where the page alone is asked
const NET=/ERR_INTERNET_DISCONNECTED|Failed to fetch|Load failed/;
const errsOk=(b,T)=>{const e=b.errs.filter(x=>!NET.test(x));L.say(e.length===0,T+'TC-WB12m zero app errors',e.slice(0,3));};
const until=async(b,ms,f)=>{const t0=Date.now();for(;;){let v=null;try{v=await f();}catch(e){}if(v)return {v,ms:Date.now()-t0};if(Date.now()-t0>ms)return null;await b.settle(80);}};
const body=(b)=>b.page.evaluate(()=>document.body.innerText||'');
// ── one open with a connection, then none, and the app opened again ──
const KEPT=['index.html','app.js','lessons.js','manifest.webmanifest','icon-192.png','stockfish-18-lite-single.js','stockfish-18-lite-single.wasm','privacy.html','terms.html'];
const kept=(b)=>b.page.evaluate(async()=>{const n=[];for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())n.push(new URL(r.url).pathname.split('/').pop()||'./');return {n,ctl:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)};}).catch(()=>({n:[],ctl:false}));
const cut=async(b,T)=>{let st=await kept(b);for(let i=0;i<160&&!(st.ctl&&KEPT.every(f=>st.n.includes(f)));i++){await b.settle(250);st=await kept(b);}
  await b.ctx.setOffline(true);await b.settle(150);let err='';try{await b.open();}catch(e){err=one(e);}
  const r=await b.page.evaluate(()=>Promise.race([fetch('./gate-513-not-kept.txt?'+Date.now()).then(()=>'answered',()=>'no answer'),new Promise(ok=>setTimeout(()=>ok('no answer yet'),4000))]).then(net=>({net,line:navigator.onLine}))).catch(e=>({net:one(e),line:null}));
  const miss=KEPT.filter(f=>!st.n.includes(f));
  return L.say(!err&&st.ctl&&miss.length===0&&/^no answer/.test(r.net)&&r.line===false,T+'TC-WB12a PRECONDITION one open kept all it promises ('+st.n.length+' files, missing: '+(miss.join(', ')||'none')+'), and with no connection the app opens again (a file not kept: '+r.net+(err?'; '+err:'')+')',{st,r,err});};
// ── what an unbroken walk reads on each page, in the page itself: the board's pieces and the words beside it ──
const WALK=async(o)=>{const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};const q=(s)=>[...document.querySelectorAll(s)].filter(vis).pop()||null;
  const men=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&vis(d)).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return g?[...g.children].slice(0,64).filter(k=>k.querySelector('img,svg')||/[♔-♟]/.test(k.textContent||'')).length:0;};
  const words=()=>o.words.map(s=>{const e=q(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():'';}).sort((a,b)=>b.length-a.length)[0]||'';
  const at=()=>{const c=q(o.count);const m=c&&new RegExp(o.re).exec((c.getAttribute('aria-label')||'')+' '+(c.innerText||'').replace(/\s+/g,' '));return m?{n:+m[1],of:+m[2]}:null;};
  const tick=()=>new Promise(r=>setTimeout(r,o.tick||8));const wait=async(f,ms)=>{const t0=performance.now();for(;;){const v=f();if(v)return v;if(performance.now()-t0>ms)return null;await tick();}};
  const out={seen:0,of:0,last:0,thin:[],said:'',t0:performance.now()};let a=await wait(at,4000);if(!a){out.said='no count on the page';return out;}
  for(let i=0;i<2000;i++){await wait(()=>men()>=2&&words().length>=3,1500);const k=men(),w=words();out.seen++;out.of=a.of;out.last=a.n;if(k<2||w.length<3)out.thin.push(a.n+': '+k+' men, "'+w.slice(0,30)+'"');
    const nx=q(o.next);if(!nx||nx.disabled||a.n===a.of)break;const was=a.n;nx.click();const b=await wait(()=>{const x=at();return x&&x.n!==was?x:null;},4000);if(!b){out.said='Next at '+was+' led nowhere';break;}if(b.n!==was+1){out.said='from '+was+' to '+b.n;break;}a=b;}
  out.ms=Math.round(performance.now()-out.t0);out.thin=out.thin.slice(0,8);return out;};
const walk=async(b,T,id,what,o,want)=>{let r=null,err='';try{r=await b.page.evaluate(WALK,o);}catch(e){err=one(e);}
  L.say(!!r&&!r.said&&r.seen===r.of&&r.last===r.of&&r.thin.length===0&&(want==null?r.of>=2:r.of===want),T+id+' '+what+': '+(r?r.seen+' of '+r.of+' opened one after the other, each with its board and its words'+(want!=null&&r.of!==want?' (the page before says '+want+')':'')+(r.thin.length?'; bare: '+r.thin.join('; '):'')+(r.said?'; '+r.said:'')+' ('+r.ms+' ms)':err),r||err);return r;};
// ── the one line of a part that needs a connection: the sheet net-ask, or a line where the tap was (fetching games, signing in) ──
const SAID=/needs? a connection/;
const read=(b,sel,again)=>b.page.evaluate(([s,a])=>{const e=[...document.querySelectorAll(s)].filter(x=>x.getBoundingClientRect().height>0).pop();if(!e)return null;const t=(e.innerText||'').replace(/\s+/g,' ').trim();const box=(x)=>{const r=x.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,h:r.height,w:r.width};};
  const btn=[...document.querySelectorAll(a)].filter(x=>x.getBoundingClientRect().height>0).pop();const all=[e,...e.querySelectorAll('div,button,span')];const inkOut=all.filter(x=>[...x.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim())).filter(x=>{const g=document.createRange();g.selectNodeContents(x);const q=g.getBoundingClientRect();return q.left<-0.5||q.right>innerWidth+0.5||q.top<-0.5||q.bottom>innerHeight+0.5||x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).overflowX!=='visible';}).map(x=>(x.innerText||'').slice(0,30));
  let tap=null;if(btn){const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const hit=(yy)=>{const h=document.elementFromPoint(x,yy);return !!h&&(h===btn||btn.contains(h));};let up=0,dn=0;while(up<40&&hit(y-up-1))up++;while(dn<40&&hit(y+dn+1))dn++;tap={t:(btn.innerText||'').trim(),h:up+dn+1,on:hit(y),dis:!!btn.disabled};}
  return {t,box:box(e),vw:innerWidth,vh:innerHeight,inkOut,tap};},[sel,again]).catch(()=>null);
const SHEET=['[data-ct="net-ask"]','[data-ct="net-ask-again"]'];
// tap, and time the line; id: what the part is called; w: words that must stand in it
const part=async(b,T,what,tap,w,sel)=>{const [S,A]=sel||SHEET;let err='';const t0=Date.now();try{await tap();}catch(e){err=one(e);}const tapped=Date.now()-t0;const g=err?null:await until(b,3200,async()=>{const r=await read(b,S,A);return r&&SAID.test(r.t)&&w.test(r.t)?r:null;});const r=g&&g.v;
  L.say(!!r&&g.ms<3000,T+'TC-WB12h '+what+' says that it needs a connection within 3 s ('+(r?'"'+r.t.slice(0,140)+'", '+g.ms+' ms after the tap':err||'nothing said: '+(await body(b).catch(()=>'')).replace(/\s+/g,' ').slice(0,120))+')',r||{err,tapped});
  L.say(!!r&&!!r.tap&&/^Try again$/.test(r.tap.t)&&r.tap.on&&!r.tap.dis&&r.tap.h>=43.5&&r.inkOut.length===0&&r.box.l>=-0.5&&r.box.r<=r.vw+0.5,T+'TC-WB12h '+what+': its line and its Try again are whole on the screen, the button 44 or more to tap ('+(r?(r.tap?r.tap.h+' tall':'no Try again')+(r.inkOut.length?', cut: '+r.inkOut.join(' | '):''):'no line')+')',r);
  return r;};
const shut=async(b)=>{try{await b.settle(450);await b.tapCt('net-ask-no',300);}catch(e){}};   // at a person's pace: on his phone Not now stands 15 points from the Start button that opened the sheet, and the app lets no second tap at one spot through within 350 ms (HM14)
const BUSY=/Asking (Chess|Lichess)|Downloading up to|Reading the board|Still reading|Opening sign-in|Creating game|Joining…|Finding an opponent|Connecting…|Sending request|Turning on nearby|Finding players|Checking for new games|Loading…/;
const TILE={friends:/Friends$/,nearby:/Play nearby$/,tourney:/Tournaments$/};
const newGame=async(b)=>{await b.home();await b.tile('Play');await b.settle(500);};
// Home from the New game sheet by its own house. b.home() ends in a reload where that takes long, and with no connection and no worker a reload is the end of the page; what stands in the way is said
const account=async(b)=>{const house=b.page.locator('[data-ct="setup-home"]').last(),me=b.page.locator('button[title="Sign in"],button[title="Account"]').first();
  if(await house.isVisible().catch(()=>false)){let why='';try{await house.click({timeout:4000});}catch(e){why=String(e&&e.message||e).replace(/\s+/g,' ').slice(0,500);}
    if(!(await until(b,6000,()=>me.isVisible()))){const at=await b.page.evaluate(()=>{const h=document.querySelector('[data-ct="setup-home"]');if(!h)return 'no house';const r=h.getBoundingClientRect(),x=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [r.left,r.top,r.width,r.height].map(Math.round).join(',')+' '+(x?x.outerHTML.slice(0,160):'nothing')+' | '+document.body.innerText.replace(/\s+/g,' ').slice(0,120);});throw new Error('Home did not come from the New game sheet: '+why+' '+at);}}
  else await b.home();
  await me.click({timeout:5000});await b.settle(500);};
const GOOGLE=/^\s*(G\s*)?Sign in with Google\s*$/;const google=(b)=>b.page.locator('button',{hasText:GOOGLE}).last().click({timeout:5000});
// ── the account's four files, answered here (gate 435's way): an account kept on the device is signed in as soon as they are in ──
const GS='https://www.gstatic.com/firebasejs/10.12.2/',UID='u-gate-513',NAME='Gate Player';
const CLOUD={'firebase-app.js':'export function initializeApp(c){return {options:c};}',
  'firebase-functions.js':'export function getFunctions(){return {};} export function httpsCallable(){return async function(){return {data:null};};}',
  'firebase-auth.js':'const U={uid:"'+UID+'",displayName:"'+NAME+'",email:"gate513@example.test",photoURL:null,getIdToken(){return Promise.resolve("t");}};const S=[];const A={currentUser:(()=>{try{return localStorage.getItem("ct_owner")?U:null;}catch(e){return null;}})(),authStateReady(){return Promise.resolve();}};window.__513=window.__513||{pop:0};'+
    'export function getAuth(){return A;} export class GoogleAuthProvider{setCustomParameters(){}} export async function signInWithPopup(){window.__513.pop++;A.currentUser=U;S.forEach(f=>f(U));return {user:U};} export function signInWithRedirect(){return new Promise(()=>{});} export async function getRedirectResult(){return null;}'+
    'export function onAuthStateChanged(a,cb){S.push(cb);setTimeout(()=>cb(A.currentUser),0);return ()=>{};} export async function signOut(){A.currentUser=null;S.forEach(f=>f(null));} export async function reauthenticateWithPopup(){} export async function deleteUser(){}',
  'firebase-firestore.js':'const D=new Map();const sn=(p)=>({id:p.split("/").pop(),ref:{path:p},exists(){return D.has(p);},data(){return D.get(p);}});const J=(...p)=>p.join("/");export function getFirestore(){return {};} export function doc(a,...p){return {path:J(...p)};} export function collection(a,...p){return {path:J(...p),coll:true};} export function query(c){return c;} export function where(){return {};}'+
    'export function arrayUnion(){return [];} export function arrayRemove(){return [];} export async function getDoc(r){return sn(r.path);} export async function getDocs(){return {docs:[],empty:true,size:0,forEach(){}};} export async function setDoc(r,d){D.set(r.path,Object.assign({},D.get(r.path),d));} export async function updateDoc(r,d){return setDoc(r,d);}'+
    'export async function deleteDoc(r){D.delete(r.path);} export async function addDoc(c,d){return {id:"a1"};} export async function runTransaction(){return null;} export function onSnapshot(t,cb){setTimeout(()=>{try{cb(t.coll?{docs:[],empty:true,size:0,forEach(){}}:sn(t.path));}catch(e){}},0);return ()=>{};}'};
const cloud=(b)=>b.ctx.route(u=>u.href.startsWith(GS),(r)=>{const f=r.request().url().slice(GS.length).split('?')[0];return CLOUD[f]?r.fulfill({status:200,contentType:'application/javascript',body:CLOUD[f]}):r.abort();});
// a chess.com that holds one game of this player, ended an hour ago
const YM=()=>{const d=new Date(Date.now()-3600000);return d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');};
const ccGame=(u)=>({url:'https://www.chess.com/game/live/513',end_time:Math.floor(Date.now()/1000)-3600,time_class:'blitz',time_control:'300',white:{username:u,result:'win',rating:1200},black:{username:'Opponent513',result:'resigned',rating:1210},pgn:'[Event "Live Chess"]\n[Site "Chess.com"]\n[White "'+u+'"]\n[Black "Opponent513"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 1-0'});
const site=(b,u)=>b.ctx.route(/api\.chess\.com/,(r)=>{const a=r.request().url();const j=/\/games\/archives$/.test(a)?{archives:['https://api.chess.com/pub/player/'+u+'/games/'+YM()]}:/\/games\/\d{4}\/\d{2}$/.test(a)?{games:[ccGame(u)]}:{};return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(j)});});
// ── the worker, in node: sw.js run in a vm over caches kept in memory, through gates/drive/worker.js - the one stand-in, which gates 161 and 490 read it through too [#557 WB12, batch
// 18, B12: this gate had a worker of its own over ONE cache, with no caches.keys() and no cache's name in caches.match, so the worker that keeps the app as a set (sw.js, THE APP IS ONE
// SET) could not be read through it]. net(address) answers, throws or never does; a step that is not over in 400 ms is 'still going' ──
const worker=(net)=>SWD.worker(SW,net);
const within=(p,ms)=>Promise.race([Promise.resolve(p).then(()=>'done',x=>'failed: '+one(x)),new Promise(ok=>setTimeout(()=>ok('still going'),ms||400))]);
// RE-KEYED with the one set: the app is the three files of the set, the page once, as index.html (the worker before kept a second copy of it as './')
const APP=['./index.html','./app.js','./lessons.js'],ENG=['./stockfish-18-lite-single.js','./stockfish-18-lite-single.wasm'];
const good=(a)=>SWD.file('['+a+']',{etag:'"1"'});

const blocks={
  W:async()=>{const T='node W: ';const never=()=>new Promise(()=>{});
    {const w=worker(a=>/stockfish/.test(a)?never():good(a));const r=await within(w.install());await within(w.activate());const h=w.kept();w.keep().catch(()=>{});await SWD.wait(80);w.net(()=>{throw new TypeError('Failed to fetch');});const home={t:''},hs=await within(w.ask('./').then(x=>{home.t=x.t||x.type;}),4000);
      L.say(r==='done'&&APP.every(f=>h.includes(f))&&/^\[\.\/(index\.html)?\]$/.test(home.t),T+'TC-WB12l a first visit cut short before the engine is in still keeps the app: the install is '+r+' with '+h.length+' files ('+APP.filter(f=>!h.includes(f)).join(', ')+(APP.every(f=>h.includes(f))?'all of the app':' missing')+'), and with no network the app\'s address gives '+(home.t||'nothing ('+hs+')'),{r,h,home:home.t,hs});}
    {const w=worker(good);await within(w.install());await within(w.activate());const r=await within(w.keep());const h=w.kept();L.say(ENG.every(f=>h.includes(f))&&h.includes('./privacy.html'),T+'TC-WB12l the engine and the pages of text come behind it, once the page asks ('+r+', '+h.length+' files, missing: '+(ENG.concat(['./privacy.html']).filter(f=>!h.includes(f)).join(', ')||'none')+')',h);
      w.asked.length=0;await within(w.keep());L.say(w.asked.length===0,T+'TC-WB12l (must not) with everything there the next open asks for none of it again (asked: '+(w.asked.join(', ')||'nothing')+')',w.asked);}
    {const w=worker(a=>/wasm$|support\.html$/.test(a)?SWD.file('no',{status:404}):good(a));const i=await within(w.install());await within(w.activate());const r=await within(w.keep());const h=w.kept();const miss=!h.includes(ENG[1])&&!h.includes('./support.html');w.net(good);w.asked.length=0;await within(w.keep());const h2=w.kept();
      L.say(i==='done'&&miss&&APP.concat(ENG[0],'./privacy.html').every(f=>h.includes(f)),T+'TC-WB12l a file that is not there stops nothing: the rest is kept, and no error page is kept in its place (install '+i+', the rest '+r+')',h);
      L.say(ENG.every(f=>h2.includes(f))&&w.asked.sort().join(' ')==='./stockfish-18-lite-single.wasm ./support.html',T+'TC-WB12l and the next open asks for what is missing and for nothing else (asked: '+w.asked.join(', ')+')',{asked:w.asked,h2});}},
  // ── WITH NO CONNECTION: the lessons ──
  L:async()=>{const T='kunal761 L: ';const b=await launch('kunal761','l');await b.open();await cut(b,T);const home=await body(b);const ways=['Discover','Puzzles','Review','Play'].filter(t=>new RegExp('(^|\\n)'+t+'(\\n|$)').test(home));
    L.say(ways.length===4,T+'TC-WB12b Home is drawn with its four ways in ('+ways.join(', ')+')',home.slice(0,200));let sum=0;
    for(const [g,re] of [['Openings',/Openings\s+(\d+) lessons/],['Gambits',/Gambits & Traps\s+(\d+) lessons/],['Endgames',/Endgames\s+(\d+) lessons/]]){let want=null,err='';try{await b.home();await b.tile('Discover');await b.settle(500);want=+((re.exec((await body(b)).replace(/\s+/g,' '))||[])[1]||0);await LS.group(b,g);await LS.openRow(b,0);}catch(e){err=one(e);L.note(T+g+': '+err);}
      const r=await walk(b,T,'TC-WB12c',g,{count:'[data-ct="lesson-count"]',re:'Lesson (\\d+) of (\\d+)',next:'[data-ct="lesson-next-lesson"]',words:['[data-ct="lesson-bubble-txt"]','[data-ct="lesson-note"]','[data-ct="lesson-bubble"]']},want||-1);if(r)sum+=r.seen;}
    L.say(sum>=100,T+'TC-WB12c DENOMINATOR the three pages hold '+sum+' lessons',sum);
    let end='',ply='';try{await LS.states['demo-end'](b);end=await LS.playBtnLabel(b);await LS.states['practice-correct'](b);ply=(await LS.noteText(b))||'';}catch(e){end=one(e);}
    L.say(end==='↻'&&ply.length>0,T+'TC-WB12c the first opening is watched to its end, and its first practice move is taken and answered (the play button reads '+end+'; "'+ply.slice(0,60)+'")',{end,ply});errsOk(b,T);await b.close();},
  // ── the puzzles ──
  Z:async()=>{const T='kunal761 Z: ';const b=await launch('kunal761','z');await b.open();await cut(b,T);let err='';try{await PZ.states['free-play'](b);}catch(e){err=one(e);L.note(T+err);}
    const r=await walk(b,T,'TC-WB12d','the puzzles',{count:'[data-ct="pz-count"]',re:'Puzzle (\\d+) of (\\d+)',next:'[data-ct="pz-next"]',words:['[data-ct="pz-goal-slot"]','[data-ct="pz-line"]','[data-ct="pz-top"]'],tick:4});
    L.say(!!r&&r.of>=890,T+'TC-WB12d DENOMINATOR free play holds all of them ('+(r?r.of:'none')+')',r&&r.of);
    let said='';try{await PZ.states['train-solved'](b);said=((await PZ.msg(b))||{}).text||'';}catch(e){said=one(e);}L.say(/^🎉/.test(said),T+'TC-WB12d the first puzzle is solved by its two moves ("'+said.slice(0,60)+'")',said);errsOk(b,T);await b.close();},
  // ── the drills, a game, two reviews ──
  G:async()=>{const T='kunal761 G: ';const day=86400000;const b=await launch('kunal761','g',{store:{ct_acctask_swept:'1',ct_accts:['cc:gate513'],ct_acctgames:{'cc:gate513':[{src:'cc',acct:'gate513',pgn:'[White "gate513"]\n[Black "Stored Opponent"]\n[Result "1/2-1/2"]\n\n1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 1/2-1/2',white:'gate513',black:'Stored Opponent',wr:'agreed',tc:'rapid',date:Date.now()-day}]}}});await b.open();await cut(b,T);
    for(const [what,tab,c,n,re] of [['the motifs of Tactics','motifs','tactics-count','tactics-next','Motif (\\d+) of (\\d+)'],['the ideas of Strategy','strategy','strat-count','strat-next','Idea (\\d+) of (\\d+)']]){try{if(tab==='motifs')await LS.states['tactics'](b);else await b.tapCt('tactics-tab-strategy',600);}catch(e){L.note(T+what+': '+one(e));}
      await b.page.evaluate(([c,n])=>{const k=document.querySelector('[data-ct="'+c+'"]');const m=k&&/(\d+) of (\d+)/.exec(k.getAttribute('aria-label')||'');const p=document.querySelector('[data-ct="'+n.replace('next','prev')+'"]');if(m&&p)for(let i=+m[1];i>1;i--)p.click();},[c,n]).catch(()=>{});await b.settle(300);
      await walk(b,T,'TC-WB12e',what,{count:'[data-ct="'+c+'"]',re,next:'[data-ct="'+n+'"]',words:['[data-ct="tactics-name"]','[data-ct="tactics-idea"]','[data-ct="tactics-strat-text"]','[data-ct="tactics-strat-title"]','[data-ct="tactics-card"]']});}
    let solved=false,err='';try{await LY.drivers.own.states['drill-analysis'](b);solved=true;}catch(e){err=one(e);}L.say(solved,T+'TC-WB12e a card of the mistakes drill is solved by its answer, and offers Analyze'+(err?' ('+err+')':''),err);
    let st='',ms=0;err='';try{await PL.states['cpu-viktor-1e4'](b);ms=await PL.waitPlies(b,2,30000);await b.settle(400);st=((await PL.status(b))||{}).txt||'';}catch(e){err=one(e);}
    L.say(!err&&ms>=0&&!/The chess engine did not start|No chess engine|reduced strength/i.test(st+(await body(b))),T+'TC-WB12f Viktor answers 1.e4 with Stockfish ('+(err||Math.round(ms/100)/10+' s, "'+st.slice(0,60)+'"')+')',{st,err});
    const rev=async(what,open)=>{let r=null,e2='';try{await open();r=await L.readReview(b.page);}catch(e){e2=one(e);}const n=r&&r.analysis?r.analysis.filter(x=>x&&x.cls&&x.cls.label).length:0;
      L.say(!!r&&n>=7&&!!r.engine&&/^(pool|single|worker)/.test(String(r.engine.path)),T+'TC-WB12g '+what+' is reviewed with no connection, by Stockfish ('+(r?n+' of '+(r.plies||[]).length+' moves graded, engine path '+(r.engine&&r.engine.path):e2)+')',{e2,path:r&&r.engine});};
    await rev('a pasted game',()=>RV.importPgn(b,RV.PGN_CORNER,100000));
    await rev('a stored game',async()=>{await RV.toList(b);await b.settle(500);await b.page.locator('[data-ct="game-row"]',{hasText:'Stored Opponent'}).first().click({timeout:8000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:100000});await b.settle(900);});
    errsOk(b,T);await b.close();},
  // ── WHAT NEEDS A CONNECTION, signed out ──
  D:async()=>{for(const geo of (process.env.CT_G513_GEOS||'kunal761,se,w812h375').split(',')){const T=geo+' D: ';const b=await launch(geo,'d-'+geo,{store:{ct_ccuser:'gate513'}});await noWorker(b);await b.open();await b.ctx.setOffline(true);await b.settle(300);
      try{await b.tile('Review');await b.settle(600);}catch(e){L.note(T+'Review: '+one(e));}
      const f=await part(b,T,'Fetching games',()=>b.tapCt('add-games-fetch',0),/fetching new ones from Chess\.com/,['[data-ct="cc-err"]','[data-ct="cc-again"]']);
      if(f){let r=null;try{await b.tapCt('cc-again',300);r=await read(b,'[data-ct="cc-err"]','[data-ct="cc-again"]');}catch(e){}L.say(!!r&&/^Still no connection\./.test(r.t)&&SAID.test(r.t),T+'TC-WB12i Try again on it with still no connection says so ("'+(r?r.t.slice(0,60):'nothing')+'")',r);}
      try{await newGame(b);}catch(e){L.note(T+'New game: '+one(e));}
      for(const [k,what,w] of [['friends','Friends',/^Friends need/],['nearby','Play nearby',/^Play nearby needs/],['tourney','Tournaments',/^Tournaments need/]]){await part(b,T,what,()=>PL.tapBtn(b,TILE[k],0),w);
        if(k==='friends'){let r=null;try{await b.tapCt('net-ask-again',300);r=await read(b,...SHEET);}catch(e){}L.say(!!r&&/Still no connection/.test(r.t),T+'TC-WB12i Try again on it with still no connection says so ("'+(r?r.t.slice(0,90):'nothing')+'")',r);if(geo!=='se')await b.shot('557-wb12-friends-'+geo).catch(()=>{});}await shut(b);}
      // RE-KEYED batch 18 SC5: the phone reads the photo itself, so a scan needs no connection (but once, for its reader's file: gate 580 TC-SC5o and p) - each button asks for a picture at the first tap
      for(const [ct,what,i] of [['scan-camera','Scan with the camera',0],['scan-upload','A photo to scan',1]]){let r=null,n=-1;try{await b.page.evaluate((i)=>{window.__pick=0;const x=document.querySelectorAll('input[type=file]')[i];if(x)x.click=()=>{window.__pick++;};},i);await b.tapCt(ct,400);n=await b.page.evaluate(()=>window.__pick);r=await read(b,...SHEET);}catch(e){L.note(T+what+': '+one(e));}
        const t=(await body(b)).replace(/\s+/g,' ');L.say(n===1&&!r&&!/Scanning a board needs/.test(t),T+'TC-WB12h '+what+' needs no connection: the tap asks for a picture at once, and no line asks for one ('+n+' asked'+(r?'; "'+r.t.slice(0,80)+'"':'')+')',{n,r:r&&r.t});await shut(b);}
      let box='';try{await PL.tapBtn(b,/^Online$/,250);box=await body(b);}catch(e){box=one(e);}L.say(/You are offline\. Online games need a connection\./.test(box.replace(/\s+/g,' ')),T+'TC-WB12h choosing Online says it at once on the New game sheet',box.replace(/\s+/g,' ').slice(0,160));
      await part(b,T,'An online game',()=>b.tapCt('setup-start',0),/^Online games need/);await shut(b);
      try{await account(b);}catch(e){L.note(T+'account: '+one(e));}await part(b,T,'Signing in',()=>google(b),/^You are offline\. Signing in needs/,['[data-ct="signin-err"]','[data-ct="signin-again"]']);if(geo==='kunal761')await b.shot('557-wb12-signin-kunal761').catch(()=>{});
      await b.settle(3200);const t=(await body(b)).replace(/\s+/g,' ');L.say(!BUSY.test(t),T+'TC-WB12h three seconds later nothing is still waiting ('+((BUSY.exec(t)||[])[0]||'nothing')+')',t.slice(0,200));errsOk(b,T);await b.close();}},
  // ── signed in, and the connection lost while the app is open ──
  I:async()=>{const T='kunal761 I: ';const b=await launch('kunal761','i',{pro:true});await noWorker(b);await b.open();await newGame(b);try{await PL.tapBtn(b,/^Online$/,300);await b.tapCt('setup-start',700);}catch(e){L.note(T+'lobby: '+one(e));}
    await b.page.evaluate(()=>{window.__n=0;for(const k of ['gameCreate','gameJoin','mmFind'])window.CTCloud[k]=async()=>{window.__n++;return new Promise(()=>{});};});await b.ctx.setOffline(true);await b.settle(400);
    const off=(await body(b)).replace(/\s+/g,' ');L.say(/You are offline\. Online games need a connection\./.test(off),T+'TC-WB12h the online page says it by itself when the connection goes',off.slice(0,160));
    await part(b,T,'Quick match',()=>PL.tapBtn(b,/Quick match/,0),/^Online games need/);await shut(b);await part(b,T,'A private game',()=>PL.tapBtn(b,/As White$/,0),/^Online games need/);await shut(b);
    try{await b.page.locator('[data-ct="join-code"]').fill('ABCDE');}catch(e){}await part(b,T,'Joining by a code',()=>PL.tapBtn(b,/^Join$/,0),/^Online games need/);await shut(b);
    const n=await b.page.evaluate(()=>window.__n).catch(()=>-1);L.say(n===0,T+'TC-WB12h and none of them was sent off to wait ('+n+' calls made)',n);errsOk(b,T);await b.close();},
  // ── BACK ONLINE, nothing opened again: this device's account, a chess.com with one new game, the app opened with no connection ──
  R:async()=>{const T='kunal761 R: ';const b=await launch('kunal761','r',{store:{ct_owner:UID,ct_ccuser:'gate513',ct_acctask_swept:'1',ct_accts:['cc:gate513'],ct_acctgames:{'cc:gate513':[{src:'cc',acct:'gate513',pgn:'1. d4 d5',white:'gate513',black:'Older Opponent',wr:'agreed',tc:'rapid',date:Date.now()-40*86400000}]}}});await cloud(b);await site(b,'gate513');await b.open();await cut(b,T);
    const me=()=>b.page.evaluate(()=>((window.CTCloud&&window.CTCloud.user)||{}).uid||null);await b.page.evaluate(()=>{window.__same=1;});const u0=await me();
    try{await b.tile('Review');await b.settle(1200);}catch(e){L.note(T+'Review: '+one(e));}const s0=(await body(b)).replace(/\s+/g,' ');
    L.say(u0===null&&!/Opponent513/.test(s0)&&/You are offline/.test(s0),T+'TC-WB12j PRECONDITION opened with no connection the app does not know the account yet and says he is offline on the Add games row',{u0,s:s0.slice(0,160)});
    await b.ctx.setOffline(false);const g=await until(b,15000,async()=>/Opponent513/.test(await body(b)));const s1=(await body(b)).replace(/\s+/g,' ');
    L.say(!!g&&!/You are offline|Still no connection/.test(s1),T+'TC-WB12j back online his new game comes by itself and no line says he is offline ('+(g?g.ms+' ms':'not in 15 s')+')',s1.slice(0,200));
    const i=await until(b,15000,async()=>(await me())===UID);const same=await b.page.evaluate(()=>window.__same===1);L.say(!!i&&same,T+'TC-WB12j and this device\'s account is signed in by itself, with no tap and nothing opened again ('+(i?'signed in':'still signed out')+', the same page: '+same+')',{i,same});errsOk(b,T);await b.close();
    // the same start, a tap on Friends first: Try again waits for the account and opens it
    const c=await launch('kunal761','r2',{store:{ct_owner:UID}});await cloud(c);await c.open();await cut(c,T);let w='';try{await newGame(c);await PL.tapBtn(c,TILE.friends,400);await c.ctx.setOffline(false);await c.settle(120);w=((await read(c,...SHEET))||{}).t||'';await c.tapCt('net-ask-again',0);}catch(e){w=one(e);}
    const o=await until(c,12000,async()=>/(^|\n)Friends\n[\s\S]*(username|friend)/i.test(await body(c))&&!(await read(c,...SHEET)));const t=(await body(c)).replace(/\s+/g,' ');L.say(/You are back online/.test(w)&&!!o&&!/Sign in to add friends/.test(t),T+'TC-WB12j with the connection back the line says so, and Try again opens Friends for the player of this device, who is not asked to sign in ("'+w.slice(0,80)+'", '+(o?o.ms+' ms':'not opened')+')',t.slice(0,200));errsOk(c,T);await c.close();
    // signed out: the way in opens Google's window
    const d=await launch('kunal761','r3');await cloud(d);await d.open();await cut(d,T);let p=0;try{await account(d);await google(d);await d.settle(300);await d.ctx.setOffline(false);await d.settle(200);const l=((await read(d,'[data-ct="signin-err"]','[data-ct="signin-again"]'))||{}).t||'';L.say(!/offline/.test(l),T+'TC-WB12j the line under Sign in is gone once he is back online ("'+l+'")',l);await google(d);const q=await until(d,9000,async()=>await d.page.evaluate(()=>(window.__513||{}).pop||0));p=q?q.v:0;}catch(e){L.note(T+'sign in: '+one(e));}
    L.say(p===1,T+'TC-WB12j and Sign in with Google opens its window, with nothing opened again ('+p+' window)',p);errsOk(d,T);await d.close();},
  // ── A SIGNAL AND NOTHING THROUGH IT: nobody answers, and nobody says no ──
  H:async()=>{const T='kunal761 H: ';const LATE=1500;const b=await launch('kunal761','h',{pro:true,store:{ct_ccuser:'gate513',ct_liuser:'gate513'}});await noWorker(b);await b.ctx.addInitScript((ms)=>{window.__ctNetLateMs=ms;},LATE);await b.ctx.route(/api\.chess\.com|lichess\.org/,()=>{});await b.open();
    await b.page.evaluate(()=>{for(const k of ['gameCreate','gameJoin','mmFind','friendRequest','handleResolve','nearbyJoin','tourCreate'])window.CTCloud[k]=()=>new Promise(()=>{});});
    try{await b.tile('Review');await b.settle(300);}catch(e){}
    const g=await until(b,LATE*3+4000,async()=>{const r=await read(b,'[data-ct="cc-err"]','[data-ct="cc-again"]');return r&&/Couldn.t reach (Chess\.com|Lichess)\. Check your connection/.test(r.t)&&r.tap?r:null;});
    L.say(!!g,T+'TC-WB12k a fetch nobody answers ends by itself and offers Try again ('+(g?'"'+g.v.t.slice(0,110)+'", '+g.ms+' ms with the wait set to '+LATE:'still waiting')+')',g&&g.v);
    try{await newGame(b);await PL.tapBtn(b,/^Online$/,300);await b.tapCt('setup-start',700);}catch(e){L.note(T+'lobby: '+one(e));}
    for(const [what,re,w,again] of [['A private game',/As White$/,/Could not create the game\. Check your connection and try again\./],['Quick match',/Quick match/,/No answer yet\. Check your connection and try again\./],['Joining by a code',/^Join$/,/Could not join\. Check the code and your connection\./]]){let r=null;try{if(/Join/.test(what))await b.page.locator('[data-ct="join-code"]').fill('ABCDE');await PL.tapBtn(b,re,0);r=await until(b,LATE+4000,async()=>w.test((await body(b)).replace(/\s+/g,' ')));}catch(e){L.note(T+what+': '+one(e));}
      const t=(await body(b)).replace(/\s+/g,' ');L.say(!!r&&!BUSY.test(t),T+'TC-WB12k '+what+' that nobody answers ends by itself and says to check the connection ('+(r?r.ms+' ms':'still waiting')+')',t.slice(0,200));}
    errsOk(b,T);await b.close();},
  // ── THE APP'S OWN FILE DOES NOT ARRIVE: on a first visit, with nothing kept yet ──
  E:async()=>{const T='kunal761 E: ';let left=1;const b=await launch('kunal761','e');await noWorker(b);await b.ctx.route(/\/app\.js$/,r=>left-->0?r.abort('connectionreset'):r.fallback());
    const up=()=>b.page.evaluate(()=>{const r=document.getElementById('root');return !!r&&r.children.length>0&&!document.getElementById('boot');}),says=()=>read(b,'#boot','#boot-again');
    await b.page.goto(b.url,{waitUntil:'domcontentloaded'});const s=await until(b,3000,async()=>{const r=await says();return r&&/broke off/.test(r.t)?r:null;});const h=await until(b,9000,up);
    L.say(!!s&&!!h,T+'TC-WB12n the file of the app breaks off once: the screen says so ("'+(s?s.v.t:'nothing')+'") and the app opens by itself'+(h?' '+(h.ms/1000).toFixed(1)+' s later':': it does not'),{s,h});
    left=99;await b.page.goto(b.url,{waitUntil:'domcontentloaded'});const n=await until(b,20000,async()=>{const r=await says();return r&&/did not arrive/.test(r.t)&&r.tap?r:null;});await b.shot('557-wb12-boot-kunal761').catch(()=>{});
    L.say(!!n&&/^Try again$/.test(n.v.tap.t)&&n.v.tap.on&&n.v.tap.h>=43.5&&!n.v.inkOut.length,T+'TC-WB12n it breaks off every time: the waiting has an end, with a line and a Try again that can be tapped ("'+(n?n.v.t+'", after '+(n.ms/1000).toFixed(0)+' s':'still Loading'+'"')+')',n&&n.v);
    left=0;try{await b.page.locator('#boot-again').click({timeout:3000});}catch(e){L.note(T+one(e));}const g=await until(b,9000,up);L.say(!!g,T+'TC-WB12n and Try again opens the app once the file comes',g);errsOk(b,T);await b.close();}};
L.run(async()=>{for(const k of ['W','L','Z','G','D','I','R','H','E'])if(on(k)){try{await blocks[k]();}catch(e){L.say(false,k+': a block threw: '+String(e&&e.stack||e).slice(0,300));}}
},'513-the-app-works-offline');
