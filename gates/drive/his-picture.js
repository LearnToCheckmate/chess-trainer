// gates/drive/his-picture.js - WHERE THE ELEPHANT OF HIS PICTURE STANDS, HOWEVER THE PICTURE IS CUT, AND HOW WELL A LINE READS ON IT.
// [batch 18 #557, seat B58; jobs/the-front-page-gets-his-elephant-at-the-top-2026-12-24]
// His picture of question 335, a fort at sunset and an elephant on a chessboard, is on the front page in two cuts (site/pics/top-wide.webp for a wide screen, top-phone.webp, the right
// part of the same picture, for a phone) and under the name on two pictures (the shared link's and Google Play's banner). Each place cuts it to its own shape (object-fit: cover), and
// nothing of the elephant may be cut off or lie behind a word. A test cannot see an elephant, so its place is written down here once, in points of each file, and AT works out where
// that is on the screen. A LINE is read on what is painted: the words are taken out of the page, the page is photographed, and every point behind a line is held against the line's
// ink (gates/contrast.js reads the colours a page is made of, and a photo is none of them). Read by gate 636 and by gates/draw-share-picture.js.
'use strict';
// [left, top, right, bottom] of the elephant with its tower, its tusk and its round stone, in points of the file; the file is w by h
const ELEPHANT={'top-wide':{w:1672,h:941,box:[1062,90,1596,784]},'top-phone':{w:792,h:881,box:[183,30,716,724]}};
// in the page: AT([<the picture's selector>, ELEPHANT]) = the picture's own frame and the elephant in it, in points of the screen; whole says that the frame cuts nothing of it
const AT=([sel,all])=>{const i=document.querySelector(sel);if(!i||!i.naturalWidth)return null;const k=Object.keys(all).find(n=>(i.currentSrc||i.src).includes(n));if(!k)return null;const e=all[k],r=i.getBoundingClientRect(),c=getComputedStyle(i);
  const s=c.objectFit==='cover'?Math.max(r.width/i.naturalWidth,r.height/i.naturalHeight):r.width/i.naturalWidth,p=c.objectPosition.split(' ').map(v=>parseFloat(v)/100),x0=r.left+(r.width-i.naturalWidth*s)*p[0],y0=r.top+(r.height-i.naturalHeight*s)*p[1];
  const q=i.naturalWidth/e.w,b=e.box,o={l:x0+b[0]*q*s,t:y0+b[1]*q*s,r:x0+b[2]*q*s,b:y0+b[3]*q*s};
  return {file:k,frame:{l:r.left,t:r.top,r:r.right,b:r.bottom},right:x0+i.naturalWidth*s,at:o,whole:o.l>=r.left-0.5&&o.t>=r.top-0.5&&o.r<=r.right+0.5&&o.b<=r.bottom+0.5};};
// in the page: every line of words under `sel`, as it is broken on this screen: its words, its box from the top of the page, its ink and its size
const LINES=(sel)=>{const out=[],top=document.querySelector(sel);if(!top)return out;const w=document.createTreeWalker(top,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){if(!n.nodeValue.trim())continue;const c=getComputedStyle(n.parentElement);if(c.visibility==='hidden'||c.display==='none')continue;const g=document.createRange();g.selectNodeContents(n);
    for(const r of g.getClientRects())if(r.width>1&&r.height>1)out.push({t:n.nodeValue.replace(/\s+/g,' ').trim().slice(0,34),l:r.left+scrollX,y:r.top+scrollY,r:r.right+scrollX,b:r.bottom+scrollY,ink:c.color,px:parseFloat(c.fontSize)});}
  return out;};
const NO_WORDS='*{color:transparent!important;text-shadow:none!important}';   // the page with its words taken out; what is painted behind them stays
const lum=(c)=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);});return .2126*f[0]+.7152*f[1]+.0722*f[2];};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
// the weakest contrast of each line over every point behind it, in a PNG of the page without its words that begins at (x0, y0) of the page, one point a pixel
function read(png,lines,x0,y0){const p=require('../../store/icon').readPng(png);return lines.map(o=>{const ink=(/^rgb\((\d+), (\d+), (\d+)\)$/.exec(o.ink)||[]).slice(1).map(Number);let low=ink.length===3?99:0,at=null,n=0;
  for(let y=Math.max(0,Math.floor(o.y-y0));y<Math.min(p.h,Math.ceil(o.b-y0));y++)for(let x=Math.max(0,Math.floor(o.l-x0));x<Math.min(p.w,Math.ceil(o.r-x0));x++){const i=(y*p.w+x)*p.n,c=[p.px[i],p.px[i+1],p.px[i+2]];n++;const r=ratio(ink,c);if(r<low){low=r;at=[x+x0,y+y0,'rgb('+c.join(',')+')'];}}
  return Object.assign({},o,{low:n?Math.round(low*100)/100:0,at,n});});}
// how wide and tall a WebP file is, read from its own first bytes
function webpSize(b){if(b.toString('latin1',0,4)!=='RIFF'||b.toString('latin1',8,12)!=='WEBP')return null;const k=b.toString('latin1',12,16);
  if(k==='VP8 ')return {w:b.readUInt16LE(26)&0x3fff,h:b.readUInt16LE(28)&0x3fff};if(k==='VP8L'){const v=b.readUInt32LE(21);return {w:(v&0x3fff)+1,h:((v>>14)&0x3fff)+1};}
  return k==='VP8X'?{w:b.readUIntLE(24,3)+1,h:b.readUIntLE(27,3)+1}:null;}
module.exports={ELEPHANT,AT,LINES,NO_WORDS,ratio,read,webpSize};
