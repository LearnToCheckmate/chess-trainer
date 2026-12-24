/* ══ THE PREVIEW GALLERY'S EXAMPLE COPY (batch 18 QA47, B7; jobs/the-next-preview-gallery-set-one-press-per-device-and-orientation-the-app-makes-
   every-move-2026-12-20) ══
   A gallery recording never runs on the player's own storage or account. When a recording starts the app is given a COPY: what it reads and writes as
   localStorage is a map in memory (GAL.mem) that holds example accounts, games and drill cards beside his own look (the board's colours, the piece set,
   the skin, the depth); the cloud is a stand-in nobody is signed in to; his imported games (IndexedDB) are not opened; and a request to another site is
   answered from the examples or refused. The app is then mounted again, so everything on screen comes from the copy. When the recording ends, or he
   taps Stop, or the page is closed, the page is loaded again and the copy is gone: his own storage was never written, so nothing has to be put back.
   Three rules it is held to (gate 468): the instruction bar is on the screen for as long as the copy is in use; nothing that writes goes to the network;
   and where the copy cannot be put in place - it is tried before anything else - the recording does not start and says so. It is a developer's tool: only
   the gallery's own buttons call galStart. */
const GAL={on:false,run:null,cap:null,mem:null,cloud:null,api:null,setCap:null,remount:null,ready:null,news:false,live:false,x:1};
const GAL_LOOK=['ct_theme','ct_skin','ct_pieceSet','ct_depth','ct_fullh','ct_safe','ct_pool','ct_engdet','ct_galx','ct_galstay'];   /* what of his is carried into the copy: how the app looks, and the harness's own switches */
const galLog=(o)=>{try{(window.__ctGalLog=window.__ctGalLog||[]).push(Object.assign({t:Date.now()},o));}catch(e){}};
/* the imported games: the copy's own, never his IndexedDB; read again whenever the copy is filled with another example world */
function galGames(){_acctIdbP=Promise.resolve(null);ACCT_LOAD_P=acctGamesLoadAsync().catch(()=>null);}
/* the copy in the place of localStorage; false, and everything as it was, when this browser will not have it */
function galCopyOn(seed){if(GAL.on)return true;let P,ls,R,own=null,w0=null;const m=new Map();
  try{ls=window.localStorage;P=Storage.prototype;R={getItem:P.getItem,setItem:P.setItem,removeItem:P.removeItem,key:P.key,clear:P.clear,length:Object.getOwnPropertyDescriptor(P,'length')};
    for(const k of GAL_LOOK){const v=R.getItem.call(ls,k);if(v!=null)m.set(k,v);}
    own=Object.getOwnPropertyDescriptor(ls,'setItem');if(own&&typeof own.value!=='function')own=null;w0=Object.getOwnPropertyDescriptor(window,'CTCloud')||null;}catch(e){return false;}
  Object.keys(seed).forEach(k=>m.set(k,typeof seed[k]==='string'?seed[k]:JSON.stringify(seed[k])));
  const undo=()=>{GAL.on=false;GAL.mem=null;GAL_SET=null;for(const n of ['getItem','setItem','removeItem','key','clear'])try{P[n]=R[n];}catch(e){}try{Object.defineProperty(P,'length',R.length);}catch(e){}if(own)try{ls.setItem=own.value;}catch(e){}if(GAL.cloud){GAL.cloud=null;try{delete window.CTCloud;if(w0)Object.defineProperty(window,'CTCloud',w0);}catch(e){}}};
  try{
    P.getItem=function(k){if(this!==ls)return R.getItem.call(this,k);const v=m.get(String(k));return v===undefined?null:v;};
    P.setItem=function(k,v){if(this!==ls)return R.setItem.call(this,k,v);m.set(String(k),String(v));};
    P.removeItem=function(k){if(this!==ls)return R.removeItem.call(this,k);m.delete(String(k));};
    P.key=function(i){if(this!==ls)return R.key.call(this,i);const a=[...m.keys()];return i>=0&&i<a.length?a[i]:null;};
    P.clear=function(){if(this!==ls)return R.clear.call(this);m.clear();};
    Object.defineProperty(P,'length',{configurable:true,enumerable:R.length.enumerable,get(){return this===ls?m.size:R.length.get.call(this);}});
    if(own)delete ls.setItem;   /* the app's own write hook stands on localStorage itself and calls the real setItem: it steps aside for as long as the copy is in use */
    GAL.on=true;GAL.mem=m;GAL_SET=(k,v)=>{m.set(String(k),String(v));};   /* what the app writes past its own wrap (rawSet: the account's pull) goes into the copy too */
    /* tried before it is trusted: a write through the app's own door is in the copy and not on the phone, and it reads back, counts and goes */
    const k='ct_galtry',n=ls.length;ls.setItem(k,'1');const inCopy=m.get(k)==='1'&&ls.getItem(k)==='1'&&ls.length===n+1,onPhone=R.getItem.call(ls,k);ls.removeItem(k);
    if(!inCopy||onPhone!==null||ls.getItem(k)!==null){try{R.removeItem.call(ls,k);}catch(e){}undo();return false;}
    /* the cloud: a stand-in that takes every call and sends none, with nobody signed in until a step says so */
    const C=GAL.cloud=galCloud();Object.defineProperty(window,'CTCloud',{configurable:true,get(){return C;},set(){}});if(window.CTCloud!==C){undo();return false;}
    /* other sites: answered from the examples (galNet) or refused; the app's own files come as they always do */
    const F=window.fetch;window.fetch=function(u,o){let h='';const s=String((u&&u.url)||u);try{h=new URL(s,window.location.href).origin;}catch(e){}
      if(h===window.location.origin)return F.call(window,u,o);galLog({k:'net',u:s.slice(0,120)});
      return Promise.resolve(galNet(s)).then(a=>{if(a==null)throw new TypeError('no such example');const t=JSON.stringify(a);return {ok:true,status:200,headers:{get(){return null;}},json:async()=>JSON.parse(t),text:async()=>t};});};
    galGames();
    return true;
  }catch(e){undo();return false;}}
