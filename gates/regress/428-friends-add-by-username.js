'use strict';
// GEOMETRY [ON4, batch 18 B1]: the Friends sheet is read at his phone (kunal761, 375x761 with insets, R19) and at the small phone (se,
// 320x568), where a 20-character username and the Change field have the least room. What the sheet SENDS does not depend on the screen,
// so the add, taken, suggestion and before-the-rules arms run at kunal761, and the layout arm at both.
// THE ENGINE BRANCH: no line here asks an engine for anything (Home, the New game sheet and the Friends sheet); no launch names ct_pool.
// gates/regress/428-friends-add-by-username.js - FRIENDS ADD EACH OTHER BY A SHORT @USERNAME, NOT THE 28-CHARACTER ID. TC-ON4-01..09.
//
// WHY [ON4, batch 18; jobs/friends-add-each-other-by-a-username-not-the-long-id-2026-12-20; flags/friends-add-by-username-2026-12-20;
// Kunal on 20 Dec 2026: "We should be able to add friends with our user ids, not this long code"; his Desk 228 pick A, the rules as
// written, adding "I think we can also suggest they use the same username as chess.com or another chess site"]: each signed-in player
// claims one unique @username - 3 to 20 letters, digits or underscore, kept in small letters. The Friends sheet shows 'Your username
// @handle' with Copy and Change where the ID box was; Add a friend takes a username, looks it up and sends the request to that account
// through the same CTCloud.friendRequest as before; a pasted ID still works; friend rows show the @username under the name.
//
// HOW, AND ITS LIMIT. The REAL bridge runs: index.html's own module script (the only code that touches Firestore), against a STAND-IN
// FIREBASE SDK served from the gstatic.com addresses it imports (gates 171 and 313's route, with a Firestore that keeps documents). The
// stand-in's Firestore is an in-memory document store with real transactions - every write of a transaction is checked first and
// nothing is applied unless all pass - and it knows ONE collection's rules, usernames/{handle}, written from firestore.rules: read for
// the signed-in player, create only when absent, only under the caller's uid, only {uid, at} under a 3-to-20 a-z0-9_ id; update never;
// delete only by the owner. With rules 'old' it refuses every usernames read and write, which is what the rules published before this
// job do (their catch-all denies an unknown collection). So a line here reads WHAT IS ON SCREEN and WHAT REACHED THE STORE - the
// documents, and which transaction wrote each - never a hook this build added: every element is found by the words it shows.
// WHAT IT DOES NOT PROVE: that Firestore evaluates firestore.rules the way the stand-in models them. That is the emulator's job
// (rules-test/firestore.rules.test.js, 'usernames: ...'; NOT RUN in this sandbox - no emulator here). TC-ON4-09 checks the rules TEXT
// only. Two phones and two real accounts are Kunal's to try after he publishes the rules (the job's close parts 5 and 6).
//
// THE LINES (each starts with its geometry, or 'rules' for the text check)
//  TC-ON4-01  THE SHEET. Signed in with no username, opening Friends claims the suggestion and shows 'Your username', '@kunal', Copy and
//             Change; the 28-character ID is nowhere on the sheet; the Add field says @username and its helper says username; a
//             friend's row shows the friend's @username under the name, both whole. The claim reached the store as ONE transaction
//             writing usernames/kunal = {uid, at} and users/{uid}.handle. Copy copies '@kunal'.
//  TC-ON4-02  THE SHEET FITS AND READS, measured after each interaction: as opened, with the Change field open, with a 20-character
//             username, and with an error line and its offer showing - nothing is wider than the screen, no text is cut at a box's
//             edge or behind an ellipsis, the usernames are whole, no text is under 12 points and the fields are 16; and (as opened,
//             and with the error showing) every text reads at or over its contrast line, by gate 144's compositor. The waiting
//             sheet ('Getting your username…') is read the same way, at both sizes, in the late-account arm of TC-ON4-07.
//  TC-ON4-03  A RENAME FREES THE OLD NAME: after Change to a new username the store holds the new document, the old one is GONE, and
//             users/{uid}.handle is the new one - all three written by one transaction.
//  TC-ON4-04  ADD A FRIEND: '@Magnus_FAN' (with the @, mixed capitals) and 'ALEX_K' (no @, capitals) each put ONE friendReqs document
//             in the store addressed to that player's ACCOUNT ID, sent under this player's ID; the sheet says the request went to
//             @magnus_fan. A username nobody has sends nothing and says so. His own username sends nothing. A thing that is neither a
//             username nor an ID sends nothing.
//  TC-ON4-05  THE ID STILL WORKS: a pasted 28-character ID puts a request addressed to exactly that ID in the store, with no username
//             looked up for it.
//  TC-ON4-06  TAKEN: with @kunal and @kunal2 held by other players, the first open claims @kunal3 and leaves theirs untouched. A Change
//             to a taken username changes nothing in the store, says it is taken and offers the same name with digits (the first one
//             free); taking the offer claims it and frees the old one.
//  TC-ON4-07  THE SUGGESTION ORDER: chess.com name first, else the Lichess name, else the Google first name - a hyphen becomes an
//             underscore, capitals become small. An account he said is not his is not suggested. Change lists the other names. On a
//             new device whose chess.com name is still coming down from the account, the claim waits for it.
//  TC-ON4-08  BEFORE THE RULES ARE PUBLISHED (the stand-in refuses usernames), at both sizes: the sheet shows 'Your ID' and the ID box as
//             it did before, with one plain line; nothing was written; it fits and reads; a pasted ID still sends a request; a typed
//             username sends nothing and says usernames cannot be looked up; no app error.
//  TC-ON4-09  THE RULES TEXT (static): usernames/{handle} has exactly four allow lines - read for a signed-in player; create only under
//             the caller's uid, a 3-to-20 a-z0-9_ id and the keys uid and at; update false; delete only by the owner - and one match
//             block names the collection.
// ENV: CT_G428_ONLY=a,b,... runs some blocks (a sheet, b add, c taken, d suggestion, e before-the-rules, r rules text) - a subset, never
// a push gate. CT_INDEX=<file> serves that file as index.html (a control of the bridge); CT_RULES=<file> is read as firestore.rules.
// CT_G428_SHOT=<path prefix> takes the sheet's pictures and stops (see pictures() below).
// ON THE REAL TREE: 103 pass, 0 fail (102 of its own and the harness's font pin) on trial 3906bf1c8ec1 (chess.jsx 136295b07b2d) at cb067b28,
// 23 Dec 2026; the grading machine's own trial 4785207cd944 the same (kunal761 60/60, se 37/37, rules 5/5).
// THE CONTROLS, run on 23 Dec 2026 at cb067b28 and 31e70044 (this file's assertion lines are the same at both; the three pairs breaks
// by gates/pairs/run-pairs.js, base cb067b28; the rest by hand). BETWEEN THEM EVERY LINE HAS GONE RED AT LEAST ONCE EXCEPT THIRTEEN: the
// three DENOMINATORs, the two 'signed in on the stand-in' PRECONDITIONs and the eight 'zero app errors' lines. 31 lines are red ONLY on
// the tree before (the feature absent) - the sheet's words, the claim's store lines, the contrast lines - and the 'falls back to the ID
// box' lines of TC-ON4-08 are GREEN on the tree before (that tree IS the ID box): their control is the swallowed refusal. Which lines
// each one reddens is said in its record.
// CONTROL-RECORD: 31e70044 2026-12-23 total=103 red=81 scope=env:CT_INDEX=018db95280bc,trial:de30cab673e1 how=ON4, THE TREE BEFORE (356f686c's chess.jsx as the trial, CT_INDEX its index.html, CT_RULES its firestore.rules 643dd94ee56c): the sheet is the ID box, nothing is claimed and no username is looked up - 81 red; green: the 13 lines above and, of TC-ON4-08, 'falls back to the ID box', 'Copy copies the ID' and 'a pasted ID still sends a request' at both sizes and 'the fallback sheet fits' at kunal761 (at se that line is red on the tree before: the friend's name behind an ellipsis, which this job's row fix removes)
// CONTROL-RECORD: 31e70044 2026-12-23 total=47 red=7 scope=env:CT_G428_ONLY=a,trial:5840bd8323a7 how=ON4, the rows do not wrap (the username row on one line with its two buttons, and the friend's row as it was before this job - no wrap, the text column squeezed beside Challenge and the X), block a alone: TC-ON4-02 'with a 20-character username' and 'with the error line and its offer' red at both sizes (Copy and Change out to 442 on a 375 screen and 432 on a 320 one, the sheet scrolling sideways); at se also the friend's row line (the name behind an ellipsis, the username 70.8 wide over three lines) and the 'as opened' and 'Change field open' fit lines (text cut)
// CONTROL-RECORD: 31e70044 2026-12-23 total=103 red=17 scope=trial:e543268bd34a how=ON4, five breaks in one trial for lines the pairs breaks leave green: an account he said is not his is suggested (TC-ON4-07 'peter-patzer' red: @peter_patzer claimed); the claim does not wait for the account's copy (the late-account PRECONDITION, the waiting-sheet line and 'the claim waited' red at both sizes: @kunal claimed); no digits are tried (the four TC-ON4-06 lines red, and with them the 'error line and its offer' PRECONDITION at both sizes); Copy copies the name without its @ ('Copy copies @kunal' red at both sizes); a two-letter username is not stopped on the sheet (that line red at both sizes)
// CONTROL-RECORD: cb067b28 2026-12-23 total=103 red=10 scope=trial:dc77edc4e8a4 how=ON4 pairs break on4-username-sent-raw (the lookup skipped: the typed username handed to CTCloud.friendRequest as if it were an account ID): TC-ON4-04 red on '@Magnus_FAN' (the request addressed to 'magnus_fan'), 'ALEX_K', the username nobody has (a request sent), his own username, '@ab' and the friend's username; both TC-ON4-05 lines (six requests where three belong; no lookup had run before the paste); TC-ON4-08 'a typed username sends nothing' at kunal761 and se
// CONTROL-RECORD: cb067b28 2026-12-23 total=103 red=5 scope=trial:e2110a7311f1 how=ON4 pairs break on4-rename-keeps-the-old-username (index.html in the break's worktree: the claim's transaction no longer deletes the account's old username; the bundle is the tree's own chess.jsx): TC-ON4-03 'the rename frees the old name' (usernames/kunal still there) and 'in ONE transaction' (two writes, no delete) red at kunal761 and se, TC-ON4-06 'taking the offer claims @kunal4 and frees @kunal3' red (kunal3 still held)
// CONTROL-RECORD: cb067b28 2026-12-23 total=103 red=3 scope=trial:0dd754ae728d how=ON4 pairs break on4-suggestion-order-swapped (the Lichess name asked before the chess.com name): TC-ON4-07 red on the first claim (@li_kunal shown and stored where @chess_kunal_99 belongs), on the order of Change's suggestions and on the tap on the first of them
// CONTROL-RECORD: cb067b28 2026-12-23 total=21 red=14 scope=env:CT_G428_ONLY=e,trial:c5459667b215 how=ON4, the refusal swallowed (chess.jsx's fail() in the username effect made empty, so a refused lookup never turns the sheet to the ID box), block e alone: every TC-ON4-08 line but the PRECONDITION and 'zero app errors' red at kunal761 and se (7 each) - no 'Your ID', no plain line, the fit and contrast lines (their own 'Your ID is on screen' half), Copy, the pasted ID and the typed username; this is the control that found 'Getting your username…' at 4.14 to 1 on the 320-wide phone
// CONTROL-RECORD: cb067b28 2026-12-23 total=16 red=1 scope=env:CT_G428_ONLY=d,trial:015e23462c96 how=ON4, THE TREE BEFORE THE READABLE WAITING LINE (405fb46d's chess.jsx, 'Getting your username…' at .5 white), block d alone: 'se TC-ON4-02 while the username is being fetched ... reads at or over its line' red (4.14 against 4.5 at 18px); the same line at kunal761 green there (18.75px bold is large text, line 3)
// CONTROL-RECORD: cb067b28 2026-12-23 total=5 red=1 scope=env:CT_G428_ONLY=r how=ON4 rules text, CT_RULES a copy of firestore.rules (md5 673a7ea10019) whose usernames block allows update to the caller's own uid: 'a username that exists is never rewritten' red; the same line red alone with delete opened to any signed-in player (11cbefc3d809), and the create line red alone with the uid clause removed (6ae3affef3ca); on 356f686c's rules (643dd94ee56c, no usernames block) four of the five red
const L=require('../lib');
const fs=require('fs'),path=require('path');
const {COMP,LOW}=require('../contrast');   // gate 144's compositor and the under-its-line list, as gate 290 and the sweep use them
const ONLY=(process.env.CT_G428_ONLY||'').split(',').filter(Boolean);const on=k=>!ONLY.length||ONLY.includes(k);
const GS='https://www.gstatic.com/firebasejs/10.12.2/';
// account IDs shaped like Firebase's: 28 letters and digits, all of them made up
const ME='Gt7RzKw3NqXb5LmVc9YhJs2DfPa8',MAGNUS='Xk29fLmQ0aTzR7vBn3uYw8cHd1Ep',ALEX='Qw7ErTy1UiOp2AsDf3GhJk4LzXc5',SAM='Mn8BvCx6ZaSd9FgHj0KlPo1IuYt2',
  O1='A1b2C3d4E5f6G7h8I9j0K1l2M3n4',O2='Zz9Yy8Xx7Ww6Vv5Uu4Tt3Ss2Rr1Q',PASTE='Hh3Jj4Kk5Ll6Mm7Nn8Pp9Qq0Rr1S';
