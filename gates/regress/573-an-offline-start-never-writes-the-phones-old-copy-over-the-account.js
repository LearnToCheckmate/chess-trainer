'use strict';
// gates/regress/573-an-offline-start-never-writes-the-phones-old-copy-over-the-account.js - A PHONE THAT COULD NOT READ THE ACCOUNT NEVER WRITES OVER IT. TC-AC17a..z, story US-R388.
//
// WHY [batch 18 #557 B2, AC17; jobs/an-offline-start-never-writes-the-phones-old-copy-over-the-account-2026-12-23; the final read's findings ACCOUNT2-1 and ACCOUNT2-2,
// claude/agents/handover-557/account2.md]: (1) index.html read the account with getDoc. On a line that carries nothing Firestore refuses that read only while nothing waits to go up;
// with one small save waiting (the board colours go up 0.8 s after sign-in, a puzzle 1 s after it is solved) it ANSWERS, from its own cache, with that save's fields and no others.
// The app took the answer for the whole account: no progress in it, so nothing to merge; the pull counted as done, and the phone's whole old copy went into the queue with this
// phone's change times. When the line came back each value replaced the account's: what his other phone had done since was gone. (2) On a phone whose store is full a signed-in
// player's new progress was neither kept on the phone nor sent: the store's wrap threw before the change was timed, counted or pushed, and the backup read only the store.
// (3) And his solved puzzles came down once, at sign-in, while the day's list of counted puzzles (PZ17) comes down with every backup: a puzzle his other phone solved an hour ago
// was 'counted today' here and not 'solved' here, so solving it read 'Now it counts toward your rank' where it is a practice run (gate 500, TC-PZ17i, is seat B13's).
//
// NO LIVE SERVICE, AND THE REAL index.html: the four Firebase files it imports from www.gstatic.com are answered here by stand-ins (gates 171, 428, 435 and 513's way), so the
// page's own bridge (CTCloud._load, _save) is what runs. THE STORE'S STAND-IN IS A MODEL OF WHAT THE SDK WAS SEEN TO DO (firebase 10.12.2, the reader's fs-offline.js against a
// closed port, and readDocumentViaSnapshotListener in its source):
//   a write is in the cache at once and its promise ends only when the server has it; while the line is dead it waits;
//   getDoc on a dead line: nothing waiting for that document = refused, code 'unavailable'; something waiting = it ANSWERS, exists, metadata.fromCache true, with the waiting
//     writes' fields only (an eager memory cache keeps nothing of a read that is over);
//   getDocFromServer on a dead line = refused, code 'unavailable', whatever the cache holds;
//   set with merge: a map is merged field by field down to its leaves, an EMPTY map and everything else replaces what was there;
//   the line back: what waited goes up in the order it was written.
// Lines (i) of each block hold the stand-in to that, so a red further down is the app's and a green is not the stand-in's gift.
//
// GEOMETRY: kunal761 (his phone, R19). Nothing here is a matter of size but one line: the words a full phone shows, read whole at his phone, at 320x568 and sideways (812x375).
// THE ENGINE BRANCH: no line reads an engine's answer; ct_pool '3' keeps the review pool off.
// INPUT SPACE. VISITS: a phone with an old copy of every kind of synced value (a level and a rating, a streak, lessons, achievements, ticks, a list of mistakes, sound) and an
//   account another phone changed later in each, with one value this phone changed last; the line dead from the start with the board colours' save waiting (route a); the line
//   dropping with the app open, then a save and a backup (route b); no connection at all and Firebase never started (WB12), then back; a full store, signed in, with the line up
//   and with it dead; a second phone that solved a puzzle today. NEVER VISITS: the real SDK and its IndexedDB cache (the app uses the memory cache), Safari, Firebase Auth on a dead
//   line (the stand-in hands over the kept user, as the SDK's reloadAndSetCurrentUserOrClear does on a network error: read, not run), an older app on the other phone.
//
// 'load' - index.html's OWN TWO LINES that read and write the account, alone, over the model, in node (no browser):
//  TC-AC17b PRECONDITION (i) the stand-in answers as the SDK does on a dead line (nothing waiting: refused; one save waiting: answered from the cache with that save's fields and
//           no more; asked of the server: refused) and merges as set-with-merge does (two maps joined field by field; an empty map replaces the whole map).
//  TC-AC17y (must not) the page's read of the account is refused on a dead line, with nothing waiting and with one save waiting; with the line up it gives the whole account, the
//           waiting save in it; an account with no document, and nobody signed in, give nothing.
// 'dead' - THE LINE IS DEAD WHEN THE APP OPENS, signed in (route a). One small save waits when the first read is answered, 2.5 s in: the count of free Coach looks.
//  RE-KEYED [batch 18 AC19, jobs/a-deletion-that-stops-half-way-puts-nothing-back-into-the-account-2026-12-23]: the app used to send that count itself 1.5 s after sign-in, past every
//  gate; since AC19 it waits for the account's copy as the rest does, so nothing of the app's waits at a dead start. The fault this block is about needs a save waiting (the read is
//  answered from the cache only then), so THE GATE PUTS THAT ONE SAVE IN THE QUEUE ITSELF, as the app did; on a tree from before AC19 two of them wait, which changes nothing below.
//  TC-AC17a PRECONDITION he is signed in, that one small save waits, and the account was asked for with no answer from the server. (And, at the end of each block: all of it
//           happened in one opening of the app, so nothing that waited was dropped by a reload.)
//  TC-AC17b PRECONDITION (i) the stand-in in the page answers as in node.
//  TC-AC17c (must not) nothing of his waits to go up before the account has been read, but that one count: not the board colours, not his progress, not his puzzles.
//  TC-AC17d he has his own phone's progress: every stored value is what it was, and Home goes on with his last lesson.
//  TC-AC17e PRECONDITION the line comes back and he comes back to the app: the account is read from the server.
//  TC-AC17f (must not) THE PHONE'S OLD COPY IS NOT WRITTEN OVER THE ACCOUNT: the level, the rating, the streak, the two lessons, the achievement, the tick and the mistake his
//           other phone brought are all still in the account, with the other phone's times.
//  TC-AC17g and what this phone changed last is in the account too (Sound off with its time, its tick, its own card): the two were merged, both ways.
//  TC-AC17h the phone has what the other phone did, in its store and on Home (the lesson the other phone opened last).
//  TC-AC17i the account's board colours and puzzles stand: its colours are here, and its XP, solved and online puzzles were not replaced by this phone's fewer.
// 'drop' - THE LINE DROPS WITH THE APP OPEN (route b): he picks other board colours (their save waits), then switches Sound (a backup, which reads first), while his other phone
//  changes the account:
//  TC-AC17j PRECONDITION the first read came from the server, the two copies were merged, and one small save waits when the backup reads.
//  TC-AC17k (must not) that read is not answered from the cache, and his whole copy is not put in the queue.
//  TC-AC17l the line back: what the other phone did meanwhile stands in the account, and this phone's Sound is there with it, timed at the tap.
//  TC-AC17m this phone has the other phone's changes, and the colours he picked are his and in the account.
// 'off' - NO CONNECTION AT ALL (navigator.onLine false: the Firebase files are not even asked for, WB12):
//  TC-AC17n he is not signed in, nothing is asked of the account, he has his phone's progress, and the pieces he picks are kept and timed.
//  TC-AC17o back online, with nothing opened again, he is signed in, the account is read from the server, and his change and the other phone's are in the account and on the phone.
// 'full' - THE PHONE'S STORE IS FULL, signed in, the phone and the account agreeing at the start:
//  TC-AC17p PRECONDITION the store refuses the write of Sound; and, further on, of the cleared mistake and of the pieces, with the app not opened again in between.
//  TC-AC17q what the store refused is in the account within 8 seconds: Sound with its time, and the mistake he cleared in the drill gone and marked as removed.
//  TC-AC17r the phone says what is true for a signed-in player (nothing new is saved on it; his progress still goes to his account), not 'sign in to keep a copy'.
//  TC-AC17s (must not) with the line dead too, Sign out with 'Remove my data' does not clear the phone: it says the account cannot be reached and asks.
//  TC-AC17t opened again with room, the account gives back Sound, the pieces and the cleared mistake.
// 'words' - TC-AC17r again, as a browser measures it: the sentence whole on the screen, inside its box, 12 points or more, at 375x761, 320x568 and 812x375.
// 'solved' - A SECOND PHONE, open all along (the sync's side of gate 500's TC-PZ17i; the sentence itself is PZ17's, seat B13):
//  TC-AC17u PRECONDITION the other phone's solve is in the account in both places, the day's list (1: solved) and the solved puzzles; the puzzle it only finished with the answer
//           shown is in the day's list alone (2); this phone has solved none.
//  TC-AC17v after this phone's next backup the solved puzzle is among its solved puzzles.
//  TC-AC17x (must not) the one only finished with the answer shown is not made a solved one, here or in the account, and the XP is the account's on both sides.
//  TC-AC17w solved here, the other phone's puzzle is a practice run, and adds nothing.
//  TC-AC17z zero app errors, in each block; no error is let through.
// 'backup' - WHAT GOES UP NEVER WAITS IN THE PAGE (batch 18 B44, the final read's AO-5; rule 10 of claude/agents/ACCOUNT-MERGE-RULES.md), index.html's own bridge on gates/drive/bridge.js, in node: his phone, his iPad
//  and a phone with the older app on one account:
//  TC-AC17aa (must not) a backup on its way when the line goes, before the account is asked or between the asking and the storing, is refused, and nothing of it lands the next morning over what the iPad has
//            put there since; read again and put together, it goes.
//  TC-AC17ab (must not) one put together with an older copy is refused ('ct/stale'): his iPad was there in between, by a moment too, or the older app changed a value and left no time; what changed beside his
//            progress (colours, puzzles, a game's code) does not hold it up.
//  TC-AC17ac his puzzles are put together as they are stored: nothing solved, no XP, no best run is taken away by a phone that is behind.
//  TC-AC17ad only what the account does not have goes up, nothing when it has everything; a new account is made by the first backup, and of two first devices the second reads first.
//  TC-AC17ae the code of a game is the one write that waits for its line: it only adds.
// 'late' - the same in the app, in the moment between a backup's reading and its sending:
//  TC-AC17af his other phone changes the account: it is read again at once, both parts are there and here, and nothing is said.
//  TC-AC17ag the line goes: he is told once, nothing waits, what his other phone does meanwhile stands, and the backup is made again by itself within 30 s, though the page is not told that the line is back.
// CT_G573_ONLY=load,backup,late,dead,drop,off,full,words,solved takes some of the blocks (a subset is never the whole gate). CT_G573_SHOT=<folder> takes the pictures of the full phone's words.
// CT_INDEX=<path> serves another index.html (the controls). CT_G573_BRIDGE=lines is for the no-browser tool, which loads no module files: index.html's own two lines are put over
// the model on the page's CTCloud. It is never the graded run, and 'words' is not run in it.
// KNOW ITS LIMIT: the store is a model. It is held to the SDK's own code (firebase 10.12.2: readDocumentViaSnapshotListener for the three answers, parseObject for the empty map)
// and to what its files did in a browser with every request to Google refused (claude/agents/AC17-offline-start-557.md); it is not the SDK. Firebase Auth on a dead line is not
// run: the stand-in hands over the kept user. Chromium only. XP is one number, the larger of two phones': two phones that both earned XP apart still keep only the larger.
// CONTROL-RECORD: 5091f7fa 2026-12-24 total=43 red=17 scope=trial:2e80928a3827 how=batch 18 AC17, THE TREE BEFORE (c3d44714's chess.jsx and its index.html), every block but 'words', one after another in the no-browser tool (jsdom, logic only; index.html's own two lines over the model): the page's read is answered from the cache when a save waits (y); with the line dead from the start three saves wait, no read reaches the server, all eight things the other phone did are gone from the account and from the phone, and its colours, XP and online puzzles are replaced (c, e, f, h, i); with the line dropping, the backup's read is answered from the cache, his whole copy is queued, and the other phone's level and lesson are gone on both sides (k, l, m); on a full phone Sound and the cleared mistake never reach the account, the words tell a signed-in player to sign in, Sign out clears the phone without asking, and nothing comes back (q twice, r, s, t); a second phone does not get the solved puzzle, its XP replaces the account's, and the puzzle reads 'Now it counts toward your rank' (v, x, w). The four breaks of the pairs file, the same way on bundle 5f2fb6eb6e24's tree: the cache's answer taken, 4 red (y, k, l, m); the colours not waiting, 2 red (c, i); a refused write not counted, 4 red (q twice, s, t); his puzzles at sign-in only, 3 red (v, x, w).
// CONTROL-RECORD: b1730bd4 2026-12-25 total=11 red=5 scope=env:CT_G573_ONLY=load,backup how=#557 (batch 18, B44), in node: THE PAIRS BREAK 573-what-goes-up-waits-in-the-page: what goes up is written blind again and waits in the page while there is no line - red: TC-AC17y, TC-AC17aa, TC-AC17ab, TC-AC17ac, TC-AC17ad; the tree itself 11 of 11
// CONTROL-RECORD: b1730bd4 2026-12-25 total=11 red=2 scope=env:CT_G573_ONLY=load,backup how=#557 (batch 18, B44), in node: THE PAIRS BREAK 573-a-backup-goes-over-a-newer-copy: the transaction does not look whether the account is still the copy the backup was put together with - red: TC-AC17ab, TC-AC17ad; the tree itself 11 of 11
const fs=require('fs'),path=require('path');
const L=require('../lib');const Z=require('../drive/puzzles');
const ONLY=(process.env.CT_G573_ONLY||'').split(',').filter(Boolean);const on=(k)=>!ONLY.length||ONLY.includes(k);
const SHOT=process.env.CT_G573_SHOT||process.env.CT_SHOTS||'';
const BRIDGE=process.env.CT_G573_BRIDGE==='lines'?'lines':'page';
const IDX=process.env.CT_INDEX||path.join(L.ROOT,'index.html'),PAGE=fs.readFileSync(IDX,'utf8');
const GS='https://www.gstatic.com/firebasejs/10.12.2/',UID='u-gate-573',NAME='Gate Player',DOC='users/'+UID;
// ── the store: a model of the SDK's cache and queue over an account kept in sessionStorage (it outlives a reload; what waits to go up does not, as in the SDK's memory cache) ──
const MODEL=function(){
  const C=(x)=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
  const K='fs573';const load=()=>{try{return JSON.parse(sessionStorage.getItem(K)||'null')||{};}catch(e){return {};}};
  const S=Object.assign({line:'up',lag:1500,ping:40,docs:{}},load());S.queue=[];S.log=[];S.subs=new Set();
  const keep=()=>{try{sessionStorage.setItem(K,JSON.stringify({line:S.line,lag:S.lag,ping:S.ping,docs:S.docs}));}catch(e){}};
  const t0=performance.now(),at=()=>Math.round(performance.now()-t0);
  const isMap=(v)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&!v.__u;
  // set(..., {merge:true}) as Firestore does it: a map is merged field by field, down to its leaves; an EMPTY map, a list and a plain value each replace what was there
  const mix=(base,d)=>{const o=isMap(base)?Object.assign({},base):{};for(const k of Object.keys(d)){const v=d[k];if(v===undefined)continue;
    if(v&&v.__u){const a=Array.isArray(o[k])?o[k].slice():[];v.__u.forEach(x=>{if(a.indexOf(x)<0)a.push(x);});o[k]=a;}
    else if(isMap(v)&&Object.keys(v).length)o[k]=mix(o[k],v);else o[k]=C(v);}return o;};
  const put=(base,w)=>mix(w.merge?base:undefined,w.data);
  const wait=(ms)=>new Promise(ok=>setTimeout(ok,ms));
  const waiting=(p)=>S.queue.filter(w=>w.path===p);
  // what the cache holds of a document: the waiting writes laid over what the server gave, or over nothing when the server could not be asked
  const view=(p,fromServer)=>{let d=(fromServer&&Object.prototype.hasOwnProperty.call(S.docs,p))?C(S.docs[p]):undefined;for(const w of waiting(p))d=put(d,w);return d;};
  const snap=(p,d,fromCache)=>({id:p.split('/').pop(),ref:{path:p},exists(){return d!==undefined;},data(){return C(d);},metadata:{fromCache:fromCache,hasPendingWrites:waiting(p).length>0}});
  const no=(msg)=>{const e=new Error(msg);e.name='FirebaseError';e.code='unavailable';return e;};
  const send=()=>{while(S.line==='up'&&S.queue.length){const w=S.queue.shift();S.docs[w.path]=put(S.docs[w.path],w);keep();S.log.push({k:'sent',at:at(),path:w.path,keys:Object.keys(w.data),inner:w.data.ctProgress?Object.keys(w.data.ctProgress).length:0});w.done();
    for(const s of [...S.subs])if(s.t.path===w.path)setTimeout(s.fire,0);}};
  let seq=0;
  async function read(ref,src,who){const p=ref.path,e={k:'read',n:++seq,at:at(),path:p,src:src,who:who||'app',line:S.line};S.log.push(e);
    await wait(S.line==='up'?S.ping:S.lag);e.end=at();
    if(S.line==='up'){const d=view(p,true);e.got='server';e.keys=d?Object.keys(d):null;if(S.next&&e.who==='app'&&/^users\//.test(p)){const f=S.next;S.next=null;f(p);}return snap(p,d,false);}
    const d=view(p,false);
    if(d===undefined){e.got='refused';throw no('Failed to get document because the client is offline.');}
    if(src==='server'){e.got='refused';throw no('Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)');}
    e.got='cache';e.keys=Object.keys(d);return snap(p,d,true);}
  function write(ref,d,o,who){const w={path:ref.path,data:C(d),merge:!!(o&&(o.merge||o.mergeFields)),who:who||'app'};S.queue.push(w);S.log.push({k:'write',at:at(),path:w.path,keys:Object.keys(w.data),who:w.who,line:S.line});
    const p=new Promise(ok=>{w.done=ok;});if(S.line==='up')setTimeout(send,S.ping);return p;}
  class Path{constructor(...n){this.n=n;}}
  /* a transaction asks the server and never waits for a line: on a dead one it is refused when the SDK has tried five times (here after the lag), and so is one whose line goes before it is stored. Its reads are the
     server's, nothing of this page laid over them; when what it read has changed since, it is run again (TransactionRunner, five times at the most) */
  async function transact(fn){for(let left=5;;){const e={k:'tx',at:at()};S.log.push(e);const up=async(ms)=>{await wait(ms);if(S.line!=='up'){e.got='refused';throw no('The transaction could not reach the server.');}};
      if(S.line!=='up')await wait(S.lag);await up(S.ping);const had={},ops=[];
      const t={get:async(r)=>{await up(S.ping);had[r.path]=JSON.stringify(S.docs[r.path]);const d=C(S.docs[r.path]);return {id:r.path.split('/').pop(),ref:{path:r.path},exists(){return d!==undefined;},data(){return C(d);},metadata:{fromCache:false,hasPendingWrites:false}};},
        set(r,d,o){ops.push({path:r.path,go:(base)=>put(base,{data:C(d),merge:!!(o&&o.merge)}),d});return t;},update(r,...a){ops.push({path:r.path,must:1,a,go:(base)=>{const o=C(base);for(let i=0;i<a.length;i+=2){let m=o;for(const n of a[i].n.slice(0,-1))m=m[n]=isMap(m[n])?m[n]:{};m[a[i].n[a[i].n.length-1]]=C(a[i+1]);}return o;}});return t;},
        delete(r){ops.push({path:r.path,go:()=>undefined});return t;}};
      const out=await fn(t);await up(S.ping);if(Object.keys(had).some(p=>had[p]!==JSON.stringify(S.docs[p]))){if(--left)continue;const x=no('The document has changed.');x.code='aborted';throw x;}
      for(const w of ops){const d=w.go(S.docs[w.path]);if(d===undefined)delete S.docs[w.path];else S.docs[w.path]=d;const names=w.a?w.a.filter((x,i)=>i%2===0).map(x=>x.n):Object.keys(w.d||{}).map(k=>[k]);
        S.log.push({k:'sent',at:at(),path:w.path,via:'tx',keys:[...new Set(names.map(n=>n[0]))],inner:w.a?names.filter(n=>n[0]==='ctProgress').length:w.d&&w.d.ctProgress?Object.keys(w.d.ctProgress).length:0});}
      e.got='stored';keep();for(const s of [...S.subs])if(ops.some(w=>w.path===s.t.path))setTimeout(s.fire,0);return out;}}
  const coll=(q)=>{const ds=Object.keys(S.docs).filter(p=>p.indexOf(q.path+'/')===0&&p.slice(q.path.length+1).indexOf('/')<0).map(p=>snap(p,C(S.docs[p]),false));return {docs:ds,empty:!ds.length,size:ds.length,forEach(f){ds.forEach(f);}};};
  window.__fs={
    line(s){S.line=s;keep();S.log.push({k:'line',at:at(),to:s});if(s==='up')send();return s;},
    doc(p){return Object.prototype.hasOwnProperty.call(S.docs,p)?C(S.docs[p]):null;},
    put(p,d){S.docs[p]=C(d);keep();S.log.push({k:'far',at:at(),path:p});return true;},   // his other phone: the server's copy changes, and this page hears nothing of it
    waiting(p){return S.queue.filter(w=>!p||w.path===p).map(w=>({path:w.path,keys:Object.keys(w.data),who:w.who}));},
    log(){return C(S.log);},now:at,
    afterRead(what,f){S.next=what==='dead'?()=>{S.line='dead';keep();S.log.push({k:'line',at:at(),to:'dead'});}:(p)=>{S.docs[p]=C(f(C(S.docs[p])));keep();S.log.push({k:'far',at:at(),path:p});};return true;},   // in the moment after the app's next read was answered: the line goes, or his other phone changes the account
    // what a read of this document answers right now, asked by the gate (not counted among the app's reads): src 'default' is getDoc, 'server' is getDocFromServer
    probe(p,src){return read({path:p},src==='server'?'server':'default','gate').then(s=>({exists:s.exists(),fromCache:s.metadata.fromCache,pending:s.metadata.hasPendingWrites,keys:s.exists()?Object.keys(s.data()).sort():null,data:s.data()}),e=>({refused:e.code,msg:String(e.message).slice(0,60)}));},
    probeWrite(p,d){write({path:p},d,{merge:true},'gate');return true;}};
  return {getFirestore(){return {};},doc(a,...p){return {path:p.join('/')};},collection(a,...p){return {path:p.join('/'),coll:true};},query(c){return c;},where(){return {};},
    arrayUnion(...i){return {__u:i};},arrayRemove(){return {__u:[]};},
    getDoc(r){return read(r,'default');},getDocFromServer(r){return read(r,'server');},getDocs(q){return Promise.resolve(coll(q));},
    setDoc(r,d,o){return write(r,d,o);},updateDoc(r,d){return write(r,d,{merge:true});},deleteDoc(r){delete S.docs[r.path];keep();return Promise.resolve();},addDoc(c,d){const p=c.path+'/a'+Object.keys(S.docs).length;S.docs[p]=C(d);keep();return Promise.resolve({id:p.split('/').pop(),path:p});},
    runTransaction(db,fn){return transact(fn);},FieldPath:Path,
    onSnapshot(t,cb){const s={t:t,fire(){try{cb(t.coll?coll(t):snap(t.path,view(t.path,true),false));}catch(e){}}};S.subs.add(s);setTimeout(s.fire,0);return function(){S.subs.delete(s);};}};
};
const NAMES=['getFirestore','doc','collection','query','where','arrayUnion','arrayRemove','getDoc','getDocFromServer','getDocs','setDoc','updateDoc','deleteDoc','addDoc','runTransaction','FieldPath','onSnapshot'];
const CLOUD={'firebase-app.js':'export function initializeApp(c){return {options:c};}',
  'firebase-functions.js':'export function getFunctions(){return {};} export function httpsCallable(){return async function(){return {data:null};};}',
  // the account kept on the device is handed over with no network, as Firebase Auth does for a user it kept (a failed reload of the user leaves him signed in)
  'firebase-auth.js':'const U={uid:"'+UID+'",displayName:"'+NAME+'",email:"gate573@example.test",photoURL:null,getIdToken(){return Promise.resolve("t");}};const S=[];const A={currentUser:(()=>{try{return localStorage.getItem("ct_owner")?U:null;}catch(e){return null;}})(),authStateReady(){return Promise.resolve();}};'+
    'export function getAuth(){return A;} export class GoogleAuthProvider{setCustomParameters(){}} export async function signInWithPopup(){A.currentUser=U;S.forEach(f=>f(U));return {user:U};} export function signInWithRedirect(){return new Promise(()=>{});} export async function getRedirectResult(){return null;}'+
    'export function onAuthStateChanged(a,cb){S.push(cb);setTimeout(()=>cb(A.currentUser),0);return ()=>{};} export async function signOut(){try{sessionStorage.setItem("fs573out",String(1+(+sessionStorage.getItem("fs573out")||0)));}catch(e){}A.currentUser=null;S.forEach(f=>f(null));} export async function reauthenticateWithPopup(){} export async function deleteUser(){}',
  'firebase-firestore.js':'const M=('+MODEL.toString()+')();\n'+NAMES.map(n=>'export const '+n+'=M.'+n+';').join(' ')};
const cloud=(b)=>b.ctx.route(u=>u.href.startsWith(GS),(r)=>{const f=r.request().url().slice(GS.length).split('?')[0];return CLOUD[f]?r.fulfill({status:200,contentType:'application/javascript',body:CLOUD[f]}):r.abort();});
// index.html's own lines that read and write the account, as they stand in the page under test: _load and _save, and since AC15 the one writer in front of them (seenDoc, mine)
const bridgeSrc=(html)=>{const m=/\n[ \t]*((?:let seenDoc='';[\s\S]*?)?C\._load\s*=\s*async function[\s\S]*?\n[ \t]*C\._save\s*=\s*async function\(d(?:,was)?\)\{[^\n]*)\n/.exec(html);return m?m[1]:null;};
const BRIDGE_ARGS=['C','auth','db','doc','getDoc','getDocFromServer','setDoc','updateDoc','FieldPath','runTransaction'];
// CT_G573_BRIDGE=lines (the no-browser tool, which loads no module files; never the graded run): those two lines are put over the model on the page's own CTCloud, and the kept
// account is handed over as the files would do it
const LINES=(a)=>{const uid=a[0],name=a[1],src=a[2],model=a[3];let real;Object.defineProperty(window,'CTCloud',{configurable:true,enumerable:true,get(){return real;},set(v){real=v;try{
  const M=(0,eval)('('+model+')')();const U={uid:uid,displayName:name,email:'gate573@example.test',photoURL:null};const auth={currentUser:null};try{auth.currentUser=localStorage.getItem('ct_owner')?U:null;}catch(e){}
  new Function(...a[4],src)(v,auth,{},...a[4].slice(3).map(n=>M[n]));
  v._signOut=function(){try{sessionStorage.setItem('fs573out',String(1+(+sessionStorage.getItem('fs573out')||0)));}catch(e){}auth.currentUser=null;v._emit(null);return Promise.resolve();};
  const emit=()=>v._emit(auth.currentUser?{uid:U.uid,name:U.displayName,email:U.email,photo:null}:null);
  if(navigator.onLine===false)window.addEventListener('online',()=>setTimeout(emit,60),{once:true});else setTimeout(emit,60);}catch(e){console.error('gate 573, the bridge: '+e);}}});};
// ── the two copies. Every value in the form the app itself writes it (gate 498's), so that opening the app changes none of them ──
const NOW=Date.now(),DAYMS=864e5,T_OLD=NOW-10*DAYMS,T_NEW=NOW-DAYMS,T_LATE=NOW-36e5;
const day=(off)=>{const d=new Date();d.setDate(d.getDate()+off);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const D=()=>Math.round(Date.UTC(new Date().getFullYear(),new Date().getMonth(),new Date().getDate())/864e5);
const les=(d)=>({learned:true,days:[d],bseq:1});
const CARD={fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:3,last:null,wc:{g:'Mistake',drop:15,v:1},why:'the rook takes the queen, which nothing guards',hint:'Look at what stands undefended.',type:'defense',typeV:2};
const MINE={...CARD,again:{at:T_OLD,day:D(),due:D()+4}};        // answered right today: it waits four days
const DUE={...CARD,again:{at:T_OLD,day:D()-5,due:D()-1}};        // due for its one more showing (DR7): a right answer takes it off the list for good
const THEIRS={fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3',uci:'g8f6',label:'Blunder',played:'Nd4',ts:1,last:null,wc:{g:'Blunder',drop:60,v:1},why:'the knight stands between the queen and f7',hint:'White threatens mate on f7.',type:'defense',typeV:2};
const PZKEY='chesstrainer.progress.v1',PRACTICE=/Practice run: already counted today\./;
const PLAIN={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0},ct_libmig549:'1',ct_libmig550:'1',ct_owner:UID};
// this phone: its copy is ten days old, but for Sound, which he switched off an hour ago
const HERE=()=>({ct_learnprog:{'Italian Game':les('2026-12-10')},ct_lessonfin:{n:1,by:{'Italian Game':T_OLD},at:T_OLD},ct_lastlesson:'3',ct_daily:{date:day(-9),count:1,streak:2},ct_daily3:{date:day(-9),lesson:1,puz:0},
  ct_achv:['day3','op1'],ct_mymistakes:[MINE],ct_rating:{r:845,n:9},ct_elo:'1000',ct_bot:'',ct_coachstyle:'owl',ct_pieceSet:'classic',ct_depth:'0',ct_hideEval:'0',ct_evalgraph:'1',ct_sound:'0',ct_tacsolved:[0,3]});
const HERE_PZ=()=>({solved:{g40:1},streak:1,streakAt:T_OLD,best:1,xp:60,online:0,onlineIds:{}});
// the account: his other phone was there yesterday, with a higher level and rating, a longer streak, a second lesson, an achievement, a tick and a mistake of its own
const THERE=()=>({ct_learnprog:{'Italian Game':les('2026-12-10'),'French Defense':les(day(-1))},ct_lessonfin:{n:2,by:{'Italian Game':T_OLD,'French Defense':T_NEW},at:T_NEW},ct_lastlesson:'7',ct_lastlesson549:'7',ct_lastlesson550:'7',
  ct_daily:{date:day(-1),count:2,streak:5},ct_daily3:{date:day(-1),lesson:1,puz:2},ct_achv:['day3','op1','rv1'],ct_mymistakes:[THEIRS,MINE],ct_rating:{r:912,n:14},ct_elo:'1400',ct_bot:'',ct_coachstyle:'owl',
  ct_pieceSet:'classic',ct_depth:'0',ct_hideEval:'0',ct_evalgraph:'1',ct_sound:'1',ct_tacsolved:[1,3]});
const THERE_PZ=()=>({solved:{g40:1,g41:1,g42:1},streak:3,streakAt:T_NEW,best:3,xp:300,online:2,onlineIds:{o1:1,o2:1}});
const timed=(o,t,more)=>JSON.stringify({t:Object.assign(Object.fromEntries(Object.keys(o).filter(k=>!/^ct_lastlesson5/.test(k)).map(k=>[k,t])),more||{}),s:{}});
const text=(o)=>Object.fromEntries(Object.keys(o).map(k=>[k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k])]));
const phone=(more)=>Object.assign({},PLAIN,HERE(),{ct_syncmeta:timed(HERE(),T_OLD,{ct_sound:T_LATE}),ct_theme:'0',[PZKEY]:HERE_PZ()},more||{});
const account=()=>({ctProgress:Object.assign(text(THERE()),{ct_syncmeta:timed(THERE(),T_NEW)}),theme:4,hintprefs:{},pz:THERE_PZ(),updatedAt:T_NEW});
const J=(s)=>{try{return JSON.parse(s);}catch(e){return null;}};const meta=(o)=>J((o||{}).ct_syncmeta)||{t:{},s:{}};
const one=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,200);
// the phone's store, full when the gate says so: the quota error a browser throws, put under the app before it starts (gate 498's way), with a list of what was refused
const FULL=()=>{const own=Storage.prototype.setItem;window.__refused=[];const is=()=>{try{return sessionStorage.getItem('fs573full')==='1';}catch(e){return false;}};Storage.prototype.setItem=function(k,v){if(this===window.localStorage&&/^(ct_|chesstrainer)/.test(String(k))&&is()){window.__refused.push(String(k));throw new DOMException('The quota has been exceeded.','QuotaExceededError');}return own.call(this,k,v);};};
const start=async(name,o)=>{o=o||{};const b=await L.launch({geo:o.geo||'kunal761',name:'g573-'+name,store:o.phone||phone(o.store)});
  await b.ctx.addInitScript((s)=>{try{if(!sessionStorage.getItem('fs573'))sessionStorage.setItem('fs573',s);sessionStorage.setItem('fs573opens',String(1+(+sessionStorage.getItem('fs573opens')||0)));}catch(e){}
    try{Object.defineProperty(Navigator.prototype,'onLine',{configurable:true,get(){try{return sessionStorage.getItem('fs573off')!=='1';}catch(e){return true;}}});}catch(e){}
    try{delete Navigator.prototype.serviceWorker;}catch(e){}},JSON.stringify({line:o.line||'up',lag:o.lag==null?1500:o.lag,ping:40,docs:o.docs===undefined?{[DOC]:account()}:o.docs}));
  if(o.off)await b.ctx.addInitScript(()=>{try{if(!sessionStorage.getItem('fs573offset')){sessionStorage.setItem('fs573offset','1');sessionStorage.setItem('fs573off','1');}}catch(e){}});
  if(o.full)await b.ctx.addInitScript(FULL);
  if(BRIDGE==='lines')await b.ctx.addInitScript(LINES,[UID,NAME,bridgeSrc(PAGE),MODEL.toString(),BRIDGE_ARGS]);
  else{await cloud(b);if(process.env.CT_INDEX)await b.ctx.route(/\/(index\.html)?(\?.*)?$/,r=>r.request().resourceType()==='document'?r.fulfill({status:200,contentType:'text/html; charset=utf-8',body:PAGE}):r.continue());}
  await b.open();return b;};
const fsx=(b,f,...a)=>b.page.evaluate(([f,a])=>window.__fs?window.__fs[f](...a):null,[f,a]);
const LS=(b)=>b.page.evaluate(()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=Storage.prototype.getItem.call(localStorage,k);}return o;});
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}};
const signedIn=(b)=>b.page.evaluate(()=>!!document.querySelector('button[title="Account"]'));
const reads=async(b)=>((await fsx(b,'log'))||[]).filter(x=>x.k==='read'&&x.who==='app'&&/^users\//.test(x.path));
const fromServer=(b,after)=>till(b,async()=>(await reads(b)).find(x=>x.got==='server'&&x.n>(after||0)),12000);
const back=(b)=>b.page.evaluate(()=>{window.dispatchEvent(new Event('focus'));});   // he comes back to the app: the door a failed read is tried again by
const shows=(b)=>b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));
const cont=(t)=>((/Continue: (.+?) (?:Puzzle|Next|bonus)/.exec(t||'')||[])[1]||'').trim();   // Home's Today card: the lesson he opened last (ct_lastlesson)
const errs=(b,T)=>{L.say(b.errs.length===0,T+'TC-AC17z zero app errors ('+b.errs.length+')',b.errs.slice(0,3));};   // none is let through: a refused read and a refused write are the app's to catch
const opens=(b)=>b.page.evaluate(()=>{try{return +sessionStorage.getItem('fs573opens')||0;}catch(e){return -1;}});
// one opening of the app, start to end: what waits to go up, and what a full store refused, live in the page and would be dropped by a reload
const once=async(b,T,n)=>{const k=await opens(b);L.say(k===(n||1),T+'TC-AC17a PRECONDITION all of it happened in '+(n===2?'two openings':'one opening')+' of the app ('+k+')',k);};
// Home, without opening the app again: out of the drill or a review by its own back button, then the Home tab
const goHome=async(b)=>{for(let i=0;i<3&&!(await b.onHome());i++){if(!(await click(b,'[data-ct="pz-back"]')))await click(b,'[data-ct="rev-back"]');await b.settle(550);if(await b.onHome())break;
    await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1&&/^Home$/.test((x.innerText||'').replace(/\s+/g,' ').trim())).pop();if(e)e.click();});await b.settle(550);}return b.onHome();};
