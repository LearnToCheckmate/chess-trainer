'use strict';
// GEOMETRY [batch 18 B10, PL16]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for every story; where the card stands and how it looks is gate 506's (the same card).
// INPUT SPACE: Quick match, then a game against the computer with two moves each, then the match - as White and as Black, with clocks, and one of days on a puzzle; the search left for
// Home; the computer's thinking left for Pass and Play and for the online game; a premove left behind for a puzzle, for a game against the computer, and one the reply makes impossible;
// Later, then a rematch. NEVER VISITS: a real network (the online game is a stand-in), two phones, a friend's game made while an opponent is looked for (no button leads there).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; the computer opponent is Pip, whose moves the app's own engine makes; no assertion reads an engine number.
// gates/regress/547-online-play-beside-another-game.js - AN ONLINE GAME AND ANOTHER GAME LEAVE EACH OTHER ALONE. TC-PL16-a..j, US-R361.
//
// WHY [batch 18 PL16; the close read of PZ18, 23 Dec 2026]: Quick match, a game against the computer while he waits, and when the match was found the computer game's board jumped to
// the start position; a move there was written over the game he had been playing. "Computer thinking..." stayed over the whole next game when he left before the reply. A premove set
// before he went to a puzzle waited, while his clock ran, until he came back. After Later, a rematch's first move came without a word.
//  TC-PL16-a PRECONDITION an opponent is looked for, and a game against the computer has two moves of each side;
//  TC-PL16-b the match is found: that game's board does not move, it is still kept, and the card says who he plays, on both sides;
//  TC-PL16-c Go to the game puts the online game up at its start, his side at the bottom, and it takes his move when it is his;
//  TC-PL16-d the game against the computer is there afterwards, whole, and goes on;
//  TC-PL16-e leaving the lobby while an opponent is looked for, he is told that the search goes on, and it does;
//  TC-PL16-f a match of days found while he is on a puzzle is told too, and the puzzle stays as it is;
//  TC-PL16-g the words "Computer thinking" are gone in the next game, by Home and Pass and Play, and by the card's Go to the game;
//  TC-PL16-h his premove is sent when the reply comes, on a puzzle and in a game against the computer, and that board is not touched; it is his move no longer, so no card comes;
//  TC-PL16-i a premove the reply has made impossible is not sent, and the card says it is his move;
//  TC-PL16-j after Later, a rematch has its own card; and zero app errors in every launch.
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const fs=require('fs');const L=require('../lib');const {standIn}=require('../drive/stand-in-account');const Z=require('../drive/puzzles');const P=require('../drive/play');const E=require('../engine-extract.js');const {tapName}=require('../drive/bubble');
// the page's own timers of 250 to 1300 ms held, so that he leaves while the computer thinks (gate 506's HOLD, the part used here)
// A WAIT LET GO CAN STILL BE STOPPED BY THE APP [B10, 24 Dec 2026]: end() starts each held wait again with the time it had, and keeps the number the app was given for it (live), so the app's own
// clearTimeout reaches it. It did not: a wait let go was one the app could no longer stop, and the computer's reply (300 ms, stopped by number when he leaves its game) was played over the online game.
const HOLD=()=>{const S=window.setTimeout.bind(window),C=window.clearTimeout.bind(window),q=[],live=new Map();let n=0;const W=window.__w={on:false,held:()=>q.length,end(){W.on=false;for(const x of q.splice(0))live.set(x.id,S(()=>{live.delete(x.id);x.f();},x.ms));}};
  window.setTimeout=(f,ms,...a)=>{if(W.on&&typeof f==='function'&&ms>=250&&ms<=1300){const id=-(++n);q.push({id,ms,f:()=>f(...a)});return id;}return S(f,ms,...a);};window.clearTimeout=(id)=>{const i=q.findIndex(x=>x.id===id);if(i>=0)q.splice(i,1);else if(live.has(id)){C(live.get(id));live.delete(id);}else C(id);};};
