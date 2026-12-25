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
//  TC-WB12s behind the worker before this one: the app is kept as a set after the install, its four old copies are gone and the engine is still there; and [the final read's SS1, B43] the pages of text and the great
//           games it had kept are gone too, whatever address they stood under, are asked for again in the same opening, and until they are in a page with no connection says that it needs one: with no
//           connection the new app showed the old privacy page for as long as this build was the newest.
//  [batch 18, B29, 24 Dec 2026; the orchestrator's finding in a real Chromium: opened again in the same tab within ten minutes, the page of a later build came with the app.js of the one before, because GitHub's
//  max-age=600 went out with the kept files and the browser took app.js from its own memory without asking the worker. Node has no such memory, so these lines read the words the files go out with.]
//  TC-WB12t the page, app.js and lessons.js, and the great games, say no-cache as they are handed out while their ten minutes last, whichever way they came: nothing new, a new build, a slow line, no connection,
//           no room to store them, nothing kept, a store that cannot be read; at each of the page's addresses. Their bytes, kind and ETag are the ones they came with.
//  TC-WB12u once their ten minutes are over they go out as they are kept, the store's own answer and none the worker made: only for that has Chromium the compiled app at hand. A phone whose clock is behind, and a file
//           with no Date, still get no-cache; a host that allows no keeping by itself is left alone. (The fault itself in a real Chromium: claude/agents/wb15/the-browsers-own-memory.js, part of no suite.)
//  TC-WB12v (must not) nothing else is touched: an icon and the engine, a part of a file, an error, and an answer that hides what it is go out as they came.
//  TC-WB12w a file that is still coming in is handed on at its first byte, not read first.
//  TC-WB12x a browser that refuses an answer made around a stream, or takes the stream for a text, still gets the app, whole and as it is kept; and where the host sends the page on, it keeps no copy a browser would
//           not open: the app then comes from the network, without the worker.
//  TC-WB12y [the final read's SS5, B43] a phone whose clock was a day, or two years, ahead when a build was stored, or a year behind, gets the next builds like any other, each at the opening after it came, and
//           downloads nothing when nothing is new; one that is stuck so already comes free with the landing that brings this worker.
//  TC-WB12aa [test 28's find, B35] a network that answers every address with a page of its own, and says 200, puts it under no file's name: not the app's, not the engine's, not the photo reader's; and a phone that
//           had kept such a page gets the file in its place. What is kept outside the set was never asked for again, so one such answer took the reader away for good.
//  TC-WB1r  [the final read's SS4, B43] a phone that has opened the app before gets the manifest, which is the name it takes for its Home Screen, and the small icons of a new build behind it, asked for once; with nothing new they are not asked for.
// CONTROL-RECORD: 54d9a51 2026-11-14 total=7 red=2 scope=env:CT_SW=sw.js@21494ed how=[sha re-pointed from c95453c, the tree the run used, at which the gate did not exist: 54d9a51 is the commit that added this gate, its L.say lines are identical to today's, and sw.js is byte-identical between c95453c and 54d9a51 (only chess.jsx differs, by cfbae1a). Scope repaired #550 test-system helper B: written 'env:CT_SW=<sw.js at 21494ed>', with spaces, which made the line unparsable] #550 helper B: sw.js before ERR-09 (21494ed, no fallback timer) - TC-R222o2 (no FRESH_WAIT_MS) and TC-R222p (never served while the network hangs, still waiting at 3700 ms) red; the denominator, q, r, s and t green. On the tree's sw.js 7 of 7 green
// CONTROL-RECORD: 40320e5e 2026-12-23 total=19 red=4 scope=env:CT_SW=sw.js@2bb84a08 how=SP4 part A (#557, seat B12): sw.js as it shipped before the change (md5 1442fa6f3b6f), whose 3 s ends at the network's first byte - TC-SP4A-1 (the late file waited for), TC-SP4A-4 (half a file handed on), TC-SP4A-7 (the same for lessons.js and the page) and TC-SP4A-9 (an unchanged file not told apart). Re-run: CT_SW=<git show 2bb84a08:sw.js> node gates/regress/161-sw-slow-line-serves-cache.js. The other new lines pass there and are held by the breaks in gates/pairs/jobs/spd-04-code-split-the-app-bundle-2026-12-15--sw-whole-file.json
// CONTROL-RECORD: ed82a4a7 2026-12-24 total=29 red=18 scope=env:CT_SW=sw.js@b60a8ba4 how=WB12, the one set (#557, seat B12): the worker before it (md5 d71601ff37a1), which decides the page, app.js and lessons.js each for itself - all six TC-WB12p (ABB, BAB and BBA: every mix, named), both TC-WB12q, both TC-WB12r, TC-WB12s, and the lines re-keyed to whole openings: TC-R222p and q, TC-SP4A-1, 2, 4, 7 and 9. Re-run: CT_SW=<git show b60a8ba4:sw.js> node gates/regress/161-sw-slow-line-serves-cache.js. Line by line the breaks are in gates/pairs/jobs/the-app-works-offline-and-says-what-needs-a-connection-2026-12-23--one-set.json and spd-04-code-split-the-app-bundle-2026-12-15--sw-whole-file.json
// CONTROL-RECORD: a94dc547 2026-12-24 total=37 red=4 scope=env:CT_SW=sw.js@f860d414 how=the browser's own memory (#557, seat B29): the worker before (git show f860d414:sw.js), which hands the kept files out with GitHub's max-age=600 - TC-WB12t (ten ways, all of them), TC-WB12u (at nine minutes, a clock behind, no Date), TC-WB12w, and TC-WB12x (it keeps the words [object ReadableStream] for a page the host sent on); the other 33 green. The four breaks beside it: no word changed 3 red, no-cache for ever 1 red (TC-WB12u, nothing made anew), a file read first 2 red (TC-WB12w, TC-SP4A-5), no guard around the stream 1 red (TC-WB12x)
// CONTROL-RECORD: 861bb5b2 2026-12-24 total=48 red=3 scope=env:CT_SW=sw.js@aa5d623d how=a page is not a file (#557, seat B35): the worker before (git show aa5d623d:sw.js), which keeps a network's own page under the name of the photo reader, the engine and the app's files - the three lines of TC-WB12aa red alone; the tree's own 48 of 48
'use strict';
const path=require('path');const L=require('../lib.js');const {worker,file,wait,abs,sentOn}=require('../drive/worker');
const SW=process.env.CT_SW||path.join(__dirname,'..','..','sw.js');
const NAME={'./':'page','./index.html':'page','./app.js':'app','./lessons.js':'lessons'};
// what a server with build v says; o[name] changes one file's answer (at, end, cut, status, etag)
const site=(v,o)=>(a)=>{const n=NAME[a.replace(/\?.*/,'')]||a;return file(n+' '+v,Object.assign({etag:'"'+n+v+'"'},o&&(o[n]||(NAME[a.replace(/\?.*/,'')]&&o.all))));};
const J=JSON.stringify,never=()=>new Promise(()=>{});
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
  const go=[];const quiet=()=>wait(1200);   // a line that measures a tenth of a second starts when the crowd of the beginning is through: beside three other runs that crowd alone took 0.3 to 0.8 s (B35, 24 Dec 2026: 3 of 6 runs red)
  const test=(f)=>go.push(f().catch(e=>L.say(false,'a line threw: '+String(e&&e.stack||e).slice(0,300))));   // side by side: most of the time here is waiting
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
  test(async()=>{await quiet();const w=worker(SW,site('B',{all:{at:100,end:2100}}));const r=await w.ask('./'),a=await w.ask('./app.js','no-cors');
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
  test(async()=>{await quiet();const w=await (async()=>{const x=worker(SW,site('A'),{unreadable:false});return x;})();const u=worker(SW,site('B',{all:{at:100}}),{unreadable:true});const o=await opening(u);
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
    L.say(o.set==='BBB'&&!v5.some(a=>['./','./index.html','./app.js','./lessons.js'].includes(a))&&w.read('./stockfish-18-lite-single.wasm')==='./stockfish-18-lite-single.wasm A','TC-WB12s behind the worker before this one: the app is kept as a set ('+o.set+' with no network), its old copies are gone, and the engine is still there',{o,v5});});
  // RE-KEYED by SS1 (B43): the line above read that ./terms.html of the worker before was still there. That was the fault
  test(async()=>{const O='chess-trainer-v5',OLD=['./','./index.html','./app.js','./lessons.js','./?g=ABCDE','./stockfish-18-lite-single.js','./stockfish-18-lite-single.wasm','./privacy.html','./privacy.html?from=menu','./terms.html','./great-games.js','./icon-192.png'],PAGES=['./privacy.html','./terms.html','./support.html','./delete-account.html','./licenses.html','./refund.html'];
    const start=async()=>{const w=worker(SW,site('B')),m=new Map();for(const a of OLD)m.set(abs(a),{s:200,h:[],b:new TextEncoder().encode((NAME[a]||a)+' A').buffer});w.names.set(O,m);await w.install();return w;},old=(w)=>w.kept(O).filter(a=>/ A$/.test(w.read(a,O)||'')&&!/stockfish|icon/.test(a));
    const w=await start();w.asked.length=0;let hold=()=>{};w.net((a)=>new Promise(r=>{const h=hold;hold=()=>{h();r(site('B')(a));};}));const t0=Date.now();await w.activate();const ms=Date.now()-t0;await wait(30);const at=old(w),asked=w.asked.slice();
    w.net(()=>{throw new TypeError('Failed to fetch');});const p=await w.ask('./privacy.html');hold();await wait(60);const pages=[];for(const a of PAGES)pages.push(a+' '+((await w.ask(a)).t||'').slice(-1));const g=await w.ask('./great-games.js','no-cors');
    L.say(at.length===0&&ms<200,'TC-WB12s what it kept of the pages and the great games, under whatever address, is gone with it (still there: '+(at.join(', ')||'none')+'), and nothing waits for the new ones (it takes over in '+ms+' ms)',{at,ms});
    L.say(PAGES.concat('./great-games.js').every(a=>asked.filter(x=>x===a).length===1)&&!asked.some(a=>/stockfish/.test(a)),'TC-WB12s they are asked for again in the same opening, once each, and the engine is not ('+asked.join(', ')+')',asked);
    L.say(p.status===503&&/No connection/.test(p.t)&&!/ A$/.test(p.t),'TC-WB12s before they are in, the privacy page with no connection says that it needs one, and is not the old one ('+p.status+', "'+p.t.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(-60)+'")',p.t.slice(0,80));
    L.say(pages.every(x=>/ B$/.test(x))&&/ B$/.test(g.t),'TC-WB12s and once they are in, with no connection each is the new one ('+pages.join(', ')+'; the great games '+(g.t||'none').slice(-1)+')',{pages,g:g.t});});
  test(async()=>{const out=[];for(const [how,ahead] of [['right',0],['a day ahead',86400e3],['two years ahead',730*86400e3],['a year behind',-365*86400e3]]){const a=worker(SW,site('A'),{ahead});await a.install();await a.activate();await opening(a);await a.rest();
      const w=worker(SW,site('B')),l=(r)=>(r.t||'-').slice(-1);for(const [k,v] of a.names)w.names.set(k,v);const got=[];let loads=0;for(const v of ['B','B','C','C','D']){let n=0;w.net((x)=>{const f=site(v)(x);return f.then(r=>{if(x==='./app.js'){const b=r.body;r.clone=()=>{n=1;return Response.prototype.clone.call(r);};void b;}return r;});});const o=await opening(w);await w.rest();got.push(l(o.p)+l(o.b)+l(o.l));loads+=n;if(got.length%2)w.sleep();}out.push({how,got:got.join(' '),loads});}
    const free=[];for(const ahead of [86400e3,730*86400e3]){const a=worker(SW,site('A'),{ahead});await a.install();await a.activate();await opening(a);await a.rest();const w=worker(SW,site('B'));for(const [k,v] of a.names)w.names.set(k,v);await w.install();await w.activate();const o=await opening(w);await w.rest();free.push(o.set+', '+whole(w));}
    L.say(free.every(x=>x==='BBB, B'),'TC-WB12y a phone that is stuck like that already comes free with the landing that brings this worker: its first opening after it is the new build, and only that is kept ('+free.join('; ')+')',free);
    L.say(out.length===4&&out.every(x=>x.got==='BBB BBB CCC CCC DDD'&&x.loads===3),'TC-WB12y whatever the phone\'s clock said when a build was stored, the next builds come at the opening after they are there, and app.js is taken three times for three builds ('+out.map(x=>x.how+': '+x.got+', '+x.loads+' times').join('; ')+')',out);});
  test(async()=>{const L1=['./privacy.html','./terms.html','./great-games.js','./manifest.webmanifest'],LAST=(w)=>L1.map(a=>(w.read(a,'chess-trainer-v5')||'-').slice(-1)).join(''),SETS3=['./index.html','./app.js','./lessons.js'];
    const go=async(good)=>{const w=await first(),seen=[];w.net((a)=>good.includes(a)?site('B',{all:{at:20,end:60}})(a):Promise.reject(new TypeError('Failed to fetch')));await opening(w);await w.rest();seen.push(LAST(w));return {w,seen};};
    const {w,seen}=await go(SETS3);const o1=await opening(w);await w.rest();seen.push(o1.set+' '+LAST(w));w.net(()=>{throw new TypeError('Failed to fetch');});for(let i=0;i<6;i++){await opening(w);await w.rest();}w.sleep();w.net(site('B',{all:{at:20,end:60}}));const o2=await opening(w);await w.rest();seen.push(o2.set+' '+LAST(w));w.asked.length=0;await opening(w);await w.rest();const more=w.asked.filter(a=>L1.includes(a));
    const {w:x}=await go(SETS3);const n=[];for(let i=0;i<7;i++){x.asked.length=0;await opening(x);await x.rest();n.push(x.asked.filter(a=>a==='./privacy.html').length);}
    L.say(seen.join(' | ')==='AAAA | BBB AAAA | BBB BBBB'&&!more.length&&n.join('')==='1111000','TC-WB12s the line went while the pages, the great games and the name came in behind a new build: the next openings ask for them again until they are in, also after six with no connection ('+seen.join(' | ')+'), then no more ('+(more.join(', ')||'none')+'); and where they never come, five openings ask in all ('+n.join(' ')+' behind the first)',{seen,more,n});});
  // SS4 (batch 18, the final read; B43)
  test(async()=>{const w=await first(),N=(/const ASSETS = \[([^\]]+)\]/.exec(require('fs').readFileSync(SW,'utf8'))||['',''])[1].split(',').map(x=>x.replace(/'/g,'').trim()).filter(Boolean),all=(c)=>c.repeat(N.length),say=async()=>{const o=[];for(const a of N)o.push(((await w.ask(a,'no-cors')).t||'-').slice(-1));return o.join('');},was=await say();
    w.asked.length=0;w.net(site('B',{all:{at:50,end:200}}));await opening(w);await w.rest();const n=N.map(a=>w.asked.filter(x=>x===a).length).join('');w.net(()=>{throw new TypeError('Failed to fetch');});w.sleep();const now=await say();
    const u=await first();u.asked.length=0;await opening(u);await u.rest();const same=N.filter(a=>u.asked.includes(a));
    L.say(N.length>=3&&N.includes('./manifest.webmanifest')&&was===all('A')&&now===all('B')&&n===all('1')&&!same.length,'TC-WB1r a phone that has opened the app before takes the name for its Home Screen and the small icons from the new build ('+N.join(', ')+'), asked for once each behind it ('+was+' before, '+now+' after one opening), and with nothing new they are not asked for ('+(same.join(', ')||'none')+')',{was,now,n,same});});
  // which words the files go out with. t: what the app is handed for one opening and what it asks for later; age: seconds since the file's Date
  const LATER='./great-games.js',ways=(l)=>l.map(([n,r])=>n+' '+(r.cc||'nothing')).join(', '),same=(r,n,v)=>r.t===n+' '+v&&r.status===200&&r.ct==='text/plain'&&(!r.tag||r.tag==='"'+n+v+'"');
  const kept=async(age,o)=>{const w=worker(SW,site('A',{all:Object.assign({age},o),[LATER]:Object.assign({age},o)}));await w.install();await w.activate();await w.keep();await w.rest();w.asked.length=0;return w;};
  const none=()=>{throw new TypeError('Failed to fetch');};
  test(async()=>{const rows=[],row=async(how,w,v,a)=>{const o=await opening(w,a),g=await w.ask(LATER,'no-cors');rows.push([how,[['page',o.p],['app',o.b],['lessons',o.l]].concat(g.type==='failed'||g.type==='error'?[]:[[LATER,g]]),v]);return w;};
    const slow=(async()=>{const w=await kept(0);w.net(site('B',{all:{at:100},app:{at:100,end:4500},[LATER]:{}}));await row('a slow line',w,'A');})();
    {const w=await kept(0);w.net((a)=>file('again',{at:20,etag:'"'+(NAME[a.replace(/\?.*/,'')]||a)+'A"'}));await row('nothing new',w,'A');await row('nothing new, by ./index.html',w,'A','./index.html');await row('nothing new, by an invite',w,'A','./?g=ABCDE');}
    {const w=await kept(0);w.net(site('B',{all:{at:20}}));await row('a new build',w,'B');}
    {const w=await kept(0);w.net(none);await row('no connection',w,'A');w.sleep();await row('no connection, the worker started anew',w,'A');}
    {const opt={full:false},w=worker(SW,site('A'),opt);await w.install();await w.activate();opt.full=true;w.net(site('B'));await row('no room',w,'B');}
    await row('nothing kept',worker(SW,site('B')),'B');await row('a store that cannot be read',worker(SW,site('B'),{unreadable:true}),'B');await slow;
    const bad=rows.filter(([,l,v])=>l.length<3||l.some(([n,r])=>r.cc!=='no-cache')),off=rows.flatMap(([how,l,v])=>l.filter(([n,r])=>!same(r,n,r.t.slice(-1))||(n!==LATER&&r.t.slice(-1)!==v)).map(([n,r])=>how+': '+n+' '+J(r)));
    L.say(rows.length===10&&!bad.length,'TC-WB12t just downloaded, every file of the set says no-cache as it is handed out, and so do the great games: '+rows.length+' ways, '+rows.reduce((n,[,l])=>n+l.length,0)+' files'+(bad.length?' - not: '+bad.map(([how,l])=>how+' ('+ways(l)+')').join('; '):''),bad.map(b=>b[0]));
    L.say(rows.length===10&&!off.length,'TC-WB12t and nothing else about them has changed: their bytes, their kind and their ETag are the ones they came with'+(off.length?' - not: '+off.slice(0,3).join('; '):''),off.slice(0,5));});
  test(async()=>{const read=async(age,o)=>{const w=await kept(age,o);w.net(none);const x=await opening(w),g=await w.ask(LATER,'no-cors');return [['page',x.p],['app',x.b],['lessons',x.l],[LATER,g]];},is=(l,cc,made)=>l.every(([n,r])=>r.cc===cc&&r.made===made&&same(r,n,'A'));
    const a9=await read(540),a11=await read(660),day=await read(86400),ahead=await read(-3600),undated=await read(null),host=await read(0,{cc:'public, max-age=0, must-revalidate',age:5}),own=await read(0,{cc:'no-cache'}),bare=await read(null,{cc:'public, max-age=0, must-revalidate'});
    L.say(is(a11,'max-age=600',false)&&is(day,'max-age=600',false),'TC-WB12u downloaded eleven minutes or a day ago, the files go out as they are kept, and the worker makes no answer of its own for any of them (at eleven minutes: '+ways(a11)+'; made: '+a11.filter(([,r])=>r.made).length+')',[a11,day]);
    L.say(is(a9,'no-cache',true)&&is(ahead,'no-cache',true)&&is(undated,'no-cache',true),'TC-WB12u at nine minutes, on a phone whose clock is an hour behind, and with no Date they still say no-cache ('+ways(a9)+'; '+ways(ahead)+'; '+ways(undated)+')',[a9,ahead,undated]);
    L.say(is(host,'public, max-age=0, must-revalidate',false)&&is(bare,'public, max-age=0, must-revalidate',false)&&is(own,'no-cache',false),'TC-WB12u where the host itself allows no keeping they go out as they are, with a Date or without ('+ways(host)+')',[host,bare,own]);});
  test(async()=>{const w=await kept(0);w.net(none);const files=[];for(const a of ['./icon-192.png','./stockfish-18-lite-single.wasm','./manifest.webmanifest'])files.push([a,await w.ask(a,'no-cors')]);
    const odd=(r,o)=>{for(const k in o)Object.defineProperty(r,k,{value:o[k]});return r;},answers=[['a part of a file (206)',()=>file('pag',{status:206}),(r)=>r.status===206&&r.t==='pag'&&r.cc==='max-age=600'],['an error (503)',()=>file('no',{status:503}),(r)=>r.status===503&&r.cc==='max-age=600'],['an answer that hides what it is',()=>odd(new Response(null),{type:'opaque',status:0}),(r)=>r.type==='opaque'&&r.status===0],['one the host sends on',()=>odd(new Response(null),{type:'opaqueredirect',status:0,to:'/x'}),(r)=>r.type==='opaqueredirect'&&r.to==='/x']];
    const wrong=files.filter(([,r])=>r.made||r.cc!=='max-age=600').map(([a,r])=>a+' '+r.cc);for(const [n,f,ok] of answers)for(const [a,mode] of [['./','navigate'],['./app.js','no-cors']]){const r=await worker(SW,f).ask(a,mode);if(!ok(r)||r.made)wrong.push(n+' for '+a+' '+J(r));}
    L.say(!wrong.length,'TC-WB12v (must not) nothing else is touched: '+files.length+' files outside the set, and '+answers.map(x=>x[0]).join(', ')+', go out as they came'+(wrong.length?' - not: '+wrong.slice(0,3).join('; '):''),wrong);});
  test(async()=>{await quiet();const w=worker(SW,site('B',{all:{at:50,end:2000}})),r=await w.ask('./'),a=await w.ask('./app.js','no-cors');L.say(r.cc==='no-cache'&&a.cc==='no-cache'&&r.ms<=600&&a.ms<=600&&same(r,'page','B')&&same(a,'app','B'),'TC-WB12w files that need 2 s to come in are handed on at their first byte (the page at '+r.ms+' ms, app.js at '+a.ms+' ms), with no-cache and whole',{r,a});});
  test(async()=>{const bad=[],seen=[];for(const stream of ['refuses','text']){const opt={stream},w=worker(SW,site('A'),opt);await w.install();await w.activate();await w.keep();await w.rest();const rows=[['kept',await opening(w),'A']];w.net(site('B',{all:{at:20}}));rows.push(['a new build',await opening(w),'B']);w.net(none);rows.push(['no connection',await opening(w),'B']);rows.push(['nothing kept',await opening(worker(SW,site('B'),opt)),'B']);
      for(const [how,o,v] of rows)for(const [n,r] of [['page',o.p],['app',o.b],['lessons',o.l]]){seen.push(n);if(!same(r,n,v)||r.cc!=='max-age=600')bad.push(stream+', '+how+': '+n+' '+J(r));}
      const s=worker(SW,(a)=>file('page A').then(sentOn),opt),i=await s.install().then(()=>'installed',()=>'not installed');if(i!=='not installed'||s.kept('app-set-').length)bad.push(stream+', a host that sends on: '+i+', kept '+s.kept('app-set-').join(' '));}
    L.say(seen.length===24&&!bad.length,'TC-WB12x a browser that refuses an answer made around a stream, or takes the stream for a text, still gets the app, whole and as it is kept ('+seen.length+' files); and it keeps no copy of a page the host sent on'+(bad.length?' - not: '+bad.slice(0,3).join('; '):''),bad.slice(0,6));});
  // TC-WB12aa: the network answers every address with a page of its own, and says 200 all the same
  test(async()=>{await quiet();const PG='<!DOCTYPE html><title>Sign in to this network</title>',page=async()=>{const r=await file(PG);r.headers.set('content-type','text/html; charset=utf-8');return r;},R='./board-reader-1.js',EN='./stockfish-18-lite-single.wasm';
    const f=worker(SW,page),i=await f.install().then(()=>'installed',()=>'not installed'),w=await first();w.net(page);const o=await opening(w),r1=await w.ask(R,'no-cors');await w.keep();await w.rest();const kept=[R,EN,'./app.js','./lessons.js'].map(a=>[a,w.read(a)]);
    L.say(i==='not installed'&&!f.kept('app-set-').length&&o.set==='AAA'&&r1.t===PG&&kept.every(([a,t])=>a===R?t===null:/ A$/.test(t||'')),'TC-WB12aa a network that answers every address with a page of its own puts it under no file\'s name: a first visit keeps no app of it, a phone that has the app opens it ('+o.set+'), and the photo reader\'s file is handed on as it came and not kept',{i,kept,set:o.set,r:r1.t.slice(0,30)});
    w.net(site('B'));const n=await opening(w),r2=await w.ask(R,'no-cors'),asked=w.asked.filter(a=>a===R).length,r3=await w.ask(R,'no-cors');
    L.say(n.set==='BBB'&&r2.t===R+' B'&&r3.t===R+' B'&&w.asked.filter(a=>a===R).length===asked,'TC-WB12aa on a good line again the new build is there ('+n.set+') and so is the reader, asked for once more and then kept',{n:n.set,r2:r2.t,r3:r3.t,asked});
    const v=await first(),box=v.names.get([...v.names.keys()].find(k=>!k.startsWith('app-set-')));for(const a of [R,EN])box.set(abs(a),{s:200,h:[['content-type','text/html']],b:new TextEncoder().encode(PG).buffer});await v.keep();await v.rest();const e=v.read(EN),q=await v.ask(R,'no-cors');await v.rest();
    L.say(e===EN+' A'&&q.t===R+' A'&&v.read(R)===R+' A','TC-WB12aa a phone that kept such a page before today gets the engine and the reader in its place ("'+String(e).slice(0,40)+'", "'+q.t.slice(0,40)+'")',{e,q:q.t});});
  await Promise.all(go);
},'161-sw-slow-line-serves-cache');
