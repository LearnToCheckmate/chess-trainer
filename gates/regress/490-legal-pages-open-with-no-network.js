'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19) for the four links and the page that says there is no connection; 320x568 (se) for that page again, where its words are widest against the
//   screen. The legal pages' own layout is not this gate's.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, the worker itself (sw.js run in a vm by gates/drive/worker.js, the one stand-in gates 161 and 513 read it through too) at install, with a network, with none, and
//   behind a new build; in the browser the real worker, installed
//   and in control, the network off (Playwright's switch, which reaches the worker), the four links tapped in the Menu, an address the app does not know, and the app opened from there.
//   NEVER VISITS: Safari, the app added to a Home Screen (there a link opens in the phone's own browser view), a phone whose worker is still the one before this change, a legal page
//   half downloaded when the line breaks (gate 161 holds that rule for every page the worker serves).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; no engine is asked.
// gates/regress/490-legal-pages-open-with-no-network.js - HM15. TC-HM15a..i.
//
// WHY [batch 18, jobs/legal-links-open-with-no-network-2026-12-23; Kunal's answer B to question 267, Wed 23 Dec 2026, from the app audit's finding A7-08]: with no network Privacy, Terms,
// Refunds and Delete account each opened a second copy of the app at the page's address. The worker kept ten files and none of the four, and for any address it did not hold it handed back
// the app itself. The four pages are kept now, the app is handed back at its own address only, and any other page says there is no connection.
//  TC-HM15a after one visit the worker has kept the four pages beside the app, and every file its install asks for is in the repository (one missing file and nothing is kept at all).
//           [#557 WB12: the install keeps the app alone; the pages of text, five with WB3's support page, and the engine come behind it - gate 513 holds that part.]
//           [#557 WB12, THE ONE SET (sw.js, THE APP IS ONE SET; gate 161): the page, app.js and lessons.js are kept as a set of their own, the page once, as index.html. RE-KEYED with it:
//           the app beside the pages is those three and the engine ("./" is no copy of its own any more), the install's files are read from what it asks the server for (seven; its eighth
//           was that second copy of the page), and (e) below.]
//  TC-HM15b with no network each of the four addresses gives its own page, with its ending and without [WB15]; the app's own address gives the app, also with a query (?review=).
//  TC-HM15c with no network any other page says "No connection", with a way to try again and a way to the app; never the app itself.
//  TC-HM15d with nothing kept at all a page says so too, and a lost file that is not a page (lessons.js) fails as a file, not as a page of HTML.
//  TC-HM15e a new build has the four pages asked for again, and the kept copies are the new ones; with nothing new they are not asked for. [THE ONE SET: a new build is found when the
//           app is opened, by the three files of the set, where it was found when app.js was asked for. So the line drives a whole opening - the page, then the two files the page asks
//           for - which holds for either worker; that an opening asks for exactly those three is gate 161's.]
//  TC-HM15f with a network a legal page is the network's, and that copy is the one kept.
//  TC-HM15g in the browser, the network off: each of the four links in the Menu opens its page, by its title and its heading, and the app is not on it.
//  TC-HM15h in the browser, the network off: an address the app does not know says "No connection", whole on the screen, its two buttons 44 or more; Open the app opens it.
//  TC-HM15i zero app errors in the app's own page.
// CT_SW=<path> runs the node lines against another sw.js (the control); the browser lines read the tree's own.
// THE STAND-IN IS NOT THIS GATE'S ANY MORE [#557 WB12, batch 18, B12]: it had a worker of its own over ONE cache, whose caches.keys() was empty and whose caches.match took no cache's
// name, so the worker that keeps the app as a set could not be read through it. The node lines read sw.js through gates/drive/worker.js.
// CONTROL-RECORD: 7ebd9c52 2026-12-23 total=10 red=6 scope=env:CT_G490_NODE_ONLY=1,CT_SW=sw.js@4e9da39c how=HM15 (#557, seat B12): the service worker before this change - TC-HM15a (the four pages not kept), b (each legal address gives the app), c (any other page gives the app), d twice (nothing kept gives nothing; a lost lessons.js is answered with the app's page), e (a new build asks for none of them). The browser lines are held by the pairs file's breaks
// CONTROL-RECORD: 9f3742b8 2026-12-24 total=10 red=6 scope=env:CT_G490_NODE_ONLY=1,CT_SW=sw.js@4e9da39c how=HM15 again, through gates/drive/worker.js (#557 WB12, seat B12): the service worker before HM15 - TC-HM15a (the four pages not kept), b (each legal address gives the app), c (any other page gives the app), d twice (nothing kept gives nothing; a lost lessons.js is answered with the app's page), e (a new build asks for none of them). On the worker before the one set (b18-int c3d44714, md5 d71601ff37a1) the ten lines are green, as they are on the tree's: HM15's rules hold on both. The browser lines are held by the pairs file's breaks
const fs=require('fs'),path=require('path');
const L=require('../lib');const M=require('../drive/menu');const {worker,file}=require('../drive/worker');
const ROOT=path.join(__dirname,'..','..'),SW=process.env.CT_SW||path.join(ROOT,'sw.js');
const PAGES=[['privacy.html','Privacy'],['terms.html','Terms'],['refund.html','Refunds'],['delete-account.html','Delete account']];
const TITLE=Object.fromEntries(PAGES.map(([f])=>[f,(/<title[^>]*>([^<]*)<\/title>/.exec(fs.readFileSync(path.join(ROOT,f),'utf8'))||[])[1].replace(/&amp;/g,'&')]));
const HEAD=Object.fromEntries(PAGES.map(([f])=>[f,(/<h1[^>]*>([^<]*)<\/h1>/.exec(fs.readFileSync(path.join(ROOT,f),'utf8'))||[])[1].replace(/&amp;/g,'&')]));
// a server with build v, and no network at all; one visit is the install, the activation and what the page asks for at every open (sw.js keepRest), with all of it in
const site=(v)=>(a)=>file('['+a.replace(/\?.*/,'')+' '+v+']',{etag:'"'+v+'"'});const off=()=>{throw new TypeError('Failed to fetch');};
const visit=async(net)=>{const w=worker(SW,net);await w.install();await w.activate();await w.keep();await w.rest();return w;};
const SET=['./index.html','./app.js','./lessons.js'];   // the app, kept as one set
// the app is opened: the page, then the two files the page asks for, and everything the worker does behind them
const opening=async(w)=>{const p=await w.ask('./');await Promise.all([w.ask('./app.js','no-cors'),w.ask('./lessons.js','no-cors')]);await w.rest();return p;};
const NONE=(r)=>/<h1>No connection<\/h1>/.test(r.t)&&/text\/html/.test(r.ct);
process.on('unhandledRejection',(e)=>L.note('a promise the worker left unhandled rejected: '+String(e&&e.message||e).slice(0,120)));
L.run(async()=>{
  // ── THE WORKER, IN NODE ──
  const w=worker(SW,site('v1'));await w.install();const asks=[...new Set(w.asked)];await w.activate();await w.keep();await w.rest();const kept=w.kept();const four=PAGES.map(([f])=>'./'+f);
  const gone=asks.filter(k=>!fs.existsSync(path.join(ROOT,k)));const app=SET.concat('./stockfish-18-lite-single.wasm');
  L.say(four.every(f=>kept.includes(f))&&app.every(f=>kept.includes(f)),'node TC-HM15a after one visit the worker has kept the four legal pages beside the app ('+kept.length+' files: missing '+(four.concat(app).filter(f=>!kept.includes(f)).join(', ')||'none')+')',kept);
  L.say(asks.length>=7&&gone.length===0,'node TC-HM15a every file its install asks for is in the repository, so the install cannot fail on one ('+asks.length+' files; not there: '+(gone.join(', ')||'none')+')',{asks,gone});
  w.net(off);const got=[];for(const f of four)got.push([f,(await w.ask(f)).t]);
  L.say(got.every(([f,t])=>t==='['+f+' v1]'),'node TC-HM15b with no network each legal address gives its own page ('+got.map(([f,t])=>f+' -> '+(t||'nothing').slice(0,40)).join(', ')+')',got);
  const own=[];for(const a of ['./','./index.html','./?review=abc'])own.push([a,(await w.ask(a)).t]);
  L.say(own.every(([,t])=>/^\[\.\/(index\.html)? v1\]$/.test(t)),'node TC-HM15b (must still) with no network the app\'s own address gives the app ('+own.map(([a,t])=>a+' -> '+(t||'nothing').slice(0,40)).join(', ')+')',own);
  // WB15 (batch 18, B29): './privacy' stood in the list below. It is the page's own address without its ending: GitHub Pages answers it with the page, and Cloudflare Pages shows every page of text at that
  // address and no other. So with no network it is the kept page too, not "No connection" (sw.js); gate 614 reads the same over that host's own rules
  const bare=[];for(const [f] of PAGES){const a='./'+f.replace(/\.html$/,'');bare.push([a,(await w.ask(a)).t,'[./'+f+' v1]']);}
  L.say(bare.length===4&&bare.every(([,t,want])=>t===want),'node TC-HM15b with no network each legal address without its ending gives the page too ('+bare.map(([a,t])=>a+' -> '+(t||'nothing').slice(0,40)).join(', ')+')',bare);
  const no=[];for(const a of ['./no-such-page.html','./old/page','./no-such-page'])no.push([a,await w.ask(a)]);
  L.say(no.every(([,r])=>NONE(r)&&!/index\.html/.test(r.t)),'node TC-HM15c with no network any other page says "No connection" and is not the app ('+no.map(([a,r])=>a+' -> '+(NONE(r)?'No connection':r.t.slice(0,40)||r.type)).join(', ')+')',no.map(([a,r])=>[a,r.t.slice(0,60)]));
  {const e=worker(SW,off);const p=await e.ask('./'),q=await e.ask('./privacy.html');const f=await visit(site('v1'));const had=f.kept().includes('./lessons.js');f.lose('./lessons.js');f.net(off);const j=await f.ask('./lessons.js','no-cors');
    L.say(NONE(p)&&NONE(q),'node TC-HM15d with nothing kept at all a page says "No connection" ('+(NONE(p)&&NONE(q)?'both':JSON.stringify([p.t.slice(0,40),q.t.slice(0,40),p.type]))+')',[p.type,q.type]);
    L.say(had&&j.type==='error'&&!j.t,'node TC-HM15d and a lost file that is not a page fails as a file, it is not answered with a page (lessons.js, '+(had?'kept and then lost':'never kept')+': '+j.type+(j.t?', '+j.t.slice(0,40):'')+')',j);}
  {const b=await visit(site('v1'));b.asked.length=0;await opening(b);const same=b.asked.slice();b.net(site('v2'));b.asked.length=0;const o=await opening(b);const after=b.asked.slice();const now=four.map(f=>b.read(f)||'not kept');
    L.say(same.length>0&&same.every(a=>a==='./'||SET.includes(a)),'node TC-HM15e (must not) with nothing new an opening asks the server for the app\'s own files and for none of the pages ('+(same.join(', ')||'nothing')+')',same);
    L.say(/ v2\]$/.test(o.t)&&four.every(f=>after.includes(f))&&now.every(t=>/ v2\]$/.test(t)),'node TC-HM15e behind a new build the four pages are asked for again and the kept copies are the new ones (the app opened: '+(o.t||o.type)+'; asked: '+after.join(', ')+'; kept: '+now.join(' ')+')',{o,after,now});}
  {const n=await visit(site('v1'));n.net(site('v3'));const r=await n.ask('./terms.html');await n.rest();n.net(off);const k=await n.ask('./terms.html');
    L.say(r.t==='[./terms.html v3]'&&k.t==='[./terms.html v3]','node TC-HM15f with a network a legal page is the network\'s, and that copy is kept ("'+r.t+'", then with no network "'+k.t+'")',[r.t,k.t]);}
  if(process.env.CT_G490_NODE_ONLY){L.note('490 NARROWED by CT_G490_NODE_ONLY: the node lines only - the browser lines did NOT run');return;}
  // ── THE BROWSER: the real worker, in control, and the network off ──
  for(const geo of (process.env.CT_G490_GEOS||'kunal761,se').split(',')){const G=geo+' ';const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3'},name:'g490-'+geo}));await b.open();
    // every cache of the worker is read: the app is a set of its own beside the engine and the pages (#557 WB12, the one set); the wait is for the files the lines below open
    const state=()=>b.page.evaluate(async()=>{const n=[];for(const k of await caches.keys())for(const x of await (await caches.open(k)).keys())n.push(new URL(x.url).pathname.split('/').pop()||'./');return {n,ctl:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)};}).catch(()=>({n:[],ctl:false}));
    const WANT=['index.html','app.js','lessons.js','stockfish-18-lite-single.wasm'].concat(PAGES.map(([f])=>f));const lacks=(x)=>WANT.filter(f=>!x.n.includes(f));
    let st=await state();for(let i=0;i<80&&!(st.ctl&&!lacks(st).length);i++){await b.settle(250);st=await state();}
    await b.ctx.setOffline(true);await b.settle(200);const net=await b.page.evaluate(()=>fetch('./gate-490-not-kept.txt').then(()=>'answered',()=>'no answer'));
    L.say(st.ctl&&st.n.length>=10&&!lacks(st).length&&net==='no answer',G+'TC-HM15g PRECONDITION the worker is in control with its files kept, and the network is off ('+st.n.length+' kept, missing: '+(lacks(st).join(', ')||'none')+'; a file not kept: '+net+')',st);
    if(geo==='kunal761'){let menu=true;try{await M.states['menu-discover'](b);}catch(e){menu=false;L.note(G+'menu: '+String(e).slice(0,140));}
      for(const [f,label] of PAGES){let r={t:'',h:'',root:null,at:''};try{const link=b.page.locator('[data-ct="menu-legal"]',{hasText:label}).first();await link.scrollIntoViewIfNeeded();const [np]=await Promise.all([b.ctx.waitForEvent('page',{timeout:9000}),link.click({timeout:5000})]);await np.waitForLoadState('domcontentloaded',{timeout:9000});await np.waitForTimeout(400);
          r=await np.evaluate(()=>({t:document.title,h:((document.querySelector('h1')||{}).innerText||'').trim(),root:!!document.getElementById('root'),at:location.pathname.split('/').pop()}));if(f==='privacy.html'){fs.mkdirSync(path.dirname(path.join(process.env.CT_SHOTS||path.join(__dirname,'..','shots'),'x')),{recursive:true});await np.screenshot({path:path.join(process.env.CT_SHOTS||path.join(__dirname,'..','shots'),'490-privacy-with-no-network-kunal761.png')}).catch(()=>{});}await np.close();}catch(e){L.note(G+label+': '+String(e).slice(0,160));}
        L.say(menu&&r.at===f&&r.t===TITLE[f]&&r.h===HEAD[f]&&r.root===false,G+'TC-HM15g with no network '+label+' in the Menu opens its page ("'+r.t+'", heading "'+r.h+'"'+(r.root?', the app is on it':'')+')',r);}}
    const p=await b.ctx.newPage();let r=null;try{await p.goto(b.url+'no-such-page.html',{waitUntil:'domcontentloaded',timeout:9000});await p.waitForTimeout(300);await p.screenshot({path:path.join(process.env.CT_SHOTS||path.join(__dirname,'..','shots'),'490-no-connection-'+geo+'.png')}).catch(()=>{});
      r=await p.evaluate(()=>{const R=(e)=>{const x=e.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();return {t:(e.innerText||'').trim(),l:x.left,r:x.right,top:x.top,b:x.bottom,h:x.height,whole:q.left>=x.left-0.5&&q.right<=x.right+0.5&&e.scrollWidth<=e.clientWidth+1,fs:parseFloat(getComputedStyle(e).fontSize)};};
        return {root:!!document.getElementById('root'),title:document.title,parts:[...document.querySelectorAll('h1,p,a')].map(R),links:[...document.querySelectorAll('a')].map(R),vw:innerWidth,vh:innerHeight,sw:document.documentElement.scrollWidth};});}catch(e){L.note(G+'no-such-page: '+String(e).slice(0,160));}
    L.say(!!r&&!r.root&&r.parts.length===4&&r.parts[0].t==='No connection'&&/needs the internet/.test(r.parts[1].t),G+'TC-HM15h with no network an address the app does not know says so ("'+(r?r.parts.map(x=>x.t).join(' | '):'nothing')+'"'+(r&&r.root?', the app is on it':'')+')',r&&r.parts);
    L.say(!!r&&r.parts.length===4&&r.sw<=r.vw&&r.parts.every(x=>x.whole&&x.l>=0&&x.r<=r.vw&&x.top>=0&&x.b<=r.vh&&x.fs>=16)&&r.links.every(x=>x.h>=44),G+'TC-HM15h its words and its two buttons are whole on the screen, the buttons 44 or more ('+(r?r.links.map(x=>x.t+' '+Math.round(x.r-x.l)+'x'+Math.round(x.h)).join(', '):'none')+')',r);
    let home=false;try{await p.getByText('Open the app').click({timeout:4000});await p.waitForFunction(()=>{const q=document.getElementById('root');return q&&q.children.length&&!document.getElementById('boot');},null,{timeout:15000});home=true;}catch(e){L.note(G+'Open the app: '+String(e).slice(0,160));}
    L.say(home,G+'TC-HM15h Open the app opens it, still with no network',home);await p.close().catch(()=>{});
    await b.ctx.setOffline(false);const errs=b.errs.filter(e=>!/ERR_INTERNET_DISCONNECTED|Failed to fetch/.test(e));L.say(errs.length===0,G+'TC-HM15i zero app errors',errs.slice(0,3));await b.close();}
},'490-legal-pages-open-with-no-network');
