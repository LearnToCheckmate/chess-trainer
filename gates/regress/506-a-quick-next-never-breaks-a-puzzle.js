'use strict';
// GEOMETRY [batch 18 B10, PZ18]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for every wait and every tap; his phone sideways with its real insets
// (w812h375, 0,21,47,47) for the wait before the reply, whose buttons sit in another row there.
// INPUT SPACE: every wait of the puzzle screens that ends by writing a board - Black's reply (450 ms), the win that plays itself out (1 s, then 780 ms a move),
// the line of a solved brilliant card (250 and 900 ms) and the reply when he plays on in it (600), Tactics' reply (450), an online puzzle on its way - each
// interrupted by Next, Previous, Reset, Back, a tab and a new game, Flip, Hint, Show move, a step back; and an online opponent's move, a friend who joins, and a
// match found, while he is on a puzzle or in a game against the computer. NEVER VISITS: a real network (Lichess and the online game are stand-ins), a page left in
// the background, a puzzle pack by its address (a developer's tool).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', but the one with a review beside a drill, which passes '1' (as gate 388: the review must outlast the way to
// the drill); no assertion reads an engine number.
// gates/regress/506-a-quick-next-never-breaks-a-puzzle.js - WHAT IS PLAYED AFTER A WAIT IS PLAYED ON ITS OWN BOARD OR NOT AT ALL. TC-PZ18-a..l, US-R316.
//
// WHY [batch 18 PZ18; the final read of batch 18, 23 Dec 2026, and it is in the live app too]: Start training, a right first move, Next puzzle inside the 0.45
// seconds before Black's reply is drawn: the page "Something went wrong", and only a reload helps. The reply was played on whatever board was up by then, and
// the piece it moves was not there. Reset in that time did not crash, but the reply was played on the start position and no move was possible until Reset again.
// In the mistakes drill, Next card while a mate plays itself out laid the last card's mate over the new card.
// HOW A WAIT IS INTERRUPTED: the page's own timers of 250 to 1300 ms are held (HOLD, put in before the app loads), so a tap falls inside the wait on a slow machine
// too; then they are let go and the board is read. Nothing in the app is replaced. A board is read off the pictures on its 64 squares and compared with
// the position the app's own move code gives (gates/engine-extract.js); a move is possible when the next right move is played and stands on the board.
//  TC-PZ18-a PRECONDITION the reply is waiting when the tap comes, and with no tap at all it is played;
//  TC-PZ18-b Puzzles, the wait before the reply, by tap; TC-PZ18-c the same on his phone sideways;
//  TC-PZ18-d Hint and Show inside that wait speak of the move he needs next, not of the one he has just played;
//  TC-PZ18-e Puzzles, the win playing itself out, by tap, before its first move and between its moves; TC-PZ18-f the mistakes drill, the same;
//  TC-PZ18-g a solved brilliant card, its line playing and the reply when he plays on;
//  TC-PZ18-h an online puzzle: one that comes late is put up only if he is still there and it is the last he asked for; the wait before its reply; and an
//            online puzzle left for a game is whole when he comes back;
//  TC-PZ18-i Tactics, the wait before the reply, by tap;
//  TC-PZ18-j a move of his online opponent, a friend who joins and a match found, while he is on a puzzle: the puzzle stays as it is, neither moved nor turned, and
//            the game is right in Play. When it is his move and his clock runs he is told at once, on the board he is on: a card in the review-ready card's place,
//            "Your move in the online game", "Them played e5. Your clock is running.", with Go to the game (the game, his side at the bottom, his move) and Later
//            (gone until their next move). In a game against the computer too, which is kept. A game of days has no clock running: no card;
//  TC-PZ18-k zero app errors;
//  TC-PZ18-l the end card of a drill goes with the drill: left by the ready card's Open the review, it stood over the first card of the next drill, and no puzzle and
//            no card after it said a word (Hint, a wrong move, the right move).
// CONTROL-RECORD: 0b642105 2026-12-25 total=11 red=1 scope=env:CT_G506_ONLY=drill,trial:9157a1bd388f how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/a-quick-next-never-breaks-a-puzzle-2026-12-23.json, break a-card-keeps-what-the-last-puzzle-left: a drill card or an online puzzle starts without clearing the last one's step back, end card and finish: no move is possible, the old end card stands over card 1 and nothing speaks, and the last card's mate plays on over the new... - red: TC-PZ18-f; each of them passes on the code as it stands (78 of 78 in the checks' own run, k1)
const fs=require('fs'),path=require('path'),vm=require('vm');
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const L=require('../lib');const Z=require('../drive/puzzles');const {standIn}=require('../drive/stand-in-account');const D=require('../drive/lesson');const P=require('../drive/play');const RV=require('../drive/review');const E=require('../engine-extract.js');const {tapName}=require('../drive/bubble');
const HOLD=()=>{const S=window.setTimeout.bind(window),C=window.clearTimeout.bind(window),q=[];let n=0;
  const W=window.__w={on:false,hold(){W.on=true;return true;},ms:()=>q.map(x=>x.ms),
    // the waits end, oldest first, `rounds` times over (what a wait starts is held again until the last round); then nothing is held any more unless keep
    async end(rounds,keep){let k=0;for(let r=0;r<rounds&&q.length;r++){const a=q.splice(0).sort((x,y)=>x.at-y.at);for(const x of a){k++;S(x.f,0);}await new Promise(z=>S(z,60));}if(!keep){W.on=false;for(const x of q.splice(0))S(x.f,x.ms);}return k;}};
  window.setTimeout=(f,ms,...a)=>{if(W.on&&typeof f==='function'&&ms>=250&&ms<=1300){const id=-(++n);q.push({id,ms,at:performance.now()+ms,f:()=>f(...a)});return id;}return S(f,ms,...a);};
  window.clearTimeout=(id)=>{const i=q.findIndex(x=>x.id===id);if(i>=0)q.splice(i,1);else C(id);};
  // Lichess, answered when the gate says so
  const real=window.fetch;const F=window.__f=[];window.fetch=(u,...a)=>/lichess\.org\/api\/puzzle/.test(String(u))?new Promise((ok,no)=>F.push({u:String(u),ok:(j)=>ok({ok:true,json:async()=>j}),no})):(real?real.call(window,u,...a):Promise.reject(new TypeError('offline')));};
