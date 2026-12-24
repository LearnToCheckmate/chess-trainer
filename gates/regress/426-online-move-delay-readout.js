'use strict';
// GEOMETRY [ON5, batch 18 B3]: the readout is text inside the menu sheet and the numbers it prints do not depend on the screen, so his
// phone (kunal761, 375x761, R19) is the one geometry the timing arms run at; the 'board never moves' arm is also run at se (320x568),
// the smallest column, because that is where a row that took height would show first.
// gates/regress/426-online-move-delay-readout.js - THE ONLINE MOVE DELAY READOUT (TEMPORARY, DEV-GATED). TC-ON5-01..06.
//
// WHY [ON5, batch 18; jobs/online-play-measure-how-long-a-move-takes-to-reach-the-opponent-2026-12-20]. Kunal reported 5 to 10 seconds
// before a move reached his opponent. The job is to MEASURE it on his two phones before changing anything: a readout behind the
// developer switch (the Layout readout in the menu, the ply log's switch) that prints, per move, the mover's send-to-acknowledgement
// time and the receiver's arrival time against the SERVER's commit time - and that stays right when the two phones' clocks differ.
//
// HOW, AND ITS LIMIT. TWO browsers, one per player, each with a stand-in window.CTCloud (the real bridge is blocked here, as in gates
// 96 and 103). THE SERVER IS THIS NODE PROCESS: a push from one page crosses to Node, waits a chosen 'up' time, is committed (the
// server-timestamp marker the app sent as dbg.at is replaced by Node's clock), is echoed to the mover, is acknowledged a chosen time
// later and is delivered to the other page a chosen 'down' time later. Node RECORDS what actually happened on its own clock (commit
// time, delivery time, the push's whole round trip), and every number the app prints is compared with that record - the truth is
// measured here, not assumed from the nominal waits. THE CLOCKS: White's page runs with Date.now() 7.3 seconds BEHIND and Black's 41.7
// seconds AHEAD of Node's, so a readout that compared one phone's clock with the server's (or the other phone's) without measuring the
// offset is wrong by tens of seconds, not by a rounding error.
// WHAT IT DOES NOT PROVE: anything about Firestore itself. index.html's clockProbe and srvStamp (a server timestamp written to
// games/{id}/call/clock_<uid> and read back; serverTimestamp() on the move) cannot run here, and neither can a real network. Those are
// the two-phone step in claude/agents/ON5-move-delay-557.md.
//
// THE LINES
//  TC-ON5-01  OFF: with the switch off on both phones a move carries no dbg field, no clock probe is made, and turning the readout on
//             afterwards prints no row for the moves played while it was off (the ply log's own off proof: no back door).
//  TC-ON5-02  PER MOVE: each move played with the switch on has a row WITH A NUMBER on both sides - the mover's ack, the receiver's
//             'after server'. DENOMINATOR first: Node committed that move with a server time on it and delivered it to the other page.
//  TC-ON5-03  CLOCK OFFSET: on each phone the receiver's number is within TOL of Node's own record of commit-to-delivery, and the
//             offset the readout states is this page's skew - with the two pages' clocks 49 seconds apart.
//  TC-ON5-04  THE MOVER: the ack is within TOL of the push's round trip as Node timed it, and 'to server' within TOL of Node's record.
//  TC-ON5-05  A SENDER WHOSE SWITCH IS OFF: the receiver's row says so and prints no number (it must not print a number it cannot know).
//  TC-ON5-06  THE BOARD IS SACRED: with the menu shut the board's rect is the same with the readout on as it was off, and no part of
//             the readout is in the page outside the menu sheet.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line depends on it: an online game asks no engine, and what is read is the readout's times and words. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: d27cc2da 2026-12-23 total=80 red=4 scope=trial:206e59d2ae31 how=ON5 break on5-no-offset-correction (the receiver's delay printed as this clock less the server's commit time, the measured offset left out): the four TC-ON5-03 'receiver's delay is the server's record' lines red (readouts 43102, -6592, 44302 and 43103 ms against 1400, 705, 2601 and 1402); every other line green, the two 'offset the readout measured' lines included
// CONTROL-RECORD: d27cc2da 2026-12-23 total=80 red=9 scope=trial:63e3d5f53c00 how=ON5 break on5-no-row-for-a-received-move (an arriving move is not recorded): the four TC-ON5-02 'the RECEIVER's row shows a time' lines red, the four TC-ON5-03 delay lines red with them, and TC-ON5-05's row for move 7; the mover's lines green
// CONTROL-RECORD: d27cc2da 2026-12-23 total=80 red=8 scope=trial:306fa1e2cea0 how=ON5 break on5-records-with-the-switch-off (the recording runs with the developer switch off): TC-ON5-01 'carries no dbg field' and 'left no row behind' red at both geometries (6 lines), TC-ON5-05's denominator and row red (White's move 7 still carried dbg); NOT reddened, said: 'no clock probe is made with the switch off' stays green on this break, because the probe is started by the switch's own effect and not by the recording flag
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const TOL=250;
const SKEW={w:-7300,b:41700};
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));

