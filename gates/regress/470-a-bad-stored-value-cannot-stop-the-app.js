'use strict';
// GEOMETRY [batch 18 B1, HM12]: the store has no size, so blocks A to E and G run at his phone (kunal761, 375x761, R19). The error screen (block F) is
//   read at his phone with its real insets, 320x568, his phone turned (812x375, insets 0,21,47,47) and 1280x800.
// INPUT SPACE: VISITS every stored key the bundle names, one at a time, holding the number 5, null, nothing, a list with an empty entry and an empty
//   record; lists and records with bad entries beside good ones; text that is cut off; a store filled to its last letter; every key the account
//   carries holding each of those values; a record of the imported games' own store that is no list, and one with rows that are no games; the error
//   screen reached once, twice in a row, after a page that opened well and late in a page. NEVER VISITS: a wrong SENTENCE of the right kind (a position
//   that is not legal, a date in the wrong century), the review caches (read when a review opens; their check is the same two functions), a real
//   account, his phone.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/470-a-bad-stored-value-cannot-stop-the-app.js - WHAT THIS PHONE HOLDS CANNOT STOP THE APP FROM OPENING. US-R281 / TC-HM12-a..r.
//
// WHY [batch 18 HM12; jobs/a-bad-stored-value-cannot-stop-the-app-2026-12-23; the app audit of 22 Dec, finding A7-01]: the mistakes list holding the word
// null, or the badges or the followed accounts holding a number, threw while Home was being drawn: "Something went wrong", and Reload brought the same
// screen back every time, because the value was still there. A player could be locked out for good. The app now checks each stored list and record against
// its kind before anything reads it (storeCheck), sets a bad one aside under another name and starts with that part empty.
// EACH START IS A REAL ONE: the store is written on a page of the same address that is not the app, then index.html is opened and read until Home or the
// error screen is up. THE KEYS ARE READ OUT OF THE BUNDLE UNDER TEST, so a key a later build adds is swept without a change here.
//  TC-HM12-a DENOMINATOR the bundle names at least 95 stored keys, the ones of the finding among them, and a clean store opens Home.
//  TC-HM12-b the finding: its five start-ups (mistakes null and 5, badges 5, followed accounts 5, training null) open Home.
//  TC-HM12-c every key in turn holding 5, null, nothing, [null] and {}: Home opens each time, one line a value.
//  TC-HM12-d a list or record with bad entries beside good ones keeps every good one; the text as it was is kept under another name, letter for letter.
//  TC-HM12-e a text that is cut off is kept under another name, letter for letter, and its part starts empty.
//  TC-HM12-f DENOMINATOR for g: the good store has a value for every kind the check knows, new shapes and old.
//  TC-HM12-g A GOOD STORE IS UNTOUCHED: when the app starts to draw nothing has been written or removed, and every key holds the same text, letter for letter.
//  TC-HM12-h and after the five tabs nothing has been set aside and every list and record still has every entry it had.
//  TC-HM12-i in a store that is full to the last letter: Home opens, the cut-off text is kept whole under the other name.
//  TC-HM12-j and with one bad entry in a list the good ones stay, and the text as it was is kept in the games' own store.
//  TC-HM12-k from the account: every key it carries holding a bad value leaves this phone's good ones as they were, and Home opens now and after a reload.
//  TC-HM12-l and of a list from the account with one bad entry the good ones arrive; of the games' counts from the account the good entries arrive and the bad ones do not.
//  TC-HM12-m imported games: a record that is no list and rows that are no games do not stop the list; the good games are on the screen and the records are kept.
//  TC-HM12-n the error screen the first time has Reload and no reset. o the second page in a row has both; the reset asks first and Keep my data changes
//           nothing, letter for letter. p a page that opened well in between, or an error late in a page, is a first one again: no reset.
//  TC-HM12-q the reset clears his progress, keeps the look, the sound and the board settings, and the app opens; signed in, his progress comes back from
//           the account and nothing went up before it had.
//  TC-HM12-r the three screens fit at every size: each button 44 or more and on the screen, no word cut, no text under 12.
//  and zero app errors where none was planted.
// CT_G470_ONLY=A,B,C,D,E,F,G runs some blocks (A: a, b, c; B: d, e; C: f, g, h; D: i, j; E: k, l; F: n to r; G: m), CT_G470_PART=1/3 a third of A's sweep.
// A part is never the whole gate.
// CONTROL-RECORD: c3d44714 2026-12-24 total=45 red=8 scope=trial:19500ad7adcf how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-bad-stored-value-cannot-stop-the-app-2026-12-23.json, break the-store-is-not-checked: the app reads what is stored without looking at its kind, so the finding's five values stop the start again - red: TC-HM12-b, TC-HM12-c, TC-HM12-d, TC-HM12-e, TC-HM12-j; the real code (bundle 02503f198a68) 45 of 45 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=45 red=5 scope=trial:22510b9402c0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-bad-stored-value-cannot-stop-the-app-2026-12-23.json, break nothing-is-kept-of-a-bad-value: a bad value is thrown away instead of being kept under another name - red: TC-HM12-d, TC-HM12-e, TC-HM12-i, TC-HM12-j; the real code (bundle 02503f198a68) 45 of 45 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=45 red=6 scope=trial:d1aeae9b4885 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-bad-stored-value-cannot-stop-the-app-2026-12-23.json, break the-reset-shows-on-a-first-error: the button that clears this device is there the first time anything goes wrong - red: TC-HM12-n, TC-HM12-p; the real code (bundle 02503f198a68) 45 of 45 in the same run
const L=require('../lib');const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G470_ONLY||'A,B,C,D,E,F,G').split(','),PART=(process.env.CT_G470_PART||'1/1').split('/').map(Number);
const BASE={ct_welcome:'harness',ct_engdet:'1',ct_pool:'3'};
const T='375x761 TC-HM12-';
// ── one start: the store is written where the app is not running, then the app is opened over it ──
const seed=async(b,store,keep)=>{await b.page.goto(b.url+'manifest.json').catch(()=>{});
  await b.page.evaluate(([st,keep])=>{if(!keep){localStorage.clear();sessionStorage.clear();}sessionStorage.setItem('ct_seeded','1');for(const k in st)localStorage.setItem(k,st[k]);},[Object.assign({},keep?{}:BASE,store),!!keep]);};
