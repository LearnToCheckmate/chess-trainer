'use strict';
// gates/drive/server.js - OUR CLOUD FUNCTIONS (functions/index.js) RUN IN PLAIN NODE OVER A DATABASE IN MEMORY. [batch 18 #557 B2, AC23; gates 596 and 617]
//
//   const S=require('../drive/server');
//   const db=S.memory({'users/u1':{...}});                      // the documents, by their path; or an adapter of the gate's own with the same five doors
//   const f=S.load(path.join(ROOT,'functions'),db,{value:{ALERTS:'on'},fetch:async(url,o)=>...,fail:(what,path)=>null|{code}});
//   f.ex.accountLeftovers.fn({auth:{uid},data:{}})              // a callable hands back its handler (fn) and its options (opts), a trigger too; an onRequest function is the handler itself
//   f.asked  every read and write in order ('get users/u1', 'delete _limits/u1', 'tree customers/u1');  f.logs  what the function logged;  f.pushed  every alert sent, {to, title, body};  f.err  why it did not load
//
// NO LIVE SERVICE, no network and no key: firebase-functions and firebase-admin are these stand-ins, and global fetch is the one given here (or refuses). What they do is what our functions use
// of the two: collection/doc/where/limit, get, set, update, delete, add, getAll with a field mask, runTransaction, recursiveDelete, FieldValue.delete, the push service and verifyIdToken (the
// token IS the ID here). Deleting a document leaves what lies under it, as Firestore does; only recursiveDelete takes it along.
const path=require('path'),Module=require('module');
const cp=(o)=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
function memory(docs){const D=docs||{};return {docs:D,keys:()=>Object.keys(D),get:(p)=>cp(D[p]),put:(p,v)=>{D[p]=cp(v);},del:(p)=>{delete D[p];}};}
function load(dir,db,o){o=o||{};const asked=[],logs=[],pushed=[],GONE={__gone:1};let n=0;
  const no=(what,p)=>{asked.push(what+' '+p);const c=o.fail&&o.fail(what,p);if(c)throw Object.assign(new Error('the stand-in refuses '+what),{code:c.code||c});};
  const snap=(p,d)=>({id:p.split('/').pop(),exists:d!==undefined,data:()=>cp(d),ref:ref(p)});
  const mix=(old,v)=>{const out=Object.assign({},old);for(const k of Object.keys(v))if(v[k]&&v[k].__gone)delete out[k];else out[k]=v[k];return out;};
  // a name with a dot in an update is a place inside a map ('out.1': one name of out, the others stay), as the admin SDK takes it [PL19]
  const dots=(old,v)=>{const out={};for(const k of Object.keys(v)){const w=k.split('.');if(w.length<2){out[k]=v[k];continue;}const top=out[w[0]]=out[w[0]]||cp((old||{})[w[0]])||{};let m=top;for(const y of w.slice(1,-1))m=m[y]=m[y]||{};m[w[w.length-1]]=v[k];}return out;};
  const write=(p,v,opt)=>{no('set',p);db.put(p,mix(opt&&opt.merge?db.get(p):{},v));};
  function ref(p){return {path:p,id:p.split('/').pop(),get:async()=>{no('get',p);return snap(p,db.get(p));},set:async(v,opt)=>write(p,v,opt),update:async(v)=>{no('update',p);if(db.get(p)===undefined)throw Object.assign(new Error('no document'),{code:5});db.put(p,mix(db.get(p),dots(db.get(p),v)));},
    delete:async()=>{no('delete',p);db.del(p);},collection:(c)=>col(p+'/'+c),onSnapshot:()=>()=>{}};}
  function col(c,wh,max){wh=wh||[];const q={path:c,doc:(id)=>ref(c+'/'+id),where:(f,op,v)=>col(c,wh.concat([[f,op,v]]),max),limit:(k)=>col(c,wh,k),add:async(v)=>{const p=c+'/new'+(++n);write(p,v);return ref(p);},
    get:async()=>{no('ask',c+wh.map(w=>' '+w.join(' ')).join(''));const ds=db.keys().filter(p=>p.startsWith(c+'/')&&!p.slice(c.length+1).includes('/')).filter(p=>{const d=db.get(p);const at=(f)=>f.split('.').reduce((x,k)=>x==null?undefined:x[k],d);/* a field inside a record, by its dots */return wh.every(([f,op,v])=>op==='=='?at(f)===v:op==='array-contains'?Array.isArray(at(f))&&at(f).includes(v):op==='in'?v.includes(at(f)):op==='<='||op==='<'?typeof at(f)===typeof v&&(op==='<'?at(f)<v:at(f)<=v):false);}).slice(0,max||1e9).map(p=>snap(p,db.get(p)));return {docs:ds,empty:!ds.length,size:ds.length};}};return q;}
  const mask=(d,f)=>{const out={};for(const k of f){const w=k.split('.');let x=d;for(const y of w)x=x==null?undefined:x[y];if(x===undefined)continue;let to=out;w.forEach((y,i)=>{if(i===w.length-1)to[y]=x;else to=to[y]=to[y]||{};});}return out;};
  const fs={collection:(c)=>col(c),doc:ref,getAll:async(...a)=>{const m=a[a.length-1]&&a[a.length-1].fieldMask?a.pop().fieldMask:null;return a.map(r=>{no('get',r.path);const d=db.get(r.path);return snap(r.path,d&&m?mask(d,m):d);});},
    recursiveDelete:async(r)=>{no('tree',r.path);db.keys().filter(p=>p===r.path||p.startsWith(r.path+'/')).forEach(p=>db.del(p));},
    runTransaction:(f)=>{const p=(fs.last||Promise.resolve()).then(()=>once(f));fs.last=p.catch(()=>{});return p;}};   // one after the other, as the service sees to it: two at once never read the same thing and both write
  const once=async(f)=>{const w=[];const r=await f({get:async(x)=>x.get(),set:(x,v,opt)=>{w.push([x.path,v,opt]);},update:(x,v)=>{w.push([x.path,v,'update']);},delete:(x)=>{w.push([x.path]);}});w.forEach(x=>x.length===1?(no('delete',x[0]),db.del(x[0])):x[2]==='update'?(no('update',x[0]),db.put(x[0],mix(db.get(x[0]),dots(db.get(x[0]),x[1])))):write(...x));return r;};
  const firestore=()=>fs;firestore.FieldValue={delete:()=>GONE};
  // Storage, for the pictures of the notes [HM27, batch 18 B48]: f.files is {path: {bytes, type, at}}, at the day it came
  const files=o.files||{},pic=(p)=>({name:p,get metadata(){return {timeCreated:new Date(files[p].at).toISOString(),size:String(files[p].bytes.length),contentType:files[p].type};},
    save:async(b,q)=>{no('keep',p);files[p]={bytes:Buffer.from(b),type:q&&q.contentType,at:Date.now()};},download:async()=>{no('read',p);if(!files[p])throw Object.assign(new Error('No such object'),{code:404});return [Buffer.from(files[p].bytes)];},
    delete:async(q)=>{no('drop',p);if(!files[p]&&!(q&&q.ignoreNotFound))throw Object.assign(new Error('No such object'),{code:404});delete files[p];}});
  const bucket=()=>({file:pic,deleteFiles:async(q)=>{no('drop all',q.prefix);for(const p of Object.keys(files))if(p.startsWith(q.prefix))delete files[p];},getFilesStream:(q)=>Object.keys(files).filter(p=>p.startsWith(q.prefix)).map(pic)});
  const admin={apps:[1],initializeApp(){},firestore,storage:()=>({bucket}),auth:()=>({verifyIdToken:async(t)=>({uid:t})}),messaging:()=>({sendEachForMulticast:async(m)=>{asked.push('push '+m.tokens.join(','));pushed.push({to:m.tokens.slice(),title:(m.notification||{}).title,body:(m.notification||{}).body});return {responses:m.tokens.map(()=>({success:true}))};}})};
  class HttpsError extends Error{constructor(c,m,d){super(m);this.code=c;if(d!==undefined)this.details=d;}}
  const fn=(k)=>(opts,f)=>({opts,fn:f,kind:k}),val=(name,d)=>({value:()=>o.value&&o.value[name]!==undefined?o.value[name]:d}),log=(k)=>(...a)=>{logs.push([k,...a]);};
  const F={onRequest:(opts,f)=>Object.assign(f,{opts}),onCall:fn('call'),onDocumentWritten:fn('written'),onSchedule:fn('clock'),HttpsError,defineSecret:(k)=>val(k,'test-key'),defineString:(k,d)=>val(k,d&&d.default),info:log('info'),warn:log('warn'),error:log('error')};
  const orig=Module._load,file=path.join(dir,'index.js');let ex={},err=null;const mine=()=>Object.keys(require.cache).filter(k=>path.dirname(k)===path.resolve(dir));
  Module._load=function(r,...a){if(r.startsWith('firebase-functions'))return F;if(r==='firebase-admin')return admin;return orig.call(this,r,...a);};
  try{mine().forEach(k=>{delete require.cache[k];});ex=require(path.resolve(file));}catch(e){err=e;}finally{Module._load=orig;}
  // the outside world: only what the gate hands in
  const run=async(f)=>{const had=global.fetch;global.fetch=async(url,q)=>{asked.push('fetch '+String(url).split('?')[0]);if(!o.fetch)throw new Error('no network');return o.fetch(String(url),q||{});};try{return await f();}finally{global.fetch=had;}};
  const call=(name,uid,data,raw)=>run(async()=>{const x=ex[name];if(!x)return {e:{code:'not-found',msg:'no such function'}};const at=asked.length;try{return {r:await x.fn({auth:uid===null?undefined:{uid},data,rawRequest:raw}),asked:asked.slice(at)};}catch(e){return {e:{code:e&&e.code,msg:e&&e.message,kind:e instanceof HttpsError,details:e&&e.details},asked:asked.slice(at)};}});
  return {ex,err,asked,logs,pushed,db,run,call,HttpsError,files};}
// everything our server keeps under one ID and no player may remove. The endings of the counts are written here, and not read from the list under test
const EIGHT=['','_scan','_ask','_alerts','_asks','_streak','_review','_review_deepest'];
const kept=(id)=>Object.assign({['customers/'+id]:{stripeId:'cus_1',email:'x@example.test'},['customers/'+id+'/subscriptions/s1']:{status:'canceled'},['customers/'+id+'/subscriptions/s1/invoices/i1']:{total:99},
  ['customers/'+id+'/payments/p1']:{amount:99},['customers/'+id+'/checkout_sessions/c1']:{price:'p'},['ownerGrants/'+id]:{pro:true}},...EIGHT.map(e=>({['_limits/'+id+e]:{'relay_2026-12-24':3}})));
module.exports={memory,load,kept,EIGHT};
