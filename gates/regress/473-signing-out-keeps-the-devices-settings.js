'use strict';
// gates/regress/473-signing-out-keeps-the-devices-settings.js - SIGNING OUT KEEPS THE DEVICE'S OWN SETTINGS, AND THE STYLE PICKER TICKS THE STYLE IN USE. TC-AC10a..h.
//
// WHY [batch 18 #557 B2, AC10; jobs/signing-out-keeps-the-devices-own-settings-2026-12-23; the app audit's findings A7-07 and A7-14; US-R284]: signing out with 'Remove my data
// from this device' ticked (it is by default) put the Coach look back to Combed back, the evaluation bar back above the board and the evaluation graph back to full, while sound,
// colours, pieces and style stayed. The bar's place and the graph's size are kept on the device alone, so they never came back. Delete account and a change of account run the
// same clearing. And a Pro style stored on a device without Pro (a subscriber who signed out) kept the tick in the style picker, though the app was drawing Classic.
// GEOMETRY: kunal761 (his phone, R19); nothing here is a matter of size.
// THE ENGINE BRANCH: nothing here asks an engine for anything (Home, the Account sheet, the Menu, Look and feel); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP): the stored settings after the way out has run and the app has started again, and the Menu's own words for them. NO LIVE SERVICE:
// window.CTCloud is gate 137's stand-in, which counts its calls in sessionStorage and answers signed out once it was asked to.
//  A device with sound off, colours 3, the Spatial pieces, the evaluation bar on the left, the graph half size and the Owl coach, and an account's own data on it, leaves its
//  player three ways: Sign out (the box ticked, as it comes), Delete account, and another account signing in. After each:
//  (a) PRECONDITION the way was gone through: the stand-in was asked once, or the device's owner changed;
//  (b) the bar's place, the graph's size and the Coach look are as he set them;
//  (c) sound, colours and pieces still are too;
//  (d) the account's own data is cleared: lessons, rating, mistakes, linked name, followed accounts, puzzles;
//  (e) and the Menu says so in words: Coach look Owl, Evaluation bar Left, Evaluation graph HALF.
//  The style picker, a Pro style stored: (f) without Pro the tick is on Classic, the style the app draws, for each of the two; (g) with Pro it is on the stored style.
//  (h) zero app errors.
// BATCH 18 AC13 [jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23; the final read's fault 3 and the play and account reader's PA1, PA8, PA15, PA17;
// US-R284]: signing out cleared his pasted games, his Tactics ticks and the game in progress for good while the sheet said his progress stays; what was still on its way to the account was
// lost without a word; the opponent stayed and his strength went; offline the button did nothing. Signed in to a stand-in account that keeps what it is sent (TC-AC13d..l):
//  (d) the sheet names the pasted games older than his newest 20 (AC16: those 20 are in the account) and the game in progress before he taps, one or both, and says nothing of them when there
//      are none (four openings);
//  (e) ticks made on this phone and on another are all in the account, and all back after Sign out and signing in again; (f) the opponent he chose goes with his strength;
//  (g) a lesson finished a moment before he taps Sign out is in the account when the phone is cleared;
//  (h) with an account that does not answer he is told, nothing is cleared and he is still signed in; 'Cancel' leaves it so, and 'Sign out anyway' clears it;
//  (l) he closes the sheet while it is still sending: he stays signed in, nothing is cleared, and the question opens afresh;
//  (i) with the box off, nothing is cleared and nothing is asked; (k) offline, with nothing waiting, he is signed out within 5 seconds though the server never answers.
// CT_G473_SHOT=<path prefix> takes two pictures on the way: the Menu after signing out, and the style picker without Pro.
// KNOW ITS LIMIT: what another account's own saved Coach look does when it comes down (the newer change wins) is gate 145's; the Google window and the deletion itself are not driven.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=6 scope=trial:30f7ffc72416 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-keeps-the-devices-own-settings-2026-12-23.json, break the-three-go-with-the-account: the bar's place, the graph's size and the Coach look are cleared with the account's data again, as before - red: TC-AC10b, TC-AC10e; the real code (bundle 2c51cf1622a7) 38 of 38 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=2 scope=trial:851db2938532 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-keeps-the-devices-own-settings-2026-12-23.json, break the-tick-on-the-stored-style: the picker ticks the stored Pro style though the app draws Classic, as before - red: TC-AC10f; the real code (bundle 2c51cf1622a7) 38 of 38 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=7 scope=trial:6d308be21b35 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-keeps-the-devices-own-settings-2026-12-23.json, break nothing-of-the-account-is-cleared: a list of what to keep that grows too far: leaving keeps the last player's lessons, rating and names on the device - red: TC-AC10d, TC-AC13g, TC-AC13f, TC-AC13e, TC-AC13j; the real code (bundle 2c51cf1622a7) 38 of 38 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=14 red=1 scope=trial:5a9b425ca16d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23.json, break the-sheet-says-nothing-of-them: the Sign out sheet does not name his pasted games and the game in progress - red: TC-AC13d; the real code (bundle 7e91384666e4) 14 of 14 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=14 red=1 scope=trial:a93b2268f240 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23.json, break the-ticks-stay-on-the-phone: his ticks in Tactics & Strategy are not sent to the account - red: TC-AC13e; the real code (bundle 7e91384666e4) 14 of 14 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=14 red=7 scope=trial:a81d9980d13c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23.json, break sign-out-clears-before-anything-is-sent: Sign out cancels the waiting backup and clears the phone at once, waits for a server that never answers, and leaves the opponent without his strength - red: TC-AC13g, TC-AC13f, TC-AC13h, TC-AC13i, TC-AC13j, TC-AC13l, TC-AC13k; the real code (bundle 7e91384666e4) 14 of 14 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const M=require('../drive/menu'),H=require('../drive/home');const {standIn}=require('../drive/stand-in-account');
const ONLY=(process.env.CT_G473_ONLY||'').split(',').filter(Boolean);const on=k=>!ONLY.length||ONLY.includes(k),SHOT=process.env.CT_G473_SHOT||'';
const STUB=(cfg)=>{const ss=(k,d)=>{try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};const put=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}};
  const me={uid:cfg.uid||'u-me',name:'Me',email:'',photo:''};
  const base={ready:true,user:null,onAuth(cb){setTimeout(()=>{const u=(cfg.out||ss('st_out',0))?null:me;base.user=u;try{cb(u);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(!!cfg.pro);}catch(e){}},40);return ()=>{};},
    load:async()=>null,save:async()=>{},signOut:async()=>{put('st_signout',ss('st_signout',0)+1);put('st_out',1);},deleteAccount:async()=>{put('st_delete',ss('st_delete',0)+1);put('st_out',1);return {ok:true};},
    nearbyLeave:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const HIS={ct_evalunder:'0',ct_graphsize:'half',ct_coachstyle:'owl'},REST={ct_sound:'0',ct_theme:'3',ct_pieceSet:'spatial'};
const DATA={ct_learnprog:'{"MARK":{"learned":true,"days":["2026-11-01"]}}',ct_rating:'{"r":1234,"n":9}',ct_mymistakes:'[{"fen":"MARK"}]',ct_ccuser:'markplayer',ct_accts:'["cc:markplayer"]','chesstrainer.progress.v1':'{"solved":{"MARK":1}}'};
const SEED=Object.assign({ct_pool:'3',ct_evalgraph:'1',ct_evalmig361:'1',ct_evalmig550:'1'},HIS,REST,DATA);
// GONE = the seeded value is no longer there: the app writes its own defaults for some keys at the next start, so absence is not asked for (gate 137's rule)
const OLD=/MARK|markplayer|1234/;
const store=(b,ks)=>b.page.evaluate(ks=>{const o={};for(const k of ks){try{o[k]=localStorage.getItem(k);}catch(e){o[k]='ERR';}}return o;},ks);
const sess=(b,k)=>b.page.evaluate(k=>{try{return JSON.parse(sessionStorage.getItem(k)||'null');}catch(e){return null;}},k);
async function afterReload(b){await b.settle(2500);try{await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:20000});}catch(e){}await b.settle(900);}
async function launch(name,st,cfg){const b=await L.launch({geo:'kunal761',name:'g473-'+name,store:st});await standIn(b.ctx,STUB,cfg);await b.open();await b.settle(700);return b;}
const press=async(b,sel,re)=>{const ok=await b.page.evaluate(([sel,s])=>{const re=new RegExp(s);const e=[...document.querySelectorAll(sel)].filter(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1).pop();if(!e)return false;e.click();return true;},[sel,re]);await b.settle(500);return ok;};
const sheet=async b=>{await b.home();await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>x.title==='Account'&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(700);};
// the Menu from Home's own button, its rows by their hooks, with every row it can fold open; words are compared without the spaces between them
const MENU=async b=>{let ok=true;try{await b.home();await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-menu"]');if(e)e.click();});await b.settle(700);await M.openCoach(b);await M.openMore(b);await b.settle(400);}catch(e){ok=false;L.note('Menu: '+String(e&&e.message||e).split('\n')[0]);}
  return b.page.evaluate(ok=>{const norm=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;const s=document.querySelector('[data-ct="menu-sheet"]');if(!s)return {ok:false};const q=c=>s.querySelector('[data-ct="'+c+'"]');
    const bar=q('menu-evalbar');return {ok,coach:norm(q('menu-coach')),graph:norm(q('menu-evalgraph')),bar:bar?[...bar.querySelectorAll('button[aria-pressed="true"]')].map(norm).join('+'):null};},ok);};
const WAYS=[
 {k:'signout',n:'Sign out',cfg:{uid:'u-me'},go:async b=>{await sheet(b);const a=await press(b,'button','^Sign out$');const tick=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('input[type=checkbox]')].find(x=>x.getBoundingClientRect().width>1);return e?e.checked:null;});
    const c=await press(b,'button','^Sign out$');await afterReload(b);return {a,tick,c,asked:await sess(b,'st_signout')};},done:r=>r.a&&r.tick===true&&r.c&&r.asked===1},
 {k:'delete',n:'Delete account',cfg:{uid:'u-me'},go:async b=>{await sheet(b);const a=await press(b,'button','^Delete account$');const c=await press(b,'button','^Delete my account$');await afterReload(b);return {a,c,asked:await sess(b,'st_delete')};},done:r=>r.a&&r.c&&r.asked===1},
 {k:'other',n:'another account signing in',cfg:{uid:'u-new'},store:{ct_owner:'u-before'},go:async b=>{await afterReload(b);return store(b,['ct_owner']);},done:r=>r.ct_owner==='u-new'}];
