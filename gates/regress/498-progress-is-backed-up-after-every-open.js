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
const STUB=()=>{const G=()=>{try{return JSON.parse(sessionStorage.getItem('st_doc')||'null');}catch(e){return null;}},P=d=>{try{sessionStorage.setItem('st_doc',JSON.stringify(d));}catch(e){}};window.__loads=0;window.__saves=0;window.__log=[];window.__asked=[];const at=()=>performance.now(),ss=k=>{try{return +(sessionStorage.getItem(k)||0);}catch(e){return 0;}};
  const me={uid:'u-ac11',name:'Test Player',email:'test.player@example.test',photo:''};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},load:async()=>{window.__loads++;window.__log.push({k:'read',at:at()});const w=ss('st_slow');if(w)await new Promise(r=>setTimeout(r,w));return G();},
    save:async(d)=>{window.__saves++;const doc=G()||{},was=doc.ctProgress||{},p=(d||{}).ctProgress;if(p)window.__log.push({k:'write',at:at(),keys:Object.keys(p).filter(k=>k!=='ct_syncmeta'&&was[k]!==p[k])});for(const k of Object.keys(d||{})){if(k==='ctProgress')doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);else doc[k]=d[k];}P(doc);},
    signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
  // chess.com: every account has the same two finished games of this year's December
  const net=window.fetch,pgn=(w,i)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2026.12.0'+i+'"]\n[White "'+w+'"]\n[Black "opp'+i+'"]\n[Result "1-0"]\n[TimeControl "180"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0',say=(o,st)=>({ok:!st,status:st||200,json:async()=>o,text:async()=>JSON.stringify(o)});
  window.fetch=async(u,o)=>{const s=String((u&&u.url)||u);if(!/api\.chess\.com/.test(s))return net.call(window,u,o);const who=(s.match(/player\/([^/]+)\//)||[])[1]||'x';window.__asked.push({who,at:at()});await new Promise(r=>setTimeout(r,120));
    if(/\/games\/archives$/.test(s))return say({archives:['https://api.chess.com/pub/player/'+who+'/games/2026/10']});
    if(/games\/\d+\/\d+$/.test(s))return say({games:[1,2].map(i=>({url:'https://www.chess.com/game/live/'+(9100+i)+who.length,pgn:pgn(who,i),end_time:1791000000+i*3600,time_class:'blitz',rules:'chess',white:{username:who,result:'win'},black:{username:'opp'+i,result:'checkmated'}}))});return say({},404);};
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
// ════════ AC12: two stores that differ in every synced value ════════
const fs=require('fs'),path=require('path');const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','452-a-trade-offered-is-not-brilliant.json'),'utf8'));
const card=(...u)=>u.map(x=>FX.cards.find(c=>c.missed&&c.uci===x)),TRADE=card('e5f4','e1e4'),REAL=card('d1a4','h6g4');   // his missed Brilliants: two that only offered a trade, which the app takes out of the drill (BR14), and two real ones
const les=(d)=>({learned:true,days:[d],bseq:1}),tally={bril:1,great:1,inacc:1,mist:0,blun:1,best:3,src:'review',gv:999},cg=(id,at)=>({id,at,pgn:'1. e4 e5',w:'You',b:'Rosa',res:'*',n:2,notes:0}),ACH=['day3','op1','rv1','br1'],PLAIN={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0},ct_libmig549:'1',ct_libmig550:'1'};
const ACC=(ns)=>({ct_accts:ns.map(n=>'cc:'+n),ct_acctasked:Object.fromEntries(ns.map(n=>['cc:'+n,1]))}),EIGHT=['mia','ben','cid','dee','eva','fay','gus','hal'],TWO=['ivy','joe'];
const HERE=()=>({ct_learnprog:{'Italian Game':les('2026-12-20')},ct_train:{'Italian Game':{learned:true,reps:2,last:T0,due:T0+864e6}},ct_lessonfin:{n:1,by:{'Italian Game':T0},at:T0},ct_lastlesson:'3',ct_daily:{date:day(-1),count:2,streak:4},ct_daily3:{date:day(-1),lesson:1,puz:1},
  ct_gamestats:{p1:tally},ct_gdepth:{p1:1},ct_achv:ACH,ct_mymistakes:[{...BACK,again:{at:T0,day:D(),due:D()+4}}],ct_mybrilliancies:TRADE,ct_followbril:[{...REAL[0],acct:'cc:ivy'}],ct_coachgames:[cg('c1',T0)],ct_rated:['g-one'],ct_pzshown:{'1':1},ct_rating:{r:500,n:2},ct_elo:'1000',ct_bot:'',
  ct_coachstyle:'owl',ct_coachtargets:['Italian Game'],ct_coachtier:{cleared:1,swapsLeft:1,swapAt:T0},ct_ccuser:'mia',ct_liuser:'',...ACC(EIGHT),ct_acctmine:{'cc:ben':false},ct_pieceSet:'classic',ct_depth:'0',ct_hideEval:'0',ct_evalgraph:'1',ct_sound:'1',ct_tacsolved:[0,3]});
// the account, as an older build left it: lesson names renamed since, a level over the top, a coach plan with no time of its own
const THERE=()=>({ct_learnprog:{'Sicilian: Dragon':les('2026-06-20'),'Two Knights Defense\u00a7Two Knights Defence':les('2026-06-21')},ct_train:{'Sicilian: Dragon':{learned:true,reps:3,last:T0,due:T0+864e6}},ct_lessonfin:{n:1,by:{'French Defense':T0+5},at:T0+5},ct_lastlesson:'7',ct_lastlesson549:'7',ct_lastlesson550:'7',
  ct_daily:{date:day(-2),count:1,streak:9},ct_daily3:{date:day(-2),lesson:1,puz:2},ct_gamestats:{p2:tally},ct_gdepth:{p2:2},ct_achv:[...ACH].reverse(),ct_mymistakes:[STAY],ct_mybrilliancies:TRADE,ct_followbril:[{...REAL[1],acct:'cc:ivy'}],ct_coachgames:[cg('c2',T0+9)],ct_rated:['g-two'],ct_pzshown:{'2':1},ct_rating:{r:845,n:9},
  ct_elo:'2900',ct_bot:'viktor',ct_coachstyle:'bald',ct_coachtargets:['Sicilian: Dragon'],ct_coachtier:{cleared:2,swapsLeft:1},ct_ccuser:'mia',ct_liuser:'mia_li',...ACC(TWO),ct_acctmine:{},ct_pieceSet:'merida',ct_depth:'1',ct_hideEval:'1',ct_evalgraph:'0',ct_sound:'0',ct_tacsolved:[1,3]});
const timed=(o,t,ns,at)=>JSON.stringify({t:Object.fromEntries(Object.keys(o).filter(k=>!/^ct_lastlesson5/.test(k)).map(k=>[k,t])),s:ns?{ct_accts:Object.fromEntries(ns.map((n,i)=>['cc:'+n,[at+i,0]]))}:{}});
const text=(o)=>Object.fromEntries(Object.keys(o).map(k=>[k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k])]));
const stored=(o)=>({...o,ct_acctgames:Object.fromEntries((Array.isArray(o.ct_accts)?o.ct_accts:[]).map(id=>[id,games(id.slice(3))]))});
const BAD={ct_coachtier:'{"cleared":2,"swaps',ct_coachtargets:'["Italian Game",',ct_acctmine:'{"cc:ben"',ct_gdepth:'{"p1":1,"p2":"two"}'},GOOD={ct_coachtier:{cleared:2,swapsLeft:1,swapAt:T0},ct_coachtargets:['Italian Game'],ct_acctmine:{'cc:ben':false},ct_gdepth:{p1:1,p2:2}};
const PAIRS=[{k:'fresh',n:'a new phone and a full account',phone:()=>({}),acct:()=>({...THERE(),ct_syncmeta:timed(THERE(),T0+1e6,TWO,T0+1e6)}),asked:TWO},
 {k:'empty',n:'a full phone and an empty account',phone:()=>({...HERE(),ct_mybrilliancies:REAL,ct_syncmeta:timed(HERE(),T0,EIGHT,T0)}),acct:()=>null,asked:[]},
 {k:'later',n:'both full, the account changed later',phone:()=>({...HERE(),ct_syncmeta:timed(HERE(),T0,EIGHT,T0)}),acct:()=>({...THERE(),ct_syncmeta:timed(THERE(),T0+1e6,TWO,T0+1e6)}),asked:TWO,out:['ben','cid'],want:{ct_elo:'2400',ct_bot:'viktor'}},
 {k:'sooner',n:'both full, this phone changed later',phone:()=>({...HERE(),ct_syncmeta:timed(HERE(),T0+2e6,EIGHT,T0)}),acct:()=>({...THERE(),ct_syncmeta:timed(THERE(),T0+1e6,TWO,T0+1e6)}),asked:TWO,out:['ben','cid'],want:{ct_elo:'1000',ct_bot:''}},
 {k:'never',n:'both full, neither ever timed',phone:HERE,acct:THERE,asked:null},
 {k:'bad',n:'a phone with four values it cannot read',phone:()=>({...BAD,ct_syncmeta:timed(BAD,T0)}),acct:()=>({...GOOD,ct_syncmeta:timed(GOOD,T0)}),asked:[]}];
