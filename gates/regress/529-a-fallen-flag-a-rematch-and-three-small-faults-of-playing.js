'use strict';
// GEOMETRY: nothing in arms (a), (b), (c), (d) and (g) depends on the screen, so his phone (kunal761, 375x761 with insets, R19) is the one size; (e) is about a sideways column narrower
// than its line and is read in two windows, each reached by turning the phone in the middle of a game: 660x320 (a column drawn 302 wide) and 568x320 (210, the smallest phone): see LINES.
// THE ENGINE BRANCH: no launch names ct_pool. The computer in (e) and (f) is Pip, the app's own engine; the other arms need none.
// gates/regress/529-a-fallen-flag-a-rematch-and-three-small-faults-of-playing.js - PL15. TC-PL15a..g. US-R342.
//
// WHY [batch 18, jobs/five-small-faults-of-playing-online-and-from-a-lesson-2026-12-23; the last read's PA7, PA13, PA18, PA19, PA20]: online, a player whose clock was at nothing
// could still move for the 15 seconds the automatic end waits (with 1+1, 2+1 or 3+1 the added seconds were counted first), and a mate given after the flag beat the loss on time; a rematch
// was never counted in the rating; Play this position from a lesson numbered its moves from 1; sideways at 568x320 the line over the moves was cut before the word that matters; Online in the
// menu's Game setup threw the kept game away.
//   a  (node) the app's own test for a move after the flag, over every kind of late move and 400 random ones: it writes the loss on time (a draw against a side that cannot mate) and nothing
//      else, the very fields Claim win writes, so the two in either order leave one record; with a tenth of a second left, no clock or days for a move it stands aside
//   b  on his phone, his flag down: a move with 1+1 and a mate without added seconds are not played, and the game is lost on time
//   c  the winner's phone claims the same game: the same fields; and a move in time still gets its second
//   d  a rematch is counted in the rating, once each, on the phone that accepts it, and the first game stays counted once
//   e  660x320 and 568x320: a line longer than the column stands whole - on one line of 12 where that holds it (660x320), else on two (568x320) - between the bar and the graph, and
//      nothing round it moves
//   f  after 1.e4 e5 2.Nf3 Nc6 in the Italian lesson, Play this position numbers the next move 3
//   g  the menu's Online keeps the kept game, in one tap; a finished game, which nothing keeps, still asks
// HOW, AND ITS LIMIT: gate 103's stand-in window.CTCloud (the real bridge is blocked here), one phone at a time; that both phones write the same is read off what each writes.
// NOT COVERED: two real phones, a multi-day game's claim (gate 449), real touch.
// CONTROLS: gates/pairs/jobs/five-small-faults-of-playing-online-and-from-a-lesson-2026-12-23.json.
// CONTROL-RECORD: c33d8904 2026-12-24 total=4 red=1 scope=env:CT_G529_ARMS=unit how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/five-small-faults-of-playing-online-and-from-a-lesson-2026-12-23.json, break added-seconds-first-and-a-rematch-is-the-same-game: with added seconds the flag is not read before the move, so the late move is played; and a rematch is counted under the first game's id, so it never counts - red: TC-PL15a; the code as it stands 4 of 4 in the same scope
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const P=require('../drive/play');
const K=require('../drive/kept');
const D=require('../drive/lesson');
const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G529_ARMS||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL='kunal761';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
async function until(b,ms,ok){for(let t=0;t<ms;t+=150){const v=await ok();if(v)return v;await b.settle(150);}return null;}

