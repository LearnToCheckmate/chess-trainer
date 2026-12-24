#!/usr/bin/env node
// store/pictures.js - MAKES EVERY PICTURE THE TWO STORES ASK FOR, FROM THE FINISHED APP, WITH ONE COMMAND. [WB10, batch 18 #557, seat B3; jobs/store-pictures-made-by-script-2026-12-23; US-R336]
//   node store/pictures.js                                   everything in store/sizes.json: seven screens a set, the banner, the icons (about three minutes a set)
//   node store/pictures.js --set iphone,banner               some of the sets
//   node store/pictures.js --set ipad --screen puzzle,lesson some of a set's screens
//   node store/pictures.js --out <folder>                    written somewhere else than store/pictures/ (a trial; gate 523 does this)
//   node store/pictures.js --words <file>                    the lines over the pictures from another file than store/words.json
// Each picture is a real screen of the app (gates/drive/showcase.js: an example game, example names), opened at that device's own size, under one line of words. The look
// is the front page's, his answer 298 A: dark, the app in front. The banner carries the app's name and the front page's headline (his answer 297 A), read from
// site/index.html, so the stores, the front page and the shared link say one thing. THE NAME IS NEVER TYPED HERE: it comes from app-settings.json, and so does the name on
// the app's own screens. After a new name, a new icon or a change to a screen: build, then run this again.
// THE LINES come from store/words.json (job WB11), the list called "pictures". Without that file only the banner and the icons can be made.
// Every picture is entered in <out>/list.json with its size, its line, the name it was made for, the build and THE WORDS THAT STOOD ON THE SCREEN, because a test cannot
// read a picture; gate 523 reads the list against store/sizes.json and refuses a real person's name. A screen that cannot be reached is named at the end, the others are
// still made, and the command ends with 1. A picture that has not come after a minute stops the command with its name (gates/drive/in-time.js).
// THE ICONS are store/icon.js's, the one drawing the two store apps have too (it refuses to draw when icon-512.png has become another icon); his own picture (job WB14) comes in there.
// The letters are the machine's own (Inter), the nearest here to a phone's. It draws in the harness's browser: a run of it goes through the run line like a gate.
'use strict';
const {end}=require('../gates/drive/drawing');   // before the harness: the machine's own letters, and an end of its own
const fs=require('fs'),path=require('path'),crypto=require('crypto');const L=require('../gates/lib'),W=require('../gates/drive/showcase'),A=require('../gates/app-settings'),I=require('./icon'),inTime=require('../gates/drive/in-time');
const ORDER=['review','summary','mistakes','lesson','puzzle','play','road'];
const SHOWS={puzzle:'hint'};   // its line is "... puzzles, each with a hint", so the picture shows a puzzle with its hint open
const arg=(k,d)=>{const i=process.argv.indexOf('--'+k);return i<0?d:process.argv[i+1];};
const OUT=path.resolve(arg('out',path.join(__dirname,'pictures'))),WORDS=path.resolve(arg('words',path.join(__dirname,'words.json')));
const Z=JSON.parse(fs.readFileSync(path.join(__dirname,'sizes.json'),'utf8'));const NAME=A.appName();
const esc=(s)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
// the front page's headline, its two sentences
const HEAD=(()=>{const h=fs.readFileSync(path.join(L.ROOT,'site','index.html'),'utf8');const m=/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(h);if(!m)throw new Error('site/index.html has no headline');return m[1].split(/<br\s*\/?>/).map(x=>x.replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()).filter(Boolean);})();
const KNIGHT='<svg viewBox="0 0 240 240"><path d="M66 188C66 160 104 150 110 118C100 127 90 130 80 129C75 137 65 142 54 137C45 133 36 127 36 116C36 105 46 98 53 88C61 76 67 60 82 50C83 38 88 26 98 14C103 22 107 32 108 42C152 42 184 82 182 136C182 156 176 174 168 188Z" fill="#33557c"/><path d="M108 42C152 42 184 82 182 136C182 156 176 174 168 188L130 188C152 162 156 126 142 92C134 72 121 54 108 42Z" fill="#213d5e"/><path d="M108 42C152 42 184 82 182 136C182 156 176 174 168 188L153 188C170 158 172 118 156 88C145 67 128 50 108 42Z" fill="#172d48"/><path d="M110 118C114 107 112 97 107 91C116 95 124 108 119 124C112 148 83 160 75 188L66 188C66 160 104 150 110 118Z" fill="#2a4a6e"/><path d="M98 14C103 22 107 32 108 42C104 44 99 47 96 50C95 38 96 26 98 14Z" fill="#213d5e"/><path d="M76 81C80 74 88 73 94 76C92 83 83 86 76 81Z" fill="#0a1526"/><path d="M47 110C50 107 54 109 53 114C50 116 46 114 47 110Z" fill="#0a1526"/><path d="M57 134C62 132 67 129 71 125" fill="none" stroke="#0a1526" stroke-width="2.4" stroke-linecap="round"/><path d="M62 188L172 188C178 188 182 192 182 196C182 201 178 204 172 204L62 204C56 204 52 201 52 196C52 192 56 188 62 188Z" fill="#33557c"/><path d="M130 188L172 188C178 188 182 192 182 196C182 201 178 204 172 204L124 204C130 199 132 194 130 188Z" fill="#213d5e"/><path d="M66 204L168 204C186 206 198 212 200 224L36 224C38 212 48 206 66 204Z" fill="#33557c"/><path d="M128 204L168 204C186 206 198 212 200 224L120 224C128 218 131 212 128 204Z" fill="#213d5e"/></svg>';
const LETTERS='-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,"Helvetica Neue",Arial,sans-serif';
// the ground of every picture: the front page's night sky, with the board for a floor
const ground=(w,h,at)=>'body{position:relative;width:'+w+'px;height:'+h+'px;overflow:hidden;font-family:'+LETTERS+';color:#f3f7fb;background:radial-gradient('+at+',#2a4d74 0,#172b47 50%,#0b1322 100%)}'+
  '.floor{position:absolute;left:-45%;right:-45%;bottom:0;height:'+Math.round(h*.4)+'px;background:repeating-conic-gradient(#25405f 0 25%,#142640 0 50%) 50% 0/'+Math.round(Math.min(w,h)*.5)+'px '+Math.round(Math.min(w,h)*.5)+'px;transform:perspective('+Math.round(Math.min(w,h)*1.1)+'px) rotateX(63deg);transform-origin:50% 100%;-webkit-mask-image:linear-gradient(transparent,#000 60%);mask-image:linear-gradient(transparent,#000 60%)}';
