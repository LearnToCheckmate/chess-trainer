// the second look at First steps: Home's card for a new player, Discover's six tiles in the three skins, the skip line, the row under the board when a step is done, the smallest phone
// TREE=<worktree> OUT=<path prefix for pictures> CT_APP=<bundle> node look3.js
const W=process.env.TREE;const L=require(W+'/gates/lib');const F=require(W+'/gates/drive/first-steps');const H=require(W+'/gates/drive/home');const OUT=process.env.OUT;const T0=Date.now();const say=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1)+' s',...a);
const HOME=(b)=>b.page.evaluate(()=>{const r1=x=>Math.round(x*10)/10,R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return [r1(q.left),r1(q.top),r1(q.width),r1(q.height)];};const Q=s=>document.querySelector(s);
  const tiles=['Discover','Puzzles','Review','Play'].map(w=>{const e=[...document.querySelectorAll('div')].find(d=>d.children.length===0&&d.textContent.trim()===w&&d.getBoundingClientRect().width>0);return e?r1(e.getBoundingClientRect().top):null;});
  const h=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='500');const c=Q('[data-ct="home-newhere"]');
  return {card:R(c),lines:c?[...c.children].map(e=>r1(e.getBoundingClientRect().height)+' "'+(e.innerText||'').slice(0,40)+'"'):null,today:R(Q('[data-ct="home-today"]')),tiles,over:h?[h.scrollHeight,h.clientHeight]:null,zoom:(()=>{const z=[...document.querySelectorAll('div')].map(d=>getComputedStyle(d).zoom).find(v=>v&&v!=='1'&&v!=='normal');return z||'1';})()};});
const DISC=(b)=>b.page.evaluate(()=>{const r1=x=>Math.round(x*10)/10;const t=[...document.querySelectorAll('[data-ct="discover-tiles"] button')].map(e=>{const q=e.getBoundingClientRect(),i=e.firstElementChild.getBoundingClientRect();return (e.innerText||'').replace(/\n/g,'/').slice(0,34)+' '+r1(q.left)+','+r1(q.top)+' '+r1(q.width)+'x'+r1(q.height)+' icon '+r1(i.width)+(e.querySelector('svg')?' svg':' emoji');});
  const root=document.getElementById('root'),tb=document.querySelector('[data-ct="tabbar"]');return {t,root:[root.scrollHeight,root.clientHeight],tab:tb?[r1(tb.getBoundingClientRect().left),r1(tb.getBoundingClientRect().top)]:null};});
const R5=(r)=>JSON.stringify({bubble:r.bubble&&[r.bubble.l,r.bubble.t,r.bubble.w,r.bubble.h],box:r.box&&[r.box.sh,r.box.ch,r.box.st],board:r.board&&[r.board.l,r.board.t,r.board.w],head:r.head,words:(r.words||'').slice(0,60),count:r.count,go:r.go&&[r.go.txt,r.go.w,r.go.h],skip:r.skip&&[r.skip.w,r.skip.h,r.skip.reach,r.skip.met],nav:r.navTxt,small:r.small,off:r.off});
(async()=>{
 for(const [tag,geo,skin,what] of [['kunal761','kunal761',null,'all'],['se','se',null,'all'],['w568h320','w568h320',null,'side'],['medieval','kunal761','2','disc'],['playful','kunal761','0','disc']]){
  const b=await L.launch(L.geoOpts(Object.assign({geo,name:'fs-look3-'+tag,store:Object.assign({ct_pool:'3'},skin?{ct_skin:skin}:{})},skin?{pro:true}:{})));const shot=(n)=>b.page.screenshot({path:OUT+tag+'-'+n+'.png'});
  try{await b.open();await b.settle(700);
   if(what==='all'){say(tag,'HOME fresh',JSON.stringify(await HOME(b)));await shot('home-new');
     await b.page.locator('[data-ct="home-newhere"]').click({timeout:5000});await b.settle(800);let r=await F.READ(b);say(tag,'1.1 from the card',R5(r));await shot('1-1-skip');
     await F.tapSq(b,'c6',250);r=await F.READ(b);say(tag,'1.1 wrong',R5(r));await shot('1-1-wrong');await F.tapSq(b,'e4',1400);r=await F.READ(b);say(tag,'1.2',R5(r));await F.tapSq(b,'c6',200);r=await F.READ(b);say(tag,'1.2 one found',R5(r));await shot('1-2-one');
     await F.tapCt(b,'fs-back',600);say(tag,'back is home',JSON.stringify((await HOME(b)).card));}
   await F.discover(b);say(tag,'DISCOVER',JSON.stringify(await DISC(b)));await shot('discover');
   if(what==='disc'){say(tag,'errors',JSON.stringify(b.errs.slice(0,3)));await b.close();continue;}
   const at=async(l,s,n)=>{await b.page.evaluate(([l,s])=>localStorage.setItem('ct_firststeps',JSON.stringify({l,s,d:[]})),[l,s]);await F.discover(b);const t=await F.TILE(b);await b.page.mouse.click(t.first.x,t.first.y);await b.settle(700);const r=await F.READ(b);say(tag,n,R5(r));return r;};
   if(what==='side'){await at(3,0,'4.1');for(const s of ['d6','f6','g5'])await F.tapSq(b,s,120);await shot('4-1');await at(9,0,'10.1');await shot('10-1');say(tag,'errors',JSON.stringify(b.errs.slice(0,3)));await b.close();continue;}
   await at(0,5,'1.6');for(const s of ['e1','d1','a1'])await F.tapSq(b,s,120);let r=await F.READ(b);say(tag,'1.6 three found',R5(r));await shot('1-6-three');for(const s of ['h1','b1','g1','c1','f1'])await F.tapSq(b,s,120);await b.settle(300);r=await F.READ(b);say(tag,'1.6 then',R5(r));await shot('1-6-then');
   await F.tapCt(b,'fs-go',500);r=await F.READ(b);say(tag,'1 end',R5(r));await shot('1-end');
   await at(8,2,'9.3');await F.tapSq(b,'e1',150);await F.tapSq(b,'c1',500);r=await F.READ(b);say(tag,'9.3 then',R5(r));await shot('9-3-then');
   await at(1,0,'2.1');await F.tapCt(b,'fs-hint',300);r=await F.READ(b);say(tag,'2.1 bulb',R5(r),r.hint);await shot('2-1-bulb');
   say(tag,'errors',JSON.stringify(b.errs.slice(0,3)));
  }catch(e){say(tag,'STOPPED',String(e&&e.stack||e).slice(0,600));try{await shot('stopped');}catch(_){}}
  await b.close();}
 process.exit(0);})();
