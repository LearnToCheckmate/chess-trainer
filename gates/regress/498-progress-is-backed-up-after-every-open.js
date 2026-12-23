'use strict';
// gates/regress/498-progress-is-backed-up-after-every-open.js - A CHANGE IS TIMED AND SENT TO THE ACCOUNT AFTER EVERY OPEN OF THE APP, NOT ONLY THE FIRST. TC-AC11a..l.
//
// WHY [batch 18 #557 B2, AC11; jobs/progress-is-backed-up-after-every-open-not-only-the-first-2026-12-23; found by seat B7 while it built the preview gallery; US-R308]: the app wraps the
// store's setItem so that a change of a synced value is given its time, sent to the account and, when the phone is full, warned about. It marked the wrap as done with a property on
// localStorage, and a property on a store IS AN ITEM IN IT: from the second open of a browser profile on the mark was read back, the wrap was not put in place, and none of the three
// happened. On main since #310. A change reached the account only at the next open or return, a mistake cleared from the drill came back from the account, and between two phones "the newer
// change wins" was decided on old times. NO GATE SAW IT BECAUSE EVERY GATE IS A FIRST OPEN: a launch starts from an empty profile. This one opens the app three times in one profile.
// GEOMETRY: kunal761 (his phone, R19); nothing here is a matter of size.
// THE ENGINE BRANCH: nothing here asks an engine for anything (Home, the Menu, Review's list and drill); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP); the store itself; and what reached the account. NO LIVE SERVICE: window.CTCloud is a stand-in whose account document lives in
// sessionStorage, so it outlives an open, and is merged field by field inside ctProgress as Firestore merges a nested map (gate 145's rule).
// TWO PROFILES, the same lines: 'a new profile', and 'his phone', whose store already holds the item the old builds left (__ctPatched), before the first open and again before the second.
//  OPEN 1 puts the player's things in the store and the account.
//  OPEN 2, nothing touched for 4 seconds:
//  (a) PRECONDITION it is a second open: the store holds what the first left, and the account came down again;
//  (b) nothing of the app's own is left in the store under a name that is not a setting (no __ctPatched, no setItem);
//  (c) every stored value is byte for byte what it was before the open;
//  (d) and none was given a time: opening the app is not a change. A coach plan saved in another order of its fields is one of the values;
//  (l) his list of mistakes emptied in one write, as when it could not be read at the start, is not a removal: no card is marked as removed and the account gives them back;
//  (e) Sound switched off in the Menu is timed at once and is in the account within 6 seconds, with its time, the app open all along;
//  (f) a mistake answered right on its return in the drill leaves the list, is marked as removed, and the account has both;
//  (g) an account taken off the list on Review leaves the account too.
//  OPEN 3, after another phone changed the computer's level and the coach plan in the account:
//  (h) the mistake and the account removed on open 2 are still gone, on the phone and in the account;
//  (i) the other phone's two changes are here, and keep the other phone's time: taking them down is not a change made here;
//  (j) with the store full a change raises the storage warning, in words, on the screen;
//  (k) zero app errors, over the three opens.
// CT_G498_SHOT=<path prefix> takes one picture: the warning on the screen.
// KNOW ITS LIMIT: Chromium. Safari on his phone puts a property on a store the same way (by the standard), but is not driven; the account is a stand-in, not Firestore.
// CONTROL-RECORD: 43e63766 2026-12-23 total=25 red=18 scope=trial:feaab6c9c15b how=batch 18 AC11, THE TREE BEFORE (c27928fe's chess.jsx), in both profiles: (b) __ctPatched is in the store; (d) the coach plan is written in another form, and timed on the first open of a new profile; (l) the emptied list is not given back while the app is open; (e) Sound has no time and the account still has the old value 6 seconds later; (f) the mistake has no removal mark and the account keeps it; (g) the account keeps the account he took off; (h) at the third open the mistake is back; (i) the plan is in another form; (j) nothing is said with the store full. Green there: the two preconditions, (c), (k) and the font pin. On the fix (trial 0535a94ba4df) 25/0
const L=require('../lib');
const ONLY=(process.env.CT_G498_ONLY||'').split(',').filter(Boolean);
const STUB=()=>{const G=()=>{try{return JSON.parse(sessionStorage.getItem('st_doc')||'null');}catch(e){return null;}},P=d=>{try{sessionStorage.setItem('st_doc',JSON.stringify(d));}catch(e){}};window.__loads=0;window.__saves=0;
  const me={uid:'u-ac11',name:'Test Player',email:'test.player@example.test',photo:''};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},load:async()=>{window.__loads++;return G();},
    save:async(d)=>{window.__saves++;const doc=G()||{};for(const k of Object.keys(d||{})){if(k==='ctProgress')doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);else doc[k]=d[k];}P(doc);},
    signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
  // the phone's store, full when the gate says so: the quota error a browser throws, put under the app before it starts
  const own=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(window.__full&&this===window.localStorage&&/^ct_/.test(String(k)))throw new DOMException('The quota has been exceeded.','QuotaExceededError');return own.call(this,k,v);};};
