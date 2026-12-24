'use strict';
// GEOMETRY: the account sheet with both buttons at his phone (kunal761, 375x761, R19), at 320x568 (se), where the two titles are widest against the sheet, and in a
// computer's window (w1280h800); the flows at his phone; the iPhone app's own window (375x812 with the phone's insets 51 and 31, gates/drive/iphone-shell.js).
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the page's own account code (index.html: the script that makes CTCloud and the function cloudRun, lifted out as they stand and run in Node against the
//   stand-in service of gates/drive/cloud.js): a first sign in with Apple, a hidden email, a second device, an email that already has an account by the other way (the
//   service joins the two; the service refuses), the other way added to an account, an account that already has it, sign out, deleting (Apple's token taken back, and
//   that failing), and all of it with the switch off. In the browser: the switch off as it ships (the account sheet, the menu, Play's setup, deleting); the switch
//   turned on for the run, with a plain square standing in for Apple's logo file, which is not in the repository; the iPhone app with a stand-in phone.
//   NEVER VISITS: Apple, Google or the real service; Apple's web page for signing in; a real iPhone (the Swift side is read by ios/check.js, it runs nowhere here);
//   Apple's real logo file (the size of the title's margin is measured with the stand-in's 44 by 44 box and has to be measured again with the file); a redirect
//   (the app on a Home Screen leaves the page to sign in: the stand-in never comes back from one); the iPad; two accounts joined into one, which the app never does.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; no engine is asked.
// gates/regress/521-sign-in-with-apple-beside-google.js - WB8. TC-WB8a..t.
//
// WHY [batch 18, jobs/sign-in-with-apple-beside-google-2026-12-23; Kunal's question 217 and his word of 23 Dec 2026: "Is there anything else we can front load for the run
// to build"]: Apple asks for its own sign in wherever Google's is offered in an iPhone app (its rule 4.8). It is built, with ONE switch, and the switch is off until his
// account at Apple exists: CTCloud.appleSignIn in index.html. The close line: (1) with a stub: first sign in, a hidden email, a second device, joining with a Google
// account, sign out and delete; (2) switched off, no screen changes; (3) the two buttons are the same size, 44 points or more.
//  IN NODE, the page's own code against the stand-in service:
//  TC-WB8a the one switch stands once in the page and is off; the iPhone app's web part reads it from there; (must not) it is never on without Apple's logo file.
//  TC-WB8b a first sign in with Apple: Apple's window is asked, one account is made, and the app is told once: the name Apple gave, the hidden email, the way.
//  TC-WB8c the same steps as Google's: the same calls to the service and the app told the same fields, once.
//  TC-WB8d a second device, to which Apple sends no name: the same account, with its name.
//  TC-WB8e sign out: the app is told, a restart stays signed out, the account stays in the service and the first device stays signed in.
//  TC-WB8f one person, both ways, the service joins them: one account, and the app is told both ways.
//  TC-WB8g the service refuses the second way: nobody is signed in, the page names the button that opens the account, and after that sign in the refused way is added
//          to it, with no second sign in told to the app; then either button opens the same account. Both directions.
//  TC-WB8h the other way added from the account: both ways, told without a new sign in; a way that already has an account of its own is refused and nothing changes.
//  TC-WB8i deleting an account that signs in with Apple: Apple confirms, its token is taken back before the account goes, the account is gone; where the token cannot
//          be taken back the account is deleted all the same and the answer says so; a closed confirmation deletes nothing; a Google account is confirmed by Google.
//  TC-WB8j (must not) switched off, as it ships: Google's sign in asks the service exactly as in TC-WB8c, no way but Google's is ever made, deleting asks Google's
//          window and takes no token back.
//  IN THE BROWSER, switched off (his phone):
//  TC-WB8k (must not) no word of Apple on the account sheet, the menu, Play's setup, the signed-in sheet or the delete question; Google's own button is where it was.
//  IN THE BROWSER, switched on for the run (375x761, 320x568, 1280x800):
//  TC-WB8l the two buttons stand in the account sheet, Apple's under Google's, the same size to half a point, 44 points tall or more, both on the screen without a scroll.
//  TC-WB8m Apple's button is Apple's look, rule by rule: its title and no other; black on white; the logo file as tall as the button and not cut; the title in the
//          system's letters at 43% of the button's height, in its middle; 140 by 30 or more; a tenth of its height free above it; 8% of its width free behind the title.
//  TC-WB8n (must not) the two are never offered apart: the menu and Play's sign in card have one button, Sign in, with neither name on it, and it opens the sheet.
//  TC-WB8o a first sign in with a hidden email: the name is there, the sheet and the menu say "Email hidden by Apple" and the address Apple made up is nowhere.
//  TC-WB8p the refused way: the sheet says which button to tap, and after it both ways open the account; the sheet says so.
//  TC-WB8q the other way is added from the sheet with a button the size of Apple's, and the sheet then says both.
//  TC-WB8r deleting: the question says Apple will ask, Apple's window is asked, the token is taken back, the account is gone and the app says so.
//  IN THE IPHONE APP (a stand-in phone):
//  TC-WB8s both buttons, the same size; Apple's own sheet is asked once and no web window; the name the sheet gave is written into the account and shown at once.
//  TC-WB8t deleting there: Apple's sheet confirms and the service is asked to take the token back with the phone's code (token type 3), then the account is gone.
// CT_G521_ONLY=<letters, of off,on,flows,shell> runs some browser blocks (probes and pairs only; never the graded run); CT_G521_NODE_ONLY=1 the lines that need no browser.
// CONTROL-RECORD: 714658b2 2026-12-24 total=22 red=15 scope=env:CT_G521_NODE_ONLY=1 how=THE PAIRS BREAK 521-apples-button-opens-googles-window applied to the tree (Apple's button goes Google's way): TC-WB8b, c, d, e, f, g, h and i red; a and j, which never tap Apple's button, stay green
// CONTROL-RECORD: 714658b2 2026-12-24 total=22 red=2 scope=env:CT_G521_NODE_ONLY=1 how=THE PAIRS BREAK 521-apples-token-is-never-taken-back applied to the tree (deleting takes no token back): both lines of TC-WB8i that read the token went red. The browser lines (TC-WB8k to t) and the other two breaks have no record: no browser has run them
const fs=require('fs'),path=require('path');
const L=require('../lib');const C=require('../drive/cloud'),P=require('../drive/page-cloud'),S=require('../drive/iphone-shell'),PL=require('../drive/play');
const ROOT=path.join(__dirname,'..','..'),read=(f)=>fs.readFileSync(path.join(ROOT,f),'utf8');
const ONLY=(process.env.CT_G521_ONLY||'').split(',').filter(Boolean),on=(k)=>!process.env.CT_G521_NODE_ONLY&&(!ONLY.length||ONLY.includes(k));
const HID='k7f2x9@privaterelay.appleid.com',MAIL='kai@example.test',NAME='Kai Test';
const APPLE=(more)=>C.token(Object.assign({provider:'apple.com',sub:'a-1',email:HID,name:NAME},more||{})),GOOGLE=(more)=>C.token(Object.assign({provider:'google.com',sub:'g-1',email:MAIL,name:NAME},more||{}));
const ways=(u)=>((u&&u.ways)||[]).slice().sort().join('+');
const provs=(cloud,uid)=>Object.keys((cloud.users[uid]||{providers:{}}).providers).sort().join('+');
const before=(calls,a,b)=>{const i=calls.findIndex(c=>a.test(c)),j=calls.findIndex(c=>b.test(c));return i>=0&&j>=0&&i<j;};
const LOGO='<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44"><rect x="14" y="11" width="16" height="22" rx="3" fill="#000"/></svg>';   // a stand-in for Apple's own file: its box, and no likeness of the logo

