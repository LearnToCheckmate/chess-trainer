'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (a saved setting, a list of styles, and drawings that must not be there); ct_pool '3' keeps the review's workers off.
// gates/regress/604-merida-is-gone-and-who-had-it-gets-classic.js - ONE STYLE OF PIECES IS GONE, ITS DRAWINGS TOO, AND WHOEVER HAD IT SAVED HAS CLASSIC WITHOUT A WORD. TC-LY41a..n, US-R421.
//
// WHY [#557 batch 18 B15, LY41; jobs/merida-leaves-the-piece-styles-and-classic-names-its-freer-license-2026-12-24; Kunal's answer A to question 310, 11:53am ET, 24 Dec 2026]: Merida's drawings
// stand under the GPL alone, and they sat inside the app's own file. He takes the style out. Classic stays; what its license page says is the job's other half and waits (claude/agents/LY41-557.md).
// GEOMETRY: the four styles in Look and feel at his phone (kunal761, R19), at 320x568 (se), sideways with his phone's insets (w812h375r), on an iPad upright (w820h1180) and on a computer (w1280h800); the rest at his phone.
// INPUT SPACE: every drawing in the bundle under test and in the iPhone app's web part made from it; the saved value on a phone, in the account, in another tab, and handed over from a former
//   address; six styles against six styles with every order of change times. NEVER VISITS: a phone that still runs the old app (it keeps Merida until it has the new one); Firestore itself;
//   board-reader-1.js, which names the style among the drawings it learned from and holds none of them.
//  node  (a) DENOMINATOR the drawings in the bundle are read: twelve each of Classic, Chessnut and Spatial; (b) (must not) none of the twelve that left, none of their size mark, and no "Merida" for a
//            player to read; (c) the same in the iPhone app's web part, and the two store projects and the pages do not name it;
//        (d) a phone that has it saved: the start makes it Classic, with no change time, and the note of what the last player left stays a note; every other style is not written at all, and a store
//            that refuses does not stop the app; (e) the start does that before the app reads the store;
//        (f) the account: over every pair of styles and every order of times no pull leaves Merida, the later choice stands, and a second pull changes nothing;
//        (g) a style he picked later on his other phone is not lost to a phone that only had Merida saved; (h) moving to a new address goes by the same rule;
//  phone (i) PRECONDITION and claim: his phone with Merida saved opens on Home as ever, the store says Classic, and nothing is said; (j) Look and feel has four styles, Classic is the chosen one, the
//            preview board shows Classic's drawings, and the menu says "Classic pieces";
//  acct  (k) signed in, with Merida in the account from his other phone: after the pull this phone has Classic, and so has the account within 8 seconds; (l) opened again it is still so;
//  look  (m) at five sizes the four styles stand in one row that fills its width, all of one size, and no name is cut;
//  (n) zero app errors.
// CT_G604_ONLY=node,phone,acct,look takes some of the parts; CT_G604_GEOS=<a,b> some sizes of look; CT_G604_SHOT=<path prefix> takes pictures.
// CONTROLS: gates/pairs/jobs/merida-leaves-the-piece-styles-and-classic-names-its-freer-license-2026-12-24.json.
// CONTROL-RECORD: 5e2d9e9e 2026-12-24 total=8 red=2 scope=env:CT_G604_ONLY=node how=THE PAIRS BREAK 604-a-pull-brings-it-back applied to the tree, TC-LY41f (20 pairs end with the style that is gone, 5 lose the later choice) and h red
// CONTROL-RECORD: 5e2d9e9e 2026-12-24 total=8 red=1 scope=env:CT_G604_ONLY=node how=THE PAIRS BREAK 604-the-phone-keeps-it applied to the tree, TC-LY41d red
// CONTROL-RECORD: 5e2d9e9e 2026-12-24 total=8 red=1 scope=env:CT_G604_ONLY=node how=THE PAIRS BREAK 604-it-counts-as-a-choice-made-now applied to the tree, TC-LY41d red, by the change times alone
// CONTROL-RECORD: 5e2d9e9e 2026-12-24 total=8 red=1 scope=env:CT_G604_ONLY=node how=THE PAIRS BREAK 604-the-name-stays-in-the-list applied to the tree, with the bundle built from it: TC-LY41b red. The browser lines (i to n) have no record: no browser has run them
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),crypto=require('crypto');const L=require('../lib');
const ROOT=path.join(__dirname,'..','..'),APP=process.env.CT_APP||path.join(ROOT,'app.js'),SRC=process.env.CT_SRC||path.join(ROOT,'chess.jsx');
const TC='TC-LY41',ONLY=(process.env.CT_G604_ONLY||'').split(',').filter(Boolean),on=k=>!ONLY.length||ONLY.includes(k),K='ct_pieceSet',J=JSON.stringify,SHOT=process.env.CT_G604_SHOT||'';
const GONE='mer'+'ida',NOW=['classic','chessnut','spatial','symbol'],T0=1791000000000;
// the marks of the twelve drawings that left (the first ten of the sha1 of each svg), taken from chess.jsx at 108d8267; and the size every one of them states and no other drawing does
const LEFT=['a45cba48fb','04ec0036d4','df55268c29','3ec6e02254','059b2d1b6f','e5342d5a65','2a32e81e93','1a2b0a892f','ea891b5ae7','aeb750db54','f32a448345','73f7067539'],SIZE=/width="50mm"/;
const drawings=(t)=>[...t.matchAll(/data:image\/svg\+xml;base64,([A-Za-z0-9+/=]+)/g)].map(m=>Buffer.from(m[1],'base64').toString('utf8')),mark=(s)=>crypto.createHash('sha1').update(s).digest('hex').slice(0,10);
const left=(t)=>drawings(t).filter(s=>LEFT.includes(mark(s))||SIZE.test(s)).length;
const store=(o,refuse)=>{const m=new Map(Object.entries(o||{})),w=[];return {w,m,getItem:(k)=>{if(refuse)throw new Error('refused');return m.has(k)?m.get(k):null;},setItem:(k,v)=>{if(refuse)throw new Error('refused');w.push(k);m.set(k,String(v));},removeItem:(k)=>{m.delete(k);}};};