const SYNCED=()=>{const src=fs.readFileSync(process.env.CT_APP||path.join(__dirname,'..','..','app.js'),'utf8');const a=(src.match(/\[(?:\s*["']ct_[A-Za-z0-9_]+["']\s*,?){10,}\]/g)||[]).filter(x=>x.includes('ct_learnprog')&&x.includes('ct_liuser'));return a.length===1?a[0].match(/ct_[A-Za-z0-9_]+/g):[];};
const sorted=(o)=>Array.isArray(o)?o.map(sorted):o&&typeof o==='object'?Object.fromEntries(Object.keys(o).sort().map(k=>[k,sorted(o[k])])):o,canon=(x)=>{const o=J(x);return o===null?String(x==null?'':x):Array.isArray(o)?JSON.stringify(o.map(z=>JSON.stringify(sorted(z))).sort()):JSON.stringify(sorted(o));};
// the app left alone until nothing has gone either way for 6 seconds, or the time is up
const REST=async(b,ms)=>{const end=Date.now()+ms;for(;;){await b.settle(500);const q=await b.page.evaluate(()=>{const l=window.__log,h=window.__asked,t=Math.max(0,...l.map(x=>x.at),...h.map(x=>x.at));return {reads:l.filter(x=>x.k==='read').length,writes:l.filter(x=>x.k==='write').length,asked:h.map(x=>x.who),quiet:Math.round(performance.now()-t),landed:!!window.__ctSyncPulled,moving:[...new Set(l.filter(x=>x.k==='write').slice(1).flatMap(x=>x.keys))],last:(l.filter(x=>x.k==='write').pop()||{}).keys};});
  if((q.landed&&q.quiet>6000)||Date.now()>end)return q;}};
const account=(b,d)=>b.ctx.addInitScript((d)=>{try{if(!sessionStorage.getItem('st_seeded')){sessionStorage.setItem('st_seeded','1');if(d)sessionStorage.setItem('st_doc',d);}}catch(e){}},d?JSON.stringify({ctProgress:text(d)}):'');
// his other phone changes the account while this one is open: values, and items of a list added (true) or taken off (false)
const FAR=(b,ch,items)=>b.page.evaluate(([ch,items])=>{const at=Date.now()+5,d=JSON.parse(sessionStorage.getItem('st_doc')||'{}'),p=d.ctProgress||(d.ctProgress={}),m=JSON.parse(p.ct_syncmeta||'{"t":{},"s":{}}');for(const k of Object.keys(ch)){p[k]=ch[k];m.t[k]=at;}
  for(const k of Object.keys(items||{})){const s=m.s[k]||(m.s[k]={});for(const id of Object.keys(items[k])){const q=s[id]||[0,0];s[id]=items[k][id]?[at,q[1]]:[q[0],at];}}p.ct_syncmeta=JSON.stringify(m);sessionStorage.setItem('st_doc',JSON.stringify(d));return at;},[ch,items||null]);
const reads=(b)=>b.page.evaluate(()=>window.__log.filter(x=>x.k==='read').length);
// something small done here, so that a backup starts, and pulls first; answers once that pull has landed and the screen has had a second to change
const PULL=async(b)=>{const n=await reads(b);await b.page.evaluate(()=>{document.body.click();const o=JSON.parse(localStorage.getItem('ct_pzshown')||'{}');o[900+Object.keys(o).length]=1;localStorage.setItem('ct_pzshown',JSON.stringify(o));});const ok=await till(b,async()=>(await reads(b))>n,6000);await b.settle(1300);return !!ok;};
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
    await b.page.evaluate(()=>{Storage.prototype.setItem.call(localStorage,'ct_mymistakes','[{"fen":"6k1/5ppp/8/3q3R');});await b.settle(300);await b.open();const ls0=await till(b,async()=>{const o=await LS(b);return cards(o).length===2&&!!(await b.page.evaluate(()=>!!window.__ctSyncPulled))?o:null;},9000);await b.settle(1200);const l0=await LS(b),gone=Object.values(meta(l0).s.ct_mymistakes||{}).filter(p=>p[1]>p[0]).length;
    L.say(!!d1&&cards(before).length===2&&!!ls0&&gone===0&&cards(l0).length===2&&cards(await DOC(b)).length===2,'TC-AC11l '+T+'a list of mistakes that could not be read at the start is not taken for a removal: '+cards(l0).length+' of 2 back from the account, '+gone+' marked as removed',meta(l0).s.ct_mymistakes);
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
  const want=(k)=>!ONLY.length||ONLY.includes(k),arm=async(k,f)=>{if(!want(k))return;let b=null;try{await f((x)=>{b=x;return x;});}catch(e){L.say(false,'TC-AC12 '+k+' the arm stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,200));}if(b){L.say(b.errs.length===0,'TC-AC12z '+k+': zero app errors',b.errs.slice(0,3));await b.close();}};
  // ════════ from any two stores it comes to rest ════════
  const KEYS=SYNCED(),A0=text(HERE()),B0=text(THERE()),SAME=new Set(['ct_ccuser','ct_mybrilliancies','ct_achv']);
  if(want('rest')){const not=KEYS.filter(k=>!(k in A0)||!(k in B0)),like=KEYS.filter(k=>!SAME.has(k)&&canon(A0[k])===canon(B0[k]));L.say(KEYS.length>=32&&not.length===0&&like.length===0,'TC-AC12a DENOMINATOR the two stores hold each of the '+KEYS.length+' values the app syncs, and differ in it (missing: '+(not.join(', ')||'none')+'; alike: '+(like.join(', ')||'none')+')',{not,like});}
  for(const w of PAIRS)if(!process.env.CT_G498_PAIR||process.env.CT_G498_PAIR.split(',').includes(w.k))await arm('rest',async(own)=>{const T=w.n+': ';const b=own(await L.launch({geo:'kunal761',name:'g498-rest-'+w.k,store:{...PLAIN,...stored(w.phone())}}));await b.ctx.addInitScript(STUB);await account(b,w.acct());const t0=Date.now();
    await b.open();const q=await REST(b,16000);const h=await LS(b),d=await DOC(b)||{};const n=Object.fromEntries([...new Set(q.asked)].map(x=>[x,q.asked.filter(y=>y===x).length])),odd=w.asked?[...Object.keys(n).filter(x=>!w.asked.includes(x)),...w.asked.filter(x=>!n[x])]:[];
    L.say(q.landed&&q.quiet>6000&&q.reads<=3&&q.writes<=2&&Object.values(n).every(x=>x<=2)&&odd.length===0,'TC-AC12b '+T+'left alone it comes to rest: '+q.reads+' reads and '+q.writes+' backups, '+(Object.keys(n).length?Object.keys(n).map(x=>x+(n[x]>2?' asked for '+Math.ceil(n[x]/2)+' times':' asked for once')).join(', '):'no account asked for')+', then '+(q.quiet>6000?'nothing for 6 seconds':'still going after '+Math.round((Date.now()-t0)/1000)+' s')+(q.moving.length?' (sent again: '+q.moving.join(', ')+')':''),{q,odd});
    const unlike=KEYS.filter(k=>(h[k]!=null||d[k]!=null)&&canon(h[k])!==canon(d[k]));
    L.say(q.landed&&unlike.length===0&&KEYS.filter(k=>d[k]!=null).length>=4,'TC-AC12c '+T+'the phone and the account hold the same (unlike: '+(unlike.join(', ')||'none')+')',unlike.map(k=>[k,(h[k]||'').slice(0,120),(d[k]||'').slice(0,120)]));
    const now=Object.entries(meta(h).t).filter(([k,t])=>t>=t0).map(x=>x[0]);L.say(q.landed&&now.length===0,'TC-AC12d '+T+'and nothing the pull brought counts as a change made here (timed: '+(now.join(', ')||'none')+')',now);
    if(w.out){const on=(J(h.ct_accts)||[]).map(x=>x.slice(3)),S=meta(d).s.ct_accts||{},dead=Object.keys(S).filter(i=>S[i][1]>S[i][0]).map(i=>i.slice(3)).sort();
      L.say(on.length===8&&on.includes('mia')&&TWO.every(x=>on.includes(x))&&JSON.stringify(dead)===JSON.stringify(w.out),'TC-AC12e '+T+'of 10 followed accounts eight stay, his own first of all, and the two followed longest ago are marked as put out ('+on.join(' ')+'; out: '+(dead.join(' ')||'none')+')',{S});}
    if(w.want)L.say(Object.keys(w.want).every(k=>h[k]===w.want[k]&&d[k]===w.want[k]),'TC-AC12f '+T+'his level and opponent are the ones set last, here and in the account ('+Object.keys(w.want).map(k=>k.slice(3)+' '+JSON.stringify(h[k])+' and '+JSON.stringify(d[k])).join(', ')+')',{});
    if(w.k==='bad')L.say(Object.keys(GOOD).every(k=>canon(h[k])===canon(JSON.stringify(GOOD[k]))&&canon(d[k])===canon(JSON.stringify(GOOD[k]))),'TC-AC12g '+T+'the account\'s own come back and nothing goes up in their place ('+(Object.keys(GOOD).filter(k=>canon(d[k])!==canon(JSON.stringify(GOOD[k]))).map(k=>k+' in the account now '+d[k]).join('; ')||'all four as they were')+')',Object.keys(GOOD).map(k=>[k,h[k],d[k]]));
    if(w.k==='later'){await b.open();const q2=await REST(b,14000);L.say(q2.landed&&q2.quiet>6000&&q2.writes===1&&(q2.last||[0]).length===0&&q2.asked.length===0,'TC-AC12h '+T+'opened again, one backup that changes nothing, and no account asked for ('+q2.writes+' backups, changed: '+((q2.last||[]).join(', ')||'none')+')',q2);}
    if(w.k==='empty'){ // a list that empties, and a cause for backups that never ends
      await b.page.evaluate(()=>localStorage.setItem('ct_mybrilliancies','[]'));const gone=await till(b,async()=>{const x=await DOC(b);return x&&x.ct_mybrilliancies==='[]'?x:null;},6000);await b.settle(4500);const h2=await LS(b),d2=await DOC(b),S=Object.values(meta(d2).s.ct_mybrilliancies||{}).filter(p=>p[1]>p[0]).length;
      L.say((J(h.ct_mybrilliancies)||[]).length===2&&!!gone&&S===2&&h2.ct_mybrilliancies==='[]'&&d2.ct_mybrilliancies==='[]','TC-AC12i '+T+'his last two Brilliants gone in one write are removed for good, here and in the account (left: '+(J(h2.ct_mybrilliancies)||[]).length+' and '+(J(d2.ct_mybrilliancies)||[]).length+', marked '+S+')',{});
      await b.page.evaluate(()=>{document.body.click();window.__w0=window.__log.filter(x=>x.k==='write').length;let i=0;window.__iv=setInterval(()=>{i++;window.__i=i;localStorage.setItem('ct_pzshown',JSON.stringify({['n'+i]:1}));},2700);});await b.settle(22500);
      const z=await b.page.evaluate(()=>{clearInterval(window.__iv);const l=window.__log.filter(x=>x.k==='write');return {n:l.length-window.__w0,quiet:Math.round(performance.now()-(l.length?l[l.length-1].at:0)),i:window.__i};});const was=(await DOC(b)).ct_pzshown;await b.open();await till(b,()=>b.page.evaluate(()=>!!window.__ctSyncPulled),8000);await b.settle(600);const d3=(await DOC(b)).ct_pzshown;
      L.say(z.n>=1&&z.n<=4&&z.quiet>6000,'TC-AC12j '+T+'a change every 2.7 seconds with nobody touching the app: '+z.n+' backups, then none for '+Math.round(z.quiet/1000)+' s ('+z.i+' changes made)',z);
      L.say(String(was).indexOf('"n'+z.i+'"')<0&&String(d3).indexOf('"n'+z.i+'"')>=0,'TC-AC12k '+T+'the change that waited is not lost: the app closed without a touch and opened again, it is in the account',{was:String(was).slice(-60),d3:String(d3).slice(-60)});}});
  //AC12-GAME
},'498-progress-is-backed-up-after-every-open');
