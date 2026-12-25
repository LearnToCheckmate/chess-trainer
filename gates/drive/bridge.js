'use strict';
// gates/drive/bridge.js - INDEX.HTML'S OWN CLOUD BRIDGE, RUN IN NODE ON A STORE KEPT IN MEMORY WHOSE LINE CAN DROP. [ON9, batch 18 #557, seat B1]
//
// WHY: the bridge - index.html's two scripts, the CTCloud facade and cloudRun - is the only code that touches Firestore, and what it does
// with an answer that comes from the SDK's own MEMORY could not be tried anywhere: gate 428's stand-in SDK always answers from the store, and
// a real SDK needs a real service. Here the two scripts run as they are in a fresh context (only `import(` is turned into a call that hands
// over the stand-in modules below), one context a phone, any number of phones on one store.
//
//   const B=require('../drive/bridge');const S=B.store({'usernames/kunalm':{uid:'u1',at:1}});
//   const P=await B.phone(S,{uid:'u1',name:'Kunal'});      // index.html of this tree, or {index:'<file>'} for a control
//   await P.C.handleMine();  P.line('mem');  S.docs / S.log / S.put(path,doc) / S.del(path)   P.asked (what this phone asked the SDK, in order)
//
// THE LINE OF ONE PHONE, P.line(state):
//   'up'    every read and write reaches the server (the start).
//   'mem'   the SDK believes it is offline while the network is in fact back - the state it is in for up to a minute after a connection
//           dropped. A query (getDocs) is answered AT ONCE from the SDK's memory and says so (metadata.fromCache true); that memory holds
//           only what this phone's own listeners were last told, so a query nobody listens to comes back EMPTY. A listener that starts now
//           gets the same as its first answer. One document (getDoc) is refused 'unavailable'. A TRANSACTION is not answered from memory:
//           it asks the server, and goes through. A lone write waits until the line is up, then lands.
//   'dead'  as 'mem', and a transaction is refused 'unavailable' too.
// CALIBRATED ON THE REAL SDK, not on a reading of it: firebase 10.12.2 (the version index.html loads) pointed at a closed port, 24 Dec 2026
// (the final reader's trial q1): getDocs(usernames where uid == me) ANSWERED in 0.1 s with size 0, fromCache true; getDoc REFUSED
// 'unavailable'; runTransaction refused after 8.8 s; onSnapshot's first answer came after 2.0 s: size 0, fromCache true.
// A LISTENER HERE IS THE SDK'S DEFAULT ONE (the bridge passes no includeMetadataChanges): after its first answer it speaks again only when
// its DOCUMENTS change. So when the line comes back and the server confirms a list exactly as memory had it - a player with no friends -
// NOTHING is raised. That is the SDK's own rule (firestore 10.12.2, QueryListener.shouldRaiseEvent: with no document change an event is
// raised only for includeMetadataChanges), read in the shipped file and not measured here: no service runs on this machine.
// THE RULES ARE THE GATE'S TO GIVE [ON10]: store(seed, {rules: (op, path, cur, next, who, docs) => true|false}) is asked before every write
// ('create', 'update', 'delete'; in a transaction every write is asked first and nothing lands unless all pass) and before the read of one
// document ('get', cur null when it is not there); a false is refused 'permission-denied', as the service refuses. A query is not asked.
// A DELETE of a document that is not there is asked too, with cur null (the rules' own `resource` is null then), so a rule that reads the
// document refuses it: two phones that delete the same document are one delete and one refusal.
// AND THE LISTS [ON8]: store(seed, {rules, lists: (q, who, docs) => true|false}) - a query or a listener on a collection is asked too, when a gate gives lists (gates/drive/rules.js
// reads both out of firestore.rules itself); without it a query is not asked, as before.
// With no rules given everything is allowed. Two writes of one new document made in the same moment are a create and then an UPDATE.
// A PHONE THAT CAN SHOW ALERTS, AND ITS CLOCK [ON7, B6]: phone(S, user, {push:{tok:'<its address>', perm:'granted'}, key:'<a stand-in Web Push key>', ls:{name:value}}) has a
// messaging module that hands out that address (P.msg: what it was asked, how often it was told to forget it), a Notification with that permission, a worker that is ready and a
// cache; key is put where index.html's own is empty. P.zone(minutes): its clock stands so many minutes east of UTC; P.at(ms): what that clock reads, or null for the
// machine's. P.ls: its store, P.nav: its navigator (onLine, AC22). Without push it has none of these, as before.
// THE SERVER'S TIME, AND A PHONE THAT HEARS ITSELF [batch 18 B34, gate 622]: serverTimestamp() in a write becomes the store's own time as the write is stored (S.at(ms) sets the server's clock, S.at(null) gives
// it back to the machine), and is read back as the SDK gives it, an object with toMillis(). phone(S, user, {echo:true}): this phone's listeners hear its own lone writes AT ONCE, before they are sent, as the
// SDK's do, with null where the server's time will stand; when the store has the write they hear it once more only if that changed something (the time did), and a write that is refused is taken back in
// front of them. CALIBRATED on the real SDK (10.12.2 on a closed port, 24 Dec 2026): the write was heard 10 ms after the call with the time null, its promise stayed open, and a transaction was refused
// 'unavailable' after 7.5 s. Without echo a phone hears its own write when the store has it, as before. P.sdk: the four modules' firestore calls, for a page of an older version that a gate writes out.
// A MODULE OF THE GATE'S OWN [HM26, gate 627]: phone(S, user, {mods:{functions:{getFunctions, httpsCallable}}, box:{FileReader}}) puts the gate's stand-in in the place of one of the SDK's modules (our functions
// answer null here without it), and into the page's own world whatever else it asks a browser for.
// TIMERS: phone(S, user, {timers:{setTimeout, clearTimeout, setInterval, clearInterval}}) gives the page the gate's own, so a gate whose clock is made up (P.at) can let half a minute go by at once.
// A LIST DIRECTLY INSIDE A LIST IS REFUSED in the call itself ('invalid-argument', "Nested arrays are not supported"), as the SDK refuses it before anything is sent (calibrated on 10.12.2, 24 Dec 2026).
// A TRANSACTION IS RUN AGAIN WHEN WHAT IT READ HAS CHANGED [batch 18 B44, the final read's AO-5]: before it is stored every document it read is looked at once more; when another write came in between, the
// page's function runs again on the new copy, five times at the most, then it is refused 'aborted'. That is the SDK's own rule (10.12.2, TransactionRunner: each write goes up with the time of the copy that
// was read, a refusal for that is tried again, an error of the page's own is not). A line that goes while it is under way ('dead') refuses it. SET WITH MERGE joins maps name by name down to their leaves,
// and an EMPTY map or a list replaces what was there; an update replaces what each of its names holds. opt.between: a function called after a transaction's reads and before it is stored, to put
// something there.
// WHAT THIS IS NOT: firestore.rules itself is not run (a gate writes the part it needs as a function, and the emulator is not on this
// machine), and the times are not the SDK's (a refusal comes at once; give {wait:ms} to phone() to hold one).
const fs=require('fs'),path=require('path'),vm=require('vm');
const clone=(x)=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
const idOf=(p)=>p.slice(p.lastIndexOf('/')+1);
const fail=(code,msg)=>Object.assign(new Error(msg||code),{code,name:'FirebaseError'});
// the server's time inside a document: {__op:'now'} in a write, {__ts:ms} in the store, an object with toMillis() for whoever reads it
const walk=(v,f)=>{const r=f(v);if(r!==undefined)return r;if(Array.isArray(v))return v.map(x=>walk(x,f));if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v))o[k]=walk(v[k],f);return o;}return v;};
const timed=(v,ms)=>walk(v,x=>x&&typeof x==='object'&&x.__op==='now'?(ms===null?null:{__ts:ms}):undefined);
const read=(v)=>v===undefined?undefined:walk(v,x=>x&&typeof x==='object'&&typeof x.__ts==='number'?{toMillis:()=>x.__ts,seconds:Math.floor(x.__ts/1000),nanoseconds:(x.__ts%1000)*1e6}:undefined);

