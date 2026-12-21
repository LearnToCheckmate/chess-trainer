'use strict';
// HM3 (batch 18, B3): one picture per under-4.5 reading of the 556 table (claude/agents/faint-556/faint-556.tsv), at kunal761 (375x761, insets 51/31), dpr 2,
// a red box round the text. CT_APP=<bundle> node shoot-hm3.js <outdir>. The state drivers are gates/drive/*, as faint-556/shots556.js uses; the ratio
// printed is shots556.js's own MEASURE (own-text nodes, translucent layers composited, ancestor opacity multiplied), read from that file.
const M=process.env.CT_GATES||__dirname+'/../../../../gates';
const L=require(M+'/lib.js');const fs=require('fs');
const MODS={home:require(M+'/drive/home.js'),play:require(M+'/drive/play.js'),lesson:require(M+'/drive/lesson.js'),review:require(M+'/drive/review.js')};
const SEED=MODS.review.SEED||{};
const shots=fs.readFileSync(__dirname+'/../../faint-556/shots556.js','utf8');const i0=shots.indexOf('const MEASURE=');const i1=shots.indexOf('\n};\n',i0)+3;const MSRC=shots.slice(i0+'const MEASURE='.length,i1).trim().replace(/;$/,'');
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
const T=[ // [file stem, mod, state, skin, [texts to look for, first found wins]]
 ['01-clock-1-00','play','cpu-clock-m0','1',['1:00'],'rgb(20, 80, 26)'],['02-clock-1-00','play','cpu-clock-m0','0',['1:00'],'rgb(20, 80, 26)'],
 ['03-white-wins','play','pp-scholar-mate','1',['White wins','White won','Checkmate. White wins']],['04-white-wins','play','pp-scholar-mate','0',['White wins','White won','Checkmate. White wins']],
 ['05-takeback','play','cpu-resigned-more','1',['Takeback']],['06-takeback','play','cpu-resigned-more','0',['Takeback']],
 ['07-first-lesson','lesson','demo-end-lines','1',['\u2039 First lesson','First lesson']],['08-first-lesson','lesson','demo-end-lines','0',['\u2039 First lesson','First lesson']],
 ['09-google-G','home','home-wave','1',['G']],
 ['10-black-wins','play','pp-mate-more','1',['Black wins','Black won']]];
const FIND=`(async(cands,msrc,wantCol)=>{const MEASURE=eval('('+msrc+')');
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const all=[];let n;while(n=w.nextNode()){const s=n.textContent.trim();if(s)all.push([s,n.parentElement]);}
 const inV=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth;};
 for(const c of cands){const m=all.filter(([s,e])=>(c.length===1?s===c:s.includes(c))&&e.getBoundingClientRect().width>1);if(!m.length)continue;
  const hit=m.find(([s,e])=>inV(e)&&(!wantCol||getComputedStyle(e).color===wantCol))||m.find(([s,e])=>inV(e))||m[0];const el=hit[1];
  if(!inV(el)){try{el.scrollIntoView({block:'center',inline:'nearest'});}catch(e){}await new Promise(r=>setTimeout(r,500));}
  const effOp=()=>{let o=1;for(let e=el;e;e=e.parentElement){const x=parseFloat(getComputedStyle(e).opacity);if(!isNaN(x))o*=x;}return o;};
  {const t0=Date.now();while(effOp()<0.99&&Date.now()-t0<3000)await new Promise(r=>setTimeout(r,20));document.getAnimations().forEach(x=>{try{x.pause();}catch(e){}});}   /* the result card is up at opacity 1 for ~2.6 s and fades out in ~0.6 s: measure it at full opacity, animations paused */
  const r=el.getBoundingClientRect();const cs=getComputedStyle(el);const d=document.createElement('div');d.id='hm3-box';d.style.cssText='position:fixed;z-index:99999;pointer-events:none;border:2px solid #ff1a1a;border-radius:3px;left:'+(r.left-4)+'px;top:'+(r.top-3)+'px;width:'+(r.width+8)+'px;height:'+(r.height+6)+'px';document.body.appendChild(d);
  let op=1;for(let e=el;e;e=e.parentElement){const o=parseFloat(getComputedStyle(e).opacity);if(!isNaN(o))op*=o;}
  const got=MEASURE().filter(i=>i.t.startsWith(c.slice(0,12))||(el.getAttribute('data-ct')&&i.ct===el.getAttribute('data-ct')));
  return {found:c,text:hit[0].slice(0,60),color:cs.color,opacity:+op.toFixed(2),nMatches:m.length,rect:[r.left,r.top,r.width,r.height].map(x=>+x.toFixed(1)),got};}
 return {found:null,sample:all.map(a=>a[0]).slice(0,40)};})`;
(async()=>{const rows=[];
 const FAST=['03-white-wins','04-white-wins','10-black-wins'];const ONLY=process.env.CT_ONLY?process.env.CT_ONLY.split(','):null;let prev=[];try{prev=JSON.parse(fs.readFileSync(OUT+'/readings.json','utf8'));}catch(e){}
 for(const [stem,mod,state,skin,cands,col] of T){if(ONLY&&!ONLY.includes(stem))continue;let b=null;const r={stem,mod,state,skin};
  try{b=await L.launch({geo:'kunal761',name:'hm3-'+stem,dpr:2,pro:skin==='0',store:Object.assign({ct_skin:skin},SEED)});
   await b.open();await Promise.race([MODS[mod].states[state](b),new Promise((_,j)=>setTimeout(()=>j(new Error('state timeout 120s')),120000))]);if(!FAST.includes(stem))await b.settle(700);
   r.res=await b.page.evaluate(FIND+'('+JSON.stringify(cands)+','+JSON.stringify(MSRC)+','+JSON.stringify(col||null)+')');
   await b.page.screenshot({path:OUT+'/'+stem+'-'+(skin==='1'?'classic':'playful')+'.png'});r.ok=true;}
  catch(e){r.ok=false;r.err=String(e&&e.message||e).slice(0,300);}
  try{if(b)await b.close();}catch(e){}
  rows.push(r);console.error(stem,r.ok?JSON.stringify(r.res&&{f:r.res.found,txt:r.res.text,col:r.res.color,op:r.res.opacity,g:(r.res.got||[]).map(i=>[i.t,i.flat,i.min,i.op])}):r.err);}
 const merged=prev.filter(x=>!rows.some(y=>y.stem===x.stem)).concat(rows).sort((a,b)=>a.stem<b.stem?-1:1);fs.writeFileSync(OUT+'/readings.json',JSON.stringify(merged,null,1));process.exit(0);})();
