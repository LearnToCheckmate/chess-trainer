#!/usr/bin/env node
// gates/draw-share-picture.js - DRAWS og-card.jpg, THE PICTURE A SHARED LINK SHOWS, from site/share-picture.html. [WB1 and WB10, batch 18 #557, B3; WB17, B58]
//   node gates/draw-share-picture.js [<file to write instead>]
// It is his own picture of question 335 (a fort at sunset and an elephant on a chessboard), cut to 1200 by 630, the size index.html names, with the app's name from
// app-settings.json and the front page's headline. Google Play's banner is the same page at 1024 by 500: store/pictures.js draws it with draw() of this file. After a new name:
// build, then draw both with one command, node store/pictures.js --set banner,share. The app's own screens are not in either, so nothing else has to be drawn before.
// The picture carries the md5 of the page and of his picture it was drawn from; gates/app-settings.js check, and gate 516, compare the two. It is refused when the name or the
// headline runs into the elephant or off the picture or reads under 4.5 to 1 on it at any point, when the cut takes a piece of the elephant (gates/drive/his-picture.js), and
// when it weighs over 320 KB.
// The letters are the machine's own (Inter), the nearest here to a phone's; it draws in the harness's browser, so it goes through the run line like a gate.
'use strict';
const {end}=require('./drive/drawing');   // before the harness: the machine's own letters, and an end of its own
const fs=require('fs'),path=require('path');const L=require('./lib'),A=require('./app-settings'),HIS=require('./drive/his-picture');
// the page as a JPEG of w by h, with what stands on it: {jpg, name, line, words, at}
async function draw(b,w,h,quality){
  const S=A.read(path.join(L.ROOT,'app-settings.json')),src=fs.readFileSync(path.join(L.ROOT,A.PICTURE.page),'utf8');
  if(A.fillHtml(src,S,A.PICTURE.page).text!==src)throw new Error(A.PICTURE.page+' does not say what app-settings.json says yet: build first (gates/build.sh), or run node gates/app-settings.js write');
  const c=await b.browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1}),p=await c.newPage();
  try{
    await p.goto(b.url+A.PICTURE.page,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
    await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
    const r=await p.evaluate(()=>{const q=document.getElementById('card').getBoundingClientRect(),w=e=>document.querySelector(e);const box=(e)=>{const g=document.createRange();g.selectNodeContents(e);const x=g.getBoundingClientRect();return {l:Math.round(x.left),r:Math.round(x.right),t:Math.round(x.top),b:Math.round(x.bottom)};};
      const say=(e)=>e.innerText.replace(/\s+/g,' ').trim();return {x:q.x,y:q.y,w:q.width,h:q.height,n:box(w('.name')),h1:box(w('h1')),name:say(w('.name')),line:say(w('h1')),size:getComputedStyle(w('.name')).fontSize};});
    const e=await p.evaluate(HIS.AT,['.art',HIS.ELEPHANT]);
    if(r.w!==w||r.h!==h||r.x||r.y)throw new Error('the page is not '+w+' by '+h+': '+JSON.stringify(r));
    if(!e)throw new Error('his picture is not there to draw (site/pics/top-wide.webp)');
    if(!e.whole)throw new Error('the cut to '+w+' by '+h+' takes a piece of the elephant: '+JSON.stringify(e.at));
    const edge=e.at.l-w*.015;if(r.n.r>edge||r.h1.r>edge||r.n.l<0||r.n.t<0||r.n.b>r.h1.t||r.h1.b>h)throw new Error('the name or the headline does not fit left of the elephant (which starts at '+Math.round(e.at.l)+'): '+JSON.stringify({name:r.n,headline:r.h1}));
    const clip={x:0,y:0,width:w,height:h},lines=await p.evaluate(HIS.LINES,'#card'),off=await p.addStyleTag({content:HIS.NO_WORDS}),seen=HIS.read(await p.screenshot({clip}),lines,0,0),pale=seen.filter(x=>x.low<4.5);
    if(seen.length<3||pale.length)throw new Error('a line reads under 4.5 to 1 on the picture: '+JSON.stringify(pale.slice(0,2)));await off.evaluate(x=>x.remove());
    return {low:Math.min(...seen.map(x=>x.low)),jpg:await p.screenshot({type:'jpeg',quality,clip}),name:r.name,line:r.line,words:r.name+' '+r.line,at:{size:r.size,name:r.n,line:r.h1,elephant:e.at}};
  }finally{await c.close();}
}
// og-card.jpg itself, or the file named instead; says what it wrote
async function share(b,file){
  const out=path.resolve(file||path.join(L.ROOT,A.PICTURE.file)),d=await draw(b,1200,630,88),z=A.jpegSize(d.jpg);if(!z||z.w!==1200||z.h!==630)throw new Error('the picture came out '+(z?z.w+' by '+z.h:'as something else than a JPEG'));
  const jpg=A.putNote(d.jpg,A.PICTURE.key,A.pictureFrom(L.ROOT));if(jpg.length>320*1024)throw new Error('it weighs '+Math.round(jpg.length/1024)+' KB, over 320');
  fs.writeFileSync(out,jpg);
  return path.relative(L.ROOT,out)+' drawn for "'+d.name+'", "'+d.line+'"; the name '+d.at.size+', the headline ends at '+d.at.line.r+' and the elephant starts at '+Math.round(d.at.elephant.l)+', the words read at '+d.low+' to 1 or better, '+jpg.length+' bytes';
}
module.exports={draw,share};
if(require.main===module)(async()=>{
  const b=await L.launch({geo:'w1280h800',name:'share-picture',dev:false});
  try{console.log(await share(b,process.argv[2]));}finally{await b.close();}
})().then(()=>end(0),e=>{console.error('draw-share-picture: '+e.message);end(1);});