/* the account no one is signed in to. sign(true) signs an example player in, for the screens that need one; a call is counted by its name and none leaves the page */
function galCloud(){const S={calls:[],cbs:[],me:null,fr:null,frs:[],pr:[false,null],prs:[]};const FR={incoming:[],friends:[{uid:'f1',name:'Rook Lift'},{uid:'f2',name:'Quiet Move'}]};S.fr=FR;const later=(cb,v)=>{setTimeout(()=>{try{cb(v);}catch(e){}},30);return ()=>{};};const ME={uid:'example',name:'Example player',email:'',photo:''};
  const B={ready:true,issue:null,calls:S.calls,sign(on){S.me=on?ME:null;S.cbs.forEach(cb=>later(cb,S.me));},get user(){return S.me;},onAuth(cb){S.cbs.push(cb);later(cb,S.me);},onSignInIssue(){},
    /* once the app has saved, the document is there at the next sign-in: without one the app takes the account for a deleted one (AC19) */load:async()=>S.doc?{ctProgress:{}}:null,save:async(d)=>{if(d&&d.ctProgress)S.doc=true;},signIn:async()=>null,signOut:async()=>{},idToken:async()=>null,gameList:async()=>[],friendId(){return S.me?S.me.uid:null;},handleMine:async()=>'example_player',handlesOf:async()=>({f1:'rook_lift',f2:'quiet_move'}),
    proWatch(cb){S.prs.push(cb);setTimeout(()=>{try{cb(...S.pr);}catch(e){}},30);return ()=>{};},pro(on){S.pr=on?[true,{runs:true}]:[false,null];S.prs.forEach(cb=>{try{cb(...S.pr);}catch(e){}});},
    friendsWatch(cb){S.frs.push(cb);return later(cb,S.fr);},friends(mem){S.fr=mem?{incoming:[],friends:[],mem}:FR;S.frs.forEach(cb=>later(cb,S.fr));},   /* ON9: 'off' is a line that is down: his lists are not known, his username is */
    nearbyList(g,cb){return later(cb,[]);},tourList(cb){return later(cb,[]);},tourWatch(id,cb){return later(cb,null);},gameJoin:async()=>({id:'gexample',color:'b'}),gameWatch(id,cb){return later(cb,id==='gmatch'?GAL_MATCH():GAL_ONL());},mmFind:async(tc,cb)=>{setTimeout(()=>{try{cb({id:'gmatch',color:'w'});}catch(e){}},3600);return true;},alertsState:async()=>({move:false,ask:false}),gameLeave(){},mmCancel(){}};
  return new Proxy(B,{get(t,k){if(k in t)return t[k];if(k==='then'||typeof k==='symbol')return undefined;return ()=>{S.calls.push(String(k));return Promise.resolve(null);};}});}