const D=()=>Math.round(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/864e5);
const day=(off)=>{const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const wc={g:'Mistake',drop:15,v:1},T0=1791000000000;
// two mistakes: the first was answered right five days ago and is due for its one more showing (DR7), so a right answer takes it off the list for good
const BACK={fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:3,last:null,wc,why:'the rook takes the queen, which nothing guards',hint:'Look at what stands undefended.',type:'defense',typeV:2};
const STAY={fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3',uci:'g8f6',label:'Blunder',played:'Nd4',ts:1,last:null,wc:{g:'Blunder',drop:60,v:1},why:'the knight stands between the queen and f7',hint:'White threatens mate on f7.',type:'defense',typeV:2};
const PGN=(w,b,i)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2026.12.0'+i+'"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "1-0"]\n[TimeControl "180"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
const games=(who)=>[1,2].map(i=>({src:'cc',acct:who,white:who,black:'opp'+i,wr:'win',tc:'blitz',date:T0+i*36e5,pgn:PGN(who,'opp'+i,i)}));
// every synced value, in the form the app itself writes it; the coach plan as Start the next tier writes it, the time of the swaps last
const STORE=()=>({ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0},
  ct_learnprog:{'Italian Game':{learned:true,days:['2026-12-20','2026-12-21'],bseq:2}},ct_train:{'Italian Game':{learned:true,reps:2,last:T0,due:T0+864e6}},ct_lastlesson:'3',ct_daily:{date:day(-1),count:2,streak:7},ct_daily3:{date:day(-1),lesson:1,puz:1},
  ct_elo:'1250',ct_rating:{r:845,n:9},ct_coachstyle:'owl',ct_coachtargets:['Italian Game','Ruy Lopez: Closed'],ct_achv:['day3','op1'],ct_coachtier:{cleared:1,swapsLeft:1,swapAt:T0},ct_ccuser:'',ct_liuser:'',ct_bot:'pip',
  ct_accts:['cc:test_player','cc:test_friend'],ct_acctgames:{'cc:test_player':games('test_player'),'cc:test_friend':games('test_friend')},ct_acctmine:{'cc:test_friend':false},ct_acctasked:{'cc:test_player':1,'cc:test_friend':1},
  ct_pieceSet:'merida',ct_depth:'1',ct_hideEval:'0',ct_evalgraph:'1',ct_sound:'1',ct_rated:['g-one'],ct_lessonfin:{n:1,by:{'Italian Game':T0},at:T0},ct_pzshown:{'1':1},ct_gdepth:{x:1},
  ct_mymistakes:[{...BACK,again:{at:T0,day:D()-5,due:D()-1}},STAY],ct_mybrilliancies:[]});
const LS=(b)=>b.page.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=Storage.prototype.getItem.call(localStorage,k);}return o;});
const DOC=(b)=>b.page.evaluate(()=>{let d=null;try{d=JSON.parse(sessionStorage.getItem('st_doc')||'null');}catch(e){}return d&&d.ctProgress?d.ctProgress:null;});
const J=(s)=>{try{return JSON.parse(s);}catch(e){return null;}};const meta=(o)=>J((o||{}).ct_syncmeta)||{t:{},s:{}};
const cards=(o)=>(J((o||{}).ct_mymistakes)||[]).map(c=>c&&c.played);
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){const r=await f();if(r||Date.now()>end)return r;await b.settle(250);}};
const click=(b,sel,re)=>b.page.evaluate(([sel,s])=>{const re=s?new RegExp(s):null;const e=[...document.querySelectorAll(sel)].filter(x=>x.getBoundingClientRect().width>1&&(!re||re.test((x.innerText||'').replace(/\s+/g,' ').trim()))).pop();if(!e)return false;e.click();return true;},[sel,re||'']);
const sound=async(b)=>{await b.home();await click(b,'[data-ct="home-menu"]');await b.settle(600);const at=await b.page.evaluate(()=>Date.now());const ok=await click(b,'[data-ct="menu-sheet"] button','^Sound');return {ok,at};};
const word=(o,k)=>k+' '+JSON.stringify((o||{})[k]===undefined?null:(o||{})[k]).slice(0,60);
const PROFILES=[{k:'new',n:'a new profile',stray:false},{k:'old',n:'his phone, with the item the old builds left',stray:true}];
L.run(async()=>{
  for(const w of PROFILES){if(ONLY.length&&!ONLY.includes(w.k))continue;const T=w.n+': ';const S0=STORE();if(w.stray)S0.__ctPatched='true';
    const b=await L.launch({geo:'kunal761',name:'g498-'+w.k,store:S0});await b.ctx.addInitScript(STUB);
    // ════════ open 1 ════════
    await b.open();await till(b,()=>DOC(b),6000);await b.settle(3000);const s1=await LS(b),d1=await DOC(b);
    if(w.stray)await b.page.evaluate(()=>Storage.prototype.setItem.call(localStorage,'__ctPatched','true'));
    const before=await LS(b);
    // ════════ open 2, nothing touched ════════
    await b.open();const down=await till(b,()=>b.page.evaluate(()=>window.__loads>0&&!!window.__ctSyncPulled),8000);await b.settle(4000);const s2=await LS(b);
    L.say(!!d1&&cards(before).length===2&&down===true,'TC-AC11a '+T+'PRECONDITION the app is open for the second time in one profile, with what the first open left, and the account came down again',{doc1:d1&&Object.keys(d1).length,cards:cards(before),down});
    const strays=Object.keys(s2).filter(k=>/^(__|setItem$)/.test(k)),strays1=Object.keys(s1).filter(k=>/^(__|setItem$)/.test(k));
    L.say(!!d1&&strays.length===0&&strays1.length===0,'TC-AC11b '+T+'no item in the store is a mark of the app\'s own ('+(strays.concat(strays1).join(', ')||'none')+')',{open1:strays1,open2:strays});
    const skip=k=>/^(__|setItem$)/.test(k),names=Object.keys(before).filter(k=>!skip(k));const moved=names.filter(k=>before[k]!==s2[k]);
    const seeds=Object.keys(S0).filter(k=>!skip(k)&&k!=='ct_acctgames'&&s1[k]!==(typeof S0[k]==='string'?S0[k]:JSON.stringify(S0[k])));
    L.say(names.length>=25&&moved.length===0,'TC-AC11c '+T+'opening it changes none of the '+names.length+' stored values (changed: '+(moved.join(', ')||'none')+')',moved.map(k=>[k,(before[k]||'').slice(0,90),(s2[k]||'').slice(0,90)]));
    const timed=Object.keys(meta(s2).t).filter(k=>S0[k]!==undefined);
    L.say(!!d1&&timed.length===0&&seeds.length===0,'TC-AC11d '+T+'and gives none of them a time, on the first open or the second: opening the app is not a change (timed: '+(timed.join(', ')||'none')+'; written in another form: '+(seeds.join(', ')||'none')+')',{timed,t:meta(s2).t,seeds:seeds.map(k=>[k,(s1[k]||'').slice(0,120)])});
    await b.page.evaluate(()=>{localStorage.setItem('ct_mymistakes','[]');});const ls0=await till(b,async()=>{const o=await LS(b);return cards(o).length===2?o:null;},7000);const l0=ls0||await LS(b),gone=Object.values(meta(l0).s.ct_mymistakes||{}).filter(p=>p[1]>p[0]).length;
    L.say(!!d1&&cards(before).length===2&&!!ls0&&gone===0&&cards(await DOC(b)).length===2,'TC-AC11l '+T+'the list of mistakes emptied in one write is not taken for a removal: '+cards(l0).length+' of 2 back from the account within 7 seconds, '+gone+' marked as removed',meta(l0).s.ct_mymistakes);
    // ════════ open 2, three changes ════════
    const sv=await sound(b);const e1=await till(b,async()=>{const d=await DOC(b);return d&&d.ct_sound==='0'?d:null;},6000);const ls=await LS(b),lt=+meta(ls).t.ct_sound||0,ct=+meta(e1).t.ct_sound||0;
    L.say(sv.ok&&ls.ct_sound==='0'&&!!e1&&lt>=sv.at&&ct===lt,'TC-AC11e '+T+'Sound switched off is timed and in the account within 6 seconds (on the phone '+word(ls,'ct_sound')+(lt?', timed '+(lt-sv.at)+' ms after the tap':', no time')+'; in the account '+(e1?'0'+(ct?', the same time':', no time'):'still '+word(await DOC(b),'ct_sound'))+')',{sv,lt,ct});
    try{await b.page.evaluate(()=>{const x=[...document.querySelectorAll('[data-ct="menu-sheet"] button')].find(e=>/^\u2715$/.test((e.innerText||'').trim())||e.getAttribute('aria-label')==='Close');if(x)x.click();});await b.settle(400);}catch(e){}
    let drill='',played=false;try{await b.tile('Review');await b.settle(900);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/Practice your mistakes/.test(x.textContent||'')&&x.getBoundingClientRect().width>1);if(e)e.click();});
      await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:8000});await b.settle(900);drill=await b.page.evaluate(()=>(document.querySelector('[data-ct="pz-top"]').textContent||'').replace(/\s+/g,' ').slice(0,160));await b.move('d1','d5',700);await b.settle(700);played=true;}catch(e){L.note(T+'the drill: '+String(e&&e.message||e).split('\n')[0]);}
    const e2=await till(b,async()=>{const d=await DOC(b);return d&&cards(d).length===1?d:null;},6000);const l2=await LS(b),mk=(meta(l2).s.ct_mymistakes||{})[BACK.fen],mkc=(meta(e2).s.ct_mymistakes||{})[BACK.fen];
    L.say(played&&JSON.stringify(cards(l2))==='["Nd4"]'&&!!mk&&mk[1]>mk[0]&&!!e2&&!!mkc&&mkc[1]===mk[1],'TC-AC11f '+T+'a mistake answered right on its return leaves the list, is marked as removed, and the account has both (on the phone '+JSON.stringify(cards(l2))+(mk?', marked':', no mark')+'; in the account '+JSON.stringify(cards(await DOC(b)))+(mkc?', marked':', no mark')+')',{drill,mk,mkc});
    let rm=false;try{await b.home();await b.tile('Review');await b.settle(900);await click(b,'[data-ct="acct-gear"]');await b.settle(500);await click(b,'[data-acct="cc:test_friend"] [data-ct="acct-rm"]');await b.settle(400);rm=await click(b,'[data-ct="acct-rm-yes"]');await b.settle(400);await click(b,'[data-ct="acct-done"]');}catch(e){L.note(T+'the accounts: '+String(e&&e.message||e).split('\n')[0]);}
    const e3=await till(b,async()=>{const d=await DOC(b);return d&&J(d.ct_accts)&&J(d.ct_accts).length===1?d:null;},6000);const l3=await LS(b);
    L.say(rm&&l3.ct_accts==='["cc:test_player"]'&&!!e3,'TC-AC11g '+T+'an account taken off the list on Review leaves the account too (on the phone '+l3.ct_accts+'; in the account '+((await DOC(b))||{}).ct_accts+')',{rm});
    // ════════ another phone changes the level and the coach plan, then open 3 ════════
    const far=await b.page.evaluate(()=>{const at=Date.now()+5;const d=JSON.parse(sessionStorage.getItem('st_doc')||'null');if(!d||!d.ctProgress)return null;const p=d.ctProgress,m=JSON.parse(p.ct_syncmeta||'{"t":{},"s":{}}');p.ct_elo='900';p.ct_coachtier=JSON.stringify({cleared:2,swapsLeft:2,swapAt:at});m.t.ct_elo=at;m.t.ct_coachtier=at;p.ct_syncmeta=JSON.stringify(m);sessionStorage.setItem('st_doc',JSON.stringify(d));return {at,tier:p.ct_coachtier};});
    await b.settle(600);await b.open();await till(b,()=>b.page.evaluate(()=>window.__loads>0&&!!window.__ctSyncPulled),8000);await b.settle(3500);const s3=await LS(b),d3=await DOC(b);
    L.say(played&&rm&&JSON.stringify(cards(s3))==='["Nd4"]'&&JSON.stringify(cards(d3))==='["Nd4"]'&&s3.ct_accts==='["cc:test_player"]'&&(d3||{}).ct_accts==='["cc:test_player"]','TC-AC11h '+T+'opened again, the mistake and the account he removed are still gone, on the phone ('+JSON.stringify(cards(s3))+', '+s3.ct_accts+') and in the account ('+JSON.stringify(cards(d3))+', '+(d3||{}).ct_accts+')',{});
    const m3=meta(s3).t;L.say(!!far&&s3.ct_elo==='900'&&s3.ct_coachtier===far.tier&&m3.ct_elo===far.at&&m3.ct_coachtier===far.at,'TC-AC11i '+T+'the level and the coach plan another phone changed are here, with that phone\'s time (level '+s3.ct_elo+', plan '+s3.ct_coachtier+'; later here by '+(far?(m3.ct_elo-far.at)+' and '+(m3.ct_coachtier-far.at):'?')+' ms)',{far,elo:m3.ct_elo,tier:m3.ct_coachtier});
    // ════════ open 3, the store is full ════════
    await b.page.evaluate(()=>{window.__full=true;});const sf=await sound(b);const said=await till(b,()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&/out of storage space/.test(x.textContent||'')&&x.getBoundingClientRect().width>1);return e?e.textContent.trim():null;}),4000);
    if(process.env.CT_G498_SHOT&&!w.stray)await b.page.screenshot({path:process.env.CT_G498_SHOT+'-the-phone-is-full-375x761.png'});
    const why=await b.page.evaluate(()=>window.__ctStorageWarn||null);await b.page.evaluate(()=>{window.__full=false;});
    L.say(sf.ok&&!!said&&why==='full','TC-AC11j '+T+'with the phone\'s store full, a change says so on the screen ("'+(said||'nothing')+'")',{sf,why});
    L.say(b.errs.length===0,'TC-AC11k '+T+'zero app errors over three opens',b.errs.slice(0,3));await b.close();}
},'498-progress-is-backed-up-after-every-open');
