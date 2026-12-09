'use strict';
// claude/agents/faint-555/pixel-read-555.js - #555 B2, jobs/the-really-faint-text-made-readable-leaving-the-board-letters-and-switched-off-
// buttons-2026-11-18: the rows the computed-style sweep (shots555.js MEASURE) left failing, settled by a PIXEL read of the rendered text
// against the background actually painted under it. The sweep composites the text colour over the first opaque background-COLOR it finds
// up the tree; a background-IMAGE (a gradient) or a sibling layer painted under the text is invisible to it, so a dark ink on a light bar can
// read 1.05 there. Here: the text node's own box (a Range) is cut out of a real screenshot, the background is the most common colour in
// that box, the ink is the mean of the 3% of pixels farthest from it in luminance (the glyph cores; anti-aliased edges excluded), and the
// ratio is WCAG's on those two. Both skins at kunal761. Usage: CT_APP=<bundle> node claude/agents/faint-555/pixel-read-555.js
const path=require('path');const G=path.resolve(__dirname,'../../../gates');
const L=require(G+'/lib');const P=require(G+'/drive/play');const R=require(G+'/drive/review');
const SKINS=[['Classic',{store:{ct_skin:'1'}}],['Playful',{pro:true,store:{ct_skin:'0'}}]];
const CASES=[
  ['1:00 (the running clock)',b=>P.states['cpu-clock-m0'](b),'^1:00$','[data-ct="pbar-clock"]'],
  ['White wins (after the mate)',b=>P.states['pp-scholar-mate'](b),'^White wins$',null],
  ['by checkmate (after the mate)',b=>P.states['pp-scholar-mate'](b),'by checkmate',null],
  ['by checkmate (Review, last move)',b=>R.states['moves-last'](b),'by checkmate',null],
  ['Black wins (pp-mate-more)',b=>P.states['pp-mate-more'](b),'^Black wins',null],
];
const box=(b,re,sel)=>b.page.evaluate(({re,sel})=>{const rx=new RegExp(re);const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=(n.textContent||'').trim();if(!rx.test(t))continue;const el=n.parentElement;if(sel&&!el.closest(sel))continue;
    const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(r.width<2||r.height<2)continue;
    const cs=getComputedStyle(el);if(cs.visibility==='hidden')continue;out.push({t,x:r.x,y:r.y,w:r.width,h:r.height,color:cs.color,fs:cs.fontSize,fw:cs.fontWeight});}
  return out;},{re,sel});
const pix=(b,png,r)=>b.page.evaluate(async({d,r})=>{const img=new Image();img.src='data:image/png;base64,'+d;await img.decode();const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
  const g=c.getContext('2d');g.drawImage(img,0,0);const X=Math.max(0,Math.floor(r.x)),Y=Math.max(0,Math.floor(r.y)),W=Math.min(img.width-X,Math.ceil(r.w)),H=Math.min(img.height-Y,Math.ceil(r.h));
  const px=g.getImageData(X,Y,W,H).data;const L=(R,Gr,B)=>{const f=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(R)+0.7152*f(Gr)+0.0722*f(B);};
  const cnt=new Map();const all=[];for(let i=0;i<px.length;i+=4){const k=(px[i]>>2)+','+(px[i+1]>>2)+','+(px[i+2]>>2);cnt.set(k,(cnt.get(k)||0)+1);all.push([px[i],px[i+1],px[i+2]]);}
  const top=[...cnt.entries()].sort((a,c)=>c[1]-a[1])[0][0].split(',').map(v=>(+v<<2)+2);const lb=L(...top);
  all.sort((a,c)=>Math.abs(L(...c)-lb)-Math.abs(L(...a)-lb));const k=Math.max(1,Math.round(all.length*0.03));const ink=[0,1,2].map(j=>all.slice(0,k).reduce((s,p)=>s+p[j],0)/k);const li=L(...ink);
  const ratio=(Math.max(lb,li)+0.05)/(Math.min(lb,li)+0.05);return {bg:top,ink:ink.map(Math.round),ratio:+ratio.toFixed(2),n:all.length};},{d:png.toString('base64'),r});
(async()=>{for(const [skin,opt] of SKINS){for(const [name,go,re,sel] of CASES){
  const b=await L.launch(Object.assign({geo:'kunal761',name:'pix-'+skin},opt));await b.open();let err=null,rows=[];
  try{await go(b);await b.settle(1500);rows=await box(b,re,sel);}catch(e){err=String(e).slice(0,140);}
  if(!rows.length){console.log(skin+'\t'+name+'\tNOT FOUND\t'+(err||''));await b.close();continue;}
  const shot=await b.page.screenshot();
  for(const r of rows){const p=await pix(b,shot,r);console.log([skin,name,JSON.stringify(r.t),'css '+r.color+' '+r.fs+'/'+r.fw,'bg rgb('+p.bg+')','ink rgb('+p.ink+')','PIXEL '+p.ratio,p.ratio>=4.5?'MEETS 4.5':'UNDER 4.5','box '+[r.x,r.y,r.w,r.h].map(v=>Math.round(v)).join(',')].join('\t'));}
  await b.close();}}process.exit(0);})();
