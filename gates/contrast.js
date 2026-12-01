'use strict';
// gates/contrast.js - THE CONTRAST MEASURE OVER A WHOLE SCREEN [#554, jobs/the-really-faint-text-made-readable-leaving-the-board-letters-and-switched-off-buttons-2026-11-18].
// Shared by gates/drive/sweep.js (CT_SWEEP_MEASURE=contrast) and gates/regress/290-faint-text-is-readable.js, so the sweep and the gate read
// the same thing. COMP is gate 144's compositor (read out of that gate's source, not copied); LOW, evaluated after COMP, lists every visible
// element with its own text under its line (4.5 to 1, 3 to 1 for large text), the leave-outs counted, and the readings it cannot trust apart.
const fs=require('fs'),path=require('path');
const COMP=(()=>{try{const s144=fs.readFileSync(path.join(__dirname,'regress','144-readable-everywhere.js'),'utf8');return new Function('return `'+/const COMP=`([\s\S]*?)`;\n/.exec(s144)[1]+'`')();}catch(e){return null;}})();
const LOW=`(()=>{const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||''));let seen=0;const left={coords:0,off:0,covered:0,icons:0};const low=[];const unsure=[];
  for(const el of document.querySelectorAll('body *')){if(el.closest('svg'))continue;const txt=[...el.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();if(!txt)continue;
    const r=el.getBoundingClientRect();if(r.width<=0||r.height<=0||r.bottom<=0||r.right<=0||r.left>=innerWidth||r.top>=innerHeight)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0||cs.display==='none')continue;
    seen++;if(bd.some(g=>g.contains(el))&&/^[a-h1-8]$/.test(txt)){left.coords++;continue;}
    if(!/[\\p{L}\\p{N}]/u.test(txt)){left.icons++;continue;}
    const btn=el.closest('button,[role="button"]');if(btn&&(btn.disabled||btn.getAttribute('aria-disabled')==='true')){left.off++;continue;}
    const cx=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),cy=Math.min(innerHeight-1,Math.max(0,r.top+r.height/2));const h=document.elementFromPoint(cx,cy);if(h&&!(h===el||el.contains(h)||h.contains(el))){left.covered++;continue;}
    const f=parseFloat(cs.fontSize),w=parseInt(cs.fontWeight,10)||400;const large=f>=24||(f>=18.66&&w>=700);const line=large?3:4.5;
    let m=null;try{m=window.__ctCR(el);}catch(e){}if(!m||m.ratio>=line)continue;
    let outside=null;{const tx=r.left+r.width/2,ty=r.top+r.height/2;for(let n=el.parentElement;n&&n!==document.body;n=n.parentElement){const ns=getComputedStyle(n);const painted=(ns.backgroundImage&&ns.backgroundImage!=='none')||!/rgba\\(\\d+, \\d+, \\d+, 0\\)|transparent/.test(ns.backgroundColor);if(!painted)continue;const q=n.getBoundingClientRect();if(tx<q.left||tx>q.right||ty<q.top||ty>q.bottom){outside=(n.getAttribute('data-ct')||n.tagName.toLowerCase());break;}if(/rgb\\(/.test(ns.backgroundColor)&&!/rgba/.test(ns.backgroundColor))break;}}
    const c=el.closest('[data-ct]');(outside?unsure:low).push({outside,t:txt.slice(0,40),ratio:m.ratio,line,px:Math.round(f*10)/10,ct:c?c.getAttribute('data-ct'):null,ink:m.ink,inkEff:m.inkEff,bg:m.bg});}
  return {seen,left,low,unsure};})()`;
module.exports={COMP,LOW};
