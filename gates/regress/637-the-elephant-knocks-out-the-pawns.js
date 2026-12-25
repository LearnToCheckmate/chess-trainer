'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19), 320x568 (se), an iPad upright (w820h1180) and a computer's window (w1440h900): the four where the stage of the scene has another size.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: Home's opening, the scene at sixteen of its moments beside the scene he said yes to, a touch on it, beside it, on a button and a key, its pictures late, too late and refused, a page nobody can see, a frame that
//           comes ten seconds late, a window that changes its size and its direction, a phone asked for less motion, a processor slowed four times, one too slow for it, the welcome of a new player, a report of a problem.
//   NEVER VISITS: Safari, a real phone and its graphics chip; a phone held sideways from the start, whose Home has no scene.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/637-the-elephant-knocks-out-the-pawns.js - AT THE START ON HOME THE ELEPHANT KNOCKS OUT THE PAWNS. HM30, TC-HM30a.., story US-R453.
//
// WHY [batch 18, jobs/the-elephant-knocks-out-the-pawns-2026-12-24; his idea, and his answer A to question 340, 9:07pm ET on Thu 24 Dec 2026, on the scene in motion on his own Home]: the elephant he drew, with legs that
// walk, comes in from the right, knocks three pawns away and stops in the middle; the fourth pawn falls over by itself, the elephant lifts its trunk, a soft light comes up behind it, and it stays where the queen stood.
//  TC-HM30a (node) the program's scene is the one he saw: at every hundred and twentieth of a second each part of it stands, turns and shows where gates/fixtures/start-scene/scene.js puts it, and the same drawing is up.
//  TC-HM30b in the app it looks like that: at sixteen moments the part of the page round the stage is photographed with the app's scene and with his, and the two are hardly told apart; the picture that stays is his last one.
//  TC-HM30c nothing of Home moves while it plays, when it has ended, or by its being there: every button, word and named part stands where it stands with the queen's scene, and there is nothing more to scroll.
//  TC-HM30d it holds up no touch: a tap on a button does what the button does, and any touch or key ends the scene with the last picture; the touch that ended it does not begin it again, and the next one on it does.
//  TC-HM30e fifty pictures a second or more on a processor slowed four times, and when it has ended nothing of it runs any more; a phone that cannot draw them sees the last picture, and no scene.
//  TC-HM30f whoever asked the phone for less motion sees the elephant standing, also after a tap, and the pictures of the scene are not asked for; where the one picture does not come the queen stands, and nothing moves.
//  TC-HM30g the pictures are files of their own, asked for after Home stands. Until they are in the stage is empty and as tall as ever. In within two seconds: the scene. Later, or refused: the queen as before, and the next
//           time Home opens the elephant is there.
//  TC-HM30h it waits for a page that can be seen, and a page that was away goes on where it was.
//  TC-HM30i at every size the elephant has its share of the stage, comes from outside the window, stops in the middle, and nothing of the scene is cut above or below.
//  TC-HM30j a window that changes its size while it plays goes on with it in the new size; turned sideways nothing of it is left over; upright again it plays.
//  TC-HM30k a new player's Home stands under the welcome: the scene waits until that is gone.
//  TC-HM30l the picture that goes with a report of a problem has the elephant in it.
//  TC-HM30z zero app errors.
// CT_G637_ONLY=<blocks> runs some (node, looks, plays, touch, slow, motion, pics, hidden, turned, welcome, report), CT_G637_GEOS=<names> some sizes; CT_SHOTS_637=<folder> keeps stills.
const fs=require('fs'),path=require('path');
const L=require('../lib'),S=require('../drive/start-scene');
const ONLY=process.env.CT_G637_ONLY||'',on=(k)=>!ONLY||ONLY.split(',').includes(k),GEOS=(process.env.CT_G637_GEOS||'kunal761,se,w820h1180,w1440h900').split(','),KEEP=process.env.CT_SHOTS_637||'';
const ROOT=path.join(__dirname,'..','..'),J=JSON.stringify,r2=(v)=>Math.round(v*100)/100,FILES=/\/icons\/start-/;
const day=(n)=>{const d=new Date(Date.now()+n*86400000);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const STORE={ct_pool:'3',ct_libmig549:'1',ct_libmig550:'1',ct_daily:{date:day(0),count:1,streak:3},ct_lastlesson:'0',ct_lastlessonname:'Italian Game'};
const launch=(geo,name,opt)=>L.launch(L.geoOpts(Object.assign({geo,name:'g637-'+name,store:STORE},opt||{})));
const errs=async(b,T)=>{const e=b.errs.filter(x=>!/ERR_FAILED|Failed to load resource|Failed to fetch/.test(x));L.say(e.length===0,T+'TC-HM30z zero app errors',e.slice(0,3));await b.close();};
const ended=(b,ms)=>b.page.waitForFunction((e)=>!!document.querySelector(e+'[data-end="1"]'),S.E,{timeout:ms||9000}).then(()=>true,()=>false);
const queen=(b,ms)=>b.page.waitForFunction(()=>!!document.querySelector('.ct-qdrop'),null,{timeout:ms||9000}).then(()=>true,()=>false);
const middle=(r)=>Math.abs(r.last.x+r.last.w*285/520-(r.stage.x+r.stage.w/2))<.6;
const stands=(r)=>r.end&&!r.canvas&&r.parts===3&&r.lastOp===1&&r.lastIn&&r.light===1&&r.shade===1&&!r.queen&&middle(r);   // the last picture, its shadow and the light, in the middle, and nothing else
// ── in the page: where everything of Home stands. The scene is not Home's: what is inside the stage is left out
const HOME=()=>{const q=(e)=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10).join(' ');},root=document.querySelector('[data-ct="home-scroller"]'),out=[];
  for(const e of root.querySelectorAll('button,[data-ct],.ct-intro'))if(!e.closest('[data-ct="home-elephant"]')&&e.getBoundingClientRect().width>0)out.push((e.getAttribute('data-ct')||e.getAttribute('aria-label')||e.className||(e.innerText||'').slice(0,30)).replace(/\s+/g,' ')+' '+q(e));
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode()){if(!n.data.trim())continue;const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect();if(r.width>.5)out.push(n.data.trim().slice(0,30)+' '+[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10).join(' '));}
  return {out,sw:root.scrollWidth-root.clientWidth,sh:root.scrollHeight-root.clientHeight};};

