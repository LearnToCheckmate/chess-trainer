'use strict';
// GEOMETRY [ON7, batch 18 B6]: the third row of the Alerts page is read and tapped at his phone (kunal761, 375x761 with insets, R19) and at the small phone (se, 320x568). Whether that
// page fits with its three rows is gate 582's (TC-ON6-17 measures every row there is). What the app says at 7:29 in the evening, the number and what a tap opens do not depend on the
// screen, so those run at kunal761. The function, its wiring, the page's own bridge, the worker and the rules are read in plain Node: no screen.
// THE ENGINE BRANCH: no line here asks an engine for anything (Home, the Alerts page, one built-in puzzle with its own answer, a Pass and Play game, a stored review, an online
// game); no launch names ct_pool, except the stored review's, whose own store does.
// gates/regress/583-an-evening-alert-keeps-the-streak.js - ONE ALERT IN THE EVENING, IF TODAY IS EMPTY. TC-ON7-01..22, US-R398.
//
// WHY [ON7, #557 batch 18; jobs/an-evening-alert-that-keeps-your-streak-2026-12-23; the third kind of his answer A to question 279 on the Desk, 3:43pm ET Wed 23 Dec 2026, and the
// third row of its picture]: the app is silent when it is closed, so a day streak ends on an evening nobody spoke. One alert at about 7:30, by his own clock, only when a streak of
// two days or more would end tonight; never twice a day, never after nine; its words name the streak and the smallest thing that keeps it; a tap opens Home. NOT LIVE: it stands and
// falls with ON6's flag (chess.jsx ALERTS_DEFAULT false) and parameter (functions/index.js ALERTS 'off').
//
// HOW, AND ITS LIMIT. NOTHING REAL IS ASKED: no push service, no Firebase project, no key.
//  fn     functions/alerts.js (onEvening) over a store kept in memory, a whole day stepped in quarters of an hour.
//  x      functions/index.js loaded with a stand-in SDK and, switched on, run against a stand-in admin Firestore and push service: the wiring itself.
//  bridge index.html's own two scripts in Node (gates/drive/bridge.js): what a switch, another clock, the open app and a sign-out write to the account's document.
//  rules  firestore.rules read as text.      sw   sw.js in a vm.
//  kunal761, se   the app with the REAL bridge against gates/drive/alerts-cloud.js. The page's clock is the machine's plus an offset (New York). THE NUMBER (17) is joined end to end: the day's
//         store as the app itself sent it to the account goes through onEvening, and the alert's number is held against the one Home paints.
// WHAT IT DOES NOT PROVE: that the scheduler runs on the quarter, that FCM delivers, that an iPhone shows it, or that Firestore evaluates firestore.rules as modelled
// (rules-test/firestore.rules.test.js has the emulator cases, written and NOT RUN in the build sandbox - no emulator here). Those are his two phones, after his deploy.
//
// THE LINES (each starts with its part)
//  TC-ON7-01  a day in quarters: a streak of 12 with nothing done today gets ONE alert, at half past seven by his own clock, in New York and in Kathmandu, on each phone with the switch on.
//  TC-ON7-02  none for a day that is done, a streak of 1, no streak, one that has ended, the switch off; an account that never turned it on is not even read.
//  TC-ON7-03  never twice in one of his days: a run tried again, a journey west the same evening; the next evening too when that day is empty as well - then the streak has ended.
//  TC-ON7-04  never at nine or later: a late run says it with the time that is left until nine, and from nine on nothing.
//  TC-ON7-05  nothing for an app that is in front of him; one that was closed ten minutes ago or more is told.
//  TC-ON7-06  every time zone there is comes up in exactly one run a day, at half past seven there.
//  TC-ON7-07  with the parameter off nothing is read; one account that cannot be read does not stop the others; the daily cap holds; a phone the push service refuses comes off the account.
//  TC-ON7-08  functions/index.js: alertStreak every quarter of an hour, not tried again; off it touches nothing; on, it asks for this quarter's accounts and one value of each, and says it once.
//  TC-ON7-09  the switch: this phone under the streak only, with its clock; his other phone keeps its own; off, the phone is out, and the clock with the last of them.
//  TC-ON7-10  under another clock the phone writes it again at once, and nothing when it has not moved; another phone's change of another kind leaves it alone; with the switch on at two
//             phones in two time zones the clock that counts is the one of the phone he opened last.
//  TC-ON7-11  the open app's word is only written by a phone that has the switch on, and only as its time; a sign-out takes the phone and the clock out.
//  TC-ON7-12  the rules: a third list of at most 10, a clock no clock on earth is past, a time; the owner's alone.
//  TC-ON7-13  the worker shows it beside a game's alert; a tap opens the app's front page, or tells the open app; not for an account that has signed out here.
//  TC-ON7-14  FLAG OFF: at 7:29 the app says nothing, and a worker's message moves nobody.
//  TC-ON7-15  FLAG ON: the picture's third row, off; turned on in one tap it asks the phone once and puts this phone under the streak only, with its clock; turned off it takes both out.
//  TC-ON7-16  at 7:29 in the evening the app in front says so, once, with a streak that ends tonight; not at noon, not for a day that is done, not with the switch off.
//  TC-ON7-17  THE NUMBER in the alert is Home's, made from what the app itself sent; with the app in front none is sent; and after one puzzle today none is.
//  TC-ON7-18  a tap opens Home from a puzzle, from a Pass and Play game (kept as it was), from the menu and from a review's summary - the same page, not a reload.
//  TC-ON7-19  a live game whose clock is running is not left: one line says where the streak waits.
//  TC-ON7-20  zero app errors.
//  TC-ON7-21  the first practice of a day is in the account at once, so an app closed right after it brings no alert.
//  TC-ON7-22  ONE RULE FOR A DAY THAT IS DONE: Home's streak and the evening run read the same value, and one function writes it, after every kind of practice that counts.
// ENV: CT_G583_ONLY=fn,x,bridge,rules,sw,rule,page,app,tap runs some parts - a subset, never a push gate. CT_FUNCTIONS=<dir> reads the functions from there, CT_SW=<file> the worker,
// CT_RULES=<file> the rules, CT_INDEX=<file> the page, CT_JSX=<file> the app's source (controls).
// CONTROLS: gates/pairs/jobs/an-evening-alert-that-keeps-your-streak-2026-12-23.json.
// The records below are of the parts that run in plain Node, each on the working tree that became the commit after the one it names. THE BROWSER PARTS (page, app, tap) HAVE NO CONTROL RECORD YET:
// their controls are the pairs breaks, run by the grading machine on the merged tree.
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=1 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), CT_FUNCTIONS a copy of functions/ with the pairs break told-though-today-is-done (alerts.js 55561d508a7b): TC-ON7-02 'none for a day that is done' red (2 sent)
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=2 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), alerts.js (9bbeb3cb198e) tells a streak of 1 too: TC-ON7-02 'none' red, and TC-ON7-03 'the evening after an empty day' red with it
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=1 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), alerts.js (92fe85b29edc) without its test for nine: TC-ON7-04 red (2 sent at nine and 2 at 10:50)
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=1 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), alerts.js (61e8c3daa797) that does not write the day down before it sends: TC-ON7-03 'never twice' red (2 more sent by the run tried again, 2 more an hour west)
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=1 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), alerts.js (33c43c62c935) that does not ask whether the app is open: TC-ON7-05 red (2 sent to an app in front of him)
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=12 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), alerts.js (b30839992f03) at half past seven UTC instead of his own: TC-ON7-01 red (nobody in New York or Kathmandu is told), TC-ON7-06 red (104 of the 105 zones never come up) and every line that needs an alert sent
// CONTROL-RECORD: df7aa516 2026-12-24 total=16 red=12 scope=env:CT_G583_ONLY=fn how=ON7 (batch 18, B6), alerts.js (4d0b745affff) that takes the date from UTC and not from his calendar: TC-ON7-01 red (New York is not told), TC-ON7-02 red (a day that is done IS told, for in UTC it is already tomorrow)
// CONTROL-RECORD: 88087971 2026-12-24 total=9 red=3 scope=env:CT_G583_ONLY=bridge how=ON7 (batch 18, B6), CT_INDEX index.html with the pairs break the-clock-stays-where-it-was (c3fd5ac0bb50): TC-ON7-10 red twice (the clock is still New York's in London; two phones in two zones: -300, 60, 60, 60, 60) and TC-ON7-11 'it stays when a new clock is written' red with it
// CONTROL-RECORD: 88087971 2026-12-24 total=9 red=2 scope=env:CT_G583_ONLY=bridge how=ON7 (batch 18, B6), CT_INDEX THE INDEX.HTML BEFORE (2a575f0b's, e92e5b9d1e63), as B2 found it: with two phones in two zones the second one's clock stays for good (-300, 60, 60, 60, 60); and a clock written a moment later wipes the open app's word (TC-ON7-11)
// CONTROL-RECORD: 88087971 2026-12-24 total=6 red=5 scope=env:CT_G583_ONLY=bridge how=ON7 (batch 18, B6), CT_INDEX index.html with the pairs break the-account-does-not-know-the-kind (5b95b876c710): TC-ON7-09, 10 and 11 red (the page's own code refuses the kind)
// CONTROL-RECORD: c8c84da3 2026-12-24 total=2 red=1 scope=env:CT_G583_ONLY=rule how=ON7 (batch 18, B6), CT_JSX a copy of chess.jsx (eb8a608f93d0) in which something else writes ct_daily too: TC-ON7-22 'one function writes the day' red (2 writes)
// CONTROL-RECORD: c8c84da3 2026-12-24 total=2 red=1 scope=env:CT_G583_ONLY=rule how=ON7 (batch 18, B6), CT_JSX a copy of chess.jsx (1df59bcfc573) in which a round of Look twice no longer counts for the day: TC-ON7-22 'it is written after' red
process.env.TZ='America/New_York';   // his time zone, for the browser the harness starts too: half past seven and midnight are his
const L=require('../lib');const fs=require('fs'),path=require('path'),vm=require('vm'),Module=require('module');
const AC=require('../drive/alerts-cloud'),B=require('../drive/bridge');
const ONLY=(process.env.CT_G583_ONLY||'').split(',').filter(Boolean);const on=k=>!ONLY.length||ONLY.includes(k);
const FN=process.env.CT_FUNCTIONS||path.join(L.ROOT,'functions'),SW=process.env.CT_SW||path.join(L.ROOT,'sw.js'),RULES=process.env.CT_RULES||path.join(L.ROOT,'firestore.rules'),IDX=process.env.CT_INDEX||path.join(L.ROOT,'index.html');
const KEY='GATE-583-STAND-IN-KEY',ME='Gt7RzKw3NqXb5LmVc9YhJs2DfPa8',SAM='Xk29fLmQ0aTzR7vBn3uYw8cHd1Ep',LEE='Qw7ErTy1UiOp2AsDf3GhJk4LzXc5',THIS='TOK-THIS-PHONE',OTHER='TOK-HIS-OTHER-PHONE';
const J=JSON.stringify,MIN=60000,Q=15*MIN,DAY=86400000;const DOC='pushTokens/'+ME;
let AL=null;try{AL=require(path.join(FN,'alerts.js'));}catch(e){L.note('functions/alerts.js did not load: '+e.message);}
const day=(ms)=>new Date(ms).toISOString().slice(0,10);   // the date of a moment shifted by a zone's offset: the date on the calendar there
const hm=(ms,off)=>new Date(ms+off*MIN).toISOString().slice(11,16);
// ════════ a store in memory, as functions/alerts.js asks for it ════════
// docs: {path: document} - pushTokens/{uid} and users/{uid}.ctProgress.ct_daily, the text the phone sent
const mkStore=(docs,o)=>{o=o||{};const S={docs:JSON.parse(J(docs)),sent:[],dropped:[],lim:new Map(),said:{},reads:[],clock:null};
  S.evening=async(off)=>{S.reads.push('evening '+off);return Object.keys(S.docs).filter(p=>/^pushTokens\//.test(p)&&S.docs[p].off===off).map(p=>({uid:p.slice(11),d:S.docs[p]}));};
  S.tokens=async(uid)=>{S.reads.push('tokens '+uid);return S.docs['pushTokens/'+uid]||null;};
  S.streak=async(uid)=>{S.reads.push('streak '+uid);if((o.broken||[]).includes(uid))throw new Error('unavailable');const v=((S.docs['users/'+uid]||{}).ctProgress||{}).ct_daily;return typeof v==='string'?JSON.parse(v):null;};
  S.once=async(k,d)=>{if(S.said[k]===d)return false;S.said[k]=d;return true;};
  S.underLimit=async(key,max)=>{const n=S.lim.get(key)||0;if(n>=max)return false;S.lim.set(key,n+1);return true;};
  S.send=async(tokens,m)=>{const dead=[];for(const t of tokens){if((o.dead||[]).includes(t))dead.push(t);else S.sent.push(Object.assign({at:S.clock,phone:t},m));}return dead;};
  S.drop=async(uid,dead)=>{S.dropped.push({uid,dead});};return S;};
const daily=(date,streak)=>({ctProgress:{ct_daily:J({date,count:1,streak})}});
const phones=(off,o)=>Object.assign({tokens:[THIS,OTHER],move:[],ask:[],streak:[THIS,OTHER],off,at:1},o);
const run=(S,at,late,sw)=>{S.clock=at+(late||20)*1000;return AL.onEvening(S,at,S.clock,sw===undefined?'on':sw);};
const NY=-300,KTM=345;const NOON=Date.UTC(2026,11,24,17,0);   // noon in New York on Thu 24 Dec 2026, a quarter to eleven at night in Kathmandu
const EVE_NY=Date.UTC(2026,11,25,0,30);                        // half past seven in New York that evening
async function fnPart(){const T='fn ';L.say(!!AL&&typeof AL.onEvening==='function',T+'PRECONDITION functions/alerts.js loads and offers onEvening ('+path.relative(L.ROOT,FN)+')');if(!AL||typeof AL.onEvening!=='function')return;
  const two=()=>mkStore({[DOC]:phones(NY),['users/'+ME]:daily('2026-12-23',12),['pushTokens/'+LEE]:phones(KTM,{tokens:['TOK-LEE'],streak:['TOK-LEE']}),['users/'+LEE]:daily('2026-12-24',3)});
  // 01: from noon to noon, a run every quarter of an hour, each 20 s after its quarter
  {const S=two();let runs=0;for(let at=NOON;at<NOON+DAY;at+=Q){await run(S,at);runs++;}
    const his=S.sent.filter(x=>x.data.to===ME),lee=S.sent.filter(x=>x.data.to===LEE);
    L.say(runs===96&&his.length===2&&new Set(his.map(x=>x.phone)).size===2&&his.every(x=>hm(x.at,NY)==='19:30')&&lee.length===1&&hm(lee[0].at,KTM)==='19:30',T+'TC-ON7-01 in '+runs+' runs of a day each of two accounts is told once, at half past seven there: New York at '+[...new Set(his.map(x=>hm(x.at,NY)))].join(' and ')+' on each of his two phones ('+his.length+' sent), Kathmandu at '+lee.map(x=>hm(x.at,KTM)).join(' and ')+' ('+lee.length+')',S.sent.map(x=>[x.phone,new Date(x.at).toISOString()]));
    const m=his[0]||{data:{}};L.say(m.title==='Keep your streak'&&m.body==='Day 12. One puzzle keeps it going.'&&!!lee[0]&&lee[0].body==='Day 3. One puzzle keeps it going.',T+'TC-ON7-01 it says "'+m.title+'" / "'+m.body+'", and to the other account its own number ("'+(lee[0]||{}).body+'")');
    L.say(m.data.kind==='streak'&&m.data.to===ME&&m.tag==='alert-streak'&&m.ttl===90*60,T+'TC-ON7-01 it carries its kind and who it is for, waits under a tag of its own, and is given up at nine: '+m.ttl/60+' minutes after half past seven',{data:m.data,tag:m.tag,ttl:m.ttl});}
  // 02: and a whole day for each of those who get none
  {const none=async(name,docs)=>{const S=mkStore(docs);const why={};for(let at=NOON;at<NOON+DAY;at+=Q){const r=await run(S,at);for(const k in r.why)why[k]=(why[k]||0)+r.why[k];}return {name,sent:S.sent.length,why:J(why),asked:S.reads.filter(x=>!/^evening /.test(x)).length};};
    const u='users/'+ME;const rs=[await none('a day that is done',{[DOC]:phones(NY),[u]:daily('2026-12-24',13)}),await none('a streak of 1',{[DOC]:phones(NY),[u]:daily('2026-12-23',1)}),await none('no day yet',{[DOC]:phones(NY),[u]:{ctProgress:{}}}),
      await none('a streak that ended the day before',{[DOC]:phones(NY),[u]:daily('2026-12-22',12)}),await none('the switch off on every phone',{[DOC]:phones(NY,{streak:[]}),[u]:daily('2026-12-23',12)})];
    L.say(rs.length===5&&rs.every(x=>x.sent===0),T+'TC-ON7-02 none for a day that is done, a streak of 1, no day yet, a streak that has ended, or the switch off ('+rs.map(x=>x.name+': '+x.sent+' '+x.why).join('; ')+')',rs);
    const two2=await none('streak of 2',{[DOC]:phones(NY),[u]:daily('2026-12-23',2)});L.say(two2.sent===2,T+'TC-ON7-02 and a streak of 2, the shortest that counts, is told ('+two2.sent+' sent)');
    const off={tokens:[THIS],move:[THIS],ask:[THIS],streak:[],at:1};const never=await none('never turned on',{[DOC]:off,[u]:daily('2026-12-23',12)});
    L.say(never.sent===0&&never.asked===0,T+'TC-ON7-02 an account with only the other kinds on is not read at all in the whole day ('+never.asked+' reads of it)');}
  // 03
  {const S=mkStore({[DOC]:phones(NY),['users/'+ME]:daily('2026-12-23',12)});const a=await run(S,EVE_NY),b=await run(S,EVE_NY,300);
    S.docs[DOC].off=-360;const c=await run(S,EVE_NY+4*Q);   // he has travelled to Chicago: half past seven comes a second time that evening
    L.say(a.sent===2&&b.sent===0&&b.why.said===1&&c.sent===0&&c.why.said===1&&c.read===1,T+'TC-ON7-03 never twice in one of his days: a run tried again five minutes later sends '+b.sent+', and an hour west of it the second half past seven of the evening sends '+c.sent+' ('+J([a,b,c])+')');
    S.docs[DOC].off=NY;const d=await run(S,EVE_NY+DAY);S.docs['users/'+ME]=daily('2026-12-25',1);const e=await run(S,EVE_NY+2*DAY);S.docs['users/'+ME]=daily('2026-12-26',2);const f=await run(S,EVE_NY+3*DAY);
    L.say(d.sent===0&&d.why.none===1&&e.sent===0&&f.sent===2,T+'TC-ON7-03 the evening after an empty day there is no streak left to keep ('+d.sent+' sent); two days later, with two new days, it is told again ('+f.sent+' sent)',{d,e,f});}
  // 04
  {const late=async(min)=>{const S=mkStore({[DOC]:phones(NY),['users/'+ME]:daily('2026-12-23',12)});const r=await run(S,EVE_NY,min*60);return {min,sent:r.sent,ttl:S.sent.length?S.sent[0].ttl/60:null,why:J(r.why)};};
    const a=await late(5),b=await late(89),c=await late(90),d=await late(200);
    L.say(a.sent===2&&a.ttl===85&&b.sent===2&&b.ttl===1&&c.sent===0&&d.sent===0,T+'TC-ON7-04 a run that starts late says it until 8:59 and is given up at nine ('+a.ttl+' minutes left at 7:35, '+b.ttl+' at 8:59); at nine and at 10:50 nothing is sent ('+c.sent+' and '+d.sent+')',[a,b,c,d]);}
  // 05
  {const seen=async(ago)=>{const S=mkStore({[DOC]:phones(NY,{here:EVE_NY+20000-ago*1000}),['users/'+ME]:daily('2026-12-23',12)});const r=await run(S,EVE_NY);return {sent:r.sent,why:J(r.why)};};
    const a=await seen(70),b=await seen(9*60),c=await seen(11*60),d=await seen(DAY/1000);
    L.say(a.sent===0&&/open/.test(a.why)&&b.sent===0&&c.sent===2&&d.sent===2,T+'TC-ON7-05 nothing for an app that was in front of him a minute ago ('+a.sent+', '+a.why+'); one that said so eleven minutes ago, or yesterday, is told ('+c.sent+', '+d.sent+')',[a,b,c,d]);}
  // 06
  {const zones=[];for(let o=-720;o<=840;o+=15)zones.push(o);const hits=new Map(zones.map(o=>[o,[]]));let other=0;for(let at=NOON;at<NOON+DAY;at+=Q)for(const o of AL.eveningOffsets(at)){if(hits.has(o))hits.get(o).push(hm(at,o));else other++;}
    const bad=[...hits].filter(([,v])=>v.length!==1||v[0]!=='19:30');L.say(zones.length===105&&other===0&&bad.length===0,T+'TC-ON7-06 each of the '+zones.length+' quarter-hours from 12 hours behind UTC to 14 ahead comes up in one run a day, at 19:30 there ('+bad.length+' do not, '+other+' that are no zone)',bad.slice(0,4));}
  // 07
  {const base={[DOC]:phones(NY),['users/'+ME]:daily('2026-12-23',12),['pushTokens/'+LEE]:phones(NY,{tokens:['TOK-LEE'],streak:['TOK-LEE']}),['users/'+LEE]:daily('2026-12-23',5)};
    const S=mkStore(base);const r=[];for(const v of ['off','',null])r.push(await run(S,EVE_NY,20,v));
    L.say(r.every(x=>x.sent===0&&x.read===0)&&S.reads.length===0&&S.sent.length===0,T+'TC-ON7-07 with the parameter off or empty nothing is asked and nothing is sent ('+S.reads.length+' reads)');
    const S2=mkStore(base,{broken:[ME]});const r2=await run(S2,EVE_NY);L.say(r2.read===2&&r2.sent===1&&r2.why.error===1&&S2.sent[0].phone==='TOK-LEE',T+'TC-ON7-07 an account that cannot be read does not stop the next one ('+J(r2)+')');
    const S3=mkStore(base);S3.lim.set(ME+'_alerts',AL.PER_DAY);const r3=await run(S3,EVE_NY);L.say(r3.sent===1&&r3.why.cap===1,T+'TC-ON7-07 it counts under the account\'s cap of '+AL.PER_DAY+' alerts a day like every other kind ('+J(r3)+')');
    const S4=mkStore(base,{dead:[OTHER]});const r4=await run(S4,EVE_NY);L.say(r4.sent===2&&J(S4.dropped)===J([{uid:ME,dead:[OTHER]}])&&S4.sent.some(x=>x.phone===THIS),T+'TC-ON7-07 a phone the push service refuses comes off the account, and the other one is told ('+J(S4.dropped)+')');}
}
// ════════ x: functions/index.js, its wiring ════════
// the admin SDK over documents in memory: collection().doc().get, where().get, getAll with a field mask, a transaction, and a push service
function adminOver(docs,o){const asked=[],msgs=[];const id=(p)=>p.split('/').pop();const snap=(p,d)=>({id:id(p),exists:d!==undefined,data:()=>d===undefined?undefined:JSON.parse(J(d))});
  const put=(p,v,opt)=>{const base=opt&&opt.merge?Object.assign({},docs[p]):{};for(const k in v){if(v[k]&&v[k].__gone)delete base[k];else base[k]=v[k];}docs[p]=base;asked.push('write '+p);};
  const ref=(p)=>({path:p,get:async()=>{asked.push('read '+p);return snap(p,docs[p]);}});
  const mask=(d,f)=>{const out={};for(const k of f){const w=k.split('.');let x=d;for(const y of w)x=x==null?undefined:x[y];if(x===undefined)continue;let to=out;w.forEach((y,i)=>{if(i===w.length-1)to[y]=x;else to=to[y]=to[y]||{};});}return out;};
  const db={collection:(c)=>({doc:(n)=>ref(c+'/'+n),where:(f,op,v)=>({get:async()=>{asked.push('ask '+c+' '+f+' '+op+' '+v);const ds=Object.keys(docs).filter(p=>p.startsWith(c+'/')&&docs[p][f]===v).map(p=>snap(p,docs[p]));return {docs:ds,empty:!ds.length};}})}),doc:ref,
    getAll:async(...a)=>{const opt=a[a.length-1]&&a[a.length-1].path?null:a.pop();asked.push('read '+a.map(r=>r.path).join(',')+(opt&&opt.fieldMask?' only '+opt.fieldMask.join(','):' whole'));return a.map(r=>snap(r.path,docs[r.path]===undefined?undefined:(opt&&opt.fieldMask?mask(docs[r.path],opt.fieldMask):docs[r.path])));},
    runTransaction:async(f)=>{const w=[];const out=await f({get:async(r)=>{asked.push('read '+r.path);return snap(r.path,docs[r.path]);},set:(r,v,opt)=>w.push([r.path,v,opt])});w.forEach(x=>put(...x));return out;}};
  const firestore=()=>{o.touched++;return db;};firestore.FieldValue={delete:()=>({__gone:1})};
  return {asked,msgs,sdk:{apps:[1],initializeApp(){},firestore,messaging:()=>({sendEachForMulticast:async(m)=>{o.touched++;msgs.push(m);return {responses:m.tokens.map(t=>o.dead===t?{success:false,error:{code:'messaging/registration-token-not-registered'}}:{success:true})};}})}};}
function loadIndex(admin,value){const orig=Module._load;const defs={},logs=[];
  Module._load=function(r,...a){if(r.startsWith('firebase-functions'))return {onRequest:(o,f)=>f,onCall:(o,f)=>({opts:o,fn:f}),onDocumentWritten:(o,f)=>({opts:o,fn:f,trigger:'written'}),onSchedule:(o,f)=>({opts:o,fn:f,trigger:'schedule'}),HttpsError:class extends Error{constructor(c,m){super(m);this.code=c;}},
      defineSecret:()=>({value:()=>'test-key'}),defineString:(n,o)=>{defs[n]=o;return {value:()=>n==='ALERTS'&&value!==undefined?value:(o&&o.default)};},info:(...a)=>logs.push(a),warn:(...a)=>logs.push(['WARN'].concat(a)),error(){}};
    if(r==='firebase-admin')return admin;return orig.call(this,r,...a);};
  try{const p=path.join(FN,'index.js');delete require.cache[require.resolve(p)];return {ex:require(p),defs,logs};}catch(e){L.note('functions/index.js did not load: '+e.message);return {ex:{},defs,logs};}finally{Module._load=orig;}}
const nowIs=async(ms,f)=>{const n=Date.now;Date.now=()=>ms;try{return await f();}finally{Date.now=n;}};
async function indexPart(){const T='x ';const evening={scheduleTime:new Date(EVE_NY).toISOString()};
  const off={touched:0},A0=adminOver({[DOC]:phones(NY),['users/'+ME]:daily('2026-12-23',12)},off);const X0=loadIndex(A0.sdk),s=X0.ex.alertStreak;
  L.say(!!s&&s.trigger==='schedule'&&s.opts.schedule==='*/15 * * * *'&&s.opts.region==='us-central1'&&s.opts.maxInstances===1&&s.opts.retryCount===0,T+'TC-ON7-08 functions/index.js exports alertStreak, every quarter of an hour, one at a time and never tried again',s&&s.opts);
  let threw=null;try{if(s)await nowIs(EVE_NY+20000,()=>s.fn(evening));}catch(e){threw=e.message;}
  L.say(!!s&&threw===null&&off.touched===0&&A0.msgs.length===0,T+'TC-ON7-08 with ALERTS at its own default (\''+(X0.defs.ALERTS||{}).default+'\') it returns before touching the cloud ('+off.touched+' touches'+(threw?', threw '+threw:'')+')');
  const o={touched:0,dead:OTHER};const docs={[DOC]:phones(NY),['users/'+ME]:Object.assign({email:'x',pz:{a:1}},{ctProgress:Object.assign({ct_pasted:'[...]'},daily('2026-12-23',12).ctProgress)}),['pushTokens/'+SAM]:phones(0,{tokens:['TOK-SAM'],streak:['TOK-SAM']}),['users/'+SAM]:daily('2026-12-23',9)};
  const A=adminOver(docs,o),X=loadIndex(A.sdk,'on'),f=X.ex.alertStreak;try{if(f){await nowIs(EVE_NY+20000,()=>f.fn(evening));}}catch(e){threw=e.message;}
  const m=A.msgs[0]||{},first=A.asked.slice();
  L.say(!!f&&threw===null&&A.msgs.length===1&&J(m.tokens)===J([THIS,OTHER])&&!!m.notification&&m.notification.title==='Keep your streak'&&m.notification.body==='Day 12. One puzzle keeps it going.'&&m.data.kind==='streak'&&m.webpush.headers.TTL==='5400'&&m.webpush.headers.Topic==='alert-streak',T+'TC-ON7-08 switched on, at half past seven in New York it sends that account one message for its two phones, given up at nine ('+J(m.notification)+', '+J((m.webpush||{}).headers)+')',{threw,logs:X.logs});
  L.say(first.filter(x=>/^ask /.test(x)).every(x=>/^ask pushTokens off == -?\d+$/.test(x))&&first.includes('ask pushTokens off == -300')&&first.includes('read users/'+ME+' only ctProgress.ct_daily')&&!first.some(x=>x.includes(SAM))&&!first.some(x=>/users\/.* whole/.test(x)),T+'TC-ON7-08 it asked for the accounts whose clock reads half past seven, and one value of that account\'s progress; the account in another zone was not read ('+first.filter(x=>/^ask|only/.test(x)).join('; ')+')',first);
  L.say(J(docs[DOC].tokens)===J([THIS])&&J(docs[DOC].streak)===J([THIS])&&docs[DOC].off===NY,T+'TC-ON7-08 the phone the push service refused is off every list, and the clock stays for the one that is left ('+J(docs[DOC])+')');
  if(f){await nowIs(EVE_NY+200000,()=>f.fn(evening));}
  L.say(A.msgs.length===1&&!!docs['_limits/'+ME+'_streak']&&docs['_limits/'+ME+'_streak'].day==='2026-12-24',T+'TC-ON7-08 the same quarter run again sends nothing more: the day is written down before the alert goes out ('+J(docs['_limits/'+ME+'_streak'])+')');
  // the last phone goes: nobody is left to ask about
  o.dead=THIS;docs[DOC].here=1;docs['users/'+ME]=daily('2026-12-24',13);if(f)await nowIs(EVE_NY+DAY+20000,()=>f.fn({scheduleTime:new Date(EVE_NY+DAY).toISOString()}));
  L.say(A.msgs.length===2&&J(docs[DOC].streak)===J([])&&!('off' in docs[DOC])&&!('here' in docs[DOC]),T+'TC-ON7-08 when the last phone is refused its clock and the open app\'s word go too, so the evening run has nothing to ask of that account ('+J(docs[DOC])+')');}
// ════════ rules, and the same rules applied to what the bridge writes ════════
const strip=(s)=>s.replace(/\/\/[^\n]*/g,'');
function rulesPart(){const T='rules ';const fr=strip(fs.readFileSync(RULES,'utf8')).replace(/\s+/g,' ');const i=fr.indexOf('match /pushTokens/{uid} {'),e=fr.indexOf('allow delete',i);const b=i<0?'':fr.slice(i,fr.indexOf(';',e)+1);
  const cu=(b.match(/allow create, update: if ([^;]*);/)||[])[1]||'';
  L.say(cu.startsWith('signedIn() && me() == uid && ')&&/hasOnly\(\['tokens', 'move', 'ask', 'streak', 'note', 'off', 'here', 'at'\]\)/.test(cu)&&/tokenList\('streak'\)/.test(cu),T+'TC-ON7-12 the owner alone writes the third list, held to at most 10 phones like the other two'/* HM27 (batch 18, B48; jobs/his-list-of-the-players-notes-2026-12-24) added the key note, the kind of his own account */);
  L.say(/\(!\('off' in request\.resource\.data\) \|\| \(request\.resource\.data\.off is int && request\.resource\.data\.off >= -720 && request\.resource\.data\.off <= 840\)\)/.test(cu)&&/\(!\('here' in request\.resource\.data\) \|\| request\.resource\.data\.here is number\)/.test(cu),T+'TC-ON7-12 the clock is a whole number of minutes from 12 hours behind UTC to 14 ahead, and the open app\'s word a time',cu);}
const RULE=(op,p,cur,next,who)=>{if(!p.startsWith('pushTokens/'))return true;if(p!=='pushTokens/'+who)return false;if(op==='get'||op==='delete')return true;
  const lists=(k)=>!(k in next)||(Array.isArray(next[k])&&next[k].length<=10);return Object.keys(next).every(k=>['tokens','move','ask','streak','off','here','at'].includes(k))&&Array.isArray(next.tokens)&&next.tokens.length<=10&&lists('move')&&lists('ask')&&lists('streak')
    &&(!('off' in next)||(Number.isInteger(next.off)&&next.off>=-720&&next.off<=840))&&(!('here' in next)||typeof next.here==='number');};
// ════════ bridge: index.html's own code in Node ════════
async function bridgePart(){const T='bridge ';const cloud=(d)=>B.store(d||{},{rules:RULE});const phone=async(S,tok,zone,o)=>{const P=await B.phone(S,{uid:ME,name:'Kunal Board'},Object.assign({push:{tok},key:KEY,index:IDX},o));return P.zone(zone);};const doc=(S)=>S.dump()[DOC]||{};const writes=(S)=>S.log.filter(x=>x.path===DOC).length;
  const part=async(id,f)=>{try{await f();}catch(e){L.say(false,T+id+' the page\'s own code threw: '+(e&&e.message||e));}};   // the next part is still read
  await part('TC-ON7-09',async()=>{const S=cloud({[DOC]:{tokens:[OTHER],move:[OTHER],ask:[],at:1}});const P=await phone(S,THIS,NY);let r=null,no=null;try{r=await P.C.alertsSet('streak',true);}catch(e){no=e.message;}const d=doc(S);
    L.say(!!r&&r.streak===true&&r.move===false&&J(d.streak)===J([THIS])&&J(d.tokens)===J([THIS,OTHER])&&d.off===NY&&writes(S)===1&&!!S.log[0].tx&&S.denied.length===0,T+'TC-ON7-09 turned on, this phone is under the streak and nothing else, with its clock ('+d.off+' minutes from UTC), in one transaction inside the rules ('+J(d)+(no?', refused: '+no:'')+')',{r,denied:S.denied});
    L.say(J(d.move)===J([OTHER])&&J(d.ask)===J([]),T+'TC-ON7-09 his other phone keeps its own switches (moves '+J(d.move)+', challenges '+J(d.ask)+')');
    const P2=await phone(S,OTHER,NY,{ls:{ct_alerts:J({uid:ME,tok:OTHER,on:{move:true,ask:false,streak:false},chk:Date.now()})}});await P2.C.alertsSet('streak',true);const both=doc(S);const r0=await P.C.alertsSet('streak',false);const one=doc(S);await P2.C.alertsSet('streak',false);const none=doc(S);
    L.say(both.streak.length===2&&r0.streak===false&&J(one.streak)===J([OTHER])&&one.off===NY&&J(none.streak)===J([])&&!('off' in none)&&J(none.move)===J([OTHER]),T+'TC-ON7-09 off again it is out of that list only, and the clock goes with the last phone that had it on ('+J([both.streak,one.streak,none.streak])+', clock '+J([both.off,one.off,none.off===undefined?'none':none.off])+')');});
  await part('TC-ON7-10',async()=>{const S=cloud();const P=await phone(S,THIS,NY);await P.C.alertsSet('streak',true);const n0=writes(S);await P.C.alertsFresh();const n1=writes(S);P.zone(0);await P.C.alertsFresh();const d=doc(S),n2=writes(S);await P.C.alertsFresh();const n3=writes(S);
    L.say(n1===n0&&d.off===0&&J(d.streak)===J([THIS])&&n2===n0+1&&n3===n2,T+'TC-ON7-10 opened again under the same clock it writes nothing; in London it writes the new clock at once, once ('+NY+' to '+d.off+'; writes '+[n0,n1,n2,n3].join(', ')+')');
    const P2=await phone(S,OTHER,KTM);await P2.C.alertsSet('move',true);const e=doc(S);L.say(typeof d.off==='number'&&e.off===d.off&&J(e.move)===J([OTHER])&&J(e.streak)===J([THIS]),T+'TC-ON7-10 another phone of his, in Kathmandu, turning another kind on leaves the clock of the phone that has the streak on ('+d.off+', then '+e.off+')',e);});
  // two phones in two zones, both with the switch on: the clock that counts is the one of the phone he opened last [found by B2, batch 18]
  await part('TC-ON7-10',async()=>{const S=cloud();const A=await phone(S,THIS,NY),C=await phone(S,OTHER,60);const o=[];const see=()=>{o.push(doc(S).off);};await A.C.alertsSet('streak',true);see();await C.C.alertsSet('streak',true);see();await A.C.alertsFresh();see();await C.C.alertsFresh();see();
    await C.C.alertsSet('streak',false);await A.C.alertsFresh();see();const n=writes(S);await A.C.alertsFresh();await A.C.alertsFresh();
    L.say(J(o)===J([NY,60,NY,60,NY])&&writes(S)===n&&J(doc(S).streak)===J([THIS]),T+'TC-ON7-10 with the switch on at two phones in two time zones the clock is the one of the phone he opened last, and when one turns it off the other puts its own back at its next opening ('+o.join(', ')+'; '+(writes(S)-n)+' writes after that)',doc(S));});
  await part('TC-ON7-11',async()=>{const S=cloud();const P=await phone(S,THIS,NY);const no=await P.C.alertsHere();const w0=writes(S);await P.C.alertsSet('move',true);const no2=await P.C.alertsHere();const w1=writes(S);await P.C.alertsSet('streak',true);const at=EVE_NY-30000;P.at(at);const yes=await P.C.alertsHere();const d=doc(S);
    L.say(no===false&&no2===false&&w0===0&&w1===1&&yes===true&&d.here===at&&d.off===NY&&J(d.streak)===J([THIS]),T+'TC-ON7-11 the open app\'s word is written by a phone that has this switch on and by no other, as a time beside the rest ('+J([no,no2,yes])+', '+(d.here===at?'7:29:30pm':d.here)+')',d);
    P.zone(60);await P.C.alertsFresh();const f=doc(S);L.say(f.off===60&&f.here===at,T+'TC-ON7-11 and it stays when a new clock is written a moment later: he has just opened the app after a flight, and is looking at it (clock '+f.off+', word '+(f.here===at?'kept':f.here)+')',f);
    P.at(null);await P.C.signOut();await B.settle();const z=doc(S);L.say(J(z.tokens)===J([])&&J(z.streak)===J([])&&!('off' in z)&&!('here' in z)&&P.msg.deleted===1,T+'TC-ON7-11 a sign-out takes this phone and its clock out, and the push service is told to forget it ('+J(z)+')');});
}
// ════════ rule: the app's source, one rule for a day that is done ════════
function rulePart(){const T='rule ';const src=fs.readFileSync(process.env.CT_JSX||path.join(L.ROOT,'chess.jsx'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
  const body=(/const bumpDaily=\(kind,id,how\)=>\{[\s\S]*?\n  const /.exec(src)||[''])[0],t3=(/const today3=\(\)=>\{[\s\S]*?\n  const /.exec(src)||[''])[0];
  const writes=(src.match(/setItem\('ct_daily',/g)||[]).length,marks=(src.match(/\bmarkDaily3\(/g)||[]).length;const calls=[...src.matchAll(/\bbumpDaily\('(\w+)'(?:,([^,)]{0,24}))?/g)].map(m=>m[1]+(m[2]?' '+m[2].trim():''));
  L.say(writes===1&&/setItem\('ct_daily',/.test(body)&&marks===1&&/markDaily3\(kind,id,how\)/.test(body),T+'TC-ON7-22 one function writes the day (ct_daily, what the evening run reads) and Home\'s three dots with it ('+writes+' write, '+marks+' mark, both in bumpDaily)');
  L.say(/daily\.date===dstr\(now\)\|\|daily\.date===dstr\(y\)/.test(t3)&&/streak:stands\?\(daily\.streak\|\|0\):0/.test(t3)&&calls.filter(x=>/^lesson/.test(x)).length>=2&&calls.filter(x=>/^puz/.test(x)).length>=6,T+'TC-ON7-22 Home shows that value\'s number while its day is today or yesterday, and it is written after a lesson, a puzzle, an online puzzle, a line of In your head, a round of Look twice and a turn of Strategy ('+calls.join('; ')+')');}
// ════════ sw: the worker in a vm ════════
function worker(ownerText){const kept=new Map(ownerText==null?[]:[['./__alerts-owner',ownerText]]),shown=[],opened=[],told=[],lis={};let front=0,windows=[];
  const cache={match:async(k)=>{const v=kept.get(String(k&&k.url||k));return v==null?undefined:new Response(v);},put:async(k,r)=>{kept.set(String(k&&k.url||k),await r.text());},delete:async()=>true,keys:async()=>[],addAll:async()=>{}};
  const self={location:new URL('https://example.test/chess-trainer/sw.js'),addEventListener:(t,f)=>{lis[t]=f;},skipWaiting(){},registration:{showNotification:async(title,o)=>{shown.push(Object.assign({title,gone:false},o));},getNotifications:async(f)=>shown.filter(n=>!n.gone&&(!f||!f.tag||n.tag===f.tag)).map(n=>({tag:n.tag,close:()=>{n.gone=true;}})),
    pushManager:{getSubscription:async()=>({unsubscribe:async()=>true})}},clients:{claim(){},matchAll:async()=>windows,openWindow:async(u)=>{opened.push(u);}}};
  vm.runInNewContext(fs.readFileSync(SW,'utf8'),{self,caches:{open:async()=>cache,keys:async()=>[],delete:async()=>true,match:async()=>undefined,has:async()=>true},fetch:async()=>{throw new TypeError('no network');},URL,Promise,Response,setTimeout,clearTimeout,console});
  const fire=async(t,e)=>{const p=[];lis[t](Object.assign({waitUntil:(x)=>p.push(x)},e));await Promise.all(p);};
  return {shown,opened,told,get front(){return front;},waiting:()=>shown.filter(n=>!n.gone),push:(p)=>fire('push',{data:{json:()=>p}}),tap:(n)=>fire('notificationclick',{notification:{close:()=>{n.gone=true;},data:n.data}}),window:()=>{windows.push({focus:async()=>{front++;},postMessage:(m)=>told.push(m)});}};}
const EVENING_PUSH={notification:{title:'Keep your streak',body:'Day 12. One puzzle keeps it going.'},data:{kind:'streak',to:ME}},MOVE_PUSH={notification:{title:'Your move',body:'Sam played 14...Nf6. You have 3 days left.'},data:{kind:'move',code:'DAYS3',to:ME}};
async function swPart(){const T='sw ';const w=worker(ME);await w.push(MOVE_PUSH);await w.push(EVENING_PUSH);const n=w.waiting().find(x=>x.title==='Keep your streak')||{};
  L.say(w.waiting().length===2&&n.body==='Day 12. One puzzle keeps it going.'&&n.tag==='alert-streak',T+'TC-ON7-13 it is shown with its words, beside the alert of a game that waits ('+w.waiting().map(x=>x.tag).join(', ')+')',n);
  if(n.title)await w.tap(n);const o=worker(ME);o.window();await o.push(EVENING_PUSH);if(o.shown[0])await o.tap(o.shown[0]);
  L.say(J(w.opened)===J(['./'])&&w.told.length===0&&o.opened.length===0&&o.front===1&&J(o.told)===J([{kind:'alert',open:'streak',code:''}]),T+'TC-ON7-13 a tap with the app closed opens its front page ('+w.opened.join(',')+'); with the app open it is told and brought to the front ('+J(o.told)+')');
  const g=worker('');await g.push(EVENING_PUSH);L.say(g.shown.length===1&&!/streak|Day 12/i.test(g.shown[0].title+' '+(g.shown[0].body||'')),T+'TC-ON7-13 signed out here, nobody\'s streak is told ("'+(g.shown[0]||{}).title+'")');}
// ════════ the app ════════
const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();
const until=async(b,fn,ms)=>{const t0=Date.now();let v=await fn();while(!v&&Date.now()-t0<(ms||10000)){await b.settle(250);v=await fn();}return v;};
const local=(d)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const ago=(n)=>{const d=new Date();d.setDate(d.getDate()-n);return local(d);};
const zoneNow=()=>-new Date().getTimezoneOffset();   // New York's distance from UTC today: the machine's own, by TZ above
const dayStore=(n,streak)=>({ct_daily:{date:ago(n),count:1,streak},ct_daily3:{date:ago(n),lesson:0,puz:1},ct_coachfree:'0',ct_streak_dismiss:ago(0)});
const ON_HERE=()=>({ct_alerts:{uid:ME,tok:THIS,on:{move:false,ask:false,streak:true},chk:Date.now(),off:zoneNow()}});
const SEED_ON=()=>({[DOC]:{tokens:[THIS,OTHER],move:[OTHER],ask:[],streak:[THIS],off:zoneNow(),at:1}});
// at: the time on the page's clock when it opens, today
async function launch(geo,name,o){o=o||{};const at=o.at||[12,0,0];const t=new Date();t.setHours(at[0],at[1],at[2]||0,0);
  const b=await L.launch({geo,name,store:Object.assign({ct_owner:ME,gate583_clock:String(t.getTime()-Date.now())},o.flag===false?{}:{ct_alertson:'1'},o.store||{})});
  await AC.route(b,{uid:ME,name:'Kunal Board',seed:o.seed||{},tok:THIS});const html=fs.readFileSync(IDX,'utf8').replace("const CT_VAPID_KEY='';",()=>"const CT_VAPID_KEY='"+KEY+"';");
  await b.ctx.route(u=>/\/index\.html$/.test(u.pathname),r=>r.fulfill({status:200,contentType:'text/html',body:html}));
  await b.ctx.addInitScript((state)=>{let off=0;try{off=+localStorage.getItem('gate583_clock')||0;}catch(e){}const D=window.Date;const N=function(...a){return a.length?new D(...a):new D(D.now()+off);};N.now=()=>D.now()+off;N.parse=D.parse;N.UTC=D.UTC;N.prototype=D.prototype;window.Date=N;
    const P=window.__perm={state,asks:0,inTap:null};let tap=false;window.addEventListener('click',()=>{tap=true;setTimeout(()=>{tap=false;},0);},true);const F=function(){};Object.defineProperty(F,'permission',{get(){return P.state;}});F.requestPermission=function(){P.asks++;P.inTap=tap;P.state='granted';return Promise.resolve('granted');};
    try{Object.defineProperty(window,'Notification',{configurable:true,writable:true,value:F});}catch(e){}},o.perm||'granted');
  await b.open(o.path);return b;}
const signedIn=(b)=>until(b,()=>b.page.evaluate(()=>!!(window.CTCloud&&window.CTCloud.user&&window.CTCloud.user.uid)),15000);
const tell=(b,d)=>b.page.evaluate((d)=>{navigator.serviceWorker.dispatchEvent(new MessageEvent('message',{data:d}));},d);const STREAK={kind:'alert',open:'streak',code:''};
// Home's Today card (found by its words) and whether it is what a finger would touch; the words on the screen; a mark that a reload loses
const HOME=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const e=[...document.querySelectorAll('button')].find(x=>/\bToday \d of 3\b/.test(norm(x.innerText))&&/streak/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);
  let top=false;if(e){const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,Math.min(innerHeight-2,q.top+q.height/2));top=!!h&&(e===h||e.contains(h));}
  return {card:e?norm(e.innerText):null,top,mark:window.__g583||0,words:norm(document.body.innerText),clock:Date.now(),kept:localStorage.getItem('ct_keptgame'),game:/Game in progress,/.test(document.body.innerText||'')};});
const mark=(b)=>b.page.evaluate(()=>{window.__g583=1;});
const press=async(b,src,wait)=>{const h=await b.page.evaluate(src=>{const re=new RegExp(src,'u');const el=[...document.querySelectorAll('button')].filter(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1).pop();if(!el)return null;el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},src);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||700);return true;};
const ROW='Keep your streak',SUB='One in the evening, if today is empty';
// the Alerts page's switches, by their words; menu: the way there, by the menu's own button
const SWITCHES=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();return [...document.querySelectorAll('[role="switch"]')].filter(e=>e.getBoundingClientRect().width>1).map(e=>{const q=e.getBoundingClientRect();
  return {words:[...e.querySelectorAll('span')].filter(x=>x.children.length===0&&norm(x.textContent)).map(x=>norm(x.textContent)),on:e.getAttribute('aria-checked'),x:q.left+q.width/2,y:q.top+q.height/2};});});
const M=require('../drive/menu');
const toMenu=async(b)=>{await b.home();await M.tapHeaderMenu(b);return until(b,()=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="menu-sheet"]');return !!s&&/Sign out/.test(s.innerText||'');}),12000);};
const row=async(b)=>(await SWITCHES(b)).find(x=>x.words[0]===ROW)||null;
const tapRow=async(b,want)=>{const r=await row(b);if(!r)return null;await b.page.mouse.click(r.x,r.y);await b.settle(300);return until(b,async()=>{const x=await row(b);return x&&x.on===want?x:null;});};
const tokWrites=(st)=>st.log.filter(x=>x.path===DOC);
const errors=(b,P)=>{const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P+'TC-ON7-20 zero app errors ('+bad.length+')',bad.slice(0,2));};
async function pagePart(geo){const P=geo+' ';const z=zoneNow();const b=await launch(geo,'g583-page-'+geo,{perm:'default',seed:{[DOC]:{tokens:[OTHER],move:[OTHER],ask:[],streak:[],at:1}}});
  const menu=await toMenu(b);L.say(!!menu,P+'PRECONDITION signed in on the stand-in, the menu is open');
  if(menu&&await press(b,'^Alerts$')){const s=await SWITCHES(b),r=s[2]||{words:[]};
    L.say(s.length===3&&r.words[0]===ROW&&r.words[1]===SUB&&r.on==='false',P+'TC-ON7-15 the page\'s third row is his picture\'s, and off: "'+r.words.join('" / "')+'" ('+r.on+')',s.map(x=>x.words));
    const up=await tapRow(b,'true');const st=await AC.store(b),d=st.docs[DOC]||{},w=tokWrites(st),pm=await b.page.evaluate(()=>window.__perm&&{asks:window.__perm.asks,inTap:window.__perm.inTap});
    L.say(!!up&&!!pm&&pm.asks===1&&pm.inTap===true&&(await SWITCHES(b)).slice(0,2).every(x=>x.on==='false'),P+'TC-ON7-15 one tap turns it on and nothing else, and asks the phone once, inside the tap ('+J(pm)+')');
    L.say(J(d.streak)===J([THIS])&&J(d.move)===J([OTHER])&&d.off===z&&w.length===1&&w[0].tx!=null&&st.denied.length===0,P+'TC-ON7-15 the account has this phone under the streak only, with its clock ('+d.off+' minutes from UTC), written once in one transaction ('+J(d)+')',st.denied);
    const dn=await tapRow(b,'false');const e=(await AC.store(b)).docs[DOC]||{};
    L.say(!!dn&&J(e.streak)===J([])&&!('off' in e)&&J(e.move)===J([OTHER]),P+'TC-ON7-15 turned off again, this phone and the clock are gone from it and his other phone\'s switch is as it was ('+J(e)+')');}
  else L.say(false,P+'TC-ON7-15 the menu has no Alerts');
  errors(b,P);await b.close();}
// the evening run over what the page's own cloud holds, at half past seven of the page's day
async function evening(docs){const t=new Date();t.setHours(19,30,0,0);const S=mkStore(docs);const r=AL&&AL.onEvening?await run(S,t.getTime()):{sent:0,why:{}};return {r,m:S.sent[0]||null};}
const nOf=(s,re)=>{const m=re.exec(s||'');return m?+m[1]:null;};
async function appPart(){const P='kunal761 ';
  // 16 + 17: twelve days, today empty, the app opened six seconds before 7:29
  {const b=await launch('kunal761','g583-evening',{at:[19,28,54],store:Object.assign(dayStore(1,12),ON_HERE()),seed:SEED_ON()});const si=await signedIn(b);const h=await HOME(b);const n=nOf(h.card,/(\d+)-day streak/);
    L.say(!!si&&n===12&&/Today 0 of 3/.test(h.card||''),P+'PRECONDITION signed in, twelve days with today empty: Home says "'+(h.card||'').slice(0,32)+'"');
    const here=await until(b,async()=>{const d=(await AC.store(b)).docs[DOC]||{};return typeof d.here==='number'?d.here:null;},14000);const s=here?new Date(here):null,secs=s?(s.getHours()*60+s.getMinutes())*60+s.getSeconds():null;
    L.say(secs!==null&&secs>=(19*60+29)*60&&secs<(19*60+36)*60,P+'TC-ON7-16 towards half past seven the app in front of him says so, at '+(s?[s.getHours(),s.getMinutes(),s.getSeconds()].map(x=>String(x).padStart(2,'0')).join(':'):'no time')+' on the page\'s clock');
    await b.settle(1500);const st=await AC.store(b);L.say(tokWrites(st).length===1&&tokWrites(st)[0].op==='update'&&st.denied.length===0,P+'TC-ON7-16 once, inside the rules ('+tokWrites(st).length+' write of the account\'s document, '+st.denied.length+' refused)',tokWrites(st));
    // 17: what the app itself sent of the day, through the function
    const sent=await until(b,async()=>{const d=(await AC.store(b)).docs;const v=((d['users/'+ME]||{}).ctProgress||{}).ct_daily;return typeof v==='string'?d:null;},15000);
    const open=sent?await evening(sent):{r:{},m:null};const closed=sent?await (async()=>{const d=JSON.parse(J(sent));delete d[DOC].here;return evening(d);})():{r:{},m:null};const said=closed.m?nOf(closed.m.body,/^Day (\d+)\. /):null;
    L.say(!!sent&&open.r.sent===0&&!!open.r.why&&open.r.why.open===1,P+'TC-ON7-17 with that word in the account the evening run sends nothing: he is looking at it ('+J(open.r)+')');
    L.say(!!closed.m&&closed.r.sent===1&&said===n&&n===12,P+'TC-ON7-17 with the app closed it says "'+(closed.m?closed.m.body:'nothing')+'", made from what the app sent, and Home says "'+n+'-day streak": the same number ('+said+' and '+n+')',{daily:sent&&sent['users/'+ME].ctProgress.ct_daily,r:closed.r});
    // a puzzle today, solved on the board: the day is done
    const Z=require('../drive/puzzles');let h2=null;await mark(b);try{await Z.startTraining(b);await Z.toPz(b,'g0');await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1200);
      /* back by the board's own arrow first: a puzzle's board has no tab bar, and b.home() starts the app AGAIN where it finds none. The stand-in cloud lives in the page, so a page started again has a new one, without
         his account: the app then reads a deleted account, signs him out and sends nothing. This line was red on that in the final round of batch 18, on a healthy app */
      for(let i=0;i<4&&!await b.tabBarVisible();i++)await b.tapCt('pz-back',600).catch(()=>{});await b.home();await b.settle(400);h2=await HOME(b);}catch(e){L.note(P+'the puzzle: '+String(e.message||e).slice(0,160));}
    const now=await until(b,async()=>{const d=(await AC.store(b)).docs;const v=((d['users/'+ME]||{}).ctProgress||{}).ct_daily;return typeof v==='string'&&JSON.parse(v).date===ago(0)?d:null;},20000);const after=now?await (async()=>{const d=JSON.parse(J(now));delete d[DOC].here;return evening(d);})():{r:{},m:null};
    L.say(!!h2&&h2.mark===1&&nOf(h2.card,/(\d+)-day streak/)===13&&!!now&&after.r.sent===0&&after.r.why.done===1,P+'TC-ON7-17 after one puzzle today Home says "'+(h2&&h2.card||'').slice(0,18)+'" and the evening run sends nothing: today is not empty ('+(now?J(after.r):'the account never heard of it')+(h2&&h2.mark===1?'':', and the page was started again on the way')+')');
    // 21: how soon the account knew: the first backup that has today in it, by the page's own clock, against the time the app gave the change
    const has=(x)=>{try{return JSON.parse(x.data.ctProgress.ct_daily).date===ago(0);}catch(e){return false;}};const f=(await AC.store(b)).log.find(x=>x.path==='users/'+ME&&has(x));let ms=null;try{ms=f.data.updatedAt-JSON.parse(f.data.ctProgress.ct_syncmeta).t.ct_daily;}catch(e){}
    L.say(ms!==null&&ms>=0&&ms<2000,P+'TC-ON7-21 the first practice of a day is in the account at once, not with the backup 2.5 seconds later: an app closed on the heels of a puzzle brings no alert that evening ('+(ms===null?'never sent':ms+' ms after it')+')');
    errors(b,P);await b.close();}
  // 16: and when it says nothing. The clock is past 7:29 at the start, so a word would come as soon as he is signed in
  const quiet=async(name,o)=>{const b=await launch('kunal761','g583-quiet-'+name,o);const si=await signedIn(b);await b.settle(3000);const st=await AC.store(b),h=await HOME(b);await b.close();return {si:!!si,here:tokWrites(st).length,home:!!h.card,at:new Date(h.clock).toTimeString().slice(0,5)};};
  {const noon=await quiet('noon',{at:[12,0,0],store:Object.assign(dayStore(1,12),ON_HERE()),seed:SEED_ON()}),done=await quiet('done',{at:[19,30,0],store:Object.assign(dayStore(0,12),ON_HERE()),seed:SEED_ON()}),
      off=await quiet('off',{at:[19,30,0],store:dayStore(1,12),seed:{[DOC]:{tokens:[OTHER],move:[],ask:[],streak:[OTHER],off:zoneNow(),at:1}}}),flag=await quiet('flag',{flag:false,at:[19,30,0],store:Object.assign(dayStore(1,12),ON_HERE()),seed:SEED_ON()});
    L.say([noon,done,off].every(x=>x.si&&x.home&&x.here===0),P+'TC-ON7-16 it says nothing at noon, nothing at half past seven with today done, and nothing on a phone that has the switch off ('+[noon,done,off].map(x=>x.at+' '+x.here).join(', ')+' writes)',{noon,done,off});
    L.say(flag.si&&flag.home&&flag.here===0,P+'TC-ON7-14 with the flag off, at half past seven, twelve days and today empty: nothing is written ('+flag.here+' writes)',flag);}
}
const LIVE={code:'LIVE5',status:'active',moves:['e4','e5'],result:null,chat:[],tc:{label:'10 min',init:600,inc:0},clk:{w:600000,b:600000},w:{uid:ME,name:'Kunal Board'},b:{uid:SAM,name:'Sam Carter'},createdAt:1,updatedAt:1};
async function tapPart(){const P='kunal761 ';const Z=require('../drive/puzzles'),PL=require('../drive/play');
  const go=async(b,from)=>{await mark(b);const h0=await HOME(b);await tell(b,STREAK);const h=await until(b,async()=>{const x=await HOME(b);return x.card&&x.top?x:null;},6000);return {from,was:h0.top,h:h||await HOME(b)};};
  const ok=(x)=>!x.was&&x.h.top&&/12-day streak/.test(x.h.card||'')&&x.h.mark===1;const say=(x)=>x.from+': '+(x.h.top?'Home, "'+x.h.card.slice(0,16)+'"':'not Home')+(x.h.mark===1?'':', reloaded');
  // 18
  {const b=await launch('kunal761','g583-tap',{store:dayStore(1,12)});await signedIn(b);const r=[];
    try{await Z.startTraining(b);await b.settle(500);r.push(await go(b,'a puzzle'));}catch(e){L.note(P+'puzzle: '+String(e.message||e).slice(0,140));}
    try{await toMenu(b);r.push(await go(b,'the menu'));}catch(e){L.note(P+'menu: '+String(e.message||e).slice(0,140));}
    let k0=null;try{await PL.states['pp-scholar-2ply'](b);await b.settle(700);k0=(await HOME(b)).kept;r.push(await go(b,'a Pass and Play game'));}catch(e){L.note(P+'game: '+String(e.message||e).slice(0,140));}
    L.say(r.length===3&&r.every(ok),P+'TC-ON7-18 a tap opens Home, with the streak on it, from wherever he is ('+r.map(say).join('; ')+')',r.map(x=>({from:x.from,was:x.was,card:x.h.card,top:x.h.top,mark:x.h.mark})));
    const g=r[2]&&r[2].h;L.say(!!k0&&!!g&&g.kept===k0&&g.game,P+'TC-ON7-18 and the game in hand is kept as it was, one line above it on Home ('+(g&&g.game?'Game in progress':'no such line')+', unchanged '+(!!g&&g.kept===k0)+')');errors(b,P);await b.close();}
  {const R=require('../drive/review');const b=await launch('kunal761','g583-tap-review',{store:Object.assign(R.ownStore(null,['wonW']),dayStore(1,12))});await signedIn(b);b._ctOwn=['wonW'];let x=null,on=false;
    try{await R.openOwn(b,'wonW');await b.settle(400);on=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(e=>/^Start review/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1));x=await go(b,'a review\'s summary');}catch(e){L.note(P+'review: '+String(e.message||e).slice(0,160));}
    L.say(on&&!!x&&ok(x),P+'TC-ON7-18 and from the summary of a review, which covers the whole screen ('+(x?say(x):'the review did not open')+')',x&&x.h.card);errors(b,P);await b.close();}
  // 19
  {const noon=new Date().setHours(12,0,0,0);   // the page's clock starts at noon (launch): a move stamped with the real time was hours ago for it whenever this test ran in the morning, and 'You ran out of time' stood there [#557, the lead, 27 Dec 2026]
    const b=await launch('kunal761','g583-live',{store:dayStore(1,12),seed:{['users/'+ME]:{games:['LIVE5']},'games/LIVE5':Object.assign({},LIVE,{createdAt:noon-60000,updatedAt:noon,moveAt:noon})},path:'index.html?g=LIVE5'});
    const g=await until(b,async()=>{const h=await HOME(b),st=await AC.store(b);return !h.top&&/Sam/.test(h.words)&&st.subs.includes('games/LIVE5')?h:null;},15000);await b.settle(800);await tell(b,STREAK);await b.settle(900);const h=await HOME(b),st=await AC.store(b);
    L.say(!!g&&!h.top&&st.subs.includes('games/LIVE5')&&/Your clock is running in this game\. Your streak waits on Home\./.test(h.words),P+'TC-ON7-19 a live game whose clock is running is not left: "'+((/Your clock is running in this game\.[^.]*\./.exec(h.words)||['nothing said'])[0])+'"');errors(b,P);await b.close();}
  // 14: the flag off, a worker's message
  {const b=await launch('kunal761','g583-tap-off',{flag:false,store:dayStore(1,12)});await signedIn(b);let was=null,now=null;try{await Z.startTraining(b);await b.settle(500);was=await HOME(b);await tell(b,STREAK);await b.settle(1500);now=await HOME(b);}catch(e){L.note(P+'flag off: '+String(e.message||e).slice(0,140));}
    L.say(!!was&&!!now&&!was.top&&!now.top,P+'TC-ON7-14 with the flag off a worker\'s message moves nobody off a puzzle');errors(b,P);await b.close();}
}
L.run(async()=>{
  if(on('fn'))await fnPart();
  if(on('x'))await indexPart();
  if(on('bridge'))await bridgePart();
  if(on('rules'))rulesPart();
  if(on('sw'))await swPart();
  if(on('rule'))rulePart();
  if(on('page')){await pagePart('kunal761');await pagePart('se');}
  if(on('app'))await appPart();
  if(on('tap'))await tapPart();
},'583-an-evening-alert-keeps-the-streak');