function node(){
  const app=fs.readFileSync(APP,'utf8'),D=drawings(app),box=(v)=>D.filter(s=>new RegExp('viewBox="'+v+'"').test(s)).length,n=[box('0 0 45 45'),box('0 0 800 800'),box('0 0 933\\.333 933\\.333')];
  L.say(n.every(x=>x===12),TC+'a (node) DENOMINATOR the bundle\'s own drawings are read: Classic '+n[0]+', Chessnut '+n[1]+', Spatial '+n[2]+', of '+D.length+' in all',n);
  const said=(app.match(/Merida/g)||[]).length;
  L.say(D.length>=36&&left(app)===0&&said===0,TC+'b (node, must not) none of the twelve drawings that left is in the bundle ('+left(app)+'), and the name stands nowhere a player could read it ('+said+' times)',{left:left(app),said});
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'g604-'));try{
    const r=cp.spawnSync(process.execPath,[path.join(ROOT,'ios/build-web.js'),'--no-firebase','--app',path.resolve(APP),'--out',path.join(tmp,'w')],{encoding:'utf8'}),files=[];
    const walk=(d,skip)=>{if(!fs.existsSync(d))return;for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory()){if(!/node_modules|\/www$|\.gradle/.test(f))walk(f,skip);}else if(/\.(js|html|json|tpl|swift|kt|java|xml|css|svg|txt|webmanifest|gradle|plist|strings)$/.test(e.name)&&!(skip&&skip.test(e.name)))files.push(f);}};
    walk(path.join(tmp,'w'));const web=files.length,bad=files.filter(f=>left(fs.readFileSync(f,'utf8'))>0).map(f=>path.relative(tmp,f));
    files.length=0;['ios','android','site','store'].forEach(d=>walk(path.join(ROOT,d)));for(const f of fs.readdirSync(ROOT))if(/\.html$/.test(f)&&!/^chess-tracker/.test(f))files.push(path.join(ROOT,f));
    const names=files.filter(f=>{const t=fs.readFileSync(f,'utf8');return new RegExp(GONE,'i').test(t)||left(t)>0;}).map(f=>path.relative(ROOT,f));
    L.say(r.status===0&&web>=10&&!bad.length&&files.length>=30&&!names.length,TC+'c (node, must not) nor in the iPhone app\'s web part made from this bundle ('+web+' files; with one: '+(bad.join(', ')||'none')+'), and none of the '+files.length+' files of the two store projects, the website and the pages names it ('+(names.join(', ')||'none')+')',{status:r.status,err:String(r.stderr||'').slice(0,300)});
  }finally{fs.rmSync(tmp,{recursive:true,force:true});}
  let E=null,why='';try{E=require('../engine-extract');}catch(e){why=String(e&&e.message||e).slice(0,200);}
  const ok=!!E&&typeof E.pieceOf==='function'&&typeof E.pieceGone==='function';if(!ok){L.say(false,TC+'d (node) the rule can be read out of chess.jsx (pieceOf, pieceGone)',why);return;}
  // ── THE PHONE ──
  const start=(o,refuse)=>{const s=store(o,refuse),had=global.localStorage;global.localStorage=s;let err=null;try{E.pieceGone();}catch(e){err=String(e);}finally{if(had===undefined)delete global.localStorage;else global.localStorage=had;}return {s,err};};
  const meta=J({t:{[K]:T0,ct_sound:T0+5},s:{}}),a=start({[K]:GONE,ct_syncmeta:meta,ct_left:J({[K]:GONE,ct_theme:'3'}),ct_theme:'3'}),b=NOW.concat([null]).map(v=>start(v===null?{ct_theme:'1'}:{[K]:v,ct_left:J({[K]:v}),ct_theme:'1'})),c=start({[K]:GONE},true),bad=start({[K]:GONE,ct_left:'{not json'});
  L.say(a.s.m.get(K)==='classic'&&a.s.m.get('ct_syncmeta')===meta&&a.s.m.get('ct_left')===J({[K]:'classic',ct_theme:'3'})&&a.s.m.get('ct_theme')==='3'&&b.every(x=>!x.err&&x.s.w.length===0)&&!c.err&&!bad.err&&bad.s.m.get(K)==='classic',
    TC+'d (node) a phone that has it saved has "'+a.s.m.get(K)+'" after the start, with the change times as they were and the last player\'s note following it ('+a.s.m.get('ct_left')+'); the other styles and a phone with none are not written ('+b.reduce((n,x)=>n+x.s.w.length,0)+' writes), and a store that refuses stops nothing',{a:[...a.s.m],c:c.err,bad:bad.err});
  const src=fs.readFileSync(SRC,'utf8'),call=src.indexOf('\npieceGone();\n'),read=src.indexOf("localStorage.getItem('ct_pieceSet')||'classic'"),main=src.indexOf('\nfunction AppMain');
  L.say(call>0&&read>call&&main>call,TC+'e (node) the start does it before the app reads the store (the call at '+call+', the app at '+main+', the style read at '+read+')',{call,read,main});
  // ── THE ACCOUNT ──
  const M=(t)=>({t:t?{[K]:t}:{},s:{}}),ALL=[null,...NOW,GONE],TS=[0,T0,T0+9],back=[],later=[],again=[];let pairs=0;
  for(const l0 of ALL)for(const cv of ALL)for(const lt of TS)for(const ct of TS){if((l0===null&&lt)||(cv===null&&ct))continue;pairs++;const lv=l0===null?null:E.pieceOf(l0),cn=cv===null?null:E.pieceOf(cv);   // what the start has left on this phone
    const r=E.syncOne(K,lv,cv,M(lt),M(ct),M(Math.max(lt,ct))),end=r==null?lv:r,n=J([l0,lt?lt-T0:'-',cv,ct?ct-T0:'-'])+' ends with '+end;if(end===GONE)back.push(n);
    if(lt&&ct&&lt!==ct){const want=lt>ct?lv:cn;if(end!==want)later.push(n+', wanted '+want);}const r2=E.syncOne(K,end,end,M(Math.max(lt,ct)),M(Math.max(lt,ct)),M(Math.max(lt,ct)));if(r2!=null)again.push(n);}
  L.say(pairs>200&&!back.length&&!later.length&&!again.length,TC+'f (node) '+pairs+' pairs of a phone and an account, every style against every style in every order of times: no pull leaves the style that is gone ('+back.length+'), the later choice stands ('+later.length+' not), and a second pull changes nothing ('+again.length+' do)',{back:back.slice(0,3),later:later.slice(0,3),again:again.slice(0,3)});
  const his=E.syncOne(K,E.pieceOf(GONE),'spatial',M(T0),M(T0+9),M(T0+9));
  L.say(his==='spatial',TC+'g (node) the style he picked later on his other phone stands, though this phone only had the one that is gone ("'+his+'")',his);
  let mv=null,err=null;try{const at=(v,t)=>({keys:Object.assign({ct_theme:'1'},v?{[K]:v,ct_syncmeta:J({t:{[K]:t},s:{}})}:{}),games:{}});mv=[E.moveJoin(at('spatial',T0),at(GONE,T0+9),false),E.moveJoin(at('spatial',T0+9),at(GONE,T0),false)].map(m=>(m&&m.puts&&m.puts[K])||'as it was');}catch(e){err=String(e).slice(0,160);}
  L.say(!!mv&&mv[0]==='classic'&&mv[1]!==GONE,TC+'h (node) handed over from a former address it is Classic where it was the later choice, and never itself ('+(mv?mv.join('; '):err)+')',{err});}

