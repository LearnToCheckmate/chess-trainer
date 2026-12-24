'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19) for the four links and the page that says there is no connection; 320x568 (se) for that page again, where its words are widest against the
//   screen. The legal pages' own layout is not this gate's.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: in node, the worker itself (sw.js run in a vm, as gate 161 runs it) at install, with a network, with none, and behind a new build; in the browser the real worker, installed
//   and in control, the network off (Playwright's switch, which reaches the worker), the four links tapped in the Menu, an address the app does not know, and the app opened from there.
//   NEVER VISITS: Safari, the app added to a Home Screen (there a link opens in the phone's own browser view), a phone whose worker is still the one before this change, a legal page
//   half downloaded when the line breaks (gate 161 holds that rule for every page the worker serves).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; no engine is asked.
// gates/regress/490-legal-pages-open-with-no-network.js - HM15. TC-HM15a..i.
//
// WHY [batch 18, jobs/legal-links-open-with-no-network-2026-12-23; Kunal's answer B to question 267, Wed 23 Dec 2026, from the app audit's finding A7-08]: with no network Privacy, Terms,
// Refunds and Delete account each opened a second copy of the app at the page's address. The worker kept ten files and none of the four, and for any address it did not hold it handed back
// the app itself. The four pages are kept now, the app is handed back at its own address only, and any other page says there is no connection.
//  TC-HM15a after one visit the worker has kept the four pages beside the app, and every file its install names is in the repository (one missing file and nothing is kept at all).
//           [#557 WB12: the install keeps the app alone; the pages of text, five with WB3's support page, and the engine come behind it - gate 513 holds that part.]
//  TC-HM15b with no network each of the four addresses gives its own page; the app's own address gives the app, also with a query (?review=).
//  TC-HM15c with no network any other page says "No connection", with a way to try again and a way to the app; never the app itself.
//  TC-HM15d with nothing kept at all a page says so too, and a lost file that is not a page (lessons.js) fails as a file, not as a page of HTML.
//  TC-HM15e a new build (another app.js than the one kept) has the four pages asked for again, and the kept copies are the new ones; with nothing new they are not asked for.
//  TC-HM15f with a network a legal page is the network's, and that copy is the one kept.
//  TC-HM15g in the browser, the network off: each of the four links in the Menu opens its page, by its title and its heading, and the app is not on it.
//  TC-HM15h in the browser, the network off: an address the app does not know says "No connection", whole on the screen, its two buttons 44 or more; Open the app opens it.
//  TC-HM15i zero app errors in the app's own page.
// CT_SW=<path> runs the node lines against another sw.js (the control); the browser lines read the tree's own.
// CONTROL-RECORD: 7ebd9c52 2026-12-23 total=10 red=6 scope=env:CT_G490_NODE_ONLY=1,CT_SW=sw.js@4e9da39c how=HM15 (#557, seat B12): the service worker before this change - TC-HM15a (the four pages not kept), b (each legal address gives the app), c (any other page gives the app), d twice (nothing kept gives nothing; a lost lessons.js is answered with the app's page), e (a new build asks for none of them). The browser lines are held by the pairs file's breaks
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=require('../lib');const M=require('../drive/menu');
const ROOT=path.join(__dirname,'..','..'),SW=process.env.CT_SW||path.join(ROOT,'sw.js'),BASE='https://example.test/chess-trainer/';   // the app lives in a folder, as on its own host
const PAGES=[['privacy.html','Privacy'],['terms.html','Terms'],['refund.html','Refunds'],['delete-account.html','Delete account']];
const TITLE=Object.fromEntries(PAGES.map(([f])=>[f,(/<title[^>]*>([^<]*)<\/title>/.exec(fs.readFileSync(path.join(ROOT,f),'utf8'))||[])[1].replace(/&amp;/g,'&')]));
const HEAD=Object.fromEntries(PAGES.map(([f])=>[f,(/<h1[^>]*>([^<]*)<\/h1>/.exec(fs.readFileSync(path.join(ROOT,f),'utf8'))||[])[1].replace(/&amp;/g,'&')]));
const abs=(x)=>new URL(typeof x==='string'?x:x.url,BASE).href,short=(u)=>u.replace(BASE,'./');
// the worker in a vm, over a cache kept in memory; net(address) answers or throws
function worker(net){const store=new Map(),asked=[],on={};
  const cache={addAll:async(l)=>{for(const u of l){const r=await go(u);if(!r.ok)throw new TypeError('addAll: '+u);store.set(abs(u),r);}},put:async(k,r)=>{store.set(abs(k),r);},match:async(k)=>{const r=store.get(abs(k));return r?r.clone():undefined;}};
  const go=async(x)=>{asked.push(short(abs(x)));return net(short(abs(x)));};
  const caches={open:async()=>cache,match:async(k)=>{const r=store.get(abs(k));return r?r.clone():undefined;},keys:async()=>[],delete:async()=>true};
  const self={location:new URL(BASE+'sw.js'),addEventListener:(t,f)=>{on[t]=f;},skipWaiting:()=>{},clients:{claim:()=>{}}};
  vm.runInNewContext(fs.readFileSync(SW,'utf8'),{self,caches,fetch:go,URL,Promise,Response,setTimeout,clearTimeout,console});
  // first: the install alone; install: the install and then what the page asks for at every open (#557 WB12: the pages come behind the app, sw.js keepRest)
  const run=async(k,e)=>{const w=[];if(on[k])on[k](Object.assign({waitUntil:(p)=>w.push(p)},e));await Promise.all(w);};const first=()=>run('install');
  return {store,asked,net:(f)=>{net=f;},first,install:async()=>{await first();await run('message',{data:{kind:'keep'}});},
    ask:async(a,mode)=>{const w=[];let p=null;on.fetch({request:{method:'GET',url:abs(a),mode:mode||'navigate'},respondWith:(x)=>{p=x;},waitUntil:(x)=>w.push(x)});let r=null;try{r=await p;}catch(e){r=null;}await Promise.all(w).catch(()=>{});
      return r?{type:r.type,status:r.status,ct:(r.headers.get('content-type')||''),t:r.type==='error'?'':await r.text()}:{type:'failed',status:0,ct:'',t:''};}};}
