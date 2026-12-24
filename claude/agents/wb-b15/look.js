'use strict';
// B15: the pages as drawn at 375 wide, for my own eyes: pieces of 1500 points each
const W=require('path').join(__dirname,'..','..','..')+'/';const L=require(W+'gates/lib');   // the checkout this file stands inconst fs=require('fs');const OUT=process.env.OUT;
const P=(process.env.LOOK||'support.html:3,privacy.html:7,delete-account.html:3,store/forms/index.html:4,store/texts/index.html:4,store/forms/reviewers.html:2,store/pages/index.html:1').split(',').map(x=>x.split(':'));
L.run(async()=>{const b=await L.launch({geo:'kunal761',name:'b15-look',store:{}});fs.mkdirSync(OUT,{recursive:true});
  for(const [f,n] of P){await b.page.goto(b.url+f,{waitUntil:'load'});await b.page.evaluate(()=>{for(const i of document.images)i.loading='eager';});await b.settle(500);const h=await b.page.evaluate(()=>document.documentElement.scrollHeight);const cdp=await b.ctx.newCDPSession(b.page);
    for(let i=0;i<+n&&i*1500<h;i++){const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:80,captureBeyondViewport:true,clip:{x:0,y:i*1500,width:375,height:Math.min(1500,h-i*1500),scale:1.4}});fs.writeFileSync(OUT+'/'+f.replace(/\W+/g,'-')+'-'+(i+1)+'.jpg',Buffer.from(r.data,'base64'));}
    await cdp.detach();L.say(true,f+' is '+h+' tall');}
  await b.close();},'b15-look');
