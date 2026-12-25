'use strict';
// gates/regress/517-the-front-page.js - THE WEBSITE'S FRONT PAGE SAYS WHAT HE PICKED, OPENS THE APP, AND IS LIGHT, QUIET AND READABLE. TC-WB2a..r.
//
// WHY [batch 18 #557 B3, WB2; jobs/a-front-page-for-the-website-2026-12-23; his question 217 (the website first), his answer 298 A (look A: dark, the app in front) and
// 297 A (the words the stores show: "Learn chess. Understand why."); US-R330]: a stranger who gets the address meets this page before the app. It lives in site/, nothing in
// the app links to it and it asks not to be listed, until he has an address for it.
// SINCE WB17 (batch 18, B58; his question 335) the top is his own picture, a fort at sunset and an elephant on a chessboard, and the phone that stood there shows its screen in the first
// section, right below. GATE 636 HOLDS THE TOP (the picture, the words on it, that nothing jumps); the lines here that read the phone in front were keyed to the picture, and are marked.
//
// THE FILES, in plain Node, in a second (CT_G517_ONLY=files runs these alone):
//  TC-WB2a site/index.html is there and asks not to be listed; nothing the app serves links into site/; and the looks he did not pick are gone from the folder.
//  TC-WB2b it asks nobody else for anything: no address of another site, no script at all, no style file, no letters from elsewhere.
//  TC-WB2c DENOMINATOR the page shows four pictures or more, each is there, and the page with everything it shows weighs under 400 KB, on the screen that loads the heavier of the two
//          cuts of his picture (WB17: nobody loads both).
//  TC-WB2d the pictures are the app's own, made by site/pictures.js: each file is the one pics/pictures.json was written with, it is as wide and tall as the page says, and the
//          words that stood on those screens name the example players and no real person. (A test cannot read a picture, so it reads the words the script saw on the screen.
//          An opening's name is a word of chess and not a person: gates/drive/showcase.js, realIn.) The page asks for each by its version (?v=, the first eight of its md5):
//          sw.js keeps a picture for good on a phone that has the app, so under one address he would go on seeing the first one. The one loaded early is asked for under the
//          same address as the one shown, or it would come down twice.
//  TC-WB2e what the page says in numbers is what the app says: the puzzles it counts, the two minutes of a first lesson.
//  TC-WB2p the headline and the first sentence are his words of question 297, letter for letter, in the tab too; and the review of your own games comes right after them.
// ON A PHONE (375x812), THE SAME PHONE HELD SIDEWAYS (812x375), AN IPAD UPRIGHT (820x1180) AND A COMPUTER (1440x900):
//  TC-WB2f nothing runs past the side of the screen, every picture is drawn, and the headline and Open the app are whole on the first screen. (WB17: the summary of a review stands beside the
//          review where the page is 1000 points wide or more, and only there.)
//  TC-WB2g the name in the tab, at the top and at the foot is the one of app-settings.json.
//  TC-WB2h every word reads at 4.5 to 1 or better, 3 to 1 for large ones (gates/contrast.js, the app's own measure; for a ground that fades it takes the palest colour). It cannot see a photo:
//          the words of the top are read on his picture by gate 636, point by point.
//  TC-WB2i every link takes a tap over 44 points both ways, and is the topmost thing at its own middle.
//  TC-WB2j the two store buttons are out of sight while they have no address, and with one they stand whole on the screen, 44 or more tall.
//  TC-WB2q every picture of the app fills its frame down to the frame's lower edge, and a panel's frame stands on the panel's lower edge. (On the iPad the first page drawn
//          had a black strip of 53 points under two of the pictures, and one frame ended in the air.)
//  TC-WB2k zero page errors.
// ONCE, on the phone:
//  TC-WB2l every link answers; Privacy, Terms, Support and Delete account are among them.
//  TC-WB2o the page asked its own address only.
//  TC-WB2r on the smallest phone (320x568) his picture stands between the two sides, from edge to edge, and the headline too. (WB17; until then it was the phone in front, whose left edge
//          had stood 7 points outside.)
//  TC-WB2n on a slow phone line (1.6 Mbit/s, 150 ms, a processor four times slower: gate 370's line) the largest thing on the first screen is drawn in under a second, in the
//          best of three opens - the machine is shared, and the line is what is measured.
//  TC-WB2m Open the app opens the app, on Home.
// THE ENGINE BRANCH: nothing here asks an engine for anything.
// KNOW ITS LIMIT: headless Chromium with the harness's letters, not his Safari; how the page looks is his to say (the pictures of each run: 557-wb2-<size>.png). The pictures
// of the app are read through the words the script saw when it drew them, so a picture drawn from an older build is seen only by the build number the list names (a note).
// Support is job WB3's page (support.html at the root), in the tree since 24 Dec 2026.
// CONTROL-RECORD: 976b87b1 2026-12-24 total=6 red=1 scope=env:CT_G517_ONLY=files how=the break 517-a-counter-from-another-site-comes-in (a visitor counter's script in the page's head): TC-WB2b red, the other five green; and the break 517-the-headline-is-the-old-one-again: TC-WB2p red, the other five green. The lines that need a browser, and the third break, are the pairs run's.
// CONTROL-RECORD: 7a98bf13 2026-12-25 total=6 red=1 scope=env:CT_G517_ONLY=files how=the break 517-a-counter-from-another-site-comes-in, again on the page with his picture at the top (WB17): TC-WB2b red, the other five green.
// CONTROL-RECORD: 7a98bf13 2026-12-25 total=6 red=1 scope=env:CT_G517_ONLY=files how=the break 517-the-headline-is-the-old-one-again: TC-WB2p red, the other five green.
// CONTROL-RECORD: 72291395 2026-12-25 total=18 red=1 scope=env:CT_G517_GEOS=w375h812 how=the break 517-his-picture-hangs-off-the-side (his picture has a width of its own, 360 points): TC-WB2r red alone, in the browser.
// CONTROL-RECORD: 72291395 2026-12-25 total=13 red=1 scope=env:CT_G517_GEOS=w1440h900 how=the break 517-the-store-buttons-show-with-no-address: TC-WB2j red alone, in the browser.
const fs=require('fs'),path=require('path'),crypto=require('crypto');const L=require('../lib');const A=require('../app-settings'),C=require('../contrast'),W=require('../drive/showcase');
const ROOT=L.ROOT,SITE=path.join(ROOT,'site'),PAGE=path.join(SITE,'index.html'),ONLY=process.env.CT_G517_ONLY||'';
const HEAD='Learn chess. Understand why.',FIRST='Learn openings, solve puzzles, and see why a move in your game was a mistake.';
const GEOS=[['w375h812','375x812'],['w812h375','812x375'],['w820h1180','820x1180'],['w1440h900','1440x900']],WHICH=(process.env.CT_G517_GEOS||'').split(',').filter(Boolean);   // CT_G517_GEOS: some of the sizes, for a short run
const read=(f)=>{try{return fs.readFileSync(f,'utf8');}catch(e){return '';}};const kb=(n)=>Math.round(n/102.4)/10;
// the page's own words, tags out; a line break in a heading is a space
const plain=(h)=>h.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>/g,' ').replace(/<br\s*\/?>/g,' ').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const inner=(h,re)=>{const m=re.exec(h);return m?plain(m[1]):'';};
// how wide and tall a WebP file is, read from its own first bytes
function webpSize(b){try{if(b.toString('latin1',0,4)!=='RIFF'||b.toString('latin1',8,12)!=='WEBP')return null;const k=b.toString('latin1',12,16);
  if(k==='VP8 ')return {w:b.readUInt16LE(26)&0x3fff,h:b.readUInt16LE(28)&0x3fff};
  if(k==='VP8L'){const v=b.readUInt32LE(21);return {w:(v&0x3fff)+1,h:((v>>14)&0x3fff)+1};}
  if(k==='VP8X')return {w:b.readUIntLE(24,3)+1,h:b.readUIntLE(27,3)+1};}catch(e){}return null;}

