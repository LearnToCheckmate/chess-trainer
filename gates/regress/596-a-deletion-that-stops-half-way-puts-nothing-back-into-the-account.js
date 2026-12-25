// Gate 596 (#557, batch 18 AC19; jobs/a-deletion-that-stops-half-way-puts-nothing-back-into-the-account-2026-12-23; the final read's ACCOUNT3-1): DELETE MY ACCOUNT THAT STOPS HALF WAY PUTS
// NOTHING BACK INTO THE ACCOUNT, AND A DELETION NEVER STARTS THAT CANNOT FINISH.
//
// WHAT IT WAS. He taps Delete my account. Where Google's window could not be asked at all (a blocked pop-up, a browser inside another app) the deletion went on all the same: every
// document of his was removed, and then the sign-in account itself could not be, because the sign-in was older than the few minutes the service allows. The app said "Your data was
// removed ...", he was still signed in, and the backup still ran: 22 seconds later, on coming back to the app, the account existed again with all his progress and his chess.com name; the
// same 5 seconds after one lesson was marked. The same when the line dropped between the last document and the last step. Three more saves passed no gate at all (the free Coach looks,
// a hint choice at the tap, the first save of a sign-in), and opening Friends claimed a username from his linked name again.
//
// WHAT IS HELD NOW. (1) When the window cannot be asked, the deletion goes on only when the sign-in is under four minutes old (which the last step accepts); otherwise nothing is deleted
// and the app says so. (2) From the tap until the page is loaded again nothing of this phone's goes to the account: the app holds every sender (acctHoldRef), and the page's own lines hold
// every writer of the account's document (index.html, _holding and _docGone). The hold ends only where his progress is still in the account (nothing was deleted, or not all). (3) After a
// reload it is the mark on the phone (ct_docseen, AC15) that holds: he is signed out and told, and a sign-in then starts empty. (4) The words say what is and is not removed.
//
// HOW IT IS TRIED. THE PAGE'S OWN LINES RUN: the deleteAccount door, the one writer of the account's document with _load and _save, the username claim and C._deleteAccount are lifted
// out of the index.html under test and run over a stand-in Firestore (documents in the tab's sessionStorage, merged and refused as Firestore merges and refuses) and a stand-in for
// Google's sign-in (its confirmation window, its last step, the age of the sign-in), in node alone and, with the app, in the page. So the app and the page's lines are tried together,
// and every call the app makes to the bridge is counted: "the account stays absent" is the two holds together, "the app asked for nothing" is the app's own.
//  node   (a) the lines are there; (b) the window cannot be asked and the sign-in is old: nothing deleted, said as its own reason, the last step never asked, the backup goes on;
//         (c) the same with a sign-in under four minutes old goes on to the end; five minutes, or an age that cannot be read, does not; (d) closed: nothing deleted; (e) (f) stopped at the
//         last step (a fresh sign-in wanted; the line dropped): the app is told at once and on the error, and no kind of write makes the document again, no read answers, no username is
//         claimed; (g) a second try he closes keeps the hold, a third finishes; (h) a refused step: his progress stays, the hold ends; (i) no sign-in, or the files not in: the hold ends;
//         (j) the whole deletion, in its order.
//  drops  [batch 18 B44, the final read's AO-6] index.html's own bridge on firestore.rules itself (gates/drive/bridge.js), in node: (aa) the line goes at each question of the deletion in turn and is back a
//         moment later: it stops and says so, or nothing of his is left; the second tap finishes.
//  stranger [batch 18 B44, the final read's AO-14] a changed client has written a game or a tournament he is in so that no write of his is taken there: (ab) the deletion finishes at the first tap all the same,
//         on these rules with nothing of him left, on the older ones with the count of what is left (the app says it, (ad)), and our function takes that out; (ac) no such game can be made any more.
//  again  the reader's case (the last step wants a fresh sign-in): the words; (m) a lesson marked and (n) coming back after 22 seconds leave the account absent, and the app asks the
//         bridge for nothing; (o) a second try he closes: the words, and still nothing; (p) the app opened again: signed out and told, nothing written, his progress still on the phone,
//         and the Account sheet says what a sign-in does; (q) signing in again clears the phone and starts an empty account.
//  stop   the line drops before the last step, after a fresh sign-in: the words; the three saves that passed no gate ((s) a free Coach look, (t) a hint choice, (u) the first save of a
//         sign-in) write nothing; (v) Sign out keeping what is on the phone asks nothing about a failed backup, and the sheet says what the account left; (q) a sign-in starts empty;
//         (w) Delete my account within those minutes finishes.
//  out    after the same stop, with a lesson marked that never went up: Sign out as it stands (Remove my data ticked) asks nothing about a backup that could not be sent, clears the
//         phone, writes nothing; a sign-in then starts empty.
//  none   nothing was deleted, three ways (the window cannot be asked and the sign-in is old; closed; a step refused): the words each time, his progress still in the account, and a
//         change made after it reaches the account (the hold ended).
//  whole  THE CONTROL: the last step succeeds: every document of his is gone, the phone is cleared, he is signed out; a sign-in after it starts a fresh, empty account under a new id.
//  server [AC23, batch 18; jobs/what-a-deleted-account-leaves-behind-goes-by-itself-2026-12-24, US-R434] what only our server may remove. In the middle of the deletion, after every step of the
//         page's own and before the sign-in account goes, the page asks our function accountLeftovers and waits ten seconds at the most. In node the page's lines and the function's own
//         (functions/index.js, gates/drive/server.js) run over one and the same store: (o) the function is there: nothing under his id is left anywhere, and it was asked at its place; (p) not
//         deployed, refusing, or with nothing to say: the deletion finishes, and the answer says that our server's part is not done; (q) it never answers: ten seconds, then the same; (r) a
//         deletion that stopped before asks it for nothing. With the app: (s) in all three the deletion finishes, and the sentence he reads is true: his data are deleted, or his progress. It is read as it is drawn, and
//         again after the restart: until AC23 it was never drawn at all (it stood in the question's box, which goes with the sign-in; so since #550).
//         Gate 617 holds the function itself.
//  late   [SS7 of batch 18's final read, B43; TC-WB12o, US-R326] a line that hangs: "Deleting your account…" stood for as long as he looked. In node: a step nobody answers ends the deletion after its twenty
//         seconds, nothing is tried behind it, his progress stays and the backup goes on; where it is the account's own document whose removal is on its way unanswered, the hold stays, and the app is told when
//         it lands; a list that comes out of the phone's memory is not believed (the friendship, the username and the tournaments passed as removed, and stayed when the account went). With the app: the
//         sentence, a lesson that reaches the account after it, the same with the document's removal on its way, and the next tap, which finishes.
//
// GEOMETRY: kunal761 (his phone, R19). Nothing here is a matter of size: it is what is written to the account, and what the app says.
// THE ENGINE BRANCH: no line reads an engine's answer (Home, the Account sheet, a lesson's hint switch); ct_pool '3' keeps the review pool off.
// CT_G596_ONLY=node,drops,stranger,server,again,stop,out,none,late,whole takes some of the blocks (node takes drops and stranger with it; server: its lines in node and with the app; server-node, server-app the one half). CT_INDEX=<an index.html> tries another page's lines (a control: the bundle and the page of a tree before the change).
// It runs in the no-browser tool as it stands (no module is imported, no request is routed), and in a browser.
// KNOW ITS LIMIT. Firestore and Google's sign-in are stand-ins: that the service refuses the last step for a sign-in older than five minutes, and accepts it under four, is its
// documentation, not seen here. NOT PROVEN, and it needs the real service and two phones: his other phone, open and signed in, holds a token the service accepts for up to an hour after
// the sign-in account is gone. What that phone has seen it never makes again (AC15, gate 530); whether the service takes a write from it at all in that hour was not tried. To see it:
// sign in on two phones, delete the account on one, then solve a puzzle on the other within the hour and look in the Firebase console whether users/<his id> exists again.
// The hint switch is reached by taps the page is given as clicks (no pointer); nothing here measures a layout.
// CONTROL-RECORD: c3d16e0d 2026-12-24 total=10 red=5 scope=env:CT_G596_ONLY=node,CT_INDEX=index.html@96b3adcc how=#557 AC19 (batch 18, B2), THE PAGE BEFORE THIS JOB (index.html md5 d04ea7cf0f27), in node: the deletion goes on without Google's window whatever the age of the sign-in (b, c), and after a stop at the last step the next save makes the account's document again (e, f, g); this tree's page (c2b0c8487c43) 10 of 10
// CONTROL-RECORD: c3d16e0d 2026-12-24 total=10 red=3 scope=env:CT_G596_ONLY=node,CT_INDEX=index.html+596-the-hold-ends-with-every-answer.diff how=#557 AC19 (batch 18, B2), the break the-hold-ends-with-every-answer (index.html md5 0ae37230d39d), in node: the page lets go of its hold on every failed answer, so e, f and g are red; this tree's page 10 of 10
// CONTROL-RECORD: c3d16e0d 2026-12-24 total=10 red=2 scope=env:CT_G596_ONLY=node,CT_INDEX=index.html+596-the-deletion-goes-on-unconfirmed.diff how=#557 AC19 (batch 18, B2), the break the-deletion-goes-on-unconfirmed (index.html md5 d4f48f99732c), in node: documents are removed though Google confirmed nothing, so b and c are red; this tree's page 10 of 10
// CONTROL-RECORD: e57078c7 2026-12-24 total=11 red=1 scope=env:CT_G596_ONLY=again,trial:3b5547349e12 how=AC19 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-hold-is-not-taken-at-the-tap: TC-AC19n red (the page read the account again after the deletion); the tree itself 11/0
// CONTROL-RECORD: e57078c7 2026-12-24 total=12 red=1 scope=env:CT_G596_ONLY=stop,trial:86e569d05782 how=AC19 (batch 18, B2), in the no-browser tool (jsdom, logic only): break a-sign-in-carries-what-the-deleted-account-left: TC-AC19q red (the Italian Game is still here); the tree itself 12/0
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=4 red=4 scope=env:CT_G596_ONLY=server-node,CT_INDEX=index.html@a67e4fcc how=AC23 (batch 18, B2), THE PAGE BEFORE, in node: it asks our server for nothing, so what only the server may remove stays and no answer says so (TC-AC23o, p, q, r red); this tree's page 4/0
// CONTROL-RECORD: 0f7c8729 2026-12-24 total=14 red=1 scope=env:CT_G596_ONLY=node,server-node,CT_INDEX=index.html+596-the-deletion-waits-without-end.diff how=AC23 (batch 18, B2), the break the-deletion-waits-without-end, in node: TC-AC23q red (it never finished); this tree's page 14/0
// CONTROL-RECORD: 6e323e7c 2026-12-24 total=6 red=1 scope=env:CT_G596_ONLY=server-app,trial:54b26af1d3ea how=AC23 (batch 18, B2), in the no-browser tool (jsdom, logic only): break nobody-is-told-that-it-is-done (as it was since #550): TC-AC23s red, nothing is said in any of the three; the tree itself (56a223fa491c) 6/0
// CONTROL-RECORD: 6e323e7c 2026-12-24 total=6 red=1 scope=env:CT_G596_ONLY=server-app,trial:888e92a73786 how=AC23 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-words-say-that-all-is-gone: TC-AC23s red, his data are said to be deleted with 13 documents of his left; the tree itself 6/0
// CONTROL-RECORD: b1730bd4 2026-12-25 total=16 red=2 scope=env:CT_G596_ONLY=node how=#557 (batch 18, B44), in node: THE PAIRS BREAK 596-an-empty-memory-is-the-accounts-answer: a list out of the phone's memory is taken for the account's - red: TC-AC19aa, TC-WB12o; the tree itself 16 of 16
// CONTROL-RECORD: b1730bd4 2026-12-25 total=16 red=1 scope=env:CT_G596_ONLY=node how=#557 (batch 18, B44), in node: THE PAIRS BREAK 596-a-stranger-holds-him: a refusal of one game or tournament ends the deletion - red: TC-AC19ab; the tree itself 16 of 16
// CONTROL-RECORD: b1730bd4 2026-12-25 total=16 red=1 scope=env:CT_G596_ONLY=node how=#557 (batch 18, B44), in node: THE PAIRS BREAK 596-a-game-whose-chat-is-no-list: the rules let a game be made whose chat is no list - red: TC-AC19ac; the tree itself 16 of 16
// CONTROL-RECORD: 41c181a0 2026-12-25 total=6 red=3 scope=env:CT_G596_ONLY=late,trial:36849347691c how=#557 batch 18, B43, in a browser: the break a-deletion-on-a-dead-line-never-ends: TC-WB12o red
const L=require('../lib'),fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G596_ONLY||'').split(',').filter(Boolean),on=k=>!ONLY.length||ONLY.includes(k);
const IDX=process.env.CT_INDEX||path.join(__dirname,'..','..','index.html'),PAGE=fs.readFileSync(IDX,'utf8');
const SV=require('../drive/server');
const UID='u-g596',NAME='Test Player',J=JSON.stringify,P=(s)=>{try{return JSON.parse(s);}catch(e){return null;}},T0=Date.now()-3*864e5,HOUR=3600e3;
const OLD='Italian Game',NEW='Scotch Game',LINKED='test_cc';
const lp={[OLD]:{learned:true,days:['2026-12-20'],bseq:1}};
const PROG={ct_learnprog:J(lp),ct_ccuser:LINKED,ct_syncmeta:J({t:{ct_learnprog:T0,ct_ccuser:T0},s:{}})};
// everything the account has in the store: his progress and settings, a game he sits in, his place in Quick match and Play nearby, a friendship, his username
const footprint=()=>({['users/'+UID]:{theme:0,skin:0,games:['GAME1'],ctProgress:PROG,updatedAt:T0},
  'games/GAME1':{status:'active',w:{uid:UID,name:NAME,photo:''},b:{uid:'u-other',name:'Other Player',photo:''},chat:[{uid:UID,t:'hello'},{uid:'u-other',t:'hi'}]},
  ['mm/'+UID]:{uid:UID,at:1},['nearby/'+UID]:{uid:UID,geo:'x'},'friends/f1':{users:[UID,'u-other'],names:{}},'usernames/test_player':{uid:UID,at:1},'tournaments/t1':{host:'u-other',format:'swiss',players:[{uid:UID,name:NAME}]}});
