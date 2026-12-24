// LY36's pictures for the run question: the Review list and the waiting screen held sideways (761x375, two pixels a point), as today and in the trial's two forms. node ly36q.js
const fs=require('fs'),path=require('path');const F='/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/f7b/';const W='/home/user/chess-trainer/.claude/worktrees/agent-ad5f26bb6d601ff6c/';
process.env.CT_APP=F+'ly36.js';
const gal=(()=>{const src=fs.readFileSync(F+'gal2.jsx','utf8');const gv=(/const GRADE_VER\s*=\s*(\d+)/.exec(fs.readFileSync(W+'chess.jsx','utf8'))||[])[1]||1;
  const f=new Function('GRADE_VER','GAL_REV','GAL','KEPT_V','initGame','makeMove','uciToMove','toFEN','fromFEN','galWait',src+'\nreturn {galSeed,galRows,GAL_LONG,GAL_ME,GAL_FR};');
  return f(+gv,{},{},1,()=>({turn:'w'}),(g)=>g,()=>0,()=>'',()=>({turn:'w'}),async()=>1);})();
const seed=(()=>{const o=gal.galSeed('all');delete o.ct_keptgame;delete o.ct_evalcache;const s={};for(const k of Object.keys(o))s[k]=typeof o[k]==='string'?o[k]:JSON.stringify(o[k]);return s;})();
if(process.env.SEEDTEST){console.log(Object.keys(seed).map(k=>k+' '+seed[k].length).join('; '));process.exit(0);}
const L=require(W+'gates/lib');const OUT=F+'ly36/';
const ym=(t)=>{const d=new Date(t);return d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');};
const net=async(r)=>{const m=/\/pub\/player\/([^/]+)\/games(\/.*)?$/.exec(r.request().url());const who=m?decodeURIComponent(m[1]).toLowerCase():'',q=m&&m[2]||'';const all=gal.galRows(who);let a={games:[]};
  if(q==='/archives')a={archives:[...new Set(all.map(g=>ym(g.date)))].sort().map(x=>'https://api.chess.com/pub/player/'+who+'/games/'+x)};
  else if(q)a={games:all.filter(g=>'/'+ym(g.date)===q).map(g=>({url:'https://www.chess.com/game/live/'+Math.floor(g.date/1000),pgn:g.pgn,white:{username:g.white,result:'win'},black:{username:g.black,result:'resigned'},time_class:g.tc,rules:'chess',end_time:Math.floor(g.date/1000)}))};
  await r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(a)}).catch(()=>{});};
const READ=()=>{const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return [q.left,q.top,q.right,q.bottom].map(Math.round);};const q=(c)=>document.querySelector('[data-ct="'+c+'"]');const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};
  const rows=[...document.querySelectorAll('[data-ct="game-row"]')];const whole=rows.filter(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;}).length;const cv=document.createElement('canvas').getContext('2d');
  const cut=[];for(const e of document.querySelectorAll('input,textarea')){if(!vis(e)||e.value)continue;const c=getComputedStyle(e);cv.font=c.fontWeight+' '+c.fontSize+' '+c.fontFamily;const w=cv.measureText(e.placeholder||'').width,room=e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);if(w>room+0.5)cut.push((e.placeholder||'')+' '+Math.round(w)+' in '+Math.round(room));}
  for(const e of document.querySelectorAll('[data-ct="glist-col"] *,[data-ct="ana-wait"] *')){if(e.children.length||!vis(e))continue;const c=getComputedStyle(e);if(e.scrollWidth>e.clientWidth+1&&/hidden|clip/.test(c.overflowX)&&(e.textContent||'').trim())cut.push('"'+(e.textContent||'').trim().slice(0,30)+'" '+e.scrollWidth+' in '+e.clientWidth);}
  const menu=[...document.querySelectorAll('button')].filter(b=>vis(b)&&/^Menu/.test(b.getAttribute('aria-label')||'')).map(R),rail=R(q('tabbar'));const names=['glist-col','practice-row','add-games','glist-line','ana-wait','ana-board','ana-strip','ana-progress','ana-engines','ana-keep-open','ana-suggest','ana-stop'];const o={};for(const n of names){const e=q(n);if(e&&vis(e))o[n]=R(e);}
  return {in:innerWidth+'x'+innerHeight,rail,menu,rows:rows.slice(0,4).map(R),whole,cut,o,foot:document.getElementById('root').scrollHeight};};
const GEO={k:{geo:'w761h375',dpr:2},big:{geo:'w812h375',realInsets:'0,21,47,47',dpr:2},mid:{geo:'w667h375',dpr:2},small:{geo:'w568h320',dpr:2}};
const say=(n,m)=>console.log(n+' '+JSON.stringify(m));const snap=async(b,n)=>{await b.page.screenshot({path:OUT+n+'.png'});say(n,await b.page.evaluate(READ));};
async function one(t,g,wait,more){const G=GEO[g];const b=await L.launch(Object.assign({name:'ly36-'+(t||'now')+'-'+g,dev:false,store:Object.assign({ct_pool:'3',ct_ly36:t},seed)},G));await b.page.route(/api\.chess\.com/,net);await b.open();await b.home();await b.tile('Review');
  await b.page.waitForSelector('[data-ct="game-row"]',{timeout:12000}).catch(()=>{});await b.settle(1500);const n=(t||'now')+'-'+g;await snap(b,n+'-list');
  if(more){await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="glist-line"]'),r=document.getElementById('root');if(e&&r)r.scrollTop+=e.getBoundingClientRect().top-8;});await b.settle(400);await snap(b,n+'-games');await b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});}
  await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="add-games-toggle"]');if(e&&e.getAttribute('aria-expanded')!=='true')e.click();});await b.settle(500);
  if(more){await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="add-games"]'),r=document.getElementById('root');if(e&&r)r.scrollTop+=e.getBoundingClientRect().top-60;});await b.settle(300);await snap(b,n+'-add');}
  if(wait){await b.page.fill('[data-ct="paste-box"]',gal.GAL_LONG);await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="paste-analyze"]');if(e)e.click();});
    await b.page.waitForFunction(()=>{const e=document.querySelector('[data-ct="ana-progress"]');const m=e&&/move (\d+) of/.exec(e.textContent||'');return m&&+m[1]>=5;},null,{timeout:26000}).catch(()=>{});await b.settle(300);await snap(b,n+'-wait');
    await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="ana-stop"]');if(e)e.click();});await b.settle(300);await snap(b,n+'-stop');}
  console.log(n+' app errors '+JSON.stringify(b.errs.slice(0,3)));await b.close();}
(async()=>{const t0=Date.now();const plan=(process.env.PLAN?JSON.parse(process.env.PLAN):[['','k',1,1],['a','k',1,1],['b','k',1,1],['a','small',0,0],['b','small',0,0]]);
  for(const p of plan){if(Date.now()-t0>(p[2]?98000:126000)){console.log('left out '+p.join(','));continue;}try{await one(...p);}catch(e){console.log('THREW '+p.join(',')+' '+String(e&&e.message||e).slice(0,300));}console.log('   at '+Math.round((Date.now()-t0)/1000)+' s');}
  console.log('end true');process.exit(0);})();