function node(){const T='node: TC-HM30a ',src=fs.readFileSync(path.join(ROOT,'chess.jsx'),'utf8'),a=src.indexOf('const START_T='),z=src.indexOf('const startCanvas=');let P=null;
  try{P=new Function(src.slice(a,z).replace(/\/\*[\s\S]*?(\*\/|$)/g,'')+';return {START_T,START_PX,START_PW,startAt};')();}catch(e){}L.say(!!P&&a>0&&z>a,T+'DENOMINATOR the program\'s scene can be read out of it');if(!P)return;
  // his function over a page of paper: what it writes to each of its parts
  const css=(t)=>Object.fromEntries(t.split(';').map(x=>x.split(/:(.*)/).slice(0,2)).filter(x=>x[0]).map(x=>[x[0].trim(),x[1]])),el=()=>{const o={};return {kids:[],style:new Proxy(o,{set(t,k,v){if(k==='cssText')Object.assign(t,css(v));else t[k]=v;return true;},get:(t,k)=>t[k]}),appendChild(c){this.kids.push(c);}};};
  const host=el(),win={};new Function('window','document',fs.readFileSync(path.join(S.DIR,'scene.js'),'utf8'))(win,{createElement:el});const draw=win.__scene4(host,{art:Object.fromEntries(S.NAMES.map(n=>[n,n])),pawn:'p',par:S.PAR},{});
  const num=(t)=>{const o={x:0,y:0,s:1,r:0},g=(re)=>re.exec(t||'');let m;if(m=g(/translateX\(([-\d.e]+)px/))o.x=+m[1];if(m=g(/translate\(([-\d.e]+)px,\s*([-\d.e]+)px/)){o.x=+m[1];o.y=+m[2];}if(m=g(/scale\(([-\d.e]+)\)/))o.s=+m[1];if(m=g(/rotate\(([-\d.e]+)(?:deg|rad)\)/))o.r=+m[1];return o;};
  const K=host.kids,box=K[25],im=Object.fromEntries(box.kids.map(k=>[k.src,k])),at=P.startAt(262),bad=[];let n=0,most=0;const eq=(x,y,w,t)=>{n++;const d=Math.abs(x-y);most=Math.max(most,d);if(!(d<=1e-6))bad.push([r2(t),w,x,y]);};
  for(let f=0;f<=492;f++){const t=f/120;draw(t);const q=at(t);eq(+K[0].style.opacity,q.glow,'the light',t);eq(box.style.visibility==='visible'?1:0,q.on?1:0,'there',t);
    if(q.on){const b=num(box.style.transform),u=num(K[1].style.transform);eq(b.x,q.x,'the elephant, x',t);eq(b.y,q.y,'the elephant, y',t);eq(b.r,q.r,'the elephant, turned',t);eq(u.x,q.under[0],'its shadow, x',t);eq(u.s,q.under[1],'its shadow, size',t);
      S.NAMES.forEach((m,i)=>eq(+im[m].style.opacity,(q.pics.find(p=>p[0]===i)||[0,0])[1],'drawing '+m,t));if(q.pics.some(p=>p[0]===24))eq(num(im['trumpet-trunk'].style.transform).r,q.trunk,'the trunk',t);}
    q.pawns.forEach((m,i)=>{const e=num(K[3+2*i].style.transform),s=num(K[2+2*i].style.transform);[[e.x,m[0],'x'],[e.y,m[1],'y'],[e.r,m[2],'turned'],[+K[3+2*i].style.opacity,m[3],'clear'],[s.x,m[0],'shadow x'],[s.s,m[4],'shadow size'],[+K[2+2*i].style.opacity,m[5],'shadow clear']].forEach(([x,y,w])=>eq(x,y,'pawn '+(i+1)+' '+w,t));});
    for(let i=0;i<15;i++){const m=q.dust[i],e=K[10+i];eq(+e.style.opacity,m?m[3]:0,'dust '+i,t);if(m&&m[3]>0){const s=num(e.style.transform);eq(s.x,m[0],'dust x '+i,t);eq(s.y,m[1],'dust y '+i,t);eq(s.s,m[2],'dust size '+i,t);}}}
  L.say(K.length===26&&n>38000&&!bad.length,T+'at every hundred and twentieth of a second '+K.length+' parts and 26 drawings are where he saw them: '+n+' numbers, the most any differs is '+most.toExponential(1),bad.slice(0,4));
  L.say(P.START_T===4.1&&J(at(4.1).pics)==='[[25,1]]'&&J(at(4.1).pawns.map(p=>p[3]))==='[0,0,0,0]'&&Math.abs(at(4.1).x)<1e-9&&at(4.1).glow===1,T+'at its end, 4.1 seconds, the last drawing stands in the middle, the light is there and no pawn is',at(4.1));
  // ── the files ──
  const U='node: TC-HM30g ',app=src,m=/elephant:\['([\w-]+)',[^\]]*\],stands:\['([\w-]+)'/.exec(app),kept=require('../../ios/build-web.js').lists(path.join(ROOT,'sw.js')),f=m?[m[1],m[2]].map(x=>'icons/'+x+'.webp'):[],size=(p)=>{try{return fs.statSync(path.join(ROOT,p)).size;}catch(e){return 0;}},his=S.NAMES.concat('pawn').reduce((s,x)=>s+size('gates/fixtures/start-scene/'+x+'.webp'),0);
  const wh=(p)=>{const b=fs.readFileSync(path.join(ROOT,p));return b.slice(12,16).toString()==='VP8X'?[b.readUIntLE(24,3)+1,b.readUIntLE(27,3)+1,b[20]&16?1:0]:null;};
  L.say(f.length===2&&f.every(size)&&f.every(x=>kept.later.includes(x))&&size(f[0])+size(f[1])<his,U+'the pictures are two files of their own, kept by the worker behind the app, smaller than his 27 ('+f.map(size).join(' and ')+' of '+his+')',{f,his});if(f.length!==2||!f.every(size))return;
  L.say(J(wh(f[0]))==='[1680,1280,1]'&&J(wh(f[1]))==='[390,285,1]'&&fs.readFileSync(path.join(ROOT,f[1])).equals(fs.readFileSync(path.join(S.DIR,'7-9-8.webp'))),U+'the sheet has its 25 cells, and the picture that stays is his last drawing, byte for byte',f.map(wh));}

// the app's scene and his, photographed on the same page at the same moments
const TIMES=[.2,.9,1.3,1.5,1.56,1.62,1.75,1.9,2.02,2.3,2.75,2.98,3.2,3.5,3.75,4.09];
async function looks(){const T='kunal761: TC-HM30b ',b=await launch('kunal761','looks',{dpr:2});await S.init(b);await b.open();const up=await S.begun(b),r=await S.read(b);L.say(up&&Math.abs(r.stage.h-92)<.1,T+'DENOMINATOR it plays, on a stage of '+r.stage.h,r);if(!up){await errs(b,'kunal761 looks: ');return;}
  const own={},his={};for(const t of TIMES){await S.at(b,t);own[t]=await S.photo(b);if(KEEP){fs.mkdirSync(KEEP,{recursive:true});fs.writeFileSync(path.join(KEEP,'app-'+t+'.png'),own[t]);}}
  const over=await S.at(b,5);await S.two(b);const last=await S.photo(b);for(const t of [...TIMES,4.1]){await S.his(b,t);his[t]=await S.photo(b);if(KEEP)fs.writeFileSync(path.join(KEEP,'his-'+t+'.png'),his[t]);}
  const d=[],w=[];for(const t of TIMES){const u=await S.unlike(b,own[t],his[t]);d.push([t,u.mean,u.most,u.at]);}for(let i=1;i<TIMES.length;i++)w.push((await S.unlike(b,his[TIMES[i-1]],his[TIMES[i]])).most);
  const worst=d.slice().sort((x,y)=>y[2]-x[2])[0],e=await S.unlike(b,last,his[4.1]),j=await S.unlike(b,own[4.09],last);
  L.say(w.filter(x=>x>40).length>=12&&d.every(x=>x[1]<LOOK.mean&&x[2]<LOOK.most),T+'at '+TIMES.length+' moments it looks like the scene he saw: over the 8 by 8 points where the two differ most, by '+worst[2]+' of 255 at '+worst[0]+' s (from one of these moments to the next his own differs by up to '+Math.max(...w)+')',d);
  L.say(over&&e.mean<LOOK.mean&&e.most<LOOK.most,T+'the picture that stays looks like his last one ('+e.most+' of 255 where they differ most)',e);
  L.say(j.most<LOOK.most,T+'nothing is seen to change when the canvas goes and the picture stays ('+j.most+' of 255)',j);await errs(b,'kunal761 looks: ');}
const LOOK={mean:.6,most:14};

async function plays(geo){const T=geo+': ',b=await launch(geo,'plays-'+geo,{});await S.init(b);await b.open();const up=await S.begun(b),a=await S.read(b);
  L.say(up&&a.on&&!a.end&&!!a.canvas&&!a.queen&&!a.svgs,T+'TC-HM30i DENOMINATOR it plays when Home opens, on one canvas, and there is no queen',a);if(!up){await errs(b,T);return;}
  const home0=await b.page.evaluate(HOME),k=a.stage.h/92,z=[];let homeAt=null;
  for(const t of [.58,.8,1,1.2,1.4,1.55,1.62,1.7,1.8,1.95,2.1,2.3,2.5,2.7,2.9,3.1,3.4,3.7,4.05]){await S.at(b,t);z.push([t,await S.ink(b)]);if(t===1.55)homeAt=await b.page.evaluate(HOME);if(KEEP&&(t===1.7||t===3.7))await b.page.screenshot({path:path.join(KEEP,geo+'-'+t+'.png')});}
  const cut=z.filter(([,i])=>!i||i.top>10||i.foot>10),first=z[0][1],end=z[z.length-1][1];
  L.say(z.length===19&&!cut.length&&Math.abs(a.canvas.x)<.6&&Math.abs(a.canvas.w-a.vw)<.6&&a.wide<=0,T+'TC-HM30i nothing of it is cut above or below at '+z.length+' moments, and the canvas is as wide as the window, no wider',{cut:cut.map(([t,i])=>[t,i&&i.top,i&&i.foot]),canvas:a.canvas,wide:a.wide});
  await S.at(b,5);const r=await S.read(b),home1=await b.page.evaluate(HOME),n0=await b.page.evaluate(()=>window.__scene.drawn);await b.settle(700);const n1=await b.page.evaluate(()=>window.__scene.drawn);
  if(KEEP)await b.page.screenshot({path:path.join(KEEP,geo+'-end.png')});const body=(r.last.h*(269-20)/285);
  // the first moment it is there: whatever is on the canvas right of the last pawn is the elephant
  L.say(first&&first.r<a.vw/2+(54+16)*k&&end&&Math.abs(r.last.h/a.stage.h-380*82/327/92)<.005&&middle(r)&&Math.abs(end.l-(r.last.x+r.last.w*62/390))<3,T+'TC-HM30i as it begins the elephant is outside the window; it stops in the middle, '+r2(body)+' points tall on a stage of '+a.stage.h,{first,end,last:r.last,stage:a.stage});
  L.say(stands(r)&&n0===n1&&(geo!=='kunal761'||Math.abs(a.stage.h-92)<.1),T+'TC-HM30e when it has ended the last picture, its shadow and the light are left, the canvas is gone and nothing is drawn any more',{r,n0,n1});
  const q=await launch(geo,'queen-'+geo,{});await S.noWorker(q);await q.ctx.route(FILES,(x)=>x.abort());await q.open();const o0=await queen(q,3000),o=await S.read(q),home2=await q.page.evaluate(HOME);
  const same=(x,y)=>x.out.filter(v=>!y.out.includes(v)).concat(y.out.filter(v=>!x.out.includes(v))),d=[same(home0,homeAt||{out:[]}),same(home0,home1),same(home0,home2)];
  L.say(home0.out.length>12&&!!homeAt&&d.every(x=>!x.length)&&[home0,homeAt,home1].every(x=>x.sw<=0&&x.sh===home2.sh),T+'TC-HM30c nothing of Home moves: '+home0.out.length+' buttons, words and parts stand the same at its start, in its middle, after it and with the queen, and there is nothing more to scroll',d.map(x=>x.slice(0,4)));
  L.say(o0&&o.queen===1&&!o.on&&o.pawns===4&&o.svgs===5,T+'TC-HM30g where the pictures are refused the queen plays as before, with her four pawns',{queen:o.queen,on:o.on,pawns:o.pawns});await errs(q,T+'refused: ');await errs(b,T);}

// what a touch does while it plays, and after
async function touch(){const T='kunal761 touch: TC-HM30d ',b=await launch('kunal761','touch',{});await S.init(b);await b.open();await S.begun(b);const n=()=>b.page.evaluate(()=>window.__scene.drawn);
  await S.at(b,1.3);const r0=await S.read(b);await b.page.touchscreen.tap(r0.stage.x+r0.stage.w/2,r0.stage.y+r0.stage.h/2);await b.settle(500);const r1=await S.read(b);
  L.say(!r0.end&&!!r0.canvas&&stands(r1),T+'a touch on the scene ends it: the last picture stands, and that touch does not begin it again',{before:r0.end,after:r1});
  await b.page.evaluate(()=>window.__scene.again());await b.page.touchscreen.tap(r0.stage.x+r0.stage.w/2,r0.stage.y+r0.stage.h/2);const re=await S.begun(b,4000);L.say(re,T+'the next touch on it plays it again');
  await S.at(b,1);const free=await b.page.evaluate(()=>{const s=document.querySelector('.ct-intro').getBoundingClientRect(),h=document.querySelector('[data-ct="home-scroller"]');for(let y=innerHeight-3;y>s.bottom;y-=4)for(let x=3;x<innerWidth;x+=6){const e=document.elementFromPoint(x,y);if(e===h||(e&&e.getAttribute('data-ct')==='home-col'))return [x,y];}return null;});
  if(free){await b.page.touchscreen.tap(...free);await b.settle(400);}const r2_=await S.read(b);L.say(!!free&&stands(r2_),T+'a touch beside everything ends it as well',{free,r:r2_});
  await S.again(b);await S.at(b,1.6);await b.page.keyboard.press('Tab');await b.settle(400);const r3=await S.read(b);L.say(stands(r3),T+'so does a key',r3);
  await S.again(b);await S.at(b,1.6);const c0=await b.page.evaluate(()=>document.querySelectorAll('[data-ct="menu-sheet"]').length);const m=await b.page.locator('[data-ct="home-menu"]').boundingBox();await b.page.touchscreen.tap(m.x+m.width/2,m.y+m.height/2);await b.settle(500);
  const c1=await b.page.evaluate(()=>document.querySelectorAll('[data-ct="menu-sheet"]').length),r4=await S.read(b);L.say(!c0&&c1===1&&stands(r4),T+'one tap on the menu, whose button stands over the scene\'s own road, opens the menu, and the scene has ended',{c0,c1,r:r4});await errs(b,'kunal761 touch: ');
  const p=await launch('kunal761','touch2',{});await S.init(p);await p.open();await S.begun(p);await S.at(p,1.6);const n0=await p.page.evaluate(()=>window.__scene.drawn),t=await p.page.locator('[data-ct="tile-ic-learn"]').boundingBox();await p.page.touchscreen.tap(t.x+t.width/2,t.y+t.height/2);await p.settle(700);
  const g=await p.page.evaluate(()=>({home:!!document.querySelector('[data-ct="home-col"]'),drawn:window.__scene.drawn})),n2=await (async()=>{await p.settle(400);return p.page.evaluate(()=>window.__scene.drawn);})();L.say(n0>0&&!g.home&&n2===g.drawn,T+'one tap on Discover opens Discover while it plays, and nothing is drawn behind it',{g,n0,n2});
  await p.home();await p.page.evaluate(()=>window.__scene.again());const back=await S.begun(p,5000);L.say(back||(await p.page.evaluate(()=>window.__scene.at()))>=0,T+'Home opened again plays it again');await errs(p,'kunal761 touch, Discover: ');}

// a processor slowed four times: the pictures of the scene as they are drawn, and what is still done after it
const COUNT=()=>{const P=CanvasRenderingContext2D.prototype,C=P.clearRect;window.__p=[];P.clearRect=function(...a){if(this.canvas.isConnected&&this.canvas.closest('[data-ct="home-elephant"]'))window.__p.push(performance.now());return C.apply(this,a);};};
async function slow(){const T='kunal761 slow: TC-HM30e ',b=await launch('kunal761','slow',{dpr:3});await b.ctx.addInitScript(COUNT);await b.open();const e0=await ended(b,12000),cdp=await b.ctx.newCDPSession(b.page);await cdp.send('Performance.enable');let best=null;
  // the machine that runs this has other work too: the best of three
  for(let i=0;i<3&&(!best||best.fps<50);i++){await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await b.page.evaluate(()=>{window.__p=[];document.querySelector('.ct-intro').parentElement.click();});await b.settle(300);const z=await ended(b,15000);await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});
    const f=await b.page.evaluate(()=>{const p=window.__p,g=p.slice(1).map((v,i)=>v-p[i]);return {n:p.length,s:p.length>1?(p[p.length-1]-p[0])/1000:0,worst:Math.round(Math.max(0,...g))};});f.fps=f.s?(f.n-1)/f.s:0;f.end=z;if(!best||f.fps>best.fps)best=f;}
  L.say(e0&&best.end&&best.s>3.5&&best.fps>=50,T+'on a processor slowed four times it is drawn at '+best.fps.toFixed(1)+' pictures a second (the longest between two '+best.worst+' ms)',best);
  await b.settle(900);const m=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));const p0=await b.page.evaluate(()=>window.__p.length),a=await m();await b.settle(2000);const z=await m(),p1=await b.page.evaluate(()=>window.__p.length);
  L.say(p0===p1&&z.RecalcStyleCount-a.RecalcStyleCount<=3&&z.LayoutCount-a.LayoutCount<=3,T+'after it nothing is left to do: in two seconds '+(p1-p0)+' pictures, '+(z.RecalcStyleCount-a.RecalcStyleCount)+' style and '+(z.LayoutCount-a.LayoutCount)+' layout runs');await errs(b,'kunal761 slow: ');
  // a phone that needs forty thousandths of a second to draw one: made so by the reading back of a canvas, which the app times
  const q=await launch('kunal761','tooslow',{});await q.ctx.addInitScript(COUNT);await q.ctx.addInitScript(()=>{const P=CanvasRenderingContext2D.prototype,G=P.getImageData;P.getImageData=function(...a){const t=performance.now();while(performance.now()-t<40);return G.apply(this,a);};});await q.open();const ok=await ended(q,6000),r=await S.read(q),n=await q.page.evaluate(()=>window.__p.length);
  L.say(ok&&stands(r)&&n===0,T+'a phone that needs 40 ms for one picture sees the last picture, and no scene ('+n+' drawn)',{r,n});await errs(q,'kunal761 too slow: ');}

