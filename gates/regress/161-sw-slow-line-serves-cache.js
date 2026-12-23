// gates/regress/161-sw-slow-line-serves-cache.js - ON A SLOW LINE THE SERVICE WORKER SERVES THE CACHED APP AFTER 3 s. TC-R222o..t, US-R154;
// TC-SP4A-1..10 (#557): the 3 s counts the WHOLE FILE.
//
// WHY [#550 helper B; jobs/errors-offline-check-2026-11-12, whatIsLeft "ERR-09 has no gate"]. ERR-09 (bcc4eff): on a slow line a returning
// player waited the whole 9 s download of app.js with a copy in the cache. sw.js now still asks the network first, but serves the cached copy
// if the network has not answered in FRESH_WAIT_MS (3000), and lets the network refresh the cache behind it. Nothing gated that.
// #557 SP4 part A (jobs/spd-04-code-split-the-app-bundle-2026-12-15; claude/agents/SP4-split-design-557.md section 10): the wait ended at the
// network's FIRST BYTE, so a line that answered at once and then took ten seconds over app.js was still waited for in full - and this gate could
// not see it, because its network either answered whole or never answered. The stand-in network now answers at one time and FINISHES at another.
// HOW: no browser. sw.js is run in a node vm with a stand-in `self`, `caches` and `fetch` (a headless browser's service worker sits under
// the harness's network block, and its timing would be the machine's). Every request is driven through the worker's own fetch listener and
// the response it hands to respondWith() is read with its time. CT_SW=<path> runs it against another copy of sw.js (the control).
// WHAT IT ASSERTS:
//  TC-R222o DENOMINATOR sw.js loads and registers a fetch listener; TC-R222o2 its FRESH_WAIT_MS is 3000.
//  TC-R222p a network that never answers, with app.js in the cache: the cached copy is served at about 3 s (2.9 to 3.6) - not never.
//  TC-R222q a network that answers in 100 ms: its answer is served (not the cache), at about 0.1 s, and the cache is refreshed with it.
//  TC-R222r a network that fails at once, with a cached copy: the cached copy is served at once.
//  TC-R222s a network that never answers and NO cached copy: nothing is served at 3.6 s (no empty answer); the network's late answer is
//           served when it comes.
//  TC-R222t a cross-origin request (Firestore) is not touched: respondWith is not called.
//  TC-SP4A-1 the network answers in 100 ms and FINISHES at 4.5 s, with app.js in the cache: the cached copy is served at about 3 s.
//  TC-SP4A-2 that late file still refreshes the cache when it is in, and not before.
//  TC-SP4A-3 the network answers in 100 ms and finishes at 1.2 s: the network's file is served, by about 1.2 s - the wait is not a fixed 3 s.
//  TC-SP4A-4 the network answers in 100 ms and BREAKS at 600 ms: the cached copy is served then, not half a file.
//  TC-SP4A-5 nothing cached: the network's answer is passed on at its first byte (0.1 s), as it comes, even when it finishes late.
//  TC-SP4A-6 the network's file comes in time and the phone has no room to store it: the network's file is served all the same.
//  TC-SP4A-7 the same wait covers lessons.js and opening the page; an error answer (503) is still passed on at once.
//  TC-SP4A-8 a file outside app code (an icon) is still served from the cache at once, with no request.
//  TC-SP4A-9 nothing new - the network's answer carries the cached copy's ETag: the cached copy is served at that answer (0.1 s), however long the
//            file itself would take, and nothing is stored again (a W/ in front is the same tag); another ETag, or none, still waits for the whole file.
//  TC-SP4A-10 a cache that cannot be read (the phone's storage fails) counts as no cached copy: the network's answer is served, not an error.
// CONTROL-RECORD: 54d9a51 2026-11-14 total=7 red=2 scope=env:CT_SW=sw.js@21494ed how=[sha re-pointed from c95453c, the tree the run used, at which the gate did not exist: 54d9a51 is the commit that added this gate, its L.say lines are identical to today's, and sw.js is byte-identical between c95453c and 54d9a51 (only chess.jsx differs, by cfbae1a). Scope repaired #550 test-system helper B: written 'env:CT_SW=<sw.js at 21494ed>', with spaces, which made the line unparsable] #550 helper B: sw.js before ERR-09 (21494ed, no fallback timer) - TC-R222o2 (no FRESH_WAIT_MS) and TC-R222p (never served while the network hangs, still waiting at 3700 ms) red; the denominator, q, r, s and t green. On the tree's sw.js 7 of 7 green
// CONTROL-RECORD: 40320e5e 2026-12-23 total=19 red=4 scope=env:CT_SW=sw.js@2bb84a08 how=SP4 part A (#557, seat B12): sw.js as it shipped before the change (md5 1442fa6f3b6f), whose 3 s ends at the network's first byte - TC-SP4A-1 (the late file waited for), TC-SP4A-4 (half a file handed on), TC-SP4A-7 (the same for lessons.js and the page) and TC-SP4A-9 (an unchanged file not told apart). Re-run: CT_SW=<git show 2bb84a08:sw.js> node gates/regress/161-sw-slow-line-serves-cache.js. The other new lines pass there and are held by the breaks in gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--sw-whole-file.json
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=require('../lib.js');
const SW=process.env.CT_SW||path.join(__dirname,'..','..','sw.js');
const ORIGIN='https://example.test';
const wait=(ms)=>new Promise(r=>setTimeout(r,ms));
function load(netPlan,cached,opt){
  const store=new Map(Object.entries(cached||{}));const puts=[];const listeners={};
  const key=(r)=>typeof r==='string'?new URL(r,ORIGIN+'/').href:r.url;
  // as the real Cache: put() reads the body to its end, so it settles when the last byte is in, and rejects when the body breaks or there is no room
  const caches={open:async()=>({put:async(r,res)=>{await res.whole;if(opt&&opt.full)throw new Error('QuotaExceededError');puts.push(key(r));store.set(key(r),res);},addAll:async()=>{}}),
    match:async(r)=>{if(opt&&opt.unreadable)throw new Error('UnknownError');return store.get(key(r));},keys:async()=>[],delete:async()=>true};
  const fetch=(req)=>netPlan(req);
  const self={location:new URL(ORIGIN+'/'),addEventListener:(t,f)=>{listeners[t]=f;},skipWaiting:()=>{},clients:{claim:()=>{}}};
  const ctx={self,caches,fetch,URL,Promise,setTimeout,clearTimeout,console};
  vm.runInNewContext(fs.readFileSync(SW,'utf8')+'\n;this.__wait=typeof FRESH_WAIT_MS!=="undefined"?FRESH_WAIT_MS:null;',ctx);
  return {listeners,puts,store,wait:ctx.__wait};
}
// a response whose last byte arrives when `whole` settles (at once unless given); its readers settle or break with it, as a real body's do
const res=(body,whole,status,etag)=>{const w=whole||Promise.resolve();w.catch(()=>{});return {ok:!status||status<400,status:status||200,type:'basic',body,whole:w,headers:{get:(k)=>String(k).toLowerCase()==='etag'?(etag||null):null},blob:()=>w.then(()=>body),arrayBuffer:()=>w.then(()=>body),text:()=>w.then(()=>body),clone(){return res(body,w,status,etag);}};};
function drive(w,url,mode){let called=false,t0=Date.now(),out={settled:false};
  const ev={request:{method:'GET',url:ORIGIN+url,mode:mode||'no-cors'},respondWith:(p)=>{called=true;Promise.resolve(p).then(v=>{out.settled=true;out.v=v;out.ms=Date.now()-t0;});},waitUntil:()=>{}};
  w.listeners.fetch(ev);out.called=()=>called;return out;}
