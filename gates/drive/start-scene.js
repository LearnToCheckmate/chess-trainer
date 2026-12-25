'use strict';
// gates/drive/start-scene.js - the scene at the start on Home (HM30, batch 18 #557, B62; story US-R453), stopped at a moment. Written for gate 637, used by gate 593 (TC-LY39l).
//
// THE SCENE HAS NO SWITCH FOR A TEST, and needs none: it puts its parts in place once for every frame the browser gives it, by the time that comes with the frame. The clock put in here stands behind
// requestAnimationFrame: it goes 16 milliseconds a frame through the scene's first 0.6 seconds, in which it asks whether frames come late, then 48, until the moment asked for, and there it stands still, so the app itself shows that moment, over and over. Which of the functions that ask for a frame is the scene's is
// seen by what it does: it is the first one after which a pawn has a place of its own. While it plays its parts stand in a tree of their own (a shadow root), where nothing that reads the page meets them; this file does.
//   await S.init(b)                 before b.open(): the clock is there from the first frame on; the scene waits at its beginning. S.init(b,true): the browser's own time, and the frames of the scene are only counted
//   await S.hold(b)                 on a page that is open: the clock is put in and the scene begun again
//   await S.at(b,1.62)              the scene stands at that second of its own (it only goes forwards); past its end: true when it has ended
//   await S.again(b)                it begins anew, by the click a touch on the stage makes
//   window.__scene.late(10000)      the next frame comes ten seconds late; the scene may take fifty thousandths of a second of it, no more
//   window.__scene.frames           when each frame of the scene was drawn
//   await S.noWorker(b)             before b.open(): the worker stays out, so b.ctx.route sees every picture asked for
//   await S.read(b)                 where the stage, its parts and the last picture are; S.whole(b): is any of the pieces ever cut
//   await S.his(b,1.62)             the scene AS HE SAW IT (gates/fixtures/start-scene: his drawings and the function that moves them) at that second, in the same stage, in the place of the app's; S.mine(b): the app's again
//   S.photo(b)                      the part of the page round the stage, as a PNG; S.unlike(b,png,png): how much two of them differ
const fs=require('fs'),path=require('path'),DIR=path.join(__dirname,'..','fixtures','start-scene');
// the drawings by the number the program has for each: the sheet's order (gates/add-start.py NAMES), then the last
const NAMES='0-1-0 0-1-2 0-1-4 0-1-6 1-2-0 1-2-2 1-2-4 1-2-6 2-3-0 2-3-2 2-3-4 2-3-6 3-0-0 3-0-2 3-0-4 3-0-6 3-5-1 3-5-2 3-5-6 3-5-8 5-6-7 5-6-8 7-9-4 trumpet-base trumpet-trunk 7-9-8'.split(' ');
const PAR=.6429,E='[data-ct="home-elephant"]',PARTS=24;   // PAR: the pawn's width over its height, as it was given (use.txt). PARTS: the light, the shadow, four pawns with theirs, thirteen puffs of dust, the elephant
const CLOCK=(free)=>{if(window.__scene||window!==window.top)return;const R=window.requestAnimationFrame.bind(window);let real=-1,now=1000,from=null,goal=0,mine=null,held=0;const S=window.__scene={frames:[],to:(s)=>{goal=s*1000;},at:()=>from===null?-1:(now-from)/1000,again:()=>{from=null;goal=0;mine=null;},late:(ms)=>{now+=ms;held=1;/* the late frame is that one alone: asked in the same breath for a later moment, the clock added its usual 48 to it, of which the scene takes nothing (B63) */if(from!==null)from+=ms-50;goal=Math.max(goal,now-from);}};
  // the parts of the scene: the ones that play, or the three that stay
  window.__sceneParts=()=>{const e=document.querySelector('[data-ct="home-elephant"]'),h=e&&[...e.children].find(x=>x.shadowRoot);return h?[...h.shadowRoot.children]:e&&e.children[0]?[...e.children[0].children]:[];};
  const placed=()=>{const k=window.__sceneParts();return k.length>3&&!!k[3].style.transform;};
  window.requestAnimationFrame=(f)=>R((ms)=>{if(ms!==real){real=ms;if(held&&!free)held=0;else now=free?ms:Math.min(now+(from===null||now-from<600?16:48),from===null?Infinity:from+goal);}const t=now,was=!mine&&placed();f(t);if(!mine&&!was&&placed()){mine=f;from=t;}if(f===mine)S.frames.push(performance.now());});};
