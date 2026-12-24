#!/usr/bin/env node
// gates/draw-share-picture.js - DRAWS og-card.png, THE PICTURE A SHARED LINK SHOWS, from site/share-picture.html. [WB1 and WB10, batch 18 #557, B3]
//   node gates/draw-share-picture.js [<file to write instead>]
// The page takes the name and the address from app-settings.json (gates/app-settings.js) and shows the app's own screen (site/pics/review.webp, made by site/pictures.js),
// so after a change to either: build, then draw. The picture is 1200 by 630, the size index.html names, and carries the md5 of the page and the screen it was drawn from;
// gates/app-settings.js check, and gate 516, compare the two. It is refused when the name, the headline or the address runs under the phone or off the picture.
// It is packed with care before it is written: the browser packs a PNG quickly and large, and a message app shows a heavy picture late or not at all. Each colour goes to the
// nearest even number (one step of 255, which nobody sees) and each row takes the filter that leaves it smallest: 631 KB become about 270. Over 320 KB the run fails.
// The letters are the machine's own (Inter), the ones the front page's pictures have; it draws in the harness's browser, so it goes through the run line like a gate.
'use strict';
const {end}=require('./drive/drawing');   // before the harness: the machine's own letters, and an end of its own
const fs=require('fs'),path=require('path'),zlib=require('zlib');const L=require('./lib'),A=require('./app-settings'),I=require('../store/icon');
const crc=(b)=>{let c=0xffffffff;for(const x of b){c^=x;for(let k=0;k<8;k++)c=c&1?(c>>>1)^0xedb88320:c>>>1;}return (c^0xffffffff)>>>0;};
const chunk=(type,data)=>{const t=Buffer.from(type,'latin1'),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(data.length);c.writeUInt32BE(crc(Buffer.concat([t,data])));return Buffer.concat([n,t,data,c]);};
// the picture again, the same size, three numbers a point, with the words `text` under `key` in it
function pack(png,key,text){const {w,h,n,px}=I.readPng(png),row=w*3,out=Buffer.alloc((row+1)*h);let last=Buffer.alloc(row);
  for(let y=0;y<h;y++){const cur=Buffer.alloc(row);for(let x=0;x<w;x++)for(let k=0;k<3;k++)cur[x*3+k]=Math.min(255,(px[(y*w+x)*n+k]+1)&~1);
    let best=null,least=Infinity;for(let f=0;f<5;f++){const t=Buffer.alloc(row);let sum=0;for(let i=0;i<row;i++){const a=i>=3?cur[i-3]:0,b=last[i],c=i>=3?last[i-3]:0;let g=0;
        if(f===1)g=a;else if(f===2)g=b;else if(f===3)g=(a+b)>>1;else if(f===4){const q=a+b-c,u=Math.abs(q-a),v=Math.abs(q-b),z=Math.abs(q-c);g=u<=v&&u<=z?a:v<=z?b:c;}
        const d=(cur[i]-g)&255;t[i]=d;sum+=d<128?d:256-d;}
      if(sum<least){least=sum;best=[f,t];}}
    out[y*(row+1)]=best[0];best[1].copy(out,y*(row+1)+1);last=cur;}
  const head=Buffer.alloc(13);head.writeUInt32BE(w,0);head.writeUInt32BE(h,4);head[8]=8;head[9]=2;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',head),chunk('tEXt',Buffer.from(key+'\0'+text,'latin1')),chunk('IDAT',zlib.deflateSync(out,{level:9,memLevel:9})),chunk('IEND',Buffer.alloc(0))]);}
module.exports={pack};
if(require.main===module)(async()=>{
  const page=path.join(L.ROOT,A.PICTURE.page),out=path.resolve(process.argv[2]||path.join(L.ROOT,A.PICTURE.file));
  const S=A.read(path.join(L.ROOT,'app-settings.json'));const src=fs.readFileSync(page,'utf8');
  if(A.fillHtml(src,S,A.PICTURE.page).text!==src)throw new Error(A.PICTURE.page+' does not say what app-settings.json says yet: run node gates/app-settings.js write first');
  const b=await L.launch({geo:'w1280h800',name:'share-picture',dev:false});
  try{
    await b.page.setViewportSize({width:1200,height:630});await b.page.goto(b.url+A.PICTURE.page,{waitUntil:'load'});await b.page.evaluate(()=>document.fonts.ready);
    await b.page.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;}))));
    const r=await b.page.evaluate(()=>{const q=document.getElementById('card').getBoundingClientRect(),w=e=>document.querySelector(e);const box=(e)=>{const g=document.createRange();g.selectNodeContents(e);const x=g.getBoundingClientRect();return {l:Math.round(x.left),r:Math.round(x.right),t:Math.round(x.top),b:Math.round(x.bottom)};};
      const ph=w('.phone').getBoundingClientRect(),n=box(w('.name')),h=box(w('h1')),a=box(w('.at'));return {x:q.x,y:q.y,w:q.width,h:q.height,phone:Math.round(ph.left),n,h1:h,a,pics:[...document.images].map(i=>i.complete&&i.naturalWidth>0),size:getComputedStyle(w('.name')).fontSize,letters:getComputedStyle(w('h1')).fontFamily.split(',')[0]};});
    if(r.w!==1200||r.h!==630||r.x||r.y)throw new Error('the page is not 1200 by 630: '+JSON.stringify(r));
    if(!r.pics.length||!r.pics.every(Boolean))throw new Error('the app\'s screen is not there to draw: make it first (node site/pictures.js review)');
    const edge=r.phone-12;if(r.n.r>edge||r.h1.r>edge||r.a.r>edge||r.n.l<0||r.n.b>r.h1.t||r.h1.b>r.a.t||r.a.b>630)throw new Error('the name, the headline or the address does not fit beside the phone (which starts at '+r.phone+'): '+JSON.stringify({name:r.n,headline:r.h1,address:r.a}));
    const png=await b.page.screenshot({clip:{x:0,y:0,width:1200,height:630}});if(png.readUInt32BE(16)!==1200||png.readUInt32BE(20)!==630)throw new Error('the picture came out '+png.readUInt32BE(16)+' by '+png.readUInt32BE(20));
    const light=pack(png,A.PICTURE.key,A.pictureFrom(L.ROOT));if(light.length>320*1024)throw new Error('it weighs '+Math.round(light.length/1024)+' KB, over 320');
    fs.writeFileSync(out,light);
    console.log(path.relative(L.ROOT,out)+' drawn for "'+S.name+'", '+A.values(S).host+', the name '+r.size+', the headline ends at '+r.h1.r+' and the phone starts at '+r.phone+', '+fs.statSync(out).size+' bytes');
  }finally{await b.close();}
})().then(()=>end(0),e=>{console.error('draw-share-picture: '+e.message);end(1);});
