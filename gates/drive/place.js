'use strict';
// gates/drive/place.js - A FOLDER ANSWERED THE WAY ITS HOST WILL ANSWER IT, on this machine. [WB15, batch 18 #557, builder seat B29]
//
// WHY: a folder that works from a plain file server can still fail at the host. Cloudflare Pages sends /index.html on to / and /privacy.html on to /privacy, answers a missing address with
// 404.html, reads a file called _headers and hands out the md5 of a file as its ETag; GitHub's pages do the first two in another way and know no _headers. So a trial needs the host's rules.
//   const H=require('../drive/place');
//   const at=H.cloudflare(folder)             the new place: the folder at the root of its address
//   const at=H.github({'chess-trainer':folder,'':root})   GitHub's pages: one folder for each repository of the account ('' = the one named <account>.github.io)
//   at(address, {method,headers,host})        -> {status, headers, body}; address is a path with its question mark: '/privacy.html?x=1'
//   at.files, at.rules, at.odd                the files it serves, the rules of _headers, and the lines of it that Cloudflare would leave out
//   await H.serve(at,{late})                  -> {url, seen, close, at}: the same over http on 127.0.0.1, for a browser. seen: every request. .at can be changed: another build is put there
//   H.net(at, base)                           -> what gates/drive/worker.js asks its network: the answer to a request of the service worker, a road that was followed remembered as fetch does
//   H.follow(at, address, host)               -> {status, headers, body, road}: as a browser follows it, the addresses it was sent on to in road
//
// WHERE THE RULES COME FROM. CLOUDFLARE: its own page "Serving Pages" (developers.cloudflare.com/pages/configuration/serving-pages/, read in its source text on github.com/cloudflare/cloudflare-docs)
// and the program that answers, which Cloudflare publishes (github.com/cloudflare/workers-sdk, packages/pages-shared/asset-server/handler.ts and rulesEngine, packages/workers-shared/utils/
// configuration/parseHeaders.ts, wrangler 4.177.0; read 24 Dec 2026). THE TWO WERE COMPARED: the same folder and 320 requests given to that program and to cloudflare() below were answered with the
// same status, the same place to go to, the same headers and the same bytes (claude/agents/wb15/compare-with-cloudflare.js; the result is in claude/agents/wb15/the-day-it-goes-on.md).
// Not in it: what Cloudflare's own machines do before and after that program (packing the bytes, a week's memory of files that were taken out), and what the switches of a zone can add.
// GITHUB: docs.github.com, "About GitHub Pages" and "Creating a custom 404 page", read in their source text on github.com/github/docs the same day, and what this project has measured of it:
// ten minutes of keeping (Cache-Control: max-age=600) and an ETag. That a folder of the account's own repository answers for a project whose page is down is not said there in words.
const fs=require('fs'),path=require('path'),crypto=require('crypto'),http=require('http');const {sentOn}=require('./worker');
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
// the kinds of our files, as the lists of both hosts have them (Cloudflare: the package mime; GitHub: mime-db)
const TYPES={html:'text/html; charset=utf-8',js:'application/javascript',json:'application/json',webmanifest:'application/manifest+json',png:'image/png',jpg:'image/jpeg',webp:'image/webp',svg:'image/svg+xml',wasm:'application/wasm',txt:'text/plain; charset=utf-8',css:'text/css; charset=utf-8'};
const typeOf=(f)=>TYPES[(/\.([a-z0-9]+)$/i.exec(f)||[])[1]]||'application/octet-stream';
// Cloudflare does not take these out of a folder (wrangler, pages/validate.ts)
const LEFT=/^(_worker\.js|_redirects|_headers|_routes\.json|functions|\.wrangler)(\/|$)|(^|\/)(\.DS_Store|node_modules|\.git)(\/|$)/;
function walk(dir,skip){const out=[];(function go(d){for(const e of fs.readdirSync(path.join(dir,d),{withFileTypes:true})){const r=d?d+'/'+e.name:e.name;if(skip&&skip.test(r))continue;if(e.isDirectory())go(r);else if(e.isFile())out.push(r);}})('');return out.sort();}

