'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19), the smallest phone (se, 320x568), a phone sideways (w812h375) and a laptop (1280x800). The three pages are plain pages of text that scroll,
//   so the insets of the Home Screen app do not reach them.
// INPUT SPACE: every sentence, every link and every address on the support, privacy and delete pages, with app-settings.json as it stands (today the operator, the email and the package are
//   empty, so the marked gaps are what is drawn). NEVER VISITS: Safari; the pages with the values filled in (gate 516 fills them in a trial); whether a proof really proves its sentence and
//   whether a sentence reads well - a person reads that, and store/pages/check.js only makes sure that it is read again when either side changes.
// THE ENGINE BRANCH: nothing here asks an engine for anything; ct_pool '3' keeps the review pool off.
// gates/regress/518-the-pages-say-what-the-code-does.js - WB3. TC-WB3a..s.
//
// WHY [batch 18, jobs/support-and-legal-pages-ready-for-both-stores-2026-12-23]: both stores read these pages. The privacy page said that our copy of a subscription goes with the account (the
// payment extension's own notes say it deletes nothing), that Chess.com and Lichess are asked only when games are imported (they are asked each time Review opens), and named neither the photos
// that come from Google nor how long Google keeps what Gemini is sent. Nothing compared the words with the code. store/pages/check.js does, and this gate runs it:
//  TC-WB3a each page has one h1 and loads nothing from anywhere;  TC-WB3b every text on it is a sentence with a name of its own;
//  TC-WB3c DENOMINATOR over a hundred sentences and at least as many proofs;  TC-WB3d every sentence has its proof and every proof its sentence;
//  TC-WB3e each proof still holds: the line of code it names stands there once, the words it says are nowhere are nowhere;
//  TC-WB3f no sentence has changed since its proof was read;  TC-WB3g the day at the top of a page is not older than its words;
//  TC-WB3h every address the app and its server talk to is named on the privacy page and no other, all by https;
//  TC-WB3i each kind of data says what, why, where, for how long and how to remove it;  TC-WB3j a button is named by the app's own words;
//  TC-WB3k what the stores ask, each point with its page, its day and the sentence that answers it;  TC-WB3l the readable copy says the same as the table;
//  TC-WB3s licenses.html has each license word for word, names each work of other people that we pass on beside its own, and no package comes in that nobody has looked at.
// AND THE PAGES AS DRAWN, at the four sizes:
//  TC-WB3m the page is whole: no sideways scrolling, every sentence inside the screen, no letters under 13 and no sentence under 14;
//  TC-WB3n every text has its contrast (gate 144's measure, over the whole page);  TC-WB3o each link at the top and the foot, and the button, takes a tap of 44;
//  TC-WB3p no line of text is longer than 100 letters (a wide window);  TC-WB3q after one visit, with the network off, each of the three pages opens and is itself;  TC-WB3r no page error.
// CT_G518_ONLY=table runs the first part alone (a second, no browser); CT_G518_ONLY=pages the second, CT_G518_GEOS=<names> some sizes of it - a subset is never a push gate.
// CONTROL-RECORD: e44c07a8 2026-12-24 total=16 red=2 scope=blocks:table how=the break 518-a-sentence-changed-and-nobody-read-its-proof on e44c07a8's tree, CT_G518_ONLY=table (privacy.html: 'We kept none of these photos' made 'We kept these photos for a day'): TC-WB3f (a sentence changed since its proof was read) and TC-WB3l (the readable copy) red; the real tree 16 of 16
// CONTROL-RECORD: e44c07a8 2026-12-24 total=16 red=1 scope=blocks:table how=the break 518-deleting-an-account-leaves-the-chat on e44c07a8's tree, CT_G518_ONLY=table (index.html's delete step no longer removes a player's messages): TC-WB3e red alone, a proof that no longer stands in the code
// CONTROL-RECORD: e44c07a8 2026-12-24 total=16 red=1 scope=blocks:table how=the break 518-the-app-asks-an-address-the-page-does-not-name on e44c07a8's tree, CT_G518_ONLY=table (index.html names a new https address): TC-WB3h red alone. The pages as drawn (TC-WB3m to r) have no record yet: no browser has run them; their controls are the two other breaks of gates/pairs/jobs/support-and-legal-pages-ready-for-both-stores-2026-12-23.json
// CONTROL-RECORD: 0962133e 2026-12-24 total=17 red=1 scope=blocks:table how=the break 518-the-license-is-cut-short on 0962133e's tree, CT_G518_ONLY=table (section 12 of the GPL taken off licenses.html): TC-WB3s red alone; the real tree 17 of 17
const path=require('path');const L=require('../lib');const {COMP,LOW}=require('../contrast');
const ROOT=path.join(__dirname,'..','..');const T=require('../../store/pages/check.js');const ONLY=process.env.CT_G518_ONLY||'';
const SIZES=[{tag:'kunal761',geo:'kunal761'},{tag:'se',geo:'se'},{tag:'w812h375',geo:'w812h375'},{tag:'w1280h800',geo:'w1280h800'}].filter(s=>!process.env.CT_G518_GEOS||process.env.CT_G518_GEOS.split(',').includes(s.tag));
// the page as drawn: every sentence's box and letters, every link that is not inside a sentence, and the longest line
const READ=()=>{const vw=innerWidth,r1=x=>Math.round(x*10)/10;const vis=e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;};const own=e=>[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
  const S=[...document.querySelectorAll('[data-s]')].map(e=>{const q=e.getBoundingClientRect();return {id:e.getAttribute('data-s'),l:r1(q.left),r:r1(q.right),h:r1(q.height),fs:Math.min(...[e,...e.querySelectorAll('*')].filter(x=>own(x)&&vis(x)).map(x=>parseFloat(getComputedStyle(x).fontSize)))};});
  const all=[...document.querySelectorAll('body *')].filter(e=>own(e)&&vis(e)&&!e.closest('style,script'));const small=all.map(e=>parseFloat(getComputedStyle(e).fontSize)).sort((a,b)=>a-b)[0];
  const wide=[...document.querySelectorAll('body *')].filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&(q.right>vw+0.5||q.left<-0.5);}).map(e=>(e.getAttribute('data-s')||e.tagName)+' '+r1(e.getBoundingClientRect().right)).slice(0,6);
  const links=[...document.querySelectorAll('header a,nav a,a.go')].map(e=>{const q=e.getBoundingClientRect();return {t:e.textContent.trim(),w:r1(q.width),h:r1(q.height),l:q.left,r:q.right,y:q.top,b:q.bottom};});const over=[];for(let i=0;i<links.length;i++)for(let k=i+1;k<links.length;k++){const a=links[i],c=links[k];if(Math.min(a.r,c.r)-Math.max(a.l,c.l)>1&&Math.min(a.b,c.b)-Math.max(a.y,c.y)>1)over.push(a.t+' and '+c.t);}
  let long=0,where='';const rg=document.createRange();for(const e of document.querySelectorAll('[data-s]')){const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,y=null,c=0;while((n=w.nextNode())){for(let i=0;i<n.length;i+=1){rg.setStart(n,i);rg.setEnd(n,i+1);const q=rg.getBoundingClientRect();if(!q.width)continue;if(y===null||Math.abs(q.top-y)>8){y=q.top;c=0;}c++;if(c>long){long=c;where=e.getAttribute('data-s');}}}}
  return {vw,sw:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,S,small,wide,links,over,long,where,h1:(document.querySelector('h1')||{}).textContent||''};};
