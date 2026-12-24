'use strict';
// gates/drive/cloud.js - A STAND-IN FOR GOOGLE'S SIGN IN AND DATABASE (Firebase): one server in this process, any number of devices. [WB7, WB8; batch 18 #557, B16]
// WHY: this computer cannot reach Google and a test must not. The page asks for the same files and makes the same calls; what they do happens here, where a gate
// can read and set it. One browser context is one device: who is signed in there stands in that device's own storage, as Firebase keeps it, so it lasts over a reload.
//   const cloud=C.server();await C.attach(ctx,cloud);   every page of that context can use it (more contexts: more devices, one cloud)
//   C.folder(dir)        writes the stand-in files, named as Google's are, for ios/build-web.js ({firebase:dir})
//   await C.route(ctx)   answers with the same files at gstatic.com, for the website's own page
//   cloud.users[uid]     {uid,name,email,photo,providers:{'google.com':id,'apple.com':id}}      cloud.docs  Map(path -> document)      cloud.calls  what was asked, in order
//   cloud.sameEmail      'join' (a sign in with an email another account has lands in that account) or 'refuse' (Firebase's auth/account-exists-with-different-credential)
//   cloud.oldLogin       true: deleting an account asks for a fresh sign in first (auth/requires-recent-login)
//   cloud.noRevoke       true: taking Apple's token back fails (the account is deleted all the same, and the app says where he removes it himself)
//   window.__fbProviders every way to sign in other than Google's that the page made (new OAuthProvider(id)): empty while Apple's switch is off
// A TOKEN is C.token({provider:'google.com'|'apple.com', sub, email, name}): what the phone's own sheet hands over. A web window (signInWithPopup) signs in the person
// in window.__popup[provider], set by the gate, or refuses with the code that stands there.
const fs=require('fs'),path=require('path');
const VERSION='10.12.2',FILES=['app','auth','firestore','functions','storage','messaging'];
const token=(p)=>'token.'+Buffer.from(JSON.stringify(p)).toString('base64')+'.';
const err=(code,more)=>Object.assign(new Error(code),{code},more||{});
const copy=(v)=>v===undefined?undefined:JSON.parse(JSON.stringify(v));