const LONG='kunal_board_chess_99',SAM_H='sam_rivers_chess_fan';   // two usernames of the full 20 characters
// ── THE STAND-IN FIRESTORE (a module served at the address index.html imports). No template literal and no ${ inside it.
const FS_SRC=`
const CFG=__CFG__;
const clone=(x)=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const D=new Map(Object.entries(clone(CFG.seed||{})));
const LOG=[],TXS=[],DENIED=[],READS=[];let TX=0,AUTO=0;const subs=new Set();
const idOf=(p)=>p.split('/').pop();
function refuse(op,p,why){const e=new Error('Missing or insufficient permissions.');e.code='permission-denied';e.name='FirebaseError';DENIED.push({op:op,path:p,why:why});return e;}
// THE RULES THIS STAND-IN KNOWS: usernames/{handle}, as firestore.rules writes them (CFG.rules 'new'), or refused outright, as the rules
// published before ON4 do through their catch-all (CFG.rules 'old'). Every other collection is allowed: its rules are not this gate's.
function rule(op,p,next){const seg=p.split('/');if(seg[0]!=='usernames')return;
  if(CFG.rules==='old')throw refuse(op,p,'usernames is not in the published rules');
  const cur=D.has(p)?D.get(p):null;
  if(op==='get'||op==='list')return;
  if(op==='create'){if(!next||next.uid!==CFG.uid)throw refuse(op,p,'the uid is not the caller');if(!/^[a-z0-9_]{3,20}$/.test(seg[1]||''))throw refuse(op,p,'not a username');
    if(Object.keys(next).sort().join(',')!=='at,uid'||typeof next.at!=='number')throw refuse(op,p,'not {uid, at}');return;}
  if(op==='update')throw refuse(op,p,'a username that exists cannot be written again');
  if(op==='delete'){if(!cur||cur.uid!==CFG.uid)throw refuse(op,p,'not its owner');return;}
  throw refuse(op,p,'unknown');}
function merged(cur,data,merge){const base=(merge&&cur)?clone(cur):{};for(const k of Object.keys(data||{})){const v=data[k];
    if(v&&v.__op==='union'){const a=Array.isArray(base[k])?base[k]:[];for(const it of v.items){if(!a.some(e=>JSON.stringify(e)===JSON.stringify(it)))a.push(clone(it));}base[k]=a;}
    else if(v&&v.__op==='remove'){base[k]=(Array.isArray(base[k])?base[k]:[]).filter(e=>!v.items.some(it=>JSON.stringify(it)===JSON.stringify(e)));}
    else if(v!==undefined)base[k]=clone(v);}return base;}
function matches(q){const out=[];for(const [p,v] of D){if(p.indexOf(q.path+'/')!==0)continue;if(p.slice(q.path.length+1).indexOf('/')>=0)continue;
    if((q.wh||[]).every(w=>w.op==='=='?v[w.f]===w.v:w.op==='in'?(Array.isArray(w.v)&&w.v.indexOf(v[w.f])>=0):w.op==='array-contains'?(Array.isArray(v[w.f])&&v[w.f].indexOf(w.v)>=0):false))out.push(p);}return out;}
const snap=(p)=>({id:idOf(p),ref:{path:p,id:idOf(p)},exists(){return D.has(p);},data(){return D.has(p)?clone(D.get(p)):undefined;}});
const qsnap=(ps)=>{const docs=ps.map(snap);return {docs:docs,empty:!docs.length,size:docs.length,forEach(fn){docs.forEach(fn);}};};
function notify(paths){for(const s of Array.from(subs)){const t=s.t;const hit=paths.some(p=>t.coll?(p.indexOf(t.path+'/')===0&&p.slice(t.path.length+1).indexOf('/')<0):p===t.path);if(hit)setTimeout(s.fire,0);}}
// one commit: every write is checked against the rules FIRST and nothing is applied unless all pass, as a Firestore transaction (or a
// lone write) is; each applied write is logged with the transaction it belonged to (null for a lone write)
function commit(ops,tx){const plan=[];
  for(const o of ops){const cur=D.has(o.path)?D.get(o.path):null;
    if(o.k==='delete'){rule('delete',o.path,null);plan.push({op:'delete',path:o.path});}
    else if(o.k==='update'){if(!cur){const e=new Error('No document to update: '+o.path);e.code='not-found';throw e;}const n=merged(cur,o.data,true);rule('update',o.path,n);plan.push({op:'update',path:o.path,data:n});}
    else{const n=merged(cur,o.data,!!o.merge);rule(cur?'update':'create',o.path,n);plan.push({op:cur?'update':'create',path:o.path,data:n});}}
  for(const w of plan){if(w.op==='delete')D.delete(w.path);else D.set(w.path,w.data);LOG.push({op:w.op,path:w.path,tx:tx||null,data:w.op==='delete'?null:clone(w.data)});}
  notify(plan.map(w=>w.path));}
export function getFirestore(){return {standin:true};}
export function doc(a,...p){const path=((a&&a.coll)?[a.path]:[]).concat(p).join('/');return {path:path,id:idOf(path)};}
export function collection(a,...p){return {path:p.join('/'),coll:true,wh:[]};}
export function where(f,op,v){return {f:f,op:op,v:v};}
export function query(c,...w){return {path:c.path,coll:true,wh:(c.wh||[]).concat(w)};}
export function arrayUnion(...items){return {__op:'union',items:items};}
export function arrayRemove(...items){return {__op:'remove',items:items};}
// CFG.holdUser: the account document's plain reads (the app's progress pull at sign-in) wait until the gate lets them go - a phone on a
// slow line, where the account's copy has not come down yet. A transaction's own read of it is not held.
let HOLD=null,LETGO=null;if(CFG.holdUser)HOLD=new Promise(res=>{LETGO=res;});
export async function getDoc(r){rule('get',r.path);if(HOLD&&r.path==='users/'+CFG.uid)await HOLD;READS.push({op:'get',path:r.path,tx:null});return snap(r.path);}
export async function getDocs(q){rule('list',q.path+'/*');READS.push({op:'list',path:q.path,tx:null});return qsnap(matches(q));}
export async function setDoc(r,d,o){commit([{k:'set',path:r.path,data:d,merge:!!(o&&(o.merge||o.mergeFields))}],null);}
export async function updateDoc(r,d){commit([{k:'update',path:r.path,data:d}],null);}
export async function deleteDoc(r){commit([{k:'delete',path:r.path}],null);}
export async function addDoc(c,d){const p=c.path+'/auto'+(++AUTO);commit([{k:'set',path:p,data:d}],null);return {path:p,id:idOf(p)};}
export function onSnapshot(t,cb,err){const fire=()=>{try{if(t.coll){rule('list',t.path+'/*');cb(qsnap(matches(t)));}else{rule('get',t.path);cb(snap(t.path));}}catch(e){if(err){try{err(e);}catch(_e){}}}};
  const s={t:t,fire:fire};subs.add(s);setTimeout(fire,0);return ()=>{subs.delete(s);};}
// a transaction: its reads see the store as it is, a read after a write is refused as the real SDK refuses it, a throw inside it writes
// nothing, and its writes go through ONE commit
export async function runTransaction(db,fn){const n=++TX;const ops=[];let wrote=false;
  const tx={get:async(r)=>{if(wrote)throw new Error('Firestore transactions require all reads to be executed before all writes.');rule('get',r.path);READS.push({op:'get',path:r.path,tx:n});return snap(r.path);},
    set:(r,d,o)=>{wrote=true;ops.push({k:'set',path:r.path,data:d,merge:!!(o&&o.merge)});return tx;},
    update:(r,d)=>{wrote=true;ops.push({k:'update',path:r.path,data:d});return tx;},
    delete:(r)=>{wrote=true;ops.push({k:'delete',path:r.path});return tx;}};
  let out;try{out=await fn(tx);commit(ops,n);}catch(e){TXS.push({n:n,ok:false,err:String((e&&(e.code||e.message))||e),ops:[]});throw e;}
  TXS.push({n:n,ok:true,err:null,ops:ops.map(o=>o.k+' '+o.path)});return out;}
// what the gate reads, and its own hand on the store (a write made with the rules off, as another player's phone or the console makes)
window.__fs={cfg:CFG,dump(){const o={};for(const [p,v] of D)o[p]=clone(v);return {docs:o,log:clone(LOG),txs:clone(TXS),denied:clone(DENIED),reads:clone(READS)};},
  put(p,v){D.set(p,clone(v));notify([p]);},del(p){D.delete(p);notify([p]);},held(){return !!HOLD;},release(){if(LETGO){const f=LETGO;LETGO=null;HOLD=null;f();}}};
`;
const STUB=(cfg)=>({
  'firebase-app.js':'export function initializeApp(c){return {options:c};}',
  'firebase-functions.js':'export function getFunctions(){return {};} export function httpsCallable(){return async function(){return {data:null};};}',
  'firebase-auth.js':'const USER={uid:'+JSON.stringify(cfg.uid)+',displayName:'+JSON.stringify(cfg.name)+',email:"gate428@example.test",photoURL:null,getIdToken(){return Promise.resolve("t");}};\n'+
    'const A={currentUser:USER,authStateReady(){return Promise.resolve();}};\nexport function getAuth(){return A;}\nexport class GoogleAuthProvider{setCustomParameters(p){this.p=p;}}\n'+
    'export function signInWithPopup(){return Promise.resolve({user:USER});}\nexport function signInWithRedirect(){return new Promise(()=>{});}\nexport function getRedirectResult(){return Promise.resolve(null);}\n'+
    'export function onAuthStateChanged(a,cb){setTimeout(()=>{try{cb(A.currentUser);}catch(e){}},0);return ()=>{};}\nexport async function signOut(){A.currentUser=null;}\n'+
    'export async function reauthenticateWithPopup(){} export async function deleteUser(){}\n',
  'firebase-firestore.js':FS_SRC.replace('__CFG__',()=>JSON.stringify({uid:cfg.uid,rules:cfg.rules||'new',seed:cfg.seed||{},holdUser:!!cfg.holdUser}))});
