#!/usr/bin/env node
// site/pictures.js - MAKES THE APP'S PICTURES ON THE FRONT PAGE FROM THE APP ITSELF: an example game, example names. [WB2, batch 18 #557, seat B3; his picture: WB17, B58]
//   node site/pictures.js [summary review puzzle lesson play]      CT_APP=<bundle> for a trial bundle. All five take about two minutes; two or three, under one.
//   node site/pictures.js his                               only his own two pictures: they are read, not drawn, so no browser and no line
// Each is one screen of the app on a phone 375 by 812 (gates/drive/showcase.js reaches it the way a player does), drawn twice as fine and written to site/pics/<name>.webp.
// CUT says how much of the screen is kept: the review down to the second player's bar (WB17; the whole phone while it stood at the top of the page), the others the top of the
// screen, and their frame on the page cuts the rest, so the rest is not sent.
// Every picture has a weight it may not pass (the page and its pictures stay under 400 KB, and the first picture has to come down a slow phone line inside a second): the
// letters are drawn a little softer until it fits, and if it cannot fit the run fails.
// The page asks for each picture by its version (pics/<name>.webp?v=<the first eight of its md5>), written there by this command: the app's service worker keeps a picture
// for good, so somebody who has the app would go on seeing the old one under the old address.
// HIS OWN PICTURE at the top of the page (question 335; WB17) is two files that no script makes: pics/top-wide.webp, a fort at sunset and an elephant on a chessboard, for a wide screen,
// and pics/top-phone.webp, its right part, for a phone. The wide one is byte for byte his; the
// phone's is his part for a phone written again a little lighter (WebP quality 56, 53 KB for 75), so that it is on the screen inside a second on a slow line. This command only
// writes their size and version down and into the page.
// site/pics/pictures.json keeps, for each picture the app is on, its md5, its size, the build and bundle it shows and THE WORDS THAT STOOD ON THE SCREEN, because a test cannot read a
// picture: gate 517 reads the words. A screen with a real person's name on it is not drawn (showcase.js, said). Run it again after a change to those screens.
// A picture that has not come after a minute stops the command with its name (gates/drive/in-time.js).
// The letters are the machine's own (Inter), the nearest here to a phone's; the harness's pinned DejaVu is for measuring.
'use strict';
const {end}=require('../gates/drive/drawing');   // before the harness: the machine's own letters, and an end of its own
const fs=require('fs'),path=require('path'),crypto=require('crypto');const L=require('../gates/lib'),W=require('../gates/drive/showcase'),inTime=require('../gates/drive/in-time'),HIS=require('../gates/drive/his-picture');
const OUT=path.join(__dirname,'pics'),LIST=path.join(OUT,'pictures.json');
// h: the points of the screen kept, from its top (812 is the whole screen); w: the picture's own width in pixels; kb: the most it may weigh
const CUT={review:{h:640,w:560,kb:42},summary:{h:480,w:750,kb:52},puzzle:{h:480,w:750,kb:52},lesson:{h:480,w:750,kb:52},play:{h:480,w:750,kb:52}};
const want=process.argv.slice(2).length?process.argv.slice(2).filter(n=>n!=='his'):Object.keys(CUT);
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
const PAGE=path.join(__dirname,'index.html');
const stamp=(all)=>{const s=fs.readFileSync(PAGE,'utf8'),t=s.replace(/(pics\/([\w-]+)\.webp)(?:\?v=[0-9a-f]*)?(?=")/g,(m,f,n)=>all[n]?f+'?v='+all[n].md5.slice(0,8):m);if(t!==s)fs.writeFileSync(PAGE,t);return t!==s;};
(async()=>{
  for(const n of want)if(!CUT[n]||!W.SCREENS[n])throw new Error('no picture called '+n+' (there are: '+Object.keys(CUT).join(', ')+')');
  fs.mkdirSync(OUT,{recursive:true});const T0=Date.now(),at=()=>Math.round((Date.now()-T0)/1000)+' s';
  let all={};try{all=JSON.parse(fs.readFileSync(LIST,'utf8'));}catch(e){}
  for(const n of Object.keys(HIS.ELEPHANT)){const b=fs.readFileSync(path.join(OUT,n+'.webp')),z=HIS.webpSize(b);all[n]={file:'pics/'+n+'.webp',md5:md5(b),bytes:b.length,w:z.w,h:z.h,his:'question 335, 24 Dec 2026',shows:'a fort at sunset and an elephant on a chessboard'};}
  fs.writeFileSync(LIST,JSON.stringify(all,null,1)+'\n');
  if(!want.length){stamp(all);console.log('his picture: '+Object.keys(HIS.ELEPHANT).map(n=>n+'.webp '+all[n].w+' by '+all[n].h+', '+Math.round(all[n].bytes/102.4)/10+' KB, version '+all[n].md5.slice(0,8)).join('; '));return 0;}
  const app=path.resolve(process.env.CT_APP||path.join(L.ROOT,'app.js')),js=fs.readFileSync(app);const build=(/#\d{3,4}(?= - 20\d\d-)/.exec(js.toString('utf8'))||[null])[0],bundle=md5(js).slice(0,12);
  inTime('opening the app');const b=await L.launch({geo:'w375h812',dpr:2,name:'front-page',dev:false,store:W.STORE});const failed=[];
  try{
    await b.open();const enc=await b.ctx.newPage();await enc.goto('about:blank');
    for(const n of want){const c=CUT[n];
      try{inTime(n+'.webp');
        await W.SCREENS[n](b);const words=await W.said(b,n,c.h);   // the words in the part that is kept
        const png=await b.page.screenshot({animations:'disabled',clip:{x:0,y:0,width:375,height:c.h}});
        // drawn at the picture's own size and written as WebP, softer step by step until it is light enough
        let buf=null,q=0,w=0,h=0;for(q of [0.82,0.76,0.7,0.64,0.58,0.5]){
          const d=await enc.evaluate(async([data,w,q])=>{const i=new Image();i.src='data:image/png;base64,'+data;await i.decode();const c=document.createElement('canvas');c.width=w;c.height=Math.round(i.naturalHeight*w/i.naturalWidth);
            const x=c.getContext('2d',{alpha:false});x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);return [c.toDataURL('image/webp',q).split(',')[1],c.width,c.height];},[png.toString('base64'),c.w,q]);
          buf=Buffer.from(d[0],'base64');w=d[1];h=d[2];if(buf.length<=c.kb*1024)break;}
        if(buf.length>c.kb*1024)throw new Error('it weighs '+Math.round(buf.length/1024)+' KB at its softest, over its '+c.kb+' KB');
        fs.writeFileSync(path.join(OUT,n+'.webp'),buf);
        all[n]={file:'pics/'+n+'.webp',md5:md5(buf),bytes:buf.length,w,h,quality:q,build,bundle,words};
        fs.writeFileSync(LIST,JSON.stringify(all,null,1)+'\n');
        console.log(n+'.webp  '+w+' by '+h+'  '+Math.round(buf.length/102.4)/10+' KB  quality '+q+'  at '+at());
      }catch(e){failed.push(n);console.log('NOT DRAWN '+n+': '+String(e&&e.message||e).split('\n')[0].slice(0,300)+'  at '+at());try{await b.shot('front-page-failed-'+n);}catch(x){}}
    }
    if(b.errs.length)console.log('app errors: '+b.errs.slice(0,3).join(' | '));
  }finally{await b.close();inTime();}
  if(stamp(all))console.log('site/index.html asks for the new pictures now');
  const sum=Object.keys(CUT).reduce((s,n)=>s+(all[n]?all[n].bytes:0),0),have=Object.keys(CUT).filter(n=>all[n]&&fs.existsSync(path.join(OUT,n+'.webp')));
  console.log('pictures: '+have.length+' of '+Object.keys(CUT).length+' are there, '+Math.round(sum/102.4)/10+' KB together; build '+build+', bundle '+bundle+(failed.length?'; NOT DRAWN in this run: '+failed.join(', '):''));
  return failed.length?1:0;
})().then(end,e=>{console.error('pictures: '+(e&&e.message||e));end(1);});