// taps, at a person's pace (HM14 drops a second tap at one spot within 350 ms when what the first pressed is gone)
const click=(b,sel,re)=>b.page.evaluate(([sel,s])=>{const re=s?new RegExp(s):null;const e=[...document.querySelectorAll(sel)].filter(x=>x.getBoundingClientRect().width>1&&(!re||re.test((x.innerText||'').replace(/\s+/g,' ').trim()))).pop();if(!e)return false;e.click();return true;},[sel,re||'']);
const closeMenu=async(b)=>{await b.page.evaluate(()=>{const x=[...document.querySelectorAll('[data-ct="menu-sheet"] button')].find(e=>/^\u2715$/.test((e.innerText||'').trim())||e.getAttribute('aria-label')==='Close');if(x)x.click();});await b.settle(500);};
const menu=async(b)=>{if(!(await goHome(b)))await b.home();await b.settle(450);const ok=await click(b,'[data-ct="home-menu"]');await b.settle(650);return ok;};
const sound=async(b,pre)=>{const m=await menu(b);const at=await b.page.evaluate((pre)=>{if(pre)sessionStorage.setItem('fs573full','1');return Date.now();},!!pre);const ok=m&&await click(b,'[data-ct="menu-sheet"] button','^Sound');return {ok,at};};
const look=async(b,ct)=>{const m=await menu(b);const a=m&&await click(b,'[data-ct="menu-look"]');await b.settle(750);const at=await b.page.evaluate(()=>Date.now());const c=a&&await click(b,'[data-ct="'+ct+'"]');await b.settle(500);
  await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="look"]');if(e)e.click();});await b.settle(500);return {ok:!!c,at};};