// a promise the worker drops (a cache write that failed) is only logged by a browser; here it must not end the gate before its last line
process.on('unhandledRejection',(e)=>L.note('a promise the worker left unhandled rejected: '+String(e&&e.message||e).slice(0,120)));
(async()=>{
  L.note('sw.js under test: '+path.relative(process.cwd(),SW));
  const w0=load(()=>new Promise(()=>{}),{});
  L.say(typeof w0.listeners.fetch==='function','TC-R222o DENOMINATOR sw.js loads and registers its fetch listener');
  L.say(w0.wait===3000,'TC-R222o2 FRESH_WAIT_MS is 3000 ('+w0.wait+')',{wait:w0.wait});
  if(typeof w0.listeners.fetch!=='function'){L.done();return;}
  {const w=load(()=>new Promise(()=>{}),{[ORIGIN+'/app.js']:res('cached')});const o=drive(w,'/app.js');await wait(3700);
   L.say(o.settled&&o.v&&o.v.body==='cached'&&o.ms>=2900&&o.ms<=3600,'TC-R222p a network that never answers: the cached app.js is served at '+(o.settled?o.ms+' ms':'never (still waiting at 3700 ms)'),{settled:o.settled,ms:o.ms,body:o.v&&o.v.body});}
  {const w=load(()=>wait(100).then(()=>res('fresh')),{[ORIGIN+'/app.js']:res('cached')});const o=drive(w,'/app.js');await wait(600);
   L.say(o.settled&&o.v&&o.v.body==='fresh'&&o.ms<600&&w.puts.includes(ORIGIN+'/app.js'),'TC-R222q a network that answers in 100 ms: its answer is served at '+o.ms+' ms and the cache is refreshed',{body:o.v&&o.v.body,ms:o.ms,puts:w.puts});}
  {const w=load(()=>Promise.reject(new TypeError('Failed to fetch')),{[ORIGIN+'/app.js']:res('cached')});const o=drive(w,'/app.js');await wait(300);
   L.say(o.settled&&o.v&&o.v.body==='cached'&&o.ms<300,'TC-R222r a network that fails at once: the cached copy is served at '+(o.settled?o.ms+' ms':'never'),{body:o.v&&o.v.body,ms:o.ms});}
  {let answer;const w=load(()=>new Promise(r=>{answer=r;}),{});const o=drive(w,'/app.js');await wait(3600);const early=o.settled;answer(res('late'));await wait(100);
   L.say(!early&&o.settled&&o.v&&o.v.body==='late','TC-R222s a never-answering network with nothing cached serves nothing at 3.6 s (no empty answer) and then the late network answer',{early,body:o.v&&o.v.body});}
  {const w=load(()=>new Promise(()=>{}),{});const ev={request:{method:'GET',url:'https://firestore.googleapis.com/x',mode:'cors'},respondWith:()=>{ev.called=true;},waitUntil:()=>{}};w.listeners.fetch(ev);
   L.say(!ev.called,'TC-R222t a cross-origin request is left to the network (respondWith not called)',{called:!!ev.called});}
  // ── #557 SP4 part A: the wait counts the whole file ──
  const said=(o)=>o.settled?((o.v&&o.v.body)+' at '+o.ms+' ms'):'nothing yet';
  {const w=load(()=>wait(100).then(()=>res('fresh',wait(4400))),{[ORIGIN+'/app.js']:res('cached')});const o=drive(w,'/app.js');await wait(3700);
   L.say(o.settled&&o.v&&o.v.body==='cached'&&o.ms>=2900&&o.ms<=3600,'TC-SP4A-1 the network answers in 100 ms and finishes at 4.5 s: the cached app.js is served at about 3 s ('+said(o)+')',{ms:o.ms,body:o.v&&o.v.body});
   const early=w.puts.length;await wait(1400);const now=w.store.get(ORIGIN+'/app.js');
   L.say(early===0&&w.puts.includes(ORIGIN+'/app.js')&&now&&now.body==='fresh','TC-SP4A-2 the late file refreshes the cache when it is in and not before (stored by 3.7 s: '+early+', by 5.1 s: '+w.puts.length+', the cache now holds '+(now&&now.body)+')',{early,puts:w.puts});}
  {const w=load(()=>wait(100).then(()=>res('fresh',wait(1100))),{[ORIGIN+'/app.js']:res('cached')});const o=drive(w,'/app.js');await wait(1900);
   L.say(o.settled&&o.v&&o.v.body==='fresh'&&o.ms<=1700,'TC-SP4A-3 the network answers in 100 ms and finishes at 1.2 s: its file is served, by the time it is in ('+said(o)+')',{ms:o.ms,body:o.v&&o.v.body});}
  {const w=load(()=>wait(100).then(()=>res('half a file',wait(500).then(()=>{throw new TypeError('network error');}))),{[ORIGIN+'/app.js']:res('cached')});const o=drive(w,'/app.js');await wait(1300);
   L.say(o.settled&&o.v&&o.v.body==='cached'&&o.ms<=1200&&w.puts.length===0,'TC-SP4A-4 the network breaks off at 600 ms: the cached copy is served then and the cache is left alone ('+said(o)+', stored '+w.puts.length+')',{ms:o.ms,body:o.v&&o.v.body,puts:w.puts});}
  {const w=load(()=>wait(100).then(()=>res('fresh',wait(2000))),{});const o=drive(w,'/app.js');await wait(700);
   L.say(o.settled&&o.v&&o.v.body==='fresh'&&o.ms<=600,'TC-SP4A-5 nothing cached: the network answer is passed on at its first byte ('+said(o)+')',{ms:o.ms,body:o.v&&o.v.body});}
  {const w=load(()=>wait(100).then(()=>res('fresh',wait(300))),{[ORIGIN+'/app.js']:res('cached')},{full:true});const o=drive(w,'/app.js');await wait(1200);
   L.say(o.settled&&o.v&&o.v.body==='fresh'&&o.ms<=1100,'TC-SP4A-6 the file is in at 0.4 s and there is no room to store it: the new file is served all the same ('+said(o)+')',{ms:o.ms,body:o.v&&o.v.body});}
  {const late=()=>wait(100).then(()=>res('fresh',wait(9000)));const w=load(late,{[ORIGIN+'/lessons.js']:res('cached lessons'),[ORIGIN+'/']:res('cached page')});const a=drive(w,'/lessons.js'),b=drive(w,'/','navigate');
   const w5=load(()=>wait(100).then(()=>res('server down',null,503)),{[ORIGIN+'/app.js']:res('cached')});const c=drive(w5,'/app.js');await wait(3700);
   L.say(a.settled&&a.v.body==='cached lessons'&&a.ms>=2900&&b.settled&&b.v.body==='cached page'&&b.ms>=2900,'TC-SP4A-7 lessons.js and opening the page have the same wait ('+said(a)+'; '+said(b)+')',{a:a.ms,b:b.ms});
   L.say(c.settled&&c.v.status===503&&c.ms<=600,'TC-SP4A-7 an error answer is passed on at once, as before ('+(c.settled?c.v.status:'-')+' at '+c.ms+' ms)',{ms:c.ms});}
  {const w=load(()=>wait(100).then(()=>res('the same file again',wait(9000),200,'W/"b1"')),{[ORIGIN+'/app.js']:res('cached',null,200,'"b1"')});const o=drive(w,'/app.js');
   const w2=load(()=>wait(100).then(()=>res('fresh',wait(500),200,'"b2"')),{[ORIGIN+'/app.js']:res('cached',null,200,'"b1"')});const o2=drive(w2,'/app.js');
   const w3=load(()=>wait(100).then(()=>res('fresh',wait(500))),{[ORIGIN+'/app.js']:res('cached')});const o3=drive(w3,'/app.js');await wait(1300);
   L.say(o.settled&&o.v&&o.v.body==='cached'&&o.ms<=600&&w.puts.length===0,'TC-SP4A-9 nothing new (the same ETag): the cached copy is served at the network\'s answer and nothing is stored again ('+said(o)+', stored '+w.puts.length+')',{ms:o.ms,body:o.v&&o.v.body,puts:w.puts});
   const app=(w)=>w.puts.filter(u=>/\/app\.js$/.test(u)).length;   // RE-KEYED HM15 (batch 18): a new app.js has the legal pages kept again behind it (gate 490), so only its own copy is counted
   L.say(o2.settled&&o2.v.body==='fresh'&&app(w2)===1&&o3.settled&&o3.v.body==='fresh'&&app(w3)===1,'TC-SP4A-9 another ETag is a new file, and so is an answer with none ('+said(o2)+'; '+said(o3)+')',{b2:o2.ms,none:o3.ms});}
  {let asked=0;const w=load(()=>{asked++;return wait(100).then(()=>res('fresh'));},{[ORIGIN+'/icon-192.png']:res('cached icon')});const o=drive(w,'/icon-192.png');await wait(300);
   L.say(o.settled&&o.v.body==='cached icon'&&o.ms<=200&&asked===0,'TC-SP4A-8 a file outside app code is still served from the cache at once, with no request ('+said(o)+', asked '+asked+')',{ms:o.ms,asked});}
  {const w=load(()=>wait(100).then(()=>res('fresh',wait(400))),{[ORIGIN+'/app.js']:res('cached')},{unreadable:true});const o=drive(w,'/app.js');await wait(800);
   L.say(o.settled&&o.v&&o.v.body==='fresh'&&o.ms<=600,'TC-SP4A-10 a cache that cannot be read is no cached copy: the network answer is served ('+said(o)+')',{ms:o.ms,body:o.v&&o.v.body});}
  L.done();
})().catch(e=>{L.say(false,'harness threw: '+String(e&&e.stack||e).slice(0,300));L.done();});