/* a recording: the bar first, then the copy, then the app mounted again under the bar; it does not start where the copy could not be put in place */
function galStart(run){if(GAL.on||GAL.run)return;GAL.run=run;const cap={i:0,n:run.cards.length,id:'START',l:run.start,run:1};GAL.cap=cap;if(GAL.setCap)GAL.setCap(cap);
  const go=()=>{if(GAL.run!==run)return;try{window.__ctGalLog=[];}catch(e){}
    GAL.world=run.cards[0]?run.cards[0].world:'all';if(!galCopyOn(galSeed(GAL.world))){GAL.run=null;GAL.cap=null;galLog({k:'refused'});if(GAL.setCap)GAL.setCap({i:0,n:0,id:'NOT STARTED',hold:true,l:'This browser would not hold the example copy, so the recording did not start. Nothing of yours was read or changed.'});return;}
    galLog({k:'group',g:run.k,n:run.cards.length});try{GAL.x=Math.max(1,+GAL.mem.get('ct_galx')||1);}catch(e){GAL.x=1;}GAL.remount();setTimeout(()=>{galRunner(run).catch(e=>{galLog({k:'threw',m:String(e&&e.message||e).slice(0,200)});galStop();});},350);};
  requestAnimationFrame(()=>requestAnimationFrame(go));}   /* two frames, so the bar is painted before the copy is in use */
/* the way out, at the end and on Stop: the page is loaded again, on his own storage, and opens in the gallery */
function galStop(){GAL.run=null;galLog({k:'stop'});try{sessionStorage.setItem('ct_galopen','1');sessionStorage.setItem('ct_gallog',JSON.stringify((window.__ctGalLog||[]).slice(-600)));}catch(e){}
  if(GAL.mem&&GAL.mem.get('ct_galstay')==='1')return;   /* a gate that reads the page after the end */
  try{window.location.reload();}catch(e){}}
const galSleep=(ms)=>new Promise(r=>setTimeout(r,ms));
const galTxt=(e)=>String((e&&(e.innerText||e.textContent))||'').replace(/\s+/g,' ').trim();
const galHas=(e)=>{if(!e||!e.isConnected)return false;const q=e.getBoundingClientRect();if(q.width<2||q.height<2)return false;const c=getComputedStyle(e);return c.visibility!=='hidden'&&c.display!=='none';};   /* drawn, on the screen or scrolled off it */
const galIn=(e)=>{const q=e.getBoundingClientRect();const x=(q.left+q.right)/2,y=(q.top+q.bottom)/2;return x>=0&&y>=0&&x<=window.innerWidth&&y<=window.innerHeight;};
const galSee=(e)=>galHas(e)&&galIn(e);
/* find: ct('rev-more'), ct('game-badge',/WON/), btn(/^Hint$/) - the first one drawn; all: every one */
const galAll=(sel,re)=>[...document.querySelectorAll(sel)].filter(e=>galHas(e)&&(!re||re.test(galTxt(e))||re.test(e.getAttribute('aria-label')||'')));
const galCt=(ct,re)=>galAll('[data-ct="'+ct+'"]',re)[0]||null;
const galBtn=(re)=>galAll('button,[role=button]',re)[0]||null;
const galWait=async(f,ms)=>{const t0=Date.now();for(;;){let v=null;try{v=f();}catch(e){v=null;}if(v)return v;if(!GAL.run||Date.now()-t0>ms)return null;await galSleep(100);}};
/* a tap on a control of the app, by its own click: brought on the screen first when it is scrolled off it; the log says whether it was there to be tapped */
async function galTap(f,ms){const e=await galWait(()=>{const v=typeof f==='function'?f():(f instanceof RegExp?galBtn(f):galCt(f));return v||null;},ms||6000);
  const nm=f instanceof RegExp?String(f):(typeof f==='function'?'(found)':f);if(!e){galLog({k:'tap',n:nm,ok:false});return false;}
  if(!galIn(e)){try{e.scrollIntoView({block:'center'});}catch(_){}await galSleep(200);}
  const on=galSee(e)&&!e.disabled;galLog({k:'tap',n:nm,ok:on});e.click();await galSleep(250);return true;}
