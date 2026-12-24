#!/usr/bin/env node
// store/forms/draw.js - DRAWS THE PICTURES OF store/forms/reviewers.html FROM THE APP ITSELF: each part that needs an account, for a reviewer who would rather not sign in.
// [WB9, batch 18 #557, builder seat B15; jobs/the-answers-for-both-stores-forms-2026-12-23]
//
//   CT_APP=<bundle> node store/forms/draw.js            all seven, under a minute
//   CT_APP=<bundle> node store/forms/draw.js friends,nearby   some of them
//   A picture that has not come after a minute stops the command with its name (gates/drive/in-time.js).
//   DRAW THEM ALL AGAIN ON THE LAST TREE BEFORE THE APP GOES TO A STORE, and look at each: a screen that changed since is wrong here and nothing else says so.
// batch 18 SC4: scanning a board and Ask why are drawn for the developer's own account alone, so no reviewer can reach them and they have no picture here any more.
//
// The real app at 375x761, signed in on a stand-in for the cloud: no live service is asked for anything. Robin, Alex, Sam and Noor are invented, and so is the address.
'use strict';
const fs=require('fs'),path=require('path');const G=path.join(__dirname,'..','..','gates');const L=require(path.join(G,'lib')),inTime=require(path.join(G,'drive','in-time'));
const OUT=process.env.CT_DRAW_OUT||path.join(__dirname,'pics');const ALL=['online-start','online-game','chat','friends','nearby','tournaments','account'];
const WHICH=process.argv[2]?process.argv[2].split(','):ALL;const want=(n)=>WHICH.includes(n);const STORE={ct_pool:'3',ct_welcome:'1',ct_demodone:'1'};
const STUB=()=>{
  const me={uid:'u-me',name:'Robin',email:'robin@example.test',photo:''};const now=Date.now();
  const doc={id:'g1',code:'ABCDE',status:'active',moves:['e4','e5','Nf3','Nc6','Bc4'],chat:[{uid:'u-alex',name:'Alex',text:'Hi! Good luck.',t:1},{uid:'u-me',name:'Robin',text:'Thanks, you too.',t:2},{uid:'u-alex',name:'Alex',text:'Italian again?',t:3}],tc:{kind:'corr',days:3,label:'3 days'},moveAt:now,w:{uid:'u-alex',name:'Alex',rating:812,rgames:14},b:{uid:'u-me',name:'Robin',rating:790,rgames:11}};
  let acct=null;   // the account keeps what the app saves: one that comes back empty after a save is a deleted one to the app (AC15, AC19), and it signs out
  const watchers=[];const deliver=()=>{const s=JSON.parse(JSON.stringify(doc));for(const cb of watchers)try{cb(s);}catch(e){}};const later=(cb,v)=>{setTimeout(()=>{try{cb(v);}catch(e){}},30);return ()=>{};};
  const base={ready:true,user:me,onAuth(cb){return later(cb,me);},load:async()=>acct&&JSON.parse(JSON.stringify(acct)),save:async(d)=>{acct=Object.assign({},acct||{},JSON.parse(JSON.stringify(d||{})));},proWatch(cb){return later(cb,false);},_emit(){},
    gameJoin:async()=>({id:'g1',color:'b'}),gameWatch(id,cb){watchers.push(cb);setTimeout(deliver,30);return ()=>{};},gamePush:async()=>true,gameList:async()=>[],gameLeave(){},mmCancel(){},
    friendId(){return 'u-me';},friendsWatch(cb){return later(cb,{incoming:[],friends:[{id:'f1',uid:'u-alex',name:'Alex',at:1},{id:'f2',uid:'u-sam',name:'Sam',at:2},{id:'f3',uid:'u-noor',name:'Noor',at:3}]});},
    blocksWatch(cb){return later(cb,[]);},   /* ON8: he has blocked nobody */
    handleMine:async()=>'robin_r',handlesOf:async()=>({'u-alex':'alex_plays','u-sam':'samknight','u-noor':'noor64'}),handleClaim:async(h)=>h,
    nearbyJoin:async()=>true,nearbyLeave:async()=>{},nearbyList(g,cb){return later(cb,[{uid:'u-sam',name:'Sam',geo:g,at:now-36e5},{uid:'u-noor',name:'Noor',geo:g,at:now-864e5}]);},
    tourList(cb){return later(cb,[{id:'t1',name:'Friday blitz',format:'roundrobin',tc:{init:300,inc:3},startAt:now+36e5,status:'upcoming',host:'u-alex',players:[{uid:'u-alex',name:'Alex'},{uid:'u-sam',name:'Sam'},{uid:'u-me',name:'Robin'}]},{id:'t2',name:'Sunday knockout',format:'knockout',tc:{init:600,inc:0},startAt:now+2*864e5,status:'upcoming',host:'u-noor',players:[{uid:'u-noor',name:'Noor'},{uid:'u-alex',name:'Alex'}]}]);},tourWatch(){return ()=>{};},
    };
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
};
const shot=async(b,name)=>{const cdp=await b.ctx.newCDPSession(b.page);const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:84,clip:{x:0,y:0,width:375,height:761,scale:2}});await cdp.detach();fs.mkdirSync(OUT,{recursive:true});const buf=Buffer.from(r.data,'base64');fs.writeFileSync(path.join(OUT,name+'.jpg'),buf);
  const t=await b.page.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').length);L.say(buf.length>20000&&t>50&&!b.errs.length,'WB9-draw '+name+': drawn, '+Math.round(buf.length/1024)+' KB, no page error',b.errs.slice(0,2));};
