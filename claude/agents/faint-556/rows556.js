'use strict';
// rows556.js TASKS.json OUTDIR : the not-found rows of faint-556.tsv, found another way. For each task {mod,state,skin,pro,targets[]} it drives the gates/drive
// state at kunal761 (as shots556.js does), then for each target text finds every DOM text node that starts with it (ANY visibility, so off-screen and
// below-the-fold text is found too), reports how many were in the DOM and whether painted, scrolls each painted/offscreen one to the centre of its scroller
// and runs shots556.js's own MEASURE over the viewport, keeping the items that match the target. The MEASURE source is read out of shots556.js (not copied).
// A task may carry tap (a CSS selector clicked after the state) and pro (true/false, overriding the skin-0-means-Pro default).
// A target beginning with ~ is matched as a substring instead of a prefix.
// Result: OUTDIR/rows.jsonl, one object per (task,target): {dom:[{vis,rect}],items:[...]}.
const M=process.env.CT_GATES||__dirname+'/../../../gates';
const L=require(M+'/lib.js');const fs=require('fs');
const MODS={home:require(M+'/drive/home.js'),menu:require(M+'/drive/menu.js'),puzzles:require(M+'/drive/puzzles.js'),review:require(M+'/drive/review.js'),play:require(M+'/drive/play.js'),lesson:require(M+'/drive/lesson.js')};
const SEED=MODS.review.SEED||{};
const shots=fs.readFileSync(__dirname+'/shots556.js','utf8');const i0=shots.indexOf('const MEASURE=');const i1=shots.indexOf('\n};\n',i0)+3;const MSRC=shots.slice(i0+'const MEASURE='.length,i1);
const tasks=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const OUT=process.argv[3];fs.mkdirSync(OUT,{recursive:true});
const TMO=(process.env.TMO||90)*1000;
const FIND=`(async(targets)=>{const MEASURE=${MSRC};const out={};
  const vis=e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return {w:+r.width.toFixed(1),h:+r.height.toFixed(1),top:+r.top.toFixed(1),bottom:+r.bottom.toFixed(1),inView:r.width>=2&&r.height>=2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth,hidden:cs.visibility==='hidden'||cs.display==='none'};};
  for(const t of targets){const hits=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const s=n.textContent.trim();if(s&&((t[0]==='~'?s.includes(t.slice(1)):s.startsWith(t))||(t.length>=20&&t.startsWith(s.slice(0,40))&&s.length>=20)))hits.push(n.parentElement);}
    const dom=hits.map(vis);const items=[];
    for(const el of hits.slice(0,4)){try{el.scrollIntoView({block:'center',inline:'nearest'});}catch(e){}await new Promise(r=>setTimeout(r,450));
      const tt=t[0]==='~'?t.slice(1):t;const got=MEASURE().filter(i=>(t[0]==='~'?i.t.includes(tt):i.t.startsWith(tt.slice(0,20)))||(i.ct&&i.ct===el.getAttribute('data-ct')));for(const g of got)items.push(Object.assign(g,{scrolled:true}));}
    out[t]={dom,items};}
  return out;})`;
(async()=>{const t0=Date.now();
  for(const k of tasks){const tag=k.skin+'-'+k.mod+'.'+k.state;let b=null;const r={task:k,tag};
    try{b=await L.launch({geo:'kunal761',name:'t17-'+tag,dpr:1,pro:k.pro!==undefined?k.pro:k.skin==='0',store:Object.assign({ct_skin:k.skin},SEED)});
      await b.open();await Promise.race([MODS[k.mod].states[k.state](b),new Promise((_,j)=>setTimeout(()=>j(new Error('state timeout '+TMO/1000+'s')),TMO))]);
      if(k.tap){await b.page.locator(k.tap).first().click({timeout:8000});await b.settle(700);}   // optional: a selector tapped after the state (the signed-in Account sheet is button[title="Account"])
      await b.settle(500);
      r.skinBg=await b.page.evaluate(()=>getComputedStyle(document.body).backgroundColor+' | '+(document.getElementById('root')?getComputedStyle(document.getElementById('root')).backgroundColor:''));
      r.res=await b.page.evaluate(FIND+'('+JSON.stringify(k.targets)+')');r.ok=true;}
    catch(e){r.ok=false;r.err=String(e&&e.message||e).slice(0,300);}
    try{if(b)await b.close();}catch(e){}
    fs.appendFileSync(OUT+'/rows.jsonl',JSON.stringify(r)+'\n');console.error(new Date().toISOString(),tag,r.ok?'ok':r.err);}
  fs.writeFileSync(OUT+'/rows-done.txt','done '+tasks.length+' in '+Math.round((Date.now()-t0)/1000)+'s\n');process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
