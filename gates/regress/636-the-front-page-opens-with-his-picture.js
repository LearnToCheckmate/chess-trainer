'use strict';
// gates/regress/636-the-front-page-opens-with-his-picture.js - THE WEBSITE'S FRONT PAGE OPENS WITH HIS OWN PICTURE, IN THE COLORS OF THE APP ICON, AND EVERY WORD ON IT READS. TC-WB17a..n.
//
// WHY [batch 18 #557, seat B58, WB17; jobs/the-front-page-gets-his-elephant-at-the-top-2026-12-24; his question 335, answered at 7:13pm ET on 24 Dec 2026: "Your fort and the elephant on a
// chessboard"; US-R452]: his picture, a fort at sunset and an elephant on a chessboard, fills the top of the front page (site/index.html, which gate 517 holds in everything else). No phone
// stands beside it; the app's own screen comes right below. A photo behind words is where words stop being readable, where a page jumps when the photo comes, and where a slow line
// shows nothing for a while: those three are what this gate measures, on what is painted. Google Play's banner and the picture of a shared link are cut from the same picture.
//
// THE FILES, in plain Node, in a second (CT_G636_ONLY=files):
//  TC-WB17a the page shows his picture in two cuts, the wide one for a wide screen, byte for byte as he gave it, and his part for a phone, written lighter once (53 KB for 75, so that it comes
//           down a slow line inside a second: gate 517, TC-WB2n). Each is the very file whose md5 is written here, as large as the page says, asked for in the page's head under the same address
//           and for the same screens as it is shown for, first in line, and not put off until it is scrolled to.
//  TC-WB17b the picture is described as a fort at sunset and an elephant on a chessboard, and no text of the page, of the share picture's page or of the pictures' list names a country (his word
//           of 7:14pm ET that day: the app is for everybody).
//  TC-WB17c the colors: ground #0a0605, panels #1b120d, words #faf4ea and #d3c4b1, the button #e7b65f with dark letters, the browser's bar the ground's; and no color of the old, blue look is
//           left in the page's style or in the share picture's.
//  TC-WB17d the top holds his picture and no screen of the app, and the first section after it shows the app's own screen, a game under review.
// ON A PHONE (390x844), THE SMALLEST PHONE (320x568), AN IPAD UPRIGHT (768x1024), A COMPUTER (1440x900), AND THE TWO SMALLEST WIDE SCREENS, A PHONE HELD SIDEWAYS (812x375) AND AN IPAD HELD
// SIDEWAYS (1024x768) (CT_G636_ONLY=screen, CT_G636_GEOS=390,se,w768h1024,... for some of them):
//  TC-WB17e DENOMINATOR the picture is drawn, in the cut for that screen, over the whole width, its right edge kept and nothing of the elephant cut off. On a phone and an upright iPad it stands
//           under the words: not one line lies on it. On a wide screen it fills the top and every line ends left of the elephant.
//  TC-WB17f each line of the top reads at 4.5 to 1 or better at EVERY point behind it, on what is painted: the page without its words is photographed and each line's box is read point by point.
//  TC-WB17g nothing jumps: the picture is held back, every line and box of the page is read, the picture is let through, and all stand where they stood; the browser's own count of jumps is 0.
//           While it is held back the place it will take has the ground's color.
//  TC-WB17h without the picture (it does not come) the page reads: the same lines in the same places, 4.5 to 1 or better, and no sign of a broken picture.
//  TC-WB17i nothing is cut: no text runs out of the screen or out of a box that cuts, no letter is under 12 points, every link is 44 or more both ways, the page does not move sideways.
//  TC-WB17j the app's own screen starts right below the top, within 40 points, and is drawn.
//  TC-WB17k zero page errors.
// ONCE, on the phone, on gate 517's slow line (1.6 Mbit/s, 150 ms, a processor four times slower) (CT_G636_ONLY=slow):
//  TC-WB17l the words are there before the picture has come, as soon as before the page had one: 236 to 244 ms without it, 228 to 300 with it (24 Dec 2026, eight
//           helpers on the machine). The bar is 450, for the best of three opens.
// THE COMMAND, run into a folder of its own (CT_G636_ONLY=drawn):
//  TC-WB17m node store/pictures.js --set banner,share draws both pictures that carry the name: the banner 1024 by 500 and the shared link's 1200 by 630, both JPEG. It refuses one whose cut takes a
//           piece of the elephant, whose words run into it, or whose words read under 4.5 to 1 (gates/draw-share-picture.js), so an end of 0 says that nothing is cut.
//  TC-WB17n the words on them are the name of app-settings.json and the front page's headline, one line, and no address.
// KNOW ITS LIMIT: headless Chromium with the harness's letters, wider than a phone's; that the page looks like the picture of question 335 is read by eye (the pictures of each run:
// 557-wb17-<size>.png). A picture of another subject under the same file name is seen by its md5 only.
// THE ENGINE BRANCH: nothing here asks an engine for anything.
// CONTROL-RECORD: 7a98bf13 2026-12-25 total=4 red=1 scope=env:CT_G636_ONLY=files how=the break 636-the-size-is-not-written-down (the phone's picture has no size in the page and none in its style): TC-WB17a red, the other three green.
// CONTROL-RECORD: 7a98bf13 2026-12-25 total=4 red=1 scope=env:CT_G636_ONLY=files how=the break 636-the-pictures-words-name-a-country (the words of the picture say where the fort stands): TC-WB17b red, the other three green.
// CONTROL-RECORD: ae5b0dd4 2026-12-25 total=21 red=3 scope=env:CT_G636_GEOS=w1440h900,w812h375,w1024h768 how=the break 636-the-dark-side-is-gone (no veil from the left on a wide screen), CT_G636_ONLY=screen, bundle 5e248234b404: TC-WB17f red at each of the three, the headline down to 2.91 to 1 on the bright wall of the fort; the other eighteen green.
// CONTROL-RECORD: ae5b0dd4 2026-12-25 total=18 red=3 scope=env:CT_G636_GEOS=390,se how=the break 636-the-size-is-not-written-down, CT_G636_ONLY=files,screen: TC-WB17a, and TC-WB17g at both sizes (the browser counts a jump of 0.23 and of 0.13); the other fifteen green.
// CONTROL-RECORD: ae5b0dd4 2026-12-25 total=14 red=4 scope=env:CT_G636_GEOS=390,se how=the break 636-the-picture-slides-under-the-words (88 points higher on a phone), CT_G636_ONLY=screen: TC-WB17e and TC-WB17f at both sizes, two lines on the picture and one of them down to 1.57 to 1; the other ten green.
// CONTROL-RECORD: ae5b0dd4 2026-12-25 total=2 red=2 scope=env:CT_G636_ONLY=drawn how=the break 636-the-banner-cuts-the-tower (the lower end of his picture): the command refuses the banner, TC-WB17m, and there is no banner to read, TC-WB17n.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),crypto=require('crypto');const L=require('../lib'),A=require('../app-settings'),HIS=require('../drive/his-picture');
const ROOT=L.ROOT,SITE=path.join(ROOT,'site'),PARTS=['files','screen','slow','drawn'],ONLY=(process.env.CT_G636_ONLY||'').split(',').filter(Boolean),on=(k)=>!ONLY.length||ONLY.includes(k);
const GEOS=[['390','390x844','under'],['se','320x568','under'],['w768h1024','768x1024','under'],['w1440h900','1440x900','behind'],['w812h375','812x375','behind'],['w1024h768','1024x768','behind']];
const WHICH=(process.env.CT_G636_GEOS||'').split(',').filter(Boolean);
// his picture of 24 Dec 2026 (docs/front-page-art): the wide file is his to the byte; the phone's is his f934b9238de214aa07182fa64bccb123 written again at a WebP quality of 56 (35 dB from it)
const HIS_OWN={'top-wide':'0812bf2453d26dd36dc04f86d67fb8ba','top-phone':'9d48fa310dc9472eeba051a355598276'};
const GROUND='#0a0605',PANEL='#1b120d',INK='#faf4ea',SOFT='#d3c4b1',GO='#e7b65f',FIRST_MS=450;
const read=(f)=>{try{return fs.readFileSync(path.join(ROOT,f),'utf8');}catch(e){return '';}};const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
const code=(h)=>h.replace(/<!--[\s\S]*?-->/g,'');const attr=(t,k)=>(new RegExp('\\s'+k+'="([^"]*)"').exec(t)||[])[1];
const rgb=(h)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const css=(h)=>'rgb('+rgb(h).join(', ')+')';const near=(a,b,by)=>Math.abs(a-b)<=(by===undefined?0.5:by);const r1=(n)=>Math.round(n*10)/10;
// the countries of the world by name, and the words people use for a look instead of naming one
const PLACES=(()=>{const n=new Intl.DisplayNames(['en'],{type:'region'}),out=[];for(let a=65;a<91;a++)for(let b=65;b<91;b++){const k=String.fromCharCode(a,b);let v='';try{v=n.of(k);}catch(e){}if(v&&v!==k&&!/^(Unknown|Pseudo|Outlying|European Union|Eurozone|United Nations)/.test(v))out.push(v);}
  return out.concat(['Indian','Rajasthan','Rajasthani','Rajput','Mughal','Persian','Oriental','Asian','Far East']);})();
