'use strict';
// gates/drive/start-scene.js - the scene at the start on Home (HM30, batch 18 #557, B62; story US-R453), stopped at a moment. Written for gate 637, used by gate 593 (TC-LY39l).
//
// THE SCENE HAS NO SWITCH FOR A TEST, and needs none: it draws one moment for every frame the browser gives it, by the time that comes with the frame. HOLD puts another clock behind requestAnimationFrame, which goes
// 48 milliseconds a frame until the moment asked for and then stands still, so the app itself draws that moment, over and over. When it begins is seen by the first thing it draws: it clears its canvas.
//   await S.init(b)                 before b.open(): the clock is there from the first frame on; the scene waits at its beginning
//   await S.noWorker(b)             before b.open(): the worker stays out, so b.ctx.route sees every picture asked for
//   await S.hold(b)                 on a page that is open: the clock is put in and the scene begun again
//   await S.at(b,1.62)              the scene stands at that second of its own (it only goes forwards); past its end: true when it has ended
//   await S.again(b)                it begins anew, by the click a touch on the stage makes
//   window.__scene.late(10000)      the next frame comes ten seconds late; the scene may take fifty thousandths of a second of it, no more
//   await S.read(b)                 where the stage, the canvas and the last picture are
//   await S.ink(b,40)               where the ink on the canvas is; S.whole(b): is any of the pieces ever cut
//   await S.his(b,1.62)             the scene AS HE SAW IT (gates/fixtures/start-scene: his drawings and the function that moves them, on elements of the page) at that second, in the same stage, in the place of the app's
//   S.at(b,t).. S.photo(b)          the part of the page round the stage, as a PNG; S.unlike(b,png,png) how much two of them differ
const fs=require('fs'),path=require('path'),DIR=path.join(__dirname,'..','fixtures','start-scene');
// the drawings by the number the program has for each: the sheet's order (gates/add-start.py NAMES), then the last
const NAMES='0-1-0 0-1-2 0-1-4 0-1-6 1-2-0 1-2-2 1-2-4 1-2-6 2-3-0 2-3-2 2-3-4 2-3-6 3-0-0 3-0-2 3-0-4 3-0-6 3-5-1 3-5-2 3-5-6 3-5-8 5-6-7 5-6-8 7-9-4 trumpet-base trumpet-trunk 7-9-8'.split(' ');
const PAR=.6429,E='[data-ct="home-elephant"]';   // the pawn's width over its height, as it was given (use.txt)
const CLOCK=()=>{if(window.__scene)return;const R=window.requestAnimationFrame.bind(window),P=CanvasRenderingContext2D.prototype,C=P.clearRect;let real=-1,now=1000,from=null,goal=0;
  window.__scene={to:(s)=>{goal=s*1000;},at:()=>from===null?-1:(now-from)/1000,again:()=>{from=null;goal=0;},late:(ms)=>{now+=ms;if(from!==null)from+=ms-50;goal=Math.max(goal,now-from);},drawn:0};
  P.clearRect=function(...a){if(this.canvas.isConnected&&this.canvas.closest('[data-ct="home-elephant"]')){if(from===null)from=now;window.__scene.drawn++;}return C.apply(this,a);};
  window.requestAnimationFrame=(f)=>R((ms)=>{if(ms!==real){real=ms;now=Math.min(now+48,from===null?Infinity:from+goal);}f(now);});};
const two=(b)=>b.page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))));
const begun=(b,ms)=>b.page.waitForFunction(()=>window.__scene.at()>=0,null,{timeout:ms||12000}).then(()=>true,()=>false);
const init=(b)=>b.ctx.addInitScript(CLOCK);
const again=async(b)=>{await b.page.evaluate((e)=>{window.__scene.again();document.querySelector('.ct-intro').parentElement.click();},E);return begun(b);};
// a launch whose pictures are held back or refused on the line: no worker, which would ask for them by itself, where no test can hold them (before b.open())
const noWorker=(b)=>b.ctx.addInitScript(()=>{try{ServiceWorkerContainer.prototype.register=()=>new Promise(()=>{});}catch(e){}});
const hold=async(b)=>{await b.page.evaluate(CLOCK);return again(b);};
async function at(b,t){await b.page.evaluate((t)=>window.__scene.to(t),t);const ok=await b.page.waitForFunction(([t,e])=>Math.abs(window.__scene.at()-t)<1e-6||!!document.querySelector(e+'[data-end="1"]'),[t,E],{timeout:15000}).then(()=>true,()=>false);await two(b);return ok&&b.page.evaluate((e)=>!!document.querySelector(e+'[data-end="1"]'),E);}
const read=(b)=>b.page.evaluate((E)=>{const r2=(v)=>Math.round(v*100)/100,q=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r2(r.left),y:r2(r.top),w:r2(r.width),h:r2(r.height)};},st=document.querySelector('.ct-intro'),e=document.querySelector(E),c=e&&e.querySelector('canvas'),im=e&&e.querySelector('img'),h=document.querySelector('[data-ct="home-scroller"]'),op=(x)=>x?+getComputedStyle(x).opacity:null;
  return {stage:q(st),on:!!e,end:!!e&&e.dataset.end==='1',canvas:q(c),px:c?[c.width,c.height]:null,last:q(im),lastOp:op(im),lastIn:!!im&&im.complete&&im.naturalWidth>0,light:op(e&&e.children[0]),shade:op(e&&e.children[1]),parts:e?e.children.length:0,queen:document.querySelectorAll('.ct-qdrop').length,pawns:document.querySelectorAll('.ct-topl,.ct-topr').length,svgs:st?st.querySelectorAll('svg').length:0,
    wide:h?h.scrollWidth-h.clientWidth:null,tall:h?h.scrollHeight-h.clientHeight:null,vw:innerWidth,vh:innerHeight,dpr:devicePixelRatio};},E);
