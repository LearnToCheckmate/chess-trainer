'use strict';
// the walk on the gate's own driver (gates/drive/android.js), as many screens as fit in its time; a screen with its answer on disk is not done again.
//   OUT=<folder> CT_APP=<bundle> [ONLY=<re on a screen>] [PAGES=<re on a page>] [MORE=w x h,...] [CONC=2] [BUDGET=120]
const WT='/home/user/chess-trainer/.claude/worktrees/agent-a049d9ea570b99802';const L=require(WT+'/gates/lib'),A=require(WT+'/gates/drive/android');const fs=require('fs'),path=require('path');
const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});const re=v=>process.env[v]?new RegExp(process.env[v]):null,ONLY=re('ONLY'),PG=re('PAGES');const slug=k=>k.replace(/[^a-z0-9]+/gi,'-').toLowerCase();
const pages=A.PAGES.filter(p=>!PG||PG.test(p.n)).concat((process.env.MORE||'').split(',').filter(Boolean).map(n=>{const [w,h]=n.split('x').map(Number);return {n,w,h,upright:h>w,screen:n,geo:null};}));
const B=+(process.env.BUDGET||120)*1000,t0=Date.now();const todo=A.SCREENS.filter(s=>(!ONLY||ONLY.test(s.k))&&!fs.existsSync(path.join(OUT,slug(s.k)+'.json')));
(async()=>{console.log('WALK '+todo.length+' to do');const start=()=>L.launch({geo:'w360h672',dev:false,name:'wb6w',store:{ct_pool:'2'}});
  const work=async()=>{let b=await start();for(let s;Date.now()-t0<B&&(s=todo.shift());){const t1=Date.now(),out={k:s.k,cells:{}};let fail='';
      try{await A.reach(b,s);for(const p of pages){await A.page(b,p);const m=await A.read(b);out.cells[p.n]={...m,judged:A.judge(s,p,m)};await b.page.screenshot({path:path.join(OUT,slug(s.k)+'-'+p.n+'.jpg'),type:'jpeg',quality:62});}out.errs=b.errs.slice(0,3);}
      catch(e){fail=String(e&&e.message||e).split('\n')[0].slice(0,220);try{await b.page.screenshot({path:path.join(OUT,slug(s.k)+'-FAILED.jpg'),type:'jpeg',quality:62});}catch(x){}}
      b.errs.length=0;if(!fail)fs.writeFileSync(path.join(OUT,slug(s.k)+'.json'),JSON.stringify(out));console.log('WALK '+s.k+' '+Math.round((Date.now()-t1)/1000)+' s'+(fail?' FAILED '+fail:''));
      if(fail){try{await b.close();}catch(e){}b=await start();}}
    try{await b.close();}catch(e){}};
  await Promise.all(Array.from({length:+(process.env.CONC||2)},work));console.log('WALK END '+Math.round((Date.now()-t0)/1000)+' s, '+todo.length+' left: '+todo.map(s=>s.k).join(' | '));process.exit(0);})();