async function node(){
  // ── THE SWITCH ──
  const page=read('index.html'),sw=[...page.matchAll(/^\s*appleSignIn:(true|false),\s*$/gm)],isOn=sw.length===1&&sw[0][1]==='true';
  const B=require('../../ios/build-web.js');let shell=null,kept=[];try{shell=B.page(page).apple;kept=B.kept(path.join(ROOT,'sw.js'));}catch(e){shell=e.message;}
  L.say(sw.length===1&&shell===isOn,'node TC-WB8a the one switch for Sign in with Apple stands once in the page ('+(isOn?'on':'off')+'), and the iPhone app\'s web part reads the same from there',{n:sw.length,shell});
  const logo=fs.existsSync(path.join(ROOT,'siwa-logo-black.svg'));
  L.say(!isOn||(logo&&kept.includes('siwa-logo-black.svg')),'node TC-WB8a (must not) the switch is never on without Apple\'s own logo file beside the icons and in the worker\'s list (the switch is '+(isOn?'on':'off')+'; the file is '+(logo?'there':'not there')+')',{isOn,logo});
  // ── A FIRST SIGN IN, A HIDDEN EMAIL ──
  const cloud=C.server(),d1=await P.device(cloud,{apple:true});d1.popup({'apple.com':{token:APPLE()}});
  const start=d1.told.length,r1=await d1.ask('signInApple'),u1=d1.user()||{};
  L.say(start===1&&d1.told[0]===null&&!!r1.ok&&d1.windows().join()==='apple.com'&&Object.keys(cloud.users).length===1&&provs(cloud,u1.uid)==='apple.com','node TC-WB8b a first sign in with Apple: Apple\'s window is asked and one account is made, by Apple\'s way ('+(r1.no||'in')+'; windows asked: '+d1.windows().join(', ')+'; accounts: '+Object.keys(cloud.users).length+')',{r1,windows:d1.windows()});
  L.say(d1.told.length===2&&u1.name===NAME&&u1.email===HID&&ways(u1)==='apple.com','node TC-WB8b the app is told once: the name Apple gave, the hidden email and the way to sign in ('+JSON.stringify(u1)+', told '+(d1.told.length-1)+' time)',d1.told);
  // ── THE SAME STEPS AS GOOGLE'S ──
  const gc=C.server(),g1=await P.device(gc,{apple:true});g1.popup({'google.com':{token:GOOGLE()}});await g1.ask('signIn');const ug=g1.user()||{};
  const fields=(u)=>Object.keys(u).sort().join();
  L.say(gc.calls.join(' | ')===cloud.calls.join(' | ')&&gc.calls.includes('signIn')&&g1.told.length===2&&fields(ug)===fields(u1)&&ways(ug)==='google.com','node TC-WB8c the same steps as Google\'s: the same calls to the service ('+cloud.calls.join(', ')+') and the app told the same fields, once ('+fields(u1)+')',{google:gc.calls,apple:cloud.calls});
  // ── A SECOND DEVICE ──
  const d2=await P.device(cloud,{apple:true});d2.popup({'apple.com':{token:APPLE({name:undefined})}});await d2.ask('signInApple');const u2=d2.user()||{};
  L.say(u2.uid===u1.uid&&u2.name===NAME&&Object.keys(cloud.users).length===1,'node TC-WB8d a second device, to which Apple sends no name: the same account, with its name ('+u2.uid+', "'+u2.name+'")',u2);
  // ── SIGN OUT ──
  const out=await d2.ask('signOut'),gone=d2.user();await d2.restart();const still=d2.user();await d1.restart();const kept1=d1.user()||{};
  L.say(!!out.ok&&gone===null&&still===null&&Object.keys(cloud.users).length===1&&kept1.uid===u1.uid,'node TC-WB8e sign out: the app is told, a restart stays signed out, the account stays in the service and the first device is still signed in',{out,gone,still,kept1});
  // ── ONE PERSON, BOTH WAYS: THE SERVICE JOINS THEM ──
  {const c=C.server();c.sameEmail='join';const d=await P.device(c,{apple:true});d.popup({'google.com':{token:GOOGLE()},'apple.com':{token:APPLE({sub:'a-2',email:MAIL})}});
    await d.ask('signIn');const a=d.user()||{};await d.ask('signOut');const r=await d.ask('signInApple'),b=d.user()||{};
    L.say(!!r.ok&&!!a.uid&&b.uid===a.uid&&Object.keys(c.users).length===1&&ways(b)==='apple.com+google.com','node TC-WB8f one person, both ways, where the service joins them by the email: one account, and the app is told both ways ('+ways(b)+', accounts: '+Object.keys(c.users).length+')',{r,a,b});}
  // ── THE SERVICE REFUSES THE SECOND WAY ──
  for(const [first,second,firstName] of [['google','apple','Google'],['apple','google','Apple']]){const c=C.server();c.sameEmail='refuse';const d=await P.device(c,{apple:true});
    d.popup({'google.com':{token:GOOGLE()},'apple.com':{token:APPLE({sub:'a-2',email:MAIL})}});const call={google:'signIn',apple:'signInApple'};
    await d.ask(call[first]);const a=d.user()||{};await d.ask('signOut');
    const no=await d.ask(call[second]),nobody=d.user();
    L.say(no.no==='ct/account-by-the-other-way'&&no.other===first&&nobody===null&&Object.keys(c.users).length===1&&provs(c,a.uid)===first+'.com','node TC-WB8g an account opened with '+firstName+', then the other button: the service refuses, nobody is signed in, and the page names the button that opens the account ('+no.no+', other: '+no.other+')',{no,nobody});
    const tolds=d.told.length,back=await d.ask(call[first]),b=d.user()||{};
    L.say(!!back.ok&&b.uid===a.uid&&provs(c,a.uid)==='apple.com+google.com'&&ways(b)==='apple.com+google.com'&&d.told.length===tolds+1,'node TC-WB8g after signing in with '+firstName+' the refused way is added to that account, and the app is told of one sign in, not two (the service has '+provs(c,a.uid)+'; the app was told '+ways(b)+', '+(d.told.length-tolds)+' sign in)',{back,b,told:d.told.length-tolds});
    await d.ask('signOut');const again=await d.ask(call[second]),e=d.user()||{};
    L.say(!!again.ok&&e.uid===a.uid&&Object.keys(c.users).length===1,'node TC-WB8g from then on the other button opens the same account ('+(again.no||e.uid)+')',{again,e});}
  // ── THE OTHER WAY ADDED FROM THE ACCOUNT ──
  {const c=C.server();c.sameEmail='refuse';const d=await P.device(c,{apple:true});d.popup({'apple.com':{token:APPLE()},'google.com':{token:GOOGLE({sub:'g-9',email:'other@example.test'})}});
    await d.ask('signInApple');const a=d.user()||{},tolds=d.told.length,r=await d.ask('link','google'),b=d.user()||{};
    L.say(!!r.ok&&b.uid===a.uid&&ways(b)==='apple.com+google.com'&&provs(c,a.uid)==='apple.com+google.com'&&d.told.length===tolds&&d.profiles.length>=1,'node TC-WB8h Google added from an account that signs in with Apple: both ways, and the app is told without a new sign in ('+(r.no||ways(b))+'; sign ins told meanwhile: '+(d.told.length-tolds)+')',{r,b});
    // an Apple ID that has an account of its own cannot be added to a second one
    const c2=C.server(),x=await P.device(c2,{apple:true});x.popup({'apple.com':{token:APPLE()}});await x.ask('signInApple');await x.ask('signOut');
    x.popup({'google.com':{token:GOOGLE()},'apple.com':{token:APPLE()}});await x.ask('signIn');const g=x.user()||{},no=await x.ask('link','apple'),after=x.user()||{};
    L.say(no.no==='auth/credential-already-in-use'&&after.uid===g.uid&&ways(after)==='google.com'&&Object.keys(c2.users).length===2,'node TC-WB8h (must not) a way that already has an account of its own is refused and nothing changes: two accounts stay two ('+no.no+'; still signed in with '+ways(after)+')',{no,after});}
  // ── DELETING ──
  {const c=C.server(),d=await P.device(c,{apple:true});d.popup({'apple.com':{token:APPLE()}});await d.ask('signInApple');const n0=d.windows().length;
    d.popup({'apple.com':{code:'auth/popup-closed-by-user'}});const shut=await d.ask('deleteAccount');
    L.say(shut.no==='auth/popup-closed-by-user'&&Object.keys(c.users).length===1&&!c.calls.some(x=>/^(drop|remove|revoke)/.test(x)),'node TC-WB8i (must not) a confirmation that is closed deletes nothing ('+shut.no+'; accounts: '+Object.keys(c.users).length+')',{shut,calls:c.calls});
    d.popup({'apple.com':{token:APPLE()}});const r=await d.ask('deleteAccount'),asked=d.windows().slice(n0);
    L.say(!!r.ok&&r.ok.appleLeft===false&&asked.length>=2&&asked.every(w=>w==='apple.com')&&before(c.calls,/^again/,/^revoke/)&&before(c.calls,/^revoke/,/^remove/)&&Object.keys(c.users).length===0&&d.user()===null,'node TC-WB8i deleting an account that signs in with Apple: Apple confirms, its token is taken back before the account goes, and the account is gone ('+(r.no||'windows: '+asked.join(', ')+'; '+c.calls.filter(x=>/^(again|revoke|remove)/.test(x)).join(' then '))+')',{r,asked,calls:c.calls});
    const c2=C.server();c2.noRevoke=true;const e=await P.device(c2,{apple:true});e.popup({'apple.com':{token:APPLE()}});await e.ask('signInApple');const r2=await e.ask('deleteAccount');
    L.say(!!r2.ok&&r2.ok.appleLeft===true&&Object.keys(c2.users).length===0,'node TC-WB8i where Apple\'s token cannot be taken back the account is deleted all the same, and the answer says that Apple still lists the app ('+(r2.no||'appleLeft '+r2.ok.appleLeft)+'; accounts: '+Object.keys(c2.users).length+')',r2);
    const c3=C.server(),f=await P.device(c3,{apple:true});f.popup({'google.com':{token:GOOGLE()}});await f.ask('signIn');const m0=f.windows().length,r3=await f.ask('deleteAccount'),w3=f.windows().slice(m0);
    L.say(!!r3.ok&&r3.ok.appleLeft===false&&w3.join()==='google.com'&&!c3.calls.some(x=>/^revoke/.test(x))&&Object.keys(c3.users).length===0,'node TC-WB8i an account that signs in with Google is confirmed by Google, and no token is taken back (windows: '+w3.join(', ')+')',{r3,w3});}
  // ── SWITCHED OFF, AS IT SHIPS ──
  {const c=C.server(),d=await P.device(c,{});d.popup({'google.com':{token:GOOGLE()}});const off=d.C.appleSignIn;await d.ask('signIn');const u=d.user()||{},calls=c.calls.join(' | '),told=d.told.length /* read before the account is deleted below, which tells the app once more */;const m0=d.windows().length,r=await d.ask('deleteAccount');
    L.say(off===false&&calls===gc.calls.join(' | ')&&told===2&&ways(u)==='google.com'&&!d.providers().length,'node TC-WB8j (must not) switched off, as the page ships: Google\'s sign in asks the service what it asked before ('+calls+'), the app is told once, and no way to sign in but Google\'s is ever made (made: '+(d.providers().join(', ')||'none')+')',{off,calls,providers:d.providers()});
    L.say(!!r.ok&&d.windows().slice(m0).join()==='google.com'&&!c.calls.some(x=>/^revoke/.test(x))&&!d.providers().length&&Object.keys(c.users).length===0,'node TC-WB8j (must not) and deleting asks Google\'s window, takes no token back and still makes nothing of Apple\'s ('+(r.no||'windows: '+d.windows().slice(m0).join(', '))+')',{r,providers:d.providers()});}
}