const url=(n)=>'data:image/webp;base64,'+fs.readFileSync(path.join(DIR,n+'.webp')).toString('base64');
async function his(b,t){if(!b.__his){b.__his=true;await b.page.addScriptTag({content:fs.readFileSync(path.join(DIR,'scene.js'),'utf8')});await b.page.evaluate((o)=>{window.__drawings=o;},{art:Object.fromEntries(NAMES.slice().sort().map(n=>[n,url(n)])),pawn:url('pawn')});}
  await b.page.evaluate(async([par,t,E])=>{const st=document.querySelector('.ct-intro');let h=document.getElementById('his-scene');if(!h){h=document.createElement('div');h.id='his-scene';h.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';st.appendChild(h);
      window.__his=window.__scene4(h,{...window.__drawings,par},{});await Promise.all([...h.querySelectorAll('img')].map(i=>i.decode()));}
    document.querySelector(E).style.visibility='hidden';h.style.display='';window.__his(t);},[PAR,t,E]);await two(b);}
const mine=(b)=>b.page.evaluate((E)=>{const h=document.getElementById('his-scene');if(h)h.style.display='none';document.querySelector(E).style.visibility='';},E).then(()=>two(b));
async function photo(b){const s=await b.page.evaluate(()=>{const r=document.querySelector('.ct-intro').getBoundingClientRect();return [r.top,r.height,innerWidth];}),y=Math.max(0,Math.floor(s[0]-30));return b.page.screenshot({clip:{x:0,y,width:s[2],height:Math.ceil(s[0]+s[1]+22)-y}});}
// how much two photographs of one part differ: the mean over all points, and over the square of 8 points where it is the most, of 255
const unlike=(b,p,q)=>b.page.evaluate(async([p,q])=>{const px=async(d)=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d');g.drawImage(i,0,0);return g.getImageData(0,0,c.width,c.height);};
  const A=await px(p),B=await px(q),W=A.width,H=A.height,k=Math.round(8*devicePixelRatio);if(W!==B.width||H!==B.height)return {mean:255,most:255,at:null,ink:0};let all=0,ink=0;const S=new Map();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=4*(y*W+x),d=Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));all+=d;if(A.data[i]>120)ink++;const j=(y/k|0)*1000+(x/k|0);S.set(j,(S.get(j)||0)+d);}
  let most=0,at=null;for(const [j,v] of S)if(v/(k*k)>most){most=v/(k*k);at=[(j%1000)*8,(j/1000|0)*8];}return {mean:Math.round(all/(W*H)*100)/100,most:Math.round(most*10)/10,at,ink};},[p.toString('base64'),q.toString('base64')]);
// the ink on the canvas as it stands: the box round what is clearer than a (of 255), in points of the window, and the clearest point of its topmost and its lowest row, where the canvas would cut
const ink=(b,a)=>b.page.evaluate(([E,a])=>{const c=document.querySelector(E+' canvas');if(!c)return null;const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,q=c.getBoundingClientRect(),k=W/q.width;let x0=W,x1=-1,y0=H,y1=-1,top=0,foot=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=d[4*(y*W+x)+3];if(v>a){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}if(y===0&&v>top)top=v;if(y===H-1&&v>foot)foot=v;}
  return {l:q.left+x0/k,r:q.left+(x1+1)/k,t:q.top+y0/k,b:q.top+(y1+1)/k,top,foot,any:x1>=0};},[E,a==null?40:a]);
/* IS THE SCENE WHOLE [his A on question 284, LY39: 'show it whole or not at all']: at twenty-four of its moments, is any of the pieces cut - by the canvas they are drawn on, by a box round it that cuts what stands out of it, by the
   top of the window, or by the box that follows the stage. null: no stage at this size, or no elephant on it. What is soft (a shadow, the dust) may lie under the next box: only what is clearer than half counts */
async function whole(b){if(!(await b.page.evaluate((E)=>!!document.querySelector(E),E))||!(await hold(b)))return null;const out=[];
  const set=await b.page.evaluate((E)=>{const e=document.querySelector(E),st=e.closest('.ct-intro'),h=e.closest('[data-ct="home-scroller"]'),n=st.parentElement.nextElementSibling;let cuts=0;for(let x=e;x&&x!==h;x=x.parentElement)if(getComputedStyle(x).overflow!=='visible'||getComputedStyle(x).clipPath!=='none')cuts++;return {box:Math.round(st.getBoundingClientRect().height*10)/10,cuts,next:n?n.getBoundingClientRect().top:innerHeight};},E);
  for(let i=1;i<=24;i++){await at(b,i*.17);const k=await ink(b,128);if(k&&k.any)out.push(Math.max(k.top>10||k.foot>10?99:0,-k.t,k.b-set.next));}
  return {n:4,box:set.box,worst:Math.round(Math.max(0,...out)*10)/10,read:out.length,none:set.cuts};}
module.exports={ink,whole,noWorker,DIR,NAMES,PAR,E,CLOCK,init,hold,again,begun,at,read,his,mine,photo,unlike,two};