function theFiles(){
  const h=read(PAGE),code=h.replace(/<!--[\s\S]*?-->/g,'');const robots=/<meta name="robots" content="([^"]*)"/.exec(code);
  const from=['index.html','manifest.webmanifest','sw.js','privacy.html','terms.html','refund.html','delete-account.html','support.html','chess.jsx'].map(f=>[f,read(path.join(ROOT,f))]);from.push(['the bundle',read(path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')))]);
  const links=[];for(const [f,t] of from)for(const m of t.matchAll(/["'(=]((?:\.\.?\/)?site\/[\w./-]*)/g))links.push(f+' '+m[1]);
  let looks=[];try{looks=fs.readdirSync(SITE).filter(f=>/^look-/.test(f));}catch(e){}
  L.say(h.length>2000&&!!robots&&/\bnoindex\b/.test(robots[1])&&!links.length&&!looks.length,'TC-WB2a the front page is there, asks not to be listed ('+(robots?robots[1]:'no such line')+'), nothing of the app links to it'+(links.length?' - BUT: '+links.slice(0,3).join(', '):'')+', and no other look is left in site/'+(looks.length?' - BUT: '+looks.join(', '):''),{links,looks});
  if(h.length<=2000)return null;
  const out=[...code.matchAll(/(?:src|href|srcset|content|action|poster|data)\s*=\s*["']?\s*((?:[a-z][a-z0-9+.-]*:)?\/\/[^"'\s>]+)|url\(\s*["']?\s*((?:[a-z][a-z0-9+.-]*:)?\/\/[^"')\s]+)/gi)].map(m=>m[1]||m[2]);
  const ext=[...code.matchAll(/<script\b|<link[^>]*rel=["']?stylesheet|@import|@font-face|<iframe\b|<object\b|<embed\b/gi)].map(m=>m[0].slice(0,40));
  L.say(!out.length&&!ext.length,'TC-WB2b the page asks nobody else for anything ('+(out.concat(ext).slice(0,3).join(' | ')||'no address of another site, no script, no style file, no letters from elsewhere')+')',{out,ext});
  // everything the page shows: its pictures, and what its head names (the first picture loaded early, the tab's icon)
  const pics=[...code.matchAll(/<img\b[^>]*\ssrc="([^"]+)"[^>]*>/g)].map(m=>({src:m[1],w:+(/\swidth="(\d+)"/.exec(m[0])||[0,0])[1],h:+(/\sheight="(\d+)"/.exec(m[0])||[0,0])[1],alt:(/\salt="([^"]*)"/.exec(m[0])||[0,''])[1]}));
  const cuts=[...code.matchAll(/<source\b[^>]*\ssrcset="([^"]+)"/g)].map(m=>m[1]),top=pics.filter(p=>/^pics\/top-/.test(p.src)).map(p=>p.src);   // WB17: his picture, one of two cuts
  const bare=(f)=>f.split('?')[0],early=[...code.matchAll(/<link\b[^>]*\srel="preload"[^>]*>/g)].map(m=>(/\shref="([^"]*)"/.exec(m[0])||[0,''])[1]);
  const files=[...new Set([...pics.map(p=>p.src),...cuts,...[...code.matchAll(/<link\b[^>]*\shref="([^"#:]+)"/g)].map(m=>m[1]),...[...code.matchAll(/url\(["']?([^"')#:]+)["']?\)/g)].map(m=>m[1])].map(bare))];
  const at=(f)=>path.resolve(SITE,f),gone=files.filter(f=>!fs.existsSync(at(f)));const kbOf=(f)=>gone.includes(f)?0:fs.statSync(at(f)).size,spare=cuts.concat(top).map(bare).map(kbOf).sort((a,b)=>a-b).slice(0,-1).reduce((s,n)=>s+n,0),size=Buffer.byteLength(h)+files.reduce((s,f)=>s+kbOf(f),0)-spare;
  L.say(pics.length>=4&&!gone.length&&size<400*1024,'TC-WB2c DENOMINATOR the page shows '+pics.length+' pictures, and with everything it shows ('+files.length+' files) it weighs '+kb(size)+' KB, under 400'+(gone.length?'; NOT THERE: '+gone.join(', ')+' (make them: node site/pictures.js)':''),{files,gone,size});
  let list={};try{list=JSON.parse(read(path.join(SITE,'pics','pictures.json')));}catch(e){}
  const bad=early.filter(f=>!pics.some(p=>p.src===f)&&!cuts.includes(f)).map(f=>'the page loads '+f+' early and shows it under another address, so it comes down twice');let players=0;const builds=new Set();
  for(const p of pics.filter(p=>!top.includes(p.src))){const n=path.basename(bare(p.src)).replace(/\.\w+$/,''),e=list[n];if(gone.includes(bare(p.src)))continue;if(!/^pics\//.test(p.src)){bad.push(p.src+' is not one of the app\'s own pictures');continue;}if(!e){bad.push(n+' is not in the list');continue;}
    const b=fs.readFileSync(at(bare(p.src))),s=webpSize(b),v=(/\?v=([0-9a-f]+)$/.exec(p.src)||[])[1];if(crypto.createHash('md5').update(b).digest('hex')!==e.md5)bad.push(n+' is not the file the script wrote');
    if(v!==e.md5.slice(0,8))bad.push(n+' is asked for as version '+(v||'none')+', and it is '+e.md5.slice(0,8)+' (node site/pictures.js writes it into the page)');
    if(!s||!p.w||!p.h||s.w!==p.w||s.h!==p.h)bad.push(n+' is '+(s?s.w+' by '+s.h:'not a WebP picture')+' and the page says '+p.w+' by '+p.h);
    if(p.alt.length<=10)bad.push(n+' has no words for somebody who cannot see it');
    const m=W.realIn(e.words);if(m)bad.push(n+' shows "'+m[0]+'"');if(!(e.words||'').trim())bad.push(n+' has no words in the list');if(/\bRobin\b/.test(e.words)&&/\bSam\b/.test(e.words))players++;builds.add(e.build+' '+e.bundle);}
  L.say(!bad.length&&players>=2&&pics.length>gone.length&&top.length===1,'TC-WB2d the pictures under his own are the app\'s, as the script wrote them, asked for by their versions, as large as the page says, with the example players ('+players+' of '+(pics.length-top.length)+' show Robin and Sam) and no real person'+(bad.length?': '+bad.slice(0,4).join('; '):''),bad);
  if(builds.size)L.note('the pictures show '+[...builds].join(', ')+' (the build and bundle they were drawn from). Draw them again after a change to those screens: node site/pictures.js');
  // Home's own words under Puzzles (HM21 made them "890 puzzles, easy to hard")
  const t=plain(code),js=from[from.length-1][1];const n=(/\b(\d[\d,]*) puzzles/.exec(t)||[])[1],app=(/(\d+) puzzles, easy to hard/.exec(js)||[])[1];const two=/takes two minutes/i.test(t);
  L.say(!!n&&!!app&&n.replace(/,/g,'')===app&&(!two||/Two minutes, move by move/.test(js)),'TC-WB2e its numbers are the app\'s: '+(n||'no')+' puzzles (the app says '+(app||'nothing')+')'+(two?', and a first lesson of two minutes, as Home says'+(/Two minutes, move by move/.test(js)?'':' - BUT Home does not say so'):''),{n,app,two});
  const h1=inner(code,/<h1\b[^>]*>([\s\S]*?)<\/h1>/),lead=inner(code,/<p class="lead"[^>]*>([\s\S]*?)<\/p>/),title=inner(code,/<title\b[^>]*>([\s\S]*?)<\/title>/),desc=(/<meta name="description" content="([^"]*)"/.exec(code)||[0,''])[1];
  const first=(/<main\b[\s\S]*?<section\b[^>]*>([\s\S]*?)<\/section>/.exec(code)||[0,''])[1];const review=/pics\/summary\.webp/.test(first)&&/\bgrade\b/.test(plain(first))&&/\bgame\b/.test(plain(first));
  L.say(h1===HEAD&&lead===FIRST&&title.endsWith(HEAD)&&desc===FIRST&&review,'TC-WB2p the headline is "'+h1+'" and the first sentence "'+lead+'", his words of question 297, in the tab ("'+title+'") and in the page\'s description too; the review of your own games comes right after ('+(review?'"'+inner(first,/<h2\b[^>]*>([\s\S]*?)<\/h2>/)+'"':'NOT the first section')+')',{h1,lead,title,desc,review});
  return h;
}

const LOOK=()=>{const vis=(e)=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&c.display!=='none';};const R=(e)=>{const r=e.getBoundingClientRect();return {l:Math.round(r.left*10)/10,t:Math.round(r.top*10)/10,r:Math.round(r.right*10)/10,b:Math.round(r.bottom*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};};
  const h1=document.querySelector('h1'),go=[...document.querySelectorAll('a')].filter(a=>/^Open the app$/.test(a.textContent.trim())&&vis(a));const g=document.createRange();if(h1)g.selectNodeContents(h1);
  return {sw:document.documentElement.scrollWidth,cw:document.documentElement.clientWidth,sh:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight,
    h1:h1?{...(()=>{const r=g.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom};})(),lines:new Set([...g.getClientRects()].map(r=>Math.round(r.top))).size,fs:parseFloat(getComputedStyle(h1).fontSize)}:null,go:go.map(R),
    pics:[...document.images].map(i=>({src:i.getAttribute('src'),ok:i.complete&&i.naturalWidth>0,seen:vis(i)})),title:document.title,store:[...document.querySelectorAll('.store')].map(a=>({k:a.getAttribute('data-store'),href:a.getAttribute('href'),seen:vis(a)})),
    fill:[...document.querySelectorAll('.cut')].filter(vis).map(f=>{const i=f.querySelector('img'),r=f.getBoundingClientRect(),q=i?i.getBoundingClientRect():{bottom:-1},pan=f.closest('.pan');return {src:i?i.getAttribute('src').replace(/^pics\/|\.webp.*$/g,''):'none',
      empty:Math.round((r.bottom-parseFloat(getComputedStyle(f).borderBottomWidth)-q.bottom)*10)/10,air:pan?Math.round((pan.getBoundingClientRect().bottom-r.bottom)*10)/10:0};}),
    foot:(document.querySelector('footer')||{textContent:''}).textContent.replace(/\s+/g,' '),name:(document.querySelector('.name')||{textContent:''}).textContent.trim(),font:h1?getComputedStyle(h1).fontFamily.split(',')[0]:''};};
// each link brought on the screen, walked from its middle outwards for as long as it is the topmost thing
const TAPS=async()=>{const out=[];for(const a of document.querySelectorAll('a[href],button')){const r0=a.getBoundingClientRect();if(r0.width<=1||r0.height<=1)continue;a.scrollIntoView({block:'center'});await new Promise(k=>requestAnimationFrame(()=>requestAnimationFrame(k)));
  const r=a.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;const mine=(px,py)=>{const h=document.elementFromPoint(px,py);return !!h&&(h===a||a.contains(h));};const run=(dx,dy)=>{let n=0;while(n<120&&mine(x+dx*(n+0.5),y+dy*(n+0.5)))n+=0.5;return n;};
  out.push({txt:a.textContent.trim().slice(0,24),mid:mine(x,y),w:Math.round((run(-1,0)+run(1,0))*10)/10,h:Math.round((run(0,-1)+run(0,1))*10)/10});}scrollTo(0,0);return out;};

L.run(async()=>{
  const odd=WHICH.filter(k=>!GEOS.some(g=>g.includes(k)));if(odd.length){L.say(false,'TC-WB2 PRECONDITION this test does not know the size '+odd.join(', ')+' ('+GEOS.map(g=>g[0]).join(', ')+')');return;}
  const NAME=A.appName();if(!theFiles()||ONLY==='files')return;
  for(const [geo,S] of GEOS){if(WHICH.length&&!WHICH.includes(geo)&&!WHICH.includes(S))continue;const b=await L.launch({geo,name:'g517-'+geo,dev:false});const url=b.url+'site/index.html';const asked=[];b.page.on('request',r=>asked.push(r.url()));
    await b.page.goto(url,{waitUntil:'load'});await b.page.evaluate(async()=>{for(const i of document.images){i.loading='eager';}await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));});await b.settle(300);
    const m=await b.page.evaluate(LOOK);await b.shot('557-wb2-'+geo);await b.shot('557-wb2-'+geo+'-whole',{fullPage:true});
    const hidden=m.pics.filter(p=>!p.seen).map(p=>p.src.replace(/^pics\/|\.webp.*$/g,'')).join(', '),away=+S.split('x')[0]>=1000?'':'summary';   // WB17: the summary has room beside the review from 1000 points on
    L.say(m.sw<=m.cw+0.5&&m.pics.length>=4&&m.pics.every(p=>p.ok)&&hidden===away&&!!m.h1&&m.h1.l>=0&&m.h1.r<=m.vw&&m.h1.t>=0&&m.h1.b<=m.vh&&m.go.length>=1&&m.go[0].l>=0&&m.go[0].r<=m.vw&&m.go[0].t>=0&&m.go[0].b<=m.vh,'TC-WB2f '+S+' nothing runs past the side ('+m.sw+' of '+m.cw+'), '+m.pics.filter(p=>p.ok&&p.seen).length+' of '+m.pics.length+' pictures are drawn'+(hidden?' (not on this screen: '+hidden+')':'')+', the headline ('+(m.h1?m.h1.lines+' lines of '+m.h1.fs+', in '+m.font:'none')+') ends at '+Math.round(m.h1?m.h1.b:-1)+' and Open the app at '+Math.round(m.go.length?m.go[0].b:-1)+' of '+m.vh,m);
    const thin=m.fill.filter(f=>f.empty>0.5||Math.abs(f.air)>1);L.say(m.fill.length>=4&&m.fill.length===m.pics.filter(p=>p.seen).length-1/* all but his own */&&!thin.length,'TC-WB2q '+S+' each of the '+m.fill.length+' pictures fills its frame, and the panels\' frames stand on the panels\' lower edge'+(thin.length?'; not: '+thin.map(f=>f.src+(f.empty>0.5?' '+f.empty+' empty under it':'')+(Math.abs(f.air)>1?' '+f.air+' above the edge':'')).join(', '):''),m.fill);
    L.say(m.title.startsWith(NAME+':')&&m.name===NAME&&m.foot.includes(NAME),'TC-WB2g '+S+' the name is "'+NAME+'" in the tab, at the top and at the foot',{title:m.title,name:m.name,foot:m.foot.slice(0,120)});
    let low=[],seen=0;await b.page.evaluate(C.COMP);for(let y=0;y<m.sh;y+=Math.round(m.vh*0.8)){await b.page.evaluate(v=>scrollTo(0,v),y);await b.settle(60);const r=await b.page.evaluate(C.LOW);seen+=r.seen;low.push(...r.low,...r.unsure);}await b.page.evaluate(()=>scrollTo(0,0));
    L.say(seen>=20&&!low.length,'TC-WB2h '+S+' every word stands out from its ground, 4.5 to 1 or better, 3 for large ones ('+seen+' readings'+(low.length?'; low: '+low.slice(0,3).map(x=>'"'+x.t+'" '+x.ratio).join(', '):'')+')',low.slice(0,6));
    const taps=await b.page.evaluate(TAPS);const small=taps.filter(t=>!t.mid||t.w<44||t.h<44);L.say(taps.length>=6&&!small.length,'TC-WB2i '+S+' each of the '+taps.length+' links takes a tap over 44 both ways'+(small.length?'; not: '+small.map(t=>t.txt+' '+t.w+'x'+t.h).join(', '):''),taps);
    const hid=m.store.length===2&&m.store.every(s=>!s.seen&&!s.href);const on=await b.page.evaluate(()=>{const o=[];for(const a of document.querySelectorAll('.store'))a.setAttribute('href','https://store.example.test/');for(const a of document.querySelectorAll('.store')){const r=a.getBoundingClientRect();o.push({h:r.height,l:r.left,r:r.right,txt:a.textContent.trim()});}const sw=document.documentElement.scrollWidth;for(const a of document.querySelectorAll('.store'))a.removeAttribute('href');return {o,sw,vw:innerWidth};});
    L.say(hid&&on.o.length===2&&on.o.every(s=>s.h>=43.5&&s.l>=0&&s.r<=on.vw&&s.txt.length>4)&&on.sw<=on.vw,'TC-WB2j '+S+' the two store buttons are out of sight without an address and whole on the screen with one ('+on.o.map(s=>'"'+s.txt+'" '+Math.round(s.h)).join(', ')+' tall)',{store:m.store,on});
    let errs=b.errs.slice();   // the page's own, read before Open the app is pressed: what the app says after that is the app's
    if(geo==='w375h812'){
      const L1=await b.page.evaluate(async()=>{const o=[];for(const a of document.querySelectorAll('a[href]')){const h=a.getAttribute('href');if(/^(#|mailto:)/.test(h))continue;let s=0;try{s=(await fetch(new URL(h,location.href))).status;}catch(e){s=-1;}o.push({txt:a.textContent.trim(),h,s});}return o;});
      const need=['Privacy','Terms','Support','Delete account'].filter(n=>!L1.some(x=>x.txt===n)),dead=L1.filter(x=>x.s!==200);
      L.say(L1.length>=6&&!dead.length&&!need.length,'TC-WB2l every one of its '+L1.length+' links answers'+(dead.length?'; NOT: '+dead.map(x=>x.txt+' ('+x.h+', '+x.s+')').join(', '):'')+(need.length?'; missing: '+need.join(', '):''),L1);
      const other=asked.filter(u=>!u.startsWith(b.url)&&!/^(data|blob|about):/.test(u));L.say(asked.length>=4&&!other.length,'TC-WB2o the page asked its own address only ('+asked.length+' requests'+(other.length?'; and '+other.slice(0,3).join(', '):'')+')',other);
      const slow=[];for(let k=0;k<3;k++){const p=await b.ctx.newPage();const c=await b.ctx.newCDPSession(p);await c.send('Network.enable');await c.send('Network.setCacheDisabled',{cacheDisabled:true});await c.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6*1024*1024/8,uploadThroughput:750*1024/8});await c.send('Emulation.setCPUThrottlingRate',{rate:4});
        await p.addInitScript(()=>{window.__lcp=0;window.__lcpWhat='';try{new PerformanceObserver(l=>{for(const e of l.getEntries()){window.__lcp=e.startTime;window.__lcpWhat=(e.element?e.element.tagName.toLowerCase():'')+(e.url?' '+e.url.split('/').pop():'');}}).observe({type:'largest-contentful-paint',buffered:true});}catch(e){}});await p.goto(url,{waitUntil:'load'});await p.waitForTimeout(500);
        slow.push(await p.evaluate(()=>({first:Math.round((performance.getEntriesByName('first-contentful-paint')[0]||{startTime:-1}).startTime),lcp:Math.round(window.__lcp),what:window.__lcpWhat,load:Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)})));await p.close();}
      const best=Math.min(...slow.map(s=>s.lcp));L.say(best>0&&best<1000,'TC-WB2n on a slow phone line the largest thing on the first screen ('+(slow[0].what||'?')+') is drawn in '+best+' ms, under a second (three opens: '+slow.map(s=>s.first+' first, '+s.lcp+' largest').join('; ')+')',slow);
      {await b.page.setViewportSize({width:320,height:568});await b.settle(200);const n=await b.page.evaluate(LOOK),f=await b.page.evaluate(()=>{const e=document.querySelector('.art img'),r=e&&e.naturalWidth?e.getBoundingClientRect():{left:-1,right:1e9};return {l:Math.round(r.left*10)/10,r:Math.round(r.right*10)/10};});await b.shot('557-wb2-320x568');
       L.say(f.l===0&&f.r===n.vw&&n.sw<=n.cw+0.5&&!!n.h1&&n.h1.l>=0&&n.h1.r<=n.vw,'TC-WB2r on the smallest phone (320x568) his picture stands from edge to edge, from '+f.l+' to '+f.r+' of '+n.vw+', and the headline too',{f,sw:n.sw,h1:n.h1});
       await b.page.setViewportSize({width:375,height:812});await b.settle(200);}
      errs=b.errs.slice();await b.page.evaluate(()=>{const a=[...document.querySelectorAll('a')].find(a=>/^Open the app$/.test(a.textContent.trim()));a.click();});const ok=await b.page.waitForFunction(()=>{const r=document.getElementById('root');return !!(r&&r.children.length&&!document.getElementById('boot'));},null,{timeout:30000}).then(()=>true).catch(()=>false);
      L.say(ok&&(await b.onHome()),'TC-WB2m Open the app opens the app, on Home',{url:b.page.url()});}
    L.say(errs.length===0,'TC-WB2k '+S+' zero page errors',errs.slice(0,3));await b.close();}
});