// ── IN THE BROWSER ──────────────────────────────────────────────────────────────────────────────────────────────
const text=(b)=>b.page.evaluate(()=>document.body.innerText||'');
// every sign in button a finger can reach: its box, its letters, its logo and where its title ends
const BTNS=()=>{const vis=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>2&&r.height>2&&s.visibility!=='hidden'&&s.display!=='none';};
  const word=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim(),all=[...document.querySelectorAll('button')].filter(vis);
  const box=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),img=e.querySelector('img'),ir=img&&img.getBoundingClientRect(),last=[...e.querySelectorAll('span')].pop()||e;
    const cx=document.createElement('canvas').getContext('2d'),wide=(f)=>{cx.font=s.fontWeight+' '+s.fontSize+' '+f;return cx.measureText(last.textContent).width;};
    const g=document.createRange();g.selectNodeContents(last);const t=g.getBoundingClientRect(),hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
    return {x:r.left,y:r.top,w:r.width,h:r.height,font:parseFloat(s.fontSize),family:s.fontFamily,color:s.color,bg:s.backgroundColor,edges:(parseFloat(s.borderLeftWidth)||0)+(parseFloat(s.borderRightWidth)||0),word:word(e),
      img:ir?{x:ir.left,y:ir.top,w:ir.width,h:ir.height,ok:img.complete&&img.naturalWidth>0}:null,title:{l:t.left,r:t.right,mid:(t.top+t.bottom)/2,inter:wide('Inter'),own:wide('sans-serif')},reach:!!hit&&(hit===e||e.contains(hit))};};
  const by=(re)=>all.filter(e=>re.test(word(e))).map(box).filter(x=>x.reach);
  return {google:by(/^G ?Sign in with Google$/),apple:by(/^Sign in with Apple$/),plain:by(/^Sign in$/),addApple:by(/^Continue with Apple$/),addGoogle:by(/^G ?Continue with Google$/),vw:innerWidth,vh:innerHeight,sw:document.documentElement.scrollWidth};};