const UP=()=>{const r=document.getElementById('root');if(!r||document.getElementById('boot'))return null;if(document.querySelector('[data-ct="app-error"]')||/^Something went wrong/.test((r.innerText||'').trim()))return 'error';
  return [...document.querySelectorAll('div,span')].some(d=>d.children.length===0&&(d.textContent||'').trim()==='Review'&&d.getBoundingClientRect().width>0)?'home':null;};
const up=async(b,ms)=>{let r=null;try{r=await (await b.page.waitForFunction(UP,null,{polling:'raf',timeout:ms||9000})).jsonValue();}catch(e){return 'neither';}
  if(r==='home'){await b.page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,70)))));r=(await b.page.evaluate(UP))||'neither';}return r;};   // an effect that throws does it after the first paint
const open=async(b)=>{await b.page.goto(b.url+'index.html',{waitUntil:'commit'});return up(b);};
const start=async(b,store,keep)=>{await seed(b,store,keep);return open(b);};
const all=(b)=>b.page.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k);}return o;});
const J=(s)=>{try{return JSON.parse(s);}catch(e){return undefined;}};
const aside=(k)=>'cx_'+k.replace(/^ct_|^chesstrainer\./,'');
const clean=(b)=>b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
// ── what a good phone holds ──
const F1='r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',F2='6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',F3='r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';
const TS=Date.UTC(2026,10,20,12,0,0);
const MOVES='1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
const pgn=(w,bk,d)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "'+d+'"]\n[White "'+w+'"]\n[Black "'+bk+'"]\n[Result "1-0"]\n[TimeControl "180"]\n\n'+MOVES+'\n';
const row=(who,bk,i)=>({src:'cc',acct:who,pgn:pgn(who,bk,'2026.11.'+String(10+i)),white:who,black:bk,wr:'win',tc:'blitz',date:TS-i*86400000});
const C1={fen:F1,uci:'g8f6',label:'Mistake',ts:TS,last:{fr:7,fc:5,tr:4,tc:2},played:'h6',why:'h6 let the bishop aim at f7. Nf6 develops and hits e4.',hint:'Develop a piece.',type:'quiet',typeV:2,no:3,wc:{g:'Mistake',drop:14.2,v:1,src:'review'}};
const C2={fen:F2,uci:'d1d5',label:'Blunder',ts:TS-86400000,last:null,played:'Kf1'};   // the oldest shape: June 2026
const C3={fen:F3,uci:'h5f7',label:'Mistake',ts:TS-2*86400000,last:null,played:'Qf3',type:'mate',typeV:2};
const GK='g470-gallery-game';   // a review the dev gallery put aside: the app puts it back into the reviews at every start (galBack) and takes the note of it away
const GOOD={
  ct_mymistakes:[C1,C2],ct_mybrilliancies:[{fen:F2,uci:'d1d5',label:'Brilliant',ts:TS,last:null,why:'The rook takes the queen.',no:21},{fen:F3,uci:'h5f7',label:'Brilliant',missed:true,played:'Qf3',ts:TS,last:null,why:'Qxf7 was mate.'}],
  ct_followbril:[{fen:F2,uci:'d1d5',label:'Brilliant',ts:TS,last:null,why:'The rook takes the queen.',acct:'cc:gatetwo',who:'GateTwo'}],
  ct_accts:['cc:gatemine','cc:gatetwo','li:gatelich'],ct_acctask_pending:['cc:gateask'],ct_acctwait:{'cc:gateask':{m:[C2],b:[],d:[F1+'|g8f6']}}/* RV65: what waits for his answer about an account that is not on the list just now */,ct_acctforget:[],ct_acctout:['cc:gateout']/* RV70: an account that left a full list, named until he has read it */,ct_acctmine:{'cc:gatetwo':false},ct_acctasked:{'cc:gatemine':1,'cc:gatetwo':1,'li:gatelich':1},
  ct_acctcap:{'cc:gatemine':'months','cc:gatetwo':'all+gap'},ct_acctfresh:{'cc:gatemine':{at:TS,ok:TS},'cc:gatetwo':{at:TS}},ct_acctgames:{'cc:gatemine':[row('gatemine','OppOne',0),row('gatemine','OppTwo',1)],'cc:gatetwo':[row('gatetwo','OppSix',2)]},
  ct_pasted:[{src:'pg',id:'abc123-33',pgn:pgn('Ann','Bob','2026.10.02'),white:'Ann',black:'Bob',res:'1-0',day:'2026.10.02',at:TS,mv:'e4 e5'}],
  ct_gamestats:{['cc:'+TS+':gatemine:OppOne']:{bril:0,great:2,best:9,grt:1,inacc:1,mist:1,blun:0,src:'review',gv:16,dp:0},['cc:'+(TS-86400000)+':gatemine:OppTwo']:{bril:1,great:3,inacc:0,mist:2,blun:1}},
  ct_gdepth:{['cc:'+TS+':gatemine:OppOne']:1},ct_askwhy:{g1:{at:TS,qa:[{q:'Why?',a:'It hangs a pawn.'}]}},ct_srvjobs:[{id:'j1',pgn:'1. e4',meta:{},lv:1}],
  ct_achv:['first_puzzle','streak3'],ct_train:{'Italian Game':{learned:true,reps:2,last:TS,due:TS+86400000}},ct_learnprog:{'Italian Game':{learned:true,days:['2026-11-19','2026-11-20'],bseq:TS},'Italian Game\u00a7Two Knights Defense':{learned:true,days:['2026-11-20']}},
  ct_lessonfin:{n:2,by:{'Italian Game':TS},at:TS},ct_firststeps:{l:3,s:2,d:[0,1,2]} /* LS44 (batch 18, B9) */,ct_spotwork:{s:{'w|reply|Colle System|g6':{at:TS,p:{'8/8/8/8/8/8/8/K1k5 w - -':{t:TS,ok:1}}}},said:{}} /* DR13 (batch 18, B13): what he has practiced of his trouble spots */,ct_greatgames:{'opera-1858':{t:TS,m:8,f:'110',d:[6,8,TS]}} /* LS45 (batch 18, B25): his place in the great games */,ct_run3:{n:12,d:'2026-12-20'},ct_run3seen:{g0:20000,c2:20001} /* PZ25 (batch 18, B27): his best in 3 minutes, and what it showed him this week */,ct_days:{from:'2026-12-01',seen:'2026-12-14',d:{'2026-12-20':{p:5,l:['Italian Game'],t:['drill:mistake']},'2026-12-21':{p:1,l:[],t:[]}}} /* HM25 (batch 18, B38): what he practiced, day by day */,ct_tacsolved:[0,3,7],ct_pzshown:{p12:1},ct_hintprefs:{intro:1},ct_hintdue:{intro:1} /* AO-19 (batch 18, B44): which of his hint choices the account does not have yet */,ct_left:{ct_theme:'1',ct_sound:'0',ct_coachfree:'2'} /* AC20: what the last player left on this phone, still as he left it (SET, below) */,ct_blocks:{'u-gate-rude':{n:'Rude One',at:TS}} /* ON8: a player he blocked, not in his account yet */,ct_feedback:{'Italian Game':'up'},ct_feedback_notes:[{t:'nice',ctx:'Home',ts:TS}],
  ct_notes:[{d:{id:'abcdefghij0123456789',kind:'idea',note:'A note that waits.',ctx:'build=#557 \u00b7 screen=Home',fen:'',ts:TS,build:'#557',reply:''},uid:'',pic:'',tries:1}],ct_notesday:{d:'2026-11-20',n:2},ct_notes_out:['abcdefghij0123456780'],ct_noteson:{d:'2026-11-20',on:false,no:1} /* HM26 (batch 18, B47): the notes of Report a problem that wait, the day's count, the ids of those sent signed out, whether sending is on */,
  ct_daily:{date:'2026-11-20',count:2,streak:4},ct_daily3:{date:'2026-11-20',lesson:1,puz:1},ct_rating:{r:845,n:9},ct_rated:['g-1','g-2'],ct_coachtargets:['Italian Game','Ruy Lopez: Closed'],ct_coachtier:{cleared:1,swapsLeft:1,swapAt:TS},
  ct_coachgames:[{id:'c'+TS,pgn:'1. e4 e5',at:TS,notes:{}}],ct_keptgame:{v:1,id:'k1',at:TS,opp:'computer',pc:'w',elo:800,bot:null,tc:null,clk:null,start:null,began:true,mv:['e2e4'],fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1'},
  ct_regrade550:{before:2,after:2,dropped:0,checked:2,at:TS},ct_country:{'cc:oppone':'US','cc:opptwo':''},ct_galaside:{[GK]:{e:{[GK]:{cps:[20,31,18],at:TS}},p:{}}},ct_syncmeta:{t:{ct_mymistakes:TS},s:{ct_mymistakes:{[F1]:[TS,0]}}},
  ct_tour:{id:'8201838956xabcdefgh',uid:'gate-uid'},ct_tourhide:['8201838956xhgfedcba'] /* PL19 (batch 18, B56): the tournament he is in, and the ones he hid */,
  'chesstrainer.progress.v1':{solved:{1:1,2:1},streak:3,streakAt:TS,best:7,xp:120,online:2,onlineIds:{aaa:1,bbb:1}}};
const SET={ct_theme:'1',ct_skin:'0',ct_pieceSet:'spatial',ct_sound:'0',ct_hideEval:'0',ct_depth:'1',ct_elo:'1200',ct_lastlesson:'4',ct_ccuser:'',ct_liuser:'',ct_libmig549:'1',ct_libmig550:'1',ct_libmig557:'1' /* LS42 */,ct_evalmig361:'1',ct_evalmig550:'1',ct_evalunder:'1',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_demodone:'1',ct_coachfree:'2'};
const good=()=>{const o=Object.assign({},SET);for(const k in GOOD)o[k]=JSON.stringify(GOOD[k]);return o;};
const size=(v)=>Array.isArray(v)?v.length:(v&&typeof v==='object')?Object.keys(v).length:null;
// every write and removal, and whether React had been handed the page yet
const SPY=()=>{const W=window.__g470w=[];const started=()=>{const r=document.getElementById('root');return !!r&&Object.keys(r).some(k=>k.indexOf('__reactContainer')===0);};let snap=false;
  const look=()=>{if(snap||!started())return;snap=true;const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=Storage.prototype.getItem.call(localStorage,k);}window.__g470at=o;};
  const S=Storage.prototype.setItem,R=Storage.prototype.removeItem,G=Storage.prototype.getItem;
  Storage.prototype.setItem=function(k,v){if(this===window.localStorage){look();if(!started())W.push('set '+k);}return S.call(this,k,v);};
  Storage.prototype.removeItem=function(k){if(this===window.localStorage){look();if(!started())W.push('remove '+k);}return R.call(this,k);};
  Storage.prototype.getItem=function(k){if(this===window.localStorage)look();return G.call(this,k);};};
