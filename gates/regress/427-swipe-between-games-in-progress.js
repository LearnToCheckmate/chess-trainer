// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3, so the app runs its POOLED Stockfish path; the
// single-worker and built-in fallbacks are not exercised here (gates 34, 86, 110 and 146 drive them). Its assertions depend on that branch.
// gates/regress/427-swipe-between-games-in-progress.js
// batch 18 RV46 PART 2 (jobs/review-swipe-between-games-in-progress-each-keeping-its-review-2026-12-21), Kunal 21 Dec 2026: "swiping left
// and right should let you scroll between the multiple games as opposed to like coming back then hitting review again", and his Desk 249
// answer A (picture 267ad15ae9b49d31244099396596d00e): a sideways swipe across the board goes to the next or previous game in progress,
// each keeping its review and his place; a small tag after the name in the top bar shows the place (dots and "1 of 3"); no buttons.
//
// WHAT IT DRIVES, per geometry (kunal761, his phone; se, 320x568), every chess.com request answered by this gate's own route. The followed
// account gatefriend (marked not his) has THREE Daily games in progress, listed newest activity first:
//   A  gatefriend vs Stranger99    26 plies (the Ruy Lopez of gate 418: long enough for the move strip to scroll)
//   B  gatefriend vs Rookroller    8 plies, then 10 once the gate moves the fixture on (1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 | 5.e3 O-O)
//   C  Pawnstorm77 vs gatefriend   6 plies (1.a4 a5 2.Ra3 Ra6 3.Rh3 Rh6: at ply 4 White's rook on a3 has the whole third rank to slide along,
//                                  which is the sideways PIECE DRAG the swipe must not take)
// Every swipe is a REAL TOUCH SEQUENCE (CDP Input.dispatchTouchEvent: down, twelve moves, up), as gates 47 and 74 make theirs.
// A game is told apart by WHAT IS ON SCREEN: the two names in the player bars and the pieces on the board (matched against the review's
// positions by which squares are occupied). The tag is found by its TEXT inside the top player's bar, not by the hook this build adds.
// TC-R427a  PRECONDITION / DENOMINATOR: the list shows A, B, C in that order; A opens as a review at its last move; the tag reads "1 of 3".
// TC-R427b  SWIPING MOVES BETWEEN THEM IN LIST ORDER AND STOPS AT THE ENDS: left A -> B -> C, a further left stays on C; right C -> B -> A,
//           a further right stays on A; the tag reads "2 of 3", "3 of 3" ... as it goes.
// TC-R427c  EACH GAME'S STORED REVIEW AT ONCE: once a game has been reviewed, swiping to it shows its names and its position within 1500 ms
//           with every grade already there and the waiting screen never shown.
// TC-R427d  HIS PLACE IS KEPT: A left at ply 23, B at ply 2, C at ply 4 - each is at that ply when he swipes back, by the board's pieces.
// TC-R427e  NEW MOVES CONTINUE PER GAME: B moves on two plies while he is on A; swiping to B shows B with 10 plies (no waiting screen), the
//           grades of its first 8 as they were, its two new positions sent to Stockfish, and his place (ply 2) kept.
//           And A, reached by a swipe and so open from its store, then moves on two plies itself: its review follows with no tap (e2).
// TC-R427f  THE BOARD IS SACRED: every reading of the board's rectangle on the move screen, through every swipe, equals the first; and it
//           equals the board of a review with ONE game in progress (no tag).
// TC-R427g  THE TAG FITS THE TOP BAR: it sits after the name's ink and before the bar's next control, inside the bar, on one line, its text
//           whole; the bar is as tall as with one game in progress (no tag); the name still shows (whole, or cut with an ellipsis). On his
//           phone it is his picture's: three dots, this game's filled, and '1 of 3'; at 320x568 it shortens ('1/3', no dots).
// (2) reads the strip's scroll WHILE the finger is down: once it lifts the app brings the strip back to the move he is on, as it did before this build.
// TC-R427h  THE OTHER GESTURES KEEP THEIR OWN JOB AND NEVER CHANGE GAME: (1) a step tap (Previous move) steps one ply; (2) a sideways touch
//           drag along the move strip scrolls the strip; (3) a touch on the graph jumps to that move, and a sideways drag along it changes no
//           game; (4) a line card's bubble opens, a sideways drag across it changes no game and its close closes it; (5) on the analysis
//           board a rook dragged four squares sideways MOVES THE ROOK and the game stays (and there is no tag there).
// TC-R427i  ONE GAME IN PROGRESS: no tag in the top bar, and a swipe across the board changes nothing.
// NOT COVERED: sideways phones and the laptop; a game never reviewed before the swipe (it shows the waiting screen as a tap from the list
// does - driven here on the way in, not graded); a place kept across a reload (it is kept while the app is open); his phone (iOS touch).
// CT_G427_GEOS=kunal761,se (default both) picks the geometries. CT_G427_SHOTS=1 takes the top-bar pictures (CT_SHOTS picks the folder).
// CONTROL-RECORD: 893d4b85 2026-12-23 total=16 red=4 scope=trial:a921a2cad89f how=pairs break the-swipe-resets-his-place (liveOpen drops the place it is given, so a game swiped to opens at its last move), CT_G427_GEOS=kunal761: TC-R427d red (A left at 23 and back at 26, B at 2 and back at 10, C at 4 and back at 6), e and e2 red on their kept-place half, h5 red as not driven (C not at ply 4); the fix trial c55f25536bad reads 16/0 at kunal761 and 15/0 at se
// CONTROL-RECORD: 893d4b85 2026-12-23 total=16 red=1 scope=trial:ed055d89f2ad how=pairs break a-piece-drag-changes-game (the swipe and its tag live on the analysis board too), CT_G427_GEOS=kunal761: TC-R427h5 red - the tag shows on the analysis board, the rook dragged a3 to e3 lands nowhere and the bars read Rookroller+gatefriend (game B) after it; the other 15 lines green
// CONTROL-RECORD: 893d4b85 2026-12-23 total=16 red=9 scope=trial:8406abb3e91d how=THE TREE BEFORE 95fb0314's one line (pairs break the-running-mark-is-never-cleared: a review opened in one step from its store leaves analyzingRef set), CT_G427_GEOS=kunal761: TC-R427e2 red (A's review still at its old plies 100 s after the game moved on, no request made) and TC-R427b red (the swipe after a stored review came up is refused), and c, d, e, h2, h3, h4, h5 red behind them
'use strict';
const L=require('../lib');
const SHOTS=process.env.CT_G427_SHOTS==='1';
const GEOS=(process.env.CT_G427_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const G={
  A:{id:9427,w:'gatefriend',b:'Stranger99',last:1796900300,sans:['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Nb8','d4','Nbd7','c4','c6','cxb5','axb5','Nc3','Bb7','Bg5','h6']},
  B:{id:9428,w:'gatefriend',b:'Rookroller',last:1796900200,sans:['d4','d5','c4','e6','Nc3','Nf6','Bg5','Be7','e3','O-O']},
  C:{id:9429,w:'Pawnstorm77',b:'gatefriend',last:1796900100,sans:['a4','a5','Ra3','Ra6','Rh3','Rh6']}};
const pgnOf=(g,n)=>{let s='';for(let i=0;i<n;i++){if(i%2===0)s+=(i/2+1)+'. ';s+=g.sans[i]+' ';}
  return ['[Event "Let\'s Play!"]','[Site "Chess.com"]','[Date "2026.12.20"]','[Round "-"]','[White "'+g.w+'"]','[Black "'+g.b+'"]','[Result "*"]','[TimeControl "1/86400"]','',s+'*'].join('\n');};
const gameOf=(g,n)=>({url:'https://www.chess.com/game/daily/'+g.id,move_by:1797000000,pgn:pgnOf(g,n),time_control:'1/86400',last_activity:g.last,rated:true,turn:n%2?'black':'white',start_time:1796500000,time_class:'daily',rules:'chess',white:'https://api.chess.com/pub/player/'+g.w.toLowerCase(),black:'https://api.chess.com/pub/player/'+g.b.toLowerCase()});
const STORE={ct_ccuser:'gateme',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:gatefriend'],ct_acctmine:{'cc:gatefriend':false},ct_acctasked:{'cc:gatefriend':1},ct_acctgames:{'cc:gatefriend':[]},ct_pool:'3',ct_bril_reset_v1:'1',ct_live_review:'1'};
function recordPos(){try{const RW=window.Worker;if(!RW||window.__ctPos)return;window.__ctPos=[];
  const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);w.postMessage=function(m){try{const x=/^position fen (\S+)/.exec(String(m));if(x)window.__ctPos.push(x[1]);}catch(e){}return pm.apply(null,arguments);};return w;};
  W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
const stub=async(b,S)=>{await b.ctx.route(/chess\.com/,async(route)=>{const u=route.request().url();
  const j=(o,st)=>route.fulfill({status:st||200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
  if(/\/games\/archives$/.test(u))return j({archives:[]});
  if(/\/pub\/player\/gatefriend\/games$/.test(u)){S.asked=(S.asked||0)+1;return j({games:Object.keys(S.n).map(k=>gameOf(G[k],S.n[k]))});}
  if(/\/pub\/player\/[^/]+\/games$/.test(u))return j({games:[]});
  return j({},404);});};
// one reading of the screen
const read=(b)=>b.page.evaluate(()=>{const rv=window.__ctReview;const q=e=>{const x=e.getBoundingClientRect();const r=v=>Math.round(v*10)/10;return {l:r(x.left),t:r(x.top),w:r(x.width),h:r(x.height),b:r(x.bottom),r:r(x.right)};};
  const vis=e=>!!e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0&&getComputedStyle(e).visibility!=='hidden';
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&!d.closest('[data-ct="ana-wait"]')&&vis(d)).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0]||null;
  const sum=vis(document.querySelector('[data-ct="rev-summary"]'));
  const occ=g?[...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0):[];const key=a=>a.slice().sort((x,y)=>x-y).join(',');
  let atPly=null;if(g&&rv&&rv.positions){const of=(pos,fl)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(pos.board[r][c])o.push(fl?63-(r*8+c):r*8+c);return o;};atPly=[];rv.positions.forEach((p,i)=>{if(key(of(p,false))===key(occ)||key(of(p,true))===key(occ))atPly.push(i);});}
  const pl=(p)=>{const rows=[];for(let r=0;r<8;r++){let row='',e=0;for(let c=0;c<8;c++){const x=p.board[r][c];if(x){if(e){row+=e;e=0;}row+=x.c==='w'?x.t.toUpperCase():x.t;}else e++;}if(e)row+=e;rows.push(row);}return rows.join('/');};
  const top=document.querySelector('[data-ct="pbar-top"]'),bot=document.querySelector('[data-ct="pbar-bottom"]');
  const nm=(bar)=>{if(!vis(bar))return null;const e=bar.querySelector('[data-ct^="pbar-name-"]');if(!e)return null;const rg=document.createRange();rg.selectNodeContents(e);const ink=rg.getBoundingClientRect();
    return {text:(e.textContent||'').trim(),box:q(e),inkL:Math.round(ink.left*10)/10,inkR:Math.round(Math.min(ink.right,e.getBoundingClientRect().right)*10)/10,cut:e.scrollWidth>e.clientWidth+0.5,ell:getComputedStyle(e).textOverflow,fs:parseFloat(getComputedStyle(e).fontSize)};};
  // the tag, by what it says: a leaf inside the top bar reading "k of n" or "k/n"; its pill is the leaf's parent
  let tag=null;if(vis(top)){const leaf=[...top.querySelectorAll('*')].find(e=>!e.children.length&&/^\d+ of \d+$|^\d+\/\d+$/.test((e.textContent||'').trim())&&vis(e));
    if(leaf){const pill=leaf.parentElement;const dots=[...pill.querySelectorAll('span')].filter(s=>{const x=s.getBoundingClientRect();return x.width>0&&x.width<=7&&x.height<=7&&!s.children.length&&!(s.textContent||'').trim();});
      const fill=dots.map(d=>{const c=getComputedStyle(d).backgroundColor;return !/rgba\(.*,\s*0\)$|transparent/.test(c);});
      const nx=[...top.querySelectorAll('button')].filter(vis).map(q).filter(r=>r.l>=q(pill).r-0.5).sort((a,c)=>a.l-c.l)[0]||null;
      tag={text:(leaf.textContent||'').trim(),rect:q(pill),leaf:q(leaf),whole:leaf.scrollWidth<=leaf.clientWidth+0.5&&pill.scrollWidth<=pill.clientWidth+0.5,dots:dots.length,on:fill.indexOf(true),onN:fill.filter(Boolean).length,next:nx,lines:Math.round(q(leaf).h/(parseFloat(getComputedStyle(leaf).fontSize)||12)*10)/10,fs:parseFloat(getComputedStyle(leaf).fontSize)};}}
  const strip=[...document.querySelectorAll('[data-mstrip]')].find(vis)||null;const graph=[...document.querySelectorAll('[data-ct="eval-graph"]')].find(vis)||null;const bub=document.querySelector('[data-ct="rev-line-bubble"]');
  const rows=[...document.querySelectorAll('[data-ct="live-names"]')].filter(vis).map(e=>(e.textContent||'').trim());
  return {plies:rv&&rv.plies?rv.plies.length:null,grades:rv&&rv.analysis?rv.analysis.map(a=>a&&a.cls&&a.cls.label):null,PL:rv&&rv.positions?rv.positions.map(pl):[],posted:(window.__ctPos||[]).slice(),
    board:(g&&!sum)?q(g):null,occ,atPly,wait:vis(document.querySelector('[data-ct="ana-wait"]')),sum,top:vis(top)?q(top):null,topName:nm(top),botName:nm(bot),tag,
    strip:strip?{rect:q(strip),sl:Math.round(strip.scrollLeft),sw:strip.scrollWidth,cw:strip.clientWidth,n:strip.querySelectorAll('span[style*="cursor: pointer"]').length}:null,
    graph:graph?q(graph):null,bub:vis(bub)?q(bub):null,rows,title:(()=>{const t=[...document.querySelectorAll('[data-ct="top-title"]')].find(vis);return t?(t.textContent||'').trim():null;})(),vw:innerWidth,vh:innerHeight};});
const who=(r)=>r&&r.topName&&r.botName?[r.topName.text,r.botName.text].sort().join('+'):null;
const WHO={A:['Stranger99','gatefriend'].sort().join('+'),B:['Rookroller','gatefriend'].sort().join('+'),C:['Pawnstorm77','gatefriend'].sort().join('+')};
const gameOn=(r)=>{const w=who(r);return Object.keys(WHO).find(k=>WHO[k]===w)||null;};
const until=async(b,fn,ms,step)=>{const t0=Date.now();for(;;){const r=await read(b);if(fn(r))return {ok:true,r,ms:Date.now()-t0};if(Date.now()-t0>ms)return {ok:false,r,ms:Date.now()-t0};await b.settle(step||300);}};
const same=(a,c)=>!!a&&!!c&&Math.abs(a.l-c.l)<0.5&&Math.abs(a.t-c.t)<0.5&&Math.abs(a.w-c.w)<0.5&&Math.abs(a.h-c.h)<0.5;
const rs=(x)=>x?(x.l+','+x.t+' '+x.w+'x'+x.h):'?';
// a real touch: down at (x0,y0), twelve moves, up at (x1,y1)
const touch=async(b,cdp,x0,y0,x1,y1,each)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y:y0}]});
  for(let i=1;i<=12;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x0+(x1-x0)*(i/12),y:y0+(y1-y0)*(i/12)}]});await b.page.waitForTimeout(16);if(each)await each(i);}
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
// a swipe across the board: from three quarters of its width to one quarter (left, the next game) or the other way, along its middle
const swipe=async(b,cdp,dir)=>{const r=await read(b);const bd=r.board;if(!bd)return false;const y=bd.t+bd.h*0.5+3;const xa=bd.l+bd.w*0.75,xb=bd.l+bd.w*0.25;
  if(dir==='left')await touch(b,cdp,xa,y,xb,y);else await touch(b,cdp,xb,y,xa,y);return true;};