const openAccount=async(b)=>{await b.page.locator('button[title="Sign in"]:visible,button[title="Account"]:visible').first().click();await b.settle(700);};
const tap=async(b,re,wait)=>{await b.page.locator('button:visible',{hasText:re}).first().click({timeout:4000});await b.settle(wait==null?700:wait);};
// what the web windows answer from now on, also after the page is opened again (b.open() is a new page, and the person at Apple's window or Google's is still the same one)
const plan=async(b,p)=>{await b.ctx.addInitScript((p)=>{window.__popup=p;},p);await b.page.evaluate((p)=>{window.__popup=p;},p);};
// the screen's words as soon as they say what is waited for, or what they say after eight seconds: a busy machine takes longer to sign in than a quiet one
const until=async(b,re)=>{await b.page.waitForFunction((s)=>new RegExp(s).test((document.body.innerText||'').replace(/\s+/g,' ')),re.source,{timeout:8000,polling:100}).catch(()=>{});return (await text(b)).replace(/\s+/g,' ');};
// a deletion's last word, and the windows and sheets asked by then, in one look: the app starts again 1.2 seconds after it, and a page that has just started has asked nothing
const lastWord=(b)=>b.page.waitForFunction(()=>{const e=document.querySelector('[data-ct="acct-delete-msg"]'),t=e?(e.innerText||'').replace(/\s+/g,' ').trim():'';
  return t&&!/^Deleting your account/.test(t)?{msg:t,windows:(window.__fbWindows||[]).slice(),phone:(window.__asked||[]).slice()}:null;},null,{timeout:15000,polling:50}).then(h=>h.jsonValue(),()=>({msg:'',windows:[],phone:[]}));
