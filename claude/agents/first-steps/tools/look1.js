// a first look at First steps: 1.1, 4.1 and 7.3 at 375x761, Discover, and a wrong tap; one launch
const W=process.env.TREE;const L=require(W+'/gates/lib');const OUT=process.env.OUT;const T0=Date.now();const say=(...a)=>console.log(((Date.now()-T0)/1000).toFixed(1)+' s',...a);
(async()=>{const b=await L.launch(L.geoOpts({geo:process.env.GEO||'kunal761',name:'fs-look'}));const shot=(n)=>b.page.screenshot({path:OUT+n+'.png'});
 try{await b.open();await b.settle(900);await b.home();await b.tile('Discover');await b.settle(900);await shot('discover');say('discover');
  const at=async(l,s)=>{await b.page.evaluate(([l,s])=>localStorage.setItem('ct_firststeps',JSON.stringify({l,s,d:[]})),[l,s]);await b.page.locator('[data-ct="disc-first"]').click({timeout:6000});await b.settle(700);const r=await b.page.evaluate(()=>{const q=(s)=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.left*10)/10,Math.round(r.top*10)/10,Math.round(r.width*10)/10,Math.round(r.height*10)/10];};const t=document.querySelector('[data-ct="fs-bubble-txt"]');return {board:q('[data-ct="fs-board"]'),bubble:q('[data-ct="fs-bubble"]'),row:q('[data-ct="fs-row"]'),nav:q('[data-ct="fs-count-row"]'),txt:t?t.innerText.replace(/\n/g,' / '):null,scroll:t?[t.scrollHeight,t.clientHeight]:null};});say((l+1)+'.'+(s+1),JSON.stringify(r));return r;};
  const sq=async(s,w)=>{await b.page.locator('[data-sq="'+s+'"]').click({timeout:4000});await b.settle(w||250);};const back=async()=>{await b.page.locator('[data-ct="fs-back"]').click();await b.settle(500);};
  await at(0,0);await shot('1-1');await sq('c6');await shot('1-1-wrong');await back();
  await at(3,0);await sq('d6');await sq('f6');await sq('g5');await shot('4-1');await sq('e6');await shot('4-1-wrong');await back();
  await at(6,2);await shot('7-3');await sq('d3');await sq('f1',400);await shot('7-3-done');say('errors',b.errs.slice(0,3));
 }catch(e){say('STOPPED',String(e&&e.stack||e).slice(0,600));await shot('stopped');}
 await b.close();process.exit(0);})();