L.run(async()=>{
  if(ONLY!=='pages'){const r=T.run(ROOT);for(const x of r.results)L.say(x.ok,x.id+' '+x.msg,x.ok?undefined:x.detail);const o=T.open(ROOT);L.note('still Kunal\'s to give: '+(o.empty.join(', ')||'nothing')+(o.gaps.length?'; gaps on the pages: '+o.gaps.join(' '):''));}
  if(ONLY==='table')return;
  for(const size of SIZES){const b=await L.launch({geo:size.geo,name:'g518-'+size.tag,store:{ct_pool:'3'}});
    for(const f of T.PAGES){const P=size.tag+' '+f+' ';await b.page.goto(b.url+f,{waitUntil:'load'});await b.settle(150);const v=await b.page.evaluate(READ);const n=T.sentences(require('fs').readFileSync(path.join(ROOT,f),'utf8')).length;
      const bad=v.S.filter(s=>s.l<-0.5||s.r>v.vw+0.5||s.h<8||s.fs<(/updated$/.test(s.id)?13:14)).map(s=>s.id+' '+s.l+'..'+s.r+' at '+s.fs);
      L.say(v.S.length===n&&n>10&&!bad.length&&!v.wide.length&&v.sw<=v.vw&&v.small>=13,'TC-WB3m '+P+'is whole: its '+v.S.length+' sentences are inside the '+v.vw+' of the screen, the smallest letters are '+v.small+', and nothing scrolls sideways ('+v.sw+')'+(bad.length||v.wide.length?'; not: '+bad.concat(v.wide).join(', '):''),{bad,wide:v.wide,n});
      const low=v.links.filter(a=>a.h<43.5||a.w<43.5).map(a=>a.t+' '+a.w+'x'+a.h);
      L.say(v.links.length>=6&&!low.length&&!v.over.length,'TC-WB3o '+P+'each of the '+v.links.length+' links at the top and the foot takes a tap of 44, none over another'+(low.length?'; too small: '+low.join(', '):'')+(v.over.length?'; over each other: '+v.over.join(', '):''),{low,over:v.over});
      if(size.tag==='w1280h800')L.say(v.long>20&&v.long<=100,'TC-WB3p '+P+'its longest line has '+v.long+' letters ('+v.where+')',v.long);
      await b.page.setViewportSize({width:v.vw,height:Math.min(16000,v.h+10)});await b.settle(150);const c=await b.page.evaluate('('+COMP+');'+LOW).catch(async()=>{await b.page.evaluate(COMP);return b.page.evaluate(LOW);});
      L.say(!!c&&c.seen>n&&!c.low.length,'TC-WB3n '+P+'every one of its '+(c?c.seen:0)+' texts has its contrast'+(c&&c.low.length?'; under it: '+c.low.slice(0,6).map(x=>'"'+x.t+'" '+x.ratio).join(', '):''),c&&c.low.slice(0,6));
      await b.page.setViewportSize({width:b.geo.w,height:b.geo.h});}
    L.say(b.errs.length===0,'TC-WB3r '+size.tag+' no page error on the three pages',b.errs.slice(0,3));
    if(size.tag==='kunal761'){await b.open();
      const kept=()=>b.page.evaluate(async()=>{const out=[];for(const k of await caches.keys()){const c=await caches.open(k);for(const r of await c.keys())out.push(new URL(r.url).pathname.split('/').pop());}return {out,ctl:!!navigator.serviceWorker.controller};}).catch(()=>({out:[],ctl:false}));
      let st=await kept();for(let i=0;i<120&&!(st.ctl&&T.PAGES.every(f=>st.out.includes(f)));i++){await b.settle(250);st=await kept();}
      await b.ctx.setOffline(true);const got=[];for(const f of T.PAGES){await b.page.goto(b.url+f,{waitUntil:'load'}).catch(()=>{});const v=await b.page.evaluate(()=>({h1:[...document.querySelectorAll('h1')].map(e=>e.textContent),n:document.querySelectorAll('[data-s]').length,w:document.documentElement.scrollWidth<=innerWidth})).catch(()=>({h1:[],n:0}));got.push([f,v]);}
      await b.ctx.setOffline(false);const need=Object.fromEntries(T.PAGES.map(f=>[f,(/<h1[^>]*>([^<]*)</.exec(require('fs').readFileSync(path.join(ROOT,f),'utf8'))||[])[1]]));
      L.say(st.ctl&&got.every(([f,v])=>v.h1.length===1&&v.h1[0]===need[f]&&v.n>10&&v.w),'TC-WB3q '+size.tag+' after one visit to the app, with the network off, each of the three pages opens and is itself ('+got.map(([f,v])=>f+': '+(v.h1[0]||'nothing')+', '+v.n+' sentences').join('; ')+')',{kept:st.out.length,got});}
    await b.close();}
},'518-the-pages-say-what-the-code-does');
