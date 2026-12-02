// claude/agents/audit/aud48-dump.js - jobs/app-audit-findings-2026-11-11 (item 48): per state, a DOM dump (every visible control's box, text under 12.5px, ellipsised text, inner scrollers, page overflow, tabs, screen text) as OUT/<state>.json plus a screenshot OUT/<state>.png.
// Run from gates/ (as the #554 dumps were): OUT=<dir> CT_APP=<bundle> CT_SRC=<the chess.jsx it was built from> [ST=state,state] node ../claude/agents/audit/aud48-dump.js  (ST narrows the run; one browser at a time).
const G=require('path').join(__dirname,'..','..','..','gates')+'/';const L=require(G+'lib');const H=require(G+'drive/home');const M=require(G+'drive/menu');
const LS=require(G+'drive/lesson');const PZ=require(G+'drive/puzzles');const R=require(G+'drive/review');const P=require(G+'drive/play');
const fs=require('fs');const OUT=process.env.OUT;
const DUMP=()=>{const vis=(e)=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity===0)return false;return r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
  const R=(x)=>Math.round(x*10)/10;const lab=(e)=>((e.getAttribute('aria-label')||e.getAttribute('title')||e.innerText||'').replace(/\s+/g,' ').trim()).slice(0,40);
  const ctl=[...document.querySelectorAll('button,[role=button],a,input,select')].filter(vis).map(e=>{const r=e.getBoundingClientRect();return {t:lab(e),ct:e.getAttribute('data-ct'),x:R(r.left),y:R(r.top),w:R(r.width),h:R(r.height),hit44:e.classList.contains('ct-hit44')};});
  const small=[];const ell=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=(n.nodeValue||'').trim();if(!t)continue;const e=n.parentElement;if(!e||!vis(e))continue;const fsz=parseFloat(getComputedStyle(e).fontSize);if(fsz<12.5)small.push({t:t.slice(0,40),fs:fsz,ct:e.getAttribute('data-ct')});}
  for(const e of document.querySelectorAll('body *')){if(!vis(e))continue;const s=getComputedStyle(e);if(s.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)ell.push({t:(e.innerText||'').slice(0,40),sw:e.scrollWidth,cw:e.clientWidth,ct:e.getAttribute('data-ct')});}
  const scr=[...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return /(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1&&vis(e);}).map(e=>({ct:e.getAttribute('data-ct')||e.id||e.tagName,sh:e.scrollHeight,ch:e.clientHeight}));
  const root=document.getElementById('root');let bottom=0;const wk=(el,d)=>{for(const c of el.children){const st=getComputedStyle(c);if(st.position==='fixed'||st.position==='absolute')continue;const r=c.getBoundingClientRect();if(r.height>0)bottom=Math.max(bottom,r.bottom);if(d<4)wk(c,d+1);}};if(root)wk(root,0);
  const tabs=[...document.querySelectorAll('[role=tab],[data-ct^="tab-"]')].filter(vis).map(e=>({t:lab(e),sel:e.getAttribute('aria-selected')||e.getAttribute('aria-current'),c:getComputedStyle(e).color}));
  return {vw:innerWidth,vh:innerHeight,over:R(bottom-innerHeight),ctl,small:small.slice(0,60),ell,scr,tabs,text:(document.body.innerText||'').replace(/\s+/g,' ').slice(0,1500)};};
const ST={
 home:[ 'kunal761',async b=>{await H.states['home'](b);}],
 'home-bottom':['kunal761',async b=>{await H.states['home-bottom'](b);}],
 'menu-discover':['kunal761',async b=>{await M.states['menu-discover'](b);}],
 'menu-look':['kunal761',async b=>{await M.states['menu-look'](b);}],
 'menu-look-se':['se',async b=>{await M.states['menu-look'](b);}],
 'home-look':['kunal761',async b=>{await H.states['home-look'](b);}],
 'home-wave':['kunal761',async b=>{await H.states['home-wave'](b);}],
 'home-gallery':['kunal761',async b=>{await H.states['home-gallery'](b);}],
 'practice-correct':['kunal761',async b=>{await LS.states['practice-correct'](b);}],
 longnote:['kunal761',async b=>{await LS.states['longnote'](b);}],
 'kg-demo-end':['kunal761',async b=>{await LS.states['kg-demo-end'](b);}],
 'demo-end-lines':['kunal761',async b=>{await LS.states['demo-end-lines'](b);}],
 'demo-more':['kunal761',async b=>{await LS.states['demo-more'](b);}],
 rankup:['kunal761',async b=>{await PZ.states['rankup'](b);}],
 'roadmap-bottom':['kunal761',async b=>{await PZ.states['roadmap-bottom'](b);}],
 'moves-ply0':['kunal761',async b=>{await R.states['moves-ply0'](b);}],
 summary:['kunal761',async b=>{await R.states['summary'](b);}],
 'list-stored':['kunal761',async b=>{await R.states['list-stored'](b);}],
 'stored-review':['kunal761',async b=>{await R.states['stored-review'](b);}],
 setup:['kunal761',async b=>{await P.states['setup'](b);}],
 'cpu-resigned':['kunal761',async b=>{await P.states['cpu-resigned'](b);}],
 'setup-land':['w761h375',async b=>{await P.states['setup'](b);}],
 'home-land':['w761h375',async b=>{await H.states['home'](b);}],
 'drill-from-review':['kunal761',async b=>{await b.page.evaluate(()=>{const C=(f,u)=>({fen:f,uci:u,label:'Mistake',played:'Kf1',ts:1,last:null,wc:{g:'Mistake',drop:15,v:1}});localStorage.setItem('ct_mymistakes',JSON.stringify([C('6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1','d1d5'),C('6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w - - 0 1','d1d5'),C('6k1/5ppp/8/8/3q4/8/5PPP/3R2K1 w - - 0 1','d1d4')]));});await b.open();await b.tapCt('tile-ic-analyze');await b.settle(600);await b.tapText(/^Practice your mistakes/);await b.settle(1500);}],
 'review-list-drillcard':['kunal761',async b=>{await b.page.evaluate(()=>{const C=(f,u)=>({fen:f,uci:u,label:'Mistake',played:'Kf1',ts:1,last:null,wc:{g:'Mistake',drop:15,v:1}});localStorage.setItem('ct_mymistakes',JSON.stringify([C('6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1','d1d5'),C('6k1/5ppp/8/3q4/8/8/5PPP/3R2K1 w - - 0 1','d1d5'),C('6k1/5ppp/8/8/3q4/8/5PPP/3R2K1 w - - 0 1','d1d4')]));});await b.open();await b.tapCt('tile-ic-analyze');await b.settle(1200);}],
 'online-puzzles':['kunal761',async b=>{await PZ.states['roadmap-bottom'](b);await b.tapText(/Online puzzles/);await b.settle(2500);}],
};
L.run(async()=>{const pick=(process.env.ST||Object.keys(ST).join(',')).split(',');
 for(const k of pick){const [geo,fn]=ST[k];const b=await L.launch({geo,name:'aud-'+k,store:{ct_pool:'3'}});await b.open();let err=null,d=null;
  try{await fn(b);await b.settle(900);d=await b.page.evaluate(DUMP);await b.page.screenshot({path:OUT+'/'+k+'.png'});}catch(e){err=String(e.message||e).slice(0,200);}
  fs.writeFileSync(OUT+'/'+k+'.json',JSON.stringify({k,geo,err,d},null,1));L.note(k+' '+geo+(err?' ERR '+err:' ok'));await b.close();}
},'aud-dump');