const STUB=(cfg)=>{
  const _n=Date.now.bind(Date);Date.now=()=>_n()+cfg.skew;   // this phone's clock is wrong by cfg.skew; performance.now is untouched
  const me={uid:'u-'+cfg.color,name:cfg.color==='w'?'White':'Black'};
  const watchers=[];let local=null;
  window.__od={probes:0,pushes:0};
  window.__deliver=(doc)=>{local=doc;for(const cb of watchers)try{cb(JSON.parse(JSON.stringify(doc)));}catch(e){}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},
    gameJoin:async()=>({id:'g1',color:cfg.color}),
    gameWatch(id,cb){watchers.push(cb);window.__srvWatch();return ()=>{};},
    // the SDK's own behaviour: the mover's listener hears its own write at once, with the pending server timestamp reading null
    gamePush(id,d){window.__od.pushes++;const echo=JSON.parse(JSON.stringify(d,(k,v)=>(v&&v.__srv)?null:v));
      setTimeout(()=>{if(local)window.__deliver(Object.assign({},local,echo));},0);
      return window.__srvPush(JSON.stringify(d));},
    srvStamp(){return {__srv:1};},
    clockProbe:async(id)=>{window.__od.probes++;const t0=Date.now();const srv=await window.__srvProbe();const t1=Date.now();return {t0,t1,srv};}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
  try{const c=document.createElement('canvas');c.width=64;c.height=48;navigator.mediaDevices.getUserMedia=async()=>c.captureStream(5);}catch(e){}
};

// ── the stand-in server ──
const mkServer=()=>{
  const S={doc:{id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:{kind:'blitz',init:600,inc:0,label:'10 min'},clk:{w:600000,b:600000},moveAt:Date.now(),
      w:{uid:'u-w',name:'White'},b:{uid:'u-b',name:'Black'}},
    pages:{},lat:{up:60,ackd:60,down:120},rec:{},probes:0};
  const stamp=(o,at)=>{for(const k of Object.keys(o)){const v=o[k];if(v&&typeof v==='object'){if(v.__srv)o[k]=at;else stamp(v,at);}}};
  const deliver=(c)=>S.pages[c].evaluate((d)=>window.__deliver(d),S.doc).catch(()=>{});
  S.attach=async(c,page)=>{S.pages[c]=page;const o=c==='w'?'b':'w';
    await page.exposeFunction('__srvWatch',()=>{setTimeout(()=>deliver(c),30);});
    await page.exposeFunction('__srvProbe',async()=>{S.probes++;await sleep(25);const t=Date.now();await sleep(25);return t;});
    await page.exposeFunction('__srvPush',async(json)=>{const t0=Date.now();const d=JSON.parse(json);const lat=Object.assign({},S.lat);
      const n=Array.isArray(d.moves)?d.moves.length:-1;const r={n,from:c,hadDbg:('dbg' in d),lat};if(n>=0)S.rec[n]=r;
      await sleep(lat.up);const at=Date.now();stamp(d,at);Object.assign(S.doc,d);r.commitAt=at;r.upTrue=at-t0;
      deliver(c);
      setTimeout(async()=>{const p=deliver(o);r.deliveredAt=Date.now();await p;},lat.down);
      await sleep(lat.ackd);r.ackTrue=Date.now()-t0;return true;});};
  return S;
};

