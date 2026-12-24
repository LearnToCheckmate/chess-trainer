'use strict';
// B15's drawings for the three questions: the real app at 375x761 (his phone), a stand-in for the cloud (example names only), and the NEW pieces laid on
// it in the app's own styles. Nothing here is built into the app.
const W='/home/user/chess-trainer/.claude/worktrees/agent-a822c442c431b3f20/gates/';
const L=require(W+'lib');const OUT=process.env.OUT;const DAY='2026-12-23';const WHICH=['chat','friends','photo','ask'];
const STUB=()=>{
  const me={uid:'u-me',name:'Robin',email:'robin@example.test',photo:''};
  const doc={id:'g1',code:'ABCDE',status:'active',moves:['e4','e5','Nf3','Nc6','Bc4'],chat:[{uid:'u-alex',name:'Alex',text:'Hi! Good luck.',t:1},{uid:'u-me',name:'Robin',text:'Thanks, you too.',t:2},{uid:'u-alex',name:'Alex',text:'Italian again?',t:3}],tc:{kind:'corr',days:3,label:'3 days'},moveAt:Date.now(),w:{uid:'u-alex',name:'Alex',rating:812,rgames:14},b:{uid:'u-me',name:'Robin',rating:790,rgames:11}};
  const watchers=[];const deliver=()=>{const s=JSON.parse(JSON.stringify(doc));for(const cb of watchers)try{cb(s);}catch(e){}};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},50);return ()=>{};},load:async()=>null,save:async()=>{},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},30);return ()=>{};},
    gameJoin:async()=>({id:'g1',color:'b'}),gameWatch(id,cb){watchers.push(cb);setTimeout(deliver,30);return ()=>{};},gamePush:async()=>true,gameList:async()=>[],gameLeave(){},mmCancel(){},
    friendId(){return 'u-me';},friendsWatch(cb){setTimeout(()=>cb({incoming:[],friends:[{id:'f1',uid:'u-alex',name:'Alex',at:1},{id:'f2',uid:'u-sam',name:'Sam',at:2},{id:'f3',uid:'u-noor',name:'Noor',at:3}]}),30);return ()=>{};},
    handleMine:async()=>'robin_r',handlesOf:async()=>({'u-alex':'alex_plays','u-sam':'samknight','u-noor':'noor64'}),handleClaim:async(h)=>h,nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
};
// the new pieces, in the app's own look: the small pop-up is the sign-in pop-up's (chess.jsx scan-signin), the menu a card like the More sheet's rows
const KIT=()=>{
  const F="'Segoe UI',system-ui,sans-serif";
  const el=(h)=>{const d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild;};
  const root=document.querySelector('[data-ct="online-talk"]')||document.querySelector('#root > div');
  const v=(n,f)=>{const s=getComputedStyle(root).getPropertyValue(n).trim();return s||f;};
  const acf=v('--acf','#6ea8fe'),ink=v('--acInk','#0b0d10');
  window.__kit={el,F,acf,ink,
    pop(title,body,btns){const o=el('<div class="ct-mock" style="position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'+F+'"><div style="width:100%;max-width:320px;box-sizing:border-box;background:#191622;border-radius:18px;border:1px solid rgba(255,255,255,.12);padding:18px;box-shadow:0 10px 30px rgba(0,0,0,.5);text-align:center;color:#fff">'
        +'<div style="font-size:18px;font-weight:800;line-height:1.3;margin-bottom:10px">'+title+'</div>'+body
        +btns.map((b,i)=>'<button style="'+(i?'margin-top:8px;':'margin-top:14px;')+'width:100%;min-height:44px;padding:12px;border-radius:12px;font-family:inherit;font-weight:800;font-size:16px;'+(i?'border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff':'border:none;background:'+acf+';color:'+ink)+'">'+b+'</button>').join('')+'</div></div>');document.body.appendChild(o);return o;},
    p(t,s){return '<div style="font-size:15px;line-height:1.45;color:rgba(255,255,255,.86);'+(s||'')+'">'+t+'</div>';},
    menu(rows,x,y,w){const o=el('<div class="ct-mock" style="position:fixed;z-index:99990;left:'+x+'px;top:'+y+'px;width:'+w+'px;box-sizing:border-box;background:#22202c;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:6px;box-shadow:0 14px 40px rgba(0,0,0,.65);font-family:'+F+'">'
        +rows.map(r=>'<div style="min-height:44px;box-sizing:border-box;padding:8px 11px;border-radius:10px;display:flex;flex-direction:column;justify-content:center"><div style="font-size:16px;font-weight:700;line-height:1.25;color:'+(r[2]||'#fff')+'">'+r[0]+'</div>'+(r[1]?'<div style="font-size:13px;line-height:1.35;color:rgba(255,255,255,.7)">'+r[1]+'</div>':'')+'</div>').join('')+'</div>');document.body.appendChild(o);return o;}};
};
// what I check of every new piece: 12 points or more, nothing cut, all of it on the screen
const CHECK=()=>{const bad=[];let n=0;for(const m of document.querySelectorAll('.ct-mock'))for(const e of [m,...m.querySelectorAll('*')]){const own=[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim());if(!own)continue;n++;const q=e.getBoundingClientRect(),fs=parseFloat(getComputedStyle(e).fontSize);
    if(fs<12||q.left<0||q.right>innerWidth+0.5||q.top<0||q.bottom>innerHeight+0.5||(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0)||(e.scrollHeight>e.clientHeight+1&&e.clientHeight>0))bad.push([e.textContent.slice(0,40),fs,Math.round(q.left),Math.round(q.right),Math.round(q.top),Math.round(q.bottom),e.scrollWidth,e.clientWidth]);}
  return {texts:n,bad};};
