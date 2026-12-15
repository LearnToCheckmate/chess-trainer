'use strict';
// remainder556.js: shots556.js with CT_STATES (JSON list of mod.state), SKINS, PRO (1/0 override of the Pro stand-in), TMO (seconds) from the environment, for the three states that timed out and the not-found rows.
// shots.js MODE(pics|sweep) OUTDIR : drives the #550 app on main (ffc8fa2) through gates/drive states on kunal761 and se, skins Classic(1) and Playful(0).
const M=process.env.CT_GATES||__dirname+'/../../../gates';
const L=require(M+'/lib.js');const fs=require('fs');
const MODS={home:require(M+'/drive/home.js'),menu:require(M+'/drive/menu.js'),puzzles:require(M+'/drive/puzzles.js'),review:require(M+'/drive/review.js'),play:require(M+'/drive/play.js'),lesson:require(M+'/drive/lesson.js')};
const SEED=MODS.review.SEED||{};
const MODE=process.argv[2], OUT=process.argv[3]; fs.mkdirSync(OUT,{recursive:true});
const PICS=[['home','home'],['home','discover'],['menu','menu-look'],['puzzles','roadmap'],['puzzles','train'],['review','list-stored'],['review','summary'],['review','moves-ply10'],['play','setup'],['play','cpu-m0'],['lesson','intro'],['lesson','practice-m0']];
const ALL=[];for(const m of Object.keys(MODS))for(const s of Object.keys(MODS[m].states||{}))ALL.push([m,s]);
const WANT=new Set(JSON.parse(process.env.CT_STATES||'[]'));const LIST=ALL.filter(([m,s])=>WANT.has(m+'.'+s));
const MEASURE=()=>{
  const parse=c=>{const m=c&&c.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);return [p[0],p[1],p[2],p.length>3?p[3]:1];};
  const blend=(top,bot)=>{const a=top[3];return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1];};
  const lum=c=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c[0])+0.7152*f(c[1])+0.0722*f(c[2]);};
  const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);};
  const out=[];const seen=new Set();const W=innerWidth,H=innerHeight;
  const els=[...document.querySelectorAll('body *')];
  for(const el of els){
    const own=[...el.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');
    if(!own)continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>H||r.right<0||r.left>W)continue;
    const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')continue;
    let op=1;for(let e=el;e;e=e.parentElement){const o=parseFloat(getComputedStyle(e).opacity);if(!isNaN(o))op*=o;}
    if(op<0.05)continue;
    let fg=parse(cs.color);if(!fg)continue;
    const layers=[];let grads=[];let base=null;
    for(let e=el;e;e=e.parentElement){const s=getComputedStyle(e);const bg=parse(s.backgroundColor);
      if(s.backgroundImage&&s.backgroundImage!=='none'&&!/url\(/.test(s.backgroundImage))grads.push(...(s.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(parse).filter(Boolean));
      if(bg&&bg[3]>0){layers.push(bg);if(bg[3]>=0.99){base=bg;break;}}}
    let b=[18,22,28,1];for(let i=layers.length-1;i>=0;i--)b=blend(layers[i],b);
    const fgEff=blend([fg[0],fg[1],fg[2],fg[3]*op],b);
    let rmin=ratio(fgEff,b),rflat=rmin;
    for(const g of grads){const bb=blend(g,b);const fe=blend([fg[0],fg[1],fg[2],fg[3]*op],bb);rmin=Math.min(rmin,ratio(fe,bb));}
    const fs_=parseFloat(cs.fontSize),fw=parseInt(cs.fontWeight)||400;const large=fs_>=24||(fs_>=18.66&&fw>=700);const need=large?3:4.5;
    const key=own.slice(0,40)+'|'+cs.color+'|'+Math.round(rflat*10);if(seen.has(key))continue;seen.add(key);
    out.push({t:own.slice(0,60),fs:fs_,fw,fg:cs.color,op:+op.toFixed(2),bg:'rgb('+b.slice(0,3).map(Math.round).join(',')+')',flat:+rflat.toFixed(2),min:+rmin.toFixed(2),grad:grads.length>0,need,low:rmin<need,small:fs_<15,ct:el.getAttribute('data-ct')||'',font:cs.fontFamily.split(',')[0].replace(/["']/g,'')});
  }
  return out;
};
(async()=>{
  const res=[];const t0=Date.now();const done=new Set();try{for(const l of fs.readFileSync(OUT+'/'+MODE+'.jsonl','utf8').split('\n')){if(!l.trim())continue;const x=JSON.parse(l);if(x.ok)done.add(x.geo+'-skin'+x.skin+'-'+x.mod+'-'+x.state);}}catch(e){}
  for(const geo of (MODE==='try'?['kunal761']:['kunal761']))for(const skin of (process.env.SKINS||'1,0').split(',')){
    for(const [m,s] of LIST){
      const tag=geo+'-skin'+skin+'-'+m+'-'+s;if(done.has(tag))continue;let b=null;const r={geo,skin,mod:m,state:s};
      try{
        b=await L.launch({geo,name:'t15-'+tag,dpr:MODE==='pics'?2:1,pro:process.env.PRO!==undefined?process.env.PRO==='1':skin==='0',store:Object.assign({ct_skin:skin},SEED)});
        await b.open();await Promise.race([MODS[m].states[s](b),new Promise((_,j)=>setTimeout(()=>j(new Error('state timeout '+(process.env.TMO||60)+'s')),(process.env.TMO||60)*1000))]);
        await b.settle(500);
        if(MODE==='pics'||MODE==='try'){if(MODE==='try')r.items=await b.page.evaluate(MEASURE);await b.page.screenshot({path:OUT+'/'+tag+'.png'});r.ok=true;}
        else{r.items=await b.page.evaluate(MEASURE);r.ok=true;}
      }catch(e){r.ok=false;r.err=String(e&&e.message||e).slice(0,200);}
      try{if(b)await b.close();}catch(e){}
      res.push(r);fs.appendFileSync(OUT+'/'+MODE+'.jsonl',JSON.stringify(r)+'\n');
    }
  }
  fs.writeFileSync(OUT+'/'+MODE+'-done.txt','done '+res.length+' in '+Math.round((Date.now()-t0)/1000)+'s, ok '+res.filter(x=>x.ok).length+'\n');
  process.exit(0);
})().catch(e=>{fs.writeFileSync(OUT+'/'+MODE+'-done.txt','FATAL '+e);process.exit(1);});
