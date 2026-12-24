'use strict';
// gates/drive/drawn.js - THE SIZE A WORD AND A BUTTON ARE DRAWN AT, read one way by every gate that asks for 12 points or for 44.
//
// WHY [#557 batch 18 B5, WB6; the final read's T1, scratchpad/readers/out/tests.md, 23 Dec 2026]. getComputedStyle(e).fontSize is the size the page STATES.
// Where a box round the word is drawn scaled (CSS zoom, a transform, the scale property) that is not the size on the glass: held sideways, New game said 12 and
// drew 9, and Home at 320x568 says 12 and draws 10.2. Gates 422, 144 and 475 read the stated size, printed "no text under 12: none", and let both stand.
//
// HOW A GATE USES IT. gates/lib.js puts it on every page it opens, on every navigation, as window.__ctDrawn, beside __ctLeaf - so inside a page function:
//   __ctDrawn.px(e)            the font size of e as drawn; __ctDrawn.px(e,'::after') of what its CSS draws
//   __ctDrawn.scale(e)         the product of every zoom and every transform's scale on e and on the boxes round it (1: drawn as stated)
//   __ctDrawn.reach(e)         the control as drawn and as a finger meets it: {met, w, h, rw, rh, x, y, l, r, t, b}; w and h are the drawn box, rw and rh the
//                              walk from its middle outwards, half a point at a time, while e (or a child) is the topmost thing there
//   __ctDrawn.small(want,skip) every control of the screen a finger meets at its middle that takes a tap over less than `want` either way: {n, small:[...]};
//                              skip: a selector for a layer that is not the app's own (a developer's tool)
// A BOX NEEDS NO SCALING: getBoundingClientRect and elementFromPoint already speak in points on the glass. Only the font size is stated.
// TEXT IN A PICTURE (svg) is scaled by the picture's own viewBox and groups too (getCTM), then by the boxes round the picture.
// OLDER BROWSERS gave a computed font size with the zoom already in it; which kind this one is is asked of a box of its own, as the app asks (_tabLabelFit).
// WHAT CHECKS THIS READING: gate 502 measures the same words a second way, by the width a line takes on the page over the width it takes on a canvas.
const IN_PAGE=()=>{try{if(window.__ctDrawn)return;
  const r1=v=>Math.round(v*10)/10;let zr=null;
  const zoomIn=()=>{if(zr===null&&document.body){const t=document.createElement('span');t.style.cssText='position:absolute;visibility:hidden;font-size:20px;zoom:0.5';document.body.appendChild(t);zr=Math.abs(parseFloat(getComputedStyle(t).fontSize)-10)<0.6;t.remove();}return zr===true;};
  const sc=(e,zoom)=>{let z=1;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const c=getComputedStyle(p),v=parseFloat(c.zoom);if(zoom&&v>0)z*=v;
    if(c.transform&&c.transform!=='none'){try{const m=new DOMMatrixReadOnly(c.transform);z*=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))||1;}catch(x){}}if(c.scale&&c.scale!=='none'){const s=parseFloat(c.scale);if(s>0)z*=s;}}return z;};
  const scale=(e)=>sc(e,true);
  const px=(e,ps)=>{const f=parseFloat(getComputedStyle(e,ps||null).fontSize);const svg=e.closest&&e.closest('svg');
    if(svg&&e!==svg){let k=1;try{const m=e.getCTM();if(m)k=Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))||1;}catch(x){}return f*k*sc(svg,!zoomIn());}return f*sc(e,!zoomIn());};
  const reach=(e,far)=>{const q=e.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2,N=(far||200)*2;
    const strip=e.closest('[data-mstrip]'),band=(h,x)=>{if(!strip||!h.closest('[data-ct^="strip-tapband-"]'))return false;const m=document.elementFromPoint(x,cy);return !!m&&(m===e||e.contains(m));};   // LY34 (gate 475's own reading until WB6 made it this one): a tap on a band of Review's strip goes to the move in its column
    const own=(x,y)=>{if(!(x>=0&&y>=0&&x<innerWidth&&y<innerHeight))return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h)||band(h,x));};
    const walk=(dx,dy)=>{let n=0;while(n<N&&own(cx+dx*(n+1)*0.5,cy+dy*(n+1)*0.5))n++;return n*0.5;};const met=own(cx,cy);const up=met?walk(0,-1):0,dn=met?walk(0,1):0,lf=met?walk(-1,0):0,rt=met?walk(1,0):0;
    return {met,w:r1(q.width),h:r1(q.height),rw:r1(lf+rt),rh:r1(up+dn),up:r1(up),dn:r1(dn),x:r1(cx),y:r1(cy),l:r1(cx-lf),r:r1(cx+rt),t:r1(cy-up),b:r1(cy+dn),top:r1(q.top)};};
  const shown=(e)=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const small=(want,skip)=>{let n=0;const out=[];for(const e of document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[role=tab],[role=switch]')){if(!shown(e)||e.disabled||(skip&&e.closest(skip)))continue;const m=reach(e,30);if(!m.met)continue;n++;
      if(m.rh<want||m.rw<want)out.push({n:((e.innerText||'').replace(/\s+/g,' ').trim()||e.getAttribute('aria-label')||e.getAttribute('title')||e.getAttribute('placeholder')||e.type||e.tagName).slice(0,34),ct:e.getAttribute('data-ct')||'',d:m.w+'x'+m.h,r:m.rw+'x'+m.rh,y:m.top});}return {n,small:out};};
  window.__ctDrawn={scale,px,reach,small,shown};}catch(e){}};
module.exports={IN_PAGE};