function server(){const S={users:{},docs:new Map(),calls:[],sameEmail:'join',oldLogin:false,devices:[],n:0,functions:{accountLeftovers:()=>({ok:true})} /* AC23 (batch 18, B2): our own function that a deletion asks is there; a gate takes it away for the day before he deploys it */};
  const open=(t)=>{try{return JSON.parse(Buffer.from(String(t).split('.')[1],'base64').toString());}catch(e){throw err('auth/invalid-credential');}};
  const byProvider=(p,sub)=>Object.values(S.users).find(u=>u.providers[p]===sub);
  const need=(uid)=>{const u=S.users[uid];if(!u)throw err('auth/user-token-expired');return u;};
  const set=(p,d,merge)=>{const now=(merge&&S.docs.get(p))||{},out=merge?copy(now):{};for(const k of Object.keys(d)){const v=d[k],at=k.split('.');let o=out;for(const s of at.slice(0,-1))o=o[s]=o[s]&&typeof o[s]==='object'?o[s]:{};const last=at[at.length-1];o[last]=change(o[last],v);if(o[last]===undefined)delete o[last];}S.docs.set(p,out);tell(p);};
  // the changes a document can ask for instead of a value: more in a list, less in a list, the clock, gone; maps are joined key by key, as a merge does
  const change=(old,v)=>{if(!v||typeof v!=='object'||Array.isArray(v))return v;if(v.__op==='union'){const l=Array.isArray(old)?old.slice():[];for(const x of v.of)if(!l.some(y=>JSON.stringify(y)===JSON.stringify(x)))l.push(x);return l;}
    if(v.__op==='remove')return (Array.isArray(old)?old:[]).filter(y=>!v.of.some(x=>JSON.stringify(x)===JSON.stringify(y)));if(v.__op==='now')return Date.now();if(v.__op==='gone')return undefined;if(v.__op==='add')return (+old||0)+v.by;
    const o=old&&typeof old==='object'&&!Array.isArray(old)?copy(old):{};for(const k of Object.keys(v)){const c=change(o[k],v[k]);if(c===undefined)delete o[k];else o[k]=c;}return o;};
  const tell=(p)=>{for(const c of S.devices)for(const q of c.pages())q.evaluate((p)=>window.__fbTold&&window.__fbTold(p),p).catch(()=>{});};
  const OPS={
    // ── who somebody is ──
    signIn({token:t}){const p=open(t);let u=byProvider(p.provider,p.sub),fresh=false;
      if(!u&&p.email){const same=Object.values(S.users).find(x=>x.email===p.email);if(same){if(S.sameEmail==='refuse')throw err('auth/account-exists-with-different-credential',{customData:{email:p.email}});u=same;u.providers[p.provider]=p.sub;}}
      if(!u){fresh=true;u=S.users['uid'+(++S.n)]={uid:'uid'+S.n,name:p.name||null,email:p.email||null,photo:p.photo||null,providers:{[p.provider]:p.sub},madeAt:Date.now()};}
      u.lastProvider=p.provider;return {user:copy(u),fresh};},
    user({uid}){return S.users[uid]?copy(S.users[uid]):null;},
    link({uid,token:t}){const u=need(uid),p=open(t),other=byProvider(p.provider,p.sub);if(u.providers[p.provider])throw err('auth/provider-already-linked');if(other)throw err('auth/credential-already-in-use',{customData:{email:p.email||null}});u.providers[p.provider]=p.sub;if(!u.name&&p.name)u.name=p.name;return {user:copy(u)};},
    unlink({uid,provider}){const u=need(uid);if(!u.providers[provider])throw err('auth/no-such-provider');delete u.providers[provider];return {user:copy(u)};},
    again({uid,token:t}){const u=need(uid),p=open(t);if(u.providers[p.provider]!==p.sub)throw err('auth/user-mismatch');S.oldLogin=false;return {user:copy(u)};},
    profile({uid,name,photo}){const u=need(uid);if(name!==undefined)u.name=name;if(photo!==undefined)u.photo=photo;return {user:copy(u)};},
    remove({uid}){need(uid);if(S.oldLogin)throw err('auth/requires-recent-login');delete S.users[uid];return {};},
    revoke({token:t}){if(S.noRevoke||!t)throw err('auth/invalid-credential');return {revoked:t};},
    // ── documents ──
    get({p}){return {has:S.docs.has(p),d:copy(S.docs.get(p))};},
    list({p,where}){const out=[];for(const [k,d] of S.docs)if(k.startsWith(p+'/')&&!k.slice(p.length+1).includes('/')&&(where||[]).every(([f,op,v])=>{const x=f.split('.').reduce((o,s)=>o==null?undefined:o[s],d);return op==='=='?JSON.stringify(x)===JSON.stringify(v):op==='array-contains'?Array.isArray(x)&&x.some(y=>JSON.stringify(y)===JSON.stringify(v)):op==='in'?v.includes(x):op==='<'?x<v:op==='<='?x<=v:op==='>'?x>v:op==='>='?x>=v:op==='!='?x!==v:true;}))out.push({p:k,d:copy(d)});return out;},
    set({p,d,merge}){set(p,d,merge);return {};},
    update({p,d}){if(!S.docs.has(p))throw err('not-found');set(p,d,true);return {};},
    drop({p}){S.docs.delete(p);tell(p);return {};},
    call({name,d}){const f=S.functions&&S.functions[name];return {data:f?f(d):null};}};
  S.ask=(op,a)=>{S.calls.push(op+(a&&a.p?' '+a.p:a&&a.name?' '+a.name:''));try{return {ok:OPS[op](a||{})};}catch(e){return {no:{code:e.code||'internal',message:String(e.message||e),customData:e.customData||null}};}};
  S.count=(re)=>S.calls.filter(c=>re.test(c)).length;
  return S;}