const STORE={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0},ct_libmig549:'1',ct_libmig550:'1',ct_welcome:'skip',ct_demodone:'1',ct_lastlesson:'3',
  ct_owner:UID,ct_learnprog:lp,ct_ccuser:LINKED,ct_syncmeta:{t:{ct_learnprog:T0,ct_ccuser:T0},s:{}}};

// ── the page's own lines ──
const lift=(html)=>{const one=(re)=>((re.exec(html)||[])[1]||'');
  const fac=[/\n[ \t]*(deleteAccount:function\(\)\{[^\n]*)/,/\n[ \t]*(onGone:function\(cb\)\{[^\n]*)/,/\n[ \t]*(onDocGone:function\(cb\)\{[^\n]*)/].map(one).filter(Boolean).join('\n');
  const writer=one(/\n[ \t]*((?:let seenDoc='';[\s\S]*?)?C\._load\s*=\s*async function[\s\S]*?\n[ \t]*C\._save\s*=\s*async function\(d(?:,was)?\)\{[^\n]*)\n/);
  const i=html.indexOf('C._deleteAccount = async function(){'),j=i<0?-1:html.indexOf('\n      onAuthStateChanged(',i),del=i<0||j<0?'':html.slice(i,j);
  const a=html.indexOf('function _hOk(h)'),z=a<0?-1:html.indexOf('C._handleResolve=',a),claim=a<0||z<0?'':html.slice(a,z);
  const srv=one(/\n[ \t]*(C\._leftovers=async function\(\)\{[^\n]*)\n/);   // AC23: the page's call to our own function
  return {fac,writer,del,claim,srv};};
const SRC=lift(PAGE);
// the names the lifted lines are given: the ones gate 137 (e) hands C._deleteAccount, and the store's others for the writer and the claim
const HEAD=['C','auth','db','provider','reauthenticateWithPopup','deleteUser','app','getFunctions','httpsCallable','setTimeout'];

// ── the stand-in Firestore: documents by path, merged, updated and refused as the service does. It is one function with nothing from outside, so the page can be given its text. ──
const FS=function(read,keep){const cp=(o)=>o===undefined?undefined:JSON.parse(JSON.stringify(o)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);let D=read()||{};const log=[],how={refuse:{}};
  const er=(c)=>{const e=new Error(c);e.code=c;return e;},has=(p)=>Object.prototype.hasOwnProperty.call(D,p),sv=()=>keep(D);
  class FieldPath{constructor(...p){this.p=p;}}
  const isMap=(x)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&!x.__op,arr=(x)=>Array.isArray(x)?x:[];
  const val=(old,v)=>v&&v.__op==='union'?arr(old).concat(v.items.filter(i=>!arr(old).some(o=>same(o,i)))):v&&v.__op==='remove'?arr(old).filter(o=>!v.items.some(i=>same(o,i))):cp(v);
  /* set with merge: a map is joined field by field; an EMPTY map replaces the whole map (the service's own rule, AC17) */
  const merge=(o,v)=>{for(const k of Object.keys(v)){if(isMap(v[k])&&Object.keys(v[k]).length&&isMap(o[k]))merge(o[k],v[k]);else o[k]=isMap(v[k])?merge({},v[k]):val(o[k],v[k]);}return o;};
  const put=(o,p,v)=>{let x=o;for(const k of p.slice(0,-1))x=x[k]=isMap(x[k])?x[k]:{};const k=p[p.length-1];x[k]=isMap(v)?merge({},v):val(x[k],v);};
  const ask=(kind,p)=>{log.push([kind,p,Date.now()]);const c=how.refuse[kind+' '+p]||how.refuse[p]||how.refuse[String(p).split('/')[0]];if(c)throw er(c);};
  const snap=(p)=>({exists:()=>has(p),data:()=>cp(D[p]),ref:{path:p},id:String(p).split('/').pop(),metadata:{fromCache:false}});
  const write=(k,p,v,o)=>{if(k==='d')delete D[p];else if(k==='u'){if(!has(p))throw er('not-found');for(const f of Object.keys(v))put(D[p],f.split('.'),v[f]);}else D[p]=has(p)&&o&&o.merge?merge(D[p],v):merge({},v);};
  const F={FieldPath,doc:(db,...p)=>({path:p.join('/')}),collection:(db,...p)=>({path:p.join('/'),wh:[]}),where:(f,op,v)=>({f,op,v}),query:(c,...w)=>({path:c.path,wh:(c.wh||[]).concat(w)}),
    getDoc:async(r)=>{ask('get',r.path);return snap(r.path);},getDocFromServer:async(r)=>{ask('get',r.path);return snap(r.path);},
    /* how.memory: the line is gone, and a list is answered at once out of what this device happens to hold, which is nothing (Firestore 10.12.2, seen by the final reader; it says so: fromCache). how.hang: a removal
       under this path is neither done nor refused until how.held is let go */
    getDocs:async(q)=>{ask('list',q.path);if(how.memory&&!(how.memory==='later'&&/\/subscriptions$/.test(q.path)))return {forEach:()=>{},size:0,docs:[],metadata:{fromCache:true}};const out=Object.keys(D).filter(p=>p.indexOf(q.path+'/')===0&&p.slice(q.path.length+1).indexOf('/')<0&&(q.wh||[]).every(w=>w.op==='=='?D[p][w.f]===w.v:w.op==='array-contains'?arr(D[p][w.f]).includes(w.v):w.op==='in'?w.v.includes(D[p][w.f]):false)).map(snap);return {forEach:(f)=>out.forEach(f),size:out.length,docs:out,metadata:{fromCache:false}};},
    setDoc:async(r,v,o)=>{ask('set',r.path);write('s',r.path,v,o);sv();},
    updateDoc:async(r,...a)=>{ask('update',r.path);if(!has(r.path))throw er('not-found');if(a.length===1)write('u',r.path,a[0]);else for(let n=0;n<a.length;n+=2)put(D[r.path],a[n] instanceof FieldPath?a[n].p:String(a[n]).split('.'),a[n+1]);sv();},
    deleteDoc:async(r)=>{ask('delete',r.path);if(how.hang&&r.path.indexOf(how.hang)===0)await new Promise(ok=>{(how.held=how.held||[]).push(ok);});delete D[r.path];sv();},
    writeBatch:()=>{const ops=[];return {update:(r,v)=>ops.push(['u',r.path,v]),set:(r,v,o)=>ops.push(['s',r.path,v,o]),delete:(r)=>ops.push(['d',r.path]),commit:async()=>{ask('batch',ops.length?ops[0][1]:'');const ex=new Set(Object.keys(D));
      for(const [k,p] of ops){if(k==='u'&&!ex.has(p))throw er('not-found');if(k==='d')ex.delete(p);else ex.add(p);}for(const [k,p,v,o] of ops)write(k,p,v,o);sv();}};},
    runTransaction:async(db,fn)=>{const ops=[];const r=await fn({get:async(x)=>{ask('get',x.path);return snap(x.path);},set:(x,v,o)=>{ops.push(['s',x.path,v,o]);},update:(x,...a)=>{ops.push(a.length===1?['u',x.path,a[0]]:['f',x.path,a]);},delete:(x)=>{ops.push(['d',x.path]);}});
      for(const [k,p] of ops)ask(k==='d'?'delete':'set',p);for(const [k,p,v,o] of ops){if(k==='f'){if(!has(p))throw er('not-found');for(let n=0;n<v.length;n+=2)put(D[p],v[n] instanceof FieldPath?v[n].p:String(v[n]).split('.'),v[n+1]);}else write(k,p,v,o);}sv();return r;},   /* f: an update by field path, as the page's own save makes it (batch 18 B44) */
    arrayRemove:(...items)=>({__op:'remove',items}),arrayUnion:(...items)=>({__op:'union',items})};
  return {F,log,how,docs:()=>cp(D),has,get:(p)=>cp(D[p]),set:(p,v)=>{if(v===null)delete D[p];else D[p]=cp(v);sv();}};};

// ── the page: the store in the tab's sessionStorage, Google's sign-in as a stand-in, and CTCloud made of the page's own lines. Every call the app makes is counted. ──
const STUB=function(a){const SS=window.sessionStorage,gs=(k)=>{try{return SS.getItem(k);}catch(e){return null;}},ps=(k,v)=>{try{SS.setItem(k,v);}catch(e){}},cfg=()=>{try{return JSON.parse(gs('g596how')||'{}')||{};}catch(e){return {};}};
  if(gs('g596docs')===null){ps('g596docs',a.docs);ps('g596how',a.how);ps('g596in',String(Date.now()-a.ago));}ps('g596opens',String(1+(+gs('g596opens')||0)));
  const store=new Function('return ('+a.fs+')')()(()=>{try{return JSON.parse(gs('g596docs'));}catch(e){return null;}},(D)=>ps('g596docs',JSON.stringify(D)));
  const calls=[],er=(c)=>{const e=new Error(c);e.code=c;return e;};
  /* a sign-in account that was deleted comes back under a new id, as Google's does */
  const mk=()=>({uid:a.uid+((+gs('g596life')||0)?'-'+((+gs('g596life')||0)+1):''),displayName:a.name,email:'test.player@example.test',photoURL:'',
    getIdTokenResult:async()=>{if(cfg().token==='dead')throw er('auth/network-request-failed');return {authTime:new Date(+gs('g596in')||0).toUTCString()};}});
  const auth={currentUser:gs('g596out')==='1'?null:mk()};
  const reauthenticateWithPopup=async(u)=>{calls.push(['confirm',Date.now()]);const h=cfg().confirm||'ok';if(h!=='ok')throw er(h);ps('g596in',String(Date.now()));return {user:u};};
  const deleteUser=async()=>{calls.push(['last step',Date.now()]);const h=cfg().last||'ok';if(h!=='ok')throw er(h);ps('g596out','1');ps('g596life',String((+gs('g596life')||0)+1));auth.currentUser=null;};
  const F=store.F,C=new Function('return ({\n'+a.fac+'\n})')();C._late=()=>Promise.reject(new Error('cloud-not-ready'));let bad=null;
  /* our function, as the gate says: there (it removes what the gate names), not deployed, or slow. The app reads the answer; the function's own lines are tried in node */
  const callable=(f,name)=>async()=>{calls.push(['our server',Date.now(),name]);const h=cfg().server||'there';if(h==='slow')return new Promise(()=>{});if(h!=='there'||name!=='accountLeftovers')throw er('functions/internal');(a.left||[]).forEach(p=>store.set(p,null));return {data:{ok:true}};};
  try{new Function(...a.head.concat(Object.keys(F)),a.writer+'\n'+a.claim+'\n'+a.srv+'\n'+a.del)(C,auth,{},{},reauthenticateWithPopup,deleteUser,{},()=>({}),callable,(f,ms)=>window.setTimeout(f,ms),...Object.values(F));}catch(e){bad=String((e&&e.message)||e);}
  const cbs=[],pub=(u)=>u?{uid:u.uid,name:u.displayName,email:u.email,photo:u.photoURL}:null,emit=()=>{const u=pub(auth.currentUser);cbs.forEach(f=>{try{f(u);}catch(e){}});};
  window.__g596={calls,store,bad,emit};
  /* every answer of a deletion that is drawn, with its time and kept over the reload that follows a finished one: a sentence that stands for a moment is not missed, and one that is never drawn is not taken as read */
  {let was='';const look=()=>{let e=null;try{e=document.querySelector('[data-ct="acct-delete-msg"]');}catch(x){return;/* the page is closed */}const r=e&&e.getBoundingClientRect(),t=e&&r.width>1?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():'';if(t===was)return;was=t;let l=[];try{l=JSON.parse(gs('g596said')||'[]');}catch(x){}l.push([t,Date.now()]);ps('g596said',JSON.stringify(l));};
   const on=()=>{try{new MutationObserver(look).observe(document.documentElement,{childList:true,subtree:true,characterData:true});}catch(x){}};if(document.documentElement)on();else document.addEventListener('DOMContentLoaded',on);}
  const base={ready:true,
    onAuth(cb){cbs.push(cb);setTimeout(()=>{try{cb(pub(auth.currentUser));}catch(e){}},40);return ()=>{};},onGone(cb){if(C.onGone)C.onGone(cb);},onDocGone(cb){if(C.onDocGone)C.onDocGone(cb);},
    load(){calls.push(['load',Date.now()]);return C._load();},save(d,was){calls.push(['save',Date.now(),Object.keys(d||{}).join('+')]);return C._save(d,was);},
    deleteAccount(){calls.push(['delete',Date.now()]);return C.deleteAccount();},
    signOut:async()=>{calls.push(['sign out',Date.now()]);ps('g596out','1');auth.currentUser=null;emit();},
    signIn:async()=>{calls.push(['sign in',Date.now()]);ps('g596out','0');ps('g596in',String(Date.now()));auth.currentUser=mk();emit();return pub(auth.currentUser);},
    handleMine(){calls.push(['username asked',Date.now()]);return C._handleMine?C._handleMine():Promise.resolve(null);},handleClaim(h,how){calls.push(['username claimed',Date.now(),h]);return C._handleClaim?C._handleClaim(h,how):Promise.resolve(null);},
    proWatch(cb){setTimeout(()=>{try{cb(false,{runs:false,ends:false});}catch(e){}},50);return ()=>{};},
    friendRequest:async()=>{},gameList:async()=>[],friendId(){return auth.currentUser?auth.currentUser.uid:null;},friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},
    gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){},nearbyLeave:async()=>{}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};

const launch=async(name,o)=>{o=o||{};const b=await L.launch({geo:'kunal761',name:'g596-'+name,store:{...STORE,...(o.store||{})}});
  await b.ctx.addInitScript(STUB,{uid:UID,name:NAME,docs:J(o.docs||footprint()),how:J(o.how||{}),ago:o.ago==null?3*HOUR:o.ago,fs:FS.toString(),head:HEAD,fac:SRC.fac,writer:SRC.writer,claim:SRC.claim,srv:SRC.srv,del:SRC.del,left:o.left||[]});
  await b.open();return b;};
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}};
const ev=(b,f,a)=>b.page.evaluate(f,a).catch(()=>null);
const DOCS=async(b)=>P(await ev(b,()=>sessionStorage.getItem('g596docs')))||{},MINE=async(b,id)=>(await DOCS(b))['users/'+(id||UID)]||null;
const LS=(b,k)=>ev(b,k=>localStorage.getItem(k),k),NOW=(b)=>ev(b,()=>Date.now()),OPENS=(b)=>ev(b,()=>+sessionStorage.getItem('g596opens')||0);
const HOW=(b,o)=>ev(b,(s)=>sessionStorage.setItem('g596how',s),J(o));
const CALLS=async(b,since)=>((await ev(b,()=>window.__g596?window.__g596.calls:[]))||[]).filter(c=>c[1]>since);
const ASKED=async(b,since)=>(await CALLS(b,since)).filter(c=>c[0]==='load'||c[0]==='save'||/^username/.test(c[0])).map(c=>c[0]+(c[2]?' '+c[2]:''));   // what the app asked the bridge for: reads, writes, a username
const landed=(b)=>till(b,()=>ev(b,()=>!!window.__ctSyncPulled),9000);
const drawn=(b)=>till(b,()=>ev(b,()=>{const r=document.getElementById('root');return !!(r&&r.children.length&&!document.getElementById('boot'));}),20000);
const click=(b,sel,re,fl)=>ev(b,([sel,s,fl])=>{const re=s?new RegExp(s,fl||''):null;const e=[...document.querySelectorAll(sel)].filter(x=>x.getBoundingClientRect().width>1&&(!re||re.test((x.innerText||'').replace(/\s+/g,' ').trim()))).pop();if(!e)return false;e.click();return true;},[sel,re||'',fl||'']);
const says=(b,sel)=>ev(b,(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;},sel);
const screen=(b)=>ev(b,()=>(document.body.innerText||'').replace(/\s+/g,' '));
const signed=(b)=>ev(b,()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||''));return x?x.title:null;});   // the button on Home: 'Account' signed in, 'Sign in' signed out
// Home, without opening the app again (a reload would end the page, and with it the hold this gate is about): out of a lesson by its own close, out of a sheet by its own
const goHome=async(b)=>{for(let i=0;i<3&&!(await b.onHome().catch(()=>false));i++){if(!(await click(b,'[data-ct="lesson-close"],[data-ct="coach-home"]')))await click(b,'button','^Home$');await b.settle(600);}return b.onHome().catch(()=>false);};
const sheet=async(b)=>{if(await says(b,'[data-ct="acct-delete"],[data-ct="acct-left"],[data-ct="acct-signout"]')!==null)return true;const ok=await ev(b,()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||''));if(!x)return false;x.click();return true;});await b.settle(650);return !!ok;};
const shut=async(b)=>{const ok=await ev(b,()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1&&/^(Close|\u2715)$/.test((x.getAttribute('aria-label')||x.title||x.innerText||'').trim())).pop();if(!e)return false;e.click();return true;});await b.settle(450);return ok;};
// Delete my account, tapped; the words that stand when it has answered (or null when the page was loaded again, which is what a finished deletion does)
const del=async(b)=>{const n0=await OPENS(b);if(await says(b,'[data-ct="acct-delete-go"]')===null){await sheet(b);await click(b,'[data-ct="acct-delete"]');await b.settle(500);}
  const at=await NOW(b),go=await click(b,'[data-ct="acct-delete-go"]');
  const msg=await till(b,async()=>{if((await OPENS(b))!==n0)return 'RELOADED';const t=await says(b,'[data-ct="acct-delete-msg"]');return t&&!/^Deleting your account/.test(t)?t:null;},20000),took=(await NOW(b))-at;
  if(msg&&/^Your account and \S+ \S+ are deleted\./.test(msg))await till(b,async()=>(await OPENS(b))!==n0,8000);   // the finished deletion clears the phone and loads the page again 1.2 s later; also where the sentence goes on (AO-14: his name in somebody else's tournament)
  return {go,msg:msg==='RELOADED'?null:msg,at,took,reloaded:(await OPENS(b))!==n0};};