const placeIn=(t)=>PLACES.find(p=>new RegExp('(^|[^\\p{L}])'+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','u').test(t));

function theFiles(){
  const page=read('site/index.html'),h=code(page),share=read('site/share-picture.html');const pic=(/<picture\b[^>]*class="art"[^>]*>[\s\S]*?<\/picture>/.exec(h)||[''])[0],src=(/<source\b[^>]*>/.exec(pic)||[''])[0],img=(/<img\b[^>]*>/.exec(pic)||[''])[0];
  const early=[...h.matchAll(/<link\b[^>]*rel="preload"[^>]*>/g)].map(m=>m[0]),bad=[];let list={};try{list=JSON.parse(read('site/pics/pictures.json'));}catch(e){}
  const cuts=[['top-wide',attr(src,'srcset'),src],['top-phone',attr(img,'src'),img]];
  for(const [n,at,tag] of cuts){let b=null;try{b=fs.readFileSync(path.join(SITE,'pics',n+'.webp'));}catch(e){bad.push(n+' is not there');continue;}
    const z=HIS.webpSize(b),v=md5(b),own=HIS.ELEPHANT[n];if(v!==HIS_OWN[n])bad.push(n+' is not his picture: '+v);if(!z||z.w!==own.w||z.h!==own.h)bad.push(n+' is '+(z?z.w+' by '+z.h:'no WebP picture'));
    if(at!=='pics/'+n+'.webp?v='+v.slice(0,8))bad.push('the page shows "'+at+'" for '+n+' (node site/pictures.js his writes the version)');if(+attr(tag,'width')!==own.w||+attr(tag,'height')!==own.h)bad.push('the page says '+attr(tag,'width')+' by '+attr(tag,'height')+' for '+n);
    const p=early.filter(x=>attr(x,'href')===at);if(p.length!==1||attr(p[0],'as')!=='image'||attr(p[0],'fetchpriority')!=='high')bad.push(n+' is not asked for early, once and first in line');
    if(!list[n]||list[n].md5!==v||list[n].w!==own.w)bad.push(n+' is not in pics/pictures.json as it is');}
  // the two early requests are for the screens the two cuts are shown on, and never both: a picture nobody sees would cost a phone half a second
  const mw=attr(early.find(x=>/top-wide/.test(x))||'','media'),mp=attr(early.find(x=>/top-phone/.test(x))||'','media'),ms=attr(src,'media');if(!mw||mw!==ms)bad.push('the wide cut is asked for early on "'+mw+'" and shown on "'+ms+'"');if(!mp)bad.push('the phone\'s cut is asked for early on every screen');
  if(early.length!==2)bad.push(early.length+' files are asked for early');if(attr(img,'fetchpriority')!=='high'||/loading=/.test(img))bad.push('the picture waits its turn in the page');
  L.say(!!pic&&!bad.length,'TC-WB17a his picture opens the page in two cuts, each the very file made from his, its size written down, asked for early for the screens it is shown on ('+cuts.map(([n])=>n+' '+(list[n]?Math.round(list[n].bytes/1024):'?')+' KB').join(', ')+')'+(bad.length?' - BUT: '+bad.slice(0,4).join('; '):''),bad);
  const alt=attr(img,'alt')||'',said=[['the page',h],['the share picture\'s page',code(share)],['the pictures\' list',Object.values(list).filter(x=>x.his).map(x=>x.shows).join(' ')],['the picture\'s own words',alt]],found=said.map(([k,t])=>[k,placeIn(t.replace(/<(style|script)\b[\s\S]*?<\/\1>/g,' '))]).filter(x=>x[1]);
  L.say(PLACES.length>200&&['fort','sunset','elephant','chessboard'].every(w=>new RegExp('\\b'+w+'\\b','i').test(alt))&&!found.length,'TC-WB17b the picture is called "'+alt+'", and none of '+PLACES.length+' names of countries and looks stands in the page, the share picture\'s page or the list'+(found.length?' - BUT: '+found.map(x=>x.join(' says ')).join('; '):''),found);
  const st=(x)=>(/<style>([\s\S]*?)<\/style>/.exec(x)||['',''])[1],vars=Object.fromEntries([...st(h).matchAll(/--(\w+):(#[0-9a-f]{6})/g)].map(m=>[m[1],m[2]])),colors=[];
  for(const [k,t] of [['the page',st(h)],['the share picture',st(share)]]){for(const m of t.matchAll(/#([0-9a-f]{6}|[0-9a-f]{3})\b/gi)){const x=m[1].length===3?m[1].replace(/./g,'$&$&'):m[1];colors.push([k,'#'+x,rgb('#'+x)]);}for(const m of t.matchAll(/rgba?\((\d+),\s*(\d+),\s*(\d+)/g))colors.push([k,m[0]+')',m.slice(1,4).map(Number)]);}
  const blue=colors.filter(([,,c])=>c[2]>c[0]),off=[['the ground',vars.bg,GROUND],['the panels',vars.panel,PANEL],['the words',vars.ink,INK],['the softer words',vars.soft,SOFT],['the button',vars.go,GO],['the browser\'s bar',attr((/<meta name="theme-color"[^>]*>/.exec(h)||[''])[0],'content'),GROUND]].filter(([,a,b])=>a!==b);
  L.say(colors.length>=20&&!blue.length&&!off.length,'TC-WB17c the colors are the icon\'s: ground '+vars.bg+', panels '+vars.panel+', words '+vars.ink+' and '+vars.soft+', the button '+vars.go+'; none of the '+colors.length+' colors of the two pages is bluer than it is red'+(off.length?' - BUT: '+off.map(x=>x[0]+' is '+x[1]+', not '+x[2]).join('; '):'')+(blue.length?' - BUT: '+blue.slice(0,4).map(x=>x[0]+' has '+x[1]).join(', '):''),{off,blue:blue.slice(0,8)});
  const top=(/<header\b[\s\S]*?<\/header>/.exec(h)||[''])[0],first=(/<main\b[\s\S]*?<section\b[^>]*>([\s\S]*?)<\/section>/.exec(h)||['',''])[1],shown=[...top.matchAll(/<img\b[^>]*>/g)].map(m=>attr(m[0],'src'));
  L.say(shown.length===1&&/top-phone/.test(shown[0])&&/pics\/review\.webp/.test(first)&&/^\s*<div><h2>/.test(first),'TC-WB17d the top holds his picture and nothing of the app ('+shown.join(', ')+'), and the first section after it shows a game under review',{shown,first:first.slice(0,120)});
}

// in the page: what stands where, from the top of the page
const BOXES=()=>{const R=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left+scrollX,t:r.top+scrollY,r:r.right+scrollX,b:r.bottom+scrollY,w:r.width,h:r.height};},q=(s)=>document.querySelector(s);
  const small=[],cut=[];let words=0;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!n.nodeValue.trim())continue;const e=n.parentElement,c=getComputedStyle(e),g=document.createRange();g.selectNodeContents(n);const rs=[...g.getClientRects()].filter(r=>r.width>1&&r.height>1);if(!rs.length||c.visibility==='hidden')continue;words++;
    const t=n.nodeValue.replace(/\s+/g,' ').trim().slice(0,30);if(parseFloat(c.fontSize)<12)small.push(t+' '+c.fontSize);
    for(const r of rs){if(r.left<-0.5||r.right>innerWidth+0.5){cut.push('"'+t+'" runs to '+Math.round(r.right)+' of '+innerWidth);break;}let hit=null;for(let a=e;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a);if(s.overflowX==='visible'&&s.overflowY==='visible')continue;const x=a.getBoundingClientRect();if(r.left<x.left-0.5||r.right>x.right+0.5||r.top<x.top-0.5||r.bottom>x.bottom+0.5){hit=a.className||a.tagName;break;}}if(hit){cut.push('"'+t+'" is cut by '+hit);break;}}}
  const links=[...document.querySelectorAll('a[href]')].map(a=>[a.textContent.trim(),a.getBoundingClientRect()]).filter(x=>x[1].width>1).map(([t,r])=>({t,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10}));
  const first=q('main section'),pic=first&&[...first.querySelectorAll('img')].find(i=>i.getBoundingClientRect().width>1);
  return {hero:R(q('.hero')),art:R(q('.art')),gold:[...document.querySelectorAll('.hero a[href]')].map(R).filter(r=>r.w>1),vh:innerHeight,first:R(first),screen:pic?{src:pic.getAttribute('src'),ok:pic.complete&&pic.naturalWidth>0,box:R(pic.closest('.cut'))}:null,vw:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth,sh:document.documentElement.scrollHeight,words,small,cut,links,cls:window.__cls};};
const COUNT_JUMPS=()=>{window.__cls=0;try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__cls+=e.value;}).observe({type:'layout-shift',buffered:true});}catch(e){window.__cls=-1;}};
// the first screen without its words, one point a pixel. A line under the first screen has no point there and counts as 0: every line of the top stands on the first screen
async function readTop(p,lines,m){const off=await p.addStyleTag({content:HIS.NO_WORDS});const png=await p.screenshot({clip:{x:0,y:0,width:m.vw,height:Math.min(m.vh,Math.ceil(m.hero.b))}});await off.evaluate(x=>x.remove());return {png,lines:HIS.read(png,lines,0,0)};}
const low=(ls)=>ls.filter(x=>x.low<4.5).map(x=>'"'+x.t+'" '+x.low+' on '+(x.at||[])[2]+' at '+(x.at||[]).slice(0,2).join(','));const least=(ls)=>Math.min(...ls.map(x=>x.low));
const same=(a,b)=>a.length===b.length&&a.every((x,i)=>x.t===b[i].t&&near(x.l,b[i].l)&&near(x.y,b[i].y)&&near(x.r,b[i].r)&&near(x.b,b[i].b));
// every point of a box of the photographed first screen that is not the color c, the golden button left out
function other(png,box,c,gold){const p=require('../../store/icon').readPng(png);let n=0,all=0,at=null;for(let y=Math.ceil(box.t);y<Math.min(p.h,Math.floor(box.b));y++)for(let x=Math.max(0,Math.ceil(box.l));x<Math.min(p.w,Math.floor(box.r));x++){if(gold.some(g=>x>=g.l-1&&x<=g.r+1&&y>=g.t-1&&y<=g.b+1))continue;const i=(y*p.w+x)*p.n;all++;if(Math.abs(p.px[i]-c[0])>2||Math.abs(p.px[i+1]-c[1])>2||Math.abs(p.px[i+2]-c[2])>2){n++;at=at||[x,y,p.px[i],p.px[i+1],p.px[i+2]];}}return {n,all,at};}

async function screen(geo,S,how){
  const b=await L.launch({geo,name:'g636-'+geo,dev:false}),url=b.url+'site/index.html';
  try{
    // the picture held back, then let through
    const p=b.page;await p.addInitScript(COUNT_JUMPS);let go=false;const held=[];await p.route(/\/pics\/top-/,r=>{if(go)return r.continue();held.push(r);});
    await p.goto(url,{waitUntil:'domcontentloaded'});await b.settle(250);const l0=await p.evaluate(HIS.LINES,'.hero'),m0=await p.evaluate(BOXES),t0=await readTop(p,l0,m0),bare=other(t0.png,m0.art,rgb(GROUND),m0.gold);
    go=true;for(const r of held)await r.continue();await p.waitForFunction(()=>{const i=document.querySelector('.art img');return !!i&&i.complete&&i.naturalWidth>0;},null,{timeout:15000}).catch(()=>{});await p.evaluate(()=>document.querySelector('.art img').decode().catch(()=>0));await b.settle(200);
    const l1=await p.evaluate(HIS.LINES,'.hero'),m1=await p.evaluate(BOXES),e=await p.evaluate(HIS.AT,['.art img',HIS.ELEPHANT]);
    const cutFor=how==='behind'||geo==='w768h1024'?'top-wide':'top-phone',f=e?e.frame:null,on=e?l1.filter(x=>how==='under'?x.b>f.t:x.r>e.at.l-8):l1;
    const place=!!f&&near(f.r,m1.vw,1)&&near(e.right,f.r,1)&&(how==='under'?near(f.l,0,1):f.t<=0.5&&near(f.b,m1.hero.b,1)&&f.l<=m1.vw*0.45);
    L.say(!!e&&e.file===cutFor&&e.whole&&place&&l1.length>=5&&!on.length,'TC-WB17e DENOMINATOR '+S+' his picture is drawn ('+(e?e.file:'NOT THERE')+'), its right edge kept, the elephant whole ('+(e?[e.at.l,e.at.t,e.at.r,e.at.b].map(Math.round).join(', '):'-')+(how==='under'?'), under the words: none of the '+l1.length+' lines lies on it':'), over the whole top: each of the '+l1.length+' lines ends left of the elephant')+(on.length?' - BUT: '+on.map(x=>'"'+x.t+'" ('+Math.round(x.r)+', '+Math.round(x.b)+')').join(', '):''),{e,vw:m1.vw,hero:m1.hero});
    const t1=await readTop(p,l1,m1);L.say(t1.lines.length>=5&&!low(t1.lines).length,'TC-WB17f '+S+' each of the '+t1.lines.length+' lines of the top reads at 4.5 to 1 or better at every point behind it (the weakest '+least(t1.lines)+': "'+(t1.lines.find(x=>x.low===least(t1.lines))||{t:''}).t+'")'+(low(t1.lines).length?' - BUT: '+low(t1.lines).join('; '):''),t1.lines.map(x=>[x.t,x.low,x.n]));
    const moved=['hero','art','first'].filter(k=>!m0[k]||!m1[k]||!['l','t','r','b'].every(s=>near(m0[k][s],m1[k][s])));
    L.say(held.length>=1&&same(l0,l1)&&!moved.length&&m0.sh===m1.sh&&m1.cls===0&&bare.all>1000&&!bare.n,'TC-WB17g '+S+' nothing jumps when the picture comes: '+l0.length+' lines, the top and the section after it stand where they stood, the browser counts '+m1.cls+' jumps, and until then its place has the ground\'s color ('+bare.n+' of '+bare.all+' points have another)',{held:held.length,moved,sh:[m0.sh,m1.sh],bare:bare.at});
    await p.evaluate(async()=>{for(const i of document.images){i.loading='eager';}await Promise.all([...document.images].filter(i=>i.getBoundingClientRect().width>1).map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));});await b.settle(150);const m2=await p.evaluate(BOXES);await b.shot('557-wb17-'+S);await b.shot('557-wb17-'+S+'-whole',{fullPage:true});
    const tight=m2.links.filter(x=>x.w<44||x.h<44);L.say(m2.words>=20&&!m2.cut.length&&!m2.small.length&&m2.links.length>=6&&!tight.length&&m2.sw<=m2.vw+0.5,'TC-WB17i '+S+' nothing is cut ('+m2.words+' pieces of text), nothing is under 12 points, each of the '+m2.links.length+' links is 44 or more both ways, and the page is as wide as the screen ('+m2.sw+' of '+m2.vw+')'+(m2.cut.concat(m2.small).length?' - BUT: '+m2.cut.concat(m2.small).slice(0,3).join('; '):'')+(tight.length?' - small: '+tight.map(x=>x.t+' '+x.w+'x'+x.h).join(', '):''),{cut:m2.cut,small:m2.small,tight});
    const s=m2.screen;L.say(!!s&&/review\.webp/.test(s.src)&&s.ok&&m2.first.t-m2.hero.b>=0&&m2.first.t-m2.hero.b<=40&&s.box.w>=200&&s.box.h>=300,'TC-WB17j '+S+' the app\'s own screen comes right below: the first section starts '+r1(m2.first.t-m2.hero.b)+' points under the top and shows '+(s?s.src.replace(/\?.*/,'')+', '+Math.round(s.box.w)+' by '+Math.round(s.box.h):'nothing'),s);
    // the picture does not come at all
    const q=await b.ctx.newPage();q.on('pageerror',x=>b.errs.push(String(x)));await q.route(/\/pics\/top-/,r=>r.abort());await q.goto(url,{waitUntil:'load'});await q.waitForTimeout(200);const l3=await q.evaluate(HIS.LINES,'.hero'),m3=await q.evaluate(BOXES),t3=await readTop(q,l3,m3),sign=other(t3.png,m3.art,rgb(GROUND),m3.gold),none=await q.evaluate(()=>document.querySelector('.art img').naturalWidth);await q.close();
    L.say(none===0&&same(l1,l3)&&!low(t3.lines).length&&!sign.n,'TC-WB17h '+S+' without the picture the same '+l3.length+' lines stand in the same places and read ('+least(t3.lines)+' to 1 or better), with no sign of a broken picture ('+sign.n+' points of its place are painted)'+(low(t3.lines).length?' - BUT: '+low(t3.lines).join('; '):''),{none,same:same(l1,l3),sign:sign.at});
    L.say(b.errs.length===0,'TC-WB17k '+S+' zero page errors',b.errs.slice(0,3));
  }finally{await b.close();}
}

