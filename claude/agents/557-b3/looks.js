// photographs the three looks of the front page: a computer (1440x900), an iPad upright (820x1180) and his phone (375x812), first screen and whole page (WB2)
const W='/home/user/chess-trainer/.claude/worktrees/agent-acea97fecb5cb5c5d';const fs=require('fs'),path=require('path'),http=require('http');
const pw=require('/opt/node22/lib/node_modules/playwright');const OUT=path.join(__dirname,'looks');fs.mkdirSync(OUT,{recursive:true});
const TYPES={'.html':'text/html; charset=utf-8','.webp':'image/webp','.png':'image/png','.js':'text/javascript','.svg':'image/svg+xml'};
(async()=>{const T0=Date.now();const s=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]);const f=path.join(W,p.endsWith('/')?p+'index.html':p);if(!f.startsWith(W)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
  await new Promise(k=>s.listen(0,'127.0.0.1',k));const url='http://127.0.0.1:'+s.address().port+'/site/';
  const br=await pw.chromium.launch({headless:true});const which=(process.argv[2]||'a,b,c').split(',');
  for(const [n,w,h,dpr,m] of [['computer',1440,900,1,false],['phone',375,812,2,true],['ipad',820,1180,1,true]]){
    const ctx=await br.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,isMobile:m,hasTouch:m});const p=await ctx.newPage();
    for(const k of which){const errs=[];p.removeAllListeners('response');p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url().split('/').pop());});
      await p.goto(url+(k.length===1?'look-'+k+'.html':k),{waitUntil:'load'});await p.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));});
      const m2=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,h:document.documentElement.scrollHeight,go:(()=>{const q=document.querySelector('.go').getBoundingClientRect();return [Math.round(q.top),Math.round(q.bottom)];})(),h1:(()=>{const e=document.querySelector('h1');const r=document.createRange();r.selectNodeContents(e);return new Set([...r.getClientRects()].map(x=>Math.round(x.top))).size+' lines at '+getComputedStyle(e).fontSize;})()}));
      await p.screenshot({path:path.join(OUT,k+'-'+n+'-first.png')});await p.screenshot({path:path.join(OUT,k+'-'+n+'-whole.png'),fullPage:true});
      console.log(k,n,JSON.stringify(m2),errs.join(' ')||'no missing files');}
    await ctx.close();}
  await br.close();s.close();console.log('seconds',Math.round((Date.now()-T0)/1000));process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