/* a tap at the place where a thing stands: a chess word in a text (LS43) is found by where it was tapped, which a bare click does not say */
async function galTapAt(f,ms){const e=await galWait(()=>f()||null,ms||6000);if(!e){galLog({k:'tap',n:'(word)',ok:false});return false;}
  if(!galIn(e)){try{e.scrollIntoView({block:'center'});}catch(_){}await galSleep(200);}const q=e.getClientRects()[0]||e.getBoundingClientRect();
  galLog({k:'tap',n:galTxt(e).slice(0,40),ok:galSee(e)});e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,composed:true,view:window,clientX:q.left+q.width/2,clientY:q.top+q.height/2}));await galSleep(250);return true;}
/* a move on a board, by the board's own press and lift on two squares */
async function galMove(from,to,b){const e=b||GAL.api.board();if(!galHas(e)){galLog({k:'tap',n:from+to,ok:false});return false;}
  const tac=e.getAttribute('data-ct')==='tactics-board';const fl=tac?false:GAL.api.flip();const at=(sq)=>{const q=e.getBoundingClientRect(),n=parseFloat((/repeat\(8, ?([\d.]+)px/.exec(e.style.gridTemplateColumns||'')||[])[1])||q.width/8,c='abcdefgh'.indexOf(sq[0]),r=8-(+sq[1]);return {x:q.left+((fl?7-c:c)+0.5)*n,y:q.top+((fl?7-r:r)+0.5)*n,i:r*8+c};};
  for(const s of [from,to]){const p=at(s);if(tac){const k=e.children[p.i];if(k)k.click();}
    else for(const t of ['pointerdown','pointerup']){let v=null;try{v=new PointerEvent(t,{bubbles:true,cancelable:true,composed:true,pointerId:1,isPrimary:true,pointerType:'mouse',button:0,clientX:p.x,clientY:p.y});}catch(_){v=null;}if(v)e.dispatchEvent(v);}
    await galSleep(320);}
  galLog({k:'tap',n:from+to,ok:true});return true;}
/* one tap on a square of a board that is not the app's own (the notation page's): the widest grid of eight on the screen */
const galGrid=()=>[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&galSee(d)).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0]||null;
async function galSq(e,sq){const k=e&&e.children['abcdefgh'.indexOf(sq[0])+8*(8-(+sq[1]))];if(!k||!galHas(e)){galLog({k:'tap',n:sq,ok:false});return false;}galLog({k:'tap',n:sq,ok:galSee(k)});k.click();await galSleep(300);return true;}
/* a tap on a square of First steps' board */
async function galFs(sq){const e=await galWait(()=>galAll('[data-ct="fs-board"] [data-sq="'+sq+'"]')[0],6000);galLog({k:'tap',n:'fs '+sq,ok:!!e&&galSee(e)});if(!e)return false;e.click();await galSleep(450);return true;}
async function galSwipe(dir){const e=GAL.api.board();if(!galHas(e))return false;const q=e.getBoundingClientRect(),y=q.top+q.height*0.56,x0=q.left+q.width*(dir<0?0.25:0.75),x1=q.left+q.width*(dir<0?0.75:0.25);
  const go=(t,x)=>{try{e.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,composed:true,pointerId:1,isPrimary:true,pointerType:'touch',button:0,clientX:x,clientY:y}));}catch(_){}};
  go('pointerdown',x0);for(let i=1;i<=8;i++){await galSleep(16);go('pointermove',x0+(x1-x0)*i/8);}go('pointerup',x1);galLog({k:'tap',n:'swipe',ok:true});await galSleep(300);return true;}
