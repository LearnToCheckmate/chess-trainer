// WB1's close line 3: with today's values Home, the menu, the account sheet and the legal pages are the same as before, pixel for pixel.
// before = e0687c1f's pages and bundle, after = this tree's pages and bundle. Same stamp time. Player's view (no developer tools).
const W='/home/user/chess-trainer/.claude/worktrees/agent-acea97fecb5cb5c5d';const D=__dirname;
const fs=require('fs'),path=require('path'),http=require('http'),crypto=require('crypto');const L=require(W+'/gates/lib.js');
const OUT=path.join(D,'px');fs.mkdirSync(OUT,{recursive:true});
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.wasm':'application/wasm'};
const site=(over)=>new Promise(ok=>{const s=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'')||'index.html';if(p==='sw.js'){r.writeHead(404);return r.end();}   // no service worker: each page comes straight from its own folder
  const f=[path.join(over,p),...(p==='app.js'?[path.join(path.dirname(over),'app.js')]:[]),path.join(W,p)].find(x=>x.startsWith(D)||x.startsWith(W)?fs.existsSync(x)&&fs.statSync(x).isFile():false);if(!f){r.writeHead(404);return r.end();}
  r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});s.listen(0,'127.0.0.1',()=>ok({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}));});
const md5=b=>crypto.createHash('md5').update(b).digest('hex').slice(0,12);
const T0=Date.now(),cp=require('child_process');
{const r=cp.spawnSync(process.execPath,[W+'/gates/draw-share-picture.js',path.join(D,'og-card-new.png')],{encoding:'utf8',timeout:40000});console.log('DRAW '+r.status+' '+String(r.stdout||'').trim().split('\n').pop()+' '+String(r.stderr||'').trim());}
(async()=>{const A=await site(path.join(D,'before')),B=await site(path.join(D,'after'));const got={};
  for(const [who,s] of [['before',A],['after',B]])for(const geo of ['kunal761','se','w812h375','w820h1180','w1280h800']){
    const b=await L.launch({geo,name:'px-'+who+'-'+geo,dev:false,app:path.join(D,who==='before'?'before/app.js':'after/app.js')});
    const go=async(p)=>{await b.page.goto(s.url+p,{waitUntil:'load'});};
    const snap=async(name,full)=>{const k=geo+' '+name;const buf=await b.page.screenshot({animations:'disabled',fullPage:!!full});const t=await b.page.evaluate(()=>document.title+'\n'+document.body.innerText);
      fs.writeFileSync(path.join(OUT,(geo+'-'+name+'-'+who+'.png')),buf);(got[k]=got[k]||{})[who]={md5:md5(buf),text:md5(Buffer.from(t)),n:t.length,title:t.split('\n')[0]};};
    await go('index.html');await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await b.settle(4200);
    await snap('home');await b.tapCt('home-menu',900);await snap('menu');await b.page.keyboard.press('Escape');await b.settle(500);
    try{await b.page.locator('button[title="Sign in"]').first().click();await b.settle(900);await snap('account');}catch(e){console.log('account',geo,String(e).slice(0,120));}
    if(geo==='kunal761'||geo==='w1280h800')for(const p of ['privacy','terms','refund','delete-account']){await go(p+'.html');await b.settle(250);await snap(p,true);}
    if(b.errs.length)console.log('errors',who,geo,b.errs.slice(0,2));await b.close();}
  let same=0,diff=0;for(const k of Object.keys(got)){const x=got[k].before,y=got[k].after;const eq=!!x&&!!y&&x.md5===y.md5,tx=!!x&&!!y&&x.text===y.text;(eq&&tx)?same++:diff++;console.log((eq&&tx?'SAME ':'DIFF ')+k+'  picture '+(x&&x.md5)+' '+(y&&y.md5)+'  words '+(tx?'equal':'NOT equal')+' ('+(x&&x.n)+' '+(y&&y.n)+')  title "'+(y&&y.title)+'"');}
  console.log('pictures the same, before and after: '+same+' of '+(same+diff));
  // the look of the trial with six other values, while there is time
  if(Date.now()-T0<105000){const C=await site(path.join(D,'t2','app.js.site'));for(const geo of ['w1280h800','kunal761']){if(Date.now()-T0>118000)break;const b=await L.launch({geo,name:'trial-'+geo,dev:false,app:path.join(D,'t2/app.js')});
    await b.page.goto(C.url,{waitUntil:'load'});await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await b.settle(4000);
    fs.writeFileSync(path.join(OUT,'trial-'+geo+'-home.png'),await b.page.screenshot({animations:'disabled'}));
    if(geo==='kunal761'){await b.page.locator('button[title="Sign in"]').first().click();await b.settle(800);fs.writeFileSync(path.join(OUT,'trial-'+geo+'-account.png'),await b.page.screenshot({animations:'disabled'}));
      await b.page.goto(C.url+'privacy.html',{waitUntil:'load'});fs.writeFileSync(path.join(OUT,'trial-'+geo+'-privacy.png'),await b.page.screenshot());}
    await b.close();}C.close();}
  A.close();B.close();console.log('seconds '+Math.round((Date.now()-T0)/1000));process.exit(diff?1:0);})().catch(e=>{console.error(e);process.exit(2);});
