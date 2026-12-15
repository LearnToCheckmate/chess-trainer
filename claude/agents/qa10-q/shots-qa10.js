'use strict';
// shots-qa10.js OUTDIR : pictures and measurements for jobs/gate-12-clipping-assertion-cannot-fail-while-the-clamp-is-what-cuts-2026-09-30 (QA10's run question).
// CT_APP=<bundle> node claude/agents/qa10-q/shots-qa10.js <outdir>. Drives gate 12's own route (Puzzles -> first puzzle -> Hint) at 667x375, 568x320 and 761x375, reads every puzzle's
// displayed hint (gate 12's DISPLAY) at the real header's width and font, and sets the text of a chosen puzzle's hint into the REAL header (DOM text only, tagged in the file name)
// for: the 2-line case, the longest hint, then the two mock-ups (A: the header takes as many lines as the longest needs; B: two lines plus a 'more' tap that opens the full hint).
const G=__dirname+'/../../../gates';const L=require(G+'/lib.js');const P=require(G+'/drive/puzzles.js');const fs=require('fs'),path=require('path');
const SRC=fs.readFileSync(G+'/../chess.jsx','utf8');const E12=require(G+'/engine-extract.js');
const g12=fs.readFileSync(G+'/regress/12-hint.js','utf8');const a=g12.indexOf('const DISPLAY=(()=>{');const b2=g12.indexOf('})();',a)+5;
const DISPLAY=new Function('SRC','E12','require',g12.slice(a,b2)+';return DISPLAY;')(SRC,E12,require);
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});const res={};
const MEAS=`(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((x,y)=>y.width-x.width)[0];
 const h=document.querySelector('[data-ct="pz-hint-head"]');const hr=h&&h.getBoundingClientRect();const room=document.querySelector('[data-ct="pz-head-room"]');const rr=room&&room.getBoundingClientRect();
 const rail=(()=>{let e=h;while(e&&e!==document.body){const s=getComputedStyle(e);if(/(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1)return {sh:e.scrollHeight,ch:e.clientHeight};e=e.parentElement;}return null;})();
 const root=document.getElementById('root');
 return {board:g&&{x:+g.left.toFixed(1),y:+g.top.toFixed(1),w:+g.width.toFixed(1),h:+g.height.toFixed(1)},head:hr&&{x:+hr.left.toFixed(1),y:+hr.top.toFixed(1),w:+hr.width.toFixed(1),h:+hr.height.toFixed(1),sh:h.scrollHeight,ch:h.clientHeight,clamp:getComputedStyle(h).webkitLineClamp,fs:getComputedStyle(h).fontSize,lh:getComputedStyle(h).lineHeight},room:rr&&{h:+rr.height.toFixed(1),bottom:+rr.bottom.toFixed(1)},railOverflow:rail,rootOverflow:root.scrollHeight-root.clientHeight};})()`;