// ── THE FILES THE PAGE GETS ────────────────────────────────────────────────────────────────────────────────────
const ASK='const ask=async(op,a)=>{const r=await window.__fb(op,a||{});if(r.no)throw Object.assign(new Error(r.no.message),r.no);return r.ok;};\n';
const TEXT={
  app:'export function initializeApp(o){return {options:o};} export const getApp=()=>({});',
  auth:ASK+`
const KEY='__fb_uid',subs=[];let made=0,last;   /* last: who the listeners were last told of. As Google's own file does, they are told at a sign in and a sign out, not when the same person's name or ways to sign in change. */
const who=(u)=>u&&{uid:u.uid,displayName:u.name,email:u.email,photoURL:u.photo,emailVerified:true,isAnonymous:false,providerData:Object.keys(u.providers).map(p=>({providerId:p,uid:u.providers[p],email:u.email,displayName:u.name})),getIdToken:async()=>'id-token-of-'+u.uid};
const A={currentUser:null,authStateReady:()=>ready};
const now=(u)=>{A.currentUser=who(u);try{u?localStorage.setItem(KEY,u.uid):localStorage.removeItem(KEY);}catch(e){}const id=u?u.uid:null;if(id!==last){last=id;for(const f of subs.slice()){try{f(A.currentUser);}catch(e){}}}return A.currentUser;};
const ready=(async()=>{let id=null;try{id=localStorage.getItem(KEY);}catch(e){}if(id){const u=await ask('user',{uid:id}).catch(()=>null);if(!A.currentUser)A.currentUser=who(u);}made=1;if(last===undefined)last=A.currentUser?A.currentUser.uid:null;for(const f of subs.slice()){try{f(A.currentUser);}catch(e){}}})();
export const indexedDBLocalPersistence={type:'LOCAL'},browserLocalPersistence={type:'LOCAL'},browserPopupRedirectResolver={};
export function getAuth(){(window.__fbMade=window.__fbMade||[]).push('getAuth');return A;}
export function initializeAuth(app,deps){(window.__fbMade=window.__fbMade||[]).push('initializeAuth'+(deps&&deps.popupRedirectResolver?' with the web window helper':''));return A;}
export class GoogleAuthProvider{constructor(){this.providerId='google.com';this.scopes=[];}setCustomParameters(p){this.params=p;return this;}addScope(s){this.scopes.push(s);return this;}static credential(idToken,accessToken){return {providerId:'google.com',idToken,accessToken};}static credentialFromResult(r){return r&&r._cred||null;}static credentialFromError(e){return e&&e._cred||null;}}
export class OAuthProvider{constructor(id){this.providerId=id;this.scopes=[];(window.__fbProviders=window.__fbProviders||[]).push(id);}setCustomParameters(p){this.params=p;return this;}addScope(s){this.scopes.push(s);return this;}credential(o){return {providerId:this.providerId,idToken:o.idToken,rawNonce:o.rawNonce};}static credentialFromResult(r){return r&&r._cred||null;}static credentialFromError(e){return e&&e._cred||null;}}
const window_=async(p)=>{(window.__fbWindows=window.__fbWindows||[]).push(p.providerId);const a=(window.__popup||{})[p.providerId];if(!a)throw {code:'auth/popup-blocked'};if(a.code)throw {code:a.code};return {providerId:p.providerId,idToken:a.token,accessToken:'web-access-token'};};
const withCred=async(c,f)=>{try{return await f();}catch(e){e._cred=c;throw e;}};
export async function signInWithCredential(auth,c){return withCred(c,async()=>{const r=await ask('signIn',{token:c.idToken});return {user:now(r.user),_cred:c,_fresh:r.fresh};});}
export async function signInWithPopup(auth,p){return signInWithCredential(auth,await window_(p));}
export function signInWithRedirect(auth,p){(window.__fbWindows=window.__fbWindows||[]).push('redirect '+p.providerId);return new Promise(()=>{});}
export async function getRedirectResult(){return null;}
export const getAdditionalUserInfo=(r)=>({isNewUser:!!(r&&r._fresh),providerId:r&&r._cred&&r._cred.providerId});
export async function linkWithCredential(user,c){return withCred(c,async()=>{const r=await ask('link',{uid:user.uid,token:c.idToken});return {user:now(r.user),_cred:c};});}
export async function linkWithPopup(user,p){return linkWithCredential(user,await window_(p));}
export async function unlink(user,provider){const r=await ask('unlink',{uid:user.uid,provider});return now(r.user);}
export async function reauthenticateWithCredential(user,c){const r=await ask('again',{uid:user.uid,token:c.idToken});return {user:now(r.user),_cred:c};}
export async function reauthenticateWithPopup(user,p){return reauthenticateWithCredential(user,await window_(p));}
export async function updateProfile(user,d){const r=await ask('profile',{uid:user.uid,name:d.displayName,photo:d.photoURL});now(r.user);}
export async function deleteUser(user){await ask('remove',{uid:user.uid});now(null);}
export async function revokeAccessToken(auth,t){await ask('revoke',{token:t});}
export async function signOut(){now(null);}
export function onAuthStateChanged(a,cb){subs.push(cb);if(made)setTimeout(()=>{try{cb(A.currentUser);}catch(e){}},0);return ()=>{const i=subs.indexOf(cb);if(i>=0)subs.splice(i,1);};}
`,
  firestore:ASK+`
const watch=new Set();window.__fbTold=(p)=>{for(const w of [...watch])if(w.t.p===p||(w.t.coll&&p.startsWith(w.t.p+'/')))w.fire();};
const plain=(d)=>{const go=(v)=>v===undefined?undefined:v&&typeof v==='object'&&!Array.isArray(v)&&!v.__op?Object.fromEntries(Object.entries(v).filter(([,x])=>x!==undefined).map(([k,x])=>[k,go(x)])):v;return go(d);};
const snap=(p,r)=>({id:p.split('/').pop(),ref:{p,path:p},exists:()=>r.has,data:()=>r.has?JSON.parse(JSON.stringify(r.d)):undefined,get(f){return r.has?r.d[f]:undefined;}});
const at=(a,l)=>[...(a&&a.p?[a.p]:[]),...l].join('/');
export function getFirestore(){return {};} export const initializeFirestore=getFirestore;
export function doc(a,...l){const p=l.length?at(a,l):a.p+'/a'+Math.random().toString(36).slice(2,10);return {p,path:p,id:p.split('/').pop()};}
export function collection(a,...l){const p=at(a,l);return {p,path:p,coll:true};}
export function query(c,...w){return {p:c.p,path:c.p,coll:true,where:[...(c.where||[]),...w.filter(x=>x&&x.w).map(x=>x.w)]};}
export const where=(f,op,v)=>({w:[f,op,v]}),orderBy=()=>({}),limit=()=>({}),documentId=()=>'__name__';
export const arrayUnion=(...of)=>({__op:'union',of}),arrayRemove=(...of)=>({__op:'remove',of}),serverTimestamp=()=>({__op:'now'}),deleteField=()=>({__op:'gone'}),increment=(by)=>({__op:'add',by});
export async function getDoc(r){return snap(r.p,await ask('get',{p:r.p}));} export const getDocFromServer=getDoc;
export async function getDocs(q){const l=await ask('list',{p:q.p,where:q.where||[]}),docs=l.map(x=>snap(x.p,{has:true,d:x.d}));return {docs,size:docs.length,empty:!docs.length,forEach:(f)=>docs.forEach(f)};}
export async function setDoc(r,d,o){await ask('set',{p:r.p,d:plain(d),merge:!!(o&&(o.merge||o.mergeFields))});}
export async function updateDoc(r,d){await ask('update',{p:r.p,d:plain(d)});}
export async function deleteDoc(r){await ask('drop',{p:r.p});}
export async function addDoc(c,d){const r=doc(c);await setDoc(r,d);return r;}
export function writeBatch(){const l=[];const b={set(r,d,o){l.push(()=>setDoc(r,d,o));return b;},update(r,d){l.push(()=>updateDoc(r,d));return b;},delete(r){l.push(()=>deleteDoc(r));return b;},async commit(){for(const f of l)await f();}};return b;}
export async function runTransaction(db,f){const b=writeBatch();const v=await f({get:getDoc,set:b.set,update:b.update,delete:b.delete});await b.commit();return v;}
export function onSnapshot(t,cb,no){const w={t,fire:async()=>{try{const v=t.coll?await getDocs(t):await getDoc(t);if(watch.has(w))(typeof cb==='function'?cb:cb.next)(v);}catch(e){if(typeof no==='function')no(e);}}};watch.add(w);setTimeout(w.fire,0);return ()=>{watch.delete(w);};}
`,
  functions:ASK+'export function getFunctions(){return {};} export function httpsCallable(f,name){return async(d)=>ask("call",{name,d});}',
  storage:'export const getStorage=()=>({}),ref=(s,p)=>({p});export async function uploadBytes(){return {};}',
  messaging:'export const getMessaging=()=>({});export async function getToken(){return null;}'};
const folder=(dir)=>{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({name:'firebase',version:VERSION}));for(const f of FILES)fs.writeFileSync(path.join(dir,'firebase-'+f+'.js'),TEXT[f]);return dir;};
const attach=async(ctx,cloud)=>{cloud.devices.push(ctx);await ctx.exposeFunction('__fb',(op,a)=>cloud.ask(op,a));return cloud;};
const route=(ctx)=>ctx.route(u=>u.href.startsWith('https://www.gstatic.com/firebasejs/'),r=>{const m=/firebase-([a-z]+)\.js/.exec(r.request().url());return m&&TEXT[m[1]]?r.fulfill({status:200,contentType:'application/javascript',body:TEXT[m[1]]}):r.abort();});
module.exports={server,attach,route,folder,token,TEXT,VERSION};