async function galType(ct,v){const e=await galWait(()=>galCt(ct),5000);if(!e){galLog({k:'tap',n:ct,ok:false});return false;}const P=e.tagName==='TEXTAREA'?window.HTMLTextAreaElement.prototype:window.HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(P,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}));galLog({k:'tap',n:ct,ok:true});await galSleep(250);return true;}
const galTall=()=>typeof window==='undefined'||window.innerHeight>=700;   /* an upright phone with room for the graph on the move screen, as his has */
const galWide=()=>window.innerWidth>window.innerHeight&&window.innerHeight>=600;   /* a computer window: some things a phone puts in a bubble stand in a card there */
const galPad=()=>!!GAL.run&&/^pd/.test(GAL.run.k);   /* one of the two iPad recordings: some words there name what only the iPad shows */
const galRoom=(...a)=>window.innerHeight>=360?a:[];   /* what the bar keeps clear of too, where the screen is tall enough for both */
const galSay=(s,x)=>typeof s.l==='function'?s.l(x):s.l;   /* a step's words; one that counts writes the count in */
const galHold=(s)=>s.t||Math.max(3200,Math.min(6000,1200+32*galSay(s).length));   /* how long a step stands: long enough to read its words once (they are up while it is on its way too) */
const galPut=(k,v)=>{const s=typeof v==='string'?v:JSON.stringify(v);window.localStorage.setItem(k,s);try{window.dispatchEvent(new StorageEvent('storage',{key:k,newValue:s}));}catch(e){}};
/* WHERE THE BAR STANDS: clear of what the step names. Its usual place is 56 under the safe top; when that covers a named thing it goes to the foot, and
   then to the first free height from the top - full width first, then the width of the column beside a sideways board, then a corner of the screen. What it returns is where to draw it. */
