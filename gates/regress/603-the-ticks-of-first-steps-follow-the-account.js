'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (First steps answers from the app's move rules, the account is a stand-in); ct_pool '3' keeps the review's workers off.
// gates/regress/603-the-ticks-of-first-steps-follow-the-account.js - THE PLACE IN FIRST STEPS AND THE LESSONS FINISHED THERE ARE THE SAME ON ALL HIS PHONES. TC-LS44a..m, US-R419.
//
// WHY [#557 batch 18 B9, LS44; jobs/the-ticks-of-first-steps-follow-the-account-2026-12-24; the build's note of 9:20am ET and the orchestrator's yes of 9:58am ET, Thu 24 Dec 2026]: the course for a
// new player (LS30, LS31) kept his place and his ticks on one device, and Sign out took them for good, while the ticks in Tactics follow the account since AC13. A new player who signed in on a
// second phone started lesson 1 again.
// THE RULE (claude/agents/ACCOUNT-MERGE-RULES.md, rule 9): a finished lesson is never lost; that he knows how the pieces move stays said; the place is the one of the phone he used last. While he is
// in the course his place does not move (rule 7).
// GEOMETRY: kunal761 (his phone, R19); nothing here is a matter of size.
// WHAT IT READS: the shipped rules out of chess.jsx (gates/engine-extract.js, CT_SRC), the course's words and positions out of lessons.js (gates/drive/first-steps.js) and the bundle under test
// (CT_APP). NO LIVE SERVICE: window.CTCloud is a stand-in whose account document lies in the tab's sessionStorage and is merged name by name as Firestore merges.
//  node  (a) DENOMINATOR the app's own list of what follows the account names it;
//        (b) every pair of 400 pairs of phones: no finished lesson is lost, the place is the later phone's, both phones end with the same text, and what is stored is in the app's own form, so a
//            second pull changes nothing; (c) a phone where the course was only opened (lesson 1, step 1, nothing finished, no time) moves nobody's place; that he knows the moves stays said;
//        (d) a value that is no record, or has no place in it, does not travel; (e) moving to a new address goes by the same rule;
//  two   (f) PRECONDITION his first phone, signed in on an empty account, stands at the last step of lesson 1; (g) he finishes lessons 1 and 2 there by tapping: the list says 2 of 10 done with both
//            ticked, and the account has them within 8 seconds; (h) his second phone, never used, signs in: the course opens at lesson 3 and the list has the same two ticks;
//        (i) while he is in the course there, his first phone goes on to lesson 7: his place does not move under him, the account keeps what is later, and when he comes back to the course it opens
//            where the first phone was, with every tick of both;
//  out   (j) Sign out with "Remove my data" clears them on this phone: the course stands at lesson 1 with nothing ticked; (k) signing in brings them back;
//  (m) zero app errors.
// CT_G603_ONLY=node,two,out takes some of the parts.
// CONTROLS: gates/pairs/jobs/the-ticks-of-first-steps-follow-the-account-2026-12-24.json. NO CONTROL HAS RUN YET in a browser (24 Dec 2026).
// KNOW ITS LIMIT: Firestore is a stand-in. A phone on an older build neither sends nor takes them until it has the new app.
// CONTROL-RECORD: 85130d28 2026-12-24 total=5 red=4 scope=env:CT_G603_ONLY=node how=THE PAIRS BREAK 603-the-later-phone-takes-it-whole applied to the tree, the lines that need no browser: TC-LS44b, c, d and e red; the same lines on the tree as it stands all pass. The browser lines have no record yet: no browser has run them
const fs=require('fs'),path=require('path');const L=require('../lib'),F=require('../drive/first-steps'),E=F.E;
const TC='TC-LS44',ONLY=(process.env.CT_G603_ONLY||'').split(',').filter(Boolean),on=k=>!ONLY.length||ONLY.includes(k),K='ct_firststeps',J=JSON.stringify,P=(s)=>{try{return JSON.parse(s);}catch(e){return null;}};
const T0=1791000000000,ALLK=[0,1,2,3,4,5,6,7,8,9];
// ════════ node: the app's own merge of the one value, as a pull leaves it on a phone ════════
const M=(t,k)=>({t:t?{[k||K]:t}:{},s:{}});
const pull=(l,c,lt,ct)=>{const lv=l==null||typeof l==='string'?l:J(l),cv=c==null||typeof c==='string'?c:J(c),r=E.syncOne(K,lv,cv,M(lt),M(ct),M(Math.max(lt,ct)));return r==null?lv:r;};
function node(){
  const src=fs.readFileSync(process.env.CT_APP||path.join(__dirname,'..','..','app.js'),'utf8'),a=(src.match(/\[(?:\s*["']ct_[A-Za-z0-9_]+["']\s*,?){10,}\]/g)||[]).filter(x=>x.includes('ct_learnprog')&&x.includes('ct_liuser')),names=a.length===1?a[0].match(/ct_[A-Za-z0-9_]+/g):[];
  L.say(names.length>=30&&names.includes(K)&&names.includes('ct_tacsolved'),TC+'a (node) DENOMINATOR the app\'s list of what follows the account was read ('+names.length+' names), and the course is on it beside the ticks in Tactics',{found:names.includes(K)});
  let seed=603;const rnd=(n)=>{seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/2147483648*n);};
  const some=()=>ALLK.filter(()=>rnd(3)===0),one=()=>Object.assign({l:rnd(10),s:rnd(7),d:some()},rnd(5)===0?{k:1}:null);
  const lost=[],place=[],apart=[],form=[],again=[],said=[];const N=400;
  for(let i=0;i<N;i++){const A=one(),B=one(),ta=T0+rnd(5)*1000,tb=rnd(4)===0?ta:T0+rnd(5)*1000;if(ta===tb)B.l=A.l,B.s=A.s;   // two phones with one time have done the same thing last
    const onA=pull(A,B,ta,tb),onB=pull(B,A,tb,ta),x=P(onA),y=P(onB),want=(tb>ta?B:A),u=[...new Set([...A.d,...B.d])].sort((p,q)=>p-q);
    if(!x||!y){lost.push(i+': '+onA+' | '+onB);continue;}
    if(J(x.d)!==J(u)||J(y.d)!==J(u))lost.push(i+': '+J(A.d)+' and '+J(B.d)+' became '+J(x.d)+' and '+J(y.d));
    if(x.l!==want.l||x.s!==want.s||y.l!==want.l||y.s!==want.s)place.push(i+': '+x.l+'.'+x.s+' and '+y.l+'.'+y.s+' for '+want.l+'.'+want.s);
    if(!!x.k!==!!(A.k||B.k)||!!y.k!==!!(A.k||B.k))said.push(i+'');if(onA!==onB)apart.push(i+': '+onA+' | '+onB);
    if(onA!==J(E.fsTidy?E.fsTidy(x):null))form.push(i+': '+onA);if(E.syncOne(K,onA,onB,M(ta),M(tb),M(Math.max(ta,tb)))!=null)again.push(i+'');}
  L.say(lost.length===0&&place.length===0&&apart.length===0&&form.length===0&&again.length===0&&said.length===0,TC+'b (node) two phones join, '+N+' pairs: no finished lesson is lost, the place is the one of the phone used last, both hold the same text in the app\'s own form, and a second pull changes nothing',{lost:lost.slice(0,3),place:place.slice(0,3),apart:apart.slice(0,3),form:form.slice(0,3),again:again.length,said:said.length});
  const bare={l:0,s:0,d:[]},far={l:4,s:2,d:[0,1,2,3]},r1=pull(bare,far,0,T0),r2=pull(null,far,0,T0),r3=pull(far,bare,T0,0),r4=P(pull({l:0,s:0,d:[],k:1},far,T0,T0+5));
  L.say(E.syncIsDefault(K,J(bare))===true&&r1===J(far)&&r2===J(far)&&r3===J(far)&&!!r4&&r4.k===1&&r4.l===4&&J(r4.d)===J(far.d),TC+'c (node) a phone where the course was only opened moves nobody\'s place ('+r1+'; a phone with nothing '+r2+'; the other way '+r3+'), and that he knows how the pieces move stays said ('+J(r4)+')',{bare:E.syncIsDefault(K,J(bare))});
  const bad=['5','null','[]','{}','{"d":[1,2]}','"abc"','{"l":2,"s":1,"d":[1','{"l":"x","s":1,"d":[]}'],kept=bad.map(v=>pull(far,v,T0,T0+9)),odd=P(pull(far,'{"l":44,"s":-1,"d":[3,3,"x",12,7],"k":"1"}',T0,T0+9));
  L.say(kept.every(v=>v===J(far))&&!!odd&&odd.l===0&&odd.s===0&&J(odd.d)===J([0,1,2,3,7])&&!odd.k,TC+'d (node) a value that is no record, or has no place in it, does not travel: this phone keeps its own in '+kept.filter(v=>v===J(far)).length+' of '+bad.length+'; of a record with odd entries only lessons are kept ('+J(odd)+')',{kept:kept.filter(v=>v!==J(far))});
  let mv=null,err=null;try{const at=(o,t)=>({keys:{[K]:J(o),ct_syncmeta:J({t:{[K]:t},s:{}})},games:{}});mv=E.moveJoin(at({l:2,s:1,d:[0,1]},T0),at({l:6,s:0,d:[1,5]},T0+9),false);}catch(e){err=String(e).slice(0,140);}const got=mv&&mv.puts&&P(mv.puts[K]);
  L.say(!!got&&got.l===6&&got.s===0&&J(got.d)===J([0,1,5]),TC+'e (node) moving to a new address goes by the same rule: '+J(got),{err});}
// ════════ the stand-in account ════════
const STUB=()=>{const ss=(k,d)=>{try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},put=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}},me={uid:'u-me',name:'Me',email:'',photo:''};window.__loads=0;
  const base={ready:true,user:null,onAuth(cb){setTimeout(()=>{const u=ss('st_out',0)?null:me;base.user=u;try{cb(u);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},40);return ()=>{};},
    load:async()=>{window.__loads++;return ss('st_doc',null);},save:async(d)=>{const doc=ss('st_doc',null)||{};for(const k of Object.keys(d||{})){if(k==='ctProgress')doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);else doc[k]=d[k];}put('st_doc',doc);},
    signOut:async()=>{put('st_signout',ss('st_signout',0)+1);put('st_out',1);},nearbyLeave:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const PLAIN={ct_pool:'3',ct_welcome:'skip',ct_bril_reset_v1:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0}};
const start=async(name,store,doc)=>{const b=await L.launch({geo:'kunal761',name:'g603-'+name,store:Object.assign({},PLAIN,store||{})});await b.ctx.addInitScript(STUB);if(doc)await b.ctx.addInitScript((d)=>{try{if(!sessionStorage.getItem('st_doc'))sessionStorage.setItem('st_doc',d);}catch(e){}},J(doc));await b.open();return b;};
const ev=(b,f,a)=>b.page.evaluate(f,a).catch(()=>null),DOC=async(b)=>P(await ev(b,()=>sessionStorage.getItem('st_doc')))||{},THERE=async(b)=>P(((await DOC(b)).ctProgress||{})[K]),HERE=async(b)=>P(await ev(b,(k)=>localStorage.getItem(k),K));
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}},landed=(b)=>till(b,()=>ev(b,()=>!!window.__ctSyncPulled),9000);
// the list the count opens, by its words: what its heading says, and the rows that are ticked
const LIST=async(b)=>{await F.tapCt(b,'fs-count-box',500);const r=await ev(b,()=>{const p=document.querySelector('[data-ct="fs-pick"]');if(!p)return null;const t=(p.innerText||'').replace(/\s+/g,' ').trim();return {head:(/First steps, \d+ of \d+ done/.exec(t)||[''])[0],ticked:[...p.querySelectorAll('button')].map(e=>(e.innerText||'').replace(/\s+/g,' ').trim()).filter(x=>/^\d+ .*\u2713$/.test(x)).map(x=>+x.split(' ')[0])};});await F.tapCt(b,'fs-pick-close',400);return r;};
const HEAD=async(b)=>{const r=await F.READ(b);return {nav:(r.navTxt||'').replace(/\s*\u25be$/,''),head:r.head,words:r.words};};
/* one step done as he would: every square that is right, or the shortest way; squares passed on the way count, so the far ones first */
async function step(b,st){const g=F.game(st.fen);
  if(st.k==='reach'){const a=F.RC(st.at),far=(s)=>{const q=F.RC(s);return Math.max(Math.abs(q[0]-a[0]),Math.abs(q[1]-a[1]));};for(const s of E.fsRight(st,g,0).sort((x,y)=>far(y)-far(x))){if(await ev(b,(s)=>{const e=document.querySelector('[data-ct="fs-board"] [data-sq="'+s+'"]');return !e||e.dataset.mark==='found';},s))continue;await F.tapSq(b,s,120);}}
  else if(st.k==='go'){await F.tapSq(b,st.at,150);const w=E.fsWay(E.fsGame(st.fen),st.at,st.to);for(let i=0;i<w.length;i++){if(i)await F.tapSq(b,w[i-1],150);await F.tapSq(b,w[i],200);}}
  else if(st.k==='men'){for(let i=0;i<st.ask.length;i++)for(const s of E.fsRight(st,g,i))await F.tapSq(b,s,120);}
  else throw new Error('a step of kind '+st.k+' is not solved here');
  await b.settle(300);if(st.then)await F.tapCt(b,'fs-go',500);else await b.settle(1300);}
const errs=(b,T)=>L.say(b.errs.length===0,T+TC+'m zero app errors',b.errs.slice(0,3));
L.run(async()=>{
  if(on('node'))node();
  let doc=null;
  if(on('two')){const T='';
    { // his first phone: lesson 1 from its last step, then the whole of lesson 2
      const b=await start('one',{[K]:J({l:0,s:E.FSTEPS[0].steps.length-1,d:[]})});await landed(b);await F.openCourse(b);const h0=await HEAD(b);
      L.say(h0.nav==='Lesson 1 of 10'&&h0.head===E.FSTEPS[0].steps[5].head&&!(await THERE(b)||{d:[]}).d.length,T+TC+'f PRECONDITION his first phone, signed in on an account that knows nothing of the course, stands at the last step of lesson 1 ("'+h0.nav+', '+h0.head+'")',{h0});
      let err=null;try{await step(b,E.FSTEPS[0].steps[5]);await F.tapCt(b,'fs-go',600);for(const st of E.FSTEPS[1].steps)await step(b,st);await F.tapCt(b,'fs-go',600);}catch(e){err=String(e&&e.message||e).split('\n')[0];}
      const l=await LIST(b),up=await till(b,async()=>{const a=await THERE(b);return a&&J(a.d)==='[0,1]'&&a.l===2?a:null;},8000),h1=await HEAD(b);doc=await DOC(b);
      L.say(!err&&!!l&&l.head==='First steps, 2 of 10 done'&&J(l.ticked)==='[1,2]'&&h1.nav==='Lesson 3 of 10'&&!!up,T+TC+'g he finishes lessons 1 and 2 there: the list says "'+(l?l.head:'nothing')+'" with '+(l?l.ticked.join(' and '):'nothing')+' ticked, and the account has '+J(up||await THERE(b)),{err,l,h1});errs(b,'first phone ');await b.close();}
    { // his second phone
      const b=await start('two',{},doc);await landed(b);await b.settle(400);await F.openCourse(b);const h=await HEAD(b),l=await LIST(b);
      L.say(h.nav==='Lesson 3 of 10'&&!!l&&l.head==='First steps, 2 of 10 done'&&J(l.ticked)==='[1,2]',T+TC+'h on his second phone, never used, the course opens at "'+h.nav+'" and the list says "'+(l?l.head:'nothing')+'" with '+(l&&l.ticked.length?l.ticked.join(' and '):'nothing')+' ticked',{h,l,here:await HERE(b)});
      // his first phone goes on while he is in the course here: the account gets lesson 7 and the ticks of 3 to 6, changed later than anything here
      await ev(b,(k)=>{const d=JSON.parse(sessionStorage.getItem('st_doc')||'{}'),p=d.ctProgress||(d.ctProgress={}),m=JSON.parse(p.ct_syncmeta||'{"t":{},"s":{}}');p[k]=JSON.stringify({l:6,s:0,d:[0,1,2,3,4,5]});m.t[k]=Date.now()+60000;p.ct_syncmeta=JSON.stringify(m);sessionStorage.setItem('st_doc',JSON.stringify(d));},K);
      const n0=await ev(b,()=>window.__loads);await ev(b,()=>{document.body.click();localStorage.setItem('ct_pzshown','{"1":1}');});const read=await till(b,()=>ev(b,(n)=>window.__loads>n,n0),7000);await b.settle(1500);
      const in1=await HEAD(b),mid=await THERE(b);await F.tapCt(b,'fs-back',900);await till(b,async()=>((await HERE(b))||{}).l===6,7000);await F.openCourse(b);const h2=await HEAD(b),l2=await LIST(b);
      L.say(!!read&&in1.nav===h.nav&&in1.head===h.head&&!!mid&&mid.l===6,T+TC+'i his first phone goes on to lesson 7 while he is in the course here: his place does not move under him ("'+in1.nav+'"), and the account keeps the later one ('+J(mid)+')',{read,in1});
      L.say(h2.nav==='Lesson 7 of 10'&&!!l2&&l2.head==='First steps, 6 of 10 done',T+TC+'i and when he comes back to the course it opens at "'+h2.nav+'" with "'+(l2?l2.head:'nothing')+'"',{h2,l2});errs(b,'second phone ');await b.close();}}
  if(on('out')){const T='',ME={l:3,s:1,d:[0,1,2]};const b=await start('out',{[K]:J(ME),ct_syncmeta:J({t:{[K]:T0},s:{}})});await landed(b);const up=await till(b,async()=>J(await THERE(b))===J(ME),7000);await b.settle(500);
    const press=(re)=>ev(b,(s)=>{const e=[...document.querySelectorAll('button')].filter(x=>new RegExp(s).test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1&&!x.disabled).pop();if(!e)return false;e.click();return true;},re);
    await b.home();await ev(b,()=>{const x=[...document.querySelectorAll('button')].find(x=>x.title==='Account'&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(700);const s1=await press('^Sign out$');await b.settle(600);const tick=await ev(b,()=>{const e=[...document.querySelectorAll('input[type=checkbox]')].find(x=>x.getBoundingClientRect().width>1);return e?e.checked:null;});
    const s2=await press('^Sign out$');const left=await till(b,()=>ev(b,()=>+JSON.parse(sessionStorage.getItem('st_signout')||'0')>0),9000);await b.settle(2500);await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:20000}).catch(()=>{});await b.settle(900);
    const here=await HERE(b);await F.openCourse(b);const h=await HEAD(b),l=await LIST(b);
    L.say(up&&s1&&tick===true&&s2&&!!left&&here===null&&h.nav==='Lesson 1 of 10'&&!!l&&l.head==='First steps, 0 of 10 done',T+TC+'j Sign out with "Remove my data" ticked clears them on this phone ('+J(here)+'): the course opens at "'+h.nav+'" and the list says "'+(l?l.head:'nothing')+'"',{up,s1,tick,s2,left});
    await ev(b,()=>sessionStorage.setItem('st_out','0'));await b.open();await landed(b);const back=await till(b,async()=>{const a=await HERE(b);return a&&J(a.d)===J(ME.d)?a:null;},7000);await F.openCourse(b);const h2=await HEAD(b),l2=await LIST(b);
    L.say(!!back&&back.l===ME.l&&h2.nav==='Lesson 4 of 10'&&!!l2&&l2.head==='First steps, 3 of 10 done',T+TC+'k signing in brings them back: "'+h2.nav+'", "'+(l2?l2.head:'nothing')+'"',{back,h2,l2});errs(b,'signing out ');await b.close();}
},'603-the-ticks-of-first-steps-follow-the-account');
