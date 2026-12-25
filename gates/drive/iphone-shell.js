'use strict';
// gates/drive/iphone-shell.js - THE IPHONE APP'S WEB PART, run in a browser with a stand-in phone. [WB7, WB8; batch 18 #557, B16]
// ios/build-web.js makes the web part from the bundle under test into a folder of its own, a small server hands it out at the root of an address, as the app does, and
// window.Capacitor.Plugins.Shell answers what the phone would: open, google, apple. The files of Google's are the stand-ins of gates/drive/cloud.js.
//   const S=require('../drive/iphone-shell');const s=await S.start(b,{switches,phone,cloud});   b.page is now the iPhone app; the drivers work on it as on the website
//   s.info                what build-web says it made (build, number, files)       s.dir     the folder       s.url     its address
//   await s.asked()       every call to the phone so far: [name, options], of the page as it was last loaded
//   s.ever                the same over every page: the app loads itself again when an account is deleted, and what it had asked just before went with the old page
//   s.outside             every address outside the app that the page asked for (all of them are refused)
//   phone                 what the sheets answer: {google:{...tokens} or {code:'cancelled'}, apple:{...}}; s.answer(kind, value) changes it
//                         (a code alone is a refusal; Apple's own answer carries a code beside its token, the one its token is taken back with)
// THE APP'S WINDOW on his phone is the whole 375 by 812 with the phone's own insets: launch with L.geoOpts(S.WINDOW).
const fs=require('fs'),path=require('path'),os=require('os'),http=require('http');
const C=require('./cloud');
const WINDOW={geo:{w:375,h:812,safe:''},screen:{w:375,h:812},realInsets:'51,31'};
const KIND={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml','.wasm':'application/wasm','.css':'text/css'};
const PHONE=(plan)=>{if(window.top!==window)return;const calls=window.__asked=[];window.__phone=plan||{};const answer=(name)=>(o)=>{calls.push([name,o||null]);try{if(window.__ctAskedEver)window.__ctAskedEver(name,o||null);}catch(e){}const a=window.__phone[name];
    return new Promise((yes,no)=>setTimeout(()=>{if(!a)return yes(undefined);if(a.code&&!a.idToken)return no(Object.assign(new Error(a.message||a.code),{code:a.code}));yes(a);},a&&a.wait||30));};
  window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'ios',Plugins:{Shell:{open:answer('open'),google:answer('google'),apple:answer('apple')}}};};
async function start(b,o){o=o||{};const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'iphone-')),dir=path.join(tmp,'www');
  const info=require(path.join(__dirname,'..','..','ios','build-web.js')).build({out:dir,app:o.app||process.env.CT_APP||undefined,firebase:C.folder(path.join(tmp,'firebase')),switches:o.switches});
  if(o.page)fs.writeFileSync(path.join(dir,'index.html'),o.page(fs.readFileSync(path.join(dir,'index.html'),'utf8')));
  const srv=http.createServer((q,r)=>{const f=path.join(dir,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));if(!f.startsWith(dir)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end();}
    r.writeHead(200,{'content-type':KIND[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
  await new Promise(y=>srv.listen(0,'127.0.0.1',y));const url='http://127.0.0.1:'+srv.address().port+'/',outside=[];
  await b.ctx.route(u=>/^https?:/.test(u.protocol)&&u.hostname!=='127.0.0.1',r=>{outside.push(r.request().url());return r.abort();});
  const ever=[];await b.ctx.exposeFunction('__ctAskedEver',(n,v)=>{ever.push([n,v]);});if(o.cloud)await C.attach(b.ctx,o.cloud);await b.ctx.addInitScript(PHONE,o.phone||{});
  const page=b.page;const s={info,dir,url,outside,ever,async open(at){await page.goto(url+(at||''),{waitUntil:'domcontentloaded'});await s.up();return s;},
    async up(){await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await page.waitForTimeout(o.settle||900);},
    asked:()=>page.evaluate(()=>window.__asked.slice()),answer:(k,v)=>page.evaluate(([k,v])=>{window.__phone[k]=v;},[k,v]),
    async close(){await new Promise(y=>{srv.close(y);if(srv.closeAllConnections)srv.closeAllConnections();});fs.rmSync(tmp,{recursive:true,force:true});}};
  if(o.go!==false)await s.open();return s;}
module.exports={start,WINDOW,PHONE};