// ── THE SERVER: documents by path, and every write that reached it ──
function store(seed,opt){const lists=(opt&&opt.lists)||null;const docs=new Map(Object.entries(clone(seed||{}))),log=[],phones=[],denied=[],vers=new Map();let auto=0,txn=0;const ver=(p)=>vers.get(p)||0,wrote=(p)=>vers.set(p,ver(p)+1);const rules=(opt&&opt.rules)||null;
  let clock=null;const time=()=>clock===null?Date.now():clock;
  const allow=(op,p,cur,next,who)=>{if(!rules)return;let ok=false;try{ok=!!rules(op,p,cur,next,who,docs);}catch(e){ok=false;}if(!ok){denied.push({who,op,path:p});throw fail('permission-denied','Missing or insufficient permissions.');}};
  // merge: true, a set with merge; 'update', an update: a map in it replaces the map that was there
  const isMap=(x)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&!x.__op&&!x.__ts&&!x.__at,joined=(a,b)=>{const o=isMap(a)?Object.assign({},a):{};for(const k of Object.keys(b))if(b[k]!==undefined)o[k]=isMap(b[k])&&Object.keys(b[k]).length?joined(o[k],b[k]):clone(b[k]);return o;};
  const merged=(cur,data,merge,ms)=>{const base=(merge&&cur)?clone(cur):{};data=timed(data||{},ms===undefined?time():ms);for(const k of Object.keys(data)){const v=data[k];
      if(v&&v.__at){const top=isMap(base[k])?Object.assign({},base[k]):{};for(const [n,x] of v.__at){let m=top;for(const y of n.slice(0,-1))m=m[y]=isMap(m[y])?Object.assign({},m[y]):{};m[n[n.length-1]]=clone(x);}base[k]=top;}
      else if(merge===true&&isMap(v)&&Object.keys(v).length)base[k]=joined(base[k],v);
      else if(v&&v.__op==='union'){const a=Array.isArray(base[k])?base[k]:[];for(const it of v.items)if(!a.some(e=>JSON.stringify(e)===JSON.stringify(it)))a.push(clone(it));base[k]=a;}
      else if(v&&v.__op==='remove')base[k]=(Array.isArray(base[k])?base[k]:[]).filter(e=>!v.items.some(it=>JSON.stringify(it)===JSON.stringify(e)));
      else if(v!==undefined)base[k]=clone(v);}return base;};
  const match=(q,from)=>{const out=[];for(const [p,v] of (from||docs)){if(p.indexOf(q.path+'/')!==0||p.slice(q.path.length+1).indexOf('/')>=0)continue;
      if((q.wh||[]).every(w=>w.op==='=='?v[w.f]===w.v:w.op==='in'?(Array.isArray(w.v)&&w.v.indexOf(v[w.f])>=0):w.op==='array-contains'?(Array.isArray(v[w.f])&&v[w.f].indexOf(w.v)>=0):false))out.push(p);}out.sort();if(q.by){const D=from||docs,k=(p)=>D.get(p)[q.by],s=q.dir==='desc'?-1:1;const o=out.filter(p=>k(p)!==undefined).sort((a,b)=>k(a)===k(b)?(a<b?-s:s):(k(a)<k(b)?-s:s)),n=q.after?o.indexOf(q.after)+1:0;return o.slice(n,q.max?n+q.max:undefined);}return q.max?out.slice(0,q.max):out;};
  // one commit: every write is prepared first and nothing is applied unless all can be, as a transaction (or a lone write) is
  const commit=(who,ops,tx)=>{const plan=[];for(const o of ops){const cur=docs.has(o.path)?docs.get(o.path):null;
      if(o.k==='delete'){allow('delete',o.path,cur,null,who);if(cur)plan.push({op:'delete',path:o.path});}
      else if(o.k==='update'){if(!cur)throw fail('not-found','No document to update: '+o.path);const nx=merged(cur,o.data,'update');allow('update',o.path,cur,nx,who);plan.push({op:'update',path:o.path,data:nx});}
      else{const nx=merged(cur,o.data,o.merge||false);allow(cur?'update':'create',o.path,cur,nx,who);plan.push({op:cur?'update':'create',path:o.path,data:nx});}}
    for(const w of plan){if(w.op==='delete')docs.delete(w.path);else docs.set(w.path,w.data);wrote(w.path);log.push({who,op:w.op,path:w.path,tx:tx||null});}
    for(const p of phones)p._heard();};
  const mayList=(q,who)=>{if(!lists||lists(q,who,docs))return true;denied.push({who,op:'list',path:q.path});return false;};
  const S={docs,log,phones,denied,allow,mayList,match,commit,merged,ver,at(ms){clock=ms;return S;},now:time,newId:()=>'auto'+(++auto),newTx:()=>++txn,
    put(p,v){docs.set(p,clone(v));wrote(p);log.push({who:'(the gate)',op:'put',path:p,tx:null});for(const x of phones)x._heard();},
    del(p){docs.delete(p);wrote(p);log.push({who:'(the gate)',op:'del',path:p,tx:null});for(const x of phones)x._heard();},
    dump(){const o={};for(const [p,v] of docs)o[p]=clone(v);return o;},
    names(){return [...docs.keys()].filter(p=>p.indexOf('usernames/')===0).sort().map(p=>idOf(p)+' -> '+docs.get(p).uid).join(', ')||'(none)';}};
  return S;}