// ════════ AC13: an account that keeps what it is sent; st_fail: it does not answer; st_slow: it takes that long; st_hang: leaving Play nearby never answers, as offline ════════
const STUB13=()=>{const ss=(k,d)=>{try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},put=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}},me={uid:'u-me',name:'Me',email:'',photo:''},off=()=>{if(ss('st_fail',0))throw new Error('unavailable');};window.__saves=0;
  const base={ready:true,user:null,onAuth(cb){setTimeout(()=>{const u=ss('st_out',0)?null:me;base.user=u;try{cb(u);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},40);return ()=>{};},
    load:async()=>{off();const w=ss('st_slow',0);if(w)await new Promise(r=>setTimeout(r,w));return ss('st_doc',null);},save:async(d)=>{off();window.__saves++;const doc=ss('st_doc',null)||{};for(const k of Object.keys(d||{})){if(k==='ctProgress')doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);else doc[k]=d[k];}put('st_doc',doc);},
    signOut:async()=>{put('st_signout',ss('st_signout',0)+1);put('st_out',1);},nearbyLeave:()=>ss('st_hang',0)?new Promise(()=>{}):Promise.resolve(),gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const PASTED=(n)=>JSON.stringify(Array.from({length:n},(_,i)=>{const mv='a3 a4 b3 b4 c3 c4 d3 d4 e3 e4 f3 f4 g3 g4 h3 h4 Na3 Nc3 Nf3 Nh3'.split(' ')[i%20]+(i<20?' e5':' d5');return {src:'pg',id:'g473-'+i,pgn:'[White "Ann"]\n[Black "Bob"]\n[Result "1-0"]\n\n1. '+mv+' 1-0',white:'Ann',black:'Bob',res:'1-0',day:'2026.12.01',at:1791000000000+i,mv};}));
const GAME=JSON.stringify({v:1,id:'g473',at:1791000000000,opp:'computer',pc:'w',elo:900,bot:'rosa',tc:null,clk:null,start:null,began:true,mv:['e2e4','e7e5'],fen:'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1'});
const PLAIN={ct_pool:'3',ct_welcome:'skip',ct_bril_reset_v1:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0}},OUT='[data-ct="acct-signout-confirm"]';
const words=b=>b.page.evaluate(q=>{const e=document.querySelector(q);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;},OUT),flag=(b,o)=>b.page.evaluate(o=>{for(const k of Object.keys(o))sessionStorage.setItem(k,JSON.stringify(o[k]));},o),acct=b=>sess(b,'st_doc').then(d=>(d||{}).ctProgress||{});
const until=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}};
const native=(b,o)=>b.page.evaluate(o=>{for(const k of Object.keys(o)){if(o[k]==null)localStorage.removeItem(k);else Storage.prototype.setItem.call(localStorage,k,o[k]);}},o);
const ask=async b=>{await sheet(b);return press(b,'button','^Sign out$');},go=(b,re)=>b.page.evaluate(([q,s])=>{const e=[...document.querySelectorAll(q+' button')].find(x=>new RegExp(s).test((x.innerText||'').trim())&&!x.disabled);if(!e)return false;e.click();return true;},[OUT,re||'^Sign out$']);
const out13=(b,ms)=>until(b,async()=>(await sess(b,'st_signout'))>0,ms);
async function ac13(){
  { // (d) the words, for what there is
    const b=await L.launch({geo:'kunal761',name:'g473-words',store:Object.assign({},PLAIN,{ct_pasted:PASTED(23),ct_keptgame:GAME})});await b.ctx.addInitScript(STUB13);const got=[];
    for(const [n,g] of [[23,1],[21,0],[20,1],[20,0]]){/* AC16 (batch 18, B2): the newest 20 are in the account, so only the older ones are named; it was 3, 1 and 0 of them */if(got.length){await native(b,{ct_pasted:n?PASTED(n):null,ct_keptgame:g?GAME:null});await b.page.evaluate(()=>{try{const d=JSON.parse(sessionStorage.getItem('st_doc'));if(d&&d.ctProgress){delete d.ctProgress.ct_pasted;sessionStorage.setItem('st_doc',JSON.stringify(d));}}catch(e){}});/* and the account has none of the last round's, which would come back */}await b.open();await b.settle(700);await ask(b);const w=await words(b);got.push({n,g,w});}
    const say=['your 3 oldest pasted games and your game in progress','your oldest pasted game','your game in progress',null],bad=got.filter((x,i)=>{const m=/Only here, and gone for good if removed: ([^.]*)\./.exec(x.w||'');return !/Stays in your account:/.test(x.w||'')||(say[i]===null?(!!m||/oldest pasted|in progress/.test(x.w)):!m||m[1]!==say[i]);});
    L.say(bad.length===0,'TC-AC13d before he taps the sheet names what nothing brings back, and only what there is ('+got.map((x,i)=>x.n+' pasted'+(x.g?' and a game':'')+': '+((/Only here, and gone for good if removed: ([^.]*)\./.exec(x.w||'')||[])[1]||'nothing said')).join('; ')+')',bad);L.say(b.errs.length===0,'TC-AC13z the words: zero app errors',b.errs.slice(0,3));await b.close();}
  { // (e)(f)(g) the ticks, the opponent, the last change
    const b=await L.launch({geo:'kunal761',name:'g473-ticks',store:Object.assign({},PLAIN,{ct_tacsolved:[0,1],ct_bot:'viktor',ct_elo:'2350',ct_syncmeta:{t:{ct_tacsolved:1791000000000,ct_bot:1791000000000,ct_elo:1791000000000},s:{}}})});await b.ctx.addInitScript(STUB13);await b.ctx.addInitScript(()=>{try{if(!sessionStorage.getItem('st_doc'))sessionStorage.setItem('st_doc',JSON.stringify({ctProgress:{ct_tacsolved:'[1,5]'}}));}catch(e){}});
    await b.open();const up=await until(b,async()=>{const d=await acct(b);return d.ct_tacsolved==='[0,1,5]';},6000);const here=await store(b,['ct_tacsolved']);await b.settle(1500);
    await ask(b);await b.page.evaluate(()=>localStorage.setItem('ct_learnprog',JSON.stringify({'Italian Game':{learned:true,days:['2026-12-23'],bseq:1}})));const tap=await go(b),left=await out13(b,9000);await afterReload(b);const s=await store(b,['ct_tacsolved','ct_learnprog','ct_bot','ct_elo']),d=await acct(b);
    L.say(tap&&!!left&&/Italian Game/.test(d.ct_learnprog||'')&&!/Italian Game/.test(s.ct_learnprog||''),'TC-AC13g a lesson finished a moment before he taps Sign out is in the account when the phone is cleared ('+(/Italian Game/.test(d.ct_learnprog||'')?'in the account':'not in the account')+', '+(/Italian Game/.test(s.ct_learnprog||'')?'still':'not')+' on the phone)',{d:(d.ct_learnprog||'').slice(0,80)});
    L.say(!!left&&!(s.ct_bot)&&(s.ct_elo==null||s.ct_elo==='800')&&d.ct_bot==='viktor'&&d.ct_elo==='2350','TC-AC13f after Sign out neither the opponent he chose nor his strength is left on the phone ('+JSON.stringify(s.ct_bot)+', '+JSON.stringify(s.ct_elo)+'), and both are in the account',s);
    await flag(b,{st_out:0});await b.open();const back=await until(b,async()=>(await store(b,['ct_tacsolved'])).ct_tacsolved==='[0,1,5]',6000);
    L.say(!!up&&here.ct_tacsolved==='[0,1,5]'&&!!left&&!s.ct_tacsolved&&!!back,'TC-AC13e the ticks of both his phones are in the account, go with Sign out, and are all back when he signs in again (the account '+d.ct_tacsolved+', after signing in '+(await store(b,['ct_tacsolved'])).ct_tacsolved+')',{here,s});L.say(b.errs.length===0,'TC-AC13z the ticks: zero app errors',b.errs.slice(0,3));await b.close();}
  { // (h)(i) an account that does not answer
    const b=await L.launch({geo:'kunal761',name:'g473-fail',store:Object.assign({},PLAIN,{ct_rating:{r:845,n:9}})});await b.ctx.addInitScript(STUB13);await b.open();await until(b,async()=>(await acct(b)).ct_rating,6000);await b.settle(600);await flag(b,{st_fail:1});await b.page.evaluate(()=>localStorage.setItem('ct_rating',JSON.stringify({r:900,n:10})));
    await ask(b);const tap=await go(b);const told=await until(b,async()=>/cannot be reached/.test(await words(b)||''),9000);const w=await words(b),s1=await store(b,['ct_rating']),n1=await sess(b,'st_signout');if(SHOT)await b.page.screenshot({path:SHOT+'-sign-out-asks-375x761.png'});
    L.say(tap&&!!told&&!n1&&/900/.test(s1.ct_rating||'')&&/Sign out anyway/.test(w||''),'TC-AC13h the account does not answer: he is told and asked, still signed in, and nothing is cleared ("'+((/Your account cannot[^.]*\.[^.]*\./.exec(w||'')||['nothing said'])[0])+'")',{w,n1});
    await go(b,'^Cancel$');await b.settle(400);const s2=await store(b,['ct_rating']);await ask(b);await b.page.evaluate(q=>{const e=document.querySelector(q+' input[type=checkbox]');if(e&&e.checked)e.click();},OUT);await b.settle(300);await go(b);const out=await out13(b,5000);await b.settle(900);const s3=await store(b,['ct_rating']);
    L.say(/900/.test(s2.ct_rating||'')&&!!out&&/900/.test(s3.ct_rating||''),'TC-AC13i after Cancel all is as it was; with the box off he is signed out at once and nothing leaves the phone ('+s3.ct_rating+')',{s2,s3});
    await flag(b,{st_out:0,st_signout:0});await b.open();await b.settle(900);await ask(b);await go(b);await until(b,async()=>/Sign out anyway/.test(await words(b)||''),9000);const any=await go(b,'^Sign out anyway$'),gone=await out13(b,6000);await afterReload(b);const s4=await store(b,['ct_rating']);
    L.say(any&&!!gone&&!/900/.test(s4.ct_rating||''),'TC-AC13j and Sign out anyway does what it says ('+(gone?'signed out':'still signed in')+', his rating '+(/900/.test(s4.ct_rating||'')?'still here':'gone from the phone')+')',s4);L.say(b.errs.length===0,'TC-AC13z an account that does not answer: zero app errors',b.errs.slice(0,3));await b.close();}
  { // (l) the sheet closed while it is still sending
    const b=await L.launch({geo:'kunal761',name:'g473-back',store:Object.assign({},PLAIN,{ct_rating:{r:845,n:9}})});await b.ctx.addInitScript(STUB13);await b.open();await until(b,async()=>(await acct(b)).ct_rating,6000);await b.settle(900);await flag(b,{st_slow:3000});await ask(b);await b.page.evaluate(()=>localStorage.setItem('ct_rating',JSON.stringify({r:900,n:10})));await go(b);
    const busy=await until(b,async()=>/Signing out/.test(await words(b)||''),1500),shut=await b.page.evaluate(q=>{let p=document.querySelector(q),x=null;while(p&&!(x=p.querySelector('[aria-label="Close"]')))p=p.parentElement;if(!x)return false;x.click();return true;},OUT);await b.settle(5500);
    const n=await sess(b,'st_signout'),s=await store(b,['ct_rating']);await flag(b,{st_slow:0});await ask(b);const w=await words(b)||'';
    L.say(!!busy&&shut&&!n&&/900/.test(s.ct_rating||'')&&/Stays in your account:/.test(w)&&!/Sign out anyway|Signing out/.test(w),'TC-AC13l he closes the sheet while it is still sending: he stays signed in, nothing is cleared, and the question opens afresh ('+(n?'signed out':'signed in')+', his rating '+(s.ct_rating||'gone')+')',{busy,shut,w:w.slice(0,60)});L.say(b.errs.length===0,'TC-AC13z the sheet closed: zero app errors',b.errs.slice(0,3));await b.close();}
  { // (k) offline, nothing waiting
    const b=await L.launch({geo:'kunal761',name:'g473-offline',store:Object.assign({},PLAIN,{ct_rating:{r:845,n:9}})});await b.ctx.addInitScript(STUB13);await b.open();await until(b,async()=>(await acct(b)).ct_rating,6000);await b.settle(900);await flag(b,{st_hang:1});await ask(b);const t0=Date.now();await go(b);const out=await out13(b,7000);const ms=Date.now()-t0;
    L.say(!!out&&ms<5000,'TC-AC13k with nothing waiting, and a server that never answers, he is signed out all the same ('+(out?'after '+(ms/1000).toFixed(1)+' s':'not after '+Math.round(ms/1000)+' s')+')',{ms});await b.close();}
}
L.run(async()=>{
  for(const w of WAYS){if(!on(w.k))continue;const T=w.n+': ';const b=await launch(w.k,Object.assign({},SEED,w.store||{}),w.cfg);let r=null;try{r=await w.go(b);}catch(e){L.note(T+String(e&&e.message||e).split('\n')[0]);}
    const s=await store(b,[...Object.keys(HIS),...Object.keys(REST),...Object.keys(DATA)]);
    L.say(!!r&&w.done(r),'TC-AC10a '+T+'PRECONDITION it was gone through once, and the app has started again',r);
    const off=Object.keys(HIS).filter(k=>s[k]!==HIS[k]);
    L.say(!!r&&w.done(r)&&off.length===0,'TC-AC10b '+T+'the evaluation bar\'s place, the graph\'s size and the Coach look are as he set them ('+Object.keys(HIS).map(k=>k.slice(3)+' '+s[k]).join(', ')+')',{off,s});
    const off2=Object.keys(REST).filter(k=>s[k]!==REST[k]);
    L.say(!!r&&w.done(r)&&off2.length===0,'TC-AC10c '+T+'sound, colours and pieces are too ('+Object.keys(REST).map(k=>k.slice(3)+' '+s[k]).join(', ')+')',off2);
    const left=Object.keys(DATA).filter(k=>s[k]!=null&&OLD.test(s[k]));
    L.say(!!r&&w.done(r)&&left.length===0,'TC-AC10d '+T+'the account\'s own data is cleared from the device ('+(left.length?'still there: '+left.join(', '):Object.keys(DATA).length+' looked for, none left')+')',left);
    const m=await MENU(b);if(SHOT&&w.k==='signout')await b.page.screenshot({path:SHOT+'-the-menu-after-signing-out-375x761.png'});
    L.say(m.ok&&/Owl/.test(m.coach||'')&&m.bar==='Left'&&/HALF/.test(m.graph||''),'TC-AC10e '+T+'the Menu says the same ("'+(m.coach||'no Coach look row')+'", Evaluation bar "'+m.bar+'", "'+(m.graph||'no Evaluation graph row').slice(0,60)+'")',m);
    L.say(b.errs.length===0,'TC-AC10h '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
  if(on('style'))for(const [skin,name,pro] of [['0','Playful',false],['2','Medieval',false],['2','Medieval',true]]){const T=name+' stored, '+(pro?'with Pro':'without Pro')+': ';
    const b=await launch('style-'+skin+(pro?'-pro':''),{ct_pool:'3',ct_skin:skin},pro?{uid:'u-me',pro:true}:{out:true});await b.settle(600);let row=null,ok=true;
    try{await H.states['home-look'](b);row=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('[data-ct="look"] button')].find(e=>/^Style/.test((e.innerText||'').replace(/\s+/g,' ').trim()));return x?(x.innerText||'').replace(/\s+/g,' ').trim():null;});ok=await press(b,'[data-ct="look"] button','^Style');}catch(e){ok=false;L.note(T+String(e&&e.message||e).split('\n')[0]);}
    if(SHOT&&skin==='2'&&!pro)await b.page.screenshot({path:SHOT+'-the-style-picker-without-pro-375x761.png'});
    const p=await b.page.evaluate(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const B={Playful:/Bright, rounded and friendly/,Classic:/Clean tournament green/,Medieval:/Aged stone, parchment & gold/};const out={};
      for(const k of Object.keys(B)){const e=[...document.querySelectorAll('button')].filter(x=>B[k].test(norm(x.innerText))&&x.getBoundingClientRect().width>1).pop();out[k]=e?{tick:/\u2713/.test(e.innerText||''),pro:/\bPRO\b/.test(e.innerText||'')}:null;}return out;});
    const ticked=Object.keys(p).filter(k=>p[k]&&p[k].tick),want=pro?name:'Classic';
    L.say(ok&&Object.values(p).every(Boolean)&&ticked.length===1&&ticked[0]===want&&new RegExp('\\b'+want+'\\b').test(row||''),'TC-AC10'+(pro?'g ':'f ')+T+'the picker ticks '+want+', the style the app is drawing (ticked: '+(ticked.join(', ')||'none')+'; the Style row reads "'+(row||'absent').slice(0,60)+'")',{p,row});
    L.say(b.errs.length===0,'TC-AC10h '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
  if(on('last'))await ac13();
},'473-signing-out-keeps-the-devices-settings');