const menuUp=(b)=>b.page.evaluate(()=>!!document.querySelector('[data-ct="menu-sheet"]'));
const openMenu=async(b)=>{if(await menuUp(b))return true;
  for(const tryIt of [()=>b.tapCt('home-menu',600),()=>b.tapText(/^☰$/,{wait:600}),()=>b.page.locator('[aria-label*="enu"]').first().click({timeout:3000})]){
    try{await tryIt();}catch(e){}await b.settle(400);if(await menuUp(b))return true;}
  return false;};
const closeMenu=async(b)=>{for(let i=0;i<3&&await menuUp(b);i++){const c=b.page.locator('[data-ct="menu-sheet"] button[aria-label*="lose"]').first();
    if(await c.count())await c.click({timeout:2000}).catch(()=>{});else await b.page.mouse.click(4,4);await b.settle(450);}return !(await menuUp(b));};
// The Layout readout row sits behind the menu's foot line and, on his phone, at the sheet's bottom edge (measured: its words at y 746.5 in
// a sheet ending at 751, so a tap on its centre can land on the backdrop and SHUT the menu). So the row is scrolled to the middle of the
// sheet's own scroller first and the tap goes to where it then is; whether the menu is still up is the caller's next assertion.
const toggle=async(b)=>{try{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-sheet"] [data-ct="menu-foot"]');if(e&&e.getAttribute('aria-expanded')==='false')e.click();});
  await b.settle(350);
  const pt=await b.page.evaluate(()=>{const sp=[...document.querySelectorAll('[data-ct="menu-sheet"] button')].find(x=>/^Layout readout\s/.test((x.innerText||'').trim()+' '));if(!sp)return null;
    sp.scrollIntoView({block:'center'});const r=sp.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,h:innerHeight};});
  if(!pt||pt.y<0||pt.y>pt.h){L.note('      toggle: the Layout readout row is not reachable '+JSON.stringify(pt));return false;}
  await b.settle(200);const p2=await b.page.evaluate(()=>{const sp=[...document.querySelectorAll('[data-ct="menu-sheet"] button')].find(x=>/^Layout readout\s/.test((x.innerText||'').trim()+' '));const r=sp.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});
  await b.page.mouse.click(p2.x,p2.y);await b.settle(500);return true;}catch(e){L.note('      toggle: '+String(e.message||e).slice(0,140));return false;}};
const read=(b)=>b.page.evaluate(()=>{const box=document.querySelector('[data-ct="od-readout"]');
  const blk=[...document.querySelectorAll('div')].some(d=>d.children.length===0&&/what THIS device computes/.test(d.textContent||''));
  if(!box)return {blk,box:false,rows:[],outside:document.querySelectorAll('[data-ct="od-row"]').length};
  const sheet=document.querySelector('[data-ct="menu-sheet"]');
  return {blk,box:true,inSheet:!!(sheet&&sheet.contains(box)),off:box.getAttribute('data-off'),rtt:box.getAttribute('data-rtt'),head:(box.firstElementChild.textContent||''),
    rows:[...box.querySelectorAll('[data-ct="od-row"]')].map(e=>({n:+e.getAttribute('data-n'),side:e.getAttribute('data-side'),ms:e.getAttribute('data-ms'),up:e.getAttribute('data-up'),text:e.textContent||''}))};});
const num=(s)=>(s===''||s==null)?null:+s;
const boardRect=async(b)=>{const r=await b.board();return r?[r.x,r.y,r.w,r.h].map(v=>Math.round(v*10)/10).join(','):null;};
const odInPage=(b)=>b.page.evaluate(()=>document.querySelectorAll('[data-ct="od-readout"],[data-ct="od-row"]').length);

const play=async(S,P,color,from,to,lat,n)=>{S.lat=lat;await P[color].move(from,to,200);
  for(let i=0;i<80;i++){const r=S.rec[n];if(r&&r.ackTrue!=null&&r.deliveredAt!=null)break;await sleep(100);}
  await sleep(350);return S.rec[n]||null;};