// ── ONE PHONE: its SDK (the four modules index.html imports), its line, and the bridge's two scripts run over them ──
async function phone(S,user,opt){opt=opt||{};const who=user?user.uid:'(signed out)';const tick=()=>new Promise(r=>setImmediate(r));
  let line='up';const subs=new Set(),queue=[],asked=[],mine=[];   // mine: with echo, this phone's own lone writes that the store has not answered, oldest first
  const memory=()=>{const m=new Map();for(const s of subs)if(s.last)for(const [p,v] of s.last)m.set(p,v);return m;};   // what this phone's listeners were last told
  const snap=(p,from,mem)=>({id:idOf(p),ref:{path:p,id:idOf(p)},exists:()=>from.has(p),data:()=>from.has(p)?read(clone(from.get(p))):undefined,metadata:{fromCache:!!mem,hasPendingWrites:mine.some(w=>w.ops.some(o=>o.path===p))}});
  const qsnap=(ps,from,mem)=>{const ds=ps.map(p=>snap(p,from,mem));return {docs:ds,size:ds.length,empty:!ds.length,forEach:(f)=>ds.forEach(f),metadata:{fromCache:!!mem,hasPendingWrites:false}};};
  const view=(t)=>{const m=new Map();for(const p of (t.coll?S.match(t):(S.docs.has(t.path)?[t.path]:[])))m.set(p,clone(S.docs.get(p)));return m;};
  // what a listener of one document is told: the store's copy as this phone last had it, with its own writes laid over it
  const laid=(s,m)=>{if(!opt.echo||s.t.coll)return m;s.base=m;const p=s.t.path;let v=m.has(p)?clone(m.get(p)):null;for(const w of mine)for(const o of w.ops)if(o.path===p)v=o.k==='delete'?null:(o.k==='update'&&!v)?v:S.merged(v,o.data,o.k==='update'?'update':o.merge||false,null);return v?new Map([[p,v]]):new Map();};
  const echo=()=>{for(const s of [...subs])if(s.told&&!s.t.coll){const m=laid(s,s.base||s.last);if(!same(s.last,m))setImmediate(()=>{if(!subs.has(s))return;const now=laid(s,s.base||s.last);if(!same(s.last,now))say(s,now,line!=='up');});}};
  const same=(a,b)=>!!a&&!!b&&JSON.stringify([...a])===JSON.stringify([...b]);
  // WHAT IT COSTS [PL19]: P.cost.reads, as the service bills them: one for each document an answer brings (an empty answer counts one), and for a listener one for each document that has changed since
  const cost={reads:0};
  const say=(s,m,mem)=>{if(!mem&&line==='up'){const l=s.last;cost.reads+=!l||!s.told?Math.max(1,m.size):[...new Set([...m.keys(),...l.keys()])].filter(k=>JSON.stringify(m.get(k))!==JSON.stringify(l.get(k))).length;}s.last=m;s.told++;try{s.cb(s.t.coll?qsnap([...m.keys()],m,mem):snap(s.t.path,m,mem));}catch(e){}};
  const hold=async()=>{if(opt.wait)await new Promise(r=>setTimeout(r,opt.wait));else await tick();};
  const nested=(v,inList)=>v&&v.__at?v.__at.some(x=>nested(x[1],false)):Array.isArray(v)?(inList||v.some(x=>nested(x,true))):!!v&&typeof v==='object'&&Object.keys(v).some(k=>nested(v[k],false));
  const flat=(ops)=>{for(const o of ops)if(o.data&&nested(o.data,false))throw fail('invalid-argument','Function called with invalid data. Nested arrays are not supported (found in document '+o.path+')');return ops;};
  // the arguments of an update after its document: one object, or field path and value in turn. A path of two names or more changes one name of a map and leaves the others (kept as {__at:[[names, value], ...]} until the store has the document)
  const byPath=(a)=>{if(a.length===1&&!(a[0]&&a[0].n))return a[0];const d={};for(let i=0;i<a.length;i+=2){const n=a[i]&&a[i].n?a[i].n:[a[i]];if(n.length===1)d[n[0]]=a[i+1];else{if(!d[n[0]]||!d[n[0]].__at)d[n[0]]={__at:[]};d[n[0]].__at.push([n.slice(1),a[i+1]]);}}return d;};
  const write=(ops)=>new Promise((ok,no)=>{flat(ops);const w={ops},go=()=>{const i=mine.indexOf(w);if(i>=0)mine.splice(i,1);try{S.commit(who,ops,null);ok();}catch(e){no(e);if(opt.echo)echo();}};if(opt.echo){mine.push(w);echo();}if(line==='up')setImmediate(go);else queue.push(go);});
  const how=(o)=>o&&o.mergeFields?'update':!!(o&&o.merge);   // a set with mergeFields replaces what each of those names holds, as an update does
  const storeMod={getFirestore:()=>({standin:true}),
    doc:(a,...p)=>{const pth=((a&&a.coll)?[a.path]:[]).concat(p).join('/');return {path:pth,id:idOf(pth)};},collection:(a,...p)=>({path:p.join('/'),coll:true,wh:[]}),
    where:(f,op,v)=>({f,op,v}),orderBy:(by,dir)=>({by,dir}),limit:(max)=>({max}),startAfter:(sn)=>({after:sn.ref.path}),query:(c,...w)=>Object.assign({path:c.path,coll:true},...w.filter(x=>!x.op),{wh:(c.wh||[]).concat(w.filter(x=>x.op))}),   // HM27: an order, a limit and a place to go on from
   
    arrayUnion:(...items)=>({__op:'union',items}),arrayRemove:(...items)=>({__op:'remove',items}),serverTimestamp:()=>({__op:'now'}),
    getDoc:async(r)=>{asked.push('getDoc '+r.path+(line==='up'?'':' (refused: offline)'));await tick();if(line!=='up')throw fail('unavailable','Failed to get document because the client is offline.');cost.reads++;S.allow('get',r.path,S.docs.has(r.path)?S.docs.get(r.path):null,null,who);return snap(r.path,S.docs,false);},
    getDocs:async(q)=>{asked.push('getDocs '+q.path+(line==='up'?'':' (from memory)'));await tick();if(line!=='up'){const m=memory();return qsnap(S.match(q,m),m,true);}if(!S.mayList(q,who))throw fail('permission-denied','Missing or insufficient permissions.');const got=S.match(q);cost.reads+=Math.max(1,got.length);return qsnap(got,S.docs,false);},
    setDoc:(r,d,o)=>{asked.push('setDoc '+r.path);return write([{k:'set',path:r.path,data:d,merge:how(o)}]);},
    // what index.html's own writes to the account use [batch 18 B34, the final read's copy of this driver]: an update by field path, a batch, and the read that asks the server or fails
    FieldPath:class{constructor(...n){this.n=n;}},
    updateDoc:(r,...a)=>{asked.push('updateDoc '+r.path);return write([{k:'update',path:r.path,data:byPath(a)}]);},
    writeBatch:()=>{const ops=[],b={update:(r,...a)=>{ops.push({k:'update',path:r.path,data:byPath(a)});return b;},set:(r,d,o)=>{ops.push({k:'set',path:r.path,data:d,merge:how(o)});return b;},delete:(r)=>{ops.push({k:'delete',path:r.path});return b;},commit:()=>{asked.push('batch '+[...new Set(ops.map(o=>o.path))].join(' '));return write(ops);}};return b;},
    getDocFromServer:async(r)=>{asked.push('getDocFromServer '+r.path+(line==='up'?'':' (refused: offline)'));await tick();if(line!=='up')throw fail('unavailable','Failed to get document from server.');cost.reads++;S.allow('get',r.path,S.docs.has(r.path)?S.docs.get(r.path):null,null,who);return snap(r.path,S.docs,false);},
    deleteDoc:(r)=>{asked.push('deleteDoc '+r.path);return write([{k:'delete',path:r.path}]);},
    addDoc:(c,d)=>{const p=c.path+'/'+S.newId();asked.push('addDoc '+p);return write([{k:'set',path:p,data:d}]).then(()=>({path:p,id:idOf(p)}));},
    // the default listener: a first answer (the server's on a line that is up; memory's, marked so, when the SDK is offline), then only when its documents change
    onSnapshot:(t,cb,no)=>{if(typeof cb!=='function')throw new Error('bridge.js: this stand-in knows onSnapshot(target, next, error) only');
      if(t.coll&&line==='up'&&!S.mayList(t,who)){setImmediate(()=>{if(typeof no==='function')no(fail('permission-denied','Missing or insufficient permissions.'));});return ()=>{};}
      const s={t,cb,last:null,told:0};subs.add(s);asked.push('onSnapshot '+t.path);
      setImmediate(()=>{if(!subs.has(s)||s.told)return;if(line==='up')say(s,laid(s,view(t)),false);else say(s,laid(s,new Map()),true);});return ()=>{subs.delete(s);};},
    // a transaction asks the server: its reads see the store as it is, a read after a write is refused as the SDK refuses it, a throw inside writes nothing
    runTransaction:async(db,fn)=>{asked.push('runTransaction'+(line==='dead'?' (refused: offline)':''));await hold();const dead=()=>{if(line==='dead')throw fail('unavailable','No connection established.');};dead();
      for(let left=5;;){const n=S.newTx(),ops=[],had=new Map();let wrote=false;
      const tx={get:async(r)=>{if(wrote)throw new Error('Firestore transactions require all reads to be executed before all writes.');await tick();dead();cost.reads++;S.allow('get',r.path,S.docs.has(r.path)?S.docs.get(r.path):null,null,who);had.set(r.path,S.ver(r.path));return snap(r.path,S.docs,false);},
        set:(r,d,o)=>{wrote=true;ops.push({k:'set',path:r.path,data:d,merge:how(o)});return tx;},update:(r,...a)=>{wrote=true;ops.push({k:'update',path:r.path,data:byPath(a)});return tx;},delete:(r)=>{wrote=true;ops.push({k:'delete',path:r.path});return tx;}};
      const out=await fn(tx);if(opt.between)await opt.between(n);await tick();dead();
      if([...had].some(([p,v])=>S.ver(p)!==v)){if(--left)continue;throw fail('aborted','the documents this transaction read have changed');}
      S.commit(who,flat(ops),n);return out;}}};
  const auth={currentUser:user?{uid:user.uid,displayName:user.name||null,email:user.email||'',photoURL:user.photo||'',getIdToken:async()=>'token-of-'+user.uid}:null,_cbs:[]};
  const authMod={getAuth:()=>auth,GoogleAuthProvider:class{setCustomParameters(){}},signInWithPopup:async()=>{throw fail('auth/popup-blocked');},signInWithRedirect:async()=>{},getRedirectResult:async()=>null,
    signOut:async()=>{auth.currentUser=null;auth._cbs.forEach(c=>c(null));},onAuthStateChanged:(a,cb)=>{auth._cbs.push(cb);setImmediate(()=>cb(auth.currentUser));return ()=>{};},
    reauthenticateWithPopup:async()=>{if(opt.reauth)return opt.reauth();},deleteUser:async(u)=>{if(opt.deleteUser)return opt.deleteUser(u);auth.currentUser=null;auth._cbs.forEach(c=>c(null));}};
  const mods={app:{initializeApp:(o)=>({options:o})},auth:authMod,firestore:storeMod,functions:{getFunctions:()=>({}),httpsCallable:()=>async()=>({data:null})}};
  const push=opt.push||null,msg={tok:push?push.tok:null,calls:[],deleted:0};let zone=null,at=null;
  if(push)mods.messaging={getMessaging:()=>({}),isSupported:async()=>true,getToken:async(m,o)=>{msg.calls.push({key:(o&&o.vapidKey)||'',worker:!!(o&&o.serviceWorkerRegistration)});return msg.tok;},deleteToken:async()=>{msg.deleted++;msg.tok=push.tok+'-again'+msg.deleted;return true;}};
  if(opt.mods)Object.assign(mods,opt.mods);   // HM26 (gate 627): a gate's own stand-in for a module, our functions among them
  const file=opt.index||path.join(__dirname,'..','..','index.html');let html=fs.readFileSync(file,'utf8');
  if(opt.key){const h=html;html=h.replace("const CT_VAPID_KEY='';",()=>"const CT_VAPID_KEY="+JSON.stringify(opt.key)+";");if(html===h)throw new Error('bridge.js: index.html no longer has its empty Web Push key in "const CT_VAPID_KEY=\'\';"');}
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  const s1=scripts.find(s=>/window\.CTCloud = \{/.test(s)),s2=scripts.find(s=>/function cloudRun\(/.test(s));
  if(!s1||!s2)throw new Error('bridge.js: the bridge\'s two scripts were not found in '+file);
  const ls=new Map([['ct_owner',who]].concat(Object.entries(opt.ls||{})));   // an account on this phone: the page asks for the SDK's files at once
  const win={addEventListener(){},removeEventListener(){},matchMedia:()=>({matches:false}),navigator:{onLine:true,standalone:false},location:{search:'',href:'http://app.test/',assign(){}}};
  const box={window:win,document:{addEventListener(){},getElementById(){return null;},hidden:false,visibilityState:'visible'},navigator:win.navigator,location:win.location,console:{error(){},log(){},warn(){}},
    setTimeout,clearTimeout,setInterval,clearInterval,AbortController,requestAnimationFrame:(f)=>setTimeout(f,0),
    crypto:{getRandomValues:(a)=>require('crypto').randomFillSync(a)},localStorage:{getItem:(k)=>ls.has(k)?ls.get(k):null,setItem:(k,v)=>{ls.set(k,String(v));},removeItem:(k)=>{ls.delete(k);}},
    fetch:async()=>({ok:true,status:200,arrayBuffer:async()=>new ArrayBuffer(0)}),
    __imp:async(u)=>{const m=/firebase-([a-z]+)\.js/.exec(String(u));return (m&&mods[m[1]])||{};}};
  if(opt.timers)Object.assign(box,opt.timers);
  if(opt.box)Object.assign(box,opt.box);   // HM26: what else of a browser the page asks for (FileReader)
  if(push){const kept=new Map();box.Notification={permission:push.perm||'granted'};box.Response=Response;win.navigator.serviceWorker={ready:Promise.resolve({standin:true})};
    box.caches={open:async(n)=>({put:async(k,v)=>{kept.set(n+' '+k,await v.text());},match:async(k)=>kept.has(n+' '+k)?new Response(kept.get(n+' '+k)):undefined})};msg.kept=kept;}
  win.localStorage=box.localStorage;vm.createContext(box);
  vm.runInContext('(z,t)=>{const o=Date.prototype.getTimezoneOffset,n=Date.now;Date.prototype.getTimezoneOffset=function(){const v=z();return v===null?o.call(this):-v;};Date.now=()=>{const v=t();return v===null?n():v;};}',box)(()=>zone,()=>at);
  vm.runInContext(s1,box,{filename:'index.html (the facade)'});
  if(!/\bimport\(/.test(s2))throw new Error('bridge.js: cloudRun\'s script imports nothing - the page loads the SDK another way now, and this driver does not follow it');
  vm.runInContext(s2.replace(/\bimport\(/g,'__imp('),box,{filename:'index.html (cloudRun)'});
  const C=box.window.CTCloud;await C._when();
  const P={C,auth,uid:user&&user.uid,asked,cost,subs,index:file,msg,ls,nav:win.navigator,sdk:storeMod,zone(m){zone=m;return P;},at(ms){at=ms;return P;},
    line(v){if(v===undefined)return line;if(['up','mem','dead'].indexOf(v)<0)throw new Error('bridge.js: a line is up, mem or dead');const was=line;line=v;
      if(v==='up'&&was!=='up'){for(const go of queue.splice(0))go();P._heard();}return was;},
    // the server changed, or this phone's line came back: a listener speaks when its documents are not what it last told (and never for a line that is not up)
    _heard(){if(line!=='up')return;for(const s of [...subs]){const m=laid(s,view(s.t));if(s.told&&same(s.last,m))continue;setImmediate(()=>{if(subs.has(s)&&line==='up'){const now=laid(s,view(s.t));if(!s.told||!same(s.last,now))say(s,now,false);}});}}};
  S.phones.push(P);return P;}
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
// lets what is on its way land: the stand-in answers on the next turn of the loop, so a few turns are a round trip
const settle=async(n)=>{for(let i=0;i<(n||6);i++)await new Promise(r=>setImmediate(r));};
module.exports={store,phone,sleep,settle,md5:(f)=>require('crypto').createHash('md5').update(fs.readFileSync(f)).digest('hex').slice(0,12)};