// ── IN THE BROWSER ──────────────────────────────────────────────────────────────────────────────────────────────
const PLAIN={ct_pool:'3',ct_welcome:'skip',ct_bril_reset_v1:'1'};
const ev=(b,f,x)=>b.page.evaluate(f,x).catch(()=>null),HERE=(b)=>ev(b,(k)=>localStorage.getItem(k),K);
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}};
const STUB=()=>{const ss=(k,d)=>{try{const v=sessionStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},put=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}},me={uid:'u-me',name:'Me',email:'',photo:''};
  const base={ready:true,user:null,onAuth(cb){setTimeout(()=>{base.user=me;try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},40);return ()=>{};},load:async()=>ss('st_doc',null),
    save:async(d)=>{const doc=ss('st_doc',null)||{};for(const k of Object.keys(d||{})){if(k==='ctProgress')doc.ctProgress=Object.assign({},doc.ctProgress||{},d.ctProgress);else doc[k]=d[k];}put('st_doc',doc);},
    nearbyLeave:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// Look and feel as it stands: the styles, which one is chosen, whether the row is filled and every name whole, and whose drawings the preview board shows
const LOOK=()=>{const w=document.querySelector('[data-ct="look"]'),row=w&&w.querySelector('[data-ct="look-pieces"]');if(!row)return null;const r=row.getBoundingClientRect(),r1=(x)=>Math.round(x*10)/10;
  const c=[...row.querySelectorAll('button')].map(e=>{const q=e.getBoundingClientRect(),n=[...e.querySelectorAll(':scope > span')][1];return {id:(e.getAttribute('data-ct')||'').replace('look-pc-',''),t:e.title,on:e.getAttribute('aria-pressed')==='true',x:r1(q.left),y:r1(q.top),w:r1(q.width),h:r1(q.height),r:r1(q.right),cut:!!n&&n.scrollWidth>n.clientWidth};});
  const men=[...w.querySelectorAll('[data-ct="look-board"] img')].map(i=>i.getAttribute('src')||'');return {row:{l:r1(r.left),r:r1(r.right)},c,men:men.length,classic:men.filter(s=>{try{return /viewBox="0 0 45 45"/.test(atob(s.slice(26)));}catch(e){return false;}}).length,text:w.innerText.replace(/\s+/g,' ')};};
const openLook=async(b)=>{await b.tapCt('home-menu',600);const m=await ev(b,()=>{const e=document.querySelector('[data-ct="menu-look-now"]');return e?e.innerText.trim():'';});await b.tapCt('menu-look',800);return m;};
const errs=(b,T)=>L.say(b.errs.length===0,T+TC+'n zero app errors',b.errs.slice(0,3));

L.run(async()=>{
  if(ONLY.length)L.note('604 NARROWED ('+ONLY.join(',')+'): a part of this gate ran');
  if(on('node'))node();
  if(on('phone')){const T='kunal761 ',b=await L.launch({geo:'kunal761',name:'g604-phone',dev:false,store:Object.assign({},PLAIN,{[K]:GONE})});await b.open();await b.settle(700);
    const v=await HERE(b),t=await ev(b,()=>({t:document.body.innerText.replace(/\s+/g,' '),dlg:document.querySelectorAll('[role="dialog"],[role="alert"]').length}));
    L.say(v==='classic'&&!!t&&/Puzzles/.test(t.t)&&!new RegExp(GONE,'i').test(t.t)&&t.dlg===0,T+TC+'i a phone with the style that is gone opens on Home as ever, its store says "'+v+'", and nothing is said about it ('+(t?t.dlg:'?')+' windows)',{v,t:t&&t.t.slice(0,200)});
    const m=await openLook(b),k=await ev(b,LOOK);if(SHOT)await b.shot(SHOT+'-phone');
    L.say(!!k&&J(k.c.map(x=>x.id))===J(NOW)&&J(k.c.filter(x=>x.on).map(x=>x.id))===J(['classic'])&&k.men>=20&&k.classic===k.men&&!new RegExp(GONE,'i').test(k.text)&&/ Classic pieces /.test(' '+m+' '),T+TC+'j Look and feel has '+(k?k.c.map(x=>x.t).join(', '):'nothing')+', Classic is the chosen one, '+(k?k.classic+' of the preview\'s '+k.men:'none')+' men are Classic\'s, and the menu says "'+m+'"',k);
    errs(b,T);await b.close();}
  if(on('acct')){const T='kunal761 ',b=await L.launch({geo:'kunal761',name:'g604-acct',dev:false,store:Object.assign({},PLAIN,{[K]:'spatial',ct_syncmeta:J({t:{[K]:T0},s:{}})})});await b.ctx.addInitScript(STUB);
    await b.ctx.addInitScript((d)=>{try{if(!sessionStorage.getItem('st_doc'))sessionStorage.setItem('st_doc',d);}catch(e){}},J({ctProgress:{[K]:GONE,ct_sound:'0',ct_syncmeta:J({t:{[K]:T0+9,ct_sound:T0+9},s:{}})}}));
    await b.open();const got=await till(b,()=>ev(b,()=>!!window.__ctSyncPulled),9000),v=await till(b,async()=>(await HERE(b))==='classic'&&'classic',4000),far=()=>ev(b,(k)=>{const d=JSON.parse(sessionStorage.getItem('st_doc')||'{}');return d.ctProgress?{p:d.ctProgress[k],s:d.ctProgress.ct_sound}:null;},K),up=await till(b,async()=>{const f=await far();return f&&f.p==='classic'?f:null;},8000);
    L.say(!!got&&v==='classic'&&!!up&&up.s==='0'&&await ev(b,()=>localStorage.getItem('ct_sound'))==='0',T+TC+'k his other phone chose the style that is gone, later than this one\'s Spatial: after the pull this phone has "'+(v||await HERE(b))+'" (and the other setting that came with it), and the account has "'+((up||await far()||{}).p)+'"',{got,up});
    await b.open();await till(b,()=>ev(b,()=>!!window.__ctSyncPulled),9000);await b.settle(800);const v2=await HERE(b),f2=await far();
    L.say(v2==='classic'&&!!f2&&f2.p==='classic',T+TC+'l opened again it is still "'+v2+'" here and "'+(f2||{}).p+'" in the account',{v2,f2});errs(b,T+'signed in ');await b.close();}
  if(on('look'))for(const geo of (process.env.CT_G604_GEOS||'kunal761,se,w812h375r,w820h1180,w1280h800').split(',')){const T=geo+' ',side=geo==='w812h375r',b=await L.launch(Object.assign(L.geoOpts({geo:side?'w812h375':geo,name:'g604-look-'+geo,dev:false,store:PLAIN}),side?{realInsets:'0,21,47,47'}:null));await b.open();await openLook(b);const k=await ev(b,LOOK);if(SHOT)await b.shot(SHOT+'-'+geo);
    const c=k?k.c:[],one=c.length===4&&c.every(x=>Math.abs(x.y-c[0].y)<0.6&&Math.abs(x.w-c[0].w)<0.8&&Math.abs(x.h-c[0].h)<0.6);
    L.say(one&&Math.abs(c[0].x-k.row.l)<0.8&&Math.abs(c[3].r-k.row.r)<0.8&&c.every(x=>x.w>=44&&!x.cut),T+TC+'m the four styles stand in one row that fills its width ('+(k?k.row.l+' to '+k.row.r:'none')+'), each '+(c[0]?c[0].w+' by '+c[0].h:'?')+', and no name is cut',k&&{row:k.row,c});errs(b,T);await b.close();}
},'604-merida-is-gone-and-who-had-it-gets-classic');
