// gates/regress/161-sw-slow-line-serves-cache.js - ON A SLOW LINE THE SERVICE WORKER SERVES THE CACHED APP AFTER 3 s. TC-R222o..t, US-R154;
// TC-SP4A-1..10 (#557): the 3 s counts the WHOLE FILE.
//
// WHY [#550 helper B; jobs/errors-offline-check-2026-11-12, whatIsLeft "ERR-09 has no gate"]. ERR-09 (bcc4eff): on a slow line a returning
// player waited the whole 9 s download of app.js with a copy in the cache. sw.js now still asks the network first, but serves the cached copy
// if the network has not answered in FRESH_WAIT_MS (3000), and lets the network refresh the cache behind it. Nothing gated that.
// #557 SP4 part A (jobs/spd-04-code-split-the-app-bundle-2026-12-15; claude/agents/SP4-split-design-557.md section 10): the wait ended at the
// network's FIRST BYTE, so a line that answered at once and then took ten seconds over app.js was still waited for in full - and this gate could
// not see it, because its network either answered whole or never answered. The stand-in network now answers at one time and FINISHES at another.
// #557 WB12 (batch 18, B12; the lead's order of 23 Dec 2026, on the landing: "a new page with the old app, or the reverse, must open everything or not happen at all"): the page, app.js
// and lessons.js were each decided for themselves, so on a slow line the new one of one file could stand beside the old one of another. They are one set now (sw.js, THE APP IS ONE
// SET), decided once, when the app is opened. RE-KEYED with it: every line drives a whole opening - the page, then the two files it asks for - and reads which build each of them is.
// HOW: no browser. sw.js is run in a node vm (gates/drive/worker.js: its caches in memory, a network that answers at one time and is in whole at another), because a headless
// browser's service worker sits under the harness's network block, and its timing would be the machine's. CT_SW=<path> runs it against another copy of sw.js (the control).
// "A" is the build kept, "B" the one the server has.
// WHAT IT ASSERTS:
//  TC-R222o DENOMINATOR sw.js loads and registers a fetch listener; TC-R222o2 its FRESH_WAIT_MS is 3000.
//  TC-R222p a network that never answers: the kept page at about 3 s (2.9 to 3.6), and the app and the lessons of the same build at once after it - one wait, not three.
//  TC-R222q a network that answers in 100 ms: the new build, all three, at about 0.1 s, and it is the one kept from then on.
//  TC-R222r a network that fails at once: the kept build, all three, at once.
//  TC-R222s a network that never answers and nothing kept: nothing is served at 3.6 s (no empty answer); the network's late answer is served when it comes.
//  TC-R222t a cross-origin request (Firestore) is not touched: respondWith is not called.
//  TC-SP4A-1 the network answers in 100 ms and app.js is in at 4.5 s: the kept build at about 3 s.
//  TC-SP4A-2 that late build is kept when it is in and not before, and the next opening gets it at once.
//  TC-SP4A-3 app.js is in at 1.2 s: the new build, by about 1.2 s - the wait is not a fixed 3 s.
//  TC-SP4A-4 app.js breaks off at 600 ms: the kept build is served then, not half a file, and nothing of the new one stays.
//  TC-SP4A-5 nothing kept: the network's answer is passed on at its first byte (0.1 s), as it comes, even when it finishes late.
//  TC-SP4A-6 the new build comes in time and the phone has no room to store it: it is served all the same, all three.
//  TC-SP4A-7 an error answer (503) for one of the three: the kept build at once. [Changed by WB12: the error itself was passed on, and the app did not open.]
//  TC-SP4A-8 a file outside app code (an icon) is served from the cache at once, with no request.
//  TC-SP4A-9 nothing new - the answers carry the kept files' ETags (a W/ in front is the same tag): the kept build at that answer (0.1 s), however long the files would take, nothing stored
//            again; one file with another tag is a new set, and so are answers with no tag.
//  TC-SP4A-10 a cache that cannot be read (the phone's storage fails) counts as nothing kept: the network's answer is served, not an error.
//  TC-WB12p THE MIX: with any one of the three late (in at 4.5 s, or not answering before then), the opening gets three files of one build, and the next opening three of the other.
//  TC-WB12q the worker is stopped after the page went out, and the new build is whole by then: the lessons asked for afterwards are still the page's own. And the same with the worker
//           awake, which is every opening on a slow line: the app asks for its lessons after Home is drawn, and the new build may be whole by then. Both lines first read that it is.
//  TC-WB12r a set that never came whole is not handed out and is cleared away; two openings at once ask the server once and get one build each.
//  TC-WB12s behind the worker before this one: the app is kept as a set after the install, its four old copies are gone, and the engine and the pages of text are still there.
// CONTROL-RECORD: 54d9a51 2026-11-14 total=7 red=2 scope=env:CT_SW=sw.js@21494ed how=[sha re-pointed from c95453c, the tree the run used, at which the gate did not exist: 54d9a51 is the commit that added this gate, its L.say lines are identical to today's, and sw.js is byte-identical between c95453c and 54d9a51 (only chess.jsx differs, by cfbae1a). Scope repaired #550 test-system helper B: written 'env:CT_SW=<sw.js at 21494ed>', with spaces, which made the line unparsable] #550 helper B: sw.js before ERR-09 (21494ed, no fallback timer) - TC-R222o2 (no FRESH_WAIT_MS) and TC-R222p (never served while the network hangs, still waiting at 3700 ms) red; the denominator, q, r, s and t green. On the tree's sw.js 7 of 7 green
// CONTROL-RECORD: 40320e5e 2026-12-23 total=19 red=4 scope=env:CT_SW=sw.js@2bb84a08 how=SP4 part A (#557, seat B12): sw.js as it shipped before the change (md5 1442fa6f3b6f), whose 3 s ends at the network's first byte - TC-SP4A-1 (the late file waited for), TC-SP4A-4 (half a file handed on), TC-SP4A-7 (the same for lessons.js and the page) and TC-SP4A-9 (an unchanged file not told apart). Re-run: CT_SW=<git show 2bb84a08:sw.js> node gates/regress/161-sw-slow-line-serves-cache.js. The other new lines pass there and are held by the breaks in gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--sw-whole-file.json
// CONTROL-RECORD: ed82a4a7 2026-12-24 total=29 red=18 scope=env:CT_SW=sw.js@b60a8ba4 how=WB12, the one set (#557, seat B12): the worker before it (md5 d71601ff37a1), which decides the page, app.js and lessons.js each for itself - all six TC-WB12p (ABB, BAB and BBA: every mix, named), both TC-WB12q, both TC-WB12r, TC-WB12s, and the lines re-keyed to whole openings: TC-R222p and q, TC-SP4A-1, 2, 4, 7 and 9. Re-run: CT_SW=<git show b60a8ba4:sw.js> node gates/regress/161-sw-slow-line-serves-cache.js. Line by line the breaks are in gates/pairs/jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23--one-set.json and spd-04-code-split-the-app-bundle-2026-12-15--sw-whole-file.json
'use strict';
const path=require('path');const L=require('../lib.js');const {worker,file,wait,abs}=require('../drive/worker');
const SW=process.env.CT_SW||path.join(__dirname,'..','..','sw.js');
const NAME={'./':'page','./index.html':'page','./app.js':'app','./lessons.js':'lessons'};
// what a server with build v says; o[name] changes one file's answer (at, end, cut, status, etag)
const site=(v,o)=>(a)=>{const n=NAME[a.replace(/\?.*/,'')]||a;return file(n+' '+v,Object.assign({etag:'"'+n+v+'"'},o&&(o[n]||(NAME[a.replace(/\?.*/,'')]&&o.all))));};
const never=()=>new Promise(()=>{});
const first=async(opt)=>{const w=worker(SW,site('A'),opt);await w.install();await w.activate();await w.keep();await w.rest();w.asked.length=0;return w;};
const of=(r)=>/^\w+ [AB]$/.test(r.t)?r.t.slice(-1):r.t?'['+r.t.slice(0,18)+']':'-';
// the app is opened: the page, then the two files the page asks for
const opening=async(w,a)=>{const p=await w.ask(a||'./');const [b,l]=await Promise.all([w.ask('./app.js','no-cors'),w.ask('./lessons.js','no-cors')]);return {p,b,l,set:of(p)+of(b)+of(l),after:Math.max(b.ms,l.ms)};};
// the builds kept whole, by the page in each set
const whole=(w)=>[...w.names].filter(([k,m])=>k.startsWith('app-set-')&&m.has(abs('./whole'))).map(([k])=>(w.read('./index.html',k)||'').slice(-1)).join(' ');
const said=(o)=>o.set+', the page at '+o.p.ms+' ms, the files '+o.after+' ms after it';
process.on('unhandledRejection',(e)=>L.note('a promise the worker left unhandled rejected: '+String(e&&e.message||e).slice(0,120)));
L.run(async()=>{
  L.note('sw.js under test: '+path.relative(process.cwd(),SW));
  const w0=worker(SW,never);
  L.say(w0.listens('fetch'),'TC-R222o DENOMINATOR sw.js loads and registers its fetch listener');
  L.say(w0.wait===3000,'TC-R222o2 FRESH_WAIT_MS is 3000 ('+w0.wait+')',{wait:w0.wait});
  if(!w0.listens('fetch'))return;
  const go=[];const test=(f)=>go.push(f().catch(e=>L.say(false,'a line threw: '+String(e&&e.stack||e).slice(0,300))));   // side by side: most of the time here is waiting
  test(async()=>{const w=await first();w.net(never);const o=await opening(w);
    L.say(o.set==='AAA'&&o.p.ms>=2900&&o.p.ms<=3600&&o.after<300,'TC-R222p a network that never answers: the kept build at about 3 s, one wait for all three ('+said(o)+')',o);});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100}}));const o=await opening(w);await w.rest();const k=['./index.html','./app.js','./lessons.js'].map(a=>w.read(a));
    L.say(o.set==='BBB'&&o.p.ms<600&&k.every(t=>/ B$/.test(t||'')),'TC-R222q a network that answers in 100 ms: the new build, and it is kept ('+said(o)+'; kept: '+k.join(', ')+')',{o,k});});
  test(async()=>{const w=await first();w.net(()=>{throw new TypeError('Failed to fetch');});const o=await opening(w);
    L.say(o.set==='AAA'&&o.p.ms<300,'TC-R222r a network that fails at once: the kept build at once ('+said(o)+')',o);});
  test(async()=>{let answer;const late=new Promise(r=>{answer=r;});const w=worker(SW,()=>late.then(()=>file('page B')));let r=null;const p=w.ask('./').then(x=>{r=x;});await wait(3600);const early=!!r;answer();await p;
    L.say(!early&&r.t==='page B','TC-R222s a never-answering network with nothing kept serves nothing at 3.6 s (no empty answer) and then the late network answer',{early,r});});
  test(async()=>{const r=await w0.ask('https://firestore.googleapis.com/x','cors');L.say(r.type==='left alone','TC-R222t a cross-origin request is left to the network (respondWith not called)',r);});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100},app:{at:100,end:4500}}));const o=await opening(w);
    L.say(o.set==='AAA'&&o.p.ms>=2900&&o.p.ms<=3600,'TC-SP4A-1 the network answers in 100 ms and app.js is in at 4.5 s: the kept build at about 3 s ('+said(o)+')',o);
    const early=whole(w);await w.rest();const later=whole(w);w.net(site('B',{all:{at:100,end:9000}}));const o2=await opening(w);
    L.say(early==='A'&&later==='A B'&&o2.set==='BBB'&&o2.p.ms<600,'TC-SP4A-2 the late build is kept when it is in and not before (whole at 3 s: '+(early||'none')+'; once it is in: '+(later||'none')+'), and the next opening gets it at once ('+said(o2)+')',{early,later,o2});});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100},app:{at:100,end:1200}}));const o=await opening(w);
    L.say(o.set==='BBB'&&o.p.ms<=1700,'TC-SP4A-3 app.js is in at 1.2 s: the new build, by the time it is in ('+said(o)+')',o);});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100},app:{at:100,end:600,cut:1}}));const o=await opening(w);await w.rest();const left=w.kept('').filter(a=>/ B$/.test(w.read(a)||''));
    L.say(o.set==='AAA'&&o.p.ms<=1200&&!left.length,'TC-SP4A-4 app.js breaks off at 600 ms: the kept build then, and nothing of the new one stays ('+said(o)+')',{o,left});});
  test(async()=>{const w=worker(SW,site('B',{all:{at:100,end:2100}}));const r=await w.ask('./'),a=await w.ask('./app.js','no-cors');
    L.say(r.t==='page B'&&r.ms<=600&&a.t==='app B'&&a.ms<=600,'TC-SP4A-5 nothing kept: the network answer is passed on at its first byte (the page at '+r.ms+' ms, app.js at '+a.ms+' ms)',{r,a});});
  test(async()=>{const opt={full:false},w=await first(opt);opt.full=true;w.net(site('B',{all:{at:100,end:400}}));const o=await opening(w);
    L.say(o.set==='BBB'&&o.p.ms<=1100,'TC-SP4A-6 the new build is in at 0.4 s and there is no room to store it: it is served all the same ('+said(o)+')',o);});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100},app:{at:100,status:503}}));const o=await opening(w);
    L.say(o.set==='AAA'&&o.p.ms<=600,'TC-SP4A-7 an error answer for app.js: the kept build at once ('+said(o)+')',o);});
  test(async()=>{const w=await first();const o=await w.ask('./icon-192.png','no-cors');L.say(o.t==='./icon-192.png A'&&o.ms<=200&&!w.asked.length,'TC-SP4A-8 a file outside app code is still served from the cache at once, with no request ('+o.ms+' ms, asked '+w.asked.length+')',o);});
  test(async()=>{const w=await first(),n=w.kept('').length;w.net((a)=>file('again',{at:100,end:9000,etag:'W/"'+(NAME[a]||a)+'A"'}));const o=await opening(w);
    L.say(o.set==='AAA'&&o.p.ms<=600&&w.kept('').length===n,'TC-SP4A-9 nothing new (the same ETags): the kept build at the network\'s answer and nothing is stored again ('+said(o)+')',{o,n,now:w.kept('').length});
    const w2=await first();w2.net((a)=>a==='./lessons.js'?file('lessons B',{at:100,end:500,etag:'"lessonsB"'}):file((NAME[a]||a)+' A',{at:100,end:9000,etag:'"'+(NAME[a]||a)+'A"'}));const o2=await opening(w2);
    const w3=await first();w3.net((a)=>file((NAME[a]||a)+' B',{at:100,end:500}));const o3=await opening(w3);
    L.say(o2.set==='AAB'&&o2.p.ms>=400&&o2.p.ms<=1100&&o3.set==='BBB'&&o3.p.ms<=1100,'TC-SP4A-9 one file with another ETag is a new set, and so are answers with no tag ('+said(o2)+'; '+said(o3)+')',{o2,o3});});
  test(async()=>{const w=await (async()=>{const x=worker(SW,site('A'),{unreadable:false});return x;})();const u=worker(SW,site('B',{all:{at:100}}),{unreadable:true});const o=await opening(u);
    L.say(o.set==='BBB'&&o.p.ms<=600,'TC-SP4A-10 a cache that cannot be read is nothing kept: the network answer is served ('+said(o)+')',o);});
  for(const n of ['page','app','lessons'])for(const [how,late] of [['is in at 4.5 s',{at:100,end:4500}],['does not answer for 4.5 s',{at:4500}]])test(async()=>{const w=await first();w.net(site('B',{all:{at:100},[n]:late}));const o=await opening(w);await w.rest();w.net(site('B',{all:{at:50}}));const o2=await opening(w);
    L.say(o.set==='AAA'&&o.p.ms<=3600&&o2.set==='BBB','TC-WB12p only the file of the '+n+' '+how+': three files of the kept build ('+said(o)+'), and at the next opening three of the new one ('+o2.set+')',{o,o2});});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100},app:{at:100,end:3600}}));const p=await w.ask('./');await wait(1200);const k=whole(w);w.sleep();const l=await w.ask('./lessons.js','no-cors'),b=await w.ask('./app.js','no-cors');
    L.say(k==='A B'&&of(p)+of(b)+of(l)==='AAA','TC-WB12q the worker is stopped once the page is out, and the new build is whole by then: what the page asks for is still its own ('+of(p)+of(b)+of(l)+'; whole by then: '+(k||'none')+')',{p,b,l,k});});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100},app:{at:100,end:3600}}));const p=await w.ask('./'),b=await w.ask('./app.js','no-cors');await wait(1200);const k=whole(w);const l=await w.ask('./lessons.js','no-cors');
    L.say(k==='A B'&&of(p)+of(b)+of(l)==='AAA','TC-WB12q the worker stays awake and the new build is whole before the lessons are asked for (the app asks for them after Home is drawn): they are still the page\'s own ('+of(p)+of(b)+of(l)+'; whole by then: '+(k||'none')+')',{p,b,l,k});});
  test(async()=>{const w=await first();w.names.set('app-set-999999999999999',new Map());const c={s:200,h:[['etag','"pageB"']],b:new TextEncoder().encode('page B').buffer};w.names.get('app-set-999999999999999').set('https://example.test/chess-trainer/index.html',c);w.net(()=>{throw new TypeError('Failed to fetch');});const o=await opening(w);await w.rest();
    L.say(o.set==='AAA'&&!w.names.has('app-set-999999999999999'),'TC-WB12r a set that never came whole is not handed out, and it is cleared away ('+said(o)+')',{o,names:[...w.names.keys()]});});
  test(async()=>{const w=await first();w.net(site('B',{all:{at:100,end:400}}));const [a,b]=await Promise.all([w.ask('./'),w.ask('./?g=ABCDE')]);const app=w.asked.filter(x=>x==='./app.js').length;const f=await w.ask('./app.js','no-cors');
    L.say(of(a)==='B'&&of(b)==='B'&&of(f)==='B'&&app===1,'TC-WB12r two openings at once ask the server once and get one build ('+of(a)+of(b)+of(f)+', app.js asked for '+app+' time)',{a,b,app});});
  test(async()=>{const w=worker(SW,site('B'));const O='chess-trainer-v5',m=new Map();for(const a of ['./','./index.html','./app.js','./lessons.js','./stockfish-18-lite-single.wasm','./terms.html'])m.set(new URL(a,'https://example.test/chess-trainer/').href,{s:200,h:[],b:new TextEncoder().encode((NAME[a]||a)+' A').buffer});w.names.set(O,m);
    await w.install();await w.activate();const v5=w.kept(O);w.net(()=>{throw new TypeError('Failed to fetch');});const o=await opening(w);
    L.say(o.set==='BBB'&&!v5.some(a=>['./','./index.html','./app.js','./lessons.js'].includes(a))&&w.read('./stockfish-18-lite-single.wasm')==='./stockfish-18-lite-single.wasm A'&&v5.includes('./terms.html'),'TC-WB12s behind the worker before this one: the app is kept as a set ('+o.set+' with no network), its old copies are gone, the engine and the pages are still there',{o,v5});});
  await Promise.all(go);
},'161-sw-slow-line-serves-cache');
