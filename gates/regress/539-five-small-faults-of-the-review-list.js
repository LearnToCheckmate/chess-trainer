'use strict';
// GEOMETRY [batch 18 B1, RV75]: his phone (kunal761, 375x761 with insets, R19), and the narrowest named phone (se, 320x568) for the two things that
// are words in a small room: the Add games line and the button at the list's end.
// THE ENGINE BRANCH: no line here asks an engine for anything; ct_pool is 3 as on his phone, and no review is started.
// gates/regress/539-five-small-faults-of-the-review-list.js - THE REVIEW LIST: NEW GAMES ARE COUNTED WITHOUT HOLDING THE PAGE, LICHESS IS ASKED ONLY FOR
// WHAT IS NEW, AN ERROR STANDS WHERE HE TAPPED, NOTHING IS CUT AT 320. TC-RV75-a..n, US-R353.
//
// WHY [jobs/five-small-faults-of-the-review-list-2026-12-23]: five faults found by B1 while building RV48, and the orchestrator's answer A to run question 27 (all of them).
//  1 The games a check brings in are counted as soon as they are drawn, for the four numbers on their cards. Each was read whole in one go and then searched two moves at a time: the
//    list he had just opened stood still for up to a quarter of a second at a time, forty times over. Now the count works in pieces of 8 ms with the page free in between, and the one
//    piece that cannot be cut, the brilliant test, stands alone (chess.jsx: loadSteps, rankSteps, slices, analyzeGameCounts).
//  2 Every check of a Lichess account downloaded its newest 200 games again. Now it asks from the newest game held on (liSince), and for all of them once a week, or once a day for an
//    account that holds a daily game, because Lichess files a game under its start and a daily one can end weeks after it.
//  3 The accounts' chips changed places at every refresh. MENDED BY RV70 and held by gate 527 (TC-RV70-j); no line here.
//  4 What Load older games could not do was said in the box at the top of the page, forty cards or more above his finger. The button says it now, and a tap on it tries again. The same
//    for a game of the list that cannot be opened (a start position the app cannot read, or no moves): it is said over the list, in plain words.
//  5 The Add games row's second line was cut at 320 wide. MENDED WITH B8's HM21 (its words, a shorter form where the line has no room); held here.
//
// WHAT IT ASSERTS
//  N, in Node on the shipped functions:
//   (a) the reading of a game takes the same moves as naming every legal move of every position does, over 8 of his 40 real games and odd spellings (all 40 were read once, 24 Dec:
//       2,450 moves, none different; that takes 14 s, so the gate reads every fifth game);
//   (b) the ranking of the legal moves is the one a plain search of each gives, over a position of every game;
//   (c) with a clock that moves one step for each legal move searched and each move read, no more than nine steps pass between two pauses of the count, and the brilliant test always
//       starts a piece of its own (DENOMINATOR: the count really paused and the test really ran);
//   (d) liSince: asks for all with nothing held, with a hole recorded, with no whole ask on record, and once that is a week old (a day, with a daily game held); else from 36 hours
//       before the newest game held.
//  A, in a browser: (e) forty new games of his come in and are counted while the list is on the screen: every one has its counts, and no task of the page's main thread takes more than
//       100 ms of its time while they are (the trace's thread time, which another run on the machine does not lengthen; DENOMINATOR: a 150 ms loop put in on purpose is seen).
//  B  (f) an account with games held and no whole ask on record is asked for all 200; (g) the next check, minutes later, asks from 36 hours before the newest game held, and the game he
//       played meanwhile is on the list, every older one still there; (h) an empty answer is a good one: nothing is said and nothing is lost; (i) eight days on all 200 are asked for;
//     (o) a daily game that began three weeks ago and has just ended is not in the answer to the list's own check, and his tap on the download button asks for all and brings it (the second reader's
//       finding 6, 24 Dec 2026: his tap asked from the same time on, so it stayed out for a day, and up to a week for his first one).
//  C  (j) at the end of a long list Load older games fails: the button itself says so, whole, inside itself, 12 points or more; nothing is said at the top of the page and the last card
//       has not moved; (k) a tap on it tries again, and with the site back the older games come;
//     (l) with no connection it says so, a second tap says it in other words, and back online its own words are back. l RUNS FIRST, before j: after k every game is in and the app takes the
//       button away, as it should.
//  D  (m) a game of the list whose start position cannot be read, and one with no moves: a tap says so over the list, and nothing is written into the Add games box;
//     (p) with a grade filter on, those two are not "still to grade" (finding 13: the line said so for ever, under every grade filter).
//  E  (n) with three accounts the Add games row's second line is whole at both sizes. (z) No app error.
// lichess.org and chess.com are stand-ins here. The clock is driven (g539_skew ms are added to Date.now).
// CT_G539_ONLY=N,A,B,C,D,E runs some blocks (a part is never the whole gate). CT_SRC=<chess.jsx> is the source block N reads, the bundle (CT_APP) every other block's.
// RUN SO FAR, 24 Dec 2026: block N in Node, 7 of 7 on the tree that carries RV75 (chess.jsx 40f03961c5cd), and its three controls below; the whole gate once in a browser by the orchestrator
// on 1f646492, one line red, TC-RV75-l, and that was this file's own (see block C). BLOCK C HAS NOT RUN SINCE IT WAS PUT RIGHT, and no control of blocks A to E is claimed until a record
// stands here.
// CONTROL-RECORD: 6142fc39 2026-12-24 total=6 red=3 scope=env:CT_G539_ONLY=N,CT_SRC=9015c1100697 how=THE TREE BEFORE (b18-int 03dc83e0's chess.jsx as CT_SRC): both TC-RV75-c lines (up to 125 steps between two pauses; the brilliant test after other work every time, 200 of 200) and TC-RV75-d (no rule for how far back Lichess is asked) red; a and b green, as they must be: the reading and the ranking give what they gave
// CONTROL-RECORD: 6142fc39 2026-12-24 total=7 red=1 scope=env:CT_G539_ONLY=N,CT_SRC=7649daea3d62 how=the pairs break the-count-holds-the-page (a piece of the count a hundred times as long): TC-RV75-c red, up to 105 steps between two pauses
// CONTROL-RECORD: 6142fc39 2026-12-24 total=7 red=1 scope=env:CT_G539_ONLY=N,CT_SRC=5308f6e7b339 how=the pairs break lichess-is-asked-for-all-of-them: the second TC-RV75-d line red (never from a time on)
const L=require('../lib');const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G539_ONLY||'N,A,B,C,D,E').split(',');
const T='TC-RV75-',NAME={kunal761:'375x761',se:'320x568'},DAY=86400000,HOUR=3600000,NOW=Date.now();
const GAMES=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/\n(?=\[Event )/).filter(x=>/\[Event /.test(x)).map(x=>x.trim());
const arm=(q,e)=>L.say(false,q+'the walk stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,220));
const tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"\\]').exec(p)||[])[1]||'';
const HIS='kunal2023';

// ════════ N: in Node, on the shipped functions ════════
async function blockN(){const q='node '+T;
  const E=require('../engine-extract');const src=fs.readFileSync(E.SRC_PATH,'utf8');L.note('block N reads '+path.relative(L.ROOT,E.SRC_PATH)+' ('+E.SOURCE_MD5+')');
  const cut=(a)=>{const i=src.indexOf('\n'+a);if(i<0)return '';const j=src.indexOf('\n}\n',i);return src.slice(i+1,j+2);},line=(a)=>{const i=src.indexOf('\n'+a);return i<0?'':src.slice(i+1,src.indexOf('\n',i+1));};
  // a: the reader against the plain way - name every legal move of the position and take the one that is written
  const odd=['1. e4 e5 2. Ng1-f3 Nc6 3. Bf1b5 a6 4. 0-0 Nf6 5. d4 exd4','1.e4 d5 2.exd5 c6 3.dxc6 Nf6 4.cxb7 Bd7 5.bxa8=Q Nd5','1. d4 (1. e4 e5) Nf6 2. c4 {a} e6 3. Nc3 Bb4 *','1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Nbd7 9. Qd2 b5 10. O-O-O'];
  const some=GAMES.filter((_,i)=>i%5===0);let n=0,bad=[];for(const g of some.concat(odd)){const sans=E.parsePGN(g),st=E.pgnStart?E.pgnStart(g):{};const r=E.loadSANs(sans,st.game);let game=st.game||E.initGame();
    for(let i=0;i<r.plies.length;i++){const want=E.cleanSAN(sans[i]);const m=E.getLegal(game).find(mv=>E.cleanSAN(E.toSAN(game,mv,E.applyMove(game.board,mv)))===want)||E.matchSanLenient(game,sans[i]);n++;
      if(!m||JSON.stringify(m)!==JSON.stringify(r.plies[i].move)){bad.push(r.plies[i].san+' at ply '+i);break;}game=E.makeMove(game,m);}
    if(!r.ok||r.plies.length!==sans.length)bad.push('stopped at '+r.plies.length+' of '+sans.length);}
  L.say(GAMES.length===40&&some.length===8&&n>400&&!bad.length,q+'a the reading of '+some.length+' of his games and '+odd.length+' odd spellings takes the move that naming every legal move gives: '+n+' moves, '+bad.length+' different',bad.slice(0,4));
  // b: the ranking against a plain search of each legal move
  let nb=0,wrong=[];GAMES.forEach((g,k)=>{const r=E.loadSANs(E.parsePGN(g));const i=(7+k*3)%r.plies.length,p=r.positions[i],w=p.turn==='w';const plain=E.getLegal(p).map(m=>({m,v:E.minimax(E.makeFast(p,m),1,-Infinity,Infinity,!w)}));plain.sort((a,b)=>w?b.v-a.v:a.v-b.v);nb++;
    if(JSON.stringify(plain)!==JSON.stringify(E.rankMoves(p,2)))wrong.push(k+':'+i);});
  L.say(nb===40&&!wrong.length,q+'b the ranking of the legal moves is the plain search\'s, in '+nb+' positions, one of each game ('+wrong.length+' different)',wrong.slice(0,5));
  // c: the count's pauses, on a clock that moves one step for each legal move searched and each move read
  const code=[line('const SLICE_MS='),line('const slices='),line('async function slowly('),cut('async function analyzeGameCounts(')].filter(Boolean).join('\n');
  let clock=0,since=0;const stretch=[],alone=[];const step=(k)=>{clock+=k;since+=k;};
  const gen=(f)=>function*(...a){const it=f(...a);for(;;){const r=it.next();if(r.done)return r.value;step(1);yield r.value;}};
  const own={loadSANs:(...a)=>{const r=E.loadSANs(...a);step(r.plies.length);return r;},rankMoves:(...a)=>{const r=E.rankMoves(...a);step(r.length);return r;},isBrilliant:(...a)=>{alone.push(since);return E.isBrilliant(...a);}};
  if(E.loadSteps)own.loadSteps=gen(E.loadSteps);if(E.rankSteps)own.rankSteps=gen(E.rankSteps);
  const names=Object.keys(E).filter(k=>/^[A-Za-z_$][\w$]*$/.test(k)&&!/^(SOURCE_MD5|SRC_PATH|NAMES|ABSENT|staleRefs)$/.test(k));
  const count=new Function(...names,'performance','setTimeout','_libReady','libLoad',code+'\nreturn analyzeGameCounts;')(...names.map(k=>own[k]||E[k]),{now:()=>clock},(f)=>{stretch.push(since);since=0;return setImmediate(f);},true,async()=>{});
  const got=[];for(const g of GAMES.slice(0,3)){const uc=tag(g,'White').toLowerCase()===HIS?'w':'b';got.push(await count(g,uc));stretch.push(since);since=0;}
  const long=Math.max(...stretch),dirty=alone.filter(x=>x>0).length;
  L.say(got.every(x=>!!x&&x.best+x.grt+x.inacc+x.mist+x.blun>0)&&stretch.length>40&&alone.length>150,q+'c DENOMINATOR three games are counted ('+got.map(x=>x?[x.bril,x.best,x.grt,x.blun].join('/'):'none').join(', ')+'), with '+stretch.length+' pauses and the brilliant test asked '+alone.length+' times',{got});
  L.say(long<=9,q+'c between two pauses the count takes at most '+long+' steps, a legal move searched or a move read (9 allowed: a piece is 8)',stretch.slice().sort((a,b)=>b-a).slice(0,6));
  L.say(alone.length>0&&dirty===0,q+'c the brilliant test, the one piece that cannot be cut, starts a piece of its own each time ('+dirty+' of '+alone.length+' came after other work)');
  // d: how far back Lichess is asked
  const li=[line('const LI_SLACK_MS='),src.indexOf('\nfunction liSince(')<0?'':src.slice(src.indexOf('\nfunction liSince(')+1,src.indexOf(':0;}\n',src.indexOf('\nfunction liSince('))+4)].join('\n');let f=null;try{f=/liSince/.test(li)?new Function(li+';return liSince;')():null;}catch(e){L.note('liSince: '+e.message);}
  if(!f)L.say(false,q+'d the app has no rule for how far back Lichess is asked: every check asks for the newest 200');
  else{const t=NOW,row=(d,tc)=>({date:t-d,tc:tc||'blitz'}),R=[row(9*DAY),row(2*DAY),row(5*DAY)],from=t-2*DAY-36*HOUR;
    const A={'nothing held':f([],'all',{full:t-HOUR},t),'a hole recorded':f(R,'games+gap',{full:t-HOUR},t),'no whole ask on record':f(R,'all',{ok:t-HOUR},t),'a record from a clock ahead':f(R,'all',{full:t+HOUR},t),
      'a week since the whole ask':f(R,'all',{full:t-7*DAY},t),'a daily game held, a day since':f(R.concat(row(30*DAY,'correspondence')),'all',{full:t-DAY},t)};
    const B={'six days since':f(R,'all',{full:t-6*DAY},t),'a daily game held, 23 hours since':f(R.concat(row(30*DAY,'Correspondence')),'games',{full:t-23*HOUR},t)};
    L.say(Object.values(A).every(x=>x===0),q+'d all the games are asked for with '+Object.keys(A).filter(k=>A[k]===0).join('; '),A);
    L.say(Object.values(B).every(x=>x===from),q+'d and only from 36 hours before the newest one held with '+Object.keys(B).filter(k=>B[k]===from).join('; '),{B,from});}
}

// ── the sites, the clock and the phone ──
const pgnOf=(w,b,x,mv)=>'[Event "Rated game"]\n[Site "https://lichess.org/x"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "1-0"]\n'+(x||'')+'\n'+(mv===undefined?'1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0':mv);
const row=(src,who,opp,at,x,mv)=>({src,acct:who,pgn:pgnOf(who,opp,x,mv),white:who,black:opp,wr:'win',tc:'blitz',date:at});
const STAT={bril:0,great:1,inacc:0,mist:0,blun:0,obril:0,best:1,grt:0,sd:'w',src:'review',gv:99};
const phone=(accts,o)=>{const G={},mine={},asked={},S={};Object.keys(accts).forEach(id=>{G[id]=accts[id];asked[id]=1;accts[id].forEach(g=>{S[g.src+':'+g.date+':'+g.white+':'+g.black]=STAT;});});
  return {ct_pool:'3',ct_demodone:'1',ct_welcome:'skip',ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_bril_reset_v1:'1',ct_accts:Object.keys(accts),ct_acctgames:G,ct_acctmine:mine,ct_acctasked:asked,ct_gamestats:S,...o};};
const start=async(geo,name,store,net)=>{const b=await L.launch(L.geoOpts({geo,dev:false,name:'g539'+name,store}));await b.ctx.addInitScript(()=>{try{const d=Date.now.bind(Date);Date.now=()=>d()+(+localStorage.getItem('g539_skew')||0);}catch(e){}});
  const n={hits:[],down:false,li:()=>[],cc:()=>[],...net};
  await b.ctx.route(/api\.chess\.com|lichess\.org/,async(route)=>{const u=route.request().url();const J=(o,s,ty)=>route.fulfill({status:s||200,contentType:ty||'application/json',body:typeof o==='string'?o:JSON.stringify(o)}).catch(()=>{});
    if(/lichess\.org\/api\/games\/user\//.test(u)){const p=new URL(u).searchParams;n.hits.push({site:'li',who:decodeURIComponent(/user\/([^?]+)/.exec(u)[1]).toLowerCase(),since:+p.get('since')||0,until:+p.get('until')||0,max:+p.get('max')||0});
      if(n.down)return route.abort('internetdisconnected').catch(()=>{});return J(n.li(n.hits[n.hits.length-1]).map(x=>JSON.stringify(x)).join('\n'),200,'application/x-ndjson');}
    if(/\/games\//.test(u)){n.hits.push({site:'cc',u:u.replace(/^.*\/player\//,'')});if(n.down)return route.abort('internetdisconnected').catch(()=>{});
      const who=decodeURIComponent(/player\/([^/]+)/.exec(u)[1]).toLowerCase(),d=new Date(NOW),ym=d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');
      if(/archives$/.test(u))return J({archives:n.months?n.months(who):['https://api.chess.com/pub/player/'+who+'/games/'+ym]});return J({games:n.cc(who,u)});}
    if(n.down)return route.abort('internetdisconnected').catch(()=>{});return J({},404);});
  await b.open();return [b,n];};
const list=async(b)=>{await b.tile('Review');await b.page.waitForSelector('[data-ct="game-row"]',{timeout:15000});await b.settle(500);};
const visit=async(b)=>{await b.home();await b.settle(400);await list(b);};
const until=async(b,f,ms)=>{const t=Date.now();while(Date.now()-t<(ms||8000)){if(await f().catch(()=>false))return true;await b.settle(200);}return false;};
const asked=async(b,n,k)=>{for(let i=0;i<40&&n.hits.length<k;i++)await b.settle(200);await b.settle(800);return n.hits.splice(0);};
const skew=(b,ms)=>b.page.evaluate((ms)=>localStorage.setItem('g539_skew',String(ms)),ms);
const cards=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-names"]')].filter(e=>e.getBoundingClientRect().height>0).map(e=>(e.innerText||'').replace(/\s+/g,' ').replace(/^!! ?/,'').trim()));
// what the page says of the fetch at its top, and nothing else: the Add games box is found by its row
const box=(b)=>b.page.evaluate(()=>{const r=document.querySelector('[data-ct="add-games"]');return r?(r.parentElement.innerText||'').replace(/\s+/g,' ').trim():null;});
// the button at the list's end, by where it stands and not by its words: the last button under the last card, inside the list
const END=()=>{const rs=[...document.querySelectorAll('[data-ct="game-row"]')].filter(e=>e.getBoundingClientRect().height>0),last=rs[rs.length-1];if(!last)return null;const y=last.getBoundingClientRect().bottom;
  const e=[...last.parentElement.querySelectorAll('button')].filter(x=>x.parentElement===last.parentElement&&x.getBoundingClientRect().top>=y-1).pop();if(!e)return {rows:rs.length,last:Math.round(last.getBoundingClientRect().top)};const q=e.getBoundingClientRect(),rg=document.createRange();rg.selectNodeContents(e);const k=[...rg.getClientRects()].filter(z=>z.width>0);
  return {t:(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim(),h:Math.round(q.height),l:q.left,r:q.right,pt:parseFloat(getComputedStyle(e).fontSize),ink:k.length?{l:Math.min(...k.map(z=>z.left)),r:Math.max(...k.map(z=>z.right)),top:Math.min(...k.map(z=>z.top)),bot:Math.max(...k.map(z=>z.bottom))}:null,top:q.top,bot:q.bottom,cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,busy:e.disabled,rows:rs.length,last:Math.round(last.getBoundingClientRect().top)};};
const toEnd=(b)=>b.page.evaluate(()=>{const r=document.getElementById('root');r.scrollTop=r.scrollHeight;});
const tapEnd=async(b,re)=>{const x=b.page.locator('button',{hasText:re}).last();await x.scrollIntoViewIfNeeded().catch(()=>{});await x.click({timeout:8000});};
const errs=(b,q)=>L.say(b.errs.filter(e=>!/RuntimeError: unreachable|ERR_INTERNET_DISCONNECTED|Failed to load/.test(e)).length===0,q+'z zero app errors',b.errs.slice(0,3));

// ════════ A: forty new games, counted while he looks ════════
async function blockA(){const q='375x761 '+T;
  const old=Array.from({length:5},(_,i)=>row('cc',HIS,'Old'+i,NOW-DAY*(2+i)));
  const fresh=GAMES.map((p,i)=>{const w=tag(p,'White'),b=tag(p,'Black'),r=tag(p,'Result');return {url:'https://www.chess.com/game/live/'+i,pgn:p,white:{username:w,result:r==='1-0'?'win':r==='0-1'?'resigned':'agreed'},black:{username:b,result:r==='0-1'?'win':r==='1-0'?'resigned':'agreed'},time_class:'blitz',rules:'chess',end_time:Math.floor((NOW-(i+1)*60000)/1000)};});
  const [b]=await start('kunal761','a',phone({['cc:'+HIS]:old}),{cc:()=>fresh});
  try{let cdp=null;try{cdp=await b.page.context().newCDPSession(b.page);}catch(e){L.note('cdp: '+String(e).slice(0,120));}
    let evs=[],meta=[];if(cdp){cdp.on('Tracing.dataCollected',e=>{for(const v of e.value){if(v.name==='thread_name')meta.push(v);else if(/^g539-/.test(v.name)||(v.ph==='X'&&/RunTask$/.test(v.name)&&(v.dur||0)>8000))evs.push(v);}});}
    await b.tile('Review');await b.page.waitForSelector('[data-ct="game-row"]',{timeout:15000});
    const done=cdp&&new Promise(r=>cdp.once('Tracing.tracingComplete',r));if(cdp)await cdp.send('Tracing.start',{categories:'toplevel,blink.user_timing,__metadata',transferMode:'ReportEvents'});
    // the rows, and then their counts: a card's four boxes say whether their count is known (data-known), and '-' stands in each before
    await b.page.evaluate(()=>{window.__g=null;const R=()=>[...document.querySelectorAll('[data-ct="game-row"]')],C=()=>R().filter(e=>{const n=e.querySelector('[data-ct="gstat-blun"]');return n&&n.getAttribute('data-known')==='1';}).length;let on=0;
      const f=()=>{const r=R().length;if(!on&&r>=45){on=1;performance.mark('g539-rows');}window.__g={r,c:C()};if(on&&window.__g.c>=45){performance.mark('g539-counted');window.__g.done=1;return;}setTimeout(f,200);};f();});
    const all=await until(b,async()=>!!(await b.page.evaluate(()=>window.__g&&window.__g.done)),110000);const g=await b.page.evaluate(()=>window.__g);
    await b.page.evaluate(()=>new Promise(r=>setTimeout(()=>{performance.mark('g539-loop');const t=performance.now();while(performance.now()-t<150);r();},50)));await b.settle(300);
    if(cdp){await cdp.send('Tracing.end');await done;}
    const at=(k)=>(evs.find(e=>e.name===k)||{}).ts,m=evs.find(e=>e.name==='g539-rows'),th=m&&meta.find(e=>e.pid===m.pid&&e.args&&e.args.name==='CrRendererMain'),tasks=th?evs.filter(e=>e.ph==='X'&&/RunTask$/.test(e.name)&&e.pid===th.pid&&e.tid===th.tid):[];
    const cpu=(e)=>Math.round((e.tdur==null?e.dur:e.tdur)/100)/10,mine=tasks.filter(e=>e.ts>at('g539-rows')&&e.ts+e.dur<=at('g539-counted')),ctl=tasks.filter(e=>e.ts+e.dur>=at('g539-loop')+100000);
    L.say(all&&g.r>=45&&g.c>=45,q+'e DENOMINATOR forty new games came in while the list was on the screen, and every one of the '+g.r+' cards has its counts ('+g.c+')',g);
    L.say(ctl.some(e=>cpu(e)>=120),q+'e DENOMINATOR a loop of 150 ms put in on purpose is seen by the same reading ('+Math.max(0,...ctl.map(cpu))+' ms)',{tasks:tasks.length});
    const top=mine.map(cpu).sort((x,y)=>y-x);L.say(mine.length>40&&top[0]<=100,q+'e while the forty are counted no task of the main thread takes more than 100 ms: the longest '+top.slice(0,5).join(', ')+' ms ('+mine.length+' of over 8 ms, '+top.filter(x=>x>50).length+' of over 50)',top.slice(0,12));
  }catch(e){arm(q+'e ',e);}
  errs(b,q);await b.close();}

// ════════ B: Lichess is asked for what is new ════════
async function blockB(){const q='375x761 '+T;const WHO='liplayer',ID='li:'+WHO;const G=Array.from({length:30},(_,i)=>row('li',WHO,'Foe'+String(i).padStart(2,'0'),NOW-DAY*2-i*5*HOUR));
  const began=(g)=>g.began||g.date-600000;   // lichess files a game under its start; a daily one can have started weeks before its last move
  const api=(g)=>({id:'x'+g.date,speed:g.tc,createdAt:began(g),lastMoveAt:g.date,winner:'white',players:{white:{user:{name:g.white}},black:{user:{name:g.black}}},pgn:g.pgn});
  const site={all:G.slice()};const [b,n]=await start('kunal761','b',phone({[ID]:G}),{li:(h)=>site.all.filter(g=>began(g)>=(h.since||0)).sort((x,y)=>began(y)-began(x)).slice(0,h.max).map(api)});
  try{await list(b);const a0=await asked(b,n,1);
    L.say(a0.length===1&&a0[0].since===0&&a0[0].max===200,q+'f an account with games held and no whole ask on record is asked for its newest '+(a0[0]&&a0[0].max)+' ('+(a0[0]&&a0[0].since?'from a time on':'all of them')+')',a0);
    site.all.push(row('li',WHO,'Newfoe',NOW-30000));await skew(b,6*60000);await visit(b);const a1=await asked(b,n,1);await until(b,async()=>/^Newfoe/.test((await cards(b))[0]||''));const c1=await cards(b);const want=G[0].date-36*HOUR;
    L.say(a1.length===1&&a1[0].since===want,q+'g six minutes later the same account is asked only from 36 hours before the newest game held (since '+(a1[0]&&a1[0].since)+', want '+want+')',a1);
    L.say(/^Newfoe vs liplayer\b/.test(c1[0]||'')&&c1.length===31&&c1.some(x=>/^Foe29 /.test(x)),q+'g the game he played meanwhile is at the top ("'+c1[0]+'") and every older one is still on the list ('+c1.length+')',c1.slice(0,3));
    const was=site.all;site.all=[];await skew(b,12*60000);await visit(b);const a2=await asked(b,n,1),c2=await cards(b),t2=await box(b);site.all=was;
    L.say(a2.length===1&&a2[0].since>0&&c2.length===31&&!/no games|has no|error|reach|could/i.test(t2||''),q+'h an empty answer to that is a good one: '+c2.length+' games stand, and the Add games row says "'+t2+'"',{a2,t2});
    await skew(b,8*DAY);await visit(b);const a3=await asked(b,n,1);
    L.say(a3.length===1&&a3[0].since===0&&a3[0].max===200,q+'i eight days later all of them are asked for once more',a3);
    // the second reader's finding 6, 24 Dec 2026: a daily game that began three weeks ago and has just ended. The list's own check asks from a time on, so it is not in the answer; he taps the download button
    site.all.push({...row('li',WHO,'Slowfoe',NOW+8*DAY+60000),tc:'correspondence',began:NOW-13*DAY});await skew(b,8*DAY+6*60000);await visit(b);const a4=await asked(b,n,1),c4=await cards(b);await b.tapCt('add-games-fetch',200);const a5=await asked(b,n,1);await until(b,async()=>/^Slowfoe/.test((await cards(b))[0]||''));const c5=await cards(b);
    L.say(a4.length===1&&a4[0].since>0&&!c4.some(x=>/^Slowfoe/.test(x))&&a5.length===1&&a5[0].since===0&&/^Slowfoe vs liplayer\b/.test(c5[0]||'')&&c5.length===32,q+'o a daily game that began 21 days ago and has just ended is not in the answer to the list\'s own check (asked from a time on); his tap on the download button asks for all ('+(a5[0]?a5[0].since:'nothing asked')+') and it is at the top: "'+c5[0]+'"',{a4,a5,top:c5.slice(0,2)});
  }catch(e){arm(q+'f ',e);}
  errs(b,q);await b.close();}

// ════════ C: the button at the list's end ════════
async function blockC(geo){const q=NAME[geo]+' '+T;const WHO='kunal2023',ID='cc:'+WHO;const G=Array.from({length:200},(_,i)=>row('cc',WHO,'Foe'+String(i).padStart(3,'0'),NOW-DAY-i*2*HOUR));
  const more=Array.from({length:6},(_,i)=>row('cc',WHO,'Elder'+i,NOW-DAY*40-i*HOUR)),ym=(t)=>{const d=new Date(t);return d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');};
  const api=(g)=>({url:'https://www.chess.com/game/live/'+g.date,pgn:g.pgn,white:{username:g.white,result:'win'},black:{username:g.black,result:'resigned'},time_class:'blitz',rules:'chess',end_time:Math.floor(g.date/1000)}),ALL=G.concat(more);
  const months=[...new Set(ALL.map(g=>ym(g.date)))].sort();
  const [b,n]=await start(geo,'c'+geo,phone({[ID]:G.map(g=>({...g,date:Math.floor(g.date/1000)*1000}))},{ct_acctcap:{[ID]:'games'}}),{months:(w)=>months.map(m=>'https://api.chess.com/pub/player/'+w+'/games/'+m),cc:(w,u)=>ALL.filter(g=>u.slice(-7)===ym(g.date)).map(api)});
  try{await list(b);await asked(b,n,1);await b.page.waitForFunction(()=>document.querySelectorAll('[data-ct="game-row"]').length>=200,null,{timeout:15000});await toEnd(b);await b.settle(500);
    /* l STANDS BEFORE j AND k [the orchestrator's run of this gate on 1f646492, 24 Dec 2026: one line red, this one]. It stood behind k, and k brings in all 206 games: with no older ones
       left the app takes the button away (acctCanGrow), so l looked for a button that was rightly gone and was red on a healthy app. It taps only what it has read, so a red here leaves j
       and k their turn. */
    if(geo==='kunal761'){let w0=null,o1=null,o2=null,o3=null,err='';try{w0=await b.page.evaluate(END);await b.ctx.setOffline(true);await b.page.evaluate(()=>window.dispatchEvent(new Event('offline')));await b.settle(300);
        if(w0&&/^Load older games$/.test(w0.t||'')){await tapEnd(b,/^Load older games$/);await b.settle(400);o1=await b.page.evaluate(END);}
        if(o1&&/Tap to try again\.$/.test(o1.t||'')){await tapEnd(b,/Tap to try again\.$/);await b.settle(400);o2=await b.page.evaluate(END);}}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
      await b.ctx.setOffline(false);await b.page.evaluate(()=>window.dispatchEvent(new Event('online'))).catch(()=>{});await b.settle(700);o3=await b.page.evaluate(END);
      L.say(!!w0&&/^Load older games$/.test(w0.t||'')&&!!o1&&/^You are offline\. Tap to try again\.$/.test(o1.t||'')&&!!o2&&/^Still no connection\. Tap to try again\.$/.test(o2.t||'')&&!!o3&&/^Load older games$/.test(o3.t||''),q+'l with no connection "'+(w0&&w0.t)+'" says "'+(o1&&o1.t)+'", at a second tap "'+(o2&&o2.t)+'", and back online "'+(o3&&o3.t)+'"'+(err?' ('+err+')':''),{w0,o1,o2,o3});
      await until(b,async()=>{const x=await b.page.evaluate(END);return !!x&&!x.busy&&x.t==='Load older games';},8000);await toEnd(b);await b.settle(500);}   // what comes back with the connection has come to rest before j looks
    const e0=await b.page.evaluate(END);
    L.say(!!e0&&/^Load older games$/.test(e0.t||'')&&e0.rows===200,q+'j DENOMINATOR two hundred cards, and under the last one the button "'+(e0&&e0.t)+'"',e0);
    n.down=true;await tapEnd(b,/^Load older games$/);await until(b,async()=>{const x=await b.page.evaluate(END);return !!x&&!x.busy&&x.t!=='Load older games';},6000);await b.settle(500);const e1=await b.page.evaluate(END),t1=await box(b);
    L.say(!!e1&&/^Couldn.t load older games for kunal2023\. Tap to try again\.$/.test(e1.t||''),q+'j the site does not answer: the button he tapped says so ("'+(e1&&e1.t)+'")',e1);
    L.say(!!e1&&!!e1.ink&&!e1.cut&&e1.pt>=12&&e1.ink.l>=e1.l-0.5&&e1.ink.r<=e1.r+0.5&&e1.ink.top>=e1.top-0.5&&e1.ink.bot<=e1.bot+0.5&&e1.h>=44,q+'j its words are whole inside it, '+(e1&&e1.pt)+' points, the button '+(e1&&e1.h)+' tall',e1);
    L.say(!!e0&&!!e1&&!/older games/i.test(t1||'')&&Math.abs(e1.last-e0.last)<=1,q+'j nothing is said of it at the top of the page ("'+t1+'"), and the last card stands where it stood ('+(e1&&e1.last)+', was '+(e0&&e0.last)+')',{t1});
    n.down=false;await tapEnd(b,/Tap to try again\.$/);await until(b,async()=>(await b.page.evaluate(()=>document.querySelectorAll('[data-ct="game-row"]').length))>200,10000);await b.settle(700);const c2=await cards(b),e2=await b.page.evaluate(END);
    L.say(c2.length===206&&/^Elder5 vs /.test(c2[205]||'')&&!!e2&&!/Tap to try again/.test(e2.t||''),q+'k a tap on it tries again, and with the site back the six older games are there ('+c2.length+' cards, the last "'+c2[c2.length-1]+'")',{end:e2});
  }catch(e){arm(q+'j ',e);}
  errs(b,q);await b.close();}

// ════════ D: a game of the list that cannot be opened ════════
async function blockD(){const q='375x761 '+T;const WHO='kunal2023',ID='cc:'+WHO;
  const bad=row('cc',WHO,'Shuffle960',NOW-DAY*3,'[SetUp "1"]\n[FEN "bnrkrqnb/pppppppp/8/8/8/8/PPPPPPPP/BNRKRQNB w ECec - 0 1"]\n','1. e4 e5 1-0'),none=row('cc',WHO,'Nomoves',NOW-DAY*4,'','1-0');
  const G=Array.from({length:12},(_,i)=>row('cc',WHO,'Foe'+i,NOW-DAY-i*HOUR)).concat([bad,none]);const [b,n]=await start('kunal761','d',phone({[ID]:G},{ct_gamestats:Object.fromEntries(G.slice(0,12).map(g=>[g.src+':'+g.date+':'+g.white+':'+g.black,STAT]))}),{cc:()=>[]});
  // the note over the list: a small fixed box with the words, found by its place and not by a hook (the page's own words at the top are read apart, from the Add games box)
  const said=()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('body *')].filter(x=>!x.children.length&&/reviewed|to review|\[FEN\]|No moves/.test(x.textContent||'')&&x.getBoundingClientRect().height>0&&x.closest('[style*="position: fixed"],[style*="position:fixed"]')).pop();if(!e)return null;const q=e.getBoundingClientRect();return {t:e.textContent.trim(),top:Math.round(q.top),bot:Math.round(q.bottom),l:Math.round(q.left),r:Math.round(q.right),pt:parseFloat(getComputedStyle(e).fontSize),vh:innerHeight,vw:innerWidth};});
  try{await list(b);await asked(b,n,1);const t0=await box(b);
    for(const [nm,want] of [['Shuffle960',/^This game can.t be reviewed: the app can.t read the position it starts from\.$/],['Nomoves',/^There are no moves to review in this game\.$/]]){
      const x=b.page.locator('[data-ct="game-opp"]',{hasText:nm}).first();await x.scrollIntoViewIfNeeded();await b.settle(300);await x.click();await b.settle(700);const s=await said(),t1=await box(b),up=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-row"]')].filter(e=>e.getBoundingClientRect().height>0).length);
      L.say(!!s&&want.test(s.t)&&s.top>=0&&s.bot<=s.vh&&s.l>=0&&s.r<=s.vw&&s.pt>=12&&up===14,q+'m a tap on the game against '+nm+' says over the list: "'+(s&&s.t)+'" (the list still up, '+up+' cards)',s);
      L.say(t1===t0,q+'m ... and the Add games box at the top says what it said before ("'+t1+'")',{t0,t1});await b.settle(6400);}
    const tg=b.page.locator('[data-ct="gf-toggle"]').first();await tg.scrollIntoViewIfNeeded().catch(()=>{});await tg.click();await b.settle(500);await b.page.locator('[data-ct="gf-blun"]').last().click();const line=()=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div,span')].filter(x=>!x.children.length&&/graded/.test(x.textContent||'')&&/^(Graded|All|The) /.test(x.textContent.trim())&&x.getBoundingClientRect().height>0).pop();return e?e.textContent.trim():null;});
    await until(b,async()=>!/^Graded/.test(await line()||''),9000);const cv=await line(),pg=await b.page.evaluate(()=>document.body.innerText);
    L.say(/^All the 12 games this filter is looking at are graded\.$/.test(cv||'')&&!/still to grade/.test(pg),q+'p with "?? blunder" on, twelve games have their counts and the two that cannot be read are not counted as to come: "'+cv+'"',{cv});
  }catch(e){arm(q+'m ',e);}
  errs(b,q);await b.close();}

// ════════ E: the Add games row's second line ════════
async function blockE(){for(const geo of ['kunal761','se']){const q=NAME[geo]+' '+T;const A={};['cc:kunal2023','cc:anna1','li:bert2'].forEach((id,i)=>{A[id]=[row(id.slice(0,2),id.slice(3),'Foe'+i,NOW-DAY*(2+i))];});
  const [b,n]=await start(geo,'e'+geo,phone(A),{cc:()=>[],li:()=>[]});
  try{await list(b);await asked(b,n,3);await until(b,async()=>!/Checking/.test((await box(b))||''));await b.settle(500);
    const s=await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="add-games"]'),h=r&&[...r.querySelectorAll('span,div')].find(e=>!e.children.length&&/^Add games$/.test((e.textContent||'').trim())),e=h&&h.nextElementSibling;if(!e)return null;const rg=document.createRange();rg.selectNodeContents(e);
      const w=Math.max(...[...rg.getClientRects()].map(z=>z.width));return {t:(e.textContent||'').trim(),need:e.scrollWidth,room:e.clientWidth,ink:Math.round(w),pt:parseFloat(getComputedStyle(e).fontSize)};});
    L.say(!!s&&s.t.length>5&&s.need<=s.room+0.5&&s.pt>=12,q+'n with three accounts the Add games row\'s second line is whole: "'+(s&&s.t)+'" ('+(s&&s.need)+' of '+(s&&s.room)+' points)',s);
  }catch(e){arm(q+'n ',e);}
  errs(b,q);await b.close();}}

L.run(async()=>{
  if(process.env.CT_G539_ONLY)L.note('*** NARROWED by CT_G539_ONLY='+ONLY.join(',')+' - NOT the whole gate ***');
  if(ONLY.includes('N'))await blockN().catch(e=>arm('node '+T,e));
  if(ONLY.includes('A'))await blockA();
  if(ONLY.includes('B'))await blockB();
  if(ONLY.includes('C')){await blockC('kunal761');await blockC('se');}
  if(ONLY.includes('D'))await blockD();
  if(ONLY.includes('E'))await blockE();
},'539-five-small-faults-of-the-review-list');