const site=(v)=>async(a)=>new Response('['+a.replace(/\?.*/,'')+' '+v+']',{status:200,headers:{etag:'"'+v+'"'}});const off=async()=>{throw new TypeError('Failed to fetch');};
const NONE=(r)=>/<h1>No connection<\/h1>/.test(r.t)&&/text\/html/.test(r.ct);
process.on('unhandledRejection',(e)=>L.note('a promise the worker left unhandled rejected: '+String(e&&e.message||e).slice(0,120)));
L.run(async()=>{
  // ── THE WORKER, IN NODE ──
  const w=worker(site('v1'));await w.first();const app=[...w.store.keys()].map(short);await w.install();const kept=[...w.store.keys()].map(short);const four=PAGES.map(([f])=>'./'+f);
  const gone=app.filter(k=>k!=='./'&&!fs.existsSync(path.join(ROOT,k)));
  L.say(four.every(f=>kept.includes(f))&&['./','./index.html','./app.js','./lessons.js','./stockfish-18-lite-single.wasm'].every(f=>kept.includes(f)),'node TC-HM15a after one visit the worker has kept the four legal pages beside the app ('+kept.length+' files: missing '+(four.filter(f=>!kept.includes(f)).join(', ')||'none')+')',kept);
  L.say(app.length>=8&&gone.length===0,'node TC-HM15a every file its install names is in the repository, so the install cannot fail on one ('+app.length+' files; not there: '+(gone.join(', ')||'none')+')',gone);
  w.net(off);const got=[];for(const f of four)got.push([f,(await w.ask(f)).t]);
  L.say(got.every(([f,t])=>t==='['+f+' v1]'),'node TC-HM15b with no network each legal address gives its own page ('+got.map(([f,t])=>f+' -> '+(t||'nothing').slice(0,40)).join(', ')+')',got);
  const own=[];for(const a of ['./','./index.html','./?review=abc'])own.push([a,(await w.ask(a)).t]);
  L.say(own.every(([,t])=>/^\[\.\/(index\.html)? v1\]$/.test(t)),'node TC-HM15b (must still) with no network the app\'s own address gives the app ('+own.map(([a,t])=>a+' -> '+t.slice(0,40)).join(', ')+')',own);
  const no=[];for(const a of ['./no-such-page.html','./old/page','./privacy'])no.push([a,await w.ask(a)]);
  L.say(no.every(([,r])=>NONE(r)&&!/index\.html/.test(r.t)),'node TC-HM15c with no network any other page says "No connection" and is not the app ('+no.map(([a,r])=>a+' -> '+(NONE(r)?'No connection':r.t.slice(0,40)||r.type)).join(', ')+')',no.map(([a,r])=>[a,r.t.slice(0,60)]));
  {const e=worker(off);const p=await e.ask('./'),q=await e.ask('./privacy.html');const f=worker(site('v1'));await f.install();f.store.delete(abs('./lessons.js'));f.net(off);const j=await f.ask('./lessons.js','no-cors');
    L.say(NONE(p)&&NONE(q),'node TC-HM15d with nothing kept at all a page says "No connection" ('+(NONE(p)&&NONE(q)?'both':JSON.stringify([p.t.slice(0,40),q.t.slice(0,40),p.type]))+')',[p.type,q.type]);
    L.say(j.type==='error'&&!j.t,'node TC-HM15d and a lost file that is not a page fails as a file, it is not answered with a page (lessons.js: '+j.type+(j.t?', '+j.t.slice(0,40):'')+')',j);}
  {const b=worker(site('v1'));await b.install();b.asked.length=0;await b.ask('./app.js','no-cors');const same=b.asked.slice();b.net(site('v2'));b.asked.length=0;await b.ask('./app.js','no-cors');const after=b.asked.slice();const now=[];for(const f of four){const x=b.store.get(abs(f));now.push(x?await x.clone().text():'not kept');}
    L.say(same.length===1,'node TC-HM15e (must not) with nothing new only app.js is asked for ('+same.join(', ')+')',same);
    L.say(four.every(f=>after.includes(f))&&now.every(t=>/ v2\]$/.test(t)),'node TC-HM15e behind a new build the four pages are asked for again and the kept copies are the new ones (asked: '+after.join(', ')+'; kept: '+now.join(' ')+')',{after,now});}
  {const n=worker(site('v1'));await n.install();n.net(site('v3'));const r=await n.ask('./terms.html');n.net(off);const k=await n.ask('./terms.html');
    L.say(r.t==='[./terms.html v3]'&&k.t==='[./terms.html v3]','node TC-HM15f with a network a legal page is the network\'s, and that copy is kept ("'+r.t+'", then with no network "'+k.t+'")',[r.t,k.t]);}
  if(process.env.CT_G490_NODE_ONLY){L.note('490 NARROWED by CT_G490_NODE_ONLY: the node lines only - the browser lines did NOT run');return;}
  // ── THE BROWSER: the real worker, in control, and the network off ──
  for(const geo of (process.env.CT_G490_GEOS||'kunal761,se').split(',')){const G=geo+' ';const b=await L.launch(L.geoOpts({geo,store:{ct_pool:'3'},name:'g490-'+geo}));await b.open();
    const state=()=>b.page.evaluate(async()=>{const k=await caches.keys();const c=k.length?await caches.open(k[0]):null;const n=c?(await c.keys()).map(x=>new URL(x.url).pathname.split('/').pop()):[];return {n,ctl:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)};}).catch(()=>({n:[],ctl:false}));
    let st=await state();for(let i=0;i<80&&!(st.ctl&&st.n.includes('stockfish-18-lite-single.wasm'));i++){await b.settle(250);st=await state();}
    await b.ctx.setOffline(true);await b.settle(200);const net=await b.page.evaluate(()=>fetch('./gate-490-not-kept.txt').then(()=>'answered',()=>'no answer'));
    L.say(st.ctl&&st.n.length>=10&&net==='no answer',G+'TC-HM15g PRECONDITION the worker is in control with its files kept, and the network is off ('+st.n.length+' kept, a file not kept: '+net+')',st);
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
