#!/usr/bin/env node
// gates/draw-share-picture.js - DRAWS og-card.png, THE PICTURE A SHARED LINK SHOWS, from site/share-picture.html. [WB1, batch 18 #557, B3]
//   node gates/draw-share-picture.js [<file to write instead>]
// The page takes the name and the address from app-settings.json (gates/app-settings.js), so after a change there: build, then draw. The picture is
// 1200 by 630, the size index.html names, and carries the md5 of the page it was drawn from; gates/app-settings.js check, and gate 516, compare the two.
// It needs the harness's browser and its DejaVu Sans, the letters the first picture had.
'use strict';
const fs=require('fs'),path=require('path');const L=require('./lib'),A=require('./app-settings');
const crc=(b)=>{let c=0xffffffff;for(const x of b){c^=x;for(let k=0;k<8;k++)c=c&1?(c>>>1)^0xedb88320:c>>>1;}return (c^0xffffffff)>>>0;};
const chunk=(type,data)=>{const t=Buffer.from(type,'latin1'),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(data.length);c.writeUInt32BE(crc(Buffer.concat([t,data])));return Buffer.concat([n,t,data,c]);};
const withNote=(png,key,text)=>{const end=8+12+png.readUInt32BE(8);return Buffer.concat([png.subarray(0,end),chunk('tEXt',Buffer.from(key+'\0'+text,'latin1')),png.subarray(end)]);};   // straight after the first chunk
(async()=>{
  const page=path.join(L.ROOT,A.PICTURE.page),out=path.resolve(process.argv[2]||path.join(L.ROOT,A.PICTURE.file));
  const S=A.read(path.join(L.ROOT,'app-settings.json'));const src=fs.readFileSync(page,'utf8');
  if(A.fillHtml(src,S,A.PICTURE.page).text!==src)throw new Error(A.PICTURE.page+' does not say what app-settings.json says yet: run node gates/app-settings.js write first');
  const b=await L.launch({geo:'w1280h800',name:'share-picture',dev:false});
  try{
    await b.page.setViewportSize({width:1200,height:630});await b.page.goto(b.url+A.PICTURE.page,{waitUntil:'load'});await b.page.evaluate(()=>document.fonts.ready);
    const r=await b.page.evaluate(()=>{const q=document.getElementById('card').getBoundingClientRect(),w=e=>document.querySelector(e);const n=w('.name'),a=w('.at').getBoundingClientRect();return {x:q.x,y:q.y,w:q.width,h:q.height,fits:n.scrollWidth<=n.clientWidth&&a.right<=1140,size:getComputedStyle(n).fontSize};});
    if(r.w!==1200||r.h!==630||r.x||r.y)throw new Error('the page is not 1200 by 630: '+JSON.stringify(r));
    if(!r.fits)throw new Error('the name or the address does not fit on the picture');
    const png=await b.page.screenshot({clip:{x:0,y:0,width:1200,height:630}});if(png.readUInt32BE(16)!==1200||png.readUInt32BE(20)!==630)throw new Error('the picture came out '+png.readUInt32BE(16)+' by '+png.readUInt32BE(20));
    fs.writeFileSync(out,withNote(png,A.PICTURE.key,A.md5(src)));
    console.log(path.relative(L.ROOT,out)+' drawn for "'+S.name+'", '+A.values(S).host+', letters '+r.size+', '+fs.statSync(out).size+' bytes');
  }finally{await b.close();}
})().then(()=>process.exit(0),e=>{console.error('draw-share-picture: '+e.message);process.exit(1);});