// one picture of a set: the line at the top, the device with the app's screen under it. A phone has a little of its own black over the screen: the app's two corner buttons stood
// under its round corners
function frame(s,line,png){
  const [w,h]=s.px,wide=w>=h*.95,tab=s.device!=='phone';const fs1=Math.round(w*(wide?.05:tab?.062:.08)),top=Math.round(h*(wide?.17:tab?.16:.19)),dw=Math.round(w*(wide?.86:tab?.84:.8)),bz=Math.round(w*(tab?.012:.02)),rad=Math.round(w*(tab?.03:.1));
  const line1=line.replace(/(\S+) (\S+)$/,'$1\u00a0$2');   // never one short word alone on the second line
  return '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}html{width:'+w+'px;height:'+h+'px;overflow:hidden}'+ground(w,h,'80% 60% at 50% 58%')+
    'h1{position:absolute;left:'+Math.round(w*.07)+'px;right:'+Math.round(w*.07)+'px;top:0;height:'+top+'px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:'+fs1+'px;line-height:1.1;font-weight:800;letter-spacing:-.022em;text-wrap:balance}'+
    '.dev{position:absolute;left:'+Math.round((w-dw)/2)+'px;top:'+Math.round(top+h*.012)+'px;width:'+dw+'px;border:'+bz+'px solid #04080f;padding-top:'+(tab?0:Math.round(rad*.24))+'px;border-radius:'+rad+'px;background:#04080f;overflow:hidden;box-shadow:0 0 0 '+Math.max(2,Math.round(w*.0026))+'px #5d83a8,0 0 '+Math.round(w*.16)+'px rgba(120,180,235,.3)}.dev img{display:block;width:100%}</style>'+
    '<div class="floor"></div><h1><span>'+esc(line1)+'</span></h1><div class="dev"><img src="data:image/png;base64,'+png.toString('base64')+'"></div>';
}
// the wide banner (Google Play's feature graphic): the name, the headline, the app in front
function banner(png){
  const sz=Math.min(30,Math.round(30*22/Math.max(22,NAME.length)));
  return '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}'+ground(1024,500,'70% 95% at 76% 50%')+'body>*{position:absolute}.floor{height:200px}'+
    '.name{left:56px;top:50px;font-size:'+sz+'px;font-weight:800;white-space:nowrap}h1{left:56px;top:150px;font-size:70px;line-height:1.05;font-weight:800;letter-spacing:-.028em;white-space:nowrap}'+
    'svg{right:-30px;bottom:-10px;width:270px}.dev{right:96px;top:48px;width:236px;padding-top:12px;border:8px solid #04080f;border-radius:36px;background:#04080f;overflow:hidden;box-shadow:0 0 0 1.5px #5d83a8,0 0 80px rgba(120,180,235,.3)}.dev img{display:block;width:100%}</style>'+
    '<div class="floor"></div>'+KNIGHT+'<div class="dev"><img src="data:image/png;base64,'+png.toString('base64')+'"></div><div class="name">'+esc(NAME)+'</div><h1>'+HEAD.map(esc).join('<br>')+'</h1>';
}
(async()=>{
  let lines=null;try{lines=JSON.parse(fs.readFileSync(WORDS,'utf8')).pictures;}catch(e){}
  const sets=(arg('set','')||Z.sets.map(s=>s.id).concat('banner','icons').join(',')).split(',').filter(Boolean),only=(arg('screen','')||'').split(',').filter(Boolean);
  for(const id of sets)if(id!=='banner'&&id!=='icons'&&!Z.sets.find(x=>x.id===id))throw new Error('no set called '+id+' in store/sizes.json');
  if(!lines&&sets.some(id=>id!=='banner'&&id!=='icons'))throw new Error(path.relative(L.ROOT,WORDS)+' has no list called "pictures": the lines over the pictures are job WB11\'s (store/words.json). Give another file with --words <file>. The banner and the icons need none.');
  for(const k of only)if(!ORDER.includes(k))throw new Error('no screen called '+k+' (there are: '+ORDER.join(', ')+')');
  fs.mkdirSync(OUT,{recursive:true});const T0=Date.now(),at=()=>Math.round((Date.now()-T0)/1000)+' s';
  const listF=path.join(OUT,'list.json');let list={};try{list=JSON.parse(fs.readFileSync(listF,'utf8'));}catch(e){}
  const js=fs.readFileSync(path.resolve(process.env.CT_APP||path.join(L.ROOT,'app.js')));const build=(/#\d{3,4}(?= - 20\d\d-)/.exec(js.toString('utf8'))||[null])[0],bundle=crypto.createHash('md5').update(js).digest('hex').slice(0,12);
  const keep=(f,buf,px,more)=>{fs.mkdirSync(path.dirname(path.join(OUT,f)),{recursive:true});fs.writeFileSync(path.join(OUT,f),buf);list[f]=Object.assign({px,bytes:buf.length,md5:crypto.createHash('md5').update(buf).digest('hex'),name:NAME,build,bundle},more);fs.writeFileSync(listF,JSON.stringify(list,null,1)+'\n');console.log(f+'  '+px.join(' by ')+'  '+Math.round(buf.length/1024)+' KB  at '+at());};
  const failed=[];
  for(const id of sets){
    const s=Z.sets.find(x=>x.id===id);
    if(id==='icons'){   // no browser: store/icon.js draws them
      try{const same=I.sameIcon();if(!same.ok)throw new Error('the app\'s icon has changed and store/icon.js has not: '+same.why);
        for(const i of Z.icons){const px=i.px[0],png=I.png(I.icon(px),i.alpha===false);   // Apple's has no see-through in it; Google asks for the kind with four numbers a point (32-bit)
          if(i.mostBytes&&png.length>i.mostBytes)throw new Error('the icon weighs '+png.length+' bytes, over '+i.mostBytes);keep('icon-'+px+'.png',png,[px,px],{store:i.store});}
      }catch(e){failed.push('icons');console.log('NOT DRAWN icons: '+String(e&&e.message||e).split('\n')[0].slice(0,300)+'  at '+at());}
      continue;}
    inTime(id+', opening the app');const b=await L.launch({geo:'w375h812',dpr:s?s.dpr:2,name:'store-'+id,dev:false,store:W.STORE});const ctx=await b.browser.newContext({viewport:{width:s?s.px[0]:1024,height:s?s.px[1]:1024},deviceScaleFactor:1});const p=await ctx.newPage();
    try{
      if(id==='banner'){
        try{inTime('banner.jpg');await b.open();await W.SCREENS.review(b);const words=await W.said(b,'banner');const png=await b.page.screenshot({animations:'disabled'});
          await p.setViewportSize({width:1024,height:500});await p.setContent(banner(png));await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
          const m=await p.evaluate(()=>{const box=(e)=>{const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();return {l:q.left,r:q.right,t:q.top,b:q.bottom};};return {n:box(document.querySelector('.name')),h:box(document.querySelector('h1')),dev:document.querySelector('.dev').getBoundingClientRect().left};});
          if(m.n.r>m.dev-12||m.h.r>m.dev-12||m.n.l<0||m.n.b>m.h.t||m.h.b>500)throw new Error('the name or the headline does not fit beside the phone ('+JSON.stringify(m)+')');
          keep('banner.jpg',await p.screenshot({type:'jpeg',quality:93}),[1024,500],{line:NAME+' / '+HEAD.join(' '),words});
        }catch(e){failed.push('banner');console.log('NOT DRAWN banner: '+String(e&&e.message||e).split('\n')[0].slice(0,300)+'  at '+at());}
        continue;}
      await b.page.setViewportSize({width:s.css[0],height:s.css[1]});await b.open();const many=s.screens||ORDER.length;let n=0;
      for(const k of ORDER){n++;if(n>many||(only.length&&!only.includes(k)))continue;
        try{inTime(id+'/'+n+'-'+k+'.jpg');if(!lines[k])throw new Error('the words file has no line for "'+k+'"');
          await W.SCREENS[SHOWS[k]||k](b);const words=await W.said(b,id+' '+k);const png=await b.page.screenshot({animations:'disabled'});if(png.readUInt32BE(16)!==s.px[0]||png.readUInt32BE(20)!==s.px[1])throw new Error('the screen came out '+png.readUInt32BE(16)+' by '+png.readUInt32BE(20)+', not '+s.px.join(' by '));
          await p.setContent(frame(s,lines[k],png));await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
          const m=await p.evaluate(()=>{const g=document.createRange();g.selectNodeContents(document.querySelector('h1 span'));const q=g.getBoundingClientRect();return {l:q.left,r:q.right,t:q.top,b:q.bottom,rows:new Set([...g.getClientRects()].map(x=>Math.round(x.top))).size,w:innerWidth,top:document.querySelector('.dev').getBoundingClientRect().top};});
          if(m.rows>2||m.l<0||m.r>m.w||m.t<0||m.b>m.top)throw new Error('the line does not fit over the picture ('+JSON.stringify(m)+')');
          const jpg=await p.screenshot({type:'jpeg',quality:91});if(Z.google.mostBytes&&jpg.length>Z.google.mostBytes)throw new Error('it weighs '+jpg.length+' bytes, over the most a store takes');
          keep(id+'/'+n+'-'+k+'.jpg',jpg,s.px,{set:id,screen:k,line:lines[k],words});
        }catch(e){failed.push(id+' '+k);console.log('NOT DRAWN '+id+' '+k+': '+String(e&&e.message||e).split('\n')[0].slice(0,300)+'  at '+at());}}
      if(b.errs.length)console.log(id+': app errors: '+b.errs.slice(0,2).join(' | '));
    }finally{await ctx.close();await b.close();inTime();}
  }
  console.log('store pictures: '+Object.keys(list).length+' in '+path.relative(L.ROOT,listF)+', made for "'+NAME+'", build '+build+', bundle '+bundle+(failed.length?'; NOT DRAWN in this run: '+failed.join(', '):''));
  return failed.length?1:0;
})().then(end,e=>{console.error('pictures: '+(e&&e.message||e));end(1);});
