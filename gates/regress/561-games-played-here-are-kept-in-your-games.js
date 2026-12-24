'use strict';
// GEOMETRY [batch 18 B10, RV79]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for the three stories and for a list that holds an account's games too; the card of a game
// played here also at the narrowest named phone (se, 320x568) and his phone sideways (w812h375).
// INPUT SPACE: a game against the computer (Pip) of five moves a side that he resigns - his moves chosen legal for the position as it stands, the computer's its own; a game on one
// device ended by mate in fourteen half moves; an online game from its record (a stand-in for the cloud: ten half moves, then the other side resigns), the same record delivered again,
// and again after its row was removed; in node: nine half moves, a game with no result, a text that cannot be read, 31 games beside 201 pasted ones, an online record's text, a pasted
// copy of a game played here, and 30 long games for the store's size. NEVER VISITS: a real network or a second phone, a signed-in account's Sign out sheet (its words for these games
// are read by no line here), a game that ends on time, a coach game, a phone whose storage is full (pasteSave's own loop, gate 528).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so a review runs on the pooled Stockfish path; the computer opponent is Pip, whose moves the app's own engine makes; what
// is read of an engine is only how many positions a kept review asked of it, and that a card shows the counts its own review shows.
// gates/regress/561-games-played-here-are-kept-in-your-games.js - THE GAMES HE PLAYS HERE ARE KEPT IN YOUR GAMES. TC-RV79-a..q, US-R376.
//
// WHY [batch 18 RV79; jobs/games-played-here-are-kept-in-reviews-list-2026-12-23, the second app audit's lead B4-lead-1, 23 Dec 2026]: a game played here against the computer or on
// one device was not kept. After Back to games the list had no row for it, Play opened a new game, and there was no way back to its review, though a pasted game (RV57) is kept.
//  TC-RV79-a (node) the row of a finished game: ten half moves or more, with its names, its result, his side and the day it ended; none for nine half moves, for a game with no result
//            and for a text that cannot be read;
//  TC-RV79-b (node) the list keeps the newest 30 played here and 200 pasted, each kind to its own number: the 31st played pushes out the oldest played and no pasted one;
//  TC-RV79-c (node) an online game's text from its record: both names, the ratings, the result and how it ended (a draw on time says whose clock ran out); seen again it is the row it has; its text pasted is that row still;
//  TC-RV79-d (node) THE STORE'S SIZE, read on the record: 30 games of 200 half moves in ct_pasted;
//  TC-RV79-q (node) ONE GAME IS ONE ROW beside RV72: the row a stopped review made of a game still going on gives way to the finished game's; one of another line or against another
//            player stays; stopped at the last move it is the same row; and such a row takes no place of the 30;
//  TC-RV79-e a game against the computer, resigned after five moves a side: it is one row at once, played here, with Pip's name, his side and the result;
//  TC-RV79-f Review from the game's last screen is that row's review (its key, You on his side), and after Back to games the card says Played here, names Pip, says LOST, the day,
//            and carries the review's own counts;
//  TC-RV79-g after a restart the card is there word for word, and again a day later (the clock moved on by 25 hours); a tap opens the stored review: the same accuracies, not one
//            position of the game searched again;
//  TC-RV79-h the bin asks on the card, which keeps its height; Remove takes the card away, and it stays away after a restart;
//  TC-RV79-i a game on one device ended by mate: one row, both names and the bare result, and its review is opened from White's side as from its own last screen;
//  TC-RV79-j an online game that ends: one row from its record, the other side's name, WON; the same record again (a word of chat) is no second row;
//  TC-RV79-k its row removed, the next word of chat does not bring it back; TC-AC16p (batch 18, B2, jobs/his-pasted-games-are-kept-in-the-account-2026-12-23) nor does the record read again after
//            the app was closed: the mark of what he took off is the account's, so it holds on his other phone too;
//  TC-RV79-l (kunal761, se, w812h375) the card's words are whole, 12 points or more; the bin and the depth button 44 by 44 or more, clear of each other, a tap on each lands on it;
//  TC-RV79-m (a list with an account's games) each game stands once: one played against a player an account's game also names is its own card, and one that the account's list holds
//            itself (the same names and moves) is the account's card and no second one;
//  TC-RV79-n Filter has a Played here chip beside Pasted and the account's, and the name box finds them by the words;
//  TC-RV79-o a won, a drawn and a lost game played here answer to the Won, Draw and Lost chips as his account's games do;
//  TC-RV79-p zero app errors in every launch.
// CONTROL-RECORD: 60d99f97 2026-12-24 total=5 red=2 scope=trial:9c96fc7e7148 how=RV79 (#557), the node block (CT_G561_ONLY=node, no browser) on this tree with the break rv79-the-31st-pushes-out-a-pasted-game of the pairs file: lines b and q red, a, c and d green. No browser block has been run on a broken tree yet.
const L=require('../lib');const R=require('../drive/review');const P=require('../drive/play');const E=require('../engine-extract.js');
const U=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo||'');
const text=(w,b,r,mv,more)=>'[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+r+'"]\n'+(more||'')+'\n'+mv+(r==='*'?'':' '+r);
const TEN='1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6',TEN_SAN=['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d3','d6'];
const MATE14=[['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','c4'],['c6','d4'],['f3','e5'],['d8','g5'],['e5','f7'],['g5','g2'],['h1','f1'],['g2','e4'],['c4','e2'],['d4','f3']];   // 7...Nf3 mate
const today=()=>{const d=new Date();return d.getFullYear()+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+String(d.getDate()).padStart(2,'0');};const DAY0=today();const isToday=(d)=>d===DAY0||d===today();   // the day a game ended: this run's day (either one, should midnight pass in it)
// the three line cards' engine apart from the review's (gate 448's recorder, seat B6's mend of 24 Dec)
function recordPos(){try{const RW=window.Worker;if(!RW||window.__ctPos)return;window.__ctPos=[];let n=0;const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const id=++n;let lines=0;const pm=w.postMessage.bind(w);
  w.postMessage=function(m){try{const t=String(m),v=/^setoption name MultiPV value (\d+)/.exec(t),x=/^position fen (\S+)/.exec(t);if(v)lines=+v[1];if(x)window.__ctPos.push({b:x[1],w:id,lines});}catch(e){}return pm.apply(null,arguments);};return w;};W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
// every card in the list, as it is drawn
const cards=(b)=>b.page.evaluate(()=>{const T=(e)=>e?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():null;const box=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:r.left,t:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height};};
  const whole=(e)=>!e||(e.scrollWidth<=e.clientWidth+1);
  return [...document.querySelectorAll('[data-ct="game-row"]')].filter(c=>c.getBoundingClientRect().height>0).map(c=>{const q=(s)=>c.querySelector('[data-ct="'+s+'"]');const small=[],clip=[];
    for(const e of c.querySelectorAll('span,button'))if([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&e.getBoundingClientRect().width>0){const f=parseFloat(getComputedStyle(e).fontSize);if(f<12)small.push(T(e)+' '+f);if(!whole(e)&&getComputedStyle(e).overflowX!=='visible')clip.push(T(e));}
    const n=(s)=>{const e=q('gstat-'+s);return e?(e.getAttribute('data-known')==='1'?+(/(\d+)$/.exec(T(e))||[])[1]:null):undefined;};const col=q('game-color');
    return {names:T(q('game-opp')),src:T(q('game-src')),res:T(q('game-badge')),date:T(q('game-date')),side:col?col.getAttribute('data-color'):null,counts:{bril:n('bril'),best:n('best'),great:n('great'),blun:n('blun')},text:T(c),box:box(c),ask:T(q('game-ask')),
      bin:box(q('game-remove')),binName:q('game-remove')?q('game-remove').getAttribute('aria-label'):null,depth:box(q('game-depth')),keep:box(q('game-keep')),yes:box(q('game-remove-yes')),small,clip};});});