// ---- positions
const cells=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n');const PZ=(()=>{const i=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j=src.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));try{return Function(src.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){return [];}})();
const sq=(m)=>[E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc)];
// a line played out: st[k] the board he sees before his move k+1, af[k] after it, mv[k] that move
const lineOf=(fen,sol,reply)=>{let g=E.fromFEN(fen);const o={st:[E.toFEN(g)],af:[],mv:[],sol,end:g};for(let k=0;k<sol.length;k++){const m=E.findMoveBySAN(g,sol[k]);o.mv.push(sq(m));g=E.makeMove(g,m);o.af.push(E.toFEN(g));const r=reply&&reply[k]&&E.findMoveBySAN(g,reply[k]);if(r){g=E.makeMove(g,r);o.st.push(E.toFEN(g));}o.end=g;}return o;};
const pz=(i)=>lineOf(PZ[i].fen,PZ[i].sol,PZ[i].reply);
const nth=(id)=>PZ.findIndex(p=>p.id===id);   /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23): the puzzles this gate needs are named by their ids, not their places. A training puzzle with a reply is g0, reached by the count box */
const winOut=(g)=>{const o=[];let f=g;for(let i=0;i<4&&!/mate/.test(E.getStatus(f));i++){const m=E.bestMove(f,2,0);if(!m)break;f=E.makeMove(f,m);o.push(E.toFEN(f));}return o;};
// ---- the board on the screen, read off its pictures; KEY learns which picture is which piece from boards that are known
const PICS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return i?i.getAttribute('src'):'';});};
const KEY={};
const pics=async(b)=>{const p=await b.page.evaluate(PICS);if(!p||p.length!==64)return null;const bd=await b.board();return bd&&bd.flip?p.slice().reverse():p;};
const learn=async(b,fen)=>{const p=await pics(b);if(p)cells(fen).forEach((x,k)=>{if(x&&p[k]&&!KEY[p[k]])KEY[p[k]]=x;});};
const nm=(i)=>'abcdefgh'[i%8]+(8-Math.floor(i/8));
const isAt=async(b,fen)=>{const p=await pics(b);if(!p)return 'no board on screen';const w=cells(fen),d=p.map((x,k)=>{const h=x?(KEY[x]||'?'):'';return h===w[k]?null:nm(k)+':'+(h||'-')+' for '+(w[k]||'-');}).filter(Boolean);return d.length?d.slice(0,6).join(' ')+(d.length>6?' and '+(d.length-6)+' more':''):null;};
const down=(b)=>b.page.evaluate(()=>/Something went wrong/.test(document.body.innerText||'')).catch(()=>true);
const said=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-msg"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():'';});
const until=async(b,f,ms)=>{const t0=Date.now();let r=await f();while(!r&&Date.now()-t0<(ms||3000)){await b.page.waitForTimeout(80);r=await f();}return r;};
const hold=(b)=>b.page.evaluate(()=>window.__w.hold()),waits=(b)=>b.page.evaluate(()=>window.__w.ms()),end=(b,n,keep)=>b.page.evaluate(([n,k])=>window.__w.end(n,k),[n||9,!!keep]);
const tap=async(b,name)=>{if(!await tapName(b,name))throw new Error('no button named '+name);};
const start=async(geo,name,store,opt)=>{const b=await L.launch(Object.assign({geo,name,store:Object.assign({ct_pool:'3',ct_bril_reset_v1:'1'},store||{})},opt||{}));await b.page.addInitScript(HOLD);return b;};
L.run(async()=>{const ONLY=process.env.CT_G506_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G506_ONLY=reply,side,win,drill,ready,line,online,tactics,person runs some blocks (never the graded run)
  // one case: get ready, hold, set the wait going, tap, let it end, then read the board (want: a position, or a function of the page that gives one) and play the next right move
  const one=async(b,T,what,c)=>{let err=null,w=null,off=null,mvd=null,crash=false,extra=null;const e0=b.errs.length;
    try{await c.ready();await hold(b);await c.go();w=await waits(b);await c.tap();if(c.wait!==false&&!(c.wait||[450]).some(x=>w.includes(x)))err='nothing was waiting: '+JSON.stringify(w);await end(b,9);await b.settle(c.rest||150);crash=await down(b);
      if(!crash){off=await until(b,async()=>{const d=await isAt(b,c.want);return d===null?'same':null;},1500)?null:await isAt(b,c.want);if(c.look)extra=await c.look();
        if(c.next){await b.move(c.next[0][0],c.next[0][1],120);mvd=await until(b,async()=>(await isAt(b,c.next[1]))===null||(c.next[2]&&(await isAt(b,c.next[2]))===null),2500);}}
    }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);await end(b,9).catch(()=>{});}
    const errs=b.errs.slice(e0);
    L.say(!err&&!crash&&errs.length===0&&off===null&&(!c.next||!!mvd)&&(extra===null||extra===true||extra===undefined),T+' '+what+': '+(crash?'THE APP STOPPED ("Something went wrong")':err?'NOT READ ('+err+')':(off?'the board is WRONG: '+off:(c.says||'the board is right'))+(c.next?(mvd?', and the next move is played':', and NO MOVE IS POSSIBLE'):'')+(extra&&extra!==true?', but '+extra:'')),{waits:w,errs:errs.slice(0,2),off,extra});
    if(crash||err){await b.open();if(c.back)await c.back().catch(()=>{});}return !crash&&!err;};
  // every piece's picture, from the start position, once
  if(E&&!Object.keys(KEY).length){const b=await start('kunal761','g506-pieces');try{await b.open();await P.states['pp-m0'](b);await learn(b,START);}catch(e){L.note('the pieces: '+String(e&&e.message||e).slice(0,160));}await b.close();}
  L.say(new Set(Object.values(KEY)).size===12&&Object.keys(KEY).length===12,'kunal761: TC-PZ18-a DENOMINATOR the twelve pieces\' pictures are known, read off the start position ('+Object.values(KEY).sort().join('')+')');
  // -- Puzzles --
  const free=async(b)=>{await Z.states['free-play'](b);await b.settle(300);};
  const to=async(b,i)=>{await b.tapCt('pz-count',250);await b.page.locator('[data-ct="pz-go-num"]').fill(String(i+1));await b.tapCt('pz-go-btn',350);};
  const newGame=async(b)=>{await tap(b,'Back to Journey');await b.tab('Play');await b.settle(300);await b.tapText(/Pass & Play$/).catch(()=>b.tapText(/^👥/));await P.tapStart(b,500);};
  const REPLY=async(b,T,list)=>{const A=nth('g3'),a=pz(A),nx=pz(A+1),pv=pz(A-1),B=nth('g7'),b8=pz(B),nx8=pz(B+1),tr=pz(0);const go=(x)=>async()=>{await b.move(x.mv[0][0],x.mv[0][1],0);};const at=(i)=>async()=>{await to(b,i);const f=pz(i).st[0];await learn(b,f);const d=await isAt(b,f);if(d)throw new Error('puzzle '+(i+1)+' is not up: '+d);};const back=()=>free(b);
    const N=(x,k)=>[x.mv[k],x.af[k],x.st[k+1]];const name=(i)=>'puzzle '+(i+1);
    const C={
      none:['no tap at all',{ready:at(A),go:go(a),tap:async()=>{},want:a.st[1],next:N(a,1),says:'the reply is on the board',back}],
      next:['Next puzzle',{ready:at(A),go:go(a),tap:()=>tap(b,'Next puzzle'),want:nx.st[0],next:N(nx,0),says:name(A+1)+' is up as it starts',back}],
      next8:['Next puzzle, where the reply\'s piece stands on the next board too',{ready:at(B),go:go(b8),tap:()=>tap(b,'Next puzzle'),want:nx8.st[0],next:N(nx8,0),says:name(B+1)+' is up as it starts',back}],
      prev:['Previous puzzle',{ready:at(A),go:go(a),tap:()=>tap(b,'Previous puzzle'),want:pv.st[0],next:N(pv,0),says:name(A-1)+' is up as it starts',back}],
      reset:['Reset',{ready:at(A),go:go(a),tap:()=>tap(b,'Reset'),want:a.st[0],next:N(a,0),says:'the puzzle is at its start',back}],
      flip:['Flip',{ready:at(A),go:go(a),tap:()=>tap(b,'Flip'),want:a.st[1],next:N(a,1),says:'the board is turned and the reply is on it',back}],
      step:['Previous move, then Next move twice',{ready:at(A),go:go(a),tap:()=>tap(b,'Previous move'),want:a.st[0],look:async()=>{await tap(b,'Next move');await tap(b,'Next move');const d=await isAt(b,a.st[1]);if(d)return 'after the two steps on it is not the reply\'s board: '+d;await b.move(a.mv[1][0],a.mv[1][1],200);const f=await isAt(b,a.af[1]);return f?'then no move is possible':true;},says:'he sees the start, and the reply is there when he steps on',back}],
      train:['Back to Journey and Start training',{ready:at(A),go:go(a),tap:async()=>{await tap(b,'Back to Journey');await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,400);},want:tr.st[0],next:N(tr,0),says:'the training puzzle is up as it starts',back}],
      game:['Back to Journey, the Play tab and a new game',{ready:at(A),go:go(a),tap:()=>newGame(b),want:START,next:[['e2','e4'],'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'],says:'the new game is at its start',back:async()=>{await b.open();await free(b);}}]};
    for(const k of list){if(k==='game'){await one(b,T,C[k][0],C[k][1]);await b.open();await free(b);}else if(k==='train'){await one(b,T,C[k][0],C[k][1]);await free(b);}else await one(b,T,C[k][0],C[k][1]);}
    return {at,a,A,back};};
  if(on('reply')){const T='kunal761: TC-PZ18-';const b=await start('kunal761','g506-reply');await b.open();await free(b);
    await REPLY(b,T+'a PRECONDITION',['none']);const r=await REPLY(b,T+'b the wait before the reply,',['next','next8','prev','reset','flip','step','train','game']);
    // d: Hint and Show in the wait
    const h1=E.pzHintAt(PZ[r.A],1),h0=E.pzHintAt(PZ[r.A],0);const words=async(n)=>{const o={};try{await r.at(r.A)();await hold(b);await b.move(r.a.mv[0][0],r.a.mv[0][1],0);await tap(b,n);await end(b,9);await b.settle(200);o.t=await said(b);o.d=await isAt(b,r.a.st[1]);}catch(e){o.t=null;o.e=String(e.message||e).slice(0,120);await end(b,9).catch(()=>{});}return o;};
    const hh=await words('Hint'),sh=await words('Show move');
    L.say(!!hh.t&&hh.t.includes(h1)&&!hh.t.includes(h0)&&!hh.d,T+'d Hint inside the wait is about the move he needs next: "'+hh.t+'"',{want:h1,first:h0,hh});
    L.say(!!sh.t&&sh.t.replace(/[^\x20-\x7e]/g,'').replace(/\s+/g,' ').includes('Play')&&!sh.t.includes(PZ[r.A].sol[0].replace(/^[A-Z]/,''))&&sh.t.includes(PZ[r.A].sol[1].replace(/^[A-Z]/,''))&&!sh.d,T+'d Show move inside the wait names the move he needs next, '+PZ[r.A].sol[1]+', not '+PZ[r.A].sol[0]+': "'+sh.t+'"',sh);
    L.say(b.errs.length===0,T+'k zero app errors in Puzzles',b.errs.slice(0,3));await b.close();}
  if(on('side')){const T='w812h375: TC-PZ18-';const b=await start('w812h375','g506-side',{},{realInsets:'0,21,47,47'});await b.open();await free(b);await REPLY(b,T+'c the wait before the reply,',['next','reset','flip']);L.say(b.errs.length===0,T+'k zero app errors sideways',b.errs.slice(0,3));await b.close();}
  // -- the win that plays itself out --
  const W=nth('g56'),w=pz(W),out=winOut(w.end);
  if(on('win')){const T='kunal761: TC-PZ18-e the win playing itself out,';const b=await start('kunal761','g506-win');await b.open();await free(b);const nx=pz(W+1),pv=pz(W-1),back=()=>free(b);
    L.say(w.sol.length===2&&out.length===2,'node: TC-PZ18-e PRECONDITION puzzle '+(W+1)+' is won by '+w.sol.join(', ')+', and '+out.length+' more moves mate');
    const ready=async()=>{await to(b,W);await learn(b,w.st[0]);await b.move(w.mv[0][0],w.mv[0][1],0);if(!await until(b,async()=>(await isAt(b,w.st[1]))===null,3000))throw new Error('the reply did not come');};
    const go=async()=>{await b.move(w.mv[1][0],w.mv[1][1],0);},go2=async()=>{await go();await end(b,1,true);const d=await isAt(b,out[0]);if(d)throw new Error('the first move of the win is not up: '+d);};
    const N=(x,k)=>[x.mv[k],x.af[k],x.st[k+1]];const K={wait:[1000],back},K2={wait:[780],back};
    await one(b,T,'no tap at all',{ready,go,tap:async()=>{},want:out[1],says:'it is mate',...K});
    await one(b,T,'Next puzzle',{ready,go,tap:()=>tap(b,'Next puzzle'),want:nx.st[0],next:N(nx,0),says:'the next puzzle is up as it starts',look:async()=>{const n=await b.page.evaluate(()=>document.querySelectorAll('[data-ct="pz-burst"]').length);return n?'the last one\'s confetti is over it':true;},...K});
    await one(b,T,'Previous puzzle between two of its moves',{ready,go:go2,tap:()=>tap(b,'Previous puzzle'),want:pv.st[0],next:N(pv,0),says:'the previous puzzle is up as it starts',...K2});
    await one(b,T,'Reset between two of its moves',{ready,go:go2,tap:()=>tap(b,'Reset'),want:w.st[0],next:N(w,0),says:'the puzzle is at its start',...K2});
    await one(b,T,'Flip',{ready,go,tap:()=>tap(b,'Flip'),want:out[1],says:'the board is turned and it is mate',...K});
    await one(b,T,'Back to Journey, the Play tab and a new game',{ready,go,tap:()=>newGame(b),want:START,next:[['e2','e4'],'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'],says:'the new game is at its start',...K});
    L.say(b.errs.length===0,'kunal761: TC-PZ18-k zero app errors where a win plays out',b.errs.slice(0,3));await b.close();}
  // -- the mistakes drill --
  if(on('drill')){const T='kunal761: TC-PZ18-f the mistakes drill, a win playing itself out,';const uci=(m)=>m[0]+m[1];const P21=PZ[nth('g21')],P2=PZ[nth('g2')],c0=lineOf(P21.fen,[P21.sol[0]]),c1=lineOf(w.st[1],[w.sol[1]]),c2=lineOf(P2.fen,[P2.sol[0]]);
    const card=(c,k,p)=>({fen:c.st[0],uci:uci(c.mv[0]),label:'Blunder',played:p,ts:1791000000000-k*1000,last:null,why:'it wins at once',hint:'look at the king',no:20+k,wc:{g:'Blunder',drop:40,v:1}});
    const b=await start('kunal761','g506-drill');await b.open();
    const CARDS3=[card(c0,0,'Kh1'),card(c1,1,'Qd2'),card(c2,2,'Kg7')];const row=async()=>{await b.tapText(/Practice mistakes/);await b.settle(700);};
    const drill=async()=>{await b.home();await b.tile('Review');await b.settle(400);await row();};   // each case starts with the three cards as new: one answered right is not dealt again that day
    const deal=async()=>{await b.page.evaluate((c)=>localStorage.setItem('ct_mymistakes',JSON.stringify(c)),CARDS3);await b.open();await drill();await learn(b,c0.st[0]);const d=await isAt(b,c0.st[0]);if(d)throw new Error('card 1 is not up: '+d);};
    const ready=async()=>{await deal();await tap(b,'Next card');await learn(b,c1.st[0]);const d=await isAt(b,c1.st[0]);if(d)throw new Error('card 2 is not up: '+d);};
    const go=async()=>{await b.move(c1.mv[0][0],c1.mv[0][1],0);},K={wait:[1000]};
    await one(b,T,'no tap at all',{ready,go,tap:async()=>{},want:out[1],says:'it is mate',...K});
    await one(b,T,'Next card',{ready,go,tap:()=>tap(b,'Next card'),want:c2.st[0],next:[c2.mv[0],c2.af[0]],says:'the next card is up',...K});
    await one(b,T,'Next card between two of its moves',{ready,go:async()=>{await go();await end(b,1,true);},tap:()=>tap(b,'Next card'),want:c2.st[0],next:[c2.mv[0],c2.af[0]],says:'the next card is up',wait:[780]});
    await one(b,T,'Previous card',{ready,go,tap:()=>tap(b,'Previous card'),want:c0.st[0],next:[c0.mv[0],c0.af[0]],says:'the card before is up',...K});
    await one(b,T,'Flip',{ready,go,tap:()=>tap(b,'Flip'),want:out[1],says:'the board is turned and it is mate',...K});
    await one(b,T,'Analyze this position',{ready,go,tap:async()=>{await tap(b,'Analyze this position on the review board');await b.settle(300);},want:c1.st[0],says:'the analysis board has the card\'s position',...K});
    await one(b,T,'Back to Review and the drill again',{ready,go,tap:async()=>{await tap(b,'Back to Review');await b.settle(200);await row();},want:c0.st[0],next:[c0.mv[0],c0.af[0]],says:'the first card is up',...K});
    /* the other thing left over from the last puzzle: the step he had gone back (the final read's third fault). No wait in it: every card after it took no move at all */
    const tr=pz(nth('g0'));await one(b,'kunal761: TC-PZ18-f the mistakes drill,','opened after a step back in a puzzle',{ready:async()=>{await deal();await b.open();await b.home();await b.tile('Puzzles');await b.settle(400);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,500);await Z.toPz(b,'g0');await b.move(tr.mv[0][0],tr.mv[0][1],900);await tap(b,'Previous move');const d=await isAt(b,tr.af[0]);if(d)throw new Error('the step back is not on the board: '+d);},
      go:async()=>{},tap:async()=>{await tap(b,'Back to Journey');await b.tab('Review');await b.settle(400);await row();},want:c0.st[0],next:[c0.mv[0],c0.af[0]],says:'the first card is up',wait:false});
    L.say(b.errs.length===0,'kunal761: TC-PZ18-k zero app errors in the mistakes drill',b.errs.slice(0,3));await b.close();}
  // -- the drill's end card, left by the ready card's Open the review --
  if(on('ready')){const T='kunal761: TC-PZ18-l';const C={fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:1,last:null,why:'It wins the queen.',hint:'Take something.',no:20,wc:{g:'Mistake',drop:15,v:1}};const c0=lineOf(C.fen,['Rdxd5']),tr=pz(0);
    const see=(b,ct)=>b.page.evaluate((c)=>{const e=[...document.querySelectorAll('[data-ct="'+c+'"]')].find(x=>x.getBoundingClientRect().height>0);return e?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():null;},ct);
    // the card or puzzle that is up speaks: Hint, a wrong move, the right move
    const speaks=async(b,fen,h,wrong,right,af)=>{const o={up:await isAt(b,fen),end:await see(b,'drill-end')};await tap(b,'Hint');await b.settle(150);o.hint=await said(b);await b.move(wrong[0],wrong[1],400);o.wrong=await said(b);await b.move(right[0],right[1],200);o.moved=!!(await until(b,async()=>(await isAt(b,af))===null,2500));o.right=await said(b);o.ok=o.up===null&&!o.end&&o.hint.includes(h)&&!!o.wrong&&o.wrong!==o.hint&&o.moved&&!!o.right&&o.right!==o.wrong;return o;};
    // THE PHONE HAS REVIEWED A GAME, AS EVERY PHONE WITH A CARD HAS [batch 18, B10, 24 Dec 2026]. The road into the drill while a review runs is the coach on Home: its plan's Practice (the Review tile
    // shows the wait screen, so the card on the list is out of reach). The coach shows three lines, and HM18 (jobs/homes-coach-line-says-what-it-opens-2026-12-23) starts the plan of a phone with NO game on
    // record with a lesson, then the day (PZ16), then the import: with a card and no game, Practice was the fourth line and was not drawn, and this block stopped at "no button matches /^Practice$/". A card
    // is saved by the review of a game, which writes that game's tally too, so the store holds one (GS, a full review's row); the plan is then the day, Practice, the first lesson. COACH says which
    // lines the plan showed, so a plan that changes again is named in the output and not only met as a missing button.
    const GS={'cc:1791000000000:Anna:Boris':{bril:0,great:0,best:0,grt:0,inacc:0,mist:1,blun:0,obril:0,src:'review'}};
    const coach=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>0).map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()).filter(t=>/^(Learn|Solve|Review|Practice|Train|Discover)$/.test(t)));
    for(const again of [true,false]){const b=await start('kunal761',again?'g506-ready-drill':'g506-ready-train',{ct_pool:'1',ct_mymistakes:[C],ct_gamestats:GS,ct_acctask_swept:'1'});const r={};let s={};
      try{await b.open();await RV.toList(b);await RV.openAdd(b);await b.page.locator('textarea').fill('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 1-0');await b.settle(150);await b.tapText(/^\u26a1 Analyze [Gg]ame$/);r.runs=!!(await until(b,()=>see(b,'ana-wait'),8000));
        await b.home();await b.settle(300);await Z.tapBtn(b,/^\u{1F393}/u,500);r.plan=await coach(b);await Z.tapBtn(b,/^Practice$/,700);await learn(b,C.fen);r.card=await isAt(b,C.fen);await tap(b,'Next card');await b.settle(300);r.ready=!!(await until(b,()=>see(b,'rev-ready'),150000));r.end=await see(b,'drill-end');await b.tapCt('rev-ready-open',800);r.left=await see(b,'drill-end');
        if(again){await RV.toList(b);await b.settle(300);await b.tapText(/Practice mistakes/);await b.settle(700);s=await speaks(b,C.fen,'Take something',['g1','f1'],c0.mv[0],c0.af[0]);}
        else{await b.home();await b.tile('Puzzles');await b.settle(400);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,500);await learn(b,tr.st[0]);s=await speaks(b,tr.st[0],E.pzHintAt(PZ[0],0),['g1','h1'],tr.mv[0],tr.af[0]);}
      }catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
      L.say(r.runs&&r.card===null&&r.ready&&!!r.end&&!r.left,T+' PRECONDITION a review runs while he drills (the coach\'s plan: '+(r.plan?r.plan.join(', '):'not read')+'), he passes the last card ("'+r.end+'"), the review is ready and he opens it from its card'+(r.err?' ('+r.err+')':''),r);
      L.say(!r.err&&!!s.ok,T+(again?' then the drill again: ':' then a training puzzle: ')+(s.end?'THE LAST RUN\'S END CARD STANDS OVER IT ("'+s.end+'")':'it is up')+', Hint says "'+(s.hint||'')+'", a wrong move "'+(s.wrong||'')+'", the right one "'+(s.right||'')+'"',s);
      L.say(b.errs.length===0,'kunal761: TC-PZ18-k zero app errors with a review running beside a drill',b.errs.slice(0,3));await b.close();}}
  // -- a solved brilliant card: its line playing, and playing on --
  if(on('line')){const T='kunal761: TC-PZ18-g a solved brilliant card,';const row=(id)=>{const r=(E.BRIL_CLASSICS||[]).find(x=>x[0]===id);return r?{fen:r[2],uci:r[3],label:'Brilliant',ts:1791000000000,last:null,why:r[6],no:r[4],line:String(r[5]).split(' ')}:null;};
    const A=row('evergreen:20Rxe7'),B=row('lasker-thomas:11Qxh7');B.ts-=1000;const g0=E.fromFEN(A.fen),first=E.uciToMove(g0,A.uci);const L1=(()=>{let g=E.makeMove(g0,first);const o=[E.toFEN(g)],m=[];for(const s of A.line){const x=E.findMoveBySAN(g,s);m.push(sq(x));g=E.makeMove(g,x);o.push(E.toFEN(g));}return {f:o,m};})();
    const b=await start('kunal761','g506-line',{ct_mybrilliancies:[A,B],ct_bril_lib:'0'});await b.open();
    const open=async()=>{await b.home();await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(1200);};
    const solve=async()=>{await b.open();await open();await learn(b,A.fen);const f=sq(first);await b.move(f[0],f[1],0);if(!await until(b,()=>b.page.evaluate(()=>!!document.querySelector('[data-ct="pz-line-play"]')),6000))throw new Error('the card\'s line did not come');await b.settle(1600);};
    const K={back:async()=>{}};
    await one(b,T,'Play the line, then Next card',{ready:solve,go:async()=>{await tap(b,'Play the line');},tap:()=>tap(b,'Next card'),want:B.fen,says:'the next card is up',wait:[250],...K});
    await one(b,T,'Play the line, then Reset between two of its moves',{ready:solve,go:async()=>{await tap(b,'Play the line');await end(b,1,true);},tap:()=>tap(b,'Reset'),want:L1.f[0],says:'the board is back at his move',wait:[900],...K});
    await one(b,T,'he plays on, then Next card before the reply',{ready:async()=>{await solve();await tap(b,'Next move of the line');},go:async()=>{await b.move(L1.m[1][0],L1.m[1][1],0);},tap:()=>tap(b,'Next card'),want:B.fen,says:'the next card is up',wait:[600],...K});
    await one(b,T,'he plays on, then a step back before the reply',{ready:async()=>{await solve();await tap(b,'Next move of the line');},go:async()=>{await b.move(L1.m[1][0],L1.m[1][1],0);},tap:()=>tap(b,'Previous move of the line'),want:L1.f[1],says:'the board is where he stepped to',wait:[600],...K});
    L.say(b.errs.length===0,'kunal761: TC-PZ18-k zero app errors on a brilliant card',b.errs.slice(0,3));await b.close();}
  // -- online puzzles --
  if(on('online')){const T='kunal761: TC-PZ18-h an online puzzle';
    const LI=(id,pgn,sol)=>{const s=pgn.split(' ');return {game:{pgn},puzzle:{id,rating:1500,initialPly:s.length-1,solution:sol,themes:['mate','short']}};};const O1=LI('AAAAA','e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1',['c4f7','e8e7','c3d5']),O2=LI('BBBBB','e4 e5 Bc4 Nc6 Qh5 Nf6',['h5f7']);
    const play=(j)=>{let g=E.initGame();for(const s of j.game.pgn.split(' '))g=E.makeMove(g,E.findMoveBySAN(g,s));const st=[E.toFEN(g)],af=[],mv=[];j.puzzle.solution.forEach((u,k)=>{const m=E.uciToMove(g,u);g=E.makeMove(g,m);if(k%2)st.push(E.toFEN(g));else{mv.push(sq(m));af.push(E.toFEN(g));}});return {st,af,mv};};const o1=play(O1),o2=play(O2),tr=pz(0);const N=(x,k)=>[x.mv[k],x.af[k],x.st[k+1]];
    const b=await start('kunal761','g506-online');await b.open();const asks=()=>b.page.evaluate(()=>window.__f.length);const come=async(k,j)=>{await b.page.evaluate(([k,j])=>window.__f[k].ok(j),[k,j]);await b.settle(250);};
    const road=async()=>{await b.open();await b.home();await b.tile('Puzzles');await b.settle(400);},ask=async()=>{const n=await asks();await b.tapText(Z.ONLINE);if(!await until(b,async()=>(await asks())>n,3000))throw new Error('Lichess was not asked');return n;};
    const K={wait:false,back:async()=>{}};let k=0;
    await one(b,T,'that comes when it is awaited',{ready:road,go:async()=>{k=await ask();},tap:async()=>{await come(k,O1);await learn(b,o1.st[0]);},want:o1.st[0],next:N(o1,0),says:'it is up',...K});
    await one(b,T,'that comes after Back and Start training',{ready:road,go:async()=>{k=await ask();},tap:async()=>{await tap(b,'Back to Journey');await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,400);await come(k,O1);},want:tr.st[0],next:N(tr,0),says:'the training puzzle stays',...K});
    await one(b,T,'that comes after Back, the Play tab and a new game',{ready:road,go:async()=>{k=await ask();},tap:async()=>{await newGame(b);await come(k,O1);},want:START,next:[['e2','e4'],'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1'],says:'the new game stays',...K});
    await one(b,T,', two asked for and the first one slower',{ready:road,go:async()=>{k=await ask();},tap:async()=>{await tap(b,'Back to Journey');const n=await ask();await come(n,O2);await come(k,O1);},want:o2.st[0],next:[o2.mv[0],o2.af[0]],says:'the one he asked for last is up',...K});
    const up=async()=>{await road();const n=await ask();await come(n,O1);const d=await isAt(b,o1.st[0]);if(d)throw new Error('the online puzzle is not up: '+d);},first=async()=>{await b.move(o1.mv[0][0],o1.mv[0][1],0);};
    await one(b,T,', the wait before its reply, no tap at all',{ready:up,go:first,tap:async()=>{},want:o1.st[1],next:[o1.mv[1],o1.af[1]],says:'the reply is on the board',back:async()=>{}});
    await one(b,T,', the wait before its reply, Reset',{ready:up,go:first,tap:()=>b.tapText(/Reset$/),want:o1.st[0],next:N(o1,0),says:'it is at its start',back:async()=>{}});
    await one(b,T,', the wait before its reply, New daily',{ready:up,go:first,tap:async()=>{const n=await asks();await b.tapText(/^New daily/);await until(b,async()=>(await asks())>n,3000);await come(n,O2);},want:o2.st[0],next:[o2.mv[0],o2.af[0]],says:'the new one is up as it starts',back:async()=>{}});
    await one(b,T,', left for a new game and opened again',{ready:up,go:async()=>{},tap:async()=>{await newGame(b);await b.move('e2','e4',200);await b.home();await b.tile('Puzzles');await b.settle(400);await b.tapText(Z.ONLINE);await b.settle(400);},want:o1.st[0],next:N(o1,0),says:'it is up as it starts',...K});
    await one(b,T,', opened after a step back in a puzzle of the app',{ready:async()=>{await road();await Z.tapBtn(b,Z.FREE,600);await b.move(tr.mv[0][0],tr.mv[0][1],900);await tap(b,'Previous move');await tap(b,'Back to Journey');},go:async()=>{k=await ask();},tap:()=>come(k,O1),want:o1.st[0],next:N(o1,0),says:'it is up',...K});
    L.say(b.errs.length===0,'kunal761: TC-PZ18-k zero app errors on the Online screen',b.errs.slice(0,3));await b.close();}
  // -- Tactics --
  if(on('tactics')){const T='kunal761: TC-PZ18-i Tactics, the wait before the reply,';const app=fs.readFileSync(process.env.CT_APP||path.join(L.ROOT,'app.js'),'utf8');
    const CARDS=(()=>{const i=app.search(/\[\{motif:"Fork"/);if(i<0)return [];let d=0,q=null,j=i;for(;j<app.length;j++){const c=app[j];if(q){if(c==='\\'){j++;continue;}if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`'){q=c;continue;}if('[{('.includes(c))d++;else if(']})'.includes(c)){d--;if(d===0)break;}}try{return vm.runInNewContext('('+app.slice(i,j+1)+')');}catch(e){return [];}})();
    const f=CARDS.findIndex(c=>c.motif==='Fork'),C=CARDS[f]||{},X=CARDS[f+1]||{};const ix=(q)=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0]);const mv=(a,m)=>{const o=a.slice();o[ix(m.to)]=o[ix(m.from)];o[ix(m.from)]='';return o;};const fenOf=(a)=>{let s='';for(let r=0;r<8;r++){let n=0;for(let c=0;c<8;c++){const p=a[r*8+c];if(p){if(n)s+=n;n=0;s+=p;}else n++;}if(n)s+=n;if(r<7)s+='/';}return s;};
    const p0=C.fen?cells(C.fen):[],p2=C.reply?mv(mv(p0,C),C.reply):[],p3=C.then?mv(p2,C.then):[];
    const b=await start('kunal761','g506-tactics');await b.open();await D.states['tactics'](b);await b.settle(500);await learn(b,C.fen);const back=async()=>{await D.states['tactics'](b);await b.settle(300);};
    const ready=async()=>{for(let i=0;i<14&&(await isAt(b,C.fen))!==null;i++)if(!await tapName(b,'Previous motif'))break;let d=await isAt(b,C.fen);if(d){await b.open();await back();d=await isAt(b,C.fen);}if(d)throw new Error('the Fork is not up: '+d);};
    const go=async()=>{await b.move(C.from,C.to,0);};
    await one(b,T,'no tap at all',{ready,go,tap:async()=>{},want:fenOf(p2),next:[[C.then.from,C.then.to],fenOf(p3)],says:'the reply is on the board',back});
    await b.open();await back();
    await one(b,T,'Next motif',{ready,go,tap:()=>tap(b,'Next motif'),want:X.fen,next:[[X.from,X.to],fenOf(mv(cells(X.fen),X))],says:X.motif+' is up as it starts',back});
    await b.open();await back();
    await one(b,T,'Next motif and Previous motif',{ready,go,tap:async()=>{await tap(b,'Next motif');await tap(b,'Previous motif');},want:C.fen,next:[[C.from,C.to],fenOf(mv(p0,C)),fenOf(p2)],says:'the Fork is up as it starts',back});
    await b.open();await back();
    await one(b,T,'Flip',{ready,go,tap:()=>tap(b,'Flip'),want:fenOf(p2),says:'the board is turned and the reply is on it',back});
    await b.open();await back();
    await one(b,T,'the Strategy tab and back',{ready,go,tap:async()=>{await b.tapText(/^Strategy$/);await b.settle(200);await b.tapText(/^Tactics$/);await b.settle(200);},want:fenOf(p2),next:[[C.then.from,C.then.to],fenOf(p3)],says:'the Fork is where he left it, with the reply on the board',back});
    L.say(b.errs.length===0,'kunal761: TC-PZ18-k zero app errors in Tactics',b.errs.slice(0,3));await b.close();}
  // -- a game against someone online, while he is on a puzzle --
  if(on('person')){const T='kunal761: TC-PZ18-j';const tr=pz(nth('g0'));
    // the online game, by a stand-in: o.live a game with clocks (or one of days), o.color his side, o.wait nobody has joined yet. __vc.push is what the server sends next
    const STUB=(o)=>{const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Them'},col=o.color||'w';const doc={id:'g1',code:'ABCDE',status:o.wait?'waiting':'active',moves:[],chat:[],tc:o.live?{init:600,inc:0,label:'10 min'}:{kind:'corr',days:3,label:'3 days'},moveAt:Date.now(),w:col==='w'?me:them,b:col==='w'?them:me};if(o.live)doc.clk={w:600000,b:600000};
      const watch=[];const V=window.__vc={doc,mm:null,push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
      const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:col}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{setTimeout(()=>V.push(d),20);return true;},mmFind:async(tc,cb)=>{V.mm=cb;return true;},mmCancel(){V.mm=null;},gameLeave(){watch.length=0;}};
      const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
    const fens=(l)=>{let g=E.initGame();for(const x of l)g=E.makeMove(g,E.findMoveBySAN(g,x));return E.toFEN(g);};
    const card=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="online-call"]');if(!e)return null;return {t:(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim(),b:[...e.querySelectorAll('button')].map(x=>(x.innerText||x.textContent||'').trim())};});
    const flip=async(b)=>{const d=await b.board();return !!(d&&d.flip);};
    const come=async(b,moves,more)=>{await b.page.evaluate(([m,x])=>window.__vc.push(Object.assign({moves:m,moveAt:Date.now()},x||{})),[moves,more||null]);await b.settle(500);};
    const train=async(b)=>{await b.home();await b.tile('Puzzles');await b.settle(400);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,500);await Z.toPz(b,'g0');await learn(b,tr.st[0]);const d=await isAt(b,tr.st[0]);if(d)throw new Error('the training puzzle is not up: '+d);};
    const goOn=async(b)=>{await b.move(tr.mv[0][0],tr.mv[0][1],200);return !!(await until(b,async()=>(await isAt(b,tr.st[1]))===null,2500));};
    const begin=async(name,o)=>{const b=await start('kunal761',name);await standIn(b.page,STUB,o);await b.open('index.html?g=ABCDE');if(!await until(b,async()=>(await isAt(b,START))===null,8000))throw new Error('the online game is not on the board');return b;};
    const words=(c,re)=>!!c&&re.test(c.t)&&/Your clock is running\./.test(c.t)&&/^Your move in the online game/.test(c.t)&&c.b.join('|')==='Go to the game|Later';
    const run=async(name,o,f)=>{let b=null;const r={};try{b=await begin(name,o);await f(b,r);}catch(e){r.err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
      if(b){L.say(b.errs.length===0&&!(await down(b)),'kunal761: TC-PZ18-k zero app errors, '+name,b.errs.slice(0,3));}return [b,r];};
    { // a game of days: heard, and nothing more
      const [b,r]=await run('g506-days',{},async(b,r)=>{await b.move('e2','e4',500);r.e4=await isAt(b,fens(['e4']));await train(b);await come(b,['e4','e5']);r.pz=await isAt(b,tr.st[0]);r.card=await card(b);r.mv=await goOn(b);await tap(b,'Back to Journey');await b.tab('Play');await b.settle(500);r.game=await isAt(b,fens(['e4','e5']));});
      L.say(!r.err&&r.e4===null&&r.pz===null&&!r.card&&r.mv,T+' a game of days: his opponent\'s 1...e5 comes while he is on a puzzle: the puzzle '+(r.pz?'is WRONG: '+r.pz:'stays as it is')+(r.mv?', and its next move is played':', and NO MOVE IS POSSIBLE')+(r.card?', but a card says a clock is running':'')+(r.err?' ('+r.err+')':''),r);
      L.say(!r.err&&r.game===null,T+' and back in Play the game stands after 1.e4 e5'+(r.game?' - NOT: '+r.game:''),r);if(b)await b.close();}
    { // his clock runs: he is told at once; Later; told again; Go to the game
      const [b,r]=await run('g506-live',{live:true},async(b,r)=>{await b.move('e2','e4',500);r.e4=await isAt(b,fens(['e4']));r.none=await card(b);await train(b);r.none2=await card(b);await come(b,['e4','e5']);r.pz=await isAt(b,tr.st[0]);r.card=await card(b);await b.shot('506-online-call-on-a-puzzle');
        await Z.tapBtn(b,/^Later$/,300);r.gone=await card(b);r.mv=await goOn(b);await tap(b,'Back to Journey');await b.home();await b.settle(300);r.still=await card(b);await come(b,['e4','e5','Nf3','Nc6']);r.home=await card(b);await b.shot('506-online-call-on-home');
        await Z.tapBtn(b,/^Go to the game$/,500);r.after=await card(b);r.game=await isAt(b,fens(['e4','e5','Nf3','Nc6']));await b.move('f1','b5',400);r.next=await isAt(b,fens(['e4','e5','Nf3','Nc6','Bb5']));});
      L.say(!r.err&&r.e4===null&&!r.none&&!r.none2&&words(r.card,/Them played e5\./),T+' his clock runs: his opponent\'s 1...e5 comes while he is on a puzzle, and he is told at once'+(r.card?': "'+r.card.t+'"':' - NOT: no card')+(r.err?' ('+r.err+')':''),r);
      L.say(!r.err&&r.pz===null&&!r.gone&&r.mv,T+' the puzzle under the card '+(r.pz?'is WRONG: '+r.pz:'stays as it is')+'; Later puts the card away'+(r.mv?', and the puzzle\'s next move is played':', and NO MOVE IS POSSIBLE'),r);
      L.say(!r.err&&!r.still&&words(r.home,/Them played \S*c6\./)&&!r.after&&r.game===null&&r.next===null,T+' their next move is told again, on Home; Go to the game opens it after 2...Nc6'+(r.game?' - NOT: '+r.game:'')+(r.next===null?', and his move is played':', and NO MOVE IS POSSIBLE: '+r.next),r);if(b)await b.close();}
    { // he has Black: a friend joins while he is on a puzzle
      const [b,r]=await run('g506-black',{live:true,color:'b',wait:true},async(b,r)=>{r.f0=await flip(b);await train(b);r.f1=await flip(b);await come(b,[],{status:'active'});r.f2=await flip(b);r.pz=await isAt(b,tr.st[0]);r.none=await card(b);await come(b,['e4']);r.f3=await flip(b);r.pz2=await isAt(b,tr.st[0]);r.card=await card(b);
        await Z.tapBtn(b,/^Go to the game$/,500);r.f4=await flip(b);r.game=await isAt(b,fens(['e4']));await b.move('e7','e5',400);r.next=await isAt(b,fens(['e4','e5']));});
      L.say(!r.err&&!r.f1&&!r.f2&&!r.f3&&r.pz===null&&r.pz2===null&&!r.none&&words(r.card,/Them played e4\./),T+' he has Black: a friend joins, then plays 1.e4, while he is on a puzzle: '+((r.f2||r.f3)?'the puzzle\'s board is TURNED':'its board is not turned')+', and the card comes with his move, not before'+(r.err?' ('+r.err+')':''),r);
      L.say(!r.err&&!!r.f0&&!!r.f4&&r.game===null&&r.next===null,T+' Go to the game: '+(r.f4?'Black is at the bottom':'WHITE is at the bottom')+', after 1.e4'+(r.game?' - NOT: '+r.game:'')+(r.next===null?', and his 1...e5 is played':', and NO MOVE IS POSSIBLE: '+r.next),r);if(b)await b.close();}
    { // from a game against the computer, which is kept
      const [b,r]=await run('g506-two',{live:true},async(b,r)=>{await b.move('e2','e4',500);await P.states['cpu-m0'](b);await b.move('d2','d4',0);r.two=await until(b,()=>b.page.evaluate(()=>{const k=JSON.parse(localStorage.getItem('ct_keptgame')||'null');return !!k&&(k.mv||[]).length>=2;}),20000);
        const at=await pics(b);await come(b,['e4','e5']);r.same=JSON.stringify(await pics(b))===JSON.stringify(at);r.card=await card(b);await Z.tapBtn(b,/^Go to the game$/,600);r.game=await isAt(b,fens(['e4','e5']));await b.move('g1','f3',400);r.next=await isAt(b,fens(['e4','e5','Nf3']));r.kept=await b.page.evaluate(()=>{const k=JSON.parse(localStorage.getItem('ct_keptgame')||'null');return k?{opp:k.opp,n:(k.mv||[]).length}:null;});});
      L.say(!r.err&&!!r.two&&r.same&&words(r.card,/Them played e5\./),T+' he is in a game against the computer: the card comes there too, and that board '+(r.same?'stays as it is':'is MOVED')+(r.err?' ('+r.err+')':''),r);
      L.say(!r.err&&r.game===null&&r.next===null&&!!r.kept&&r.kept.opp==='computer'&&r.kept.n>=2,T+' Go to the game: the online game after 1.e4 e5'+(r.game?' - NOT: '+r.game:'')+(r.next===null?', his move is played':', NO MOVE IS POSSIBLE: '+r.next)+', and the game against the computer is kept ('+JSON.stringify(r.kept)+')',r);if(b)await b.close();}
    { // a match found while he is on a puzzle
      const c=await start('kunal761','g506-match');await standIn(c.page,STUB,{live:true});const m={};
      try{await c.open();await c.settle(600);await P.states['online-continue'](c);await c.settle(600);await Z.tapBtn(c,/^\u26a1 Quick match/u,400);m.ask=await c.page.evaluate(()=>!!window.__vc.mm);await train(c);await c.page.evaluate(()=>window.__vc.mm&&window.__vc.mm({id:'g1',color:'w'}));await c.settle(650);
        m.pz=await isAt(c,tr.st[0]);m.card=await card(c);await Z.tapBtn(c,/^Later$/,300);m.mv=await goOn(c);await tap(c,'Back to Journey');await c.tab('Play');await c.settle(500);m.game=await isAt(c,START);}catch(e){m.err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
      L.say(!m.err&&m.ask&&m.pz===null&&!!m.card&&/^Match found You have White against Them\. Your clock is running\./.test(m.card.t)&&m.card.b.join('|')==='Go to the game|Later' /* RE-KEYED batch 18 PL16: the card says Match found and his side; "Match found: your game is in Play." is gone, it was not so after another game was started */&&m.mv,T+' a match is found while he is on a puzzle: '+(m.card?'"'+m.card.t+'"':'NO CARD')+'; the puzzle '+(m.pz?'is WRONG: '+m.pz:'stays as it is')+(m.mv?', and its next move is played':', and NO MOVE IS POSSIBLE')+(m.err?' ('+m.err+')':''),m);
      L.say(!m.err&&m.game===null,T+' and in Play the new game is at its start'+(m.game?' - NOT: '+m.game:''),m);
      L.say(c.errs.length===0,'kunal761: TC-PZ18-k zero app errors when a match is found',c.errs.slice(0,3));await c.close();}}
},'506');