const arm=async(geo,full)=>{
  const S=mkServer();const P={};
  for(const c of ['w','b']){const b=await L.launch({geo,name:'on5-'+geo+'-'+c,store:{ct_pool:'3'}});await standIn(b.ctx,STUB,{color:c,skew:SKEW[c]});await S.attach(c,b.page);P[c]=b;
    await b.open('index.html?g=ABCDE');
    const ok=await b.page.waitForSelector('[data-ct="online-talk-open"]',{state:'attached',timeout:20000}).then(()=>true).catch(()=>false);   /* the sign of a joined game: Video call until ON8 (#557), which a stranger has not */
    L.say(ok,geo+' TC-ON5-00 DENOMINATOR the stand-in game was joined as '+(c==='w'?'White':'Black')+' (this page\'s clock is '+SKEW[c]/1000+'s off the server\'s)',{ok});}
  try{
    await sleep(800);
    // ── OFF: two moves with the switch off on both phones ──
    const r1=await play(S,P,'w','e2','e4',{up:60,ackd:60,down:150},1);
    const r2=await play(S,P,'b','e7','e5',{up:60,ackd:60,down:150},2);
    L.say(!!(r1&&r2&&S.doc.moves.length===2),geo+' TC-ON5-01 DENOMINATOR two moves were played and committed with the switch off: '+JSON.stringify(S.doc.moves),{r1,r2});
    L.say(!!(r1&&r2&&!r1.hadDbg&&!r2.hadDbg)&&!('dbg' in S.doc),geo+' TC-ON5-01 a move sent with the switch off carries no dbg field (push 1: '+(r1&&r1.hadDbg)+', push 2: '+(r2&&r2.hadDbg)+')');
    L.say(S.probes===0,geo+' TC-ON5-01 no clock probe is made with the switch off (probes: '+S.probes+')');
    const board0={w:await boardRect(P.w),b:await boardRect(P.b)};
    L.say(await odInPage(P.w)===0&&await odInPage(P.b)===0,geo+' TC-ON5-01 with the switch off nothing of the readout is in the page on either phone');
    for(const c of ['w','b']){const b=P[c];
      L.say(await openMenu(b),geo+' TC-ON5-01 PRECONDITION '+c+': the menu sheet opened over the online game');
      L.say(await toggle(b),geo+' TC-ON5-01 PRECONDITION '+c+': the Layout readout row was tapped');
      const r=await read(b);
      L.say(r.blk&&r.box&&r.inSheet,geo+' TC-ON5-01 DENOMINATOR '+c+': the readout block and its move-delay part are on screen inside the menu sheet',r);
      L.say(r.box&&r.rows.length===0,geo+' TC-ON5-01 '+c+': the two moves played while the switch was off left no row behind ('+r.rows.length+' rows)',r.rows);
      L.say(await closeMenu(b),geo+' TC-ON5-06 PRECONDITION '+c+': the menu sheet closed again');}
    await sleep(2600);   // the three connect probes (0, 0.9 and 1.8 seconds after the switch went on)
    L.say(S.probes>=2,geo+' TC-ON5-03 DENOMINATOR the clock probes ran once the switch was on (server saw '+S.probes+')');
    // ── ON: three moves, each with its own delays ──
    const plan=[[3,'w','g1','f3',{up:300,ackd:250,down:1400}],[4,'b','b8','c6',{up:200,ackd:150,down:700}],[5,'w','f1','c4',{up:150,ackd:100,down:2600}]];
    if(!full)plan.length=1;
    const recs={};for(const [n,c,f,t,lat] of plan)recs[n]=await play(S,P,c,f,t,lat,n);
    for(const c of ['w','b']){const b=P[c];const bd=await boardRect(b);
      L.say(bd!==null&&bd===board0[c],geo+' TC-ON5-06 '+c+': with the readout ON and the menu shut the board is where it was with it off ('+board0[c]+' -> '+bd+')');
      L.say(await odInPage(b)===0,geo+' TC-ON5-06 '+c+': with the menu shut no part of the readout is in the page');}
    const R={};for(const c of ['w','b']){L.say(await openMenu(P[c]),geo+' TC-ON5-02 PRECONDITION '+c+': the menu sheet opened to read the readout');R[c]=await read(P[c]);
      L.note('      '+c+' readout: '+JSON.stringify(R[c]));}
    for(const c of ['w','b']){const off=num(R[c].off);
      L.say(off!==null&&Math.abs(off-(-SKEW[c]))<=120,geo+' TC-ON5-03 '+c+': the offset the readout measured is this page\'s skew (server minus this clock: measured '+off+'ms, true '+(-SKEW[c])+'ms, round trip '+R[c].rtt+'ms)');}
    for(const [n,c] of plan){const o=c==='w'?'b':'w';const rec=recs[n];
      L.say(!!(rec&&rec.hadDbg&&rec.commitAt&&rec.deliveredAt),geo+' TC-ON5-02 DENOMINATOR move '+n+': the server committed it with a server time on it and delivered it to the other phone',rec);
      if(!rec)continue;
      const sent=R[c].rows.find(x=>x.n===n&&x.side==='sent'),got=R[o].rows.find(x=>x.n===n&&x.side==='got');
      const ack=sent?num(sent.ms):null,up=sent?num(sent.up):null,dl=got?num(got.ms):null;const truth=rec.deliveredAt-rec.commitAt;
      L.say(ack!==null,geo+' TC-ON5-02 move '+n+': the MOVER\'s row shows a time ('+(sent?sent.text:'no row')+')');
      L.say(dl!==null,geo+' TC-ON5-02 move '+n+': the RECEIVER\'s row shows a time ('+(got?got.text:'no row')+')');
      L.say(dl!==null&&Math.abs(dl-truth)<=TOL,geo+' TC-ON5-03 move '+n+': the receiver\'s delay is the server\'s own record of commit-to-delivery within '+TOL+'ms, across clocks '+(Math.abs(SKEW.w-SKEW.b)/1000)+'s apart (readout '+dl+'ms, server record '+truth+'ms, set '+rec.lat.down+'ms)');
      L.say(ack!==null&&Math.abs(ack-rec.ackTrue)<=TOL,geo+' TC-ON5-04 move '+n+': the mover\'s ack is the push\'s round trip as the server timed it within '+TOL+'ms (readout '+ack+'ms, server record '+rec.ackTrue+'ms)');
      L.say(up!==null&&Math.abs(up-rec.upTrue)<=TOL,geo+' TC-ON5-04 move '+n+': the mover\'s \'to server\' is the server\'s record of the way up within '+TOL+'ms (readout '+up+'ms, server record '+rec.upTrue+'ms)');}
    if(full){
      // ── a sender whose switch is off: Black replies with both on, then White switches off and moves ──
      for(const c of ['w','b'])await closeMenu(P[c]);
      await play(S,P,'b','g8','f6',{up:80,ackd:80,down:300},6);
      L.say(await openMenu(P.w)&&await toggle(P.w)&&await closeMenu(P.w),geo+' TC-ON5-05 PRECONDITION White switched its readout off');
      const r7=await play(S,P,'w','d2','d3',{up:80,ackd:80,down:500},7);
      L.say(!!(r7&&!r7.hadDbg&&r7.deliveredAt),geo+' TC-ON5-05 DENOMINATOR move 7 was sent with White\'s switch off (no dbg field) and delivered to Black',r7);
      L.say(await openMenu(P.b),geo+' TC-ON5-05 PRECONDITION Black\'s menu opened');const rb=await read(P.b);const g7=rb.rows.find(x=>x.n===7&&x.side==='got');
      L.say(!!g7&&num(g7.ms)===null&&/sender's readout is off/.test(g7.text),geo+' TC-ON5-05 Black\'s row for move 7 prints no number and says the sender\'s readout is off ('+(g7?g7.text:'no row')+')');
      const g6=rb.rows.find(x=>x.n===6&&x.side==='sent');L.say(!!g6&&num(g6.ms)!==null,geo+' TC-ON5-05 and Black\'s own move 6 still has its ack ('+(g6?g6.text:'no row')+')');
    }
  }finally{for(const c of ['w','b'])if(P[c])await P[c].close();}
};

L.run(async()=>{
  const only=process.env.CT_G426_GEO||'';
  if(!only||only==='kunal761')await arm('kunal761',true);
  if(!only||only==='se')await arm('se',false);
},'426-online-move-delay-readout');
