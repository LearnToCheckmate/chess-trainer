'use strict';
// gates/drive/alerts-cloud.js - A STAND-IN FIREBASE FOR THE ALERTS' SIDE OF THE BRIDGE. index.html's own script (the only code of the app that touches the cloud) runs
// unchanged against five modules served from the gstatic.com addresses it imports: app, auth, firestore, functions and messaging. No real service is asked, ever.
// [ON6, #557 batch 18, B19; jobs/alerts-when-a-friend-moves-or-challenges-you-2026-12-23. Grown from gate 428's stand-in (ON4, B1), which keeps its own. gates/drive/cloud.js
//  (WB7, B16) is the stand-in with one server and many devices; THIS one keeps its store in the page and adds what the alerts need and that one does not have: the RULES of
//  the two places the alerts write, a log of every write with the transaction it belonged to, a sign-out that the app hears, and a messaging module that hands out a phone's
//  push address and can be told to forget it.]
//   const AC=require('../drive/alerts-cloud');
//   await AC.route(b, {uid, name, seed, tok, tokenKeys})  before b.open(): the five modules are served to this launch. seed: {path: document} the store starts with;
//                                                         tok: the address the push service gives this phone; tokenKeys: the keys pushTokens may hold (firestore.rules).
//   await AC.store(b)     {docs, log, txs, denied, reads, subs}: what the store holds, every write with the transaction it belonged to, every refusal, every read, what is watched
//   await AC.msg(b)       {tok, calls, deleted}: what the messaging module was asked (calls: one per getToken, with the key it was given and whether a worker came with it)
//   in the page: window.__fs.put(path, doc) / .del(path) - a write made with the rules off, as another phone or the console makes it; watchers are told.
// THE FIRESTORE is documents in memory, with real transactions (every write of one is checked first and nothing is applied unless all pass). THE RULES IT KNOWS, written from
// firestore.rules, are the two the alerts write under; every other collection is allowed (its rules are another gate's):
//   pushTokens/{uid}                 only its owner reads, writes or deletes it; nobody lists; a write holds only tokenKeys, `tokens` a list of at most 10, `move`, `ask` and
//                                    `streak` (when there) lists of at most 10, `off` (when there) a whole number from -720 to 840, `here` (when there) a number.
//                                    [`streak`, `off` and `here`: ON7, #557 batch 18, B6; jobs/an-evening-alert-that-keeps-your-streak-2026-12-23; `note`, like `streak`: HM27, batch 18, B48]
//   games/{code}/call/here_<uid>     only that player reads, writes or deletes it.
// A BACKUP SENDS ONLY WHAT DIFFERS since AC17's AO-5 (batch 18, B44), name by name: an update by FieldPath, or a set with merge. This store knew neither, and a map in a merge took the place of the whole map
// that was there, so the account lost the day's number with the first practice (gate 583, TC-ON7-17). [B34, 25 Dec 2026]
// WHAT IT DOES NOT PROVE: that Firestore evaluates firestore.rules the way this models them (the emulator's job: rules-test/firestore.rules.test.js, not run in the build
// sandbox), or anything about FCM itself.
const GS='https://www.gstatic.com/firebasejs/10.12.2/';
// no template literal and no dollar-brace inside the module sources below
const FS_SRC=[
"const CFG=__CFG__;",
"const clone=(x)=>x===undefined?undefined:JSON.parse(JSON.stringify(x));",
"const D=new Map(Object.entries(clone(CFG.seed||{})));",
"const LOG=[],TXS=[],DENIED=[],READS=[];let TX=0,AUTO=0;const subs=new Set();",
"const idOf=(p)=>p.split('/').pop();const ME=()=>{try{return window.__auth&&window.__auth.currentUser?window.__auth.currentUser.uid:null;}catch(e){return null;}};",
"function refuse(op,p,why){const e=new Error('Missing or insufficient permissions.');e.code='permission-denied';e.name='FirebaseError';DENIED.push({op:op,path:p,why:why});return e;}",
"const KEYS=CFG.tokenKeys||['tokens','move','ask','streak','note','off','here','at'];",
"function rule(op,p,next){const seg=p.split('/');",
"  if(seg[0]==='pushTokens'){if(op==='list')throw refuse(op,p,'nobody lists pushTokens');if(!ME()||seg[1]!==ME())throw refuse(op,p,'not the owner');",
"    if(op==='create'||op==='update'){const bad=Object.keys(next||{}).filter(k=>KEYS.indexOf(k)<0);if(bad.length)throw refuse(op,p,'a key the rules do not allow: '+bad.join(','));",
"      if(!Array.isArray(next.tokens)||next.tokens.length>10)throw refuse(op,p,'tokens is not a list of at most 10');",
"      for(const k of ['move','ask','streak','note']){if(!(k in next))continue;if(!Array.isArray(next[k]))throw refuse(op,p,k+' is not a list');if(next[k].length>10)throw refuse(op,p,k+' holds more than 10');}",
"      if('off' in next&&!(Number.isInteger(next.off)&&next.off>=-720&&next.off<=840))throw refuse(op,p,'off is not the distance of a clock from UTC');if('here' in next&&typeof next.here!=='number')throw refuse(op,p,'here is not a time');}",
"    return;}",
"  if(seg[0]==='games'&&seg[2]==='call'&&/^here_/.test(seg[3]||'')){if(!ME()||seg[3]!=='here_'+ME())throw refuse(op,p,'another player\\'s word');return;}}",
// deep: a set with merge joins a map with the one that is there, name by name (an empty map takes its place), as the service does; an update replaces a field whole, or, by a FieldPath, one name in it
"const isMap=(x)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&!x.__op;",
"function merged(cur,data,merge,deep){const base=(merge&&cur)?clone(cur):{};for(const k of Object.keys(data||{})){const v=data[k];if(deep&&isMap(v)&&Object.keys(v).length&&isMap(base[k])){base[k]=merged(base[k],v,true,true);continue;}",
"    if(v&&v.__op==='union'){const a=Array.isArray(base[k])?base[k]:[];for(const it of v.items){if(!a.some(e=>JSON.stringify(e)===JSON.stringify(it)))a.push(clone(it));}base[k]=a;}",
"    else if(v&&v.__op==='remove'){base[k]=(Array.isArray(base[k])?base[k]:[]).filter(e=>!v.items.some(it=>JSON.stringify(it)===JSON.stringify(e)));}",
"    else if(v!==undefined)base[k]=clone(v);}return base;}",
"function matches(q){const out=[];for(const [p,v] of D){if(p.indexOf(q.path+'/')!==0)continue;if(p.slice(q.path.length+1).indexOf('/')>=0)continue;",
"    if((q.wh||[]).every(w=>w.op==='=='?v[w.f]===w.v:w.op==='in'?(Array.isArray(w.v)&&w.v.indexOf(v[w.f])>=0):w.op==='array-contains'?(Array.isArray(v[w.f])&&v[w.f].indexOf(w.v)>=0):false))out.push(p);}return out;}",
"export class FieldPath{constructor(...n){this.n=n;}}",
"function byPath(cur,a){if(!(a[0] instanceof FieldPath))return merged(cur,a[0],true);let o=clone(cur);for(let i=0;i<a.length;i+=2){const n=a[i].n,one={};let x=one,y=o;for(const k of n.slice(0,-1)){x=x[k]={};if(!isMap(y[k]))y[k]={};y=y[k];}const k=n[n.length-1];x[k]=a[i+1];const m=merged(y,x,true);for(const j of Object.keys(m))y[j]=m[j];}return o;}",
"const snap=(p)=>({id:idOf(p),ref:{path:p,id:idOf(p)},exists(){return D.has(p);},data(){return D.has(p)?clone(D.get(p)):undefined;}});",
"const qsnap=(ps)=>{const docs=ps.map(snap);return {docs:docs,empty:!docs.length,size:docs.length,forEach(fn){docs.forEach(fn);}};};",
"function notify(paths){for(const s of Array.from(subs)){const t=s.t;const hit=paths.some(p=>t.coll?(p.indexOf(t.path+'/')===0&&p.slice(t.path.length+1).indexOf('/')<0):p===t.path);if(hit)setTimeout(s.fire,0);}}",
"function commit(ops,tx){const plan=[];",
"  for(const o of ops){const cur=D.has(o.path)?D.get(o.path):null;",
"    if(o.k==='delete'){rule('delete',o.path,null);plan.push({op:'delete',path:o.path});}",
"    else if(o.k==='update'){if(!cur){const e=new Error('No document to update: '+o.path);e.code='not-found';throw e;}const n=byPath(cur,o.args);rule('update',o.path,n);plan.push({op:'update',path:o.path,data:n});}",
"    else{const n=merged(cur,o.data,!!o.merge,!!o.merge);rule(cur?'update':'create',o.path,n);plan.push({op:cur?'update':'create',path:o.path,data:n});}}",
"  for(const w of plan){if(w.op==='delete')D.delete(w.path);else D.set(w.path,w.data);LOG.push({op:w.op,path:w.path,tx:tx||null,data:w.op==='delete'?null:clone(w.data)});}",
"  notify(plan.map(w=>w.path));}",
"export function getFirestore(){return {standin:true};}",
"export function doc(a,...p){const path=((a&&a.coll)?[a.path]:[]).concat(p).join('/');return {path:path,id:idOf(path)};}",
"export function collection(a,...p){return {path:p.join('/'),coll:true,wh:[]};}",
"export function where(f,op,v){return {f:f,op:op,v:v};}",
"export function query(c,...w){return {path:c.path,coll:true,wh:(c.wh||[]).concat(w)};}",
"export function arrayUnion(...items){return {__op:'union',items:items};}",
"export function arrayRemove(...items){return {__op:'remove',items:items};}",
"export async function getDoc(r){rule('get',r.path);READS.push({op:'get',path:r.path,tx:null});return snap(r.path);}",
"export const getDocFromServer=getDoc;",
"export async function getDocs(q){rule('list',q.path+'/*');READS.push({op:'list',path:q.path,tx:null});return qsnap(matches(q));}",
"export async function setDoc(r,d,o){commit([{k:'set',path:r.path,data:d,merge:!!(o&&(o.merge||o.mergeFields))}],null);}",
"export async function updateDoc(r,...a){commit([{k:'update',path:r.path,args:a}],null);}",
"export async function deleteDoc(r){commit([{k:'delete',path:r.path}],null);}",
"export async function addDoc(c,d){const p=c.path+'/auto'+(++AUTO);commit([{k:'set',path:p,data:d}],null);return {path:p,id:idOf(p)};}",
"export function onSnapshot(t,cb,err){const fire=()=>{try{if(t.coll){rule('list',t.path+'/*');cb(qsnap(matches(t)));}else{rule('get',t.path);cb(snap(t.path));}}catch(e){if(err){try{err(e);}catch(_e){}}}};",
"  const s={t:t,fire:fire};subs.add(s);setTimeout(fire,0);return ()=>{subs.delete(s);};}",
"export async function runTransaction(db,fn){const n=++TX;const ops=[];let wrote=false;",
"  const tx={get:async(r)=>{if(wrote)throw new Error('Firestore transactions require all reads to be executed before all writes.');rule('get',r.path);READS.push({op:'get',path:r.path,tx:n});return snap(r.path);},",
"    set:(r,d,o)=>{wrote=true;ops.push({k:'set',path:r.path,data:d,merge:!!(o&&o.merge)});return tx;},",
"    update:(r,...a)=>{wrote=true;ops.push({k:'update',path:r.path,args:a});return tx;},",
"    delete:(r)=>{wrote=true;ops.push({k:'delete',path:r.path});return tx;}};",
"  let out;try{out=await fn(tx);commit(ops,n);}catch(e){TXS.push({n:n,ok:false,err:String((e&&(e.code||e.message))||e),ops:[]});throw e;}",
"  TXS.push({n:n,ok:true,err:null,ops:ops.map(o=>o.k+' '+o.path)});return out;}",
"window.__fs={cfg:CFG,dump(){const o={};for(const [p,v] of D)o[p]=clone(v);return {docs:o,log:clone(LOG),txs:clone(TXS),denied:clone(DENIED),reads:clone(READS),subs:Array.from(subs).map(s=>s.t.path)};},",
"  put(p,v){D.set(p,clone(v));notify([p]);},del(p){D.delete(p);notify([p]);}};",
""].join('\n');
const AUTH_SRC=[
"const USER={uid:__UID__,displayName:__NAME__,email:'gate@example.test',photoURL:null,getIdToken(){return Promise.resolve('t');}};",
"const subs=[];const A={currentUser:USER,authStateReady(){return Promise.resolve();}};window.__auth=A;",
"const tell=()=>{for(const cb of subs.slice()){try{cb(A.currentUser);}catch(e){}}};",
"export function getAuth(){return A;}",
"export class GoogleAuthProvider{setCustomParameters(p){this.p=p;}}",
"export function signInWithPopup(){A.currentUser=USER;setTimeout(tell,0);return Promise.resolve({user:USER});}",
"export function signInWithRedirect(){return new Promise(()=>{});}",
"export function getRedirectResult(){return Promise.resolve(null);}",
"export function onAuthStateChanged(a,cb){subs.push(cb);setTimeout(()=>{try{cb(A.currentUser);}catch(e){}},0);return ()=>{};}",
"export async function signOut(){A.currentUser=null;window.__signedOut=(window.__signedOut||0)+1;setTimeout(tell,0);}",
"export async function reauthenticateWithPopup(){}",
"export async function deleteUser(){A.currentUser=null;window.__userDeleted=(window.__userDeleted||0)+1;setTimeout(tell,0);}",
""].join('\n');
const MSG_SRC=[
"const M=window.__msg={tok:__TOK__,first:__TOK__,n:0,calls:[],deleted:0};",
"export function getMessaging(app){return {app:app};}",
"export async function isSupported(){return true;}",
"export async function getToken(m,o){M.calls.push({key:(o&&o.vapidKey)||'',reg:!!(o&&o.serviceWorkerRegistration)});return M.tok;}",
"export async function deleteToken(m){M.deleted++;M.n++;M.tok=M.first+'-again'+M.n;return true;}",
""].join('\n');
function mods(cfg){cfg=cfg||{};const j=JSON.stringify;
  return {'firebase-app.js':'export function initializeApp(c){return {options:c};}',
    'firebase-functions.js':'export function getFunctions(){return {};} export function httpsCallable(){return async function(){return {data:null};};}',
    'firebase-auth.js':AUTH_SRC.replace('__UID__',()=>j(cfg.uid||'u-gate')).replace('__NAME__',()=>j(cfg.name||'Gate Player')),
    'firebase-firestore.js':FS_SRC.replace('__CFG__',()=>j({seed:cfg.seed||{},tokenKeys:cfg.tokenKeys||null})),
    'firebase-messaging.js':MSG_SRC.replace(/__TOK__/g,()=>j(cfg.tok||'TOK-THIS-PHONE'))};}
async function route(b,cfg){const m=mods(cfg);
  await b.ctx.route(u=>u.href.startsWith(GS),r=>{const f=r.request().url().slice(GS.length);const body=m[f];return body!=null?r.fulfill({status:200,contentType:'application/javascript',body}):r.abort();});}
const EMPTY={docs:{},log:[],txs:[],denied:[],reads:[],subs:[]};
async function store(b){let d=null;try{d=await b.page.evaluate(()=>window.__fs?window.__fs.dump():null);}catch(e){}return d||EMPTY;}
async function msg(b){let d=null;try{d=await b.page.evaluate(()=>window.__msg?JSON.parse(JSON.stringify(window.__msg)):null);}catch(e){}return d||{tok:null,calls:[],deleted:0};}
module.exports={GS,mods,route,store,msg};