async function slow(){
  const b=await L.launch({geo:'390',name:'g636-slow',dev:false}),url=b.url+'site/index.html',seen=[];
  try{for(let k=0;k<3;k++){const p=await b.ctx.newPage(),c=await b.ctx.newCDPSession(p);await c.send('Network.enable');await c.send('Network.setCacheDisabled',{cacheDisabled:true});await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});await c.send('Emulation.setCPUThrottlingRate',{rate:4});
    await p.goto(url,{waitUntil:'load'});await p.waitForTimeout(300);seen.push(await p.evaluate(()=>({words:Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{startTime:-1}).startTime),pics:performance.getEntriesByType('resource').filter(r=>/\/top-/.test(r.name)).map(r=>[r.name.replace(/.*\/|\?.*/g,''),Math.round(r.startTime),Math.round(r.responseEnd)])})));await p.close();}
  }finally{await b.close();}
  const best=Math.min(...seen.map(s=>s.words)),odd=seen.filter(s=>s.pics.length!==1||s.pics[0][0]!=='top-phone.webp'||s.words<=0||s.words>s.pics[0][2]);
  L.say(seen.length===3&&best>0&&best<=FIRST_MS&&!odd.length,'TC-WB17l on a slow line the words are there after '+best+' ms (the bar '+FIRST_MS+'), before his picture has come, and one cut of it comes ('+seen.map(s=>s.words+' the words, '+(s.pics[0]||[])[2]+' the picture').join('; ')+')',seen);
}