// ── READING THE SCREEN ──
// the Friends sheet: the fixed layer whose title says Friends (since LY24's third part the title is 'Friends' in the one header's row; before, '\u{1F465} Friends' - both are read, so a tree before is still measured). Its text nodes (words, ink box, font size, whether a clipping box cuts
// them sideways), its buttons and fields, and every painted box that reaches past the screen's edges.
const SHEET=(b)=>b.page.evaluate(()=>{
  const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0.5&&r.height>0.5;};const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();
  const title=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^(\u{1F465} )?Friends$/u.test(norm(e.textContent))&&vis(e));
  if(!title)return {open:false};let sh=title;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;if(!sh)return {open:false};
  // an element's OWN words: its direct text nodes joined (React writes '@' and the name as two text nodes of one element), with the box of
  // their ink; an element that only wraps other elements has none
  const W=innerWidth;const texts=[];
  for(const e of [sh,...sh.querySelectorAll('*')]){const tn=[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim());if(!tn.length||!vis(e))continue;
    const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')continue;const t=norm(tn.map(c=>c.textContent).join(''));
    let l=1e9,r=-1e9,top=1e9,bot=-1e9;for(const c of tn){const rg=document.createRange();rg.selectNodeContents(c);for(const q of rg.getClientRects()){if(!(q.width>0&&q.height>0))continue;l=Math.min(l,q.left);r=Math.max(r,q.right);top=Math.min(top,q.top);bot=Math.max(bot,q.bottom);}}
    if(r<l)continue;
    let clip=null;for(let x=e;x&&x!==sh;x=x.parentElement){const s=getComputedStyle(x);if(s.overflowX!=='visible'||s.overflowY!=='visible'){clip=x.getBoundingClientRect();break;}}
    texts.push({t:t.slice(0,130),l:+l.toFixed(1),r:+r.toFixed(1),top:+top.toFixed(1),bot:+bot.toFixed(1),fs:parseFloat(cs.fontSize),
      cut:!!clip&&(l<clip.left-0.5||r>clip.right+0.5),ell:cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+0.5});}
  const boxes=[...sh.querySelectorAll('*')].filter(vis).map(e=>{const q=e.getBoundingClientRect();return {tag:e.tagName,l:q.left,r:q.right,t:norm(e.innerText||e.value||e.getAttribute('placeholder')||'').slice(0,30)};});
  const btns=[...sh.querySelectorAll('button')].filter(vis).map(e=>{const q=e.getBoundingClientRect();return {t:norm(e.innerText),l:+q.left.toFixed(1),r:+q.right.toFixed(1),top:+q.top.toFixed(1),h:+q.height.toFixed(1)};});
  const inputs=[...sh.querySelectorAll('input')].filter(vis).map(e=>{const q=e.getBoundingClientRect();return {ph:e.getAttribute('placeholder')||'',val:e.value,l:+q.left.toFixed(1),r:+q.right.toFixed(1),fs:parseFloat(getComputedStyle(e).fontSize)};});
  return {open:true,W,texts,btns,inputs,nBoxes:boxes.length,spill:boxes.filter(x=>x.l<-0.5||x.r>W+0.5).map(x=>x.tag+' "'+x.t+'" '+x.l.toFixed(1)+'..'+x.r.toFixed(1)),
    sw:sh.scrollWidth,cw:sh.clientWidth,docSw:document.documentElement.scrollWidth,clip:(window.__clip||[]).slice()};});