const press=(b,re)=>b.page.evaluate((src)=>{const re=new RegExp(src);const e=[...document.querySelectorAll('button')].find(x=>{const q=x.getBoundingClientRect();return re.test(x.innerText.trim())&&q.width>1&&q.height>1;});if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true;},re.source);
const start=async(name,url)=>{inTime(name+'.jpg');const b=await L.launch({geo:'kunal761',name:'wb9-'+name,dev:false,store:STORE});await b.ctx.addInitScript(STUB);await b.open(url);await b.settle(400);return b;};
const setup=async(b)=>{await b.tile('Play');await b.settle(500);};
module.exports={ALL};
if(require.main===module)L.run(async()=>{
  if(want('online-start')){const b=await start('online-start');await setup(b);const a=await press(b,/^\W*Online$/);await b.settle(400);const c=await press(b,/^Continue\W*$/);await b.settle(700);const t=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1).map(x=>x.innerText.trim()));
    L.say(a&&c&&['Quick match','As White','As Black','Join'].every(w=>t.some(x=>x.includes(w))),'WB9-draw the way to it: Play, Online, Continue, and there are Quick match, As White, As Black and Join',{a,c,t});await shot(b,'online-start');await b.close();}
  if(want('online-game')||want('chat')){const b=await start(want('online-game')?'online-game':'chat','index.html?g=ABCDE');await b.page.waitForSelector('[data-ct="online-talk-open"],[aria-label^="Chat"]',{timeout:20000});await b.settle(700);if(want('online-game'))await shot(b,'online-game');
    if(want('chat')){inTime('chat.jpg');await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="online-talk-open"]')||[...document.querySelectorAll('button')].find(x=>/^Chat/.test(x.getAttribute('aria-label')||''));if(e)e.click();});await b.settle(600);await shot(b,'chat');}await b.close();}
  if(want('friends')){const b=await start('friends');await setup(b);await press(b,/Friends$/);await b.settle(900);await shot(b,'friends');await b.close();}
  if(want('nearby')){const b=await start('nearby');await setup(b);await press(b,/[Nn]earby$/);await b.settle(700);await b.page.fill('input[placeholder="ZIP or postcode"]','10001');await press(b,/^Use$/);await b.settle(800);await shot(b,'nearby');await b.close();}
  if(want('tournaments')){const b=await start('tournaments');await setup(b);await press(b,/Tournaments$/);await b.settle(900);await shot(b,'tournaments');await b.close();}
  if(want('account')){const b=await start('account');await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.title==='Account'&&x.getBoundingClientRect().width>1);if(e)e.click();});await b.settle(700);
    // the question behind Delete account, not the sheet before it: the sheet's Pro card has the app's name in it, and no picture carries the name (it may change)
    await b.tapCt('acct-delete',600);const n=JSON.parse(fs.readFileSync(path.join(G,'..','app-settings.json'),'utf8')).name;
    // the name as a finger would meet it: Home has it too, behind the sheet, and a picture does not show that
    const t=await b.page.evaluate((n)=>{const out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let x;while((x=w.nextNode())){if(!x.data.includes(n))continue;const r=document.createRange();r.selectNodeContents(x);const q=r.getBoundingClientRect(),p=x.parentElement;if(q.width<2||q.bottom<0||q.top>innerHeight)continue;
      const h=document.elementFromPoint(q.left+q.width/2,Math.max(0,q.top+q.height/2));if(h&&(h===p||h.contains(p)||p.contains(h)))out.push(x.data);}return {seen:out,ask:!!document.querySelector('[data-ct="acct-delete-go"]')};},n);
    L.say(t.ask&&!t.seen.length,'WB9-draw the way to it: Account, Delete account, and the name of the app is nowhere to be seen on it',t);await shot(b,'account');await b.close();}
},'store-forms-draw');