function drawn(){
  const out=fs.mkdtempSync(path.join(os.tmpdir(),'ct636-'));process.on('exit',()=>{try{fs.rmSync(out,{recursive:true,force:true});}catch(e){}});const S=A.read(path.join(ROOT,'app-settings.json')),hosts=[S.address,S.nextAddress,S.formerAddress].filter(x=>/^https?:/.test(x||'')).map(x=>new URL(x).hostname);
  const r=cp.spawnSync(process.execPath,[path.join(ROOT,'store','pictures.js'),'--out',out,'--set','banner,share'],{cwd:ROOT,encoding:'utf8',timeout:100000}),said=((r.stdout||'')+(r.stderr||'')).trim(),get=(f)=>{try{return A.jpegSize(fs.readFileSync(path.join(out,f)));}catch(e){return null;}};const n=get('banner.jpg'),s=get('og-card.jpg');
  L.say(r.status===0&&!!n&&n.w===1024&&n.h===500&&!!s&&s.w===1200&&s.h===630,'TC-WB17m one command draws both pictures that carry the name, with nothing cut: the banner '+(n?n.w+' by '+n.h:'NOT THERE')+' and the shared link\'s '+(s?s.w+' by '+s.h:'NOT THERE')+' (it ended with '+r.status+')',said.split('\n').filter(l=>/NOT DRAWN|og-card|banner/.test(l)).map(l=>l.slice(0,300)));
  let e={};try{e=JSON.parse(fs.readFileSync(path.join(out,'list.json'),'utf8'))['banner.jpg'];}catch(x){}const head=((/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(code(read('site/index.html')))||['',''])[1]).replace(/<br\s*\/?>/g,' ').replace(/\s+/g,' ').trim(),card=/drawn for "([^"]*)", "([^"]*)"/.exec(said)||[];
  const pg=code(read(A.PICTURE.page)).replace(/<(style|script|title)\b[\s\S]*?<\/\1>/g,' ');
  L.say(!!head&&e.words===S.name+' '+head&&card[1]===S.name&&card[2]===head&&hosts.length>=1&&!hosts.some(x=>pg.includes(x))&&!/data-app="[^"]*(host|domain|address|formerHost)[^"]*"/.test(pg),'TC-WB17n both say "'+S.name+'" and "'+head+'", the front page\'s headline, and none of the app\'s addresses ('+hosts.length+')',{banner:e.words,share:card.slice(1)});
}

L.run(async()=>{
  const odd=ONLY.filter(k=>!PARTS.includes(k)).concat(WHICH.filter(k=>!GEOS.some(g=>g[0]===k||g[1]===k)));if(odd.length){L.say(false,'TC-WB17 PRECONDITION this test does not know '+odd.join(', ')+' (parts: '+PARTS.join(', ')+'; sizes: '+GEOS.map(g=>g[0]).join(', ')+')');return;}
  if(on('files'))theFiles();
  if(on('screen'))for(const [geo,S,how] of GEOS)if(!WHICH.length||WHICH.includes(geo)||WHICH.includes(S))await screen(geo,S,how);
  if(on('slow'))await slow();
  if(on('drawn'))drawn();
});