const tapLabel=async(b,label)=>{const v=b.page.locator('button[aria-label="'+label+'"]:visible');if(!(await v.count()))return false;await v.last().click();await b.settle(350);return true;};
const sqAt=(bd,file,rank)=>({x:bd.l+(file+0.5)*bd.w/8,y:bd.t+(7-rank+0.5)*bd.h/8});   // unflipped: file 0 = a, rank 0 = the first rank

async function run(geo){const T=geo+' TC-R427';const boards=[];const note=(r)=>{if(r&&r.board&&!r.wait&&!r.sum)boards.push(r.board);return r;};
  const S={n:{A:26,B:8,C:6}};const b=await L.launch({geo,name:'rv46b-'+geo,store:STORE,dpr:SHOTS?2:1});await b.ctx.addInitScript(recordPos);await stub(b,S);await b.open();await b.tile('Review');
  const cdp=await b.page.context().newCDPSession(b.page);
  const w0=await until(b,r=>r.rows.length===3,20000);
  let opened=false;if(w0.ok){try{const el=b.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first();await el.scrollIntoViewIfNeeded();await el.click({timeout:5000});opened=true;}catch(e){L.note(T+' tap A: '+String(e).slice(0,160));}}
  const w1=await until(b,r=>gameOn(r)==='A'&&r.plies===26&&!!r.grades&&r.grades.length===26&&!r.wait&&!!r.board,150000,500);await b.settle(1500);const rA=note(await read(b));
  const okA=opened&&w1.ok&&gameOn(rA)==='A'&&Array.isArray(rA.atPly)&&rA.atPly.length===1&&rA.atPly[0]===26;
  L.say(w0.ok&&JSON.stringify(w0.r.rows)===JSON.stringify(['gatefriend vs Stranger99','gatefriend vs Rookroller','Pawnstorm77 vs gatefriend'])&&okA&&!!rA.tag&&/^1( of |\/)3$/.test(rA.tag.text),
    T+'a PRECONDITION the list shows A, B, C ('+(w0.r.rows||[]).join(' | ')+'); A opens as a review at its last move (position '+(rA.atPly||[]).join('/')+' of 0..26, bars '+who(rA)+'); the tag reads "'+(rA.tag?rA.tag.text:'(none)')+'"',{rows:w0.r.rows,tag:rA.tag});
  if(!okA){L.say(false,T+' the review of A did not open, so nothing after it is read (reported, not credited)');await b.close();return;}
  if(SHOTS){const tb=rA.top;await b.page.screenshot({path:require('path').join(process.env.CT_SHOTS||require('path').join(__dirname,'..','shots'),(process.env.CT_G427_SHOTNAME||'427-top-bar')+'-'+geo+'.png'),clip:{x:0,y:Math.max(0,tb.t-8),width:rA.vw,height:tb.h+16+Math.min(140,rA.board?rA.board.h:0)}});L.note(T+' picture taken (CT_G427_SHOTS=1): this run stops here and grades nothing more');await b.close();return;}
  // ---- on the way in: swipe left twice (B and C are reviewed for the first time: the waiting screen is allowed here) and once more at the end
  const go=async(dir,want,ms)=>{const ok=await swipe(b,cdp,dir);const t0=Date.now();let sawWait=false,r=null,hit=null;
    for(;;){r=await read(b);if(r.wait)sawWait=true;if(!r.wait&&gameOn(r)===want&&r.board&&r.atPly&&r.atPly.length>=1&&r.grades&&r.grades.length===r.plies){hit=Date.now()-t0;break;}if(Date.now()-t0>(ms||120000))break;await b.settle(60);}
    return {ok:ok&&hit!=null,ms:hit,sawWait,r:note(r)};};
  const stays=async(dir,want)=>{const r0=await read(b);await swipe(b,cdp,dir);await b.settle(1500);const r=note(await read(b));return {ok:gameOn(r)===want&&JSON.stringify(r.atPly)===JSON.stringify(r0.atPly)&&!r.wait,r};};
  const in1=await go('left','B');const in2=in1.ok?await go('left','C'):{ok:false,r:in1.r};const end1=in2.ok?await stays('left','C'):{ok:false,r:in2.r};
  const tg=(x)=>x&&x.r&&x.r.tag?x.r.tag.text:'(none)';
  // ---- every game is stored now. C: step back twice (the step tap), to ply 4
  const c0=await read(b);const st1=await tapLabel(b,'Previous move');const c1=await read(b);const st2=await tapLabel(b,'Previous move');const c2=note(await read(b));
  L.say(in2.ok&&st1&&st2&&gameOn(c1)==='C'&&gameOn(c2)==='C'&&JSON.stringify(c0.atPly)==='[6]'&&JSON.stringify(c1.atPly)==='[5]'&&JSON.stringify(c2.atPly)==='[4]'&&c2.tag&&c2.tag.text===c0.tag.text,
    T+'h1 a step tap steps one move and stays on the game: Previous move twice on C goes position '+(c0.atPly||[]).join('/')+' -> '+(c1.atPly||[]).join('/')+' -> '+(c2.atPly||[]).join('/')+', the bars still '+who(c2)+', the tag still "'+(c2.tag?c2.tag.text:'(none)')+'"',{c0:c0.atPly,c1:c1.atPly,c2:c2.atPly});
  // ---- right to B (stored: at once), set B to ply 2; right to A (at once); a further right stays on A
  const toB=await go('right','B',8000);const f1=await tapLabel(b,'First move');const f2=await tapLabel(b,'Next move');const f3=await tapLabel(b,'Next move');const b2=note(await read(b));
  const toA=await go('right','A',8000);const end2=toA.ok?await stays('right','A'):{ok:false,r:toA.r};
  L.say(in1.ok&&in2.ok&&end1.ok&&toB.ok&&toA.ok&&end2.ok&&/^2( of |\/)3$/.test(tg(in1))&&/^3( of |\/)3$/.test(tg(in2))&&/^3( of |\/)3$/.test(tg(end1))&&/^2( of |\/)3$/.test(tg(toB))&&/^1( of |\/)3$/.test(tg(toA))&&/^1( of |\/)3$/.test(tg(end2)),
    T+'b swiping moves between the games in list order and stops at the ends: left A -> '+(gameOn(in1.r)||'?')+' ("'+tg(in1)+'") -> '+(gameOn(in2.r)||'?')+' ("'+tg(in2)+'"), left again stays on '+(gameOn(end1.r)||'?')+' ("'+tg(end1)+'"); right -> '+(gameOn(toB.r)||'?')+' ("'+tg(toB)+'") -> '+(gameOn(toA.r)||'?')+' ("'+tg(toA)+'"), right again stays on '+(gameOn(end2.r)||'?')+' ("'+tg(end2)+'")',{in1:in1.ok,in2:in2.ok,end1:end1.ok,toB:toB.ok,toA:toA.ok,end2:end2.ok});
  // ---- A: the strip, the graph and the bubble; then his place on A is ply 23
  const a0=await read(b);let h2=null,h3=null,h4=null;
  if(a0.strip&&a0.strip.sw>a0.strip.cw+20){const s=a0.strip.rect;const y=s.t+s.h/2;await tapLabel(b,'First move');await tapLabel(b,'Next move');/* not at the start position, where the strip holds itself at its start */await b.settle(900);const s00=await read(b);
      let mx=s00.strip.sl;await touch(b,cdp,s.l+s.w*0.8,y,s.l+s.w*0.2,y,async(i)=>{if(i%3===0){const v=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-mstrip]')].find(x=>x.getBoundingClientRect().width>0);return e?e.scrollLeft:0;});if(v>mx)mx=v;}});await b.settle(900);const s1=note(await read(b));
      h2={ok:gameOn(s1)==='A'&&s1.strip&&mx>s00.strip.sl+20&&JSON.stringify(s1.atPly)===JSON.stringify(s00.atPly),from:s00.strip.sl,to:Math.round(mx),rest:s1.strip?s1.strip.sl:null,at:s1.atPly,who:who(s1),sw:a0.strip.sw,cw:a0.strip.cw};}
  if(h2)L.say(h2.ok,T+'h2 a sideways drag along the move strip scrolls the strip and stays on the game: under the finger its scroll went '+h2.from+' -> '+h2.to+' (of '+(h2.sw-h2.cw)+'; the strip then goes back to the move he is on, '+h2.rest+'), the position still '+(h2.at||[]).join('/')+', the bars still '+h2.who,h2);
  else L.say(false,T+'h2 the move strip does not overflow here, so its scroll could not be driven (reported, not credited)',{strip:a0.strip});
  const g0=await read(b);
  if(g0.graph){const gr=g0.graph;await b.page.touchscreen.tap(gr.l+gr.w*0.5,gr.t+gr.h/2);await b.settle(700);const g1=note(await read(b));
      await touch(b,cdp,gr.l+gr.w*0.8,gr.t+gr.h/2,gr.l+gr.w*0.2,gr.t+gr.h/2);await b.settle(1200);const g2=note(await read(b));
      h3={ok:gameOn(g1)==='A'&&gameOn(g2)==='A'&&JSON.stringify(g1.atPly)!==JSON.stringify(g0.atPly)&&g1.atPly.length===1&&g1.atPly[0]>=8&&g1.atPly[0]<=18&&g2.tag&&g2.tag.text===g0.tag.text,from:g0.atPly,to:g1.atPly,after:g2.atPly,who:who(g2)};
      L.say(h3.ok,T+'h3 a touch on the graph jumps to that move and a sideways drag along it changes no game: a tap at its middle went position '+(h3.from||[]).join('/')+' -> '+(h3.to||[]).join('/')+' (8..18 of 26), and after the drag the bars are still '+h3.who+' at position '+(h3.after||[]).join('/'),h3);}
  else L.note(T+'h3 NOT RUN at '+geo+': no graph is drawn on this move screen (it lives in the More sheet here), so there is no graph touch to clash with');
  // the bubble: a line card opened at a middle move
  await tapLabel(b,'Last move');for(let i=0;i<6;i++)await tapLabel(b,'Previous move');
  const cw=await (async()=>{const t0=Date.now();for(;;){const n=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(e=>e.getBoundingClientRect().width>0).length);if(n>=3){await b.settle(2500);return true;}if(Date.now()-t0>30000)return false;await b.settle(400);}})();
  if(cw){await b.page.locator('[data-ct="rev-line-card"]:visible').first().click();const wb=await until(b,r=>!!r.bub,8000,200);const k0=wb.r;
    if(wb.ok){const bu=k0.bub;const y=bu.t+Math.min(bu.h-6,Math.max(6,bu.h*0.6));await touch(b,cdp,bu.l+bu.w*0.75,y,bu.l+bu.w*0.2,y);await b.settle(1200);const k1=await read(b);
      const cl=b.page.locator('[data-ct="rev-line-bubble-close"]:visible');const hadClose=await cl.count();if(hadClose)await cl.first().click();await b.settle(500);const k2=await read(b);
      h4={ok:gameOn(k1)==='A'&&!!k1.bub&&k1.tag&&k1.tag.text===a0.tag.text&&gameOn(k2)==='A'&&!!hadClose&&!k2.bub,bub:rs(bu),afterDrag:!!k1.bub,who:who(k1),closed:!k2.bub};
      L.say(h4.ok,T+'h4 a line card\'s bubble opens ('+h4.bub+'); a sideways drag across it changes no game (the bars still '+h4.who+', the bubble still up: '+h4.afterDrag+') and its close closes it ('+h4.closed+')',h4);}
    else L.say(false,T+'h4 a line card was tapped and no bubble showed (reported, not credited)');
    const cc=b.page.locator('[data-ct="rev-line-card"][data-on="1"] button[aria-label*="lose"]:visible');if(await cc.count())await cc.first().click();await b.settle(300);}
  else L.say(false,T+'h4 no line card came up within 30 s, so the bubble could not be opened (reported, not credited)');
  await tapLabel(b,'Last move');for(let i=0;i<3;i++)await tapLabel(b,'Previous move');const a23=note(await read(b));
  // ---- B moves on two plies while he is on A; wait for the open review's own check to have asked again
  const asked0=S.asked||0;S.n.B=10;const tw=Date.now();while((S.asked||0)<=asked0&&Date.now()-tw<70000)await b.settle(1000);await b.settle(800);
  const gB0=in1.r&&in1.r.grades?in1.r.grades.slice():null;const p0=(await read(b)).posted.length;
  const sB=await swipe(b,cdp,'left');const tB=Date.now();let sawWaitB=false,rB=null;
  for(;;){rB=await read(b);if(rB.wait)sawWaitB=true;if(gameOn(rB)==='B'&&rB.plies===10&&rB.grades&&rB.grades.length===10&&!rB.wait&&rB.board)break;if(Date.now()-tB>60000)break;await b.settle(100);}
  const msB=Date.now()-tB;await b.settle(1200);rB=note(await read(b));
  const newPosted=rB.PL.length===11?rB.posted.slice(p0).filter(f=>f===rB.PL[9]||f===rB.PL[10]).length:0;
  L.say((S.asked||0)>asked0&&sB&&gameOn(rB)==='B'&&rB.plies===10&&!sawWaitB&&!!gB0&&gB0.length===8&&gB0.every((x,i)=>x===rB.grades[i])&&newPosted>=1&&rB.strip&&rB.strip.n===10&&JSON.stringify(rB.atPly)==='[2]'&&/^2( of |\/)3$/.test(rB.tag?rB.tag.text:''),
    T+'e new moves continue per game: B moved on two plies while he was on A; swiping to it shows B with '+rB.plies+' plies ('+(rB.strip?rB.strip.n:'?')+' in the move strip) '+msB+' ms after the swipe, the waiting screen '+(sawWaitB?'SHOWN':'never shown')+', its first 8 grades as they were ('+(gB0||[]).join(',')+' | '+(rB.grades||[]).slice(0,8).join(',')+'), '+newPosted+' of its new positions sent to Stockfish, and his place kept (position '+(rB.atPly||[]).join('/')+', left at 2)',{asked:S.asked,asked0,sawWaitB,at:rB.atPly,tag:rB.tag});
  // ---- left to C: his place is ply 4. The analysis board: a rook dragged four squares sideways
  const toC=await go('left','C',8000);const rC=toC.r;let h5=null;
  if(toC.ok&&JSON.stringify(rC.atPly)==='[4]'){const fab=b.page.locator('[data-ct="rev-fab"]:visible');if(await fab.count()){await fab.first().click();await b.settle(900);const d0=await read(b);const bd=d0.board;
      const from=sqAt(bd,0,2),to=sqAt(bd,4,2);const iA=(7-2)*8+0,iE=(7-2)*8+4;   // a3 -> e3
      await touch(b,cdp,from.x,from.y,to.x,to.y);await b.settle(1200);const d1=await read(b);
      h5={title:d0.title,tag0:d0.tag?d0.tag.text:null,hadA3:d0.occ.indexOf(iA)>=0,hadE3:d0.occ.indexOf(iE)>=0,a3:d1.occ.indexOf(iA)>=0,e3:d1.occ.indexOf(iE)>=0,who:who(d1),boardSame:same(d0.board,d1.board)};
      await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>/Exit analysis/.test(e.textContent||'')&&e.getBoundingClientRect().width>0);if(x)x.click();});await b.settle(900);const d2=note(await read(b));
      h5.back=who(d2);h5.backAt=d2.atPly;h5.backTag=d2.tag?d2.tag.text:null;
      h5.ok=h5.hadA3&&!h5.hadE3&&!h5.a3&&h5.e3&&WHO.C===h5.who&&!h5.tag0&&WHO.C===h5.back&&JSON.stringify(d2.atPly)==='[4]'&&/^3( of |\/)3$/.test(h5.backTag||'');
      L.say(h5.ok,T+'h5 on the analysis board (no tag there: '+(h5.tag0||'none')+') a rook dragged four squares sideways, a3 to e3, MOVES THE ROOK (a3 '+(h5.hadA3?'held':'empty')+' -> '+(h5.a3?'held':'empty')+', e3 '+(h5.hadE3?'held':'empty')+' -> '+(h5.e3?'held':'empty')+') and the game stays ('+h5.who+'); Exit analysis is back on C at position '+(h5.backAt||[]).join('/')+', the tag "'+(h5.backTag||'(none)')+'"',h5);}
    else L.say(false,T+'h5 the Analyze button is not on this screen, so the piece drag could not be driven (reported, not credited)');}
  else L.say(false,T+'h5 C did not come back at ply 4, so the piece drag was not driven (reported, not credited)',{ok:toC.ok,at:rC&&rC.atPly});
  // ---- back to B and to A: places kept
  const bkB=await go('right','B',8000);const bkA=bkB.ok?await go('right','A',8000):{ok:false,r:bkB.r};
  L.say(toC.ok&&bkB.ok&&bkA.ok&&JSON.stringify(b2.atPly)==='[2]'&&JSON.stringify(a23.atPly)==='[23]'&&JSON.stringify(rC.atPly)==='[4]'&&JSON.stringify(bkB.r.atPly)==='[2]'&&JSON.stringify(bkA.r.atPly)==='[23]',
    T+'d his place is kept in each game: A left at position '+(a23.atPly||[]).join('/')+' and back at '+(bkA.r&&bkA.r.atPly||[]).join('/')+'; B left at '+(b2.atPly||[]).join('/')+' and back at '+(rB.atPly||[]).join('/')+' and '+(bkB.r&&bkB.r.atPly||[]).join('/')+'; C left at '+(c2.atPly||[]).join('/')+' and back at '+(rC&&rC.atPly||[]).join('/'),{});
  // ---- A, reached by a swipe (its stored review), moves on two plies while it is open: the review follows, his place (23) kept
  const askedA=S.asked||0;S.n.A=28;const wA=await until(b,r=>{note(r);return gameOn(r)==='A'&&r.plies===28&&!!r.grades&&r.grades.length===28;},100000,700);const rA2=note(await read(b));
  L.say(bkA.ok&&wA.ok&&!rA2.wait&&rA2.strip&&rA2.strip.n===28&&JSON.stringify(rA2.atPly)==='[23]'&&rA.grades.every((x,i)=>x===rA2.grades[i])&&/^1( of |\/)3$/.test(rA2.tag?rA2.tag.text:''),
    T+'e2 and the game he swiped to goes on taking its moves: A, open from its stored review, moved on two plies and its review reads '+rA2.plies+' plies ('+(rA2.strip?rA2.strip.n:'?')+' in the move strip) '+(wA.ok?Math.round(wA.ms/1000)+' s later':'NOT within 100 s')+' with no tap, his place kept (position '+(rA2.atPly||[]).join('/')+'), its 26 grades as they were',{asked:(S.asked||0)-askedA,plies:rA2.plies,at:rA2.atPly});
  const fast=[toB,toA,toC,bkB,bkA];
  L.say(fast.every(x=>x.ok&&!x.sawWait&&x.ms<=1500),T+'c each stored review comes up at once: the five swipes to a game already reviewed showed its names, its position and all its grades '+fast.map(x=>x.ms==null?'never':x.ms+' ms').join(', ')+' after the finger lifted (at most 1500), the waiting screen shown on '+fast.filter(x=>x.sawWait).length+' of them',{ms:fast.map(x=>x.ms),wait:fast.map(x=>x.sawWait)});
  L.say(b.errs.length===0,T+' zero app errors',b.errs.slice(0,3));const endR=await read(b);await b.close();
  // ---- one game in progress: no tag, no swipe; and the bar and the board of the three-game review equal this one's
  const S1={n:{A:26}};const b1=await L.launch({geo,name:'rv46b-one-'+geo,store:STORE});await stub(b1,S1);await b1.open();await b1.tile('Review');const cdp1=await b1.page.context().newCDPSession(b1.page);
  const v0=await until(b1,r=>r.rows.length===1,20000);let op1=false;if(v0.ok){try{await b1.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first().click({timeout:5000});op1=true;}catch(e){}}
  const v1=await until(b1,r=>gameOn(r)==='A'&&r.plies===26&&!r.wait&&!!r.board,150000,500);await b1.settle(1200);const o0=await read(b1);
  for(let i=0;i<3;i++)await tapLabel(b1,'Previous move');const o1=await read(b1);await swipe(b1,cdp1,'left');await b1.settle(1500);const o2=await read(b1);await swipe(b1,cdp1,'right');await b1.settle(1500);const o3=await read(b1);
  L.say(op1&&v1.ok&&!o0.tag&&!o2.tag&&gameOn(o2)==='A'&&gameOn(o3)==='A'&&JSON.stringify(o1.atPly)==='[23]'&&JSON.stringify(o2.atPly)==='[23]'&&JSON.stringify(o3.atPly)==='[23]'&&same(o0.board,o3.board),
    T+'i one game in progress: no tag in the top bar ('+(o0.tag?'"'+o0.tag.text+'"':'none')+'), and a swipe left and a swipe right across the board change nothing (the bars '+who(o3)+', position '+(o1.atPly||[]).join('/')+' -> '+(o2.atPly||[]).join('/')+' -> '+(o3.atPly||[]).join('/')+')',{});
  // f: the board
  const moved=boards.filter(x=>!same(x,rA.board));
  L.say(boards.length>=12&&moved.length===0&&same(rA.board,o0.board),T+'f the board never moves: '+boards.length+' readings on the move screen through every swipe, every one at '+rs(rA.board)+' ('+moved.length+' moved'+(moved.length?': '+moved.slice(0,3).map(rs).join(' | '):'')+'), and the same as with one game in progress and no tag ('+rs(o0.board)+')',{first:rA.board,moved:moved.slice(0,3),one:o0.board});
  // g: the tag in the bar
  const tgs=[rA,in1.r,in2.r,rB,endR].filter(r=>r&&r.tag);const fit=(r)=>{const t=r.tag,tb=r.top,n=r.topName;return !!t&&!!tb&&!!n&&t.rect.l>=n.inkR-0.5&&t.rect.t>=tb.t-0.5&&t.rect.b<=tb.b+0.5&&t.rect.r<=tb.r+0.5&&(!t.next||t.rect.r<=t.next.l+0.5)&&t.whole&&t.lines<=1.6&&t.fs>=12&&n.box.w>=20&&(!n.cut||n.ell==='ellipsis')&&Math.abs(tb.h-o0.top.h)<0.5;};
  const dotsOk=tgs.every(r=>(r.tag.dots===0&&geo!=='kunal761')||(r.tag.dots===3&&/^\d of 3$/.test(r.tag.text)&&r.tag.onN===1&&r.tag.on===(+r.tag.text.charAt(0))-1));   // on his phone: his picture's three dots, the game's own filled, and '1 of 3'
  L.say(tgs.length===5&&tgs.every(fit)&&dotsOk,T+'g the tag fits the top bar: '+tgs.map(r=>'"'+r.tag.text+'" '+r.tag.rect.w+'x'+r.tag.rect.h+' at '+r.tag.rect.l+'..'+r.tag.rect.r+(r.tag.dots?' ('+r.tag.dots+' dots, dot '+(r.tag.on+1)+' filled)':' (no dots)')+', after the name "'+r.topName.text+'" (ink to '+r.topName.inkR+', box '+r.topName.box.w+' wide, '+r.topName.fs+'px'+(r.topName.cut?', cut with an ellipsis':', whole')+')'+(r.tag.next?', before the next control at '+r.tag.next.l:'')).join('; ')+'; the bar '+(rA.top?rA.top.h:'?')+' tall, '+(o0.top?o0.top.h:'?')+' with one game in progress and no tag',{tags:tgs.map(r=>({tag:r.tag,top:r.top,name:r.topName})),oneTop:o0.top});
  L.say(b1.errs.length===0,T+' one game in progress: zero app errors',b1.errs.slice(0,3));await b1.close();}
(async()=>{for(const g of GEOS)await run(g);L.done();})().catch(e=>{L.say(false,'TC-R427 harness threw: '+String(e&&e.stack||e).slice(0,400));L.done();});