const mark=(b,name)=>ev(b,(n)=>{const o=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');o[n]={learned:true,days:['2026-12-24'],bseq:1};localStorage.setItem('ct_learnprog',JSON.stringify(o));return Date.now();},name);   // one lesson marked here, by the store's own door (the app counts it for the backup)
const lessons=(d)=>Object.keys(P(((d||{}).ctProgress||{}).ct_learnprog)||{});
const left=(docs,id)=>Object.keys(docs).filter(p=>p.indexOf('games/')!==0&&(p.split('/').includes(id)||J(docs[p]).indexOf('"'+id+'"')>=0));   // every document that still names him: by its path, or by his id as a value. A game he sat in is kept for the other player with his name taken out; whether its seat keeps his id is AC14's and gate 512's, not this gate's
const absent=async(b)=>{const d=await DOCS(b);return {gone:!d['users/'+UID],names:left(d,UID),has:d['users/'+UID]?Object.keys(d['users/'+UID]).join(' '):''};};
const errs=(b,T)=>L.say(b.errs.length===0,T+'TC-AC19z zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
const pre=async(b,T)=>{const ok=await landed(b);await b.settle(2200);   /* the saves that follow the first read (his colours 0.8 s, his puzzles 1 s) are over */const d=await MINE(b),n=Object.keys((d||{}).ctProgress||{}).length,bad=await ev(b,()=>window.__g596&&window.__g596.bad);
  L.say(!!ok&&!bad&&!!d&&lessons(d).includes(OLD)&&d.ctProgress.ct_ccuser===LINKED&&(await signed(b))==='Account',T+'TC-AC19k PRECONDITION he is signed in, the page\'s lines run'+(bad?' (NO: '+bad+')':'')+', and before the deletion the account holds his progress ('+n+' values, the lesson '+lessons(d).join(',')+', the linked name '+((d||{}).ctProgress||{}).ct_ccuser+')',{ok,bad,n});return d;};
// one thing done after a half-way stop: the account must stay absent, and the app must have asked the bridge for nothing. On a tree that writes it back, the document is taken away again, so the next line is red for its own reason.
const quiet=async(b,T,id,what,since,wait)=>{await b.settle(wait);const a=await absent(b),q=await ASKED(b,since);
  L.say(a.gone&&a.names.length===0&&q.length===0,T+id+' '+what+': the account stays absent ('+(a.gone?'no document':'IT IS BACK with '+a.has)+'), and the app asked the bridge for nothing ('+(q.join(', ')||'no call')+')',{a,q});
  if(!a.gone||a.names.length)await ev(b,(ps)=>{ps.forEach(p=>window.__g596.store.set(p,null));},(a.gone?[]:['users/'+UID]).concat(a.names));return ev(b,()=>Date.now());};

// everything of his that a deletion takes, for index.html's own bridge on firestore.rules itself (gates/drive/bridge.js, rules.js): the reader's d1, d2 and d3
const HIS=()=>({'users/u1':{ctProgress:{ct_elo:'1250'},games:['GAME1','WAIT1'],handle:'testplayer'},'usernames/testplayer':{uid:'u1',at:1},'friends/u1_u2':{users:['u2','u1'],names:{u1:NAME,u2:'Sam'},at:1,req:'x'},
  'friendReqs/u1_u3':{from:'u1',fromName:NAME,to:'u3',status:'pending',at:1},'friendReqs/u4_u1':{from:'u4',fromName:'Robin',to:'u1',status:'pending',at:1},'blocks/u1_u9':{by:'u1',who:'u9',name:'Rude',at:1},
  'games/GAME1':{code:'GAME1',status:'active',moves:['e4'],result:null,chat:[{uid:'u1',name:NAME,text:'hello',t:1},{uid:'u2',name:'Sam',text:'hi',t:2}],createdAt:1,updatedAt:1,w:{uid:'u1',name:NAME,photo:''},b:{uid:'u2',name:'Sam',photo:''}},
  'games/WAIT1':{code:'WAIT1',status:'waiting',moves:[],result:null,chat:[],createdAt:1,updatedAt:1,w:{uid:'u1',name:NAME,photo:''}},
  'tournaments/T1':{host:'u1',name:'Friday',format:'knockout',players:[{uid:'u1',name:NAME,photo:''}],status:'upcoming',createdAt:1},'tournaments/T2':{host:'u2',name:'Sunday',format:'swiss',players:[{uid:'u2',name:'Sam',photo:''},{uid:'u1',name:NAME,photo:''}],status:'upcoming',createdAt:1},
  'tournaments/T4':{v:2,name:'Runs',host:'u1',format:'everybody',tc:{kind:'live',label:'5 min',init:300,inc:0},status:'live',players:[{uid:'u1',name:NAME,photo:''},{uid:'u2',name:'Sam',photo:''},{uid:'u4',name:'Robin',photo:''}],ids:['u1','u2','u4'],round:1,roundAt:{__ts:Date.now()-1000},res:{},out:{},createdAt:{__ts:1}},   // PL19: one that runs

  'customers/u1/checkout_sessions/c1':{price:'p'},'mm/u1':{uid:'u1',name:NAME,photo:'',tc:null,status:'waiting',t:1},'nearby/u1':{uid:'u1',name:NAME,geo:'dr5r',at:1},'pushTokens/u1':{tokens:['TOK'],move:['TOK'],ask:[],streak:[],at:1}});
const ONRULES=async(seed,o)=>{const B=require('../drive/bridge'),R=require('../drive/rules'),X=R.load(fs.readFileSync(process.env.CT_RULES||path.join(__dirname,'..','..','firestore.rules'),'utf8'));const S=B.store(seed,{rules:X.forBridge(),lists:(q,who,docs)=>X.list({path:q.path,wh:q.wh,uid:who,docs})});const w={B,S,X,last:0};
  w.P=await B.phone(S,{uid:'u1',name:NAME},Object.assign({index:IDX,reauth:async()=>({}),deleteUser:async()=>{w.last++;}},o||{}));w.del=async()=>{try{const r=await Promise.race([w.P.C.deleteAccount(),B.sleep(3000).then(()=>null)]);return r?{ok:true,said:r}:{code:'no answer'};}catch(e){return {code:e.code||String(e),message:e.message,docGone:!!e.docGone};}};
  w.his=()=>[...S.docs.entries()].filter(([k,v])=>k.split('/').some(x=>x.split('_').includes('u1'))||J(v).includes('"u1"')||J(v).includes(NAME)).map(([k])=>k);return w;};

L.run(async()=>{
  // ════════ a line that drops for a moment, in node ════════
  if(on('node')||on('drops')){const bad=[],n0=await ONRULES(HIS()),whole=await n0.del(),READ=/^(getDocFromServer|getDoc|getDocs) (users|games|friendReqs|friends|usernames|blocks|tournaments|customers)/,reads=n0.P.asked.filter(x=>READ.test(x)).length;let done=0,stopped=0;
    for(let i=0;i<reads;i++){const w=await ONRULES(HIS());let k=0,at='';const push=w.P.asked.push.bind(w.P.asked);w.P.asked.push=(t)=>{const r=push(t);if(READ.test(t)&&k++===i){at=t;w.P.line('mem');setTimeout(()=>w.P.line('up'),12);}return r;};   // the i-th question is answered with the line gone; it is back 12 ms later
      const r=await w.del();await w.B.settle(10);const left=w.his();
      if(r.ok){done++;if(left.length||!w.last)bad.push(at+': "all is deleted", and left are '+left.join(' '));}
      else{stopped++;if(w.last||!w.S.docs.has('users/u1')||r.docGone)bad.push(at+': stopped ('+r.code+'), but '+(w.last?'the sign-in account is gone':'his progress is'));await w.B.sleep(20);const r2=await w.del();   /* the line is back, and he taps again */if(!r2.ok||w.his().length||!w.last)bad.push(at+', tapped again: '+(r2.code||'ok')+', left '+w.his().join(' '));}}
    L.say(whole.ok&&n0.his().length===0&&reads>=10&&stopped>=10&&bad.length===0,'node TC-AC19aa (must not) a deletion on a line that drops for a moment never says that all is deleted while something of his stays: the line went at each of its '+reads+' questions in turn and was back a moment later; '+stopped+' times the deletion stops with his progress and his sign-in still there and finishes at the second tap'+(done?', '+done+' times it finishes at once':'')+' ('+(bad.slice(0,3).join('; ')||'nothing left in any')+')',bad);}
  // ════════ a stranger's client writes what refuses to let him go, in node ════════
  if(on('node')||on('stranger')){const OLD_CHAT=[{uid:'u1',name:NAME,text:'hello',t:1},{uid:'u2',name:'Sam',text:'hi',t:2}],me=(o)=>({uid:'u1',name:NAME,photo:'',...o}),D2=(players)=>(s)=>{s['tournaments/T2'].players=players;return s;},GAME=(o)=>(s)=>{s['games/GAME1']=Object.assign({},s['games/GAME1'],o);return s;};
    const CASES=[['his entry in a tournament twice',D2([{uid:'u2',name:'Sam',photo:''},me(),me()])],['two entries that differ',D2([me(),me({name:'Test'})])],['among three hundred',D2([...Array(300)].map((_,i)=>({uid:'x'+i,name:'N'})).concat([me()]))],['a chat that is no list',GAME({chat:{}})],['a chat and moves that are no lists',GAME({chat:{a:1},moves:{}})]];
    const SRVDIR=path.join(__dirname,'..','..','functions'),bad=[],said=[];
    for(const [n,f] of CASES)for(const server of [false,true]){const seed=f(HIS()),w=await ONRULES(seed);
        if(server){const D=()=>w.S.docs,fnx=SV.load(SRVDIR,{docs:null,keys:()=>[...D().keys()],get:(p)=>D().has(p)?JSON.parse(J(D().get(p))):undefined,put:(p,v)=>{D().set(p,JSON.parse(J(v)));},del:(p)=>{D().delete(p);}});w.P.C._leftovers=async()=>{const r=await fnx.call('accountLeftovers','u1',{});if(r.e)throw new Error(r.e.code);return r.r.ok===true;};}
        const r=await w.del();await w.B.settle(10);const left=w.his(),stands=!!w.S.docs.get('games/GAME1')&&!!w.S.docs.get('tournaments/T2'),others=(J(w.S.docs.get('games/GAME1'))+J(w.S.docs.get('tournaments/T2'))).match(/"u2"/g)||[];
        if(!(r.ok&&w.last===1&&!w.S.docs.has('users/u1')&&left.length===0&&r.said.left===0&&r.said.serverLeft===!server&&stands&&others.length>=2))bad.push([n,server?'our function there':'our function not there',r.code||r.said,left]);
        /* on the rules that stand before he publishes these: nothing moves the document, so it is left where our function is not there, and is said */
        if(!server){const R2=require('../drive/rules').load(fs.readFileSync(path.join(__dirname,'..','..','firestore.rules'),'utf8').replace('n.removeAll(o).size() == 0 && o.removeAll(n).toSet().size() == 1','n.size() <= 256 && n.removeAll(o).size() == 0 && o.removeAll(n).size() == 1').replace("!('chat' in changed()) || chatStep(resource.data.get('chat', []), request.resource.data.get('chat', []))","chatStep(resource.data.get('chat', []), request.resource.data.get('chat', []))")),o=R2.forBridge();const B=require('../drive/bridge'),S2=B.store(f(HIS()),{rules:o,lists:(q,who,docs)=>R2.list({path:q.path,wh:q.wh,uid:who,docs})});let last=0;const P2=await B.phone(S2,{uid:'u1',name:NAME},{index:IDX,reauth:async()=>({}),deleteUser:async()=>{last++;}});let a=null;try{a=await P2.C.deleteAccount();}catch(e){a={code:e.code};}
          if(!(a.ok&&last===1&&!S2.docs.has('users/u1')&&a.left===(n==='two entries that differ'?0:1)))bad.push([n,'on the older rules',a]);else said.push(n+': '+a.left+' left');}}
    L.say(bad.length===0,'node TC-AC19ab (must not) a stranger cannot keep him from deleting his account: with '+CASES.map(x=>x[0]).join(', ')+' it finishes at the first tap, with our function there and without it, and nothing of him is left on these rules; on the older ones it finishes too, and counts what is left ('+said.join('; ')+')',bad);
    const X=require('../drive/rules').load(fs.readFileSync(process.env.CT_RULES||path.join(__dirname,'..','..','firestore.rules'),'utf8')),G=(o)=>({code:'EVIL1',status:'active',moves:[],result:null,chat:[],tc:null,createdAt:1,updatedAt:1,w:{uid:'uM',name:'M'},b:{uid:'u1',name:NAME},...o}),mk=(o)=>X.ask({op:'create',path:'games/EVIL1',uid:'uM',cur:null,next:G(o),docs:new Map([['mm/u1',{uid:'u1',status:'waiting'}]])}).ok,t=[mk({}),mk({chat:{}}),mk({moves:{}}),mk({chat:'',moves:''})];
    L.say(J(t)==='[true,false,false,false]','node TC-AC19ac and by the rules no game can be made whose chat or moves are no list (a game as the app makes it: '+(t[0]?'taken':'REFUSED')+'; a record or a text in their place: '+(t.slice(1).some(Boolean)?'TAKEN':'refused')+')',t);}
  // ════════ the page's lines alone, in node ════════
  if(on('node')||on('server')||on('server-node')){if(on('node'))L.say(!!(SRC.fac&&SRC.writer&&SRC.del),'node TC-AC19a DENOMINATOR the page under test ('+path.basename(IDX)+') has the lines: the Delete account door ('+SRC.fac.length+' letters), the writer of the account\'s document ('+SRC.writer.length+'), C._deleteAccount ('+SRC.del.length+'), the username claim ('+SRC.claim.length+')',{fac:SRC.fac.length,writer:SRC.writer.length,del:SRC.del.length,claim:SRC.claim.length});
    if(SRC.fac&&SRC.writer&&SRC.del){const er=(c)=>{const e=new Error(c);e.code=c;return e;};
      const mk=(o)=>{o=o||{};let mem=J(o.docs||footprint());const st=FS(()=>P(mem),(D)=>{mem=J(D);}),calls=[],how={confirm:o.confirm||'ok',last:o.last||'ok'},heard=[];
        const u={uid:UID,getIdTokenResult:async()=>{if(o.token==='dead')throw er('auth/network-request-failed');return {authTime:new Date(Date.now()-(o.ago==null?3*HOUR:o.ago)).toUTCString()};}},auth={currentUser:u};
        const reauth=async()=>{calls.push('confirm');if(how.confirm!=='ok')throw er(how.confirm);},delUser=async()=>{calls.push('last step');if(how.last!=='ok')throw er(how.last);auth.currentUser=null;};
        const C=new Function('return ({\n'+SRC.fac+'\n})')();C._late=()=>Promise.reject(new Error('cloud-not-ready'));if(C.onDocGone)C.onDocGone((id)=>heard.push(id));
        const waits=[],later=(f,ms)=>{waits.push(ms);return setTimeout(f,ms>=5000?25:ms);};   // a wait of ten seconds is asked for and over at once
        const srv=o.server||(async()=>{throw er('functions/not-found');}),asked=[],call=(f,name)=>async(d)=>{asked.push({name,d,gone:!st.get('users/'+UID),signed:!!auth.currentUser,last:calls.includes('last step')});return srv(name,d,st,auth);};   // default: a project where our function is not deployed
        new Function(...HEAD.concat(Object.keys(st.F)),SRC.writer+'\n'+SRC.claim+'\n'+SRC.srv+'\n'+SRC.del)(C,auth,{},{},reauth,delUser,{},()=>({}),call,later,...Object.values(st.F));
        const run=async()=>{try{const said=await C.deleteAccount();return {ok:true,said};}catch(e){return {code:(e&&(e.code||e.message))||String(e),docGone:!!(e&&e.docGone),late:!!(e&&e.late),sent:!!(e&&e.sent),fails:(e&&e.fails)||[]};}};
        const save=async(d)=>{try{await C._save(d);return 'done';}catch(e){return 'refused ('+((e&&(e.code||e.message))||e)+')';}},load=async()=>{try{return (await C._load())?'answered':'none';}catch(e){return 'refused ('+((e&&(e.code||e.message))||e)+')';}};
        const claim=async(h)=>{if(!C._handleClaim)return 'no claim';try{return 'claimed '+(await C._handleClaim(h));}catch(e){return 'refused ('+((e&&(e.code||e.message))||e)+')';}};
        return {C,st,how,calls,heard,auth,u,run,save,load,claim,waits,asked,mine:()=>st.get('users/'+UID),names:()=>left(st.docs(),UID),whole:()=>J(st.docs())===J(o.docs||footprint())};};
      // what a write of each kind does to the account after the deletion has answered: is there a document again?
      const KINDS=[['his progress',{ctProgress:{ct_elo:'900'}}],['his colours and hints',{theme:2,skin:1,hintprefs:{a:true}}],['his puzzles',{pz:{solved:{g1:1},xp:5}}],['the free looks',{coachfree:2}]];
      const writes=async(x)=>{const back=[];for(const [n,v] of KINDS){const r=await x.save(v);if(x.mine())back.push(n+' ('+r+')');x.st.set('users/'+UID,null);}const c=await x.claim('test_cc');if(x.mine()||x.st.get('usernames/test_cc'))back.push('a username ('+c+')');x.st.set('users/'+UID,null);x.st.set('usernames/test_cc',null);return back;};
      const goes=async(x)=>{const r=await x.save({ctProgress:{ct_elo:'901'}});const d=x.mine();return r==='done'&&!!d&&d.ctProgress.ct_elo==='901'&&(await x.load())==='answered';};   // the backup goes on: a write lands and a read answers
      if(on('node')){{const CODES=['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/network-request-failed','auth/web-storage-unsupported','auth/internal-error'],bad=[];
        for(const c of CODES){const x=mk({confirm:c}),r=await x.run();if(!(r.code==='ct/unconfirmed'&&!r.docGone&&x.whole()&&!x.calls.includes('last step')&&await goes(x)))bad.push(c+': '+(r.code||'ok')+(x.whole()?'':', documents removed')+(x.calls.includes('last step')?', the last step asked':''));}
        L.say(bad.length===0,'node TC-AC19b Google\'s window cannot be asked ('+CODES.length+' reasons) and the sign-in is three hours old: nothing is deleted, the app is told that as its own reason (ct/unconfirmed), the last step is never asked, and the backup goes on ('+(bad.join('; ')||'all')+')',bad);}
      {const a=mk({confirm:'auth/popup-blocked',ago:60e3}),ra=await a.run(),b3=mk({confirm:'auth/popup-blocked',ago:3*60e3+30e3}),rb=await b3.run(),c5=mk({confirm:'auth/popup-blocked',ago:5*60e3}),rc=await c5.run(),d=mk({confirm:'auth/popup-blocked',ago:60e3,token:'dead'}),rd=await d.run(),f=mk({confirm:'auth/popup-blocked',ago:-10*60e3}),rf=await f.run();
        L.say(ra.ok&&a.names().length===0&&a.calls.join()==='confirm,last step'&&rb.ok&&rc.code==='ct/unconfirmed'&&c5.whole()&&rd.code==='ct/unconfirmed'&&d.whole()&&rf.code==='ct/unconfirmed'&&f.whole(),'node TC-AC19c the same with a sign-in one minute old goes on to the end ('+(ra.ok?'deleted, '+a.names().length+' documents name him':ra.code)+'), and at three and a half minutes ('+(rb.ok?'deleted':rb.code)+'); at five minutes it does not ('+(rc.code||'deleted')+'), nor when the age cannot be read ('+(rd.code||'deleted')+') or lies ten minutes ahead ('+(rf.code||'deleted')+')',{ra,rb,rc,rd,rf});}
      {const CODES=['auth/popup-closed-by-user','auth/cancelled-popup-request','auth/user-mismatch'],bad=[];for(const c of CODES){const x=mk({confirm:c}),r=await x.run();if(!(r.code===c&&!r.docGone&&x.whole()&&await goes(x)))bad.push(c+': '+(r.code||'ok'));}
        L.say(bad.length===0,'node TC-AC19d the window closed, or another account chosen ('+CODES.length+' answers): nothing is deleted, the answer comes back as it is, and the backup goes on ('+(bad.join('; ')||'all')+')',bad);}
      for(const [id,last,what] of [['e','auth/requires-recent-login','Google wants a fresh sign-in at the last step'],['f','auth/network-request-failed','the line drops before the last step']]){
        const x=mk({last}),r=await x.run(),gone=!x.mine()&&x.names().length===0,ld=await x.load(),back=await writes(x);
        L.say(r.code===last&&r.docGone===true&&x.heard.join()===UID&&gone&&/^refused/.test(ld)&&back.length===0,'node TC-AC19'+id+' '+what+': every document of his is gone, the app is told the moment the account\'s document goes ('+(x.heard.join()||'not told')+') and on the answer ('+(r.docGone?'docGone':'NOT SAID')+'), and after it no read answers ('+ld+') and no write makes the document again ('+(back.join(', ')||'none of '+(KINDS.length+1)+' kinds')+')',{r,gone,ld,back});}
      {const x=mk({last:'auth/requires-recent-login'});await x.run();x.how.confirm='auth/popup-closed-by-user';const r2=await x.run(),back=await writes(x);x.how.confirm='ok';x.how.last='ok';const r3=await x.run();
        L.say(r2.code==='auth/popup-closed-by-user'&&r2.docGone===true&&back.length===0&&r3.ok===true&&x.names().length===0&&x.calls[x.calls.length-1]==='last step','node TC-AC19g a second try he closes is said with what is already gone ('+(r2.docGone?'docGone':'NOT SAID')+') and keeps the hold ('+(back.join(', ')||'nothing written')+'); a third try finishes ('+(r3.ok?'deleted':r3.code)+')',{r2,back,r3});}
      {const x=mk();x.st.how.refuse={friends:'permission-denied'};const r=await x.run(),d=x.mine(),ok=await goes(x);
        L.say(r.code==='partial'&&!r.docGone&&!!d&&x.heard.length===0&&!x.calls.includes('last step')&&ok,'node TC-AC19h a step the service refuses: his progress is still in the account ('+(d?'the document is there':'GONE')+'), the app is not told it is gone, the last step is not asked, and the backup goes on ('+(ok?'a write lands':'HELD')+')',{r,ok});}
      {const x=mk();x.auth.currentUser=null;const r=await x.run();x.auth.currentUser=x.u;const ok1=await goes(x),y=mk();delete y.C._deleteAccount;const r2=await y.run(),ok2=await goes(y);
        L.say(r.code==='signin'&&ok1&&r2.code==='cloud-not-ready'&&ok2,'node TC-AC19i with no sign-in ('+r.code+') and with the sign-in files not in ('+r2.code+') nothing is deleted and the backup goes on ('+(ok1&&ok2?'both':'HELD')+')',{r,r2,ok1,ok2});}
      {const x=mk(),r=await x.run(),d=x.st.docs(),g=d['games/GAME1'];
        L.say(r.ok===true&&x.names().length===0&&x.calls[0]==='confirm'&&x.calls[x.calls.length-1]==='last step'&&!!g&&g.w.name==='Deleted player'&&g.chat.length===1,'node TC-AC19j THE CONTROL the whole deletion: Google confirms first and the sign-in account goes last ('+x.calls.join(', ')+'), no document names him ('+x.names().length+'), and the game he sat in stays for the other player with his name and words taken out',{r,left:x.names(),g});}}
      // ════════ a line that hangs (SS7) ════════
      if(on('node')||on('late')){const T='late ';
        {const x=mk();x.st.how.hang='mm/';const r=await Promise.race([x.run(),new Promise(ok=>setTimeout(()=>ok({code:'IT NEVER FINISHED',fails:[]}),4000))]),behind=x.st.log.filter(l=>/^(friendReqs|friends|usernames|tournaments)/.test(l[1])).length,d=x.mine(),ok=!!d&&await goes(x),wait=[...new Set(x.waits.filter(ms=>ms>=5000))].join();
          L.say(r.code==='partial'&&r.late===true&&!r.sent&&!r.docGone&&behind===0&&!!d&&ok&&x.asked.length===0&&!x.calls.includes('last step')&&wait==='20000','node '+T+'TC-WB12o his place in Quick match is neither removed nor refused: after '+(+wait/1000||0)+' seconds the deletion ends as not done ('+r.code+(r.late?', late':'')+'), nothing is tried behind it ('+behind+' lists asked, our server '+x.asked.length+' times), his progress is still there and the backup goes on ('+(ok?'a write lands':'HELD')+')',{r,behind,wait});}
        {const x=mk();x.st.how.hang='users/';const r=await Promise.race([x.run(),new Promise(ok=>setTimeout(()=>ok({code:'IT NEVER FINISHED',fails:[]}),4000))]),before=J(x.mine()),s=await x.save({ctProgress:{ct_elo:'902'}}),c=await x.claim('test_cc'),same=J(x.mine())===before,early=x.heard.join();
          (x.st.how.held||[]).forEach(f=>f());x.st.how.hang='';await new Promise(ok=>setTimeout(ok,30));const gone=!x.mine(),told=x.heard.join(),back=await writes(x),r2=await x.run();
          L.say(r.code==='partial'&&r.late&&r.sent&&!r.docGone&&early===''&&same&&/^refused/.test(c)&&gone&&told===UID&&back.length===0&&r2.ok===true&&x.names().length===0,'node '+T+'TC-WB12o the removal of his progress is on its way unanswered: he is told that the account is not deleted yet, and nothing is written behind it ('+(same?'nothing':'SOMETHING')+'); it lands when the line is back, the app is told then ('+(told||'NOT TOLD')+'), no write makes the document again ('+(back.join(', ')||'none')+'), and the next tap finishes ('+(r2.ok?'deleted':r2.code)+')',{r,s,c,same,gone,told,back,r2});}
        {const x=mk();x.st.how.memory='later';/* the line goes once his subscription has been asked (B44, AO-13: without that answer nothing is begun, gate 512) */const r=await x.run(),left0=['friends/f1','usernames/test_player','tournaments/t1'].filter(p=>x.st.has(p)).length;x.st.how.memory=false;const d=x.mine(),r2=await x.run();
          L.say(r.code==='partial'&&r.late===true&&!!d&&left0===3&&!x.calls.slice(0,-2).includes('last step')&&r2.ok===true&&x.names().length===0,'node '+T+'TC-WB12o a list that comes out of the phone\'s memory is not the account\'s: the deletion stops there ('+(r.code||'IT WENT ON TO THE END')+'), his friendship, his username and his place in a tournament are not taken for removed ('+left0+' of 3 stand, his progress too), and with the line back the next tap removes them all ('+(x.names().join(' ')||'none left')+')',{r,left0,r2});}}
      // ════════ what only our server may remove (AC23) ════════
      if(on('server')||on('server-node')){const T='server ',FN=path.join(__dirname,'..','..','functions'),docs=()=>Object.assign({},footprint(),SV.kept(UID),SV.kept('u-other')),ours=(x)=>Object.keys(x.st.docs()).filter(p=>/^(customers|ownerGrants|_limits)\//.test(p)&&p.includes(UID)),other=J(SV.kept('u-other')),his=(x)=>J(Object.fromEntries(Object.keys(SV.kept('u-other')).map(p=>[p,x.st.get(p)])));
        const real=async(name,d,st,auth)=>{const f=SV.load(FN,{keys:()=>Object.keys(st.docs()),get:(p)=>st.get(p),put:(p,v)=>st.set(p,v),del:(p)=>st.set(p,null)}),r=await f.call(name,auth.currentUser&&auth.currentUser.uid,d);if(r.e)throw er('functions/'+r.e.code);return {data:r.r};};
        const done=(x,r)=>r.ok===true&&x.calls[x.calls.length-1]==='last step'&&x.names().filter(p=>!/^(customers|ownerGrants|_limits)\//.test(p)).length===0;
        {const x=mk({docs:docs(),server:real}),n=ours(x).length,r=await x.run(),q=x.asked[0]||{},any=Object.keys(x.st.docs()).filter(p=>p.includes(UID)||(!/^games\//.test(p)&&J(x.st.get(p)).includes(UID)));
          L.say(!!SRC.srv&&n===14&&done(x,r)&&r.said.serverLeft===false&&any.length===0&&his(x)===other&&x.asked.length===1&&q.name==='accountLeftovers'&&q.gone&&q.signed&&!q.last&&J(q.d)==='{}',T+'TC-AC23o our function is there: of the '+n+' documents only our server may remove none is left, nor anything else under his id ('+(any.join(' ')||'none')+'); it was asked once, with his progress already gone ('+q.gone+') and he still signed in ('+q.signed+'), and the other player\'s documents stand as they were',{any,asked:x.asked,said:r.said});}
        {const no=(c)=>async()=>{throw er(c);},WAYS=[['not deployed',no('functions/not-found')],['not reached',no('functions/internal')],['it refuses',no('functions/failed-precondition')],['it says nothing',async()=>({data:null})],['it says no',async()=>({data:{ok:false}})]],bad=[];
          for(const [w,srv] of WAYS){const x=mk({docs:docs(),server:srv}),r=await x.run();if(!(done(x,r)&&r.said.serverLeft===true&&ours(x).length===13/* the open checkout is the page's own step */&&his(x)===other))bad.push(w+': '+(r.code||'finished, serverLeft '+(r.said||{}).serverLeft)+', '+ours(x).length+' left');}
          L.say(bad.length===0,T+'TC-AC23p '+WAYS.map(x=>x[0]).join(', ')+': the deletion finishes each time, everything the page itself removes is gone, and the answer says that our server\'s part is not done ('+(bad.join('; ')||'all '+WAYS.length)+')',bad);}
        {const x=mk({docs:docs(),server:()=>new Promise(()=>{})}),r=await Promise.race([x.run(),new Promise(ok=>setTimeout(()=>ok({code:'IT NEVER FINISHED'}),4000))]);
          L.say(done(x,r)&&r.said.serverLeft===true&&x.waits.filter(ms=>ms>=5000&&ms!==20000/* RE-KEYED by SS7 (B43): each step of the page's own has a limit of twenty seconds now */).join()==='10000',T+'TC-AC23q it never answers: the page waits '+(x.waits.filter(ms=>ms>=5000&&ms!==20000).map(ms=>ms/1000).join(' and ')||'0')+' seconds and not longer, then the deletion finishes and says the same ('+(r.code||'serverLeft '+(r.said||{}).serverLeft)+')',{r,waits:x.waits});}
        {const a=mk({docs:docs(),server:real,confirm:'auth/popup-closed-by-user'}),ra=await a.run(),b=mk({docs:docs(),server:real});b.st.how.refuse={friends:'permission-denied'};const rb=await b.run(),c=mk({docs:docs(),server:real,last:'auth/network-request-failed'}),rc=await c.run();c.how.last='ok';const rc2=await c.run();
          L.say(!ra.ok&&a.asked.length===0&&ours(a).length===14&&rb.code==='partial'&&b.asked.length===0&&ours(b).length===13&&rc.docGone===true&&ours(c).length===0&&rc2.ok===true&&rc2.said.serverLeft===false&&c.asked.length===2,T+'TC-AC23r a deletion that stopped before asks it for nothing: closed by him ('+a.asked.length+' asked), a step refused ('+b.asked.length+'); one that stopped after it and is tapped again asks once more and finishes ('+(rc2.code||'serverLeft '+(rc2.said||{}).serverLeft)+')',{ra,rb,rc,rc2});}}}}

  // ════════ the reader's case: the last step wants a fresh sign-in ════════
  if(on('again')){const T='again ',b=await launch('again',{how:{confirm:'ok',last:'auth/requires-recent-login'}});await pre(b,T);
    const r=await del(b),a=await absent(b);
    L.say(!!r.go&&/^Your data was removed from your account, but Google needs you to confirm it is you before the sign-in account itself can go\. Tap Delete my account again and choose your account\. This device keeps its copy until then\.$/.test(r.msg||'')&&a.gone&&a.names.length===0&&(await signed(b))==='Account','again TC-AC19l stopped at Google\'s last step, the words say what is removed and what is not ("'+r.msg+'"), every document of his is gone ('+(a.gone?'none':a.has)+(a.names.length?', still naming him: '+a.names.join(' '):'')+'), and he is still signed in',{r,a});
    await b.settle(20500);await ev(b,()=>{window.dispatchEvent(new Event('focus'));});let t=await quiet(b,T,'TC-AC19n','he looks away and comes back, 21 seconds after the deletion and more since the last read',r.at,2500);
    await mark(b,NEW);t=await quiet(b,T,'TC-AC19m','one lesson marked here, 5 seconds on',t,5000);
    await HOW(b,{confirm:'auth/popup-closed-by-user',last:'ok'});const r2=await del(b);await mark(b,'Vienna Game');
    L.say(/^Your data is already removed from your account; the sign-in account itself is still there\. Tap Delete my account again and choose your account\.$/.test(r2.msg||''),'again TC-AC19o a second try he closes says what is already gone ("'+r2.msg+'")',r2);
    await quiet(b,T,'TC-AC19o','after it, another lesson marked, 4 seconds on',r2.at,4000);
    // the app opened again: the page's own hold is gone with the page, the mark on the phone holds
    const n0=await OPENS(b);await b.open();await drawn(b);const txt=await till(b,async()=>{const x=await screen(b);return /signed out on this device/.test(x||'')?x:null;},9000);await b.settle(1500);const who=await signed(b),seen=await LS(b,'ct_docseen'),a2=await absent(b),q2=await CALLS(b,0),kept=Object.keys(P(await LS(b,'ct_learnprog'))||{});
    await sheet(b);const panel=await says(b,'[data-ct="acct-left"]');
    L.say((await OPENS(b))===n0+1&&who==='Sign in'&&/Your account's data was deleted, so you are signed out on this device\. Open Account to remove what is left on it\./.test(txt||'')&&a2.gone&&a2.names.length===0&&!q2.some(c=>c[0]==='save'||/^username claimed/.test(c[0]))&&seen==='gone'&&kept.includes(OLD),'again TC-AC19p the app opened again: he is signed out ('+who+') and told, nothing is written ('+(a2.gone?'no document':'IT IS BACK with '+a2.has)+'; '+(q2.filter(c=>c[0]==='save').length)+' saves), and his progress is still on this phone ('+kept.join(',')+')',{who,seen,a2,q2:q2.map(c=>c[0])});
    L.say(/^Your account's data was deleted\. What it left on this device is still here\. Signing in again removes it and starts a new, empty account\./.test(panel||''),'again TC-AC19p the Account sheet says what is left and what a sign-in does ("'+(panel||'no such words').slice(0,170)+'")',panel);
    const n1=await OPENS(b),si=await click(b,'button','Sign in with Google');await till(b,async()=>(await OPENS(b))>n1,9000);await drawn(b);await landed(b);await b.settle(1200);
    const d3=await MINE(b),l3=lessons(d3),here=Object.keys(P(await LS(b,'ct_learnprog'))||{});
    L.say(!!si&&(await OPENS(b))>n1&&(await signed(b))==='Account'&&!!d3&&!l3.includes(OLD)&&!l3.includes(NEW)&&((d3.ctProgress||{}).ct_ccuser||'')!==LINKED&&!here.includes(OLD)&&(await LS(b,'ct_ccuser'))!==LINKED,'again TC-AC19q signing in again clears what the deleted account left on the phone (lessons here: '+(here.join(',')||'none')+') and starts an empty account (its lessons: '+(l3.join(',')||'none')+', its linked name: '+(((d3||{}).ctProgress||{}).ct_ccuser||'none')+')',{si,d3:d3&&Object.keys(d3),l3,here});
    errs(b,T);await b.close();}

  // ════════ the line drops before the last step, after a fresh sign-in; the three saves that passed no gate ════════
  if(on('stop')){const T='stop ',b=await launch('stop',{ago:60e3,how:{confirm:'auth/popup-blocked',last:'auth/network-request-failed'}});await pre(b,T);
    const r=await del(b),a=await absent(b);
    L.say(!!r.go&&/^Your data was removed from your account, but the sign-in account itself could not be removed \(auth\/network-request-failed\)\. Check your connection and tap Delete my account again\.$/.test(r.msg||'')&&a.gone&&a.names.length===0,'stop TC-AC19r Google\'s window cannot be asked, he signed in a minute ago, and the line drops before the last step: the words say what is removed and what is not ("'+r.msg+'"), and every document of his is gone ('+(a.gone?'none':a.has)+')',{r,a});
    await click(b,'[data-ct="acct-delete-cancel"]');await b.settle(300);await shut(b);await goHome(b);
    // (s) a free look at the Coach: Home's own row
    const f0=+(await LS(b,'ct_coachfree'))||0,look=await click(b,'button','Your coach: today');await b.settle(400);const f1=+(await LS(b,'ct_coachfree'))||0;
    L.say(!!look&&f1===f0+1,'stop TC-AC19s PRECONDITION a free look at the Coach was taken on Home (the count here '+f0+' to '+f1+')',{look,f0,f1});
    let t=await quiet(b,T,'TC-AC19s','the free look, 2.5 seconds on',r.at,2500);
    // (u) the first save of a sign-in: the sign-in answers again with the document gone
    await ev(b,()=>window.__g596.emit());t=await quiet(b,T,'TC-AC19u','the sign-in answers again, the account having no document',t,1500);
    // (t) a hint choice, in a lesson's practice
    await shut(b);await goHome(b);
    const h0=await LS(b,'ct_hintprefs');await click(b,'[data-ct="home-today"]');await b.settle(1200);await click(b,'button','^Watch the moves');await b.settle(500);await click(b,'[data-ct="lesson-try"]');await b.settle(900);
    const sw=await click(b,'[data-ct="lesson-hints"]');await b.settle(300);const h1=await LS(b,'ct_hintprefs');
    L.say(!!sw&&h1!==h0&&!!h1,'stop TC-AC19t PRECONDITION the hint switch of a lesson was reached and the choice is on this phone ('+(h0||'none')+' to '+(h1||'none')+')',{sw,h0,h1});
    t=await quiet(b,T,'TC-AC19t','the hint choice, 2 seconds on',t,2000);
    // (v) Sign out, keeping what is on the phone
    await click(b,'[data-ct="lesson-close"]');await b.settle(600);await goHome(b);await sheet(b);const so=await click(b,'[data-ct="acct-signout"]');await b.settle(400);const tick=await click(b,'[data-ct="acct-signout-wipe"]');await b.settle(300);
    const t1=await NOW(b),go=await click(b,'[data-ct="acct-signout-go"]');const out=await till(b,async()=>(await signed(b))==='Sign in',5000);const took=(await NOW(b))-t1;await b.settle(600);
    const unsent=await says(b,'[data-ct="acct-signout-unsent"]');await sheet(b);const panel=await says(b,'[data-ct="acct-left"]'),a3=await absent(b),kept=Object.keys(P(await LS(b,'ct_learnprog'))||{});
    L.say(!!so&&!!tick&&!!go&&!!out&&took<4000&&unsent===null&&a3.gone&&kept.includes(OLD)&&/^Your account's data was deleted\. What it left on this device is still here\. Signing in again removes it and starts a new, empty account\./.test(panel||''),'stop TC-AC19v Sign out, keeping what is on this phone: he is signed out in '+took+' ms with no question about a backup that could not be sent, nothing is written, his progress is still here ('+kept.join(',')+'), and the Account sheet says what the account left and what a sign-in does ("'+(panel||'no such words').slice(0,150)+'")',{so,tick,go,out,took,unsent,a3});
    const n1=await OPENS(b),si=await click(b,'button','Sign in with Google');await till(b,async()=>(await OPENS(b))>n1,9000);await drawn(b);await landed(b);await b.settle(1200);
    const d3=await MINE(b),l3=lessons(d3),here=Object.keys(P(await LS(b,'ct_learnprog'))||{});
    L.say(!!si&&(await OPENS(b))>n1&&(await signed(b))==='Account'&&!!d3&&!l3.includes(OLD)&&((d3.ctProgress||{}).ct_ccuser||'')!==LINKED&&!here.includes(OLD),'stop TC-AC19q signing in again clears what the deleted account left on the phone (lessons here: '+(here.join(',')||'none')+') and starts an empty account (its lessons: '+(l3.join(',')||'none')+', its linked name: '+(((d3||{}).ctProgress||{}).ct_ccuser||'none')+')',{si,l3,here});
    await HOW(b,{confirm:'auth/popup-blocked',last:'ok'});const r4=await del(b);await drawn(b);await b.settle(900);const d4=await DOCS(b);
    L.say(!!r4.go&&r4.reloaded&&(await signed(b))==='Sign in'&&left(d4,UID).length===0,'stop TC-AC19w Delete my account, tapped within those minutes, finishes without Google\'s window: he is signed out and no document names him ('+(left(d4,UID).join(' ')||'none')+')',{r4,left:left(d4,UID)});
    errs(b,T);await b.close();}

  // ════════ after a half-way stop, Sign out as it stands (Remove my data ticked), with a change that never went up ════════
  if(on('out')){const T='out ',b=await launch('out',{ago:60e3,how:{confirm:'auth/popup-blocked',last:'auth/network-request-failed'}});await pre(b,T);
    const r=await del(b);await mark(b,NEW);await b.settle(600);await click(b,'[data-ct="acct-delete-cancel"]');await b.settle(300);
    const n0=await OPENS(b),so=await click(b,'[data-ct="acct-signout"]');await b.settle(400);const ticked=await ev(b,()=>{const e=document.querySelector('[data-ct="acct-signout-wipe"]');return e?!!e.checked:null;});
    const t1=await NOW(b),go=await click(b,'[data-ct="acct-signout-go"]');const re=await till(b,async()=>(await OPENS(b))>n0||(await says(b,'[data-ct="acct-signout-unsent"]'))!==null,9000);const took=(await NOW(b))-t1,unsent=await says(b,'[data-ct="acct-signout-unsent"]');
    await drawn(b);await b.settle(900);const a=await absent(b),here=await LS(b,'ct_learnprog');
    L.say(!!r.go&&!!so&&ticked===true&&!!go&&!!re&&unsent===null&&took<4000&&(await OPENS(b))>n0&&(await signed(b))==='Sign in'&&a.gone&&a.names.length===0&&Object.keys(P(here)||{}).length===0 /* the app that starts on the cleared phone writes an empty record */,'out TC-AC19v Sign out as it stands (Remove my data ticked), with a lesson marked since the stop: no question about a backup that could not be sent ('+(unsent===null?'none':'"'+unsent.slice(0,60)+'"')+'), signed out and the phone cleared in '+took+' ms, and nothing is written ('+(a.gone?'no document':'IT IS BACK with '+a.has)+')',{so,ticked,go,took,unsent,a,here});
    await sheet(b);const si=await click(b,'button','Sign in with Google');await till(b,async()=>(await signed(b))==='Account',6000);await landed(b);await b.settle(1500);const d2=await MINE(b),l2=lessons(d2);
    L.say(!!si&&!!d2&&l2.length===0&&((d2.ctProgress||{}).ct_ccuser||'')!==LINKED,'out TC-AC19q signing in after it starts an empty account (its lessons: '+(l2.join(',')||'none')+', its linked name: '+(((d2||{}).ctProgress||{}).ct_ccuser||'none')+')',{si,d2:d2&&Object.keys(d2),l2});
    errs(b,T);await b.close();}

  // ════════ nothing was deleted: the words, and the backup goes on ════════
  if(on('none')){const T='none ',b=await launch('none',{how:{confirm:'auth/popup-blocked',last:'ok'}});await pre(b,T);const whole=J(footprint());
    const reaches=async(name)=>{await mark(b,name);return !!(await till(b,async()=>lessons(await MINE(b)).includes(name),9000));};
    const same=async()=>{const d=await DOCS(b),f=footprint();return Object.keys(f).every(p=>p==='users/'+UID?!!d[p]&&lessons(d[p]).includes(OLD)&&d[p].ctProgress.ct_ccuser===LINKED:J(d[p])===J(f[p]));};
    const r1=await del(b),s1=await same(),g1=await reaches(NEW);
    L.say(/^Nothing was deleted: Google could not confirm it is you\. Sign out, sign in again and tap Delete my account within a few minutes\.$/.test(r1.msg||'')&&s1&&g1&&(await signed(b))==='Account','none TC-AC19x Google\'s window cannot be asked and he signed in three hours ago: the app says nothing was deleted and how to get there ("'+r1.msg+'"), every document is as it was ('+(s1?'all':'NOT ALL')+'), and a lesson marked after it reaches the account ('+(g1?'it does':'HELD')+')',{r1,s1,g1});
    await HOW(b,{confirm:'auth/popup-closed-by-user',last:'ok'});const r2=await del(b),s2=await same(),g2=await reaches('Vienna Game');
    L.say(/^Nothing was deleted: the Google confirmation was closed or a different account was chosen\.$/.test(r2.msg||'')&&s2&&g2,'none TC-AC19x he closes Google\'s window: the app says nothing was deleted ("'+r2.msg+'"), every document is as it was ('+(s2?'all':'NOT ALL')+'), and a lesson marked after it reaches the account ('+(g2?'it does':'HELD')+')',{r2,s2,g2});
    await HOW(b,{confirm:'ok',last:'ok'});await ev(b,()=>{window.__g596.store.how.refuse={friends:'permission-denied'};});const r3=await del(b),d3=await MINE(b),g3=await reaches('Four Knights Game');
    L.say(/^Could not finish deleting \(partial\)\. Your progress is still in your account; what was already removed stays removed\. Check your connection and tap Delete my account again\.$/.test(r3.msg||'')&&!!d3&&lessons(d3).includes(OLD)&&g3,'none TC-AC19x a step the service refuses: the app says what stays and what does not ("'+r3.msg+'"), his progress is still in the account ('+(d3?lessons(d3).join(','):'GONE')+'), and a lesson marked after it reaches the account ('+(g3?'it does':'HELD')+')',{r3,g3});
    errs(b,T);await b.close();}

  // ════════ a line that hangs, with the app (SS7) ════════
  if(on('late')){const T='late ',LATE=1500,b=await launch('late',{how:{confirm:'ok',last:'ok'}});await pre(b,T);const NOT=/^Your account is not deleted yet: no answer came\. Check your connection and tap Delete my account again\.$/,hang=(p)=>ev(b,(p)=>{const h=window.__g596.store.how;h.hang=p;if(!p)for(const f of (h.held||[]).splice(0))f();},p);
    await ev(b,(ms)=>{window.__ctNetLateMs=ms;},LATE);await hang('mm/');const r=await del(b),d=await MINE(b);await mark(b,NEW);const up=!!(await till(b,async()=>lessons(await MINE(b)).includes(NEW),9000));
    L.say(!!r.go&&NOT.test(r.msg||'')&&r.took<LATE+4000&&!!d&&lessons(d).includes(OLD)&&up,T+'TC-WB12o a removal that nobody answers: "Deleting your account…" ends after '+Math.round(r.took/100)/10+' s (the wait set to '+LATE/1000+') and he reads "'+(r.msg||'NOTHING')+'"; his progress is still in the account, and a lesson marked after it reaches it ('+(up?'it does':'HELD')+')',{r,up});
    await hang('');await hang('users/');const r2=await del(b);await mark(b,'Vienna Game');await b.settle(5000);const q=await ASKED(b,r2.at),d2=await MINE(b);await hang('');await b.settle(600);const a=await absent(b),r3=await del(b);await drawn(b);await b.settle(900);const d3=await DOCS(b);
    L.say(NOT.test(r2.msg||'')&&q.length===0&&!!d2&&!lessons(d2).includes('Vienna Game')&&a.gone,T+'TC-WB12o the removal of his progress is on its way when the wait ends: the same words ("'+(r2.msg||'NOTHING').slice(0,60)+'..."), and nothing is sent behind it ('+(q.join(', ')||'no call')+'); with the line back it lands ('+(a.gone?'the document is gone':'IT STANDS')+')',{r2,q,a});
    L.say(!!r3.go&&r3.reloaded&&left(d3,UID).length===0&&(await signed(b))==='Sign in',T+'TC-WB12o and the next tap finishes: no document names him ('+(left(d3,UID).join(' ')||'none')+'), and he is signed out',{r3,left:left(d3,UID)});
    errs(b,T);await b.close();}

  // ════════ what only our server may remove, with the app: the sentence he reads (AC23) ════════
  if(on('server')||on('server-app')){const T='server ',KEPT=SV.kept(UID),mine=(d)=>Object.keys(d).filter(p=>p.includes(UID)||(p.indexOf('games/')!==0&&J(d[p]).includes('"'+UID+'"'))),out=[];
    for(const [way,words,most] of [['there',/^Your account and its data are deleted\.$/,0],['not deployed',/^Your account and your progress are deleted\.$/,13],['slow',/^Your account and your progress are deleted\.$/,13]]){
      const b=await launch('server-'+way.split(' ')[0],{docs:Object.assign({},footprint(),KEPT),left:Object.keys(KEPT),how:{confirm:'ok',last:'ok',server:way}});await pre(b,T+way+': ');
      const r=await del(b);await drawn(b);await b.settle(600);const d=await DOCS(b),left1=mine(d),who=await signed(b),said=(P(await ev(b,()=>sessionStorage.getItem('g596said')))||[]).filter(x=>x[0]&&!/^Deleting your account/.test(x[0])).map(x=>x[0]),again=(await screen(b)||'').includes(said[0]||'(nothing)'),took=(P(await ev(b,()=>sessionStorage.getItem('g596said')))||[]).reduce((n,x)=>/^Deleting your account/.test(x[0])?{a:x[1]}:n&&n.a&&!n.ms&&x[0]?{a:n.a,ms:x[1]-n.a}:n,null);
      out.push({way,said,again,ms:(took||{}).ms,left:left1.length,who,errs:b.errs.slice(0,2),ok:!!r.go&&r.reloaded&&said.length===1&&words.test(said[0])&&again&&left1.length===most&&who==='Sign in'&&!!took&&(way==='slow'?took.ms>=9500&&took.ms<=16000:took.ms<9000)});await b.close();}
    L.say(out.every(x=>x.ok),T+'TC-AC23s with the app, in all three the account is deleted, he is signed out, and the sentence he reads is true; it stands in the sheet and again when the app has started anew: '+out.map(x=>x.way+' "'+(x.said.join(' / ')||'NOTHING SAID')+'" after '+Math.round((x.ms||0)/100)/10+' s'+(x.again?'':', NOT SAID AGAIN')+', '+x.left+' documents of his left').join('; '),out);
    L.say(out.every(x=>x.errs.length===0),T+'TC-AC19z zero app errors, all three',out.map(x=>x.errs));
    /* AO-14: another player's tournament will not let go of him, and our function is not there */
    {const b=await launch('left',{how:{confirm:'ok',last:'ok',server:'not deployed'}});await pre(b,T+'left: ');await ev(b,()=>{window.__g596.store.how.refuse={'update tournaments/t1':'permission-denied'};});const r=await del(b);await drawn(b);await b.settle(500);const said=(P(await ev(b,()=>sessionStorage.getItem('g596said')))||[]).filter(x=>x[0]&&!/^Deleting your account/.test(x[0])).map(x=>x[0]);
      L.say(!!r.go&&r.reloaded&&said.length===1&&said[0]==='Your account and your progress are deleted. Your name could not be taken out of 1 game or tournament of another player.'&&!(await DOCS(b))['users/'+UID],T+'TC-AC19ad and where his name stays in a tournament of another player the sentence says so: "'+(said.join(' / ')||'NOTHING SAID')+'"',{said,r});errs(b,T);await b.close();}}

  // ════════ THE CONTROL: the last step succeeds ════════
  if(on('whole')){const T='whole ',b=await launch('whole',{how:{confirm:'ok',last:'ok'}});await pre(b,T);
    const r=await del(b);await drawn(b);await b.settle(900);const d=await DOCS(b),here=await LS(b,'ct_learnprog'),own=await LS(b,'ct_owner');
    L.say(!!r.go&&r.reloaded&&left(d,UID).length===0&&!!d['games/GAME1']&&d['games/GAME1'].w.name==='Deleted player'&&Object.keys(P(here)||{}).length===0&&own===null&&(await signed(b))==='Sign in','whole TC-AC19y THE CONTROL the last step succeeds: no document names him ('+(left(d,UID).join(' ')||'none')+'), the phone is cleared (his lessons here: '+(here||'none')+'), and he is signed out',{r,left:left(d,UID),here,own});
    await sheet(b);const si=await click(b,'button','Sign in with Google');await till(b,async()=>(await signed(b))==='Account',6000);await landed(b);await b.settle(1500);
    const d2=await DOCS(b),id2=UID+'-2',m2=d2['users/'+id2],l2=lessons(m2);
    L.say(!!si&&!!m2&&!d2['users/'+UID]&&l2.length===0&&((m2.ctProgress||{}).ct_ccuser||'')!==LINKED&&left(d2,UID).length===0,'whole TC-AC19y a sign-in after the finished deletion starts a fresh, empty account under a new id ('+(m2?'users/'+id2+' with '+Object.keys(m2).join(' ')+', lessons: '+(l2.join(',')||'none'):'NO ACCOUNT')+'), and the old one stays deleted',{si,m2:m2&&Object.keys(m2),l2});
    errs(b,T);await b.close();}
},'596-a-deletion-that-stops-half-way-puts-nothing-back-into-the-account');