const rows=(b)=>b.page.evaluate(()=>{try{return (JSON.parse(localStorage.getItem('ct_pasted')||'[]')||[]).map(r=>({id:r.id,here:r.here||null,uc:r.uc||null,white:r.white,black:r.black,res:r.res,day:r.day,n:String(r.mv||'').split(' ').filter(Boolean).length,st:r.st||null}));}catch(e){return null;}});
const review=(b)=>b.page.evaluate(()=>{const rv=window.__ctReview;const T=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};if(!rv)return null;
  const pos=(rv.positions||[]).map(p=>{const o=[];for(let r=0;r<8;r++){let row='',e=0;for(let k=0;k<8;k++){const x=p.board[r][k];if(x){if(e){row+=e;e=0;}row+=x.c==='w'?x.t.toUpperCase():x.t;}else e++;}if(e)row+=e;o.push(row);}return o.join('/');});
  const asked=(window.__ctPos||[]).map(x=>({i:pos.indexOf(x.b),cards:x.lines===3}));const uc=rv.summary&&rv.summary.userColor||null;const mine=(k)=>uc?((rv.summary[uc].counts||{})[k]||0):null;
  return {plies:rv.plies.length,acc:[rv.summary.w.accuracy,rv.summary.b.accuracy],path:rv.engine&&rv.engine.path,players:T('[data-ct="sum-players"]'),key:rv.meta&&rv.meta.key||null,uc,mine:{bril:mine('Brilliant'),blun:mine('Blunder')},
    you:/\bYou\b|\bYOU\b/.test(T('[data-ct="rev-summary"]')||''),searched:asked.filter(x=>!x.cards&&x.i>=0).length};});