// the account, as a signed-in player has it: what it holds is read again on every page
const CLOUD=()=>{const me={uid:'gate-uid',name:'Gate',email:'gate@example.test',photo:''};const S=window.__g470c={loads:0,saves:[]};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},30);},onSignInIssue(){},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},40);return ()=>{};},
    load:async()=>{S.loads++;await new Promise(r=>setTimeout(r,250));return {ctProgress:JSON.parse(localStorage.getItem('g470_account')||'{}')};},save:async(d)=>{if(d&&d.ctProgress)S.saves.push({loads:S.loads,d:JSON.parse(JSON.stringify(d.ctProgress))});},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  if(localStorage.getItem('g470_signedin'))Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// a fault in the drawing of the app, there at every start while ct_g470boom is stored; the clock of the page can be put forward
const BOOM=()=>{const late=+(localStorage.getItem('g470_late')||0);if(late){const n=performance.now.bind(performance);performance.now=()=>n()+late;}
  if(!localStorage.getItem('ct_g470boom'))return;const om=Array.prototype.map;Array.prototype.map=function(...a){const r=document.getElementById('root');if(r&&Object.keys(r).some(k=>k.indexOf('__reactContainer')===0)&&!document.querySelector('[data-ct="app-error"]'))throw new Error('gate 470 planted fault');return om.apply(this,a);};};