// the online game, by a stand-in: o.live with clocks (or of days), o.color his side. __vc.push is what the server sends next, __vc.sent what the app sent
const STUB=(o)=>{const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Them'},col=o.color||'w';const doc={id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:o.live?{init:600,inc:0,label:'10 min'}:{kind:'corr',days:3,label:'3 days'},moveAt:Date.now(),w:col==='w'?me:them,b:col==='w'?them:me};if(o.live)doc.clk={w:600000,b:600000};
  const watch=[];const V=window.__vc={doc,mm:null,ended:0,sent:[],push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:col}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{V.sent.push(JSON.parse(JSON.stringify(d)));setTimeout(()=>V.push(d),20);return true;},mmFind:async(tc,cb)=>{V.mm=cb;return true;},mmCancel(){V.ended++;V.mm=null;},gameLeave(){watch.length=0;}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// ---- boards, read off their pictures (as in gate 506)
const cells=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const fens=(l)=>{let g=E.initGame();for(const x of l)g=E.makeMove(g,E.findMoveBySAN(g,x));return E.toFEN(g);};
const START=fens([]);
const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n');const PZ=(()=>{const i=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j=src.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));try{return Function(src.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){return [];}})();
const TR=(()=>{const p=PZ.find(x=>x.id==='g0'), /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */g=E.fromFEN(p.fen),m=E.findMoveBySAN(g,p.sol[0]),a=E.makeMove(g,m),r=p.reply&&p.reply[0]?E.makeMove(a,E.findMoveBySAN(a,p.reply[0])):a;return {st:E.toFEN(g),mv:[E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc)],next:E.toFEN(r)};})();
const PICS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return i?i.getAttribute('src'):'';});};
const KEY={};
const flip=async(b)=>{const d=await b.board();return !!(d&&d.flip);};
const pics=async(b)=>{const p=await b.page.evaluate(PICS);if(!p||p.length!==64)return null;return (await flip(b))?p.slice().reverse():p;};
const seen=async(b)=>{const p=await pics(b);return p?p.map(x=>x?(KEY[x]||'?'):'').join(','):null;};
const isAt=async(b,fen)=>{const p=await seen(b);if(p===null)return 'no board on screen';const a=p.split(','),w=cells(fen);const d=a.map((h,k)=>h===w[k]?null:'abcdefgh'[k%8]+(8-Math.floor(k/8))+':'+(h||'-')+' for '+(w[k]||'-')).filter(Boolean);return d.length?d.slice(0,6).join(' ')+(d.length>6?' and '+(d.length-6)+' more':''):null;};
const until=async(b,f,ms)=>{const t0=Date.now();let r=await f();while(!r&&Date.now()-t0<(ms||4000)){await b.page.waitForTimeout(80);r=await f();}return r;};
const tap=async(b,name)=>{if(!await tapName(b,name))throw new Error('no button named '+name);};
const card=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="online-call"]');if(!e)return null;return {t:(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim(),b:[...e.querySelectorAll('button')].map(x=>(x.innerText||x.textContent||'').trim())};});
const body=(b)=>b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));
const kept=(b)=>b.page.evaluate(()=>{const k=JSON.parse(localStorage.getItem('ct_keptgame')||'null');return k?{opp:k.opp,mv:(k.mv||[]).slice()}:null;});
const come=async(b,d)=>{await b.page.evaluate((x)=>window.__vc.push(Object.assign({moveAt:Date.now()},x)),d);await b.settle(500);};
const sent=(b)=>b.page.evaluate(()=>window.__vc.sent.map(x=>x.moves?x.moves.join(' '):'-'));
const okCard=(c,re)=>!!c&&re.test(c.t)&&c.b.join('|')==='Go to the game|Later';
L.run(async()=>{const ONLY=process.env.CT_G547_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G547_ONLY=match-w,match-b,days,think,pre,rematch runs some blocks (never the graded run)
  const start=async(name,o,store)=>{const b=await L.launch({geo:'kunal761',name:'g547-'+name,store:Object.assign({ct_pool:'3',ct_bril_reset_v1:'1'},store||{})});await b.page.addInitScript(HOLD);await standIn(b.page,STUB,o);return b;};
  const run=async(name,o,f,url)=>{const b=await start(name,o);const r={};try{await b.open(url);await b.settle(500);await f(b,r);}catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,200);}return [b,r];};
  const done=async(b,name)=>{L.say(b.errs.length===0&&!/Something went wrong/.test(await body(b).catch(()=>'')),'kunal761: TC-PL16-j zero app errors, '+name,b.errs.slice(0,3));await b.close();};
  const why=(r)=>r.err?' ('+r.err+')':'';const LINK='index.html?g=ABCDE';
  const train=async(b)=>{await b.home();await b.tile('Puzzles');await b.settle(400);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,500);await Z.toPz(b,'g0');const d=await isAt(b,TR.st);if(d)throw new Error('the training puzzle is not up: '+d);};
  const goOn=async(b)=>{await b.move(TR.mv[0],TR.mv[1],200);return !!(await until(b,async()=>(await isAt(b,TR.next))===null,2500));};
  const cpu=async(b,n)=>{await P.states['cpu-m0'](b);const mine=[['d2','d4'],['g1','f3']];for(let i=0;i<n;i++){const k=await kept(b);const was=k?k.mv.length:0;await b.move(mine[i][0],mine[i][1],0);if(!await until(b,async()=>{const q=await kept(b);return q&&q.mv.length>=(i+1)*2&&q.mv.length!==was;},25000))throw new Error('the computer did not answer move '+(i+1));}await b.settle(300);};
  const search=async(b)=>{await P.states['online-continue'](b);await b.settle(500);await Z.tapBtn(b,/^\u26a1 Quick match/u,300);if(!await b.page.evaluate(()=>!!window.__vc.mm))throw new Error('no opponent is looked for');};
  const found=async(b,color)=>{await b.page.evaluate((c)=>window.__vc.mm({id:'g1',color:c}),color);await b.settle(700);};
  {const b=await start('pieces',{});try{await b.open();await P.states['pp-m0'](b);const p=await pics(b);if(p)cells(START).forEach((x,k)=>{if(x&&p[k])KEY[p[k]]=x;});}catch(e){L.note('the pieces: '+String(e&&e.message||e).slice(0,160));}await b.close();}
  L.say(new Set(Object.values(KEY)).size===12,'kunal761: TC-PL16-a DENOMINATOR the twelve pieces\' pictures are known, read off the start position ('+Object.values(KEY).sort().join('')+')');
  for(const c of ['w','b']){if(!on('match-'+c))continue;const T='kunal761: TC-PL16-',W=c==='w'?'White':'Black';
    const [b,r]=await run('match-'+c,{live:true,color:c},async(b,r)=>{await search(b);await b.home();await b.settle(300);r.word=/Still looking for an opponent\./.test(await body(b));r.ended=await b.page.evaluate(()=>window.__vc.ended);await cpu(b,2);r.k0=await kept(b);r.p0=await seen(b);r.on=await b.page.evaluate(()=>!!window.__vc.mm);
      await found(b,c);r.p1=await seen(b);r.k1=await kept(b);r.card=await card(b);await b.shot('547-match-as-'+(c==='w'?'white':'black')+'-in-another-game');
      await Z.tapBtn(b,/^Go to the game$/,700);r.at=await isAt(b,START);r.flip=await flip(b);if(c==='w'){await b.move('e2','e4',400);}else{await come(b,{moves:['e4']});await b.move('e7','e5',400);}r.sent=await sent(b);r.k2=await kept(b);
      await b.home();await b.settle(300);r.home=/Your game|Continue|In progress/i.test(await body(b));const row=b.page.locator('[data-ct^="home-kept"]').first();if(await row.count()===0)throw new Error('Home does not offer the kept game');await row.click();await b.settle(700);r.p3=await seen(b);await b.move('b1','c3',0);r.k3=await until(b,async()=>{const k=await kept(b);return k&&k.mv.length>=6?k:null;},25000);});
    const same=(k)=>!!k&&!!r.k0&&k.opp==='computer'&&k.mv.slice(0,4).join()===r.k0.mv.slice(0,4).join();
    L.say(!!r.k0&&r.k0.mv.length===4&&r.on,T+'a PRECONDITION '+W+': an opponent is looked for, and the game against the computer has two moves of each side ('+(r.k0&&r.k0.mv.join(' '))+')'+why(r),{k0:r.k0,on:r.on});
    L.say(r.word===true&&r.ended===0,T+'e '+W+': he leaves for Home, is told that the search goes on, and it does',{word:r.word,ended:r.ended});
    L.say(!!r.p0&&r.p1===r.p0&&same(r.k1)&&r.k1.mv.length===4,T+'b '+W+': the match is found: the game against the computer '+(r.p1===r.p0?'stays on its board':'is GONE from its board')+' and is kept',{k1:r.k1});
    L.say(okCard(r.card,c==='w'?/^Match found You have White against Them\. Your clock is running\./:/^Match found You have Black against Them\. They move first\./),T+'b '+W+': and he is told'+(r.card?': "'+r.card.t+'"':' - NOT: no card')+why(r),r.card);
    L.say(!r.err&&r.at===null&&r.flip===(c==='b')&&!!r.sent&&r.sent.join('|')===(c==='w'?'e4':'e4 e5'),T+'c '+W+': Go to the game: it is at its start, '+W+' at the bottom, and it takes his move'+(r.at?' - NOT: '+r.at:''),{flip:r.flip,sent:r.sent});
    L.say(!r.err&&same(r.k2)&&r.k2.mv.length===4&&r.p3===r.p0&&same(r.k3),T+'d '+W+': the game against the computer is there afterwards as it was, and goes on'+why(r),{k2:r.k2,k3:r.k3});
    await done(b,'a match as '+W);}
  if(on('days')){const T='kunal761: TC-PL16-f a match of days, found while he is on a puzzle: ';const [b,r]=await run('days',{color:'b'},async(b,r)=>{await search(b);await train(b);await found(b,'b');r.pz=await isAt(b,TR.st);r.card=await card(b);await Z.tapBtn(b,/^Later$/,300);r.gone=await card(b);r.mv=await goOn(b);});
    L.say(!r.err&&okCard(r.card,/^Match found You have Black against Them\. They move first\./),T+(r.card?'"'+r.card.t+'"':'NO CARD')+why(r),r.card);L.say(!r.err&&r.pz===null&&!r.gone&&r.mv,T+'the puzzle '+(r.pz?'is WRONG: '+r.pz:'stays as it is')+'; Later puts the card away, and the puzzle\'s next move is played',r);await done(b,'a match of days');}
  if(on('think')){const T='kunal761: TC-PL16-g left while the computer thinks, ';const say=(b)=>b.page.evaluate(()=>/thinking\u2026/.test(document.body.innerText||''));   // 'Computer thinking...', or the opening's name and 'thinking...'
    {const [b,r]=await run('think-pp',{},async(b,r)=>{await P.states['cpu-m0'](b);await b.page.evaluate(()=>{window.__w.on=true;});await b.move('d2','d4',150);r.t0=await say(b);await b.home();await b.page.evaluate(()=>window.__w.end());await P.states['pp-m0'](b);r.t1=await say(b);await b.move('e2','e4',900);r.t2=await say(b);r.at=await isAt(b,fens(['e4']));});
      L.say(!r.err&&r.t0===true&&r.t1===false&&r.t2===false&&r.at===null,T+'for Pass and Play: the words '+(r.t1||r.t2?'STAND OVER THE NEXT GAME':'are gone, and that game takes its move')+why(r),r);await done(b,'the computer left for Pass and Play');}
    {const [b,r]=await run('think-online',{live:true},async(b,r)=>{await b.move('e2','e4',400);await P.states['cpu-m0'](b);await b.page.evaluate(()=>{window.__w.on=true;});await b.move('d2','d4',150);r.t0=await say(b);await come(b,{moves:['e4','e5']});r.held=await b.page.evaluate(()=>window.__w.held());await Z.tapBtn(b,/^Go to the game$/,300);/* he leaves WHILE the reply waits (as by Home above): the waits are let go after the tap */await b.page.evaluate(()=>window.__w.end());await b.settle(1500);r.t1=await say(b);r.at=await isAt(b,fens(['e4','e5']));},LINK);
      L.say(!r.err&&r.t0===true&&r.held>0&&r.t1===false&&r.at===null,T+'for the online game: the words '+(r.t1?'STAND OVER IT':'are gone')+(r.at?', and the online game\'s board is WRONG: '+r.at:', and its board is the online game\'s')+' ('+r.held+' waits were held when he left)'+why(r),r);await done(b,'the computer left for the online game');}}
  if(on('pre')){const T='kunal761: TC-PL16-';
    {const [b,r]=await run('pre-pz',{live:true},async(b,r)=>{await b.move('e2','e4',400);await b.move('g1','f3',200);r.s0=await sent(b);await train(b);await come(b,{moves:['e4','e5']});r.s1=await until(b,async()=>{const s=await sent(b);return s.length>1?s:null;},1500)||await sent(b);r.pz=await isAt(b,TR.st);await b.settle(500);r.card=await card(b);r.mv=await goOn(b);},LINK);
      L.say(!r.err&&!!r.s0&&r.s0.join('|')==='e4'&&!!r.s1&&r.s1.join('|')==='e4|e4 e5 Nf3',T+'h his premove 2.Nf3 is '+(r.s1&&r.s1.length>1?'sent':'NOT SENT')+' when 1...e5 comes, while he is on a puzzle'+why(r),r);
      L.say(!r.err&&r.pz===null&&r.mv&&!r.card,T+'h the puzzle '+(r.pz?'is WRONG: '+r.pz:'stays as it is and takes its next move')+', and no card comes: it is their move'+(r.card?' - NOT: "'+r.card.t+'"':''),r);await done(b,'a premove left for a puzzle');}
    {const [b,r]=await run('pre-cpu',{live:true},async(b,r)=>{await b.move('e2','e4',400);await b.move('g1','f3',200);await cpu(b,1);r.p0=await seen(b);await come(b,{moves:['e4','e5']});r.s1=await until(b,async()=>{const s=await sent(b);return s.length>1?s:null;},1500)||await sent(b);await b.settle(500);r.p1=await seen(b);r.k=await kept(b);},LINK);
      L.say(!r.err&&!!r.s1&&r.s1.join('|')==='e4|e4 e5 Nf3'&&!!r.p0&&r.p1===r.p0&&!!r.k&&r.k.mv.length===2,T+'h and it is '+(r.s1&&r.s1.length>1?'sent':'NOT SENT')+' while he is in a game against the computer, whose board stays as it is'+why(r),r);await done(b,'a premove left for another game');}
    {const [b,r]=await run('pre-bad',{live:true},async(b,r)=>{await b.move('e2','e4',400);await b.move('e4','d5',200);await train(b);await come(b,{moves:['e4','e5']});await b.settle(600);r.s1=await sent(b);r.card=await card(b);},LINK);
      L.say(!r.err&&!!r.s1&&r.s1.join('|')==='e4'&&okCard(r.card,/^Your move in the online game Them played e5\. Your clock is running\./),T+'i his premove 2.exd5 is impossible after 1...e5: it is not sent, and he is told'+(r.card?': "'+r.card.t+'"':' - NOT: no card')+why(r),r);await done(b,'a premove that cannot be played');}}
  if(on('rematch')){const T='kunal761: TC-PL16-j ';const [b,r]=await run('rematch',{live:true},async(b,r)=>{await train(b);await b.settle(400);r.c0=await card(b);await Z.tapBtn(b,/^Later$/,300);r.gone=await card(b);await come(b,{result:'1-0',status:'over',endBy:'resign',resignedBy:'b'});r.over=await card(b);await come(b,{moves:[],result:null,status:'active',endBy:null,resignedBy:null,rematches:1,clk:{w:600000,b:600000}});r.c1=await card(b);},LINK);
    L.say(!r.err&&okCard(r.c0,/The game with Them has started\. Your clock is running\./)&&!r.gone&&!r.over,T+'PRECONDITION it is his move, he taps Later, and that game ends'+why(r),r);
    L.say(!r.err&&okCard(r.c1,/The game with Them has started\. Your clock is running\./),T+'the rematch has its own card'+(r.c1?': "'+r.c1.t+'"':' - NOT: no card'),r.c1);await done(b,'a rematch');}
},'547');