const TAG=(t)=>`(()=>{let d=document.getElementById('qa10tag');if(d)d.remove();d=document.createElement('div');d.id='qa10tag';d.textContent=${JSON.stringify('')}+${JSON.stringify(t)};d.style.cssText='position:fixed;right:4px;bottom:4px;z-index:99999;background:#b00020;color:#fff;font:700 10px/1.2 system-ui;padding:2px 5px;border-radius:3px;max-width:60vw;pointer-events:none';document.body.appendChild(d);})()`;
(async()=>{for(const geo of ['w667h375','w568h320','w761h375']){
  const b=await L.launch(L.geoOpts({geo,name:'qa10-'+geo}));await b.open();const R={};res[geo]=R;
  await P.states['train'](b);
  R.before=await b.page.evaluate(MEAS);
  await P.tapBtn(b,/^(\u{1F4A1} Hint|Hint)$/u,600);await b.settle(1200);
  R.natural=await b.page.evaluate(MEAS);
  R.natural.text=await b.page.evaluate(()=>(document.querySelector('[data-ct="pz-hint-head"]')||{}).textContent);
  await b.page.screenshot({path:`${OUT}/qa10-${geo}-natural-first-puzzle.png`});
  const need=await b.page.evaluate((D)=>{const h=document.querySelector('[data-ct="pz-hint-head"]');const cs=getComputedStyle(h),lh=parseFloat(cs.lineHeight);const pr=document.createElement('div');
    pr.style.cssText='position:absolute;visibility:hidden;width:'+h.clientWidth+'px;font:'+cs.font+';letter-spacing:'+cs.letterSpacing+';line-height:'+cs.lineHeight+';white-space:normal;';document.body.appendChild(pr);
    const rows=D.map(p=>{pr.textContent='\u{1F4A1} '+p.hint;return {id:p.id,hint:p.hint,need:Math.round(pr.getBoundingClientRect().height/lh)};});pr.remove();return {w:h.clientWidth,rows};},DISPLAY);
  const hist={};for(const r of need.rows)hist[r.need]=(hist[r.need]||0)+1;R.need={w:need.w,n:need.rows.length,hist,over2:need.rows.filter(r=>r.need>2).length};
  const max=Math.max(...need.rows.map(r=>r.need));const longest=need.rows.filter(r=>r.need===max).sort((x,y)=>y.hint.length-x.hint.length)[0];
  const two=need.rows.filter(r=>r.need===2).sort((x,y)=>x.hint.length-y.hint.length)[Math.floor(need.rows.filter(r=>r.need===2).length/2)];
  R.longest=longest;R.two=two;
  const setText=(t)=>b.page.evaluate((t)=>{const h=document.querySelector('[data-ct="pz-hint-head"]');h.textContent='\u{1F4A1} '+t;},t);
  // 1: a hint that fits two lines
  await setText(two.hint);await b.page.evaluate(TAG(`PICTURE: puzzle ${two.id}'s hint set into the real header (2 lines)`));await b.settle(300);R.twoM=await b.page.evaluate(MEAS);
  await b.page.screenshot({path:`${OUT}/qa10-${geo}-${two.id}-fits-two-lines.png`});
  // 2: the longest hint, cut by the 2-line clamp
  await setText(longest.hint);await b.page.evaluate(TAG(`PICTURE: puzzle ${longest.id}'s hint (the longest, ${max} lines) set into the real header`));await b.settle(300);R.longM=await b.page.evaluate(MEAS);
  await b.page.screenshot({path:`${OUT}/qa10-${geo}-${longest.id}-longest-cut.png`});
  if(max>2){
   // A: the header takes `max` lines
   await b.page.evaluate((n)=>{const h=document.querySelector('[data-ct="pz-hint-head"]');const room=document.querySelector('[data-ct="pz-head-room"]');const lh=parseFloat(getComputedStyle(h).lineHeight);h.style.webkitLineClamp=String(n);room.style.height=Math.ceil(n*lh)+'px';window.dispatchEvent(new Event('resize'));},max);
   await b.page.evaluate(TAG(`MOCK-UP A: header ${max} lines (CSS injected; puzzle ${longest.id})`));await b.settle(900);R.A=await b.page.evaluate(MEAS);
   await b.page.screenshot({path:`${OUT}/qa10-${geo}-${longest.id}-MOCKUP-A-${max}-lines.png`});
   // back to the real 2 lines for B
   await b.page.evaluate(()=>{const h=document.querySelector('[data-ct="pz-hint-head"]');const room=document.querySelector('[data-ct="pz-head-room"]');h.style.webkitLineClamp='2';room.style.height='';window.dispatchEvent(new Event('resize'));});await b.settle(700);
   // B: two lines and a 'more' tap that opens the full hint
   await b.page.evaluate((t)=>{const h=document.querySelector('[data-ct="pz-hint-head"]');const hr=h.getBoundingClientRect();
     const m=document.createElement('button');m.id='qa10more';m.textContent='more';m.style.cssText=`position:fixed;left:${hr.right-46}px;top:${hr.top+hr.height-17}px;z-index:99998;min-width:44px;height:20px;padding:0 6px;border-radius:10px;border:1px solid rgba(207,224,255,.6);background:#1c2a44;color:#cfe0ff;font:700 12px/1 system-ui`;document.body.appendChild(m);
     const pop=document.createElement('div');pop.id='qa10pop';pop.textContent='\u{1F4A1} '+t;pop.style.cssText=`position:fixed;left:${hr.left}px;top:${hr.bottom+4}px;width:${hr.width}px;z-index:99998;background:#16233b;border:1px solid rgba(207,224,255,.5);border-radius:10px;padding:8px 10px;color:#cfe0ff;font:700 13px/1.25 system-ui;box-shadow:0 6px 18px rgba(0,0,0,.6)`;document.body.appendChild(pop);},longest.hint);
   await b.page.evaluate(TAG(`MOCK-UP B: 2 lines + 'more' tap opens the full hint (injected; puzzle ${longest.id})`));await b.settle(300);R.B=await b.page.evaluate(MEAS);
   await b.page.screenshot({path:`${OUT}/qa10-${geo}-${longest.id}-MOCKUP-B-more-tap.png`});
  }
  await b.close();}
 fs.writeFileSync(OUT+'/measurements.json',JSON.stringify(res,null,1));console.log(new Date().toISOString(),'done');process.exit(0);
})().catch(e=>{console.error('FATAL',e);process.exit(1);});
