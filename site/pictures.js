#!/usr/bin/env node
// site/pictures.js - MAKES THE APP'S PICTURES ON THE FRONT PAGE from the app itself: example game, example names. [WB2, batch 18 #557, B3]
//   node site/pictures.js [review summary puzzle lesson play]      (CT_APP=<bundle> for a trial bundle; about a minute)
// Each is one screen of the app on a phone 375 by 812, twice as fine, written to site/pics/<name>.webp; pics/pictures.json keeps each one's md5, the words that stood on the
// screen and the build it shows, because a test cannot read a picture (gate 517 reads the words). Run it again after a change to those screens. The letters are the
// machine's own (Inter), the nearest here to a phone's; the harness's pinned DejaVu is for measuring.
'use strict';
process.env.CT_NOFC='1';
const fs=require('fs'),path=require('path'),crypto=require('crypto');const L=require('../gates/lib'),W=require('../gates/drive/showcase');
const OUT=path.join(__dirname,'pics'),want=process.argv.slice(2).length?process.argv.slice(2):['review','summary','puzzle','lesson','play'];
(async()=>{fs.mkdirSync(OUT,{recursive:true});const T0=Date.now();
  const b=await L.launch({geo:'w375h812',dpr:2,name:'front-page',dev:false,store:W.STORE});await b.open();const list=path.join(OUT,'pictures.json');let all={};try{all=JSON.parse(fs.readFileSync(list,'utf8'));}catch(e){}
  const build=/#\d{3,4}(?= - 20\d\d-)/.exec(fs.readFileSync(process.env.CT_APP||path.join(L.ROOT,'app.js'),'utf8'));const enc=await b.ctx.newPage();await enc.goto('about:blank');let sum=0;
  for(const n of want){if(!W.SCREENS[n])throw new Error('no screen called '+n);await W.SCREENS[n](b);const words=await W.said(b,n);const png=await b.page.screenshot({animations:'disabled'});
    const webp=await enc.evaluate(async(d)=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.8).split(',')[1];},png.toString('base64'));
    const buf=Buffer.from(webp,'base64');fs.writeFileSync(path.join(OUT,n+'.webp'),buf);sum+=buf.length;all[n]={md5:crypto.createHash('md5').update(buf).digest('hex'),build:build?build[0]:null,words:words.trim()};fs.writeFileSync(list,JSON.stringify(all,null,1)+'\n');console.log(n+'.webp '+Math.round(buf.length/1024)+' KB at '+Math.round((Date.now()-T0)/1000)+' s');}
  if(b.errs.length)console.log('app errors: '+b.errs.slice(0,3).join(' | '));await b.close();console.log('all: '+Math.round(sum/1024)+' KB');
})().then(()=>process.exit(0),e=>{console.error('pictures: '+(e&&e.message||e));process.exit(1);});