const has=(s,t)=>!!s.open&&s.texts.some(x=>x.t===t);                         // a text node that says exactly this
const hasRe=(s,re)=>!!s.open&&s.texts.some(x=>re.test(x.t));
const saysAll=(s)=>s.open?s.texts.map(x=>x.t).join(' | '):'(no Friends sheet)';
const btn=(s,t)=>s.open?s.btns.find(x=>x.t===t):null;
const field=(s,ph)=>s.open?s.inputs.find(x=>x.ph===ph):null;
// THE FIT, one reading: nothing painted past the screen's sides, the sheet does not scroll sideways, no text cut at a clipping box's
// side or behind an ellipsis, no text under 12 points, the fields at 16. `whole` are words that must be on screen and uncut.
// DENOMINATOR inside it: the sheet was really read - at least `floor` painted boxes (20 with a friend's row on it; the waiting sheet of a
// player with no friends is smaller and says so) and more than 5 texts.
const fit=(s,whole,floor)=>{if(!s.open)return {ok:false,why:'no sheet'};const W=s.W;const out=s.texts.filter(x=>x.l<-0.5||x.r>W+0.5);const cut=s.texts.filter(x=>x.cut||x.ell);
  const small=s.texts.filter(x=>x.fs<12-0.01);const fld=s.inputs.filter(x=>x.fs<16-0.01||x.l<-0.5||x.r>W+0.5);const miss=(whole||[]).filter(t=>!s.texts.some(x=>x.t===t&&!x.cut&&!x.ell&&x.l>=-0.5&&x.r<=W+0.5));
  return {ok:s.nBoxes>(floor||20)&&s.texts.length>5&&s.spill.length===0&&s.sw<=s.cw+0.5&&s.docSw<=W+0.5&&out.length===0&&cut.length===0&&small.length===0&&fld.length===0&&miss.length===0,
    boxes:s.nBoxes,texts:s.texts.length,spill:s.spill.slice(0,4),scroll:[s.sw,s.cw,s.docSw],out:out.slice(0,3).map(x=>x.t+' '+x.l+'..'+x.r),cut:cut.slice(0,3).map(x=>x.t),minFont:Math.min(...s.texts.map(x=>x.fs)),small:small.slice(0,3).map(x=>x.t+' '+x.fs),fld,miss};};