const two=(b)=>b.page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok))));
const begun=(b,ms)=>b.page.waitForFunction(()=>window.__scene.at()>=0,null,{timeout:ms||12000}).then(()=>true,()=>false);
const init=(b,free)=>b.ctx.addInitScript(CLOCK,!!free);
// (a click right after a touch that ended the scene is taken for that touch's own, once)
const again=async(b)=>{for(let i=0;i<2;i++){await b.page.evaluate(()=>{window.__scene.again();document.querySelector('.ct-intro').parentElement.click();});if(await begun(b,i?12000:1500))return true;}return false;};
// a launch whose pictures are held back or refused on the line: no worker, which would ask for them by itself, where no test can hold them (before b.open())
const noWorker=(b)=>b.ctx.addInitScript(()=>{try{ServiceWorkerContainer.prototype.register=()=>new Promise(()=>{});}catch(e){}});
const hold=async(b)=>{await b.page.evaluate(CLOCK,false);return again(b);};
async function at(b,t){await b.page.evaluate((t)=>window.__scene.to(t),t);const ok=await b.page.waitForFunction(([t,e])=>Math.abs(window.__scene.at()-t)<1e-6||!!document.querySelector(e+'[data-end="1"]'),[t,E],{timeout:15000}).then(()=>true,()=>false);await two(b);return ok&&b.page.evaluate((e)=>!!document.querySelector(e+'[data-end="1"]'),E);}
const read=(b)=>b.page.evaluate((E)=>{const r2=(v)=>Math.round(v*100)/100,q=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:r2(r.left),y:r2(r.top),w:r2(r.width),h:r2(r.height)};},st=document.querySelector('.ct-intro'),e=document.querySelector(E),f=e&&e.children[0],o=e&&[...e.children].find(x=>x.shadowRoot),K=window.__sceneParts?window.__sceneParts():[],im=e&&e.querySelector('img'),h=document.querySelector('[data-ct="home-scroller"]'),of=(x)=>x?+getComputedStyle(x).opacity:null,op=(x)=>x?of(x)*(o?1:of(f)):null,n=K.length-1;
  return {stage:q(st),on:!!e,end:!!e&&e.dataset.end==='1',playing:!!o,box:q(o),cuts:o?getComputedStyle(o).overflow:null,parts:K.length,boxes:e?e.querySelectorAll('*').length:0,pawns:n>20?[0,1,2,3].map(i=>({...q(K[3+2*i]),op:op(K[3+2*i])})):[],elephant:n>0?{...q(K[n]),op:op(K[n])}:null,last:q(im),lastOp:of(f),lastIn:!!im&&im.complete&&im.naturalWidth>0,light:op(K[0]),shade:op(K[1]),
    queen:document.querySelectorAll('.ct-qdrop').length,herPawns:document.querySelectorAll('.ct-topl,.ct-topr').length,svgs:st?st.querySelectorAll('svg').length:0,wide:h?h.scrollWidth-h.clientWidth:null,tall:h?h.scrollHeight-h.clientHeight:null,vw:innerWidth,vh:innerHeight,dpr:devicePixelRatio};},E);
/* IS THE SCENE WHOLE [his A on question 284, LY39: 'show it whole or not at all']: at twenty-four of its moments, is a pawn or the elephant cut above or below by the scene's own box or by a box round it, does it lie on the box
   that follows the stage, and does the elephant leave the window at its top. null: no stage at this size, or no elephant on it. A pawn that flies may leave the window, at its top and at its side, as in the scene he saw. What is
   soft (a shadow, the dust) may lie on the next box. A pawn's box is read as it is turned; of the elephant's the ink, 19 to 272 of the 285 its drawings are high */