const toSummary=(b,ms)=>b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:ms||180000}).then(()=>b.settle(900));
const back=async(b)=>{await b.tapCt('rev-summary-back');await b.page.locator('[data-ct="add-games-toggle"],textarea').first().waitFor({state:'visible',timeout:20000});await b.settle(700);};
const list=async(b)=>{await b.home();await b.tile('Review');await b.settle(900);};
const reload=async(b)=>{await b.page.reload();await b.settle(2600);await list(b);};
const hit=(b,ct,i)=>b.page.evaluate(([ct,i])=>{const c=[...document.querySelectorAll('[data-ct="game-row"]')].filter(x=>x.getBoundingClientRect().height>0)[i];const e=c&&c.querySelector('[data-ct="'+ct+'"]');if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();
  const at=(x,y)=>{const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};return {w:r.width,h:r.height,centre:at(r.left+r.width/2,r.top+r.height/2),corners:[at(r.left+3,r.top+3),at(r.right-3,r.top+3),at(r.left+3,r.bottom-3),at(r.right-3,r.bottom-3)]};},[ct,i||0]);
const tapOn=async(b,ct,i)=>{const e=b.page.locator('[data-ct="game-row"]').nth(i||0).locator('[data-ct="'+ct+'"]');if(await e.count()===0)return false;await e.scrollIntoViewIfNeeded();await e.click({timeout:5000});await b.settle(350);return true;};
const apart=(p,q)=>!!p&&!!q&&(p.r<=q.l+.5||q.r<=p.l+.5||p.b<=q.t+.5||q.b<=p.t+.5);
const big=(x)=>!!x&&x.w>=43.5&&x.h>=43.5&&x.centre&&x.corners.every(Boolean);
const kept=(b)=>b.page.evaluate(()=>{const k=JSON.parse(localStorage.getItem('ct_keptgame')||'null');return k?{opp:k.opp,mv:(k.mv||[]).slice()}:null;});
const until=async(b,f,ms)=>{const t0=Date.now();let r=await f();while(!r&&Date.now()-t0<(ms||4000)){await b.page.waitForTimeout(100);r=await f();}return r;};
// the online game, by a stand-in for the cloud (gate 547's): __vc.push is what the server sends next
const STUB=(o)=>{const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Them'},col=o.color||'w';const doc={id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:{init:600,inc:0,label:'10 min'},moveAt:Date.now(),clk:{w:600000,b:600000},w:Object.assign({rating:1200},col==='w'?me:them),b:Object.assign({rating:1250},col==='w'?them:me)};
  const watch=[];const V=window.__vc={doc,sent:[],push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:col}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{V.sent.push(JSON.parse(JSON.stringify(d)));setTimeout(()=>V.push(d),20);return true;},mmFind:async()=>true,mmCancel(){},gameLeave(){watch.length=0;},
    /* AC16 (batch 18, B2): the account keeps what it is sent, over an opening too: an account whose document was there and is not any more is a deleted one, and the app then clears the phone at the next sign-in */
    load:async()=>{try{return JSON.parse(sessionStorage.getItem('g561doc'));}catch(e){return null;}},save:async(d)=>{try{const o=JSON.parse(sessionStorage.getItem('g561doc'))||{};for(const k of Object.keys(d||{}))o[k]=k==='ctProgress'?Object.assign({},o.ctProgress||{},d.ctProgress):d[k];sessionStorage.setItem('g561doc',JSON.stringify(o));}catch(e){}}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const come=async(b,d)=>{await b.page.evaluate((x)=>window.__vc.push(Object.assign({moveAt:Date.now()},x)),d);await b.settle(500);};
// one account's games (chess.com, never fetched: the site is refused)
const acctGame=(k,w,bl,t,mv,res)=>({src:'cc',acct:'anna',pgn:'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+bl+'"]\n[Result "'+(res||'1-0')+'"]\n\n'+mv+' '+(res||'1-0'),white:w,black:bl,wr:(res||'1-0')==='1-0'?'win':'resigned',tc:'blitz',date:t});
L.run(async()=>{const ONLY=process.env.CT_G561_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G561_ONLY=node,cpu,pp,online,card,beside runs some blocks (controls; never the graded run)
  const start=async(geo,name,store,stub)=>{const b=await L.launch({geo,name:'g561-'+name,store:Object.assign({ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1'},store||{})});await b.page.addInitScript(recordPos);
    await b.page.addInitScript(()=>{try{const n=Date.now.bind(Date);Date.now=()=>n()+(+localStorage.getItem('g561_skew')||0);}catch(e){}});/* the clock, moved on by localStorage g561_skew: a day later is one write */if(stub)await b.page.addInitScript(STUB,stub);return b;};
  const errs=async(b,T,name)=>{L.say(b.errs.length===0,T+'p zero app errors, '+name,b.errs.slice(0,3));await b.close();};
  // ---- in node, on the app's own functions ----
  if(on('node')){const T='node: TC-RV79-',T0=1798000000000;
    const r10=E.hereRow(text('You','Pip','0-1',TEN),'c','w',Date.now()),r9=E.hereRow(text('You','Pip','0-1','1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3'),'c','w'),rOpen=E.hereRow(text('You','Pip','*',TEN),'c','w'),rBad=E.hereRow(text('You','Pip','1-0','1. e4 e5 2. Zz9 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6'),'c','w');
    L.say(!!r10&&r10.src==='pg'&&r10.here==='c'&&r10.uc==='w'&&r10.res==='0-1'&&r10.white==='You'&&r10.black==='Pip'&&isToday(r10.day)&&r10.mv===TEN_SAN.join(' ')&&r9===null&&rOpen===null&&rBad===null,
      T+'a ten half moves with a result are a row (played here, his side, '+(r10&&r10.res)+', the day '+(r10&&r10.day)+'); nine half moves, no result, and a text that cannot be read are none ('+[r9,rOpen,rBad].map(x=>x===null?'none':'A ROW').join(', ')+')',r10&&{id:r10.id,here:r10.here,uc:r10.uc,res:r10.res,day:r10.day});
    // 31 played and 201 pasted, the newest first
    const mk=(i,here)=>({src:'pg',id:(here?'h':'p')+i,pgn:'x',white:'A',black:'B',at:T0-i*2-(here?0:1),mv:'e4',...(here?{here:'c',uc:'w'}:{})});const all=[];for(let i=0;i<201;i++){if(i<31)all.push(mk(i,true));all.push(mk(i,false));}
    const cap=E.pasteCap(all),kh=cap.keep.filter(r=>r.here),kp=cap.keep.filter(r=>!r.here);
    L.say(kh.length===E.HERE_MAX&&E.HERE_MAX===30&&kp.length===200&&!kh.some(r=>r.id==='h30')&&kh.some(r=>r.id==='h29')&&cap.out.length===1&&cap.out[0].id==='p200',T+'b of 31 played and 201 pasted the list keeps '+kh.length+' and '+kp.length+': the oldest played is gone, no pasted one for it, and the one pasted game that found no room is named ('+cap.out.map(r=>r.id).join()+')',{keep:cap.keep.length,out:cap.out.map(r=>r.id)});
    const og={id:'g1',w:{name:'Me',rating:1200},b:{name:'Them',rating:1250},moves:TEN_SAN,result:'1-0',status:'over',endBy:'resign',resignedBy:'b'},ot=E.onlinePgn(og),orow=E.hereRow(ot,'o','w',T0);
    const again=E.pasteAdd([orow],E.hereRow(ot,'o','w',T0+5)),st=E.pgnStart(ot),res=E.loadSANs(E.parsePGN(ot),st.game),pasted=E.pasteRow(ot,E.parsePGNHeaders(ot),res,'',null,T0+9),both=E.pasteAdd([orow],pasted);
    const flag=(k)=>(/\[CTEnded "([^"]*)"\]/.exec(E.onlinePgn({...og,result:'1/2-1/2',endBy:'time',clk:k}))||[])[1];   // PL11: a draw on time, and whose clock it was
    L.say(/\[White "Me"\]\n\[Black "Them"\]\n\[WhiteElo "1200"\]\n\[BlackElo "1250"\]\n\[Result "1-0"\]\n\[CTEnded "Them resigned"\]\n\n1\. e4 e5 .* 5\. d3 d6 1-0$/.test(ot)&&!!orow&&orow.here==='o'&&orow.white==='Me'&&orow.black==='Them'&&again.length===1&&again[0].id===orow.id&&both.length===1&&both[0].here==='o'&&both[0].day===orow.day&&both[0].id===orow.id
        &&/^Draw: Them ran out of time, but Me had /.test(flag({w:9000,b:0})||'')&&/^Draw: Me ran out of time, but Them had /.test(flag({w:0,b:9000})||''),
      T+'c an online record gives its own text (both names, both ratings, 1-0, "Them resigned"); seen again it is the row it has ('+again.length+'), and its text pasted is that row still, played here, with its day ('+both.length+', '+(both[0]&&both[0].here)+', '+(both[0]&&both[0].day)+'); a draw on time says whose ("'+flag({w:9000,b:0})+'")',{text:ot.split('\n').slice(0,6)});
    // 30 long games: 200 half moves each, played out by the app's own move code
    const long=[];let rnd=12345;const nx=()=>{rnd=(rnd*1103515245+12345)&0x7fffffff;return rnd;};
    for(let g=0;g<30;g++){let pos=E.initGame();const sans=[];while(sans.length<200){const lg=E.getLegal(pos);if(!lg.length)break;const m=lg[nx()%lg.length];sans.push(E.toSAN(pos,m,E.applyMove(pos.board,m)));pos=E.makeMove(pos,m);}
      const r=E.hereRow(text('You','Pip','1/2-1/2',E.pgnMovesFrom(sans,null,null).text),'c',g%2?'b':'w',T0+g);if(r)long.push(r);}
    const size=JSON.stringify(E.pasteCap(long).keep).length,plies=long.reduce((a,r)=>a+r.mv.split(' ').length,0);
    L.say(long.length===30&&plies>=30*150&&size<200000,T+'d THE STORE: '+long.length+' games played here of '+Math.round(plies/Math.max(1,long.length))+' half moves on average are '+size+' characters in ct_pasted ('+Math.round(size/Math.max(1,long.length))+' a game), under 200000',{games:long.length,plies,size});
  }
  if(on('node')){const T='node: TC-RV79-',T0=1798000000000;   // beside RV72's row of a review that was stopped (via) while the game was still going on
    const fin=E.hereRow(text('You','Pip','0-1',TEN),'c','w',T0+9),part=(id,mv,b)=>{const tx=text('You',b||'Pip','*',mv),st=E.pgnStart(tx),res=E.loadSANs(E.parsePGN(tx),st.game);return {...E.pasteRow(tx,E.parsePGNHeaders(tx),res,'',null,T0),via:'play',here:'c',uc:'w',tag:id};};
    const P=[part('its own first moves','1. e4 e5 2. Nf3 Nc6 3. Bc4'),part('another line','1. e4 e5 2. Nf3 Nc6 3. Bb5'),part('another player','1. e4 e5 2. Nf3 Nc6 3. Bc4','Rook')],left=E.pasteAdd(E.hereTake(P,fin),fin);
    const same=E.pasteAdd(E.hereTake([part('stopped at the last move',TEN)],fin),fin);const many=E.pasteCap([...P,...Array.from({length:31},(_,i)=>({...fin,id:'h'+i}))]).keep;
    L.say(!!fin&&P.every(x=>x.mv.split(' ').length===5&&!x.res)&&left.length===3&&left[0].res==='0-1'&&!left[0].via&&left.slice(1).map(x=>x.tag).join()==='another line,another player'&&same.length===1&&same[0].res==='0-1'&&!same[0].via&&same[0].here==='c'&&many.filter(x=>x.via).length===3&&many.filter(x=>!x.via).length===30,
      T+'q a review stopped after five half moves left a row; the game ends and has one row, the finished one ('+left.length+' rows: '+left.map(x=>x.tag||'the finished game').join(', ')+'); stopped at the last move it is the same row ('+same.length+', '+(same[0]&&same[0].res)+'); and beside 31 finished games all '+many.filter(x=>x.via).length+' such rows are kept with '+many.filter(x=>!x.via).length+' finished ones',{left:left.map(x=>x.id)});
  }
  // ---- a game against the computer ----
  if(on('cpu')){const T='kunal761: TC-RV79-';const b=await start('kunal761','cpu');const r={};
    const QUIET=['a2a3','h2h3','b2b3','g2g3','a3a4','h3h4','c2c3','d2d3','e2e3','f2f3','b3b4','g3g4','a4a5','h4h5'];
    const myMove=(mv)=>{let pos=E.initGame();for(const u of mv){const m=E.getLegal(pos).find(x=>U(x)===u);if(!m)throw new Error('the kept game holds a move that is none: '+u);pos=E.makeMove(pos,m);}const lg=E.getLegal(pos),by=(u)=>lg.find(x=>U(x)===u);
      const m=QUIET.map(by).find(Boolean)||lg.find(x=>!pos.board[x.tr][x.tc])||lg[0];if(!m)throw new Error('no move is left to him');return [U(m).slice(0,2),U(m).slice(2,4)];};
    try{await b.open();await P.states['cpu-m0'](b);
      for(let i=0;i<5;i++){const k=await kept(b),was=k?k.mv.length:0;if(was!==i*2)throw new Error('move '+(i+1)+': the game holds '+was+' half moves');const [f,t]=myMove(k?k.mv:[]);await b.move(f,t,0);
        if(!await until(b,async()=>{const q=await kept(b);return q&&q.mv.length>=(i+1)*2;},30000))throw new Error('the computer did not answer move '+(i+1));}
      await b.settle(400);r.before=await rows(b);
      await P.tapBtn(b,/^More$/,500);await P.tapBtn(b,/^Resign$/,600);await P.tapBtn(b,/^Tap again to resign$/,1100);await b.settle(600);r.rows=await rows(b);await b.shot('561-resigned');
      await b.tapCt('play-review');await toSummary(b);r.rev=await review(b);await b.shot('561-its-review');await back(b);r.cards=await cards(b);r.after=await rows(b);await b.shot('561-played-here-card');
      await reload(b);r.cards2=await cards(b);await b.page.evaluate(()=>{window.__ctPos=[];});await b.page.locator('[data-ct="game-row"]').first().click();await toSummary(b,60000);r.rev2=await review(b);await back(b);
      await b.page.evaluate(()=>localStorage.setItem('g561_skew',String(25*3600e3)));await reload(b);r.cards3=await cards(b);   // and a day later
      const h0=(await cards(b))[0];await tapOn(b,'game-remove',0);r.ask=(await cards(b))[0];r.h0=h0&&h0.box.h;await tapOn(b,'game-keep',0);r.kept=await cards(b);await tapOn(b,'game-remove',0);await tapOn(b,'game-remove-yes',0);r.gone=await cards(b);r.goneRows=await rows(b);
      await reload(b);r.gone2=await cards(b);
    }catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,220);}
    const row=r.rows&&r.rows[0],c=r.cards&&r.cards[0],c2=r.cards2&&r.cards2[0],why=r.err?' ('+r.err+')':'';
    L.say(!!r.before&&r.before.length===0&&!!r.rows&&r.rows.length===1&&row.here==='c'&&row.uc==='w'&&row.white==='You'&&row.black==='Pip'&&row.res==='0-1'&&row.n===10&&isToday(row.day),T+'e five moves a side against Pip, resigned: no row while it is played ('+(r.before&&r.before.length)+'), then one, played here: '+(row?row.white+' vs '+row.black+', '+row.res+', his side '+row.uc+', '+row.n+' half moves, '+row.day:'NONE')+why,r.rows);
    L.say(!r.err&&!!r.rev&&!!row&&r.rev.key==='pg:'+row.id&&r.rev.uc==='w'&&r.rev.plies===10&&/You vs Pip/.test(r.rev.players||''),T+'f Review from the game\'s last screen is that row\'s review: its key '+(r.rev&&r.rev.key)+', '+(r.rev&&r.rev.plies)+' half moves, "'+(r.rev&&r.rev.players)+'", his side '+(r.rev&&r.rev.uc)+why,r.rev);
    L.say(!!c&&r.cards.length===1&&c.names==='Pip'&&c.src==='Played here'&&c.res==='LOST'&&c.side==='w'&&!!c.date&&c.counts.bril!=null&&c.counts.blun!=null&&!!r.rev&&c.counts.bril===r.rev.mine.bril&&c.counts.blun===r.rev.mine.blun&&c.binName==='Remove this game',T+'f after Back to games its card: "'+(c&&c.text)+'" - '+(c?c.names+', '+c.src+', '+c.res+', played '+c.side+', '+c.date+', its review\'s counts '+JSON.stringify(c.counts):'NO CARD')+why,c);
    L.say(!!c&&!!c2&&r.cards2.length===1&&c2.text===c.text&&!!r.cards3&&r.cards3.length===1&&r.cards3[0].text===c.text&&!!r.rev2&&!!r.rev&&r.rev2.path==='cache'&&r.rev2.searched===0&&r.rev2.key===r.rev.key&&r.rev2.acc.join()===r.rev.acc.join()&&r.rev2.uc==='w',T+'g after a restart the card reads the same, and again a day later ('+(r.cards3&&r.cards3.length)+' card); a tap opens the stored review: '+(r.rev2?r.rev2.acc.join(',')+' as at first ('+(r.rev&&r.rev.acc.join(','))+'), engine path '+r.rev2.path+', '+r.rev2.searched+' positions of the game searched again':'NOT OPENED')+why,r.rev2);
    L.say(!!r.ask&&r.ask.ask==='Remove this game?'&&Math.abs(r.ask.box.h-r.h0)<=0.5&&!!r.kept&&r.kept.length===1&&!r.kept[0].ask&&!!r.gone&&r.gone.length===0&&!!r.goneRows&&r.goneRows.length===0&&!!r.gone2&&r.gone2.length===0,T+'h the bin asks on the card ("'+(r.ask&&r.ask.ask)+'", '+(r.ask&&r.ask.box.h)+' tall as before, '+r.h0+'); Keep keeps it; Remove takes it away ('+(r.gone&&r.gone.length)+' cards), and it stays away after a restart ('+(r.gone2&&r.gone2.length)+')'+why,{ask:r.ask&&r.ask.ask,gone:r.gone&&r.gone.length});
    await errs(b,T,'a game against the computer');}
  // ---- a game on one device ----
  if(on('pp')){const T='kunal761: TC-RV79-';const b=await start('kunal761','pp');const r={};
    try{await b.open();await P.states['pp-m0'](b);for(const [f,t] of MATE14)await b.move(f,t,260);await b.settle(1000);r.rows=await rows(b);await b.tapCt('play-review');await toSummary(b);r.rev=await review(b);await back(b);r.cards=await cards(b);await b.shot('561-one-device-card');
    }catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,220);}
    const row=r.rows&&r.rows[0],c=r.cards&&r.cards[0],why=r.err?' ('+r.err+')':'';
    L.say(!!r.rows&&r.rows.length===1&&row.here==='p'&&row.white==='White'&&row.black==='Black'&&row.res==='0-1'&&row.n===14&&!!c&&r.cards.length===1&&c.names==='White vs Black'&&c.src==='Played here'&&c.res==='0-1'&&c.side===null&&!!r.rev&&r.rev.key==='pg:'+row.id&&r.rev.uc==='w',
      T+'i a game on one device, mate in 14 half moves: one row ('+(row?row.white+' vs '+row.black+', '+row.res+', '+row.n+' half moves':'NONE')+'), its card "'+(c&&c.text)+'" with both names and the bare result, its review that row\'s, from White\'s side ('+(r.rev&&r.rev.key)+', '+(r.rev&&r.rev.uc)+')'+why,{rows:r.rows,card:c});
    await errs(b,T,'a game on one device');}
  // ---- an online game ----
  if(on('online')){const T='kunal761: TC-RV79-';const b=await start('kunal761','online',{},{color:'w'});const r={};
    try{await b.open('index.html?g=ABCDE');await b.settle(900);await come(b,{moves:TEN_SAN});r.before=await rows(b);
      await come(b,{result:'1-0',status:'over',endBy:'resign',resignedBy:'b'});await b.settle(500);r.rows=await rows(b);await come(b,{chat:[{by:'b',t:'gg',at:1}]});r.again=await rows(b);
      await list(b);r.cards=await cards(b);await b.shot('561-online-card');await tapOn(b,'game-remove',0);await tapOn(b,'game-remove-yes',0);r.gone=await rows(b);await come(b,{chat:[{by:'b',t:'gg',at:1},{by:'b',t:'again?',at:2}]});r.later=await rows(b);r.cards2=await cards(b);
      /* AC16 (batch 18, B2) */await b.open('index.html?g=ABCDE');await b.settle(900);await come(b,{moves:TEN_SAN,result:'1-0',status:'over',endBy:'resign',resignedBy:'b'});await b.settle(700);r.next=await rows(b);
    }catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,220);}
    const row=r.rows&&r.rows[0],c=r.cards&&r.cards[0],why=r.err?' ('+r.err+')':'';
    L.say(!!r.before&&r.before.length===0&&!!r.rows&&r.rows.length===1&&row.here==='o'&&row.uc==='w'&&row.white==='Me'&&row.black==='Them'&&row.res==='1-0'&&row.n===10&&!!r.again&&r.again.length===1&&r.again[0].id===row.id&&!!c&&r.cards.length===1&&c.names==='Them'&&c.src==='Played here'&&c.res==='WON'&&c.side==='w',
      T+'j an online game ends (they resign): no row before ('+(r.before&&r.before.length)+'), then one from its record ('+(row?row.white+' vs '+row.black+', '+row.res:'NONE')+'), still one after a word of chat ('+(r.again&&r.again.length)+'); its card "'+(c&&c.text)+'"'+why,{rows:r.rows,card:c});
    L.say(!r.err&&!!r.gone&&r.gone.length===0&&!!r.later&&r.later.length===0&&!!r.cards2&&r.cards2.length===0,T+'k its row removed ('+(r.gone&&r.gone.length)+' left), the next word of chat does not bring it back ('+(r.later&&r.later.length)+' rows, '+(r.cards2&&r.cards2.length)+' cards)'+why,{gone:r.gone,later:r.later});
    L.say(!r.err&&!!r.gone&&r.gone.length===0&&!!r.next&&r.next.length===0,'kunal761: TC-AC16p nor does its record, read again after the app was closed and opened ('+(r.next&&r.next.length)+' rows): on his other phone it would come back the same way'+why,{next:r.next});
    await errs(b,T,'an online game');}
  // ---- the card at three sizes ----
  const HERE=()=>{const t=Date.now();return [E.hereRow(text('You','Pip','1-0',TEN),'c','w',t-1000),E.hereRow(text('White','Black','1/2-1/2',TEN.replace('5. d3 d6','5. d4 d6')),'p','w',t-2000),E.hereRow(text('Bartholomew Featherstonehaugh','Me','1-0',TEN.replace('4. c3','4. Nc3'),'[WhiteElo "1900"]\n'),'o','b',t-3000)];};
  if(on('card'))for(const geo of ['kunal761','se','w812h375']){const T=geo+' card: TC-RV79-';const b=await start(geo,'card-'+geo,{ct_pasted:HERE()});let cs=null,H=null,taps=null,err='';
    try{await b.open();await list(b);cs=await cards(b);H={bin:await hit(b,'game-remove',2),depth:await hit(b,'game-depth',2)};await b.shot('561-cards-'+geo);
      await tapOn(b,'game-remove',2);taps={keep:await hit(b,'game-keep',2),yes:await hit(b,'game-remove-yes',2),ask:(await cards(b))[2]};await b.shot('561-cards-'+geo+'-ask');
    }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    const say=(c)=>c?c.names+' | '+c.src+' | '+c.res:'-';
    L.say(!!cs&&cs.length===3&&cs[0].names==='Pip'&&cs[0].res==='WON'&&cs[1].names==='White vs Black'&&cs[1].res==='DRAW'&&cs[2].names==='Bartholomew Featherstonehaugh'&&cs[2].res==='LOST'&&cs[2].side==='b'&&cs.every(c=>c.src==='Played here'&&c.small.length===0&&c.clip.length===0&&!!c.date),
      T+'l three games played here, each card\'s words whole and 12 points or more: '+(cs?cs.map(say).join(' ; '):'NO CARDS')+(cs&&cs.some(c=>c.small.length||c.clip.length)?' - SMALL '+JSON.stringify(cs.map(c=>c.small))+' CUT '+JSON.stringify(cs.map(c=>c.clip)):'')+(err?' ('+err+')':''),cs&&cs.map(c=>c.text));
    const q=taps&&taps.ask;
    L.say(!!H&&big(H.bin)&&big(H.depth)&&!!cs&&!!cs[2]&&apart(cs[2].bin,cs[2].depth)&&!!q&&q.ask==='Remove this game?'&&Math.abs(q.box.h-cs[2].box.h)<=0.5&&big(taps.keep)&&big(taps.yes)&&apart(q.keep,q.yes)&&q.small.length===0,T+'l the long name\'s card: the bin '+(H&&H.bin?Math.round(H.bin.w)+'x'+Math.round(H.bin.h):'-')+' and the depth button '+(H&&H.depth?Math.round(H.depth.w)+'x'+Math.round(H.depth.h):'-')+' take a finger, neither over the other; asked ("'+(q&&q.ask)+'"), the card keeps its height and Keep and Remove take a finger too'+(err?' ('+err+')':''),{H,keep:taps&&taps.keep,yes:taps&&taps.yes});
    await errs(b,T,'the cards at '+geo);}
  // ---- beside an account's games ----
  if(on('beside')){const T='kunal761 account: TC-RV79-';const t0=Date.now();
    const SHORT='1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O';const A=[];for(let i=0;i<6;i++)A.push(acctGame('a'+i,'Anna','opp'+i,t0-(i+2)*86400e3,SHORT));
    A.push(acctGame('pip','Anna','Pip',t0-9*86400e3,SHORT));A.push(acctGame('twin','Anna','Boris',t0-10*86400e3,TEN,'1-0'));   // a player called Pip; and a game the account holds that was also played here
    const H=HERE();const twin=E.hereRow(text('Anna','Boris','1-0',TEN),'o','w',t0-500);const pst=(()=>{const tx=text('Cara','Dan','0-1','1. c4 e5 2. Nc3 Nf6 3. g3 d5');const st=E.pgnStart(tx),res=E.loadSANs(E.parsePGN(tx),st.game);return E.pasteRow(tx,E.parsePGNHeaders(tx),res,'',null,t0-4000);})();
    const b=await start('kunal761','beside',{ct_ccuser:'anna',ct_liuser:'',ct_accts:['cc:anna'],ct_acctasked:{'cc:anna':1},ct_acctcap:{'cc:anna':'all'},ct_acctgames:{'cc:anna':A},ct_pasted:[twin,...H,pst].sort((x,y)=>y.at-x.at)});const r={};
    const names=async()=>(await cards(b)).map(c=>c.names+' ['+c.src+']');const count=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="glist-count"]');return e?(e.innerText||'').trim():null;});
    const chips=()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="glist-filters"] button')].map(x=>(x.innerText||'').trim()).filter(Boolean));
    try{await b.open();await list(b);r.all=await names();r.count=await count();await b.shot('561-beside-an-account');
      await b.tapCt('gf-toggle');await b.settle(400);r.chips=await chips();await b.tapCt('gf-here');await b.settle(400);r.here=await names();await b.tapCt('gf-res-win');await b.settle(300);r.won=await names();await b.tapCt('gf-res-win');await b.tapCt('gf-res-draw');await b.settle(300);r.draw=await names();await b.tapCt('gf-res-draw');await b.tapCt('gf-res-loss');await b.settle(300);r.lost=await names();
      await b.tapCt('gf-clear');await b.settle(300);const box=b.page.locator('input[data-ct="glist-search"]').first();await box.fill('played');await b.settle(500);r.found=await names();await box.fill('');await b.settle(300);
    }catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,220);}
    const why=r.err?' ('+r.err+')':'',n=(a,re)=>(a||[]).filter(x=>re.test(x)).length;
    L.say(!!r.all&&r.all.length===12&&r.count==='12 games'&&n(r.all,/^Pip \[Played here\]$/)===1&&n(r.all,/^Pip \[anna\]$/)===1&&n(r.all,/^Boris \[anna\]$/)===1&&n(r.all,/Boris|Anna/)===1&&n(r.all,/\[Played here\]$/)===3&&n(r.all,/\[Pasted\]$/)===1,
      T+'m eight of his account\'s games, three played here, one pasted, and one played here that the account holds too: '+(r.all&&r.all.length)+' cards ('+r.count+'), each game once - Pip played here and the account\'s game against a Pip are two, the game the account holds is its card alone'+why,r.all);
    L.say(!!r.chips&&r.chips.includes('Played here')&&r.chips.includes('Pasted')&&r.chips.includes('anna')&&!!r.here&&r.here.length===3&&r.here.every(x=>/\[Played here\]$/.test(x))&&!!r.found&&r.found.length===3&&r.found.every(x=>/\[Played here\]$/.test(x)),T+'n Filter has Played here beside Pasted and the account ('+(r.chips||[]).filter(x=>/Played here|Pasted|anna/.test(x)).join(', ')+'): it leaves '+(r.here&&r.here.length)+' cards, and the name box finds the same '+(r.found&&r.found.length)+' by "played"'+why,{chips:r.chips,here:r.here,found:r.found});
    L.say(!!r.won&&r.won.join()==='Pip [Played here]'&&!!r.draw&&r.draw.join()==='White vs Black [Played here]'&&!!r.lost&&r.lost.join()==='Bartholomew Featherstonehaugh [Played here]',T+'o under Played here, Won leaves "'+(r.won||[]).join('; ')+'", Draw "'+(r.draw||[]).join('; ')+'", Lost "'+(r.lost||[]).join('; ')+'"'+why,{won:r.won,draw:r.draw,lost:r.lost});
    await errs(b,T,'beside an account\'s games');}
},'561');
