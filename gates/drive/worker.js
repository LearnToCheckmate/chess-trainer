'use strict';
// gates/drive/worker.js - THE SERVICE WORKER IN NODE: sw.js run in a vm over caches kept in memory, asked through its own listeners. Gates 161, 490 and 513 (block W) read it.
// [#557 WB12, batch 18, B12. Each of the three had a stand-in of its own, and each knew one cache only; since the app is handed out as one set (sw.js, THE APP IS ONE SET) the worker
// keeps several, by name, and a worker that was put to sleep starts again with nothing but them.]
//   const w=worker(file, net, opt)
//     net(address, n, nav) what the network says to the n-th request of all: a Response, a promise of one, or a throw (no network). address is './app.js' and the like; nav: a page is opened.
//     opt.full             true or a function of the address: the phone has no room to store it (put reads the file to its end and then fails, as a browser's does)
//     opt.unreadable       the phone's storage cannot be read at all
//     opt.stream           what this browser does with an answer made around a stream: 'refuses' (it throws) or 'text' (it makes the words [object ReadableStream] of it)
//     opt.ahead            this phone's clock: so many ms ahead of the right time (a clock set by hand, or a computer that starts two systems)
//   w.install() w.activate() w.keep()   the events; keep is the message the page sends at every open; w.keep({sets:[...]}) with the files of the carved set that is on (HM29, gate 635)
//   w.ask(address, mode)   one request, answered with {t, status, type, ct, cc, tag, made, ms}: ms is when the worker answered, not when the text was read; cc its Cache-Control, tag its ETag;
//                          made: the worker made this answer itself (new Response) and did not hand on the one the store or the network gave it
//   w.sleep()              the worker is stopped and started again: its memory is gone, its caches are not
//   w.rest()               waits for everything the worker does behind its answers
//   w.kept(name)           the addresses in the caches (in the cache whose name starts so), w.read(address, name) the text of one
//   file(text, o)          a Response: o.at ms until it answers, o.end ms until its last byte is in (from the request), o.cut the line breaks then, o.etag, o.status; it may be kept for ten minutes,
//                          as GitHub says of every file, or for what o.cc says ('' says nothing), and its Date is o.age seconds back (null: it has none)
const fs=require('fs'),vm=require('vm');const BASE='https://example.test/chess-trainer/';   // the app lives in a folder, as on its own host
const wait=(ms)=>new Promise(r=>setTimeout(r,ms)),abs=(x)=>new URL(typeof x==='string'?x:x.url,BASE).href,short=(u)=>u.startsWith(BASE)?u.replace(BASE,'./'):u;
// an answer the host has sent on says so, and so does a copy of it: the worker stores copies of what it asked for (clone), and a browser's copy keeps the mark
const sentOn=(r)=>{Object.defineProperty(r,'redirected',{value:true});Object.defineProperty(r,'clone',{value:()=>sentOn(Response.prototype.clone.call(r))});return r;};
const basic=(r)=>{try{Object.defineProperty(r,'type',{value:'basic'});}catch(e){}return r;};
async function file(text,o){o=o||{};const t0=Date.now();if(o.at)await wait(o.at);const h={'content-type':'text/plain'};if(o.etag)h.etag=o.etag;const cc=o.cc===undefined?'max-age=600':o.cc;if(cc)h['cache-control']=cc;if(o.age!==null)h.date=new Date(Date.now()-(o.age||0)*1000).toUTCString();const left=(o.end||0)-(Date.now()-t0);
  const body=left<=0&&!o.cut?text:new ReadableStream({start(c){c.enqueue(new TextEncoder().encode(text.slice(0,1)));setTimeout(()=>{try{if(o.cut)c.error(new TypeError('network error'));else{c.enqueue(new TextEncoder().encode(text.slice(1)));c.close();}}catch(e){}},Math.max(0,left));}});
  return basic(new Response(body,{status:o.status||200,headers:h}));}