// ── _headers ──
// {path, set:{name:value}, unset:[name]} for each block, and the lines Cloudflare would leave out
function rules(text){const out=[],odd=[];let r=null,skip=false;
  const end=()=>{if(r&&(Object.keys(r.set).length||r.unset.length))out.push(r);else if(r)odd.push(r.path+': no header under it');r=null;};
  String(text||'').split('\n').forEach((raw,i)=>{const l=raw.trim(),at='line '+(i+1)+': ';if(!l||l[0]==='#')return;if(l.length>2000)return void odd.push(at+'longer than 2000 letters');
    if(/^([^\s]+:\/\/|\/)/.test(l)){end();skip=false;if((l.match(/\*/g)||[]).length>1){odd.push(at+'two * in one address');skip=true;return;}if(/^[a-z]+:\/\//i.test(l)&&!/^https:\/\/[^:/]*(:[A-Za-z]\w*[^:/]*)*\//.test(l)){odd.push(at+'an address that does not begin with https://');skip=true;return;}r={path:l,set:{},unset:[]};return;}
    if(skip)return;const c=l.indexOf(':');if(c<0){if(r&&l.startsWith('! '))r.unset.push(l.slice(2));else odd.push(at+'neither an address nor a header');return;}
    const k=l.slice(0,c).trim().toLowerCase(),v=l.slice(c+1).trim();if(!r||!k||k.includes(' ')||!v)return void odd.push(at+'a header with no address over it, no name or no value');r.set[k]=r.set[k]?r.set[k]+', '+v:v;});
  end();if(out.length>100)odd.push('more than 100 blocks');return {rules:out,odd};}
const pattern=(p)=>new RegExp('^'+p.split('*').map(s=>s.replace(/[-/\\^$*+?.()|[\]{}]/g,'\\$&')).join('.*').replace(/^(https:\\\/\\\/)(.*?)(?=\\\/)/,(m,a,h)=>a+h.replace(/:[A-Za-z]\w*/g,'[^/.]+')).replace(/:[A-Za-z]\w*/g,'[^/]+')+'$');

// ── CLOUDFLARE PAGES ──
function cloudflare(dir){const files=walk(dir,LEFT),has=new Set(files),read=(f)=>fs.readFileSync(path.join(dir,f));
  const H=(()=>{try{return rules(read('_headers').toString('utf8'));}catch(e){return rules('');}})(),R=H.rules.map(r=>Object.assign({re:pattern(r.path),far:r.path.startsWith('https://')},r));
  const at=(address,q)=>{q=q||{};const u=new URL(address,'https://'+(q.host||'app.example')),h={},ask=Object.fromEntries(Object.entries(q.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));let p=u.pathname,status=200,body=null;
    const on=(to)=>{status=308;h.location=to.split('/').map(encodeURIComponent).join('/')+u.search;};
    const give=(f)=>{const b=read(f),tag=md5(Buffer.concat([b,Buffer.from(f.split('.').pop())])).slice(0,32);if(ask['if-none-match']==='"'+tag+'"'||ask['if-none-match']==='W/"'+tag+'"'){status=304;return;}
      h.etag='"'+tag+'"';h['content-type']=typeOf(f);if(!ask.authorization&&!ask.range)h['cache-control']='public, max-age=0, must-revalidate';if(/^[^.]+\.[^.]+\.pages\.dev$/.test(u.hostname))h['x-robots-tag']='noindex';body=b;};
    const none=()=>{let c=p;for(;;){c=c.slice(0,c.lastIndexOf('/'));const f=(c+'/404.html').slice(1);if(has.has(f)){status=404;body=read(f);h['content-type']=typeOf(f);return;}if(!c)break;}if(has.has('index.html'))give('index.html');else status=404;};   // with no 404.html the app itself, as if it were the page asked for
    if(!/^(get|head)$/i.test(q.method||'GET'))status=405;
    else{try{p=decodeURIComponent(p);}catch(e){}
      const f=p.slice(1);
      if(p.endsWith('/')){if(has.has(f+'index.html'))give(f+'index.html');else if(p.endsWith('/index/'))on(p.slice(0,-'index/'.length));else if(p!=='/'&&has.has(f.slice(0,-1)+'.html'))on(p.slice(0,-1));else none();}
      else if(has.has(f)){if(p.endsWith('.html')){const s=p.slice(0,-5);if(s.endsWith('/index'))on(s.slice(0,-'index'.length));else if(has.has(s.slice(1))||s==='/')give(f);else on(s);}else give(f);}
      else if(p.endsWith('/index'))on(p.slice(0,-'index'.length));else if(has.has(f+'.html'))give(f+'.html');else if(has.has(f+'/index.html'))on(p+'/');else none();}
    if(status>=500)return {status,headers:h,body};
    h['access-control-allow-origin']='*';h['referrer-policy']='strict-origin-when-cross-origin';if(h['content-type'])h['x-content-type-options']='nosniff';
    const mine=new Set();for(const r of R)if(r.re.test((r.far?'https://'+u.hostname:'')+u.pathname)){for(const k of r.unset)delete h[k.toLowerCase()];for(const k in r.set){if(mine.has(k))h[k]=h[k]===undefined?r.set[k]:h[k]+', '+r.set[k];else{h[k]=r.set[k];mine.add(k);}}}
    if(status===404)h['cache-control']='no-store';
    return {status,headers:h,body:/^head$/i.test(q.method||'')?null:body};};
  return Object.assign(at,{files,rules:H.rules,odd:H.odd,kind:'cloudflare'});}

// ── GITHUB'S PAGES ──
// repos: {'<repository>': folder}; '' is the account's own repository, whose folder answers for every address no project's page answers for
function github(repos){const R=Object.keys(repos).map(k=>({k,dir:repos[k],has:new Set(walk(repos[k],/^\.git(\/|$)/))}));
  const at=(address,q)=>{q=q||{};const u=new URL(address,'https://account.github.io'),h={'access-control-allow-origin':'*','cache-control':'max-age=600'},ask=Object.fromEntries(Object.entries(q.headers||{}).map(([k,v])=>[k.toLowerCase(),v]));let p=u.pathname;try{p=decodeURIComponent(p);}catch(e){}
    const first=p.split('/')[1]||'',r=R.find(x=>x.k&&x.k===first)||R.find(x=>!x.k);if(!r)return {status:404,headers:h,body:Buffer.from('There isn\'t a GitHub Pages site here.')};
    let f=r.k?p.slice(r.k.length+2):p.slice(1);if(r.k&&p==='/'+r.k)return {status:301,headers:Object.assign(h,{location:p+'/'+u.search}),body:null};
    const give=(status,name)=>{const b=fs.readFileSync(path.join(r.dir,name)),tag='"'+md5(b).slice(0,8)+'-'+b.length.toString(16)+'"';if(status===200&&(ask['if-none-match']===tag||ask['if-none-match']==='W/'+tag))return {status:304,headers:h,body:null};if(status===200)h.etag=tag;h['content-type']=typeOf(name);return {status,headers:h,body:b};};
    if(f===''||f.endsWith('/'))f+='index.html';if(r.has.has(f))return give(200,f);if(r.has.has(f+'.html'))return give(200,f+'.html');if(r.has.has(f+'/index.html'))return {status:301,headers:Object.assign(h,{location:p+'/'+u.search}),body:null};
    return r.has.has('404.html')?give(404,'404.html'):{status:404,headers:h,body:Buffer.from('File not found')};};
  return Object.assign(at,{files:R.flatMap(r=>[...r.has].map(f=>(r.k?r.k+'/':'')+f)),rules:[],odd:[],kind:'github'});}

// ── AS A BROWSER ASKS ──
function follow(at,address,q){const road=[];let a=address;for(let i=0;i<20;i++){const r=at(a,q);if([301,302,303,307,308].includes(r.status)){a=new URL(r.headers.location,'https://x.invalid'+a).href.replace('https://x.invalid','');road.push(a);continue;}return Object.assign({road,at:a},r);}throw new Error('sent on in a circle: '+road.join(' '));}
// for gates/drive/worker.js. base: where the app lives at this host ('/' or '/chess-trainer/'). A page that is opened is handed the host's "it is over there" as it is, as a browser does
const net=(at,base)=>(address,n,nav)=>{const a=address.replace(/^\.\//,base),wrap=(r,o)=>{const x=new Response([204,304].includes(r.status)?null:r.body,{status:r.status,headers:r.headers});for(const k in o)Object.defineProperty(x,k,{value:o[k]});return x;};
  if(nav){const r=at(a);if(r.status>=300&&r.status<400){const x=new Response(null,{status:200});for(const [k,v] of [['status',0],['ok',false],['type','opaqueredirect'],['to',r.headers.location]])Object.defineProperty(x,k,{value:v});return x;}return wrap(r,{type:'basic'});}
  const r=follow(at,a),x=wrap(r,{type:'basic'});return r.road.length?sentOn(x):x;};
async function serve(at,o){const s={seen:[],at};const srv=http.createServer((q,r)=>{let a;try{a=s.at(q.url,{method:q.method,headers:q.headers,host:q.headers.host});}catch(e){r.writeHead(500);return r.end(String(e.message));}s.seen.push([q.method,q.url,a.status]);
    const go=()=>{r.writeHead(a.status,a.headers);r.end(a.body||undefined);};const wait=o&&o.late&&o.late(q.url);if(wait)setTimeout(go,wait);else go();});
  await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));s.url='http://127.0.0.1:'+srv.address().port;s.close=()=>new Promise(ok=>{srv.closeAllConnections&&srv.closeAllConnections();srv.close(ok);});return s;}
module.exports={cloudflare,github,rules,follow,net,serve,walk,typeOf,md5,TYPES};