function galPlace(els){const bar=document.querySelector('[data-ct="rec-cap"]');if(!bar)return null;const W=window.innerWidth,H=window.innerHeight;
  const ins=(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;visibility:hidden;pointer-events:none;top:env(safe-area-inset-top,0px);bottom:env(safe-area-inset-bottom,0px);left:env(safe-area-inset-left,0px);right:env(safe-area-inset-right,0px)';document.body.appendChild(d);const q=d.getBoundingClientRect();d.remove();return q.width>0?{t:q.top,b:H-q.bottom,l:q.left,r:W-q.right}:{t:0,b:0,l:0,r:0};})();
  const R=els.map(e=>e.getBoundingClientRect()).filter(q=>q.width>1&&q.height>1);
  const was=[bar.style.width,bar.style.maxWidth];const tall=(w)=>{bar.style.width=w+'px';bar.style.maxWidth=w+'px';return bar.offsetHeight||44;};
  const wide=Math.round(W*0.92),col=W>H?Math.max(200,Math.round(W-H-14-ins.r)):0;const S=[{x:Math.round((W-wide)/2),w:wide}];if(col&&col<wide-60)S.push({x:Math.round(W-ins.r-6-col),w:col},{x:Math.round(ins.l+6),w:col});if(col){const q=Math.max(200,Math.round(W*0.37));S.push({x:Math.round(ins.l+6),w:q},{x:Math.round(W-ins.r-6-q),w:q});}
  let best=null;for(let k=0;k<S.length;k++){const s=S[k],h=tall(s.w),lo=Math.round(ins.t+3),hi=Math.round(H-ins.b-h-6);const ys=[Math.round(ins.t+56),hi];for(let y=lo;y<=hi;y+=3)ys.push(y);
    for(const y of ys){if(y<0||y>hi)continue;let a=0;for(const q of R)a+=Math.max(0,Math.min(q.right,s.x+s.w)-Math.max(q.left,s.x))*Math.max(0,Math.min(q.bottom+3,y+h)-Math.max(q.top-3,y));if(!best||a<best.a-0.5)best={x:s.x,y,w:s.w,a};if(a<0.5)break;}
    if(best&&best.a<0.5)break;}
  bar.style.width=was[0];bar.style.maxWidth=was[1];return best&&{x:best.x,y:best.y,w:best.w,free:best.a<0.5};}
/* the runner: a card's steps in order. A step does its part (fn), waits until everything it names (on) is drawn on the screen, moves the bar clear of it, and holds. One that never comes up says so and the recording goes on. */
async function galRunner(run){const N=run.cards.length,X=GAL.x;const cap=(o)=>{const c=Object.assign({n:N,run:1},o);GAL.cap=c;if(GAL.setCap)GAL.setCap(c);};const gone=()=>GAL.run!==run;
  await galWait(()=>GAL.api,8000);await galSleep(4000/X);if(gone())return;
  if(run.snd){galLog({k:'sound',g:run.k});cap({i:0,id:'SOUND',l:GAL_SOUND});try{playTestSound();}catch(e){}setTimeout(()=>{try{if(!gone())playTestSound();}catch(e){}},3500/X);await galSleep(8000/X);}
  for(let i=0;i<N;i++){const c=run.cards[i];if(gone())return;
    if(c.world!==GAL.world){GAL.world=c.world;const s=galSeed(c.world);GAL.mem.forEach((v,k)=>{if(GAL_LOOK.indexOf(k)<0&&!(k in s))GAL.mem.delete(k);});Object.keys(s).forEach(k=>GAL.mem.set(k,typeof s[k]==='string'?s[k]:JSON.stringify(s[k])));galGames();GAL.api=null;GAL.remount();await galWait(()=>GAL.api,8000);await galSleep(400);}   /* another example world: the copy is filled again and the app mounted on it */
    galLog({k:'card',id:c.id,g:run.k,i:i+1});try{if(c.r)await c.r(GAL.api);}catch(e){galLog({k:'err',id:c.id,m:String(e&&e.message||e).slice(0,160)});}
    for(let j=0;j<c.steps.length;j++){const s=c.steps[j],id=c.id+'-'+(j+1),t0=Date.now();if(gone())return;
      GAL.t0=t0;cap({i:i+1,id,l:'Next: '+(s.wait||galSay(s)),box:GAL.cap&&GAL.cap.box});   /* on its way: a frame that says Next is not yet the thing itself */
      try{if(s.fn)await s.fn(GAL.api);}catch(e){galLog({k:'err',id,m:String(e&&e.message||e).slice(0,160)});}
      let els=[],ok=false,no=[],was=null,at=t0;const lim=s.max||15000;for(;;){if(s.go){const g=String(s.go(GAL.api));if(g!==was){was=g;at=Date.now();}}/* a step that waits for work the app shows moving waits for as long as it moves */try{els=[].concat(s.on());}catch(e){els=[null];}no=els.map((e,i)=>galSee(e)?-1:i).filter(i=>i>=0);ok=els.length>0&&!no.length;if(ok||gone()||Date.now()-at>lim)break;await galSleep(120);}const say=galSay(s,((Date.now()-GAL.t0)/1000).toFixed(1));
      if(gone())return;await galSleep(s.rest==null?350:s.rest);els=[].concat((()=>{try{return s.on();}catch(e){return [];}})()).filter(galSee);
      cap({i:i+1,id,l:ok?say:'Not on the screen: '+say,box:GAL.cap&&GAL.cap.box});await galSleep(60);const box=galPlace(els);if(box)cap({i:i+1,id,l:GAL.cap.l,box});
      galLog({k:'step',id,card:c.id,ok,no,ms:Date.now()-t0,free:!!(box&&box.free)});await galSleep(galHold(s)/X);galLog({k:'held',id});}
    try{if(c.end)await c.end(GAL.api);}catch(e){}}
  if(gone())return;galLog({k:'end',g:run.k});cap({i:N,id:'END',done:true,l:'RECORDING COMPLETE: you can stop now.'+(run.next||'')});await galSleep(12000/X);if(!gone())galStop();}