async function whole(b){if(!(await b.page.evaluate((E)=>!!document.querySelector(E),E))||!(await hold(b)))return null;let worst=0,n=0,box=0,cuts=0;
  for(let i=1;i<=24;i++){await at(b,i*.17);const r=await b.page.evaluate((E)=>{const e=document.querySelector(E),o=[...e.children].find(x=>x.shadowRoot),st=e.closest('.ct-intro'),h=e.closest('[data-ct="home-scroller"]'),q=(o||st).getBoundingClientRect(),s=st.getBoundingClientRect(),K=window.__sceneParts(),N=st.parentElement.nextElementSibling,next=N?N.getBoundingClientRect().top:innerHeight;let cuts=0,worst=0,n=0;
      for(let x=st;x&&x!==h;x=x.parentElement)if(getComputedStyle(x).overflow!=='visible'||getComputedStyle(x).clipPath!=='none')cuts++;
      K.forEach((x,i)=>{const pawn=K.length>20&&[3,5,7,9].includes(i),el=i===K.length-1;if(!pawn&&!el||+getComputedStyle(x).opacity<.05)return;const r=x.getBoundingClientRect(),t=el?r.top+r.height*19/285:r.top,b=el?r.bottom-r.height*13/285:r.bottom;n++;worst=Math.max(worst,o?q.top-t:0,o?b-q.bottom:0,el?-t:0,b-next);});
      return {box:Math.round(s.height*10)/10,cuts,worst,n};},E);worst=Math.max(worst,r.worst);n+=r.n;box=r.box;cuts=r.cuts;}
  return {n:4,box,worst:Math.round(worst*10)/10,read:n,none:cuts};}
const url=(n)=>'data:image/webp;base64,'+fs.readFileSync(path.join(DIR,n+'.webp')).toString('base64');
async function his(b,t){if(!b.__his){b.__his=true;await b.page.addScriptTag({content:fs.readFileSync(path.join(DIR,'scene.js'),'utf8')});await b.page.evaluate((o)=>{window.__drawings=o;},{art:Object.fromEntries(NAMES.slice().sort().map(n=>[n,url(n)])),pawn:url('pawn')});}
  await b.page.evaluate(async([par,t,E])=>{const st=document.querySelector('.ct-intro');let h=document.getElementById('his-scene');if(!h){h=document.createElement('div');h.id='his-scene';h.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none';st.appendChild(h);
      window.__his=window.__scene4(h,{...window.__drawings,par},{});await Promise.all([...h.querySelectorAll('img')].map(i=>i.decode()));}
    document.querySelector(E).style.visibility='hidden';h.style.display='';window.__his(t);},[PAR,t,E]);await two(b);}
const mine=(b)=>b.page.evaluate((E)=>{const h=document.getElementById('his-scene');if(h)h.style.display='none';document.querySelector(E).style.visibility='';},E).then(()=>two(b));
async function photo(b){const s=await b.page.evaluate(()=>{const r=document.querySelector('.ct-intro').getBoundingClientRect();return [r.top,r.height,innerWidth];}),y=Math.max(0,Math.floor(s[0]-30));return b.page.screenshot({clip:{x:0,y,width:s[2],height:Math.ceil(s[0]+s[1]+22)-y}});}
// how much two photographs of one part differ: the mean over all points, and over the square of 8 points where it is the most, of 255
const unlike=(b,p,q)=>b.page.evaluate(async([p,q])=>{const px=async(d)=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);return g.getImageData(0,0,c.width,c.height);};
  const A=await px(p),B=await px(q),W=A.width,H=A.height,k=Math.round(8*devicePixelRatio);if(W!==B.width||H!==B.height)return {mean:255,most:255,at:null};let all=0;const S=new Map();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=4*(y*W+x),d=Math.max(Math.abs(A.data[i]-B.data[i]),Math.abs(A.data[i+1]-B.data[i+1]),Math.abs(A.data[i+2]-B.data[i+2]));all+=d;const j=(y/k|0)*1000+(x/k|0);S.set(j,(S.get(j)||0)+d);}
  let most=0,at=null;for(const [j,v] of S)if(v/(k*k)>most){most=v/(k*k);at=[(j%1000)*8,(j/1000|0)*8];}return {mean:Math.round(all/(W*H)*100)/100,most:Math.round(most*10)/10,at};},[p.toString('base64'),q.toString('base64')]);
module.exports={DIR,NAMES,PAR,E,PARTS,CLOCK,init,noWorker,hold,again,begun,at,read,whole,his,mine,photo,unlike,two};