async function motion(){const T='kunal761 less motion: TC-HM30f ',b=await launch('kunal761','motion',{}),asked=[];b.page.on('request',(r)=>{if(FILES.test(r.url()))asked.push(r.url().replace(/.*\//,''));});await S.init(b);await b.page.emulateMedia({reducedMotion:'reduce'});await b.open();const e=await ended(b,5000),a=await S.read(b);
  await b.page.evaluate(()=>document.querySelector('.ct-intro').parentElement.click());await b.settle(700);const z=await S.read(b),n=await b.page.evaluate(()=>({at:window.__scene.at(),an:document.querySelector('.ct-intro').getAnimations({subtree:true}).length}));
  L.say(e&&stands(a)&&stands(z)&&n.at<0&&n.an===0,T+'one elephant stands in the middle, nothing moves, also after a tap',{a,z,n});L.say(asked.length>=1&&asked.every(x=>/^start-stands-/.test(x)),T+'of the pictures only that one is asked for by the page ('+asked.join(', ')+')',asked);await errs(b,'kunal761 less motion: ');
  const q=await launch('kunal761','motion-q',{});await S.noWorker(q);await q.ctx.route(FILES,(x)=>x.abort());await q.page.emulateMedia({reducedMotion:'reduce'});await q.open();await q.settle(400);const o=await q.page.evaluate(()=>{const s=document.querySelector('.ct-intro'),g=[...s.querySelectorAll('svg')].map(x=>+getComputedStyle(x.parentElement).opacity);return {g,an:s.getAnimations({subtree:true}).length};});
  L.say(o.g.length===1&&o.g[0]===1&&o.an===0,T+'where it does not come the queen stands there, and nothing moves',o);await errs(q,'kunal761 less motion, refused: ');}

async function pics(){const T='kunal761 pictures: TC-HM30g ';
  // when each is asked for, against the moment Home's stage is first on the page and drawn
  {const b=await launch('kunal761','asked',{});await b.ctx.addInitScript(()=>{window.__home=0;new MutationObserver((_,o)=>{if(document.querySelector('[data-ct="home-col"]')){o.disconnect();requestAnimationFrame(()=>{window.__home=performance.now();});}}).observe(document,{subtree:true,childList:true});});await b.open();await b.settle(500);
    const r=await b.page.evaluate(()=>{const R=performance.getEntriesByType('resource'),of=(re)=>R.filter(e=>re.test(e.name)).map(e=>Math.round(e.startTime));return {home:Math.round(window.__home),scene:of(/icons\/start-/),icons:of(/icons\/home-/),body:document.documentElement.outerHTML.includes('data:image/webp')};});
    L.say(r.home>0&&r.scene.length>=2&&r.icons.length>=6&&r.scene.every(t=>t>=r.home-1),T+'they are asked for once Home stands (Home '+r.home+' ms, the scene\'s pictures '+Math.min(...r.scene)+', Home\'s own '+Math.min(...r.icons)+')',r);await errs(b,'kunal761 asked: ');}
  const held=(b)=>{const w=[];return b.ctx.route(FILES,(r)=>{w.push(r);}).then(()=>w)},free=async(b,w)=>{await b.ctx.unroute(FILES);for(const r of w.splice(0))await r.continue().catch(()=>{});};
  {const b=await launch('kunal761','late',{settle:50});await S.noWorker(b);await S.init(b);const w=await held(b);await b.open();await b.settle(500);const a=await S.read(b);L.say(w.length===2&&!a.on&&!a.queen&&!a.svgs&&Math.abs(a.stage.h-92)<.1,T+'until they are in the stage is empty, and as tall as ever ('+a.stage.h+')',{held:w.length,a});
    await free(b,w);const up=await S.begun(b,3000);L.say(up,T+'they come within two seconds: the scene plays');await errs(b,'kunal761 late: ');}
  {const b=await launch('kunal761','toolate',{settle:50});await S.noWorker(b);await S.init(b);const w=await held(b);await b.open();const q=await queen(b,6000),a=await S.read(b);await free(b,w);await b.settle(900);const z=await S.read(b);
    L.say(q&&a.queen===1&&a.pawns===4&&!a.on&&z.queen===1&&!z.on,T+'are they not in after two seconds the queen plays, and goes on to her end when they come after all',{a,z});
    await b.tapCt('tile-ic-learn',700);await b.home();const up=await S.begun(b,5000);L.say(up&&!(await S.read(b)).queen,T+'the next time Home opens the elephant is there');await errs(b,'kunal761 too late: ');}
  {const b=await launch('kunal761','refused',{settle:50});await S.noWorker(b);await S.init(b);await b.ctx.route(FILES,(r)=>r.abort());await b.open();const q=await queen(b,1500);L.say(q,T+'with no line to fetch them over the queen plays at once');await b.ctx.unroute(FILES);await b.tapCt('tile-ic-learn',700);await b.home();const up=await S.begun(b,5000);L.say(up,T+'and with the line back, the elephant at the next opening');await errs(b,'kunal761 refused: ');}}

async function hidden(){const T='kunal761 hidden: TC-HM30h ',b=await launch('kunal761','hidden',{dpr:2});await S.init(b);await b.ctx.addInitScript(()=>{window.__see=false;Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>window.__see?'visible':'hidden'});});await b.open();await b.settle(1500);const a=await S.read(b);
  await b.page.evaluate(()=>{window.__see=true;document.dispatchEvent(new Event('visibilitychange'));});const up=await S.begun(b);L.say(!a.on&&!a.queen&&up,T+'on a page nobody can see nothing of it is there, and it plays when the page can be seen',a);
  // a page that was away gets its next frame late: ten seconds between two of them
  await S.at(b,1.2);await b.page.evaluate(()=>window.__scene.late(10000));await S.at(b,1.5);const own=await S.photo(b),r=await S.read(b);await S.his(b,1.5);const d=await S.unlike(b,own,await S.photo(b));L.say(!r.end&&d.most<LOOK.most,T+'a frame that comes ten seconds late: it goes on where it was ('+d.most+' of 255 from his at that moment)',d);await errs(b,'kunal761 hidden: ');}

async function turned(){const T='kunal761 turned: TC-HM30j ',b=await launch('kunal761','turned',{});await S.init(b);await b.open();await S.begun(b);await S.at(b,1.3);await b.page.setViewportSize({width:430,height:932});await b.settle(500);await S.at(b,1.6);const a=await S.read(b),i=await S.ink(b);
  L.say(!a.end&&Math.abs(a.canvas.w-430)<.6&&Math.abs(a.canvas.x)<.6&&!!i&&i.any&&i.top<=10&&i.foot<=10,T+'the window grows from 375 to 430 while it plays: the canvas goes with it, and it plays on',{a,i});
  await b.page.setViewportSize({width:761,height:375});await b.settle(600);const s=await b.page.evaluate(()=>({stage:!!document.querySelector('.ct-intro'),canvas:document.querySelectorAll('canvas').length,n:window.__scene.drawn}));await b.settle(400);const n=await b.page.evaluate(()=>window.__scene.drawn);
  L.say(!s.stage&&!s.canvas&&n===s.n,T+'turned sideways, where Home has no stage, nothing of it is left and nothing is drawn',{s,n});
  await b.page.evaluate(()=>window.__scene.again());await b.page.setViewportSize({width:375,height:761});const up=await S.begun(b,5000);await S.at(b,5);const z=await S.read(b);L.say(up&&stands(z),T+'upright again it plays, and stops in the middle',z);await errs(b,'kunal761 turned: ');}

async function welcome(){const T='kunal761 welcome: TC-HM30k ',b=await launch('kunal761','welcome',{welcome:true}),asked=[];b.page.on('request',(r)=>{if(FILES.test(r.url()))asked.push(1);});await S.init(b);await b.open();await b.settle(1200);const w=await b.page.evaluate(()=>!!document.querySelector('[data-ct="welcome"]')),a=await S.read(b),n=asked.length;await b.tapCt('welcome-skip',100);const up=await S.begun(b,6000);
  L.say(w&&!a.on&&!a.queen&&n===0&&up,T+'a new player: under the welcome nothing plays, and when it is gone the elephant comes',{w,a,n,up});await errs(b,'kunal761 welcome: ');}

// the picture that goes with a report: whatever canvas the page is drawn on for it is kept as it leaves
async function report(){const T='kunal761 report: TC-HM30l ',b=await launch('kunal761','report',{dpr:2});await b.ctx.addInitScript(()=>{const o=HTMLCanvasElement.prototype.toBlob;window.__sent=[];HTMLCanvasElement.prototype.toBlob=function(f,...a){return o.call(this,(x)=>{const r=new FileReader();r.onload=()=>{window.__sent.push(String(r.result).split(',')[1]);f(x);};r.readAsDataURL(x);},...a);};});
  await b.open();const e=await ended(b,12000),box=await S.read(b),shot=await b.page.screenshot();await b.tapCt('home-menu',700);await b.tapText(/Report a problem$/);const got=await b.page.waitForFunction(()=>window.__sent.length>0,null,{timeout:12000}).then(()=>true,()=>false);
  const cut=(d,r)=>b.page.evaluate(async([d,r])=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const k=i.naturalWidth/innerWidth,c=document.createElement('canvas');c.width=Math.round(r.w*2);c.height=Math.round(r.h*2);const g=c.getContext('2d');g.drawImage(i,r.x*k,r.y*k,r.w*k,r.h*k,0,0,c.width,c.height);const p=g.getImageData(0,0,c.width,c.height).data;let gold=0;for(let j=0;j<p.length;j+=4)if(p[j]>120&&p[j]>p[j+2]+40)gold++;return {png:c.toDataURL().split(',')[1],gold:Math.round(1000*gold/(c.width*c.height))/10};},[d,r]);
  let a=null,z=null,d=null;if(got){a=await cut(shot.toString('base64'),box.last);z=await cut(await b.page.evaluate(()=>window.__sent[0]),box.last);d=await S.unlike(b,Buffer.from(a.png,'base64'),Buffer.from(z.png,'base64'));}
  L.say(e&&got&&a.gold>25&&Math.abs(a.gold-z.gold)<3&&d.mean<6,T+'the picture of the page has the elephant where it stands ('+(a&&a.gold)+' of 100 points of its box are gold on the page, '+(z&&z.gold)+' in the picture)',{e,got,a:a&&a.gold,z:z&&z.gold,d});await errs(b,'kunal761 report: ');}

L.run(async()=>{if(on('node'))node();if(on('looks'))await looks();if(on('plays'))for(const g of GEOS)await plays(g);if(on('touch'))await touch();if(on('slow'))await slow();if(on('motion'))await motion();if(on('pics'))await pics();if(on('hidden'))await hidden();if(on('turned'))await turned();if(on('welcome'))await welcome();if(on('report'))await report();});