// ── (a) the app's own function, read out of chess.jsx ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
function unit(){
  process.env.CT_EXTRACT_ALLOW_STALE='1';const E=require('../engine-extract');
  const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');
  const take=(n)=>{const a=src.findIndex(l=>new RegExp('^(function|const) '+n+'\\b').test(l));if(a<0)return null;let z=a+1;while(z<src.length&&!/^(async function|function|const|let|var)\s|^\/[/*]/.test(src[z]))z++;return src.slice(a,z).join('\n');};
  const names=['mateLeft','flagEnd','onlineFlagEnd','onlineOut'],got=names.map(take),miss=names.filter((n,i)=>!got[i]);
  L.say(!miss.length,'TC-PL15a the test for a move after the flag is in chess.jsx ('+(miss.length?'missing: '+miss.join(', '):'all read')+')',{miss});if(miss.length)return;
  const F=Function(got.join('\n')+'\nreturn {onlineOut,onlineFlagEnd};')();
  const play=(sans)=>{let g=E.initGame();for(const s of sans)g=E.makeMove(g,E.findMoveBySAN(g,s));return g;};
  const NOW=5e6;const rec=(auth,sans,left,ms,inc)=>({moves:sans,result:null,status:'active',tc:{kind:'live',init:60,inc},clk:Object.assign({w:33000,b:33000},{[auth.turn]:left}),moveAt:NOW-ms});
  // the side that cannot mate, said here again and not read off the app: no pawn, rook or queen, and one bishop or knight at most, or bishops all on one colour
  const poor=(bd,c)=>{const m=[];for(let r=0;r<8;r++)for(let q=0;q<8;q++){const p=bd[r][q];if(p&&p.c===c&&p.t!=='k')m.push([p.t,(r+q)%2]);}return m.length<2?m.every(x=>x[0]==='b'||x[0]==='n'):m.every(x=>x[0]==='b'&&x[1]===m[0][1]);};
  const want=(auth)=>({result:poor(auth.board,auth.turn==='w'?'b':'w')?'1/2-1/2':(auth.turn==='w'?'0-1':'1-0'),status:'over',endBy:'time'});
  const bad=[];let n=0;const late=(name,auth,sans,san,left,ms,inc)=>{const mv=E.findMoveBySAN(auth,san);if(!mv){bad.push([name,'no such move '+san]);return;}n++;const og=rec(auth,sans,left,ms,inc);const w=F.onlineOut(og,auth,NOW),claim=F.onlineFlagEnd(auth.board,auth.turn);
    const one=Object.assign({},og,w,claim),two=Object.assign({},og,claim,w);if(!same(w,want(auth))||!same(w,claim)||!same(one,two)||!same(one.moves,sans))bad.push([name,san,w,claim]);};
  const M=['e4','e5','Qh5','Nc6','Bc4','Nf6'],ST=['e3','a5','Qh5','Ra6','Qxa5','h5','h4','Rah6','Qxc7','f6','Qxd7+','Kf7','Qxb7','Qd3','Qxb8','Qh7','Qxc8','Kg6'];
  for(const inc of [0,1,2,3,30])for(const [left,ms] of [[400,2400],[400,14000],[1000,1000],[0,1]]){
    late('a quiet move',play(['e4','e5']),['e4','e5'],'Nf3',left,ms,inc);late('a mate',play(M),M,'Qxf7#',left,ms,inc);late('a mate by Black',play(['f3','e5','g4']),['f3','e5','g4'],'Qh4#',left,ms,inc);late('a stalemate',play(ST),ST,'Qe6',left,ms,inc);
    for(const [name,fen,san] of [['the last rook taken','7k/8/8/4r3/3K4/8/8/8 w - - 0 1','Kxe5'],['against a lone king','8/8/8/4k3/8/8/3Q4/4K3 w - - 0 1','Qd3'],['against a king and knight','8/8/3n4/4k3/8/8/3Q4/4K3 w - - 0 1','Qxd6+']]){const g=E.fromFEN(fen);if(E.findMoveBySAN(g,san))late(name,g,[],san,left,ms,inc);else bad.push([name,'cannot be played']);}
  }
  let seed=20261223;const rnd=(k)=>{seed=(Math.imul(seed,1103515245)+12345)&0x7fffffff;return seed%k;};let draws=0,plies=0;
  const FEW=['4k3/8/8/3b4/8/8/3Q4/4K3 w - - 0 1','4k3/8/2n5/8/8/8/3R4/4K3 w - - 0 1','4k3/3r4/8/8/8/2N5/8/4K3 b - - 0 1','4k3/8/8/2bb4/8/8/4P3/4K3 w - - 0 1','4k3/p7/8/8/8/2B5/8/4K3 b - - 0 1'];
  for(let i=0;i<400;i++){let g=i%2?E.fromFEN(FEW[(i>>1)%FEW.length]):E.initGame();const len=i%2?rnd(24):2+rnd(90);for(let j=0;j<len;j++){const l=E.getLegal(g);if(!l.length)break;const nx=E.makeMove(g,l[rnd(l.length)]);if(!E.getLegal(nx).length)break;g=nx;}const l=E.getLegal(g),m=l[rnd(l.length)];plies+=g.history.length;if(want(g).result==='1/2-1/2')draws++;
    n++;const og=rec(g,[],rnd(3000),3000+rnd(12000),rnd(4)),w=F.onlineOut(og,g,NOW);if(!m||!same(w,want(g)))bad.push(['random '+i,E.toFEN(g),w]);}
  L.say(n>=540&&plies>8000&&draws>=15,'TC-PL15a DENOMINATOR '+n+' late moves: quiet ones, mates by either colour, a stalemate, a last rook taken, and 400 random ones ('+plies+' half moves played before them, '+draws+' against a side that cannot mate)',{n,plies,draws});
  L.say(!bad.length,'TC-PL15a out of time nothing of the move is written: the loss on time, or the draw against a side that cannot mate, in the very fields a claim writes, and the two in either order leave one record',bad.slice(0,4));
  const ok=[];for(const inc of [0,1,3])for(const [sans,left,ms] of [[['e4','e5'],400,300],[M,400,300],[['e4'],1,0],[[],60000,59999]]){const w=F.onlineOut(rec(play(sans),sans,left,ms,inc),play(sans),NOW);if(w!==null)ok.push([inc,left,ms,w]);}
  for(const tc of [null,{kind:'corr',days:3}]){const w=F.onlineOut({moves:['e4','e5'],tc,moveAt:NOW-9e8},play(['e4','e5']),NOW);if(w!==null)ok.push([tc,w]);}
  L.say(!ok.length,'TC-PL15a a tenth of a second is enough, whatever is added; and a game with no clock, or with days for a move, has no flag here',ok);
}

// ── (b), (c), (d) the stand-in cloud ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const STUB=(cfg)=>{
  const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Them'};const seat=(p)=>({uid:p.uid,name:p.name,rating:800});
  const doc={id:'g1',code:'ABCDE',status:'active',moves:cfg.moves,chat:[],tc:{kind:'blitz',init:60,inc:cfg.inc,label:'1 min'},clk:{w:60000,b:60000},moveAt:Date.now()-cfg.sinceMs,w:seat(cfg.meWhite?me:them),b:seat(cfg.meWhite?them:me)};
  const t0=doc.moveAt,watchers=[],pushes=[];const deliver=()=>{const snap=JSON.parse(JSON.stringify(doc));for(const cb of watchers)try{cb(snap);}catch(e){}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:cfg.meWhite?'w':'b'}),gameWatch(id,cb){watchers.push(cb);setTimeout(deliver,30);return ()=>{};},
    gamePush:async(id,d)=>{pushes.push(JSON.parse(JSON.stringify(Object.assign({at:Date.now()},d))));Object.assign(doc,d);setTimeout(deliver,20);return true;}};
  window.__vc={doc,pushes,t0,them(d){Object.assign(doc,d);deliver();}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
};
const wrote=(b)=>b.page.evaluate(()=>window.__vc.pushes.map(p=>{const {at,...d}=p;return d;}));
const pieceAt=(b,sq)=>b.page.evaluate((sq)=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const kids=[...g.children].slice(0,64);
  const flip=/h/.test(kids[56].innerText||'');let r=8-(+sq[1]),c='abcdefgh'.indexOf(sq[0]);if(flip){r=7-r;c=7-c;}return !!kids[r*8+c].querySelector('img');},sq);
const card=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(d=>d.children.length===0&&/^(You lost|You won!|Draw|Draw agreed)$/.test((d.innerText||'').trim())&&d.getBoundingClientRect().width>0)[0];const s=e&&e.nextElementSibling;return e?((e.innerText||'').trim()+(s?' '+(s.innerText||'').trim():'')):null;});
async function join(name,cfg,store){const b=await L.launch({geo:FULL,name:'g529-'+name,store:store||{}});await standIn(b.ctx,STUB,cfg);await b.open('index.html?g=ABCDE');const ok=await b.page.waitForSelector('[data-ct="online-talk-open"]',{state:'attached',timeout:20000}).then(()=>true).catch(()=>false);/* the sign of a joined game: Video call until ON8 (#557), which a stranger has not */await b.settle(300);return {b,ok};}
const end=(d)=>d?{result:d.result,status:d.status,endBy:d.endBy}:null;
async function lateMoves(){
  let mine=null;
  for(const [id,name,cfg,mv,want] of [['b','1 minute and a second a move, White, 1.e4 three seconds after his flag',{meWhite:true,inc:1,sinceMs:62000,moves:[]},['e2','e4'],'0-1'],['b','1 minute, Black, the mate 2...Qh4 after his flag',{meWhite:false,inc:0,sinceMs:62000,moves:['f3','e5','g4']},['d8','h4'],'1-0']]){
    const T='TC-PL15'+id+' '+name+': ';const {b,ok}=await join('late',cfg);
    const before=await wrote(b),down=await b.page.evaluate(()=>Date.now()-window.__vc.t0-60000);await b.move(mv[0],mv[1],700);const w=await wrote(b),stood=await pieceAt(b,mv[0]),went=await pieceAt(b,mv[1]),c=await card(b);
    L.say(ok&&!before.length&&down>0&&down<14000,T+'DENOMINATOR the game is open, his flag has been down for '+Math.round(down/100)/10+' s and nothing is written yet',{ok,before,down});
    const last=w[w.length-1]||null;if(cfg.inc)mine=end(last);
    L.say(w.length===1&&same(end(last),{result:want,status:'over',endBy:'time'})&&!last.moves,T+'what his phone writes is the loss on time and no move: '+JSON.stringify(last),w);
    L.say(stood&&!went&&/^You lost on time$/.test(c||''),T+'the piece stands where it stood and the card says so ("'+c+'")',{stood,went,c});
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
  }
  {const T='TC-PL15c the winner\'s phone, the same game: ';const {b,ok}=await join('claim',{meWhite:false,inc:1,sinceMs:63000,moves:[]});let tapped=true;await b.tapText(/^Claim win \(Them ran out of time\)$/).catch(()=>{tapped=false;});await b.settle(600);const w=await wrote(b),last=w[w.length-1]||null;
    L.say(ok&&tapped&&!!mine&&same(end(last),mine)&&Object.keys(last).length===3,T+'Claim win writes what the late mover\'s phone wrote, field for field: '+JSON.stringify(last)+' and '+JSON.stringify(mine),{w,mine});await b.close();}
  {const T='TC-PL15c in time: ';const {b,ok}=await join('intime',{meWhite:true,inc:1,sinceMs:10000,moves:[]});await b.move('e2','e4',600);const r=await b.page.evaluate(()=>({p:window.__vc.pushes,t0:window.__vc.t0}));const p=r.p[0]||{};const left=60000-((p.moveAt||0)-r.t0);
    L.say(ok&&r.p.length===1&&same(p.moves,['e4'])&&!p.result&&!!p.clk&&p.clk.w===left+1000&&p.clk.b===60000&&await pieceAt(b,'e4'),T+'the move is played and written, with the '+(p.clk&&Math.round((p.clk.w-left)))+' ms added to the '+Math.round(left/100)/10+' s he had',r.p);await b.close();}
}
async function rematch(){
  const T='TC-PL15d a rematch: ';const {b,ok}=await join('rematch',{meWhite:true,inc:0,sinceMs:1000,moves:['e4','e5']});
  const read=()=>b.page.evaluate(()=>{const j=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};return {rated:j('ct_rated')||[],r:j('ct_rating'),live:!window.__vc.doc.result,moves:window.__vc.doc.moves.length};});
  const them=async(d)=>{await b.page.evaluate((d)=>window.__vc.them(d),d);await b.settle(700);};const WON={result:'1-0',status:'over',endBy:'resign',resignedBy:'b'};
  await them(WON);const a=await read();await them(WON);const a2=await read();
  /* MENDED (batch 18, B4, the first run of this arm in a browser): this line asked for a rating over 800, the rating the stand-in cloud gives both seats. The phone's own rating was never
     that: a new player starts at RATING_START (400 since #349) and the win's 28 points - K 56 against an equal seat, reckoned from the two ratings in the game record - are added to it, so the
     line read 428 and was red while every line after it, which compares one reading with the next, passed. It now asks that the rating rose from the app's own start, read from chess.jsx. */
  const START=+((/\bconst RATING_START=(\d+)/.exec(fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8'))||[])[1]||0);
  L.say(ok&&START>0&&a.rated.length===1&&!!a.r&&a.r.n===1&&a.r.r>START&&same(a,a2),T+'DENOMINATOR the first game, won, is counted once ('+(a.r&&Math.round(a.r.r))+' after '+(a.r&&a.r.n)+' game, up from the '+START+' a new player starts at), a second delivery of it changes nothing',{a,a2,START});
  await them({rematchBy:'b'});let took=true;await b.tapText(/^Accept rematch$/).catch(()=>{took=false;});await b.settle(700);const c=await read();
  L.say(took&&c.live&&c.moves===0&&same(c.rated,a.rated)&&same(c.r,a.r),T+'DENOMINATOR they ask, he accepts, a new game is on the board and nothing is counted yet',c);
  await them({moves:['d4','d5'],...WON});const d=await read();await them(WON);await them({chat:[]});const d2=await read();
  L.say(!!d.r&&d.r.n===2&&d.r.r>c.r.r&&d.rated.length===2&&d.rated[0]===a.rated[0]&&same(d,d2),T+'the rematch, won, is counted too, and once: '+(c.r&&Math.round(c.r.r))+' to '+(d.r&&Math.round(d.r.r))+' after '+(d.r&&d.r.n)+' games',{d,d2});
  await them({rematchBy:'b'});await b.tapText(/^Accept rematch$/).catch(()=>{});await b.settle(600);await them({moves:['c4','c5'],result:'0-1',status:'over',endBy:'resign',resignedBy:'w'});const e=await read();
  L.say(!!e.r&&e.r.n===3&&e.r.r<d.r.r&&e.rated.length===3&&new Set(e.rated).size===3,T+'and a second rematch, lost: '+(e.r&&Math.round(e.r.r))+' after '+(e.r&&e.r.n)+' games',e);
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
}

// ── (e) the line over the moves, sideways ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const LINE=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return q.height<1?null:{l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom)};};const q=k=>[...document.querySelectorAll('[data-ct="'+k+'"]')].find(e=>e.getBoundingClientRect().height>0)||null;
  const e=q('play-opening');if(!e)return null;const t=(e.innerText||'').replace(/\s+/g,' ').trim();const cs=getComputedStyle(e);const c=document.createElement('canvas').getContext('2d');c.font='600 13px '+cs.fontFamily;
  const g=document.createRange();g.selectNodeContents(e);const rows=[];for(const y of g.getClientRects()){if(y.width<1)continue;const m=(y.top+y.bottom)/2;const o=rows.find(z=>Math.abs((z.t+z.b)/2-m)<5);if(o){o.l=Math.min(o.l,y.left);o.r=Math.max(o.r,y.right);}else rows.push({t:y.top,b:y.bottom,l:y.left,r:y.right});}
  const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,z)=>z.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  return {t:t==='\u00a0'?'':t,need:r1(c.measureText(t).width),fs:parseFloat(cs.fontSize),op:+cs.opacity,rows:rows.map(z=>({l:r1(z.l),t:r1(z.t),r:r1(z.r),b:r1(z.b)})),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,box:R(e),around:{bar:R(q('pbar-top')),slot:R(q('play-context')),graph:R(q('play-graph')),moves:R(q('play-moverow')),his:R(q('pbar-bottom')),row:R(q('play-ctlrow')),board:R(bd)}};};
// TWO WINDOWS, EACH REACHED AS A PLAYER REACHES IT, BY TURNING THE PHONE IN THE MIDDLE OF A GAME [mended batch 18, B4, with the red of this arm's first run in a browser]:
// THE WINDOWS WERE 568x320 (this 302) AND 480x320 (250) UNTIL batch 18 WB6 (B5): the column of a small phone gives way to the board now, so at 568x320 the board is 320 of 320 and the column
// is drawn 210. The column of 302 that asks for 320, where the fault stood, is 660x320's, and the narrow one is the smallest phone's own.
//   660x320  the column this arm read from the start, and where the fault stood: it asks for 320 (sideW) and is drawn 302 wide, for the eval bar beside the board
//            takes its 18 out of it. 'The knight on f6 attacks your pawn on e4.' needs 310.6 - wider than the column, narrower than what the column asks for. The app tested the width it
//            asks for, took the line to fit and cut it (the red on c3d44714). It stands whole on one line of 12 now (286.7 wide), on the row's own line.
//   568x320  the smallest phone there is, a column of 210: the same line takes two lines of 12 there, in the row's 18 and the gaps over and under it (99 to 129, the bar's foot to the graph).
// What stands under the line is the eval graph where it is drawn, else the moves' row: the line must end above whichever it is.
// (WITHDRAWN, 91b20930's second window: it read 320x568 turned beside "568x320 with his insets kept" and found the two alike to the point - board 228, column 302, bar to 99, graph from 129.
// The launch's insets change nothing sideways here, so that was one window read twice, and its note that no phone is shaped so was wrong.)
const LINES={'660x320':{w:660,h:320},'568x320':{w:568,h:320}};
async function line(cell){
  const C=LINES[cell],T='TC-PL15e '+cell+', against Pip: ';const b=await L.launch({geo:FULL,name:'g529-line-'+cell});await b.open();const seen=[];
  const wide=(s)=>s.around.slot.r-s.around.slot.l,under=(s)=>s.around.graph||s.around.moves;
  const watch=async(ms)=>{for(let t=0;t<ms;t+=150){const m=await b.page.evaluate(LINE);if(m&&m.around.slot&&!seen.some(s=>s.t===m.t&&same(s.around,m.around)))seen.push(m);await b.settle(150);}};
  try{await P.states['cpu-m0'](b);await b.page.setViewportSize({width:C.w,height:C.h});await b.settle(1500);await watch(300);
    for(const [f,t] of [['e2','e4'],['g1','f3'],['f1','c4'],['d2','d3'],['b1','c3']]){if(seen.some(s=>s.op===1&&!/thinking\u2026$/.test(s.t)&&s.need>wide(s)))break;   /* until a long line that stays was shown: in the narrow column the passing 'thinking' line is a long one too, and it is read with the rest */await b.move(f,t,0).catch(()=>{});await watch(2600);}
  }catch(e){L.note(T+String(e).slice(0,160));}
  const long=seen.filter(s=>s.op===1&&s.need>wide(s)),short=seen.filter(s=>s.need<=wide(s));const z=long.slice().sort((a,c)=>c.need-a.need)[0]||null;
  L.say(long.length>0&&short.length>0&&!!z&&!!z.around.bar&&!!under(z),T+'DENOMINATOR a line longer than the column was shown'+(z?' ("'+z.t+'", '+z.need+' in '+Math.round(wide(z))+')':'')+' and one that is not ("'+(short[0]&&short.map(s=>s.t).sort((a,c)=>c.length-a.length)[0])+'"), with the bar over it and '+(z&&z.around.graph?'the graph':'the moves')+' under it',seen.map(s=>[s.t,s.need,Math.round(wide(s))]));
  if(process.env.CT_G529_SHOT&&z)await b.shot(process.env.CT_G529_SHOT+'-'+cell);
  if(z&&z.around.bar&&under(z)){const bad=long.filter(s=>s.cut||s.rows.length>2||s.fs<12||s.rows.some(r=>r.l<s.around.slot.l-0.5||r.r>s.around.slot.r+0.5||r.t<s.around.bar.b||r.b>under(s).t));
    L.say(!bad.length,T+'the whole of each of the '+long.length+' stands in at most 2 lines of 12 or more, inside the column, between the bar ('+z.around.bar.b+') and what is under it ('+under(z).t+'): "'+z.t+'" in '+z.rows.length+' of '+z.fs+', '+z.rows.map(r=>r.t+'..'+r.b).join(' and '),bad.map(s=>({t:s.t,cut:s.cut,fs:s.fs,rows:s.rows,around:s.around})));
    const base=(short[0]||z).around,moved=seen.filter(s=>!same(s.around,base)).map(s=>[s.t,s.around]);
    L.say(!moved.length,T+'the board, both bars, the graph, the moves and the button row stand where they stood under a short line, in all '+seen.length+' readings',{base,moved:moved.slice(0,2)});}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
}

// ── (f) the lesson's position ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function lesson(){
  const T='TC-PL15f Italian Game, 1.e4 e5 2.Nf3 Nc6, Play this position: ';const b=await L.launch({geo:FULL,name:'g529-lesson'});await b.open();
  try{await D.states['practice-correct'](b);await b.move('g1','f3',1300);const at=[await pieceAt(b,'f3'),await pieceAt(b,'c6')];await D.tapBtn(b,/^More for this lesson$/,500);await b.tapCt('learn-play-position',900);
    L.say(at[0]&&at[1]&&!(await D.inLesson(b)),T+'DENOMINATOR the lesson stood after 2...Nc6 and its position is a game now',{at});
    await b.move('f1','c4',500);const mv=await until(b,4000,()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="moves-panel"],[data-ct="play-moverow"]')].map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()).find(t=>/Bc4/.test(t));return e||null;}));
    const m=/(\d+)\s*[.\u2026]+\s*Bc4/.exec(mv||'');L.say(!!m&&m[1]==='3',T+'the first move reads "'+(m&&m[0])+'"',{mv});
  }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
}

// ── (g) Online in the menu's Game setup ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/* MENDED (batch 18, B4, the first run of this arm in a browser): the record's position ended '0 2', the move counters of a full FEN. The app's toFEN ends every position '0 1', and keptRead
   trusts nothing: it plays the moves again and takes the record only when they lead to the very position written beside them. So this record read as no kept game, Home drew no row and the
   arm stopped there ('no row on Home'). It is written as the app writes it now. */
const KEPT={v:1,id:'g529',at:1,opp:'human',pc:'w',elo:800,bot:null,tc:{label:'5 min',init:300,inc:0},clk:{w:200000,b:100000,run:true},start:null,began:true,mv:['e2e4','e7e5'],fen:'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1'};
const toOnline=async(b)=>{const e=b.page.locator('[data-ct="setup-opp-online"]').last();await e.scrollIntoViewIfNeeded();await e.click();await b.settle(500);return b.page.evaluate(()=>({asks:/Tap again to discard/.test(document.body.innerText||''),board:[...document.querySelectorAll('[data-ct="setup-opp-online"]')].some(e=>e.getBoundingClientRect().height>0)}));};
async function menu(){
  {const T='TC-PL15g the menu\'s Online over a game in progress: ';const b=await L.launch({geo:FULL,name:'g529-kept',store:{[K.KEY]:KEPT,ct_demodone:'1'}});await b.open();
    try{await K.tapRow(b);await b.settle(300);const n=(await K.rec(b)||{}).id;await b.tapCt('play-menu',600);const one=await toOnline(b);if(one.board)await toOnline(b);const k=await K.rec(b);
      L.say(n==='g529'&&!one.asks&&!one.board,T+'one tap goes online, nothing is lost, so nothing is asked',one);
      await K.reopen(b,300);const r=await K.row(b);
      L.say(!!k&&k.id==='g529'&&k.mv.join()==='e2e4,e7e5'&&k.clk.w>150000&&!!r,T+'the game is kept, with its clocks, and Home offers it ("'+(r&&r.say)+'")',{k:k&&{id:k.id,mv:k.mv,clk:k.clk},r:r&&r.say});
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
    L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();}
  {const T='TC-PL15g the menu\'s Online over a finished game: ';const b=await L.launch({geo:FULL,name:'g529-over'});await b.open();
    try{await K.clockGame(b,{pp:1});for(const [f,t] of [['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']])await b.move(f,t,250);await b.settle(3600);await b.tapCt('play-menu',600);const one=await toOnline(b);
      L.say(one.asks&&one.board,T+'nothing keeps it, so one tap asks first',one);
    }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
    await b.close();}
}

L.run(async()=>{
  if(runs('unit'))unit();
  if(runs('late'))await lateMoves();
  if(runs('rematch'))await rematch();
  if(runs('line')){await line('660x320');await line('568x320');}
  if(runs('lesson'))await lesson();
  if(runs('menu'))await menu();
},'529-a-fallen-flag-a-rematch-and-three-small-faults-of-playing');