// what the account must still hold of what the other phone did: the value, read out of the account's own text
const THEIR=[['the level','ct_elo',p=>p.ct_elo==='1400'],['the rating','ct_rating',p=>(J(p.ct_rating)||{}).r===912],['the streak','ct_daily',p=>(J(p.ct_daily)||{}).streak===5],
  ['the second lesson learned','ct_learnprog',p=>!!(J(p.ct_learnprog)||{})['French Defense']],['the second lesson finished','ct_lessonfin',p=>!!((J(p.ct_lessonfin)||{}).by||{})['French Defense']],
  ['the achievement','ct_achv',p=>(J(p.ct_achv)||[]).includes('rv1')],['its tick','ct_tacsolved',p=>(J(p.ct_tacsolved)||[]).includes(1)],['its mistake','ct_mymistakes',p=>(J(p.ct_mymistakes)||[]).some(c=>c&&c.played==='Nd4')]];
const lost=(p)=>THEIR.filter(x=>!x[2](p||{})).map(x=>x[0]);
const cards=(o)=>(J((o||{}).ct_mymistakes)||[]).map(c=>c&&c.played);
// the model alone, and index.html's two lines over it, in node
const inNode=(seed)=>{const ss={_:{fs573:JSON.stringify(seed)},getItem(k){return Object.prototype.hasOwnProperty.call(this._,k)?this._[k]:null;},setItem(k,v){this._[k]=String(v);}},win={};
  const M=new Function('window','sessionStorage','performance','return ('+MODEL.toString()+')()')(win,ss,{now:()=>Date.now()});const C={},auth={currentUser:{uid:UID}};const src=bridgeSrc(PAGE);
  if(src)new Function(...BRIDGE_ARGS,src)(C,auth,{},...BRIDGE_ARGS.slice(3).map(n=>M[n]));return {C,auth,fs:win.__fs,src};};