const ready=(b)=>b.page.waitForFunction(()=>!!(window.CTCloud&&window.CTCloud._signIn),null,{timeout:15000}).then(()=>true,()=>false);
// the website's page with the stand-in service; turnOn: the page's one switch is set before any of its scripts reads it, and the stand-in logo answers for Apple's file
async function site(geo,name,cloud,turnOn){const b=await L.launch({geo,store:{ct_pool:'3'},dev:false,name:'g521-'+name});
  await C.attach(b.ctx,cloud);await C.route(b.ctx);
  if(turnOn){await b.ctx.addInitScript(()=>{try{let v;Object.defineProperty(window,'CTCloud',{configurable:true,get(){return v;},set(x){v=x;if(x&&typeof x==='object')x.appleSignIn=true;}});}catch(e){}});
    await b.ctx.route(u=>/\/siwa-logo-black\.svg$/.test(u.pathname),r=>r.fulfill({status:200,contentType:'image/svg+xml',body:LOGO}));}
  await b.open();const up=await ready(b);return {b,up};}
const shot=(b,name)=>b.page.screenshot({path:path.join(process.env.CT_SHOTS||path.join(__dirname,'..','shots'),'521-'+name+'.png')}).catch(()=>{});
const near=(a,b,by)=>Math.abs(a-b)<=(by==null?0.5:by);