const clear=(b)=>b.page.evaluate(()=>{for(const e of document.querySelectorAll('.ct-mock'))e.remove();});
const shot=async(b,name)=>{const c=await b.page.evaluate(CHECK);const f=OUT+'/'+name+'-375x761-'+DAY+'.png';const cdp=await b.ctx.newCDPSession(b.page);const r=await cdp.send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:375,height:761,scale:2}});require('fs').writeFileSync(f,Buffer.from(r.data,'base64'));await cdp.detach();L.say(c.bad.length===0&&c.texts>0,name+': '+c.texts+' new texts, none under 12, none cut, all on the screen',c.bad);};
const DOTS=' style="width:44px;height:44px;flex-shrink:0;border-radius:12px;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;font-size:20px;font-weight:800;line-height:1;padding:0">\u22ef</button>';
L.run(async()=>{
  if(WHICH.includes('chat')){
    const b=await L.launch({geo:'kunal761',name:'b15-chat',dev:false,store:{ct_pool:'1',ct_welcome:'1',ct_demodone:'1'}});await b.ctx.addInitScript(STUB);await b.open('index.html?g=ABCDE');
    await b.page.waitForSelector('[data-ct="online-talk-open"],[aria-label^="Chat"]',{timeout:20000});await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="online-talk-open"]')||[...document.querySelectorAll('button')].find(x=>/^Chat/.test(x.getAttribute('aria-label')||''));if(e)e.click();});await b.settle(500);await b.page.evaluate(KIT);
    // 1. the opponent's row with its three dots, and the menu they open
    const at=await b.page.evaluate((DOTS)=>{const K=window.__kit,t=document.querySelector('[data-ct="online-talk"]');const row=K.el('<div class="ct-mock" style="display:flex;align-items:center;gap:10px;min-height:44px;padding:0 0 0 2px"><span style="width:32px;height:32px;border-radius:50%;background:linear-gradient(150deg,#0ea5e9,#0369a1);display:flex;align-items:center;justify-content:center;font-weight:800;color:#fff;font-size:15px">A</span><span style="flex:1;min-width:0;font-size:16px;font-weight:800;color:#fff">Alex</span><button aria-label="More about Alex"'+DOTS+'</div>');
      t.insertBefore(row,t.children[1]);const q=row.querySelector('button').getBoundingClientRect();return {r:q.right,b:q.bottom,t:q.top};},DOTS);
    await b.page.evaluate((at)=>{window.__kit.menu([['Report Alex','We read it. Alex is not told.'],['Block Alex','No more messages, calls or games with Alex.','#f0a99f']],at.r-262,at.b+6,262);},at);
    await shot(b,'a1-chat-the-three-dots');await clear(b);
    // 2. the report
    await b.page.evaluate(()=>{const K=window.__kit;const o=(t,on)=>'<div style="display:flex;align-items:center;gap:11px;min-height:44px;text-align:left;font-size:16px;color:#fff"><span style="width:20px;height:20px;border-radius:50%;flex-shrink:0;box-sizing:border-box;border:'+(on?'6px solid '+K.acf:'2px solid rgba(255,255,255,.5)')+'"></span><span>'+t+'</span></div>';
      K.pop('Report Alex',K.p('What is wrong?','margin-bottom:4px')+o('Rude or threatening words',1)+o('Hateful or sexual words')+o('An offensive name or photo')+o('Something else')+K.p('The last messages go with it.','font-size:14px;margin-top:6px;color:rgba(255,255,255,.7)'),['Send report','Cancel']);});
    await shot(b,'a2-the-report');await clear(b);
    // 4. the rules, once
    await b.page.evaluate(()=>{const K=window.__kit;K.pop('Before you chat',K.p('Be kind. No insults, threats, hate or sexual words, and no private details.')+K.p('We can remove messages and close accounts that break these rules.','margin-top:8px')+'<div style="font-size:15px;font-weight:700;color:#9ec5ff;margin-top:6px;min-height:44px;display:flex;align-items:center;justify-content:center">Read all the rules</div>',['I agree','Not now']);});
    await shot(b,'a4-the-rules-once');await b.close();
  }
  if(WHICH.includes('friends')){
    const b=await L.launch({geo:'kunal761',name:'b15-friends',dev:false,store:{ct_pool:'1',ct_welcome:'1',ct_demodone:'1'}});await b.ctx.addInitScript(STUB);await b.open();await b.settle(500);
    await b.tile('Play');await b.settle(500);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/Friends/.test(x.innerText)&&x.getBoundingClientRect().width>1);if(e){e.scrollIntoView({block:'center'});e.click();}});await b.settle(900);await b.page.evaluate(KIT);
    const at=await b.page.evaluate(()=>{const xs=[...document.querySelectorAll('button[aria-label="Remove friend"]')];for(const x of xs){x.textContent='\u22ef';x.style.fontSize='20px';x.style.lineHeight='1';x.style.width='44px';x.style.height='44px';x.style.color='#fff';x.style.fontWeight='800';}if(xs[0]){xs[0].style.background='rgba(255,255,255,.14)';xs[0].style.borderColor='rgba(255,255,255,.35)';xs[0].scrollIntoView({block:'center'});}const r=xs[0]&&xs[0].getBoundingClientRect();return r?{r:r.right,b:r.bottom,n:xs.length}:null;});
    if(at)await b.page.evaluate((at)=>{window.__kit.menu([['Remove friend',''],['Report Alex','We read it. Alex is not told.'],['Block Alex','No more messages, calls or games with Alex.','#f0a99f']],at.r-262,at.b+6,262);},at);
    L.say(!!at,'the Friends screen with '+(at?at.n:0)+' friends',at);await shot(b,'a3-friends-the-three-dots');await b.close();
  }
  if(WHICH.includes('photo')){
    const P=require(W+'drive/play');const b=await L.launch({geo:'kunal761',name:'b15-photo',dev:false,store:{ct_pool:'1',ct_welcome:'1',ct_demodone:'1'}});await b.ctx.addInitScript(STUB);await b.open();await b.settle(400);await P.states['setup'](b);await b.settle(400);await b.page.evaluate(KIT);
    await b.page.evaluate(()=>{const K=window.__kit;K.pop('Google reads your photo',K.p('We send the photo to Google\'s Gemini service, which finds the pieces. We do not keep it.'),['Yes, send it','Not now']);});
    await shot(b,'b1-photo-the-first-time');await b.close();
  }
  if(WHICH.includes('ask')){
    const RV=require(W+'drive/review');const b=await L.launch({geo:'kunal761',name:'b15-ask',dev:false,store:{ct_pool:'3',ct_welcome:'1',ct_demodone:'1'}});await b.ctx.addInitScript(STUB);await b.open();
    await RV.states['moves-ply10'](b);await RV.gradeSheet(b,true);await b.tapCt('rev-ask-open',500);await b.page.locator('[data-ct="ask-input"]').fill('Why was this a mistake?');await b.settle(300);await b.page.evaluate(KIT);
    await b.page.evaluate(()=>{const K=window.__kit;K.pop('Google answers your question',K.p('We send your question and this game to Google\'s Gemini service. We do not keep them.')+K.p('A computer writes the answer. It can be wrong.','margin-top:8px;color:rgba(255,255,255,.72)'),['Yes, ask','Not now']);});
    await shot(b,'b2-ask-why-the-first-time');await b.close();
  }
},'b15-mock');