const blocks={
  // ════════ index.html's own _load and _save, alone, over the model: in node ════════
  load:async()=>{const T='index.html, the read of the account alone (node): ';const told=(p)=>p.then(d=>({got:d}),e=>({refused:e&&e.code||String(e)}));
    {const x=inNode({line:'dead',lag:30,ping:5,docs:{[DOC]:account()}});
      const p0=await x.fs.probe('probe/one','default');x.fs.probeWrite('probe/one',{pz:{streak:3},updatedAt:1});const p1=await x.fs.probe('probe/one','default'),p2=await x.fs.probe('probe/one','server');
      x.fs.probeWrite('probe/two',{pz:{solved:{a:1},xp:5}});x.fs.probeWrite('probe/two',{pz:{solved:{b:1}}});const p3=await x.fs.probe('probe/two','default');x.fs.probeWrite('probe/two',{pz:{solved:{}}});const p4=await x.fs.probe('probe/two','default');
      L.say(p0.refused==='unavailable'&&p1.exists===true&&p1.fromCache===true&&(p1.keys||[]).join()==='pz,updatedAt'&&p2.refused==='unavailable',T+'TC-AC17b PRECONDITION (i) the stand-in answers as the SDK does on a dead line: nothing waiting = '+(p0.refused?'refused':'answered')+'; one save waiting = '+(p1.exists?'answered from the cache with '+(p1.keys||[]).join(' and ')+' and no more':'refused')+'; asked of the server = '+(p2.refused?'refused':'answered'),{p0,p1,p2});
      L.say(!!p3.data&&JSON.stringify(p3.data.pz)==='{"solved":{"a":1,"b":1},"xp":5}'&&!!p4.data&&JSON.stringify(p4.data.pz)==='{"solved":{},"xp":5}',T+'TC-AC17b PRECONDITION (i) and merges as set-with-merge does: two maps are joined field by field ('+JSON.stringify(p3.data&&p3.data.pz)+'), an empty map replaces the whole map ('+JSON.stringify(p4.data&&p4.data.pz)+')',{p3,p4});
      L.say(!!x.src,T+'TC-AC17y DENOMINATOR the two lines that read and write the account were found in the page ('+(x.src?x.src.length+' letters':'NOT FOUND')+')');
      if(x.src){const r0=await told(x.C._load());x.fs.probeWrite(DOC,{games:['ABCDE'],updatedAt:1});const r1=await told(x.C._load()),rs=await told(Promise.race([Promise.resolve(x.C._save({theme:1})).then(()=>'taken'),new Promise(ok=>setTimeout(()=>ok('KEPT, to be sent later'),400))])),w=x.fs.waiting(DOC);
        L.say(r0.refused==='unavailable'&&r1.refused==='unavailable',T+'TC-AC17y (must not) on a dead line the read is refused, with nothing waiting ('+(r0.refused||'ANSWERED')+') and with one save waiting ('+(r1.refused?r1.refused:'ANSWERED from the cache with '+Object.keys(r1.got||{}).join(' and ')+', which the app takes for the whole account')+')',{r0,r1});
        x.fs.line('up');const r2=await told(x.C._load());L.say(!!r2.got&&!!r2.got.ctProgress&&r2.got.ctProgress.ct_elo==='1400'&&J(JSON.stringify(r2.got.games)).join()==='ABCDE'&&rs.refused==='unavailable'&&w.length===1&&r2.got.theme===4,T+'TC-AC17y with the line up it gives the whole account, the game code that waited in it ('+(r2.got?Object.keys(r2.got).length+' fields, level '+((r2.got.ctProgress||{}).ct_elo)+', games '+(r2.got.games||[]).join():'refused '+r2.refused)+'); board colours sent with no line were refused ('+(rs.refused||rs.got)+') (the account has '+(r2.got||{}).theme+')',{r2:r2.got?Object.keys(r2.got):r2,rs,w});}}   /* RE-KEYED batch 18 B44 (the final read's AO-5): the save that waited was the board colours; they are refused now, and the code of a game is the one write that still waits */
    {const x=inNode({line:'up',lag:30,ping:5,docs:{}});if(x.src){const r=await told(x.C._load());x.auth.currentUser=null;const r2=await told(x.C._load());
        L.say(r.got===null&&r2.got===null,T+'TC-AC17y an account with no document yet gives nothing, and so does nobody signed in ('+JSON.stringify(r)+', '+JSON.stringify(r2)+')',{r,r2});}}},
  // ════════ a backup and a line that goes: index.html's own bridge (gates/drive/bridge.js), one account, his phone, his iPad and a phone with the older app: in node ════════
  backup:async()=>{const T='a backup and a line that goes (node): ',B=require('../drive/bridge'),U={uid:'u1',name:NAME},AT='users/u1',jo=JSON.stringify;
    // one account in the store; sent: what each write names (path by path); set: what a gate's hand puts there
    const world=(doc)=>{const S=B.store(doc===null?{}:{[AT]:doc||day1()}),own=S.commit,sent=[];S.commit=(who,ops,tx)=>{own(who,ops,tx);for(const o of ops)if(o.path===AT)sent.push(o.k==='set'?Object.keys(o.data).map(k=>k+' whole'):Object.keys(o.data).flatMap(k=>o.data[k]&&o.data[k].__at?o.data[k].__at.map(x=>[k,...x[0]].join('.')):[k]));};return Object.assign(S,{sent,on:(o)=>B.phone(S,U,Object.assign({index:IDX},o||{})),acc:()=>S.docs.get(AT)||{}});};
    const prog=(les,streak,t,more)=>Object.assign({ct_learnprog:jo(Object.fromEntries(les.map(x=>[x,{learned:true}]))),ct_daily:jo({date:'2026-12-23',count:1,streak}),ct_elo:'1250',ct_syncmeta:jo({t:{ct_learnprog:t},s:{}})},more||{});
    const day1=()=>({ctProgress:prog(['Italian'],11,1),theme:3,skin:0,hintprefs:{Italian:true},pz:{solved:{g1:1},streak:2,streakAt:100,best:4,xp:120,online:1,onlineIds:{o1:1}},games:['OLD01'],updatedAt:1});
    const say=(a)=>{const c=(a.ctProgress||{});return Object.keys(J(c.ct_learnprog)||{}).join(' and ')+', streak '+(J(c.ct_daily)||{}).streak;},soon=(p)=>Promise.race([Promise.resolve(p).then(()=>'taken',e=>'refused '+((e&&e.code)||e)),B.sleep(400).then(()=>'waits in the page')]);
    // the reader's case: his phone's backup is on its way, the line goes; in the evening his iPad learns a lesson, and is signed out with 'Remove my data'; the next morning the phone, its page still open, has a line
    {const bad=[],out=[];for(const [how,o] of [['before the account is asked',{}],['between the asking and the storing',{between:1}]]){const S=world(),I=await S.on();let P;P=await S.on(o.between?{between:()=>{if(P&&P.line()==='up')P.line('dead');}}:{});const d=await P.C.load();if(!o.between)P.line('dead');
        const a=await soon(P.C.save({ctProgress:prog(['Italian'],11,1,{ct_elo:'1260'}),pz:{solved:{g1:1,g2:1},streak:3,streakAt:110,best:4,xp:130,online:1},theme:3,hintprefs:{Italian:false}},d));
        const e=await I.C.load();await I.C.save({ctProgress:prog(['Italian','London'],12,2),pz:{solved:{g1:1,g3:1},streak:1,streakAt:200,best:4,xp:300,online:1},theme:5,hintprefs:{Italian:true,London:true}},e);const eve=jo(S.acc()),s1=say(S.acc());
        P.line('up');await B.settle(30);const morning=jo(S.acc());out.push(how+': '+a+'; in the evening the account has '+s1+'; the next morning '+(morning===eve?'the same':'IT HAS '+say(S.acc())+', level '+S.acc().ctProgress.ct_elo+', colours '+S.acc().theme+', '+S.acc().pz.xp+' XP'));if(a!=='refused unavailable'||s1!=='Italian and London, streak 12'||morning!==eve)bad.push([how,a,s1,morning.slice(0,300)]);
        // and what the app then does: reads, puts both together, sends that
        const m=await P.C.load();const b=await soon(P.C.save({ctProgress:prog(['Italian','London'],12,3,{ct_elo:'1260'}),pz:{solved:{g1:1,g2:1,g3:1},streak:1,streakAt:200,best:4,xp:300,online:1}},m));if(b!=='taken'&&!o.between)bad.push([how+', read again',b]);if(!o.between&&!(S.acc().ctProgress.ct_elo==='1260'&&S.acc().pz.solved.g2===1&&S.acc().pz.xp===300))bad.push([how+', both parts',S.acc().pz]);}
      L.say(bad.length===0,T+'TC-AC17aa (must not) a backup that was on its way when the line went is refused, and nothing of it lands the next morning over what his iPad has put there since, also where the iPad was signed out with its data removed ('+out.join('; ')+')',bad);}
    // a copy that is older than the account's
    {const bad=[],out=[];const S=world(),P=await S.on(),I=await S.on(),O=await S.on(),old=(d)=>O.sdk.setDoc(O.sdk.doc({},'users','u1'),{...d,updatedAt:9},{merge:true});
      const d=await P.C.load(),i=await I.C.load();await I.C.save({ctProgress:prog(['Italian','London'],12,2)},i);const noon=jo(S.acc());const a=await soon(P.C.save({ctProgress:prog(['Italian','Dragon'],11,3)},d));out.push('his iPad was there in between: '+a+(jo(S.acc())===noon?'':', AND THE ACCOUNT CHANGED'));if(a!=='refused ct/stale'||jo(S.acc())!==noon)bad.push(['the iPad',a]);
      const d2=await P.C.load(),b=await soon(P.C.save({ctProgress:prog(['Italian','London','Dragon'],12,3)},d2));out.push('read again: '+b+' ('+say(S.acc())+')');if(b!=='taken'||say(S.acc())!=='Italian and London and Dragon, streak 12')bad.push(['read again',b]);
      // the older app writes a value without a change time: the times are the same, the value is not
      const d3=await P.C.load();await old({ctProgress:{ct_elo:'1400'}});const c=await soon(P.C.save({ctProgress:prog(['Italian','London','Dragon'],12,3,{ct_elo:'1300'})},d3));out.push('the older app changed the level and left no time: '+c+', the level stays '+S.acc().ctProgress.ct_elo);if(c!=='refused ct/stale'||S.acc().ctProgress.ct_elo!=='1400')bad.push(['the older app',c]);
      // another device writes between this backup's question and its storing
      {const S2=world();let done=0;const Q=await S2.on({between:()=>{if(!done++)S2.put(AT,{...S2.acc(),ctProgress:prog(['Italian','London'],12,2)});}});const q=await Q.C.load(),r=await soon(Q.C.save({ctProgress:prog(['Italian','Dragon'],11,3)},q));out.push('his iPad was quicker by a moment: '+r+' ('+say(S2.acc())+')');if(r!=='refused ct/stale'||!/London, streak 12$/.test(say(S2.acc())))bad.push(['quicker by a moment',r]);}
      // (must still) what changed beside his progress does not hold it up: colours, puzzles, a game he started there
      const d4=await P.C.load();const g=await I.C.load();await I.C.save({theme:7,pz:{solved:{g9:1},xp:999,best:1,streak:0,online:0}},g);await old({games:['OLD01','NEW02']});const e=await soon(P.C.save({ctProgress:prog(['Italian','London','Dragon','Caro'],12,4,{ct_elo:'1400'})},d4));out.push('colours, puzzles and a game changed there: '+e);if(e!=='taken'||S.acc().theme!==7||S.acc().pz.xp!==999||jo(S.acc().games)!=='["OLD01","NEW02"]'||!/Caro/.test(say(S.acc())))bad.push(['beside it',e,S.acc().theme]);
      L.say(bad.length===0,T+'TC-AC17ab (must not) a backup put together with an older copy of the account does not go over the newer one ('+out.join('; ')+')',bad);}
    // his puzzles, put together at the moment they are stored
    {const bad=[],S=world(),P=await S.on(),I=await S.on();await P.C.load();await I.C.load();await I.C.save({pz:{solved:{g1:1,g3:1},streak:6,streakAt:300,best:6,xp:300,online:4,onlineIds:{o1:1,o2:1}}});await P.C.save({pz:{solved:{g1:1,g2:1},streak:0,streakAt:200,best:4,xp:130,online:2,onlineIds:{o1:1,o3:1}}});const z=S.acc().pz;
      if(jo(z)!==jo({solved:{g1:1,g3:1,g2:1},streak:6,streakAt:300,best:6,xp:300,online:4,onlineIds:{o1:1,o2:1,o3:1}}))bad.push(z);await P.C.save({pz:{solved:{g1:1},streak:0,streakAt:400,best:4,xp:130,online:2}});if(S.acc().pz.streak!==0||S.acc().pz.streakAt!==400||S.acc().pz.best!==6)bad.push(['a later miss',S.acc().pz]);
      const S2=world({ctProgress:{},pz:{solved:{g1:1},streak:5,best:5,xp:50}}),Q=await S2.on();await Q.C.load();await Q.C.save({pz:{solved:{g1:1},streak:2,streakAt:0,best:2,xp:20}});if(S2.acc().pz.streak!==5||S2.acc().pz.xp!==50)bad.push(['two without a time',S2.acc().pz]);
      L.say(bad.length===0,T+'TC-AC17ac his puzzles are put together as they are stored, so a phone that has not read the account for a while takes nothing away: solved on either, '+z.xp+' XP, best run '+z.best+', '+z.online+' online, the run counted last ('+z.streak+'); a later miss ends the run and leaves the rest',bad);}
    // what goes up, and what makes an account
    {const bad=[],S=world(),P=await S.on(),d=await P.C.load();await P.C.save({ctProgress:prog(['Italian'],12,1),theme:3,hintprefs:{Italian:true,London:false},pz:day1().pz},d);const one=(S.sent[0]||[]).sort().join(' ');if(one!=='ctProgress.ct_daily hintprefs.London updatedAt')bad.push(['differs',one]);
      const d2=await P.C.load(),n=S.sent.length;await P.C.save({ctProgress:prog(['Italian'],12,1),theme:3,hintprefs:{Italian:true}},d2);if(S.sent.length!==n)bad.push(['nothing new',S.sent.slice(n)]);
      const N=world(null),A=await N.on(),C2=await N.on(),a0=await A.C.load(),c0=await C2.C.load();const r1=await soon(A.C.save({ctProgress:prog(['Italian'],1,1),theme:2},a0)),r2=await soon(C2.C.save({ctProgress:prog(['Dragon'],1,1)},c0));const c1=await C2.C.load(),r3=await soon(C2.C.save({ctProgress:prog(['Italian','Dragon'],1,2)},c1));
      if(!(a0===null&&r1==='taken'&&r2==='refused ct/stale'&&r3==='taken'&&say(N.acc())==='Italian and Dragon, streak 1'&&N.acc().theme===2))bad.push(['a new account',r1,r2,r3,say(N.acc())]);
      L.say(bad.length===0,T+'TC-AC17ad only what the account does not have goes up ('+one+'), and nothing at all when it has everything; the first backup of a new account makes it, and of two first devices the second reads what the first has put there ('+[r1,r2,r3].join(', ')+')',bad);}
    // the one write that may wait only adds
    {const bad=[],S=world(),P=await S.on(),I=await S.on();const g=await P.C.gameCreate('w',null,null);P.line('mem');const h=soon(P.C.gameCreate('b',null,null));await B.sleep(450);await I.C.gameCreate('w',null,null);P.line('up');await B.settle(20);const l=S.acc().games;if(!(l.length>=3&&l[0]==='OLD01'&&l.includes(g.code)))bad.push(l);
      L.say(bad.length===0,T+'TC-AC17ae the code of a game he starts is added to the account\'s list when the line is back, and takes nothing away ('+l.length+' games there)',[bad,await h]);}},
  // ════════ the same in the app: the line goes, or his other phone is quicker, in the moment between the backup's reading and its sending ════════
  late:async()=>{const T='a backup in the app: ';const b=await start('late',{lag:300});const first=await fromServer(b);await b.settle(4200);const toast=()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&/(Could not back up your progress|You are offline\. Your progress)/.test(x.textContent||'')&&x.getBoundingClientRect().width>1);return e?e.textContent.trim():null;});
    // (1) his other phone changes the account in that moment
    const far=()=>b.page.evaluate(([DOC,d])=>{window.__fs.afterRead('far',(a)=>{const at=Date.now()+5,p=a.ctProgress,m=JSON.parse(p.ct_syncmeta),lp=JSON.parse(p.ct_learnprog);lp['Caro-Kann Defense']={learned:true,days:[d],bseq:1};p.ct_learnprog=JSON.stringify(lp);m.t.ct_learnprog=at;p.ct_syncmeta=JSON.stringify(m);return a;});},[DOC,day(0)]);
    await far();const n1=((await reads(b)).pop()||{}).n||0,sv=await sound(b);let said1=null;const both=await till(b,async()=>{said1=said1||await toast();const p=((await fsx(b,'doc',DOC))||{}).ctProgress||{};return p.ct_sound==='1'&&(J(p.ct_learnprog)||{})['Caro-Kann Defense']?p:null;},9000);await b.settle(700);const tx1=(await fsx(b,'log')).filter(x=>x.k==='read'&&x.who==='app'&&x.n>n1).length,h1=await LS(b);
    L.say(!!first&&sv.ok&&!!both&&!said1&&!!(J(h1.ct_learnprog)||{})['Caro-Kann Defense']&&h1.ct_sound==='1'&&tx1===2,T+'TC-AC17af his other phone puts a lesson into the account in the moment between this backup\'s reading and its sending: the account is read once more at once ('+tx1+' reads), and both are there and here, the lesson and his Sound, with nothing said ('+(both?'there':'NOT there')+(said1?'; SAID: "'+said1+'"':'')+')',{sv,tx1,said1,p:((await fsx(b,'doc',DOC))||{}).ctProgress});
    // (2) the line goes in that moment, his other phone changes the account, and the line comes back without telling the page
    await closeMenu(b);await b.settle(500);await b.page.evaluate(()=>window.__fs.afterRead('dead'));const sv2=await sound(b);const said2=await till(b,toast,9000);await closeMenu(b);
    await b.page.evaluate(([DOC])=>{const a=window.__fs.doc(DOC),p=a.ctProgress,m=JSON.parse(p.ct_syncmeta);p.ct_elo='1700';m.t.ct_elo=Date.now()+5;p.ct_syncmeta=JSON.stringify(m);window.__fs.put(DOC,a);},[DOC]);const mid=((await fsx(b,'doc',DOC))||{}).ctProgress||{},w=await fsx(b,'waiting',DOC)||[];await fsx(b,'line','up');await b.settle(1500);const p1=((await fsx(b,'doc',DOC))||{}).ctProgress||{};
    const t0=Date.now(),in2=await till(b,async()=>{const p=((await fsx(b,'doc',DOC))||{}).ctProgress||{};return p.ct_sound==='0'?p:null;},30000),took=Math.round((Date.now()-t0)/1000);const h2=await LS(b);
    L.say(sv2.ok&&!!said2&&mid.ct_sound==='1'&&w.length===0&&p1.ct_elo==='1700'&&p1.ct_sound==='1'&&!!in2&&in2.ct_elo==='1700'&&h2.ct_elo==='1700'&&h2.ct_sound==='0',T+'TC-AC17ag the line goes in that moment: the backup is refused and he is told ("'+(said2||'nothing')+'"), nothing of it waits, and the level his other phone sets meanwhile stands when the line is back ('+p1.ct_elo+'); with nobody touching the app it is made again by itself ('+(in2?'after '+took+' s':'NOT in 30 s')+'): Sound off and level '+((in2||p1).ct_elo)+' in the account, both here',{sv2,said2,w,mid:mid.ct_sound,p1:p1.ct_elo,h2:[h2.ct_elo,h2.ct_sound]});
    await once(b,T);errs(b,T);await b.close();},
  // ════════ the line is dead when the app opens ════════
  dead:async()=>{const T='dead line at the start: ';const b=await start('dead',{line:'dead',lag:2500,store:{ct_coachfree:'1'}});const s0=await LS(b);
    await till(b,()=>fsx(b,'now'),8000);await fsx(b,'probeWrite',DOC,{coachfree:1,updatedAt:1});   // RE-KEYED batch 18 AC19: the one small save that waits is put there by the gate (see the header); the first read is answered 2.5 s after it was asked
    await b.settle(3900);   // the first reads have had their 2.5 s; the board colours' save used to go at 0.8 s and the app's own count of free looks at 1.5 s
    const r1=await reads(b),in1=await signedIn(b),w1=await fsx(b,'waiting',DOC)||[];
    L.say(in1&&r1.length>=1&&r1.every(x=>!!x.got&&x.got!=='server')&&w1.some(x=>x.keys.includes('coachfree')),T+'TC-AC17a PRECONDITION he is signed in, one small save waits to go up (the free Coach looks he has used: '+(w1.some(x=>x.keys.includes('coachfree'))?'it waits, '+w1.filter(x=>x.keys.includes('coachfree')).map(x=>x.who==='gate'?'put there by this gate':'sent by the app').join(' and '):'NOT waiting')+'), and the account was asked for '+r1.length+' time'+(r1.length===1?'':'s')+' with no answer from the server ('+r1.map(x=>x.got||'no answer yet').join(', ')+')',r1);
    // (i) the stand-in itself, on a document of its own
    const p0=await fsx(b,'probe','probe/one','default');await fsx(b,'probeWrite','probe/one',{pz:{streak:3},updatedAt:1});const p1=await fsx(b,'probe','probe/one','default'),p2=await fsx(b,'probe','probe/one','server');
    L.say(!!p0&&p0.refused==='unavailable'&&!!p1&&p1.exists===true&&p1.fromCache===true&&(p1.keys||[]).join()==='pz,updatedAt'&&!!p2&&p2.refused==='unavailable',T+'TC-AC17b PRECONDITION (i) the stand-in answers as the SDK does on a dead line: nothing waiting = '+(p0&&p0.refused?'refused':'answered')+'; one save waiting = '+(p1&&p1.exists?'answered from the cache with '+(p1.keys||[]).join(' and ')+' and no more':'refused')+'; asked of the server = '+(p2&&p2.refused?'refused':'answered'),{p0,p1,p2});
    const his=w1.filter(x=>x.keys.some(k=>k!=='coachfree'&&k!=='updatedAt'));
    L.say(his.length===0,T+'TC-AC17c (must not) nothing of his waits to go up before the account has been read, but that one count: not the board colours, his progress or his puzzles ('+(his.length?his.length+' waiting: '+his.map(x=>x.keys.join('+')).join('; '):'none of them waits')+')',w1);
    const s1=await LS(b),moved=Object.keys(HERE()).concat([PZKEY,'ct_syncmeta','ct_theme','ct_coachfree']).filter(k=>s1[k]!==s0[k]);const scr=await shows(b);
    if(process.env.CT_G573_DUMP)L.note('HOME: '+scr.slice(0,900));
    const c1=cont(scr);L.say(moved.length===0&&c1.length>2,T+'TC-AC17d with the line dead he has his own phone\'s progress: '+(moved.length?'CHANGED '+moved.join(', '):'every stored value is what it was')+', and Home goes on with his last lesson ("Continue: '+(c1||'NOTHING')+'")',moved);
    // ── the line is back, and he comes back to the app ──
    await fsx(b,'line','up');await back(b);
    const got=await fromServer(b);await b.settle(4500);   // the merge is saved at once; the board colours and the puzzles a second later
    L.say(!!got,T+'TC-AC17e PRECONDITION the line is back and he comes back to the app: the account is read from the server'+(got?' (read '+got.n+', '+(got.keys||[]).length+' fields)':' - NO read reached the server'),(await reads(b)).map(x=>x.got));
    const a=await fsx(b,'doc',DOC)||{},p=a.ctProgress||{},m=meta(p),gone=lost(p);
    L.say(gone.length===0&&+m.t.ct_elo===T_NEW&&+m.t.ct_rating===T_NEW,T+'TC-AC17f (must not) the phone\'s old copy is not written over the account: '+(gone.length?'GONE from the account: '+gone.join(', '):'all eight things the other phone did are still there')+'; the level is '+p.ct_elo+' with '+(+m.t.ct_elo===T_NEW?'the other phone\'s time':+m.t.ct_elo===T_OLD?'THIS PHONE\'S OLD TIME':'time '+m.t.ct_elo),{gone,elo:p.ct_elo,t:m.t.ct_elo});
    const mine=[p.ct_sound==='0'&&+m.t.ct_sound===T_LATE,(J(p.ct_tacsolved)||[]).includes(0),(J(p.ct_mymistakes)||[]).some(c=>c&&c.played==='Kf1')];
    L.say(mine.every(Boolean),T+'TC-AC17g and what this phone changed last is in the account too: Sound '+(p.ct_sound==='0'?'off':'ON')+' with '+(+m.t.ct_sound===T_LATE?'its time':'time '+m.t.ct_sound)+', its tick '+(mine[1]?'there':'MISSING')+', its own mistake '+(mine[2]?'there':'MISSING'),{sound:p.ct_sound,t:m.t.ct_sound,ticks:p.ct_tacsolved});
    const s2=await LS(b),here=lost(s2);await b.home();const c2=cont(await shows(b));
    L.say(here.length===0&&s2.ct_sound==='0'&&c2.length>2&&c2!==c1,T+'TC-AC17h the phone has what the other phone did: '+(here.length?'MISSING here: '+here.join(', '):'all eight in its store')+', it keeps its own Sound '+(s2.ct_sound==='0'?'off':'ON')+', and Home goes on with the lesson the other phone opened last ("Continue: '+(c2||'NOTHING')+'", was "'+c1+'")',{here,c1,c2});
    const pz=a.pz||{},hp=J(s2[PZKEY])||{};
    L.say(a.theme===4&&s2.ct_theme==='4'&&pz.xp===300&&Object.keys(pz.solved||{}).length===3&&pz.online===2&&hp.xp===300&&Object.keys(hp.solved||{}).length===3,T+'TC-AC17i the account\'s board colours and puzzles stand: colours '+a.theme+' in the account and '+s2.ct_theme+' here (the account had 4, this phone 0); '+pz.xp+' XP, '+Object.keys(pz.solved||{}).length+' solved and '+pz.online+' online in the account (it had 300, 3 and 2; this phone 60, 1 and 0), '+hp.xp+' XP and '+Object.keys(hp.solved||{}).length+' solved here',{theme:a.theme,here:s2.ct_theme,pz,hp});
    if(process.env.CT_G573_DUMP)L.note('LOG: '+JSON.stringify(await fsx(b,'log')).slice(0,3000));
    await once(b,T);errs(b,T);await b.close();},
  // ════════ the line drops with the app open ════════
  drop:async()=>{const T='the line drops with the app open: ';const b=await start('drop',{});const first=await fromServer(b);await b.settle(4500);const w0=await fsx(b,'waiting',DOC),a0=await fsx(b,'doc',DOC)||{};
    await fsx(b,'line','dead');const col=await look(b,'look-th-5');await b.settle(3200);const w1=await fsx(b,'waiting',DOC)||[];   // other board colours: their save goes 0.8 s later, and is refused
    // RE-KEYED batch 18 B44 (the final read's AO-5): the colours' save was the one that waited. Nothing of his waits any more but the code of a game he started, so the gate puts one there: the fault this block is about needs a save waiting
    await fsx(b,'probeWrite',DOC,{games:['ABCDE'],updatedAt:1});const w1b=await fsx(b,'waiting',DOC)||[];
    L.say(!!first&&Array.isArray(w0)&&w0.length===0&&lost(a0.ctProgress).length===0&&col.ok&&w1.length===0&&w1b.length===1,T+'TC-AC17j PRECONDITION the first read came from the server and the two copies were merged; then the line drops and he picks other board colours: they are not kept to be sent later ('+(w1.length?'WAITING: '+w1.map(x=>x.keys.join('+')).join('; '):'nothing waits')+'); the code of a game waits ('+w1b.map(x=>x.keys.join('+')).join('; ')+')',{first:!!first,w0,w1,w1b,col});
    // his other phone, meanwhile: a higher level and a third lesson
    const far=await b.page.evaluate(([DOC,d])=>{const at=Date.now()+5,a=window.__fs.doc(DOC),p=a.ctProgress,m=JSON.parse(p.ct_syncmeta);p.ct_elo='1500';m.t.ct_elo=at;const lp=JSON.parse(p.ct_learnprog);lp['Caro-Kann Defense']={learned:true,days:[d],bseq:1};p.ct_learnprog=JSON.stringify(lp);m.t.ct_learnprog=at;p.ct_syncmeta=JSON.stringify(m);window.__fs.put(DOC,a);return {at};},[DOC,day(0)]);
    const n0=(await reads(b)).length;const sv=await sound(b);   // a change here: its backup reads the account first, 2.5 s later
    const r=await till(b,async()=>{const x=await reads(b);const y=x[x.length-1];return x.length>n0&&y&&y.got?y:null;},9000);await b.settle(1500);const w2=await fsx(b,'waiting',DOC)||[];
    L.say(sv.ok&&!!r&&r.got==='refused'&&!w2.some(x=>x.keys.includes('ctProgress')),T+'TC-AC17k (must not) the backup\'s read is not answered from the cache, and his whole copy is not put in the queue: the read was '+(r?r.got==='cache'?'ANSWERED FROM THE CACHE with '+(r.keys||[]).join(' and '):r.got:'never made')+'; waiting now: '+(w2.map(x=>x.keys.join('+')).join('; ')||'nothing'),{r,w2});
    await closeMenu(b);await fsx(b,'line','up');await back(b);const got=await fromServer(b,r?r.n:0);await b.settle(4500);
    const a=await fsx(b,'doc',DOC)||{},p=a.ctProgress||{},m=meta(p),gone=lost(Object.assign({},p,{ct_elo:'1400'}));
    L.say(!!got&&p.ct_elo==='1500'&&+m.t.ct_elo===far.at&&!!(J(p.ct_learnprog)||{})['Caro-Kann Defense']&&gone.length===0&&p.ct_sound==='1'&&+m.t.ct_sound>=sv.at,T+'TC-AC17l the line is back: what the other phone did meanwhile stands in the account (level '+p.ct_elo+(+m.t.ct_elo===far.at?' with its time':' with ANOTHER time')+', the third lesson '+((J(p.ct_learnprog)||{})['Caro-Kann Defense']?'there':'GONE')+(gone.length?', GONE: '+gone.join(', '):'')+'), and this phone\'s Sound is there with it ('+(p.ct_sound==='1'?'on':'still off')+(+m.t.ct_sound>=sv.at?', timed at the tap':', NOT timed')+')',{got:!!got,elo:p.ct_elo,t:m.t.ct_elo,far,sound:p.ct_sound});
    const s=await LS(b);L.say(s.ct_elo==='1500'&&!!(J(s.ct_learnprog)||{})['Caro-Kann Defense']&&a.theme===5&&s.ct_theme==='5',T+'TC-AC17m this phone has what the other phone did (level '+s.ct_elo+', the third lesson '+((J(s.ct_learnprog)||{})['Caro-Kann Defense']?'here':'NOT here')+'), and the colours he picked are his and in the account ('+s.ct_theme+' here, '+a.theme+' there)',{elo:s.ct_elo,theme:a.theme});
    await once(b,T);errs(b,T);await b.close();},
  // ════════ no connection at all: the Firebase files are not asked for (WB12) ════════
  off:async()=>{const T='no connection at all: ';const b=await start('off',{off:true});await b.settle(1600);const in0=await signedIn(b),r0=await reads(b),scr=await shows(b),s0=await LS(b);
    const pc=await look(b,'look-pc-spatial');await b.settle(700);const s1=await LS(b),t1=+meta(s1).t.ct_pieceSet||0;
    const c1=cont(scr);L.say(!in0&&r0.length===0&&c1.length>2&&lost(s0).length===8&&pc.ok&&s1.ct_pieceSet==='spatial'&&t1>=pc.at,T+'TC-AC17n with no connection he is not signed in and nothing is asked of the account ('+r0.length+' reads); he has his phone\'s progress (Home goes on with "Continue: '+(c1||'NOTHING')+'"), and the pieces he picks are kept and timed ('+s1.ct_pieceSet+(t1>=pc.at?', timed at the tap':', NOT timed')+')',{in0,r0:r0.length,set:s1.ct_pieceSet,t1,at:pc.at});
    await b.page.evaluate(()=>{sessionStorage.setItem('fs573off','0');window.dispatchEvent(new Event('online'));});const got=await fromServer(b);await b.settle(4500);
    const in1=await signedIn(b),a=await fsx(b,'doc',DOC)||{},p=a.ctProgress||{},m=meta(p),gone=lost(p),s2=await LS(b),here=lost(s2);
    L.say(in1&&!!got&&gone.length===0&&here.length===0&&p.ct_pieceSet==='spatial'&&+m.t.ct_pieceSet===t1&&p.ct_sound==='0'&&s2.ct_pieceSet==='spatial',T+'TC-AC17o back online, with nothing opened again: he is signed in ('+in1+'), the account is read from the server ('+!!got+'), what the other phone did is in the account and here ('+(gone.concat(here).length?'MISSING: '+gone.concat(here).join(', '):'all eight, both sides')+'), and so are the pieces he picked with no connection ('+p.ct_pieceSet+(+m.t.ct_pieceSet===t1?', with their time':', ANOTHER time')+') and his Sound ('+(p.ct_sound==='0'?'off':'ON')+')',{in1,got:!!got,gone,here,set:p.ct_pieceSet});
    await once(b,T);errs(b,T);await b.close();},
  // ════════ the phone's store is full, signed in ════════
  full:async()=>{const T='a full phone, signed in: ';const both=()=>Object.assign({},THERE(),{ct_mymistakes:[DUE,THEIRS]});
    const b=await start('full',{full:true,phone:Object.assign({},PLAIN,both(),{ct_syncmeta:timed(both(),T_NEW),ct_theme:'4',[PZKEY]:THERE_PZ()}),docs:{[DOC]:{ctProgress:Object.assign(text(both()),{ct_syncmeta:timed(both(),T_NEW)}),theme:4,hintprefs:{},pz:THERE_PZ(),updatedAt:T_NEW}}});
    const first=await fromServer(b);await b.settle(4200);const a0=await fsx(b,'doc',DOC)||{};
    // the store fills up, and he switches Sound off
    const sv=await sound(b,true);const said=await till(b,()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&/out of storage space/.test(x.textContent||'')&&x.getBoundingClientRect().width>1);return e?e.textContent.trim():null;}),3000);
    const ref=await b.page.evaluate(()=>(window.__refused||[]).slice()),s1=await LS(b);
    L.say(!!first&&(a0.ctProgress||{}).ct_sound==='1'&&sv.ok&&ref.includes('ct_sound')&&s1.ct_sound==='1',T+'TC-AC17p PRECONDITION the phone and the account agree (Sound on), the store is full, and it refuses his change: '+(ref.includes('ct_sound')?'the write of Sound was refused and the store still says on':'NOT refused ('+ref.slice(0,4).join(', ')+')'),{ref:ref.slice(0,8),stored:s1.ct_sound});
    const e1=await till(b,async()=>{const d=await fsx(b,'doc',DOC);return d&&d.ctProgress&&d.ctProgress.ct_sound==='0'?d:null;},8000);const t1=e1?+meta(e1.ctProgress).t.ct_sound||0:0;
    L.say(!!e1&&t1>=sv.at,T+'TC-AC17q what the store refused is in the account within 8 seconds, with its time: Sound is '+(e1?'off there'+(t1>=sv.at?', timed at the tap':', NOT timed'):'STILL ON in the account: his change is neither on the phone nor in the account'),{t1,at:sv.at});
    L.say(!!said&&/out of storage space/.test(said)&&/goes to your account/.test(said)&&!/sign in to keep/.test(said),T+'TC-AC17r and the phone says what is true for a player who is signed in ("'+(said||'nothing said')+'")',said);
    await closeMenu(b);
    // a mistake answered right on its return leaves the list: its write is refused too
    let played=false;try{await b.tile('Review');await b.settle(900);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/Practice mistakes/.test(x.textContent||'')&&x.getBoundingClientRect().width>1);if(e)e.click();});
      await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:8000});await b.settle(900);await b.move('d1','d5',700);await b.settle(700);played=true;}catch(e){L.note(T+'the drill: '+one(e));}
    const e2=await till(b,async()=>{const d=await fsx(b,'doc',DOC);return d&&d.ctProgress&&cards(d.ctProgress).length===1?d:null;},8000);const mk=e2?(meta(e2.ctProgress).s.ct_mymistakes||{})[CARD.fen]:null,s2=await LS(b);
    L.say(played&&cards(s2).length===2&&!!e2&&JSON.stringify(cards(e2.ctProgress))==='["Nd4"]'&&!!mk&&mk[1]>mk[0],T+'TC-AC17q a mistake he clears in the drill, which the store refuses too (it still lists '+cards(s2).length+'), leaves the account and is marked as removed there ('+(e2?JSON.stringify(cards(e2.ctProgress))+(mk&&mk[1]>mk[0]?', marked':', NO mark'):'the account still has '+JSON.stringify(cards((await fsx(b,'doc',DOC)||{}).ctProgress)))+')',{played,mk});
    // the line dies as well, he picks other pieces, and taps Sign out with 'Remove my data' ticked
    await fsx(b,'line','dead');const pc=await look(b,'look-pc-spatial');await b.settle(600);
    let asked=null;try{await b.home();await b.settle(450);await click(b,'button[title="Account"]');await b.settle(700);await click(b,'[data-ct="acct-signout"]');await b.settle(600);await click(b,'[data-ct="acct-signout-go"]');
      asked=await till(b,()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="acct-signout-unsent"]');let out=0;try{out=+sessionStorage.getItem('fs573out')||0;}catch(x){}return e||out?{said:e?(e.innerText||'').replace(/\s+/g,' ').trim():'',out}:null;}),14000);}catch(e){L.note(T+'Sign out: '+one(e));}
    await b.settle(600);const s3=await LS(b),k3=await opens(b),ref3=await b.page.evaluate(()=>(window.__refused||[]).slice());
    L.say(pc.ok&&k3===1&&ref3.includes('ct_pieceSet')&&ref3.includes('ct_mymistakes')&&s3.ct_pieceSet==='classic',T+'TC-AC17p PRECONDITION the store refused the cleared mistake and the pieces as well, and the app was not opened again in between ('+k3+' opening; refused: '+[...new Set(ref3)].join(', ')+'; the store still says '+s3.ct_pieceSet+' pieces)',{k3,ref3:[...new Set(ref3)]});
    L.say(pc.ok&&!!asked&&!asked.out&&/may not be in it yet/.test(asked.said)&&s3.ct_elo==='1400',T+'TC-AC17s (must not) with the line dead too, Sign out with Remove my data does not clear the phone while a change the store refused is not in the account: '+(asked?asked.out?'HE WAS SIGNED OUT AND THE PHONE CLEARED (level '+JSON.stringify(s3.ct_elo)+')':'"'+asked.said.slice(0,90)+'"':'nothing was said'),{asked,elo:s3.ct_elo,pc});
    // the line is back; then the app is opened again, with room in the store
    await click(b,'[data-ct="acct-signout-confirm"] button','^Cancel$');await b.settle(500);await fsx(b,'line','up');await back(b);const e3=await till(b,async()=>{const d=await fsx(b,'doc',DOC);return d&&d.ctProgress&&d.ctProgress.ct_pieceSet==='spatial'?d:null;},12000);await b.settle(1500);
    const s4=await LS(b);await b.page.evaluate(()=>{sessionStorage.setItem('fs573full','0');});await b.open();await fromServer(b);await b.settle(3500);const s5=await LS(b);
    L.say(!!e3&&s4.ct_sound==='1'&&s4.ct_pieceSet==='classic'&&cards(s4).length===2&&s5.ct_sound==='0'&&s5.ct_pieceSet==='spatial'&&JSON.stringify(cards(s5))==='["Nd4"]',T+'TC-AC17t opened again with room, the account gives back what the full store never took: before, the store said Sound '+(s4.ct_sound==='1'?'on':'off')+', '+s4.ct_pieceSet+' pieces and '+cards(s4).length+' mistakes; now Sound '+(s5.ct_sound==='0'?'off':'ON')+', '+s5.ct_pieceSet+' pieces and '+JSON.stringify(cards(s5)),{e3:!!e3,s4:{s:s4.ct_sound,p:s4.ct_pieceSet,c:cards(s4)},s5:{s:s5.ct_sound,p:s5.ct_pieceSet,c:cards(s5)}});
    await once(b,T,2);errs(b,T);await b.close();},
  // ════════ what a full phone says, whole on the screen at three sizes (a browser's measure; the no-browser tool has no layout) ════════
  words:async()=>{for(const geo of ['kunal761','se','w812h375']){const T=geo+' a full phone\'s words: ';const both=()=>THERE();
      const b=await start('words-'+geo,{geo,full:true,phone:Object.assign({},PLAIN,both(),{ct_syncmeta:timed(both(),T_NEW),ct_theme:'4',[PZKEY]:THERE_PZ()})});await fromServer(b);await b.settle(3800);
      const sv=await sound(b,true);const w=await till(b,()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&/out of storage space/.test(x.textContent||'')&&x.getBoundingClientRect().width>1);if(!e)return null;const r=e.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const q=[...g.getClientRects()];
        const out=q.filter(c=>c.left<-0.5||c.right>innerWidth+0.5||c.top<-0.5||c.bottom>innerHeight+0.5).length,cut=q.filter(c=>c.left<r.left-0.5||c.right>r.right+0.5||c.top<r.top-0.5||c.bottom>r.bottom+0.5).length;
        return {t:e.textContent.trim(),fs:parseFloat(getComputedStyle(e).fontSize),lines:q.length,out,cut,box:[r.left,r.top,r.right,r.bottom].map(Math.round),vw:innerWidth,vh:innerHeight};}),3000);
      if(SHOT&&w){try{await b.page.screenshot({path:path.join(SHOT,'573-a-full-phone-signed-in-'+geo+'.png')});}catch(e){}}
      L.say(sv.ok&&!!w&&/goes to your account/.test(w.t)&&w.fs>=12&&w.lines>=1&&w.out===0&&w.cut===0&&w.box[0]>=0&&w.box[2]<=w.vw&&w.box[1]>=0&&w.box[3]<=w.vh,T+'TC-AC17r the words are whole on the screen: '+(w?w.lines+' line'+(w.lines===1?'':'s')+' of '+w.fs+' points, '+w.out+' off the screen, '+w.cut+' outside their box '+JSON.stringify(w.box)+' of '+w.vw+'x'+w.vh:'NOT SAID'),w);
      errs(b,T);await b.close();}},
  // ════════ a second phone has solved a puzzle today (the sync's side of gate 500's TC-PZ17i) ════════
  solved:async()=>{const T='a second phone: ';const mine=()=>Object.assign({},HERE(),{ct_sound:'1'});
    const b=await start('solved',{phone:Object.assign({},PLAIN,mine(),{ct_syncmeta:timed(mine(),T_OLD),ct_theme:'4'}),docs:{[DOC]:{ctProgress:Object.assign(text(mine()),{ct_syncmeta:timed(mine(),T_OLD)}),theme:4,hintprefs:{},updatedAt:T_OLD}}});
    const first=await fromServer(b);await b.settle(4200);
    // (batch 18 PZ24: the first two puzzles are c2, the ladder, and c3; they were g0 and g1)
    // his other phone, a minute ago: it solved the first puzzle by itself and finished the second with the answer shown. The day's list is in his progress, the solved puzzles beside it.
    const far=await b.page.evaluate(([DOC])=>{const at=Date.now()-60000,d=new Date(),today=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),a=window.__fs.doc(DOC),p=a.ctProgress,m=JSON.parse(p.ct_syncmeta);
      p.ct_daily3=JSON.stringify({date:today,lesson:0,puz:2,ids:{c2:1,c3:2}});m.t.ct_daily3=at;p.ct_pzshown=JSON.stringify({c3:1});m.t.ct_pzshown=at;p.ct_syncmeta=JSON.stringify(m);a.pz={solved:{c2:1},streak:1,streakAt:at,best:1,xp:60,online:0};window.__fs.put(DOC,a);return {at,today};},[DOC]);
    const a1=await fsx(b,'doc',DOC)||{},ids=(J((a1.ctProgress||{}).ct_daily3)||{}).ids||{},s0=await LS(b),h0=J(s0[PZKEY])||{};
    L.say(!!first&&!!ids.c2&&!!ids.c3&&!!(a1.pz&&a1.pz.solved&&a1.pz.solved.c2)&&!(a1.pz.solved.c3)&&Object.keys(h0.solved||{}).length===0,T+'TC-AC17u PRECONDITION the other phone\'s solve is in the account in both places, the day\'s list ('+Object.keys(ids).join(', ')+') and the solved puzzles ('+Object.keys((a1.pz||{}).solved||{}).join(', ')+'); the puzzle it finished with the answer shown is in the first only; and this phone, open all along, has solved none',{ids,pz:a1.pz,h0});
    const n0=((await reads(b)).pop()||{}).n||0;const sv=await sound(b);const got=await fromServer(b,n0);await b.settle(2200);await closeMenu(b);   // something small done here: its backup reads the account first
    const s1=await LS(b),h1=J(s1[PZKEY])||{},d3=J(s1.ct_daily3)||{},a2=await fsx(b,'doc',DOC)||{};
    L.say(sv.ok&&!!got&&!!(d3.ids&&d3.ids.c2)&&!!(h1.solved&&h1.solved.c2),T+'TC-AC17v after this phone\'s next backup the puzzle is among its solved puzzles, as it is in the day\'s list: solved here '+JSON.stringify(Object.keys(h1.solved||{}))+', the day\'s list '+JSON.stringify(Object.keys(d3.ids||{})),{got:!!got,h1,d3});
    L.say(!!got&&!(h1.solved&&h1.solved.c3)&&!(a2.pz&&a2.pz.solved&&a2.pz.solved.c3)&&h1.xp===60&&(a2.pz||{}).xp===60,T+'TC-AC17x (must not) the puzzle that was only finished with the answer shown is not made a solved one by the backup, here ('+JSON.stringify(Object.keys(h1.solved||{}))+') or in the account ('+JSON.stringify(Object.keys((a2.pz||{}).solved||{}))+'); the XP is the account\'s 60 on both sides ('+h1.xp+', '+(a2.pz||{}).xp+')',{h1,pz:a2.pz});
    // he opens that first puzzle here and solves it
    const rd=()=>b.page.evaluate((k)=>{const Q=x=>{try{return JSON.parse(localStorage.getItem(x)||'null');}catch(e){return null;}};const q=Q(k)||{},t=Q('ct_daily3')||{},d=Q('ct_daily')||{};return {streak:q.streak||0,xp:q.xp||0,solved:Object.keys(q.solved||{}).length,steps:t.puz||0,days:d.streak||0};},PZKEY);
    let said='',before=null,after=null,n=null;try{await Z.startTraining(b);for(let i=0;i<4;i++){n=await b.page.evaluate(()=>{const c=document.querySelector('[data-ct="pz-count"]');const m=c&&/Puzzle (\d+) of/.exec((c.getAttribute('aria-label')||'')+' '+(c.innerText||'').replace(/\s+/g,' '));return m?+m[1]:null;});if(n===1||n==null)break;await Z.tapAria(b,'Previous puzzle',700);}
      before=await rd();await b.move('b6','b8',0);const w=await Z.waitMsg(b,/^(🎉|👁)/,3500);await b.settle(900);said=w?w.text:'';after=await rd();}catch(e){L.note(T+'the puzzle: '+one(e));}
    L.say(n===1&&PRACTICE.test(said)&&!!before&&!!after&&JSON.stringify(before)===JSON.stringify(after),T+'TC-AC17w solved here, the puzzle his other phone solved today is a practice run and adds nothing: "'+said.slice(0,70)+'"; '+(after?after.solved+' solved, '+after.xp+' XP, streak '+after.streak+' (before: '+before.solved+', '+before.xp+', '+before.streak+')':'not played'),{n,before,after});
    await once(b,T);errs(b,T);await b.close();},
};
L.run(async()=>{L.note('the bridge: '+(BRIDGE==='lines'?'index.html\'s two lines over the model, put on the page (CT_G573_BRIDGE=lines: the no-browser tool; not the graded run)':'the page\'s own, its four Firebase files answered by stand-ins')+'; index.html '+require('crypto').createHash('md5').update(PAGE).digest('hex').slice(0,12));
  for(const k of Object.keys(blocks)){if(!on(k))continue;if(k==='words'&&BRIDGE==='lines'){L.note('words: not run in the no-browser tool (no layout)');continue;}try{await blocks[k]();}catch(e){L.say(false,k+': the block threw: '+one(e));}}},'GATE 573');
