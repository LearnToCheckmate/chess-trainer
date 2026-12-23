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
//  A device with sound off, colours 3, the Merida pieces, the evaluation bar on the left, the graph half size and the Owl coach, and an account's own data on it, leaves its
//  player three ways: Sign out (the box ticked, as it comes), Delete account, and another account signing in. After each:
//  (a) PRECONDITION the way was gone through: the stand-in was asked once, or the device's owner changed;
//  (b) the bar's place, the graph's size and the Coach look are as he set them;
//  (c) sound, colours and pieces still are too;
//  (d) the account's own data is cleared: lessons, rating, mistakes, linked name, followed accounts, puzzles;
//  (e) and the Menu says so in words: Coach look Owl, Evaluation bar Left, Evaluation graph HALF.
//  The style picker, a Pro style stored: (f) without Pro the tick is on Classic, the style the app draws, for each of the two; (g) with Pro it is on the stored style.
//  (h) zero app errors.
// CT_G473_SHOT=<path prefix> takes two pictures on the way: the Menu after signing out, and the style picker without Pro.
// KNOW ITS LIMIT: what another account's own saved Coach look does when it comes down (the newer change wins) is gate 145's; the Google window and the deletion itself are not driven.
const L=require('../lib');const M=require('../drive/menu'),H=require('../drive/home');
const ONLY=(process.env.CT_G473_ONLY||'').split(',').filter(Boolean);const on=k=>!ONLY.length||ONLY.includes(k),SHOT=process.env.CT_G473_SHOT||'';
const STUB=(cfg)=>{const ss=(k,d)=>{try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};const put=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}};
  const me={uid:cfg.uid||'u-me',name:'Me',email:'',photo:''};
  const base={ready:true,user:null,onAuth(cb){setTimeout(()=>{const u=(cfg.out||ss('st_out',0))?null:me;base.user=u;try{cb(u);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(!!cfg.pro);}catch(e){}},40);return ()=>{};},
    load:async()=>null,save:async()=>{},signOut:async()=>{put('st_signout',ss('st_signout',0)+1);put('st_out',1);},deleteAccount:async()=>{put('st_delete',ss('st_delete',0)+1);put('st_out',1);return {ok:true};},
    nearbyLeave:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const HIS={ct_evalunder:'0',ct_graphsize:'half',ct_coachstyle:'owl'},REST={ct_sound:'0',ct_theme:'3',ct_pieceSet:'merida'};
const DATA={ct_learnprog:'{"MARK":{"learned":true,"days":["2026-11-01"]}}',ct_rating:'{"r":1234,"n":9}',ct_mymistakes:'[{"fen":"MARK"}]',ct_ccuser:'markplayer',ct_accts:'["cc:markplayer"]','chesstrainer.progress.v1':'{"solved":{"MARK":1}}'};
const SEED=Object.assign({ct_pool:'3',ct_evalgraph:'1',ct_evalmig361:'1',ct_evalmig550:'1'},HIS,REST,DATA);
// GONE = the seeded value is no longer there: the app writes its own defaults for some keys at the next start, so absence is not asked for (gate 137's rule)
const OLD=/MARK|markplayer|1234/;
const store=(b,ks)=>b.page.evaluate(ks=>{const o={};for(const k of ks){try{o[k]=localStorage.getItem(k);}catch(e){o[k]='ERR';}}return o;},ks);
const sess=(b,k)=>b.page.evaluate(k=>{try{return JSON.parse(sessionStorage.getItem(k)||'null');}catch(e){return null;}},k);
async function afterReload(b){await b.settle(2500);try{await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:20000});}catch(e){}await b.settle(900);}
async function launch(name,st,cfg){const b=await L.launch({geo:'kunal761',name:'g473-'+name,store:st});await b.ctx.addInitScript(STUB,cfg);await b.open();await b.settle(700);return b;}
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
},'473-signing-out-keeps-the-devices-settings');