const fitSay=(f)=>'boxes '+f.boxes+', texts '+f.texts+', past the edge '+JSON.stringify(f.spill)+', scroll/client/page widths '+JSON.stringify(f.scroll)+', text cut '+JSON.stringify(f.cut)+', smallest text '+f.minFont+', not whole '+JSON.stringify(f.miss);
const EMPTY={docs:{},log:[],txs:[],denied:[],reads:[]};
// THE CONTRAST of every text on the screen in front (the sheet covers the screen; text another layer covers is left out by the measure):
// each at or over its line, 4.5 to 1, or 3 to 1 for large text. `seen` is how many texts were read.
const contrast=async(b)=>{try{await b.page.evaluate(COMP);const r=await b.page.evaluate(LOW);return {seen:r.seen,low:r.low.map(x=>x.t+' '+x.ratio+' (line '+x.line+', '+x.px+'px)'),unsure:r.unsure.length};}catch(e){return {seen:0,low:['the measure threw: '+String(e.message||e).slice(0,80)],unsure:0};}};
const store=async(b)=>{let d=null;try{d=await b.page.evaluate(()=>window.__fs?window.__fs.dump():null);}catch(e){}return d||EMPTY;};
const dget=(st,p)=>(st.docs&&st.docs[p])||null;const owner=(st,h)=>{const d=dget(st,'usernames/'+h);return d?d.uid:null;};const handleOf=(st)=>{const d=dget(st,'users/'+ME);return d&&d.handle?d.handle:null;};
const reqs=(st)=>Object.entries(st.docs).filter(([p])=>/^friendReqs\//.test(p)).map(([,v])=>v);
/* RE-KEYED batch 18 (AO-5): his progress is saved in a transaction too since then, on his own document alone, so a transaction is not a username's by itself. took: those that went through and touched a username; asked: those, and the ones that were refused for anything but a stale copy of his progress */
const took=(st)=>st.txs.filter(x=>x.ok&&x.ops.some(o=>/ usernames\//.test(o))),asked=(st)=>took(st).concat(st.txs.filter(x=>!x.ok&&!/stale/.test(x.err||'')));
const names=(st)=>Object.keys(st.docs).filter(p=>/^usernames\//.test(p)).map(p=>p.slice(10)).sort();
const wrote=(st,p)=>st.log.filter(x=>x.path===p);
// the write that PUT this handle on the account (the app's progress backup writes users/{uid} too, at its own times, and never in a transaction)
const setHandle=(st,h)=>st.log.filter(x=>x.path==='users/'+ME&&x.tx!=null&&x.data&&x.data.handle===h);
// the username path's own writes: anything under usernames/, and anything a transaction wrote
const nameWrites=(st)=>st.log.filter(x=>/^usernames\//.test(x.path)||x.tx!=null).length;
const nameReads=(st)=>st.reads.filter(x=>/^usernames/.test(x.path)).length;
const lookups=(st)=>st.reads.filter(x=>x.op==='get'&&/^usernames\//.test(x.path)).map(x=>x.path.slice(10));   // each username asked for by name, in or out of a transaction
// a player's tap on the sheet's button with exactly these words: scrolled into view, hit-tested at its centre, then a click there
const tap=async(b,words,wait)=>{const h=await b.page.evaluate((words)=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();
    const title=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^(\u{1F465} )?Friends$/u.test(norm(e.textContent))&&e.getBoundingClientRect().width>1);
    let sh=title||null;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;if(!sh)return {found:false,sheet:false};
    const el=[...sh.querySelectorAll('button')].find(x=>norm(x.innerText)===words&&x.getBoundingClientRect().width>1);if(!el)return {found:false,sheet:true};
    el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const at=document.elementFromPoint(x,y);return {found:true,x,y,onTop:!!at&&(el===at||el.contains(at))};},words);
  if(h.found&&h.onTop){await b.page.mouse.click(h.x,h.y);await b.settle(wait||700);}return h;};
// type into the sheet's field that shows this placeholder (found by its words; the old text is replaced)
const type=async(b,ph,text)=>{const loc=b.page.locator('input[placeholder="'+ph+'"]:visible').first();try{await loc.fill(text,{timeout:2500});await b.settle(150);return true;}catch(e){L.note('no field "'+ph+'" to type "'+text+'" into');return false;}};
// the sheet has settled on a username card or on the ID box: Copy is on it in both, and in neither while the username is being fetched
const settled=(s)=>!!btn(s,'Copy');
// wait until the sheet shows what `pred` wants (the claim, a message), 10 s at most
const until=async(b,pred,ms)=>{const t0=Date.now();let s=await SHEET(b);while(!pred(s)&&Date.now()-t0<(ms||10000)){await b.settle(250);s=await SHEET(b);}return s;};
const IDX=process.env.CT_INDEX||'';
async function launch(geo,name,cfg,st,dpr){
  const b=await L.launch(Object.assign({geo,name,store:st||{}},dpr?{dpr}:{}));const mods=STUB(Object.assign({uid:ME,name:'Kunal Board'},cfg));
  await b.ctx.route(u=>u.href.startsWith(GS),r=>{const f=r.request().url().slice(GS.length);const body=mods[f];return body!=null?r.fulfill({status:200,contentType:'application/javascript',body}):r.abort();});
  if(IDX){const html=fs.readFileSync(IDX,'utf8');await b.ctx.route(u=>/\/index\.html(\?|$)/.test(u.pathname+u.search),r=>r.fulfill({status:200,contentType:'text/html',body:html}));}
  // the clipboard is a stand-in too: what the app asked to copy is kept, so Copy is read without a real clipboard permission
  await b.ctx.addInitScript(()=>{try{window.__clip=[];Object.defineProperty(navigator,'clipboard',{configurable:true,get(){return {writeText(t){window.__clip.push(String(t));return Promise.resolve();}};}});}catch(e){}});
  await b.open();return b;}
// Home -> Play -> the New game sheet's Friends tile, signed in: the Friends sheet
async function openFriends(b){let signed=false;try{await b.page.waitForSelector('button[title="Account"]',{timeout:10000});signed=true;}catch(e){}
  let ok=true;try{await b.home();await b.tile('Play');await b.settle(700);}catch(e){ok=false;L.note('route to the New game sheet: '+String(e.message||e).slice(0,140));}
  const h=ok?await b.page.evaluate(()=>{const el=[...document.querySelectorAll('button')].find(x=>/^\u{1F465} Friends$/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);
    if(!el)return {found:false};el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();return {found:true,x:r.left+r.width/2,y:r.top+r.height/2};}):{found:false};
  if(h.found){await b.page.mouse.click(h.x,h.y);await b.settle(600);}
  return {signed,tile:h.found};}
const SEED_FRIENDS={['usernames/magnus_fan']:{uid:MAGNUS,at:1},['usernames/alex_k']:{uid:ALEX,at:1},['usernames/'+SAM_H]:{uid:SAM,at:1},
  ['friends/F1']:{users:[SAM,ME],names:{[SAM]:'Sam Rivers Jr.',[ME]:'Kunal Board'},at:1,req:'R0'}};
const read=(p)=>{try{return fs.readFileSync(path.isAbsolute(p)?p:path.join(L.ROOT,p),'utf8');}catch(e){return '';}};

// PICTURES, NOT A GATE RUN: CT_G428_SHOT=<path prefix> takes the Friends sheet's pictures at his phone's size, two device pixels to the
// point, and stops - <prefix>-1-opened.png, and where the sheet has them <prefix>-2-change-taken.png (the Change field with a taken name
// and its offer) and <prefix>-3-usernames-refused.png (the cloud refusing the usernames). No line is asserted in this mode.
const SHOT=process.env.CT_G428_SHOT||'';
async function pictures(){const seed=Object.assign({},SEED_FRIENDS,{['usernames/sam_rivers']:{uid:SAM,at:1},['usernames/kunal']:{uid:O1,at:1},['friends/F2']:{users:[ALEX,ME],names:{[ALEX]:'Alex',[ME]:'Kunal Board'},at:2,req:'R1'},
    ['friendReqs/R9']:{from:MAGNUS,fromName:'Magnus Fan',to:ME,status:'pending',at:3}});delete seed['usernames/'+SAM_H];
  const snapTo=async(b,f)=>{await b.settle(500);await b.page.screenshot({path:f});L.note('picture: '+f);};
  { const b=await launch('kunal761','g428shot',{seed},{ct_ccuser:'KunalPlays',ct_liuser:'Kunal-Li'},2);await openFriends(b);const s=await until(b,settled);await b.settle(800);await snapTo(b,SHOT+'-1-opened.png');
    if(btn(s,'Change')){await tap(b,'Change',500);await type(b,'new username','kunal');await tap(b,'Save',400);await until(b,x=>has(x,'@kunal is taken.'),6000);await snapTo(b,SHOT+'-2-change-taken.png');
      await b.close();const c=await launch('kunal761','g428shot-off',{rules:'old',seed:{['friends/F1']:seed['friends/F1'],['friends/F2']:seed['friends/F2']}},{},2);await openFriends(c);await until(c,settled);await snapTo(c,SHOT+'-3-usernames-refused.png');await c.close();}
    else await b.close(); }}
L.run(async()=>{
  if(SHOT){await pictures();return;}
  const ids=[ME,MAGNUS,ALEX,SAM,O1,O2,PASTE];
  // ════════ A: the sheet, at his phone and the small phone ════════
  if(on('a'))for(const g of ['kunal761','se']){
    const b=await launch(g,'g428a-'+g,{seed:SEED_FRIENDS});const o=await openFriends(b);
    let s0=await until(b,settled);if(has(s0,'Your username'))s0=await until(b,s=>has(s,'@'+SAM_H),4000);const st0=await store(b);
    L.say(ids.every(x=>/^[A-Za-z0-9]{28}$/.test(x))&&new Set(ids).size===ids.length&&LONG.length===20&&SAM_H.length===20,g+' TC-ON4-01 DENOMINATOR the stand-in\'s seven account IDs are 28 letters and digits each, all different, and the two long usernames are 20 characters');
    L.say(o.signed&&o.tile&&s0.open&&st0!==EMPTY,g+' TC-ON4-01 PRECONDITION signed in on the stand-in (Kunal Board), the New game sheet\'s Friends tile opens the Friends sheet, and the stand-in store answers',{o,open:s0.open,store:st0!==EMPTY});
    L.say(has(s0,'Your username')&&has(s0,'@kunal')&&!!btn(s0,'Copy')&&!!btn(s0,'Change')&&has(s0,'Friends add you by this name.'),g+' TC-ON4-01 the sheet shows \'Your username\', \'@kunal\', Copy and Change ('+saysAll(s0).slice(0,200)+')');
    L.say(s0.open&&!has(s0,'Your ID')&&!s0.texts.some(x=>x.t.indexOf(ME)>=0)&&!field(s0,'Paste their ID'),g+' TC-ON4-01 and the 28-character ID is nowhere on it: no \'Your ID\', no ID text, no \'Paste their ID\' field');
    L.say(!!field(s0,'@username')&&has(s0,'Add a friend')&&has(s0,'Type their username, with or without the @. They get a request to accept.')&&!!btn(s0,'Add'),g+' TC-ON4-01 Add a friend takes a username: the field says \'@username\' and the helper says username',s0.inputs);
    { const nm=s0.open?s0.texts.find(x=>x.t==='Sam Rivers Jr.'):null,hd=s0.open?s0.texts.find(x=>x.t==='@'+SAM_H):null;
      L.say(!!nm&&!!hd&&hd.top>=nm.bot-1&&hd.top-nm.bot<12&&Math.abs(hd.l-nm.l)<=1&&!hd.cut&&!hd.ell&&!nm.cut&&!nm.ell,g+' TC-ON4-01 the friend\'s row shows @'+SAM_H+' under the name Sam Rivers Jr., both whole (name bottom '+(nm&&nm.bot)+', username top '+(hd&&hd.top)+', lefts '+(nm&&nm.l)+' and '+(hd&&hd.l)+'; the username\'s ink is '+(hd?(hd.r-hd.l).toFixed(1)+' wide and '+(hd.bot-hd.top).toFixed(1)+' tall':'not found')+')',{nm,hd}); }
    { const u=dget(st0,'usernames/kunal');const w1=wrote(st0,'usernames/kunal'),w2=setHandle(st0,'kunal');const tx=w1.length?w1[0].tx:null;const t=tx!=null?st0.txs.find(x=>x.n===tx):null;
      L.say(!!u&&u.uid===ME&&typeof u.at==='number'&&Object.keys(u).sort().join(',')==='at,uid'&&handleOf(st0)==='kunal',g+' TC-ON4-01 the claim reached the store: usernames/kunal is {uid: this player, at: a number} and users/{uid}.handle is \'kunal\'',{u,handle:handleOf(st0)});
      L.say(w1.length===1&&w1[0].op==='create'&&tx!=null&&w2.length===1&&w2[0].tx===tx&&!!t&&t.ok&&t.ops.length===2,g+' TC-ON4-01 written in ONE transaction: the username\'s create and the account\'s handle carry the same transaction, which wrote those two documents and nothing else ('+(t?t.ops.join(' + '):'no transaction')+')',{w1:w1.map(x=>[x.op,x.tx]),w2:w2.map(x=>[x.op,x.tx]),t}); }
    const f0=fit(s0,['@kunal','@'+SAM_H]);L.say(f0.ok,g+' TC-ON4-02 as opened, the sheet fits: nothing past the screen\'s sides, no text cut, both usernames whole, no text under 12 points ('+fitSay(f0)+')',f0);
    { const k=await contrast(b);L.say(k.seen>=12&&k.low.length===0,g+' TC-ON4-02 as opened, every text on the sheet reads at or over its line, 4.5 to 1 or 3 to 1 large ('+k.seen+' texts read, under the line: '+JSON.stringify(k.low)+', not measurable '+k.unsure+')',k); }
    const c0=await tap(b,'Copy',500);const s1=await SHEET(b);
    L.say(c0.found&&c0.onTop&&s1.open&&s1.clip.length===1&&s1.clip[0]==='@kunal'&&has(s1,'Your username is copied. Send it to a friend so they can add you.'),g+' TC-ON4-01 Copy copies \'@kunal\' and says so (copied: '+JSON.stringify(s1.clip||[])+')',{c0});
    // Change: the field opens with the name in it
    const ch=await tap(b,'Change',600);const s2=await SHEET(b);const ed=field(s2,'new username');
    L.say(ch.found&&ch.onTop&&!!ed&&ed.val==='kunal'&&!!btn(s2,'Save')&&!!btn(s2,'Cancel')&&hasRe(s2,/^3 to 20 letters, digits or _ \(underscore\)\./),g+' TC-ON4-03 PRECONDITION Change opens a field holding \'kunal\' with Save and Cancel and the rule in words',{ch,ed});
    const f1=fit(s2,['@kunal','@'+SAM_H]);L.say(f1.ok&&!!ed,g+' TC-ON4-02 with the Change field open, the sheet fits ('+fitSay(f1)+')',f1);
    // a rename to a 20-character username
    const before=await store(b);await type(b,'new username','Kunal_Board_CHESS_99');await tap(b,'Save',400);const s3=await until(b,s=>has(s,'@'+LONG),6000);const st3=await store(b);
    { const nw=dget(st3,'usernames/'+LONG),old=dget(st3,'usernames/kunal');const wn=wrote(st3,'usernames/'+LONG),wo=wrote(st3,'usernames/kunal').filter(x=>x.op==='delete'),wu=setHandle(st3,LONG);
      const tx=wn.length?wn[0].tx:null;const t=tx!=null?st3.txs.find(x=>x.n===tx):null;
      L.say(owner(before,'kunal')===ME&&has(s3,'@'+LONG)&&!has(s3,'@kunal')&&!field(s3,'new username'),g+' TC-ON4-03 Change to \'Kunal_Board_CHESS_99\' (typed with capitals): the sheet shows @'+LONG+' and the field is shut',{shown:s3.open&&s3.texts.filter(x=>/^@/.test(x.t)).map(x=>x.t)});
      L.say(!!nw&&nw.uid===ME&&owner(before,'kunal')===ME&&!old&&handleOf(st3)===LONG,g+' TC-ON4-03 the rename frees the old name: the store holds usernames/'+LONG+' for this player, usernames/kunal (his before the rename) is GONE, and users/{uid}.handle is the new one (old document now: '+JSON.stringify(old)+')',{names:names(st3),handle:handleOf(st3)});
      L.say(wn.length===1&&wo.length===1&&wu.length===1&&tx!=null&&wo[0].tx===tx&&wu[0].tx===tx&&!!t&&t.ok&&t.ops.length===3,g+' TC-ON4-03 in ONE transaction: the new username\'s create, the old one\'s delete and the account\'s handle carry the same transaction ('+(t?t.ops.join(' + '):'no transaction')+')',{wn:wn.map(x=>[x.op,x.tx]),wo:wo.map(x=>[x.op,x.tx]),wu:wu.map(x=>[x.op,x.tx])}); }
    const f2=fit(s3,['@'+LONG,'@'+SAM_H]);L.say(f2.ok,g+' TC-ON4-02 with a 20-character username, the sheet fits and the username is whole ('+fitSay(f2)+')',f2);
    // an error line and its offer, with the Change field open and the long name showing
    await tap(b,'Change',500);await type(b,'new username','magnus_fan');const n0=nameWrites(await store(b));await tap(b,'Save',400);const s4=await until(b,s=>has(s,'@magnus_fan is taken.'),6000);const st4=await store(b);
    L.say(has(s4,'@magnus_fan is taken.')&&!!btn(s4,'Use @magnus_fan2')&&!!field(s4,'new username'),g+' TC-ON4-02 PRECONDITION an error line and its offer are showing: \'@magnus_fan is taken.\' and \'Use @magnus_fan2\', the Change field still open',{btns:s4.open&&s4.btns.map(x=>x.t)});
    const f3=fit(s4,['@'+LONG,'@'+SAM_H,'@magnus_fan is taken.']);L.say(f3.ok,g+' TC-ON4-02 with the error line and its offer showing, the sheet fits ('+fitSay(f3)+')',f3);
    { await b.page.evaluate(()=>{const t=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^(\u{1F465} )?Friends$/u.test((e.textContent||'').trim()));if(t)t.scrollIntoView({block:'start'});});await b.settle(200);
      const k=await contrast(b);L.say(has(s4,'@magnus_fan is taken.')&&k.seen>=16&&k.low.length===0,g+' TC-ON4-02 with the Change field, the error line and its offer showing, every text reads at or over its line ('+k.seen+' texts read, under the line: '+JSON.stringify(k.low)+', not measurable '+k.unsure+')',k); }
    L.say(has(s4,'@magnus_fan is taken.')&&nameWrites(st4)===n0&&owner(st4,'magnus_fan')===MAGNUS&&handleOf(st4)===LONG&&owner(st4,LONG)===ME,g+' TC-ON4-06 a Change to a taken username writes nothing: @magnus_fan is still the other player\'s and this player still holds @'+LONG+' ('+(nameWrites(st4)-n0)+' writes)');
    await type(b,'new username','ab');const r0=nameReads(await store(b));await tap(b,'Save',500);const s5=await SHEET(b);const st5=await store(b);
    L.say(has(s5,'A username is 3 to 20 letters, digits or _ (underscore).')&&nameReads(st5)===r0&&nameWrites(st5)===n0,g+' TC-ON4-03 a two-letter username is refused on the sheet with the rule in words, and nothing is asked of the cloud ('+(nameReads(st5)-r0)+' usernames reads, '+(nameWrites(st5)-n0)+' writes)');
    L.say(b.errs.length===0,g+' TC-ON4-01 zero app errors (open, copy, change, rename, taken, too short)',b.errs.slice(0,3));await b.close();
  }
  // ════════ B: add a friend ════════
  if(on('b')){const g='kunal761';
    const b=await launch(g,'g428b',{seed:Object.assign({['usernames/kunal']:{uid:ME,at:1},['users/'+ME]:{handle:'kunal'}},SEED_FRIENDS)});await openFriends(b);
    const s0=await until(b,settled);const st0=await store(b);
    L.say(has(s0,'@kunal')&&!!field(s0,'@username')&&reqs(st0).length===0&&owner(st0,'magnus_fan')===MAGNUS&&owner(st0,'alex_k')===ALEX&&asked(st0).length===0,g+' TC-ON4-04 PRECONDITION this player is @kunal (an account that already has its username opens with it: no transaction for one ran), the store holds @magnus_fan and @alex_k for two other accounts, and no request exists',{reqs:reqs(st0).length,txs:asked(st0),all:st0.txs.length});
    await type(b,'@username','@Magnus_FAN');await tap(b,'Add',400);const s1=await until(b,s=>hasRe(s,/^(Request sent|Could not|No player|Usernames cannot|That is|A username is)/),6000);const st1=await store(b);const q1=reqs(st1);
    L.say(q1.length===1&&q1[0].to===MAGNUS&&q1[0].from===ME&&q1[0].status==='pending',g+' TC-ON4-04 \'@Magnus_FAN\' (the @, mixed capitals) reaches friendRequest as that player\'s ACCOUNT ID: one friendReqs document, to '+(q1[0]&&q1[0].to)+' (want '+MAGNUS+'), from this player',q1);
    { const fld=field(s1,'@username');L.say(has(s1,'Request sent to @magnus_fan. They need to accept it.')&&!!fld&&fld.val==='',g+' TC-ON4-04 and the sheet says the request went to @magnus_fan, with the field emptied',{said:s1.open&&s1.texts.filter(x=>/Request|Could|No player/.test(x.t)).map(x=>x.t)}); }
    await type(b,'@username','ALEX_K');await tap(b,'Add',400);const s2=await until(b,s=>has(s,'Request sent to @alex_k. They need to accept it.'),6000);const st2=await store(b);const q2=reqs(st2);
    L.say(has(s2,'Request sent to @alex_k. They need to accept it.')&&q2.length===2&&q2.filter(x=>x.to===ALEX&&x.from===ME).length===1,g+' TC-ON4-04 \'ALEX_K\' (no @, capitals) reaches friendRequest as @alex_k\'s account ID: a second document, to '+ALEX+' ('+q2.map(x=>x.to).join(', ')+')',q2.map(x=>x.to));
    await type(b,'@username','@nobody_here');await tap(b,'Add',400);const s3=await until(b,s=>hasRe(s,/^No player has the username/),6000);const st3=await store(b);
    L.say(has(s3,'No player has the username @nobody_here. Check the spelling.')&&reqs(st3).length===2,g+' TC-ON4-04 a username nobody has sends nothing and says so ('+reqs(st3).length+' requests, 2 before it)');
    await type(b,'@username','@KUNAL');await tap(b,'Add',400);const s4=await until(b,s=>has(s,'That is your own username.'),6000);const st4=await store(b);
    L.say(has(s4,'That is your own username.')&&reqs(st4).length===2,g+' TC-ON4-04 his own username sends nothing: \'That is your own username.\' ('+reqs(st4).length+' requests)');
    await type(b,'@username','@ab');await tap(b,'Add',500);const s5=await SHEET(b);const st5=await store(b);
    L.say(has(s5,'A username is 3 to 20 letters, digits or _ (underscore).')&&reqs(st5).length===2,g+' TC-ON4-04 \'@ab\' is neither a username nor an ID: the rule is said and nothing is sent ('+reqs(st5).length+' requests)');
    await type(b,'@username','@'+SAM_H);await tap(b,'Add',400);const s6=await until(b,s=>has(s,'You are already friends.'),6000);
    L.say(has(s6,'You are already friends.')&&reqs(await store(b)).length===2,g+' TC-ON4-04 a friend\'s username resolves to the friend\'s account: \'You are already friends.\' and nothing is sent');
    // the ID still works
    const r0=nameReads(await store(b)),k0=lookups(await store(b)).length;await type(b,'@username',PASTE);await tap(b,'Add',400);const s7=await until(b,s=>has(s,'Request sent. They need to accept it.'),6000);const st7=await store(b);const q7=reqs(st7);
    L.say(has(s7,'Request sent. They need to accept it.')&&q7.length===3&&q7.filter(x=>x.to===PASTE&&x.from===ME).length===1,g+' TC-ON4-05 a pasted 28-character ID still works: a request addressed to exactly that ID ('+q7.map(x=>x.to).join(', ')+')');
    L.say(k0>=4&&q7.length===3&&lookups(st7).length===k0&&nameReads(st7)===r0,g+' TC-ON4-05 and no username was looked up for it: '+(lookups(st7).length-k0)+' lookups by name and '+(nameReads(st7)-r0)+' usernames reads of any kind during that add (the adds before it looked up '+k0+': '+lookups(st7).slice(0,k0).join(', ')+')');
    L.say(b.errs.length===0,g+' TC-ON4-04 zero app errors (seven adds)',b.errs.slice(0,3));await b.close();
  }
  // ════════ C: a taken username is offered with digits ════════
  if(on('c')){const g='kunal761';
    const b=await launch(g,'g428c',{seed:{['usernames/kunal']:{uid:O1,at:1},['usernames/kunal2']:{uid:O2,at:1}}});await openFriends(b);
    const s0=await until(b,settled);const st0=await store(b);
    L.say(has(s0,'@kunal3')&&!has(s0,'@kunal')&&!has(s0,'@kunal2'),g+' TC-ON4-06 with @kunal and @kunal2 held by other players, the first open shows @kunal3: the suggestion with digits ('+(s0.open?s0.texts.filter(x=>/^@/.test(x.t)).map(x=>x.t).join(', '):'no sheet')+')');
    L.say(owner(st0,'kunal3')===ME&&owner(st0,'kunal')===O1&&owner(st0,'kunal2')===O2&&handleOf(st0)==='kunal3'&&st0.denied.length===0,
      g+' TC-ON4-06 the store: usernames/kunal3 is this player\'s, @kunal and @kunal2 are still the other two players\', users/{uid}.handle is kunal3, and no write was refused ('+names(st0).join(', ')+'; '+st0.denied.length+' refused)');
    await tap(b,'Change',500);await type(b,'new username','KUNAL');const n0=nameWrites(st0);await tap(b,'Save',400);const s1=await until(b,s=>has(s,'@kunal is taken.'),6000);const st1=await store(b);
    L.say(has(s1,'@kunal is taken.')&&!!btn(s1,'Use @kunal4')&&nameWrites(st1)===n0,g+' TC-ON4-06 a Change to the taken \'KUNAL\' changes nothing, says \'@kunal is taken.\' and offers @kunal4 - the first with digits that is free (kunal2 is another player\'s, kunal3 his own)',{btns:s1.open&&s1.btns.map(x=>x.t),writes:nameWrites(st1)-n0});
    await tap(b,'Use @kunal4',400);const s2=await until(b,s=>has(s,'@kunal4'),6000);const st2=await store(b);const w=wrote(st2,'usernames/kunal4'),d=wrote(st2,'usernames/kunal3').filter(x=>x.op==='delete');
    L.say(has(s2,'@kunal4')&&owner(st2,'kunal4')===ME&&!dget(st2,'usernames/kunal3')&&handleOf(st2)==='kunal4'&&w.length===1&&d.length===1&&w[0].tx===d[0].tx&&w[0].tx!=null,
      g+' TC-ON4-06 taking the offer claims @kunal4 and frees @kunal3 in the same transaction ('+names(st2).join(', ')+')',{w:w.map(x=>[x.op,x.tx]),d:d.map(x=>[x.op,x.tx])});
    L.say(b.errs.length===0,g+' TC-ON4-06 zero app errors',b.errs.slice(0,3));await b.close();
  }
  // ════════ D: the suggestion order ════════
  if(on('d')){const g='kunal761';const first=async(tag,st)=>{const b=await launch(g,'g428d-'+tag,{seed:{}},st);await openFriends(b);const s=await until(b,settled);const d=await store(b);
      return {b,s,shown:s.open?s.texts.filter(x=>/^@[a-z0-9_]{3,20}$/.test(x.t)).map(x=>x.t):[],names:names(d),handle:handleOf(d)};};
    { const r=await first('cc',{ct_ccuser:'Chess-Kunal_99',ct_liuser:'Li_Kunal'});
      L.say(r.shown.join()==='@chess_kunal_99'&&r.names.join()==='chess_kunal_99'&&r.handle==='chess_kunal_99',g+' TC-ON4-07 holding the chess.com name \'Chess-Kunal_99\' and the Lichess name \'Li_Kunal\', the suggestion is the chess.com one: @chess_kunal_99 (shown '+r.shown.join()+'; store '+r.names.join()+')');
      await tap(r.b,'Change',500);const s=await SHEET(r.b);const sug=s.open?s.btns.filter(x=>/^@/.test(x.t)).map(x=>x.t):[];
      L.say(has(s,'Suggested:')&&sug.length===2&&sug[0]==='@li_kunal · your Lichess name'&&sug[1]==='@kunal · your first name',g+' TC-ON4-07 and Change lists the other two in the same order: '+JSON.stringify(sug),sug);
      await tap(r.b,sug[0]||'(no suggestion)',400);const s2=await SHEET(r.b);const ed=field(s2,'new username');
      L.say(!!ed&&ed.val==='li_kunal',g+' TC-ON4-07 a tap on the Lichess suggestion puts \'li_kunal\' in the field (it holds "'+(ed&&ed.val)+'")');
      L.say(r.b.errs.length===0,g+' TC-ON4-07 zero app errors (chess.com first)',r.b.errs.slice(0,3));await r.b.close(); }
    { const r=await first('li',{ct_liuser:'Li_Kunal'});
      L.say(r.shown.join()==='@li_kunal'&&r.names.join()==='li_kunal'&&r.handle==='li_kunal',g+' TC-ON4-07 holding only the Lichess name \'Li_Kunal\', the suggestion is @li_kunal (shown '+r.shown.join()+'; store '+r.names.join()+')');await r.b.close(); }
    { const r=await first('g',{});
      L.say(r.shown.join()==='@kunal'&&r.names.join()==='kunal'&&r.handle==='kunal',g+' TC-ON4-07 holding neither, the suggestion is the Google first name of \'Kunal Board\': @kunal (shown '+r.shown.join()+'; store '+r.names.join()+')');await r.b.close(); }
    { const r=await first('notmine',{ct_ccuser:'peter-patzer',ct_acctmine:JSON.stringify({'cc:peter-patzer':false})});
      L.say(r.shown.join()==='@kunal'&&r.names.join()==='kunal',g+' TC-ON4-07 a chess.com account he said is not his (peter-patzer) is not suggested: @kunal (shown '+r.shown.join()+'; store '+r.names.join()+')');await r.b.close(); }
    // a new device: the chess.com name is in the ACCOUNT and has not come down yet when Friends opens (the stand-in holds the account's
    // read until the gate lets it go, about a second after the sheet opens; the app waits four seconds at most). While it waits the
    // sheet says so - and that waiting sheet is read at both sizes, because it is the one state no other arm stays in.
    for(const g2 of ['kunal761','se']){ const b=await launch(g2,'g428d-pull-'+g2,{holdUser:true,seed:{['users/'+ME]:{ctProgress:{ct_ccuser:'CloudKunal'}}}});await openFriends(b);await b.settle(300);const s=await SHEET(b);const d=await store(b);
      const held=await b.page.evaluate(()=>!!(window.__fs&&window.__fs.held&&window.__fs.held()));const k=await contrast(b);const f=fit(s,['Getting your username…'],12);
      L.say(held&&has(s,'Getting your username…')&&asked(d).length===0&&names(d).length===0,g2+' TC-ON4-07 PRECONDITION on a new device whose account holds the chess.com name \'CloudKunal\', the account\'s copy has not come down when Friends opens: the sheet says \'Getting your username…\' and nothing is claimed yet ('+d.txs.length+' transactions)',{held,txs:d.txs.length,said:saysAll(s).slice(0,120)});
      L.say(has(s,'Getting your username…')&&f.ok&&k.seen>=8&&k.low.length===0,g2+' TC-ON4-02 while the username is being fetched, the sheet fits and every text reads at or over its line ('+fitSay(f)+'; '+k.seen+' texts read, under the line: '+JSON.stringify(k.low)+')',{f,k});
      await b.page.evaluate(()=>{if(window.__fs&&window.__fs.release)window.__fs.release();});const s2=await until(b,settled);const d2=await store(b);const shown=s2.open?s2.texts.filter(x=>/^@[a-z0-9_]{3,20}$/.test(x.t)).map(x=>x.t):[];
      L.say(shown.join()==='@cloudkunal'&&names(d2).join()==='cloudkunal'&&handleOf(d2)==='cloudkunal',g2+' TC-ON4-07 and the claim waited for it: once the account\'s copy is down the suggestion is its chess.com name, @cloudkunal, not the Google first name (shown '+shown.join()+'; store '+names(d2).join()+')');
      L.say(b.errs.length===0,g2+' TC-ON4-07 zero app errors (the account\'s copy arriving late)',b.errs.slice(0,3));await b.close(); }
  }
  // ════════ E: before the rules are published ════════
  if(on('e'))for(const g of ['kunal761','se']){
    const b=await launch(g,'g428e-'+g,{rules:'old',seed:{['friends/F1']:SEED_FRIENDS['friends/F1']}});await openFriends(b);
    const s0=await until(b,settled);const st0=await store(b);
    L.say(s0.open&&st0.denied.some(x=>/^usernames\//.test(x.path)),g+' TC-ON4-08 PRECONDITION the Friends sheet is open and the stand-in REFUSED the usernames collection, as the rules published before this job do ('+st0.denied.length+' refusals, the first: '+(st0.denied[0]?st0.denied[0].op+' '+st0.denied[0].path:'none')+')');
    L.say(has(s0,'Your ID')&&has(s0,ME)&&!!btn(s0,'Copy')&&!has(s0,'Your username')&&!btn(s0,'Change'),g+' TC-ON4-08 the sheet falls back to the ID box as it was: \'Your ID\', the 28-character ID and Copy; no \'Your username\', no Change');
    L.say(has(s0,'Usernames are not available right now, so share this ID instead: a friend pastes it to add you. You both have to accept.')&&!!field(s0,'Paste their ID')&&has(s0,'Add a friend by ID'),g+' TC-ON4-08 with one plain line saying usernames are not available, and the Add field asking for an ID',s0.inputs);
    L.say(st0.denied.length>0&&names(st0).length===0&&!handleOf(st0)&&asked(st0).length>0&&took(st0).length===0,g+' TC-ON4-08 nothing was written: no usernames document, no handle on the account, no transaction for a username went through ('+asked(st0).length+' tried, '+took(st0).length+' went through; '+(st0.txs.length-asked(st0).length)+' were saves of his progress)');
    const f=fit(s0,[ME]);L.say(f.ok&&has(s0,'Sam Rivers Jr.'),g+' TC-ON4-08 the fallback sheet fits and the friend\'s row is there with the name alone ('+fitSay(f)+')',f);
    { const k=await contrast(b);L.say(has(s0,'Your ID')&&k.seen>=8&&k.low.length===0,g+' TC-ON4-08 and every text on it reads at or over its line ('+k.seen+' texts read, under the line: '+JSON.stringify(k.low)+', not measurable '+k.unsure+')',k); }
    const c=await tap(b,'Copy',500);const s1=await SHEET(b);L.say(c.found&&s1.open&&s1.clip.length===1&&s1.clip[0]===ME,g+' TC-ON4-08 Copy copies the ID ('+JSON.stringify(s1.clip||[])+')');
    await type(b,'Paste their ID',PASTE);await tap(b,'Add',400);const s2=await until(b,s=>has(s,'Request sent. They need to accept it.'),6000);const st2=await store(b);
    L.say(has(s2,'Request sent. They need to accept it.')&&reqs(st2).length===1&&reqs(st2)[0].to===PASTE&&reqs(st2)[0].from===ME,g+' TC-ON4-08 a pasted ID still sends a request, addressed to that ID ('+reqs(st2).map(x=>x.to).join()+')');
    await type(b,'Paste their ID','@magnus_fan');await tap(b,'Add',400);const s3=await until(b,s=>hasRe(s,/^Usernames cannot be looked up/),6000);const st3=await store(b);
    L.say(has(s3,'Usernames cannot be looked up right now. You can paste your friend\'s account ID instead.')&&reqs(st3).length===1,g+' TC-ON4-08 a typed username sends nothing and says usernames cannot be looked up ('+reqs(st3).length+' requests, 1 before it)');
    L.say(b.errs.length===0,g+' TC-ON4-08 zero app errors with the usernames refused',b.errs.slice(0,3));await b.close();
  }
  // ════════ R: the rules text ════════
  if(on('r')){
    const strip=(t)=>t.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'');
    const block=(txt,head)=>{const i=txt.indexOf(head);if(i<0)return '';let d=0,j=txt.indexOf('{',i+head.length);for(let k=j;k<txt.length;k++){if(txt[k]==='{')d++;else if(txt[k]==='}'){d--;if(!d)return txt.slice(i,k+1);}}return '';};
    const allowsOf=(bk)=>[...bk.matchAll(/allow\s+([a-z, ]+):\s*if\s+([^;]*);/g)].map(m=>({ops:m[1].split(',').map(x=>x.trim()).sort().join(','),cond:m[2].replace(/\s+/g,' ').trim()}));
    const fr=strip(read(process.env.CT_RULES||'firestore.rules'));
    L.say(/service cloud\.firestore/.test(fr)&&/function signedIn\(\) \{ return request\.auth != null; \}/.test(fr)&&/function me\(\) \{ return request\.auth\.uid; \}/.test(fr),'rules TC-ON4-09 DENOMINATOR firestore.rules is read ('+fr.length+' characters) and its signedIn() and me() are what the lines below lean on');
    const bk=block(fr,'match /usernames/{handle}');const a=allowsOf(bk);const rd=a.find(x=>x.ops==='read'),cr=a.find(x=>x.ops==='create'),up=a.find(x=>x.ops==='update'),de=a.find(x=>x.ops==='delete');
    const keys=(((cr&&cr.cond.match(/request\.resource\.data\.keys\(\)\.hasOnly\(\[([^\]]*)\]\)/))||[])[1]||'').split(',').map(x=>x.trim().replace(/'/g,'')).filter(Boolean).sort().join(',');
    L.say(!!bk&&a.length===4&&!!rd&&rd.cond==='signedIn()','rules TC-ON4-09 usernames/{handle}: four allow lines, and read is for any signed-in player ('+a.map(x=>x.ops+': '+x.cond).join(' | ')+')',{a});
    L.say(!!cr&&cr.cond.startsWith('signedIn() && request.resource.data.uid == me() && ')&&/handle\.matches\('\^\[a-z0-9_\]\{3,20\}\$'\)/.test(cr.cond)&&keys==='at,uid'&&/request\.resource\.data\.at is number/.test(cr.cond)&&!/\|\|/.test(cr.cond),
      'rules TC-ON4-09 create: only under the caller\'s own uid, a 3-to-20 a-z0-9_ id, the keys uid and at ('+keys+'), and no \'or\' in the condition');
    L.say(!!up&&up.cond==='false'&&!!de&&de.cond==='signedIn() && resource.data.uid == me()'&&!a.some(x=>/write/.test(x.ops)),'rules TC-ON4-09 a username that exists is never rewritten (update: false - so a taken name cannot be claimed again) and only its owner deletes it');
    const heads=[...fr.matchAll(/match\s+(\/[^{\s]*(?:\{[^}]*\}[^{\s]*)*)\s*\{/g)].map(m=>m[1]);const cat=allowsOf(block(fr,'match /{document=**}'));
    L.say(heads.filter(h=>/usernames/.test(h)).join()==='/usernames/{handle}'&&cat.length===1&&cat[0].ops==='read,write'&&cat[0].cond==='false','rules TC-ON4-09 one match block names the collection and the catch-all still denies everything else ('+heads.filter(h=>/usernames/.test(h)).join()+')');
  }
},'428-friends-add-by-username');