const SCREEN=()=>{const e=document.querySelector('[data-ct="app-error"]');if(!e)return null;const vis=(x)=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0;};
  const bt=[...e.querySelectorAll('button')].filter(vis).map(x=>{const q=x.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {t:(x.innerText||'').trim(),w:Math.round(q.width),h:Math.round(q.height*10)/10,on:q.left>=0&&q.top>=0&&q.right<=innerWidth&&q.bottom<=innerHeight,cut:x.scrollWidth>x.clientWidth+1,hit:!!h&&(h===x||x.contains(h))};});
  const tx=[...e.querySelectorAll('div,button')].filter(x=>x.children.length===0&&(x.innerText||'').trim()&&vis(x)).map(x=>{const q=x.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(x);const rs=[...g.getClientRects()];return {t:(x.innerText||'').trim().slice(0,30),fs:parseFloat(getComputedStyle(x).fontSize),out:rs.some(r=>r.left<-0.5||r.right>innerWidth+0.5||r.top<-0.5||r.bottom>innerHeight+0.5),cut:x.scrollWidth>x.clientWidth+1||q.height+1<x.scrollHeight};});
  return {text:(e.innerText||'').replace(/\s+/g,' ').trim(),bt,tx};};
L.run(async()=>{
  if(ONLY.includes('A')){const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g470a',store:BASE}));await b.open();
    const names=await b.page.evaluate(async()=>{const t=await (await fetch('app.js')).text();return [...new Set((t.match(/["'`]ct_[A-Za-z0-9_]+["'`]/g)||[]).map(x=>x.slice(1,-1)))];});
    const KEYS=names.filter(k=>k!=='ct_probe_'&&k!=='ct_seeded').sort().concat(['chesstrainer.progress.v1','chesstrainer.unlock.v1']);const FIVE=[['ct_mymistakes','null'],['ct_mymistakes','5'],['ct_achv','5'],['ct_accts','5'],['ct_train','null']];
    const c0=await start(b,{});
    L.say(KEYS.length>=95&&FIVE.every(([k])=>KEYS.includes(k))&&c0==='home',T+'a DENOMINATOR the bundle names '+KEYS.length+' stored keys, the finding\'s among them, and a clean store opens Home ('+c0+')',{n:KEYS.length});
    if(PART[0]===1){const five=[];for(const [k,v] of FIVE){const r=await start(b,{[k]:v});five.push(k+' = '+v+': '+r);}
      L.say(five.every(x=>/: home$/.test(x)),T+'b the finding\'s five start-ups open Home ('+five.join('; ')+')',five);}
    const VALS=[['the number 5','5'],['null','null'],['nothing',''],['a list with an empty entry','[null]'],['an empty record','{}']];let i=0;
    for(const [nm,v] of VALS){const not=[];let n=0;for(const k of KEYS){if((i++)%PART[1]!==PART[0]-1)continue;n++;const r=await start(b,{[k]:v});if(r!=='home')not.push(k+' '+r);}
      L.say(n>0&&not.length===0,T+'c '+n+' stored keys in turn holding '+nm+': Home opens each time ('+(not.length?not.length+' did not: '+not.join(', '):'all')+')',{n,not});}
    await b.close();}
  if(ONLY.includes('B')){const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g470b',store:BASE}));
    const MIX={ct_mymistakes:[C1,null,C3,5,{},'x',{fen:7}],ct_mybrilliancies:[GOOD.ct_mybrilliancies[0],null,[]],ct_accts:['cc:gatemine',null,5,'cc:gatetwo',{},''],ct_achv:['first_puzzle',null,7,{}],ct_train:{'Italian Game':GOOD.ct_train['Italian Game'],x:null,y:5},
      ct_learnprog:{'Italian Game':GOOD.ct_learnprog['Italian Game'],'Ruy Lopez':{learned:true,days:5},z:null},ct_gamestats:Object.assign({k1:null,k2:5,k3:[]},GOOD.ct_gamestats),ct_rated:['g-1',null,{}],ct_daily:{date:'2026-11-20',count:'two',streak:4},ct_coachtargets:['Italian Game',null,5],
      'chesstrainer.progress.v1':{solved:{1:1,2:1},streak:3,best:'seven',xp:120,online:[],onlineIds:5}};
    const WANT={ct_mymistakes:(v)=>Array.isArray(v)&&v.map(x=>x&&x.fen).join('|')===[F1,F3].join('|')&&v[0].why===C1.why,ct_mybrilliancies:(v)=>Array.isArray(v)&&v.length===1&&v[0].fen===F2,ct_accts:(v)=>JSON.stringify(v)==='["cc:gatemine","cc:gatetwo"]',ct_achv:(v)=>Array.isArray(v)&&v.includes('first_puzzle')&&v.every(x=>typeof x==='string'),
      ct_train:(v)=>JSON.stringify(v)===JSON.stringify({'Italian Game':GOOD.ct_train['Italian Game']}),ct_learnprog:(v)=>!!v&&JSON.stringify(v['Italian Game'])===JSON.stringify(GOOD.ct_learnprog['Italian Game'])&&!!v['Ruy Lopez']&&v['Ruy Lopez'].learned===true&&v['Ruy Lopez'].days===undefined&&!('z' in v),
      ct_gamestats:(v)=>!!v&&Object.keys(v).sort().join()===Object.keys(GOOD.ct_gamestats).sort().join(),ct_rated:(v)=>JSON.stringify(v)==='["g-1"]',ct_daily:(v)=>!!v&&v.date==='2026-11-20'&&v.streak===4&&typeof v.count!=='string',ct_coachtargets:(v)=>JSON.stringify(v)==='["Italian Game"]',
      'chesstrainer.progress.v1':(v)=>!!v&&Object.keys(v.solved||{}).length===2&&v.streak===3&&v.xp===120&&typeof v.best!=='string'};
    const st=Object.assign({},SET);for(const k in MIX)st[k]=JSON.stringify(MIX[k]);const r=await start(b,st);await b.settle(700);const a=await all(b);
    const lost=Object.keys(WANT).filter(k=>!WANT[k](J(a[k]))),unkept=Object.keys(MIX).filter(k=>a[aside(k)]!==st[k]);
    L.say(r==='home'&&lost.length===0,T+'d '+Object.keys(MIX).length+' lists and records with bad entries beside good ones: Home opens and each keeps exactly its good ones ('+(lost.length?'not so: '+lost.join(', '):'all')+')',{r,lost:lost.map(k=>k+' '+String(a[k]).slice(0,120))});
    L.say(unkept.length===0,T+'d and each text as it was is kept under another name, letter for letter ('+(unkept.length?'not so: '+unkept.join(', '):Object.keys(MIX).length+' of them, such as '+aside('ct_mymistakes'))+')',{unkept});
    const CUT={ct_mymistakes:JSON.stringify([C1,C3]).slice(0,260),ct_learnprog:JSON.stringify(GOOD.ct_learnprog).slice(0,40),ct_accts:'["cc:gatemine","cc:ga'};const r2=await start(b,Object.assign({},SET,CUT));await b.settle(700);const a2=await all(b);
    const uk=Object.keys(CUT).filter(k=>a2[aside(k)]!==CUT[k]),ne=['ct_mymistakes','ct_accts'].filter(k=>a2[k]!=null&&size(J(a2[k]))!==0);
    L.say(r2==='home'&&uk.length===0&&ne.length===0,T+'e three texts cut off in the middle: Home opens, each is kept letter for letter under another name and its part starts empty ('+(uk.concat(ne).length?'not so: '+uk.concat(ne).join(', '):'all three')+')',{r2,uk,ne});
    const r3=await start(b,{ct_mymistakes:'null'});await b.settle(300);const r4=await start(b,{ct_mymistakes:'5'},true);await b.settle(300);const r5=await start(b,{ct_mymistakes:'5'},true);await b.settle(300);const a3=await all(b);
    L.say(r3==='home'&&r4==='home'&&r5==='home'&&a3.cx_mymistakes==='null'&&a3.c2_mymistakes==='5'&&a3.c3_mymistakes===undefined,T+'e a second bad value does not take the place of the first, and the same one is kept once ("'+a3.cx_mymistakes+'", "'+a3.c2_mymistakes+'", '+(a3.c3_mymistakes===undefined?'no third':'a third')+')',{cx:a3.cx_mymistakes,c2:a3.c2_mymistakes,c3:a3.c3_mymistakes});
    L.say(clean(b).length===0,T+'z zero app errors (block B)',clean(b).slice(0,3));await b.close();}
  if(ONLY.includes('C')){const src=fs.readFileSync(path.join(__dirname,'../../chess.jsx'),'utf8');const i=src.indexOf('const STORE_KIND={'),j=src.indexOf('};\n',i);
    const kinds=i<0?[]:[...new Set((src.slice(i+18,j).match(/(?:^|[,{\s])('?[a-zA-Z_][\w.]*'?):sk/g)||[]).map(x=>x.replace(/^[,{\s]+/,'').replace(/:sk$/,'').replace(/'/g,'')).filter(k=>/^ct_|^chesstrainer/.test(k)))];const miss=kinds.filter(k=>!(k in GOOD));
    L.say(kinds.length>=38&&miss.length===0,T+'f DENOMINATOR the good store has a value for each of the '+kinds.length+' kinds of list and record the check knows ('+(miss.length?'missing '+miss.join(', '):'none missing')+')',{n:kinds.length,miss});
    const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g470c',store:BASE}));await b.ctx.addInitScript(SPY);const st=good();const r=await start(b,st);await b.settle(500);
    const q=await b.page.evaluate(()=>({w:window.__g470w,at:window.__g470at}));const S2=Object.assign({},BASE,st);const diff=Object.keys(S2).filter(k=>(q.at||{})[k]!==S2[k]),extra=Object.keys(q.at||{}).filter(k=>!(k in S2));
    L.say(r==='home'&&!!q.at&&q.w.length===0&&diff.length===0&&extra.length===0,T+'g a good store of '+Object.keys(S2).length+' keys: when the app starts to draw nothing has been written or removed ('+q.w.length+') and every key holds the same text, letter for letter ('+(diff.length+extra.length?'not so: '+diff.concat(extra).join(', '):'all')+')',{w:q.w.slice(0,6),diff,extra});
    for(const t of ['Discover','Puzzles','Review','Play','Home']){try{await b.tab(t);}catch(e){try{await b.home();}catch(_e){}}await b.settle(400);}
    const a=await all(b),asd=Object.keys(a).filter(k=>/^c[x2-9]_/.test(k)),few=Object.keys(GOOD).filter(k=>k!=='ct_acctgames'&&k!=='ct_keptgame'&&k!=='ct_galaside'&&(a[k]==null||size(J(a[k]))<size(GOOD[k])));const held=(await L.acctGames(b.page)).map;const g=Object.keys(GOOD.ct_acctgames).filter(id=>((held[id]||[]).length)<GOOD.ct_acctgames[id].length);
    const back=JSON.stringify(((J(a.ct_evalcache)||{})[GK]||{}).cps)===JSON.stringify(GOOD.ct_galaside[GK].e[GK].cps);if(!back)few.push('the gallery\'s review (ct_galaside)');
    L.say(asd.length===0&&few.length===0&&g.length===0,T+'h after the five tabs nothing has been set aside and every list and record still has every entry it had, the imported games too ('+(asd.concat(few,g).length?'not so: '+asd.concat(few,g).join(', '):Object.keys(GOOD).length+' of them')+')',{asd,few:few.map(k=>k+' '+String(a[k]).slice(0,80)),g});
    L.say(clean(b).length===0,T+'z zero app errors (block C)',clean(b).slice(0,3));await b.close();}
  if(ONLY.includes('D')){const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g470d',store:BASE}));
    const fill=()=>b.page.evaluate(()=>{let i=0,n=1<<21;while(n>=1){try{localStorage.setItem('zz'+(i++),'x'.repeat(n));}catch(e){n=Math.floor(n/2);}}let full=false,z='';while(!full){try{localStorage.setItem('z',z);z+='x';}catch(e){full=true;}}   /* the last letters, too few for another name: one key grows by a letter until a letter more is refused */let t=0;for(let k=0;k<localStorage.length;k++){const q=localStorage.key(k);t+=q.length+localStorage.getItem(q).length;}return {full,t};});
    const WHOLE=JSON.stringify([C1,C2,C3]),CUT=WHOLE.slice(0,WHOLE.length-60);await seed(b,Object.assign({},SET,{ct_mymistakes:CUT}));const f1=await fill();const r=await open(b);await b.settle(500);const a=await all(b);
    L.say(f1.full&&J(CUT)===undefined&&r==='home'&&a.cx_mymistakes===CUT,T+'i a store full to the last letter ('+f1.t+' letters): Home opens and the cut-off text is kept whole under the other name ('+(a.cx_mymistakes===CUT?CUT.length+' letters':'not kept: '+String(a.cx_mymistakes).slice(0,40))+')',{f1,r});
    const ONE=JSON.stringify([C1,null,C3]);await seed(b,Object.assign({},SET,{ct_mymistakes:ONE}));const f2=await fill();const r2=await open(b);await b.settle(1500);const a2=await all(b),v=J(a2.ct_mymistakes)||[];
    const late=await b.page.evaluate(()=>new Promise(res=>{const rq=indexedDB.open('ct');rq.onsuccess=()=>{const db=rq.result;try{const g=db.transaction('acctgames','readonly').objectStore('acctgames').get('aside:ct_mymistakes');g.onsuccess=()=>{db.close();res(g.result||null);};g.onerror=()=>{db.close();res(null);};}catch(e){db.close();res(null);}};rq.onerror=()=>res(null);}));
    L.say(f2.full&&r2==='home'&&v.map(x=>x&&x.fen).join('|')===[F1,F3].join('|')&&(late===ONE||a2.cx_mymistakes===ONE),T+'j and with one bad entry in the list the two good ones stay and the text as it was is kept, in the games\' own store ('+(late===ONE?ONE.length+' letters':a2.cx_mymistakes===ONE?'beside it':'not kept')+')',{f2,r2,n:v.length});
    await b.close();}
  if(ONLY.includes('E')){const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g470e',store:BASE}));await b.ctx.addInitScript(CLOUD);
    // the keys the account carries, read out of the app's own list (SYNC_KEYS), so a key a later build adds is swept without a change here: a list written by hand stood here, and three that came with this batch were not in it
    // (ct_tacsolved, ct_pasted, ct_chatok). Not the two names in the box: they are texts of any kind, and fill only an empty box.
    const SY=[...((/const SYNC_KEYS=\[([\s\S]*?)\];/.exec(fs.readFileSync(path.join(__dirname,'../../chess.jsx'),'utf8'))||[])[1]||'').matchAll(/'(ct_\w+)'/g)].map(x=>x[1]).filter(k=>k!=='ct_ccuser'&&k!=='ct_liuser');
    const mine=['ct_mymistakes','ct_mybrilliancies','ct_learnprog','ct_train','ct_achv','ct_gamestats','ct_accts','ct_rated','ct_rating','ct_daily','ct_coachgames','ct_lessonfin','ct_tacsolved','ct_pasted'];const out=[];
    for(const v of ['5','null','[null]','{}','"abc"']){const pr={};SY.forEach(k=>{pr[k]=v;});pr.ct_syncmeta=JSON.stringify({t:SY.reduce((o,k)=>{o[k]=Date.now()+1e7;return o;},{}),s:{}});   // the account's change is the newer one on every key
      const st=good();delete st.ct_syncmeta;const r=await start(b,Object.assign({},st,{g470_signedin:'1',g470_account:JSON.stringify(pr)}));await b.page.waitForFunction(()=>window.__ctSyncPulled,null,{timeout:9000}).catch(()=>{});await b.settle(400);
      const r1=(await b.page.evaluate(UP))||'neither',pulled=await b.page.evaluate(()=>!!window.__ctSyncPulled);const a=await all(b);const lost=mine.filter(k=>size(J(a[k]))==null||size(J(a[k]))<size(GOOD[k]));const r2=await open(b);out.push({v,r,r1,pulled,lost,r2});}
    L.say(out.every(o=>o.pulled)&&SY.length>=36&&mine.every(k=>SY.includes(k)),T+'k DENOMINATOR the account was read in each of the '+out.length+' launches, and carries '+SY.length+' keys',out.map(o=>o.v+' '+o.pulled));
    L.say(out.every(o=>o.r==='home'&&o.r1==='home'&&o.r2==='home'),T+'k all '+SY.length+' keys the account carries holding a bad value: Home stays, and opens after a reload ('+out.map(o=>o.v+': '+o.r1+', '+o.r2).join('; ')+')',out);
    L.say(out.every(o=>o.lost.length===0),T+'k and this phone\'s own '+mine.length+' lists and records keep every entry ('+(out.map(o=>o.lost.length?o.v+' lost '+o.lost.join(' '):'').filter(Boolean).join('; ')||'all')+')',out.map(o=>[o.v,o.lost]));
    const st=good();delete st.ct_syncmeta;const r=await start(b,Object.assign({},st,{ct_mymistakes:JSON.stringify([C1]),g470_signedin:'1',g470_account:JSON.stringify({ct_mymistakes:JSON.stringify([C3,null,5])})}));await b.page.waitForFunction(()=>window.__ctSyncPulled,null,{timeout:9000}).catch(()=>{});await b.settle(500);const v=J((await all(b)).ct_mymistakes)||[];
    L.say(r==='home'&&v.every(x=>x&&typeof x==='object')&&v.map(x=>x.fen).sort().join('|')===[F1,F3].sort().join('|'),T+'l a list from the account with bad entries: its good card arrives beside this phone\'s ('+v.length+' cards)',{fens:v.map(x=>x&&x.fen)});
    // batch 18, QA49 [B17; jobs/the-full-test-can-end-green-on-this-batch-2026-12-23]: THE GAMES' COUNTS, WHICH THE PULL'S OWN CHECK ALONE KEEPS CLEAN. Every key read above goes
    // on into the merge of one value (syncOne, AC12 part 3, d497ef54), which checks the kind once more, so with the pull's own check taken out
    // (gates/pairs/breaks/470-the-account-is-taken-as-it-comes.diff) k and l stayed green: the proof run on 7c7b51e7 read BLIND, 45 of 45, bundle 67b56b58f703.
    // The games' counts do not go through that merge: the account's record is folded into this phone's entry by entry. So the account holds the counts of a game
    // this phone does not have, four entries that are no counts and one whose brilliant count is a word.
    {const NEWG='cc:'+(TS-5*86400000)+':gatemine:OppNine',BADK=['g470-null','g470-five','g470-list','g470-text'],HALF='g470-half';
     const acc=Object.assign({},GOOD.ct_gamestats,{[NEWG]:{bril:2,great:1,inacc:0,mist:0,blun:1,src:'review'},[BADK[0]]:null,[BADK[1]]:5,[BADK[2]]:[1,2],[BADK[3]]:'abc',[HALF]:{bril:'two',blun:1}});
     const st=good();delete st.ct_syncmeta;const r=await start(b,Object.assign({},st,{g470_signedin:'1',g470_account:JSON.stringify({ct_gamestats:JSON.stringify(acc)})}));await b.page.waitForFunction(()=>window.__ctSyncPulled,null,{timeout:9000}).catch(()=>{});await b.settle(500);
     const pulled=await b.page.evaluate(()=>!!window.__ctSyncPulled),after=(await b.page.evaluate(UP))||'neither',m=J((await all(b)).ct_gamestats)||{},own=Object.keys(GOOD.ct_gamestats);
     L.say(pulled&&r==='home'&&!!m[NEWG]&&m[NEWG].bril===2&&m[NEWG].blun===1&&own.every(k=>m[k]&&typeof m[k]==='object'),T+'l PRECONDITION the account was read, and the counts of a game this phone did not have arrived beside its own '+own.length+' ('+Object.keys(m).length+' games\' counts now)',{pulled,r,keys:Object.keys(m)});
     L.say(after==='home'&&BADK.every(k=>!(k in m))&&Object.keys(m).every(k=>m[k]&&typeof m[k]==='object'&&!Array.isArray(m[k])),T+'l and of the games\' counts from the account, the four entries that are no counts (null, 5, a list, a text) do not arrive: Home stays ('+after+'), arrived '+(BADK.filter(k=>k in m).join(' ')||'none of them'),{after,bad:BADK.filter(k=>k in m).map(k=>[k,m[k]])});
     L.say(!!m[HALF]&&!('bril' in m[HALF])&&m[HALF].blun===1,T+'l and an entry whose brilliant count is a word arrives without that count, its blunders as they were ('+JSON.stringify(m[HALF])+')',m[HALF]);}
    L.say(clean(b).length===0,T+'z zero app errors (block E)',clean(b).slice(0,3));await b.close();}
  if(ONLY.includes('G')){const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g470g',store:BASE}));await start(b,{});
    const st=Object.assign({},SET,{ct_accts:'["cc:gatemine","cc:gatetwo"]',ct_acctasked:'{"cc:gatemine":1,"cc:gatetwo":1}',ct_acctgames_migrated:'2026-11-07T18:00:00.000Z',ct_acctfresh:JSON.stringify({'cc:gatemine':{at:Date.now(),ok:Date.now()},'cc:gatetwo':{at:Date.now(),ok:Date.now()}})});await seed(b,st);
    const bad=[row('gatemine','OppOne',0),null,5,row('gatemine','OppTwo',1),{},'x'];
    await b.page.evaluate((v)=>new Promise((res,rej)=>{const rq=indexedDB.open('ct');rq.onupgradeneeded=()=>{try{rq.result.createObjectStore('acctgames');}catch(e){}};rq.onsuccess=()=>{const db=rq.result,tx=db.transaction('acctgames','readwrite');tx.objectStore('acctgames').put(v,'cc:gatemine');tx.objectStore('acctgames').put('not a list','cc:gatetwo');tx.oncomplete=()=>{db.close();res();};tx.onerror=()=>rej(tx.error);};rq.onerror=()=>rej(rq.error);}),bad);
    const r=await open(b);await b.settle(500);await b.tile('Review');await b.settle(1200);const n=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-row"]')].filter(x=>x.getBoundingClientRect().height>0).map(x=>{const o=x.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;}));
    const kept=await b.page.evaluate(()=>new Promise(res=>{const rq=indexedDB.open('ct');rq.onsuccess=()=>{const db=rq.result,o={},tx=db.transaction('acctgames','readonly'),c=tx.objectStore('acctgames').openCursor();c.onsuccess=()=>{const k=c.result;if(k){o[String(k.key)]=k.value;k.continue();}};tx.oncomplete=()=>{db.close();res(o);};};rq.onerror=()=>res({});}));
    L.say(r==='home'&&n.join()==='OppOne,OppTwo',T+'m imported games whose record holds rows that are no games, beside a record that is no list: the two good games are on the screen ('+(n.join(', ')||'none')+')',{r,n});
    L.say(JSON.stringify((kept['aside:cc:gatemine']||{}).was)===JSON.stringify(bad)&&(kept['aside:cc:gatetwo']||{}).was==='not a list',T+'m and both records are kept as they were beside them',{keys:Object.keys(kept)});
    L.say(clean(b).length===0,T+'z zero app errors (block G)',clean(b).slice(0,3));await b.close();}
  if(ONLY.includes('F')){
    const SZ=[['375x761',L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{dev:false,name:'g470f-his',store:Object.assign({},L.HOME_SCREEN_APP.store,BASE)}))],['320x568',L.geoOpts({geo:'se',dev:false,name:'g470f-se',store:BASE})],['812x375',L.geoOpts({geo:'w812h375',dev:false,name:'g470f-side',realInsets:'0,21,47,47',store:BASE})],['1280x800',L.geoOpts({geo:'w1280h800',dev:false,name:'g470f-wide',store:BASE})]];
    for(const [gn,op] of SZ){const Q=gn+' TC-HM12-';const b=await L.launch(op);await b.ctx.addInitScript(CLOUD);await b.ctx.addInitScript(BOOM);const names=(s)=>s?s.bt.map(x=>x.t).filter(t=>t!=='Report a problem')/* HM26: a third button, which comes when the server has said that notes are taken, so it may be there at one reading and not at the one before; gate 619 holds it */:[];const tap=async(re)=>{const p=await b.page.evaluate((src)=>{const x=[...document.querySelectorAll('[data-ct="app-error"] button')].find(e=>new RegExp(src).test((e.innerText||'').trim()));if(!x)return null;const q=x.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},re.source);if(p)await b.page.mouse.click(p[0],p[1]);return !!p;};
      const fits=(s)=>!!s&&s.bt.length>0&&s.bt.every(x=>x.on&&x.hit&&!x.cut&&x.h>=44&&x.w>=44)&&s.tx.length>1&&s.tx.every(x=>!x.out&&!x.cut&&x.fs>=12);
      const st=Object.assign(good(),{ct_g470boom:'1',ct_owner:'gate-uid',...(op.realInsets||gn==='375x761'?{}:{})});const e1=await start(b,st);const s1=await b.page.evaluate(SCREEN);
      L.say(e1==='error'&&names(s1).join()==='Reload',Q+'n the first time, the error screen has Reload and no reset ('+(names(s1).join(', ')||e1)+')',{e1,t:s1&&s1.text.slice(0,140)});
      await tap(/^Reload$/);await b.settle(500);const e2=await up(b);const s2=await b.page.evaluate(SCREEN);const before=await all(b);
      L.say(e2==='error'&&names(s2).join('|')==='Reload|Reset this device\u2019s data',Q+'o Reload brings it back, and now it offers a reset beside Reload ('+names(s2).join(', ')+')',{e2,t:s2&&s2.text.slice(0,160)});
      await tap(/^Reset this device/);await b.settle(600);/* Keep my data comes up where that button was, and a second tap there within 350 ms is a double tap (HM14) */const s3=await b.page.evaluate(SCREEN);const mid=await all(b);const same=JSON.stringify(mid)===JSON.stringify(before);
      await tap(/^Keep my data$/);await b.settle(600);const s4=await b.page.evaluate(SCREEN);const aft=await all(b);
      L.say(/^Reset this device.s data\?/.test(s3?s3.text:'')&&/look and sound settings stay/.test(s3.text)&&names(s3).join('|')==='Keep my data|Reset'&&same&&names(s4).join('|')===names(s2).join('|')&&JSON.stringify(aft)===JSON.stringify(before),Q+'o the reset asks first ("'+(s3?s3.text.slice(0,29):'nothing')+'"), and until it is answered, and after Keep my data, the store is the same letter for letter ('+same+')',{names:names(s3),keys:Object.keys(before).length});
      L.say(fits(s1)&&fits(s2)&&fits(s3),Q+'r the three screens fit: every button 44 or more, on the screen and taking a tap, no word cut, no text under 12 ('+[s1,s2,s3].map(s=>s?s.bt.map(x=>x.t+' '+x.w+'x'+x.h).join(' / '):'none').join('; ')+')',{s1:s1&&s1.tx,s3:s3&&s3.tx});
      if(gn==='375x761'){   // the logic of the row, and the reset signed out: once
        await seed(b,{},true);await b.page.evaluate(()=>localStorage.removeItem('ct_g470boom'));const e5=await open(b);await b.settle(400);const e6=await start(b,{ct_g470boom:'1'},true);const s6=await b.page.evaluate(SCREEN);
        L.say(e5==='home'&&e6==='error'&&names(s6).join()==='Reload',Q+'p after a page that opened well ('+e5+') an error is a first one again: Reload and no reset ('+names(s6).join(', ')+')',{e5,e6});
        await seed(b,{g470_late:'130000'},true);const e7=await open(b);const s7=await b.page.evaluate(SCREEN);
        L.say(e7==='error'&&names(s7).join()==='Reload',Q+'p and so is one that comes more than two minutes into a page: no reset ('+names(s7).join(', ')+')',{e7});
        await seed(b,{},true);await b.page.evaluate(()=>localStorage.removeItem('g470_late'));await open(b);await open(b);const s8=await b.page.evaluate(SCREEN);const had=await tap(/^Reset this device/);await b.settle(200);await tap(/^Reset$/);await b.page.waitForFunction(UP,null,{polling:300,timeout:15000}).catch(()=>{});await b.settle(900);const e9=await up(b);const a=await all(b);
        const his=Object.keys(GOOD).filter(k=>size(J(a[k]))>0&&!['ct_regrade550'/* a one-time marker: the clearing leaves it (ctWipeKeep). RE-KEYED batch 18 AC20: his hint choices, which it left too, go with his data now and come back from his account */,'ct_left'/* AC20: the clearing's own note of the look and sound it leaves */,'ct_notesday','ct_noteson'/* HM26: how many notes went from this phone today, and whether sending is on: the phone's own */,'ct_rating','ct_daily','ct_daily3','ct_coachtier','ct_syncmeta','chesstrainer.progress.v1'/* the app writes a fresh one at once; the puzzles are read by their XP */].includes(k)),kept=['ct_theme','ct_skin','ct_pieceSet','ct_sound','ct_depth'].filter(k=>a[k]!==SET[k]);const pz=J(a['chesstrainer.progress.v1'])||{};
        L.say(had&&e9==='home'&&his.length===0&&!(pz.xp>0)&&kept.length===0,Q+'q signed out, the reset clears his progress and the app opens ('+e9+'), the look, the sound and the board settings as he had them ('+(his.concat(kept).length?'not so: '+his.concat(kept).join(', '):'all')+')',{his:his.map(k=>k+' '+String(a[k]).slice(0,60)),kept,s8:names(s8)});
        const acc={ct_mymistakes:JSON.stringify([C1,C3]),ct_learnprog:JSON.stringify(GOOD.ct_learnprog),ct_rating:'{"r":990,"n":14}',ct_achv:'["first_puzzle"]'};
        await start(b,Object.assign(good(),{ct_g470boom:'1',ct_owner:'gate-uid',g470_signedin:'1',g470_account:JSON.stringify(acc)}));await open(b);const had2=await tap(/^Reset this device/);await b.settle(200);await tap(/^Reset$/);await b.page.waitForFunction(()=>window.__ctSyncPulled,null,{polling:300,timeout:20000}).catch(()=>{});await b.settle(800);const e10=await up(b);const z=await all(b);const cs=await b.page.evaluate(()=>window.__g470c);
        const back=(J(z.ct_mymistakes)||[]).map(x=>x&&x.fen).sort().join('|')===[F1,F3].sort().join('|')&&size(J(z.ct_learnprog))===size(GOOD.ct_learnprog)&&(J(z.ct_rating)||{}).r===990;
        L.say(had2&&e10==='home'&&back&&kept.length===0&&z.ct_theme===SET.ct_theme,Q+'q signed in, his progress comes back from the account: '+(J(z.ct_mymistakes)||[]).length+' mistakes, '+size(J(z.ct_learnprog))+' lessons, rating '+((J(z.ct_rating)||{}).r)+', the look as he had it',{e10,m:(J(z.ct_mymistakes)||[]).length});
        L.say(!!cs&&cs.loads>0&&cs.saves.every(x=>x.loads>0)&&cs.saves.every(x=>{const m=J(x.d.ct_mymistakes);return !m||m.length>=2;}),Q+'q and nothing went up to the account before its copy had come down ('+(cs?cs.saves.length:'-')+' saves, each after it, with the mistakes in them)',cs&&cs.saves.map(x=>[x.loads,(J(x.d.ct_mymistakes)||[]).length]));}
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable|gate 470 planted fault|\[ct\] render error/.test(e)).length===0,Q+'z zero app errors but the planted one (block F)',b.errs.filter(e=>!/planted fault|render error/.test(e)).slice(0,3));await b.close();}
  }
});