L.run(async()=>{
  if(ONLY.length||process.env.CT_G521_NODE_ONLY)L.note('521 NARROWED ('+(ONLY.join(',')||'node lines only')+'): a part of this gate ran');
  if(!ONLY.length)await node();
  if(process.env.CT_G521_NODE_ONLY)return;

  // ── SWITCHED OFF, AS IT SHIPS ──
  if(on('off')){const cloud=C.server(),{b,up}=await site('kunal761','off',cloud,false);const said=[],look=async(where)=>{const t=await text(b);if(/Apple/.test(t))said.push(where+': "'+t.slice(Math.max(0,t.search(/Apple/)-30),t.search(/Apple/)+30).replace(/\s+/g,' ')+'"');return t;};
    const sw=await b.page.evaluate(()=>window.CTCloud&&window.CTCloud.appleSignIn);await look('Home');await openAccount(b);await look('the account sheet');const a=await b.page.evaluate(BTNS);
    L.say(up&&sw===false&&a.google.length===1&&!a.apple.length&&!a.plain.length&&a.google[0].h>=44,'kunal761 TC-WB8k PRECONDITION switched off, the account sheet has Google\'s button and no other ('+a.google.length+' of Google\'s, '+a.apple.length+' of Apple\'s, '+a.plain.length+' plain; '+(a.google[0]?a.google[0].w.toFixed(1)+' by '+a.google[0].h.toFixed(1)+', letters '+a.google[0].font:'none')+')',a);
    await b.page.keyboard.press('Escape').catch(()=>{});await b.open();await b.tapCt('home-menu',600);await look('the menu');const m=await b.page.evaluate(BTNS);
    L.say(m.google.length===1&&!m.plain.length&&!m.apple.length,'kunal761 TC-WB8k the menu has Google\'s own button, as before ('+m.google.length+' of Google\'s, '+m.plain.length+' plain)',m);
    await b.open();await PL.states['setup-online'](b);const setup=await look('Play\'s setup');L.say(/You need to sign in with Google first\./.test(setup.replace(/\s+/g,' ')),'kunal761 TC-WB8k Play\'s setup says to sign in with Google first, as before');
    await b.open();await ready(b);await plan(b,{'google.com':{token:GOOGLE()}});await openAccount(b);await tap(b,/Sign in with Google/);const inn=await look('the sheet, signed in'),ways0=await b.page.locator('[data-ct="acct-ways"]').count();
    L.say(inn.includes(NAME)&&inn.includes(MAIL)&&ways0===0,'kunal761 TC-WB8k signed in with Google: the name and the email, and no line about ways to sign in ('+ways0+')',inn.slice(0,200));
    await b.tapCt('acct-delete',500);const ask=(await look('the delete question')).replace(/\s+/g,' ');L.say(/It cannot be undone\. Google will ask you to confirm it is you\./.test(ask),'kunal761 TC-WB8k the delete question says Google will ask, as before');
    const made=await b.page.evaluate(()=>(window.__fbProviders||[]).slice());
    L.say(!said.length&&!made.length,'kunal761 TC-WB8k (must not) no word of Apple on five screens, and nothing of Apple\'s was made (says it: '+(said.join('; ')||'none')+'; made: '+(made.join(', ')||'none')+')',{said,made});
    L.say(!b.errs.length,'kunal761 TC-WB8k zero app errors',b.errs.slice(0,3));await b.close();}

  // ── SWITCHED ON: THE TWO BUTTONS, AT THREE SIZES ──
  if(on('on'))for(const geo of ['kunal761','se','w1280h800']){const G=geo+' ',cloud=C.server(),{b,up}=await site(geo,'on-'+geo,cloud,true);await openAccount(b);await b.settle(400);const a=await b.page.evaluate(BTNS);await shot(b,'account-sheet-both-'+geo);
    const g=a.google[0],p=a.apple[0];
    L.say(up&&a.google.length===1&&a.apple.length===1,G+'TC-WB8l PRECONDITION switched on, the account sheet has both buttons, each once and within reach ('+a.google.length+' of Google\'s, '+a.apple.length+' of Apple\'s)',a);
    if(g&&p){
      L.say(near(g.w,p.w)&&near(g.h,p.h)&&near(g.x,p.x)&&p.h>=44&&g.h>=44,G+'TC-WB8l the two buttons are the same size, 44 points tall or more (Google\'s '+g.w.toFixed(1)+' by '+g.h.toFixed(1)+' at '+g.x.toFixed(1)+', Apple\'s '+p.w.toFixed(1)+' by '+p.h.toFixed(1)+' at '+p.x.toFixed(1)+')',{g,p});
      L.say(p.y>=g.y+g.h+p.h/10-0.01&&g.y>=0&&p.y+p.h<=a.vh&&a.sw<=a.vw,G+'TC-WB8l Apple\'s stands under Google\'s with a tenth of its height or more between them, and both are on the screen without a scroll ('+(p.y-g.y-g.h).toFixed(1)+' between; Apple\'s ends at '+(p.y+p.h).toFixed(1)+' of '+a.vh+')',{g,p,vh:a.vh});
      L.say(p.word==='Sign in with Apple'&&p.color==='rgb(0, 0, 0)'&&p.bg==='rgb(255, 255, 255)',G+'TC-WB8m Apple\'s title and no other, black on white ("'+p.word+'", '+p.color+' on '+p.bg+')',p);
      L.say(!!p.img&&p.img.ok&&near(p.img.h,p.h,0.6)&&p.img.x>=p.x-0.5&&p.img.x+p.img.w<=p.x+p.w+0.5&&near(p.img.y,p.y,0.6),G+'TC-WB8m the logo file is drawn, as tall as the button and whole inside it ('+(p.img?p.img.w.toFixed(1)+' by '+p.img.h.toFixed(1)+', loaded: '+p.img.ok:'no image')+')',p.img);
      L.say(near(p.font,Math.round(p.h*0.43))&&/^-apple-system/.test(p.family)&&near(p.title.mid,p.y+p.h/2,1.5),G+'TC-WB8m the title is in the system\'s letters at 43% of the button\'s height, in its middle (letters '+p.font+' in a button of '+p.h.toFixed(1)+'; the title\'s middle at '+p.title.mid.toFixed(1)+' of '+(p.y+p.h/2).toFixed(1)+')',p);
      // the room behind the title is asked of letters as wide as the phone's: Inter, the nearest this machine has to them. Its own (DejaVu Sans) are about a fifth wider, and at 320 across
      // the title then leaves 11 of the 21 points the rule wants. The title is in the middle of the button, so half of what is left stands behind it
      const room=(p.w-p.edges-(p.img?p.img.w:0)-p.title.inter)/2;
      L.say(p.title.inter>100&&p.title.inter<p.title.own&&p.w>=140&&p.h>=30&&room>=0.08*p.w-0.01&&p.title.l>=p.x&&p.title.r<=p.x+p.w,G+'TC-WB8m 140 by 30 or more, and 8% of its width free behind the title ('+room.toFixed(1)+' free of '+p.w.toFixed(1)+' in letters as wide as the phone\'s, where 8% is '+(0.08*p.w).toFixed(1)+'; '+(p.x+p.w-p.title.r).toFixed(1)+' in this machine\'s own)',p);
      L.say(near(g.font,p.font)&&g.family===p.family,G+'TC-WB8l Google\'s title is no smaller than Apple\'s beside it ('+g.font+' and '+p.font+')',{g:g.font,p:p.font});}
    if(geo==='kunal761'){
      // never offered apart
      await b.open();await b.tapCt('home-menu',600);const m=await b.page.evaluate(BTNS);await shot(b,'menu-switched-on');
      L.say(m.plain.length===1&&!m.google.length&&!m.apple.length,G+'TC-WB8n (must not) the menu offers neither way alone: one button, Sign in ('+m.plain.length+' plain, '+m.google.length+' of Google\'s, '+m.apple.length+' of Apple\'s)',m);
      await tap(b,/^Sign in$/);const s=await b.page.evaluate(BTNS);L.say(s.google.length===1&&s.apple.length===1,G+'TC-WB8n and it opens the account sheet, with both ('+s.google.length+' and '+s.apple.length+')',s);
      await b.open();await PL.states['setup-online'](b);const setup=(await text(b)).replace(/\s+/g,' ');L.say(/You need to sign in first\./.test(setup)&&!/sign in with Google first/.test(setup),G+'TC-WB8n Play\'s setup says to sign in first, and names neither way');
      await b.open();await PL.states['online-continue'](b);const c=await b.page.evaluate(BTNS);L.say(c.plain.length===1&&!c.google.length&&!c.apple.length,G+'TC-WB8n (must not) Play\'s sign in card has one button, Sign in ('+c.plain.length+' plain, '+c.google.length+' of Google\'s)',c);
      await tap(b,/^Sign in$/);const s2=await b.page.evaluate(BTNS);L.say(s2.google.length===1&&s2.apple.length===1,G+'TC-WB8n and it opens the account sheet too, with both ('+s2.google.length+' and '+s2.apple.length+')',s2);}
    L.say(!b.errs.length,G+'TC-WB8l zero app errors',b.errs.slice(0,3));await b.close();}

  // ── SWITCHED ON: THE FLOWS, ON HIS PHONE ──
  if(on('flows')){const G='kunal761 ';
    // a first sign in with a hidden email; the other way added; deleting
    {const cloud=C.server();cloud.sameEmail='refuse';const {b}=await site('kunal761','first',cloud,true);await plan(b,{'apple.com':{token:APPLE()},'google.com':{token:GOOGLE({sub:'g-9',email:'other@example.test'})}});
      await openAccount(b);await tap(b,/^Sign in with Apple$/,300);const t=await until(b,new RegExp(NAME+'.*Email hidden by Apple')),w=await b.page.evaluate(()=>window.__fbWindows||[]);await shot(b,'signed-in-hidden-email');
      L.say(t.includes(NAME)&&/Email hidden by Apple/.test(t)&&!/privaterelay/.test(t)&&w.join()==='apple.com'&&Object.keys(cloud.users).length===1,G+'TC-WB8o a first sign in with a hidden email: the name is there, the sheet says the email is hidden, and the address Apple made up is nowhere (windows: '+w.join(', ')+')',t.slice(0,300));
      const line=(t.replace(/\s+/g,' ').match(/You sign in with [^.]*\.[^:]*:/)||[''])[0],add=await b.page.evaluate(BTNS);
      L.say(/^You sign in with Apple\. Add Google to open this same account either way:$/.test(line)&&add.addGoogle.length===1&&add.addGoogle[0].h>=44,G+'TC-WB8q the sheet says which way he signs in and offers the other, 44 tall or more ("'+line+'", '+(add.addGoogle[0]?add.addGoogle[0].h.toFixed(1):'no button')+')',add);
      await b.page.keyboard.press('Escape').catch(()=>{});await b.open();await b.tapCt('home-menu',600);const menu=await text(b);L.say(/Email hidden by Apple/.test(menu)&&!/privaterelay/.test(menu),G+'TC-WB8o the menu says the same, and not the address');
      await b.open();await openAccount(b);await tap(b,/Continue with Google/,300);const both=await until(b,/Both open this account/);await shot(b,'signed-in-both-ways');
      L.say(/You sign in with Google or with Apple\. Both open this account\./.test(both)&&provs(cloud,'uid1')==='apple.com+google.com',G+'TC-WB8q Google is added from the sheet, and the sheet then says both (the service has '+provs(cloud,'uid1')+')',both.slice(0,300));
      await b.tapCt('acct-delete',500);const ask=(await text(b)).replace(/\s+/g,' '),n0=(await b.page.evaluate(()=>window.__fbWindows||[])).length;
      await b.page.locator('[data-ct="acct-delete-go"]:visible').first().click();const end=await lastWord(b),msg=end.msg,w2=end.windows.slice(n0);
      L.say(/It cannot be undone\. Apple will ask you to confirm it is you\./.test(ask)&&w2.join()==='apple.com'&&before(cloud.calls,/^revoke/,/^remove/)&&Object.keys(cloud.users).length===0&&/^Your account and its data are deleted\.$/.test(msg.trim()),G+'TC-WB8r deleting: the question says Apple will ask, Apple\'s window is asked, the token is taken back, the account is gone and the app says so ("'+msg.trim()+'"; windows: '+w2.join(', ')+')',{ask:ask.slice(-120),w2,msg});
      L.say(!b.errs.length,G+'TC-WB8o zero app errors',b.errs.slice(0,3));await b.close();}
    // the refused way
    {const cloud=C.server();cloud.sameEmail='refuse';cloud.users.uid1={uid:'uid1',name:NAME,email:MAIL,photo:null,providers:{'google.com':'g-1'},madeAt:1};cloud.n=1;
      const {b}=await site('kunal761','refused',cloud,true);await plan(b,{'apple.com':{token:APPLE({sub:'a-2',email:MAIL})},'google.com':{token:GOOGLE()}});
      await openAccount(b);await tap(b,/^Sign in with Apple$/,300);await until(b,/This email already has an account here/);const no=await b.page.locator('[data-ct="signin-err"]').first().innerText({timeout:2000}).catch(()=>''),a=await b.page.evaluate(BTNS);await shot(b,'the-other-way-first');
      L.say(/^This email already has an account here, opened with Google\. Tap Sign in with Google\. Apple is then added to it\.$/.test(no.trim())&&a.google.length===1&&a.apple.length===1,G+'TC-WB8p the service refuses Apple for an email that has an account by Google: the sheet says which button to tap, and both are still there ("'+no.trim()+'")',{no,a});
      await tap(b,/Sign in with Google/,300);const t=await until(b,/Both open this account/);
      L.say(/You sign in with Google or with Apple\. Both open this account\./.test(t)&&provs(cloud,'uid1')==='apple.com+google.com'&&Object.keys(cloud.users).length===1,G+'TC-WB8p after Google\'s sign in Apple is added to that account, and the sheet says both (the service has '+provs(cloud,'uid1')+')',t.slice(0,300));
      L.say(!b.errs.length,G+'TC-WB8p zero app errors',b.errs.slice(0,3));await b.close();}}

  // ── THE IPHONE APP ──
  if(on('shell')){const CLIENT='123456789-abcdef.apps.googleusercontent.com',cloud=C.server();
    const b=await L.launch(Object.assign({},L.geoOpts(S.WINDOW),{store:{ct_pool:'3'},dev:false,name:'g521-shell'}));
    const s=await S.start(b,{switches:{googleClientId:CLIENT,appleSignIn:true},cloud,go:false,phone:{apple:{idToken:APPLE({name:undefined}),nonce:'word-of-this-sign-in',code:'code-from-the-phone',name:NAME}}});
    fs.writeFileSync(path.join(s.dir,'siwa-logo-black.svg'),LOGO);const took=[];
    await b.page.route(u=>u.hostname==='identitytoolkit.googleapis.com',r=>{took.push({url:r.request().url(),body:r.request().postData()||''});return r.fulfill({status:200,contentType:'application/json',body:'{}'});});
    await s.open();await ready(b);await openAccount(b);const a=await b.page.evaluate(BTNS),g=a.google[0],p=a.apple[0];await shot(b,'iphone-app-both');
    L.say(a.google.length===1&&a.apple.length===1&&!!g&&!!p&&near(g.w,p.w)&&near(g.h,p.h)&&p.h>=44&&!!p.img&&p.img.ok,'TC-WB8s in the iPhone app both buttons stand in the account sheet, the same size, 44 or more ('+(g&&p?g.w.toFixed(1)+' by '+g.h.toFixed(1)+' and '+p.w.toFixed(1)+' by '+p.h.toFixed(1):'missing')+')',a);
    await tap(b,/^Sign in with Apple$/,300);const t=await until(b,new RegExp(NAME+'.*Email hidden by Apple')),asked=await s.asked(),w=await b.page.evaluate(()=>window.__fbWindows||[]);
    L.say(asked.filter(x=>x[0]==='apple').length===1&&!asked.some(x=>x[0]==='google')&&!w.length&&Object.keys(cloud.users).length===1,'TC-WB8s Apple\'s own sheet is asked once, and no web window ('+asked.map(x=>x[0]).join(', ')+'; web windows: '+w.length+')',{asked,w});
    L.say((cloud.users.uid1||{}).name===NAME&&t.includes(NAME)&&/Email hidden by Apple/.test(t),'TC-WB8s the name the phone\'s sheet gave is written into the account and shown at once (the service has "'+(cloud.users.uid1||{}).name+'")',t.slice(0,200));
    await b.tapCt('acct-delete',500);await b.page.locator('[data-ct="acct-delete-go"]:visible').first().click();const end=await lastWord(b),msg=end.msg,asked2=end.phone;
    let sent={};try{sent=JSON.parse((took[0]||{}).body||'{}');}catch(e){}
    L.say(asked2.filter(x=>x[0]==='apple').length===2&&took.length===1&&/\/v2\/accounts:revokeToken\?key=/.test(took[0].url)&&sent.providerId==='apple.com'&&sent.tokenType==='3'&&sent.token==='code-from-the-phone'&&!!sent.idToken&&Object.keys(cloud.users).length===0&&/^Your account and its data are deleted\.$/.test(msg.trim()),'TC-WB8t deleting in the iPhone app: Apple\'s sheet confirms, the service is asked to take the token back with the phone\'s code (token type 3), and the account is gone ("'+msg.trim()+'"; asked: '+JSON.stringify(sent).slice(0,120)+')',{asked2,took,msg});
    L.say(!b.errs.length,'TC-WB8s zero app errors',b.errs.slice(0,3));await b.close();await s.close();}
},'521-sign-in-with-apple-beside-google');