function worker(sw,net,opt){opt=opt||{};const names=new Map(),asked=[];let on={},behind=[],n=0;const code=(opt.ahead?'{const n=Date.now;Date.now=()=>n()+('+opt.ahead+');}\n':'')+fs.readFileSync(sw,'utf8');
  // WB15 (batch 18, B29): an answer remembers that a host sent it on (redirected), in a cache as well, and a browser opens no page from one (the fetch standard, "HTTP fetch": an answer
  // with more than one address, to a request that does not follow, is a network error). ask() does the same, so a worker that hands one out for a page fails here as it does on a phone
  const back=(r,rec)=>rec.road?sentOn(r):r;
  const out=(r)=>back(basic(new Response(r.b.slice(0),{status:r.s,headers:r.h})),r),bad=()=>{if(opt.unreadable)throw new Error('UnknownError');};
  const cache=(m)=>({put:async(k,r)=>{const rec={s:r.status,h:[...r.headers],road:r.redirected,b:await r.arrayBuffer()};bad();if(opt.full&&(opt.full===true||opt.full(short(abs(k)))))throw Object.assign(new Error('no room'),{name:'QuotaExceededError'});m.set(abs(k),rec);},
    match:async(k)=>{bad();const r=m.get(abs(k));return r?out(r):undefined;},delete:async(k,o)=>{if(!(o&&o.ignoreSearch))return m.delete(abs(k));const p=abs(k).split('?')[0];let hit=false;for(const u of [...m.keys()])if(u.split('?')[0]===p){m.delete(u);hit=true;}return hit;},keys:async()=>[...m.keys()].map(url=>({url})),
    addAll:async(l)=>{const got=await Promise.all(l.map(u=>go(u)));if(got.some(r=>!r.ok))throw new TypeError('addAll');const recs=[];for(const r of got)recs.push({s:r.status,h:[...r.headers],road:r.redirected,b:await r.arrayBuffer()});l.forEach((u,i)=>m.set(abs(u),recs[i]));}});
  const go=async(x)=>{const a=short(abs(x));asked.push(a);return net(a,++n,typeof x==='object'&&x.mode==='navigate');};   // the third: a page is being opened, so the host's "it is over there" is handed back as it is
  const caches={open:async(k)=>{bad();if(!names.has(k))names.set(k,new Map());return cache(names.get(k));},has:async(k)=>names.has(k),keys:async()=>{bad();return [...names.keys()];},delete:async(k)=>names.delete(k),
    match:async(k,o)=>{bad();for(const [nm,m] of names){if(o&&o.cacheName&&o.cacheName!==nm)continue;const r=m.get(abs(k));if(r)return out(r);}return undefined;}};
  class Made extends Response{constructor(b,i){const s=opt.stream&&b instanceof ReadableStream;if(s&&opt.stream==='refuses')throw new TypeError('no stream here');super(s?String(b):b,i);}}   // what the worker makes itself
  const wake=()=>{on={};const self={location:new URL(BASE+'sw.js'),addEventListener:(t,f)=>{on[t]=f;},skipWaiting:()=>{},clients:{claim:()=>{}}};
    const ctx={self,caches,fetch:go,URL,Promise,Response:Made,setTimeout,clearTimeout,console};vm.runInNewContext(code+'\n;this.__wait=typeof FRESH_WAIT_MS!=="undefined"?FRESH_WAIT_MS:null;',ctx);w.wait=ctx.__wait;};
  const run=async(k,e)=>{const p=[];if(on[k])on[k](Object.assign({waitUntil:(x)=>p.push(x)},e));await Promise.all(p);};
  const w={names,asked,wait:null,net:(f)=>{net=f;},install:()=>run('install'),activate:()=>run('activate'),keep:(o)=>run('message',{data:Object.assign({kind:'keep'},o||{})}),sleep:()=>wake(),listens:(t)=>typeof on[t]==='function',
    rest:async()=>{while(behind.length){const p=behind;behind=[];await Promise.all(p.map(x=>Promise.resolve(x).catch(()=>{})));}},
    kept:(nm)=>[...names].filter(([k])=>!nm||k.startsWith(nm)).flatMap(([,m])=>[...m.keys()].map(short)),
    read:(a,nm)=>{for(const [k,m] of names){if(nm&&!k.startsWith(nm))continue;const r=m.get(abs(a));if(r)return new TextDecoder().decode(r.b);}return null;},
    lose:(a)=>{for(const m of names.values())m.delete(abs(a));},
    ask:async(a,mode)=>{const t0=Date.now();let p=null,took=false;on.fetch({request:{method:'GET',url:abs(a),mode:mode||'navigate'},respondWith:(x)=>{took=true;p=x;},waitUntil:(x)=>behind.push(x)});if(!took)return {type:'left alone',status:0,ct:'',t:'',ms:0};
      let r=null;try{r=await p;}catch(e){r=null;}const ms=Date.now()-t0;if(!r)return {type:'failed',status:0,ct:'',t:'',ms};if(r.redirected&&(mode||'navigate')==='navigate')return {type:'failed',why:'an answer the host had sent on',status:0,ct:'',t:'',ms};if(r.type==='opaqueredirect')return {type:r.type,to:r.to,status:0,ct:'',t:'',ms};let t='';if(r.type!=='error')try{t=await r.text();}catch(e){t='broke off';}return {type:r.type,status:r.status,ct:r.headers.get('content-type')||'',cc:r.headers.get('cache-control')||'',tag:r.headers.get('etag')||'',made:r instanceof Made,t,ms};}};
  wake();return w;}
module.exports={worker,file,wait,BASE,abs,short,sentOn};
