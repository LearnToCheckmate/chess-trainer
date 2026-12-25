'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: ct_pool 3, the pool of three workers, on A STAND-IN ENGINE of this gate's own (fish, below). When the engine is ready, when it answers and
// when the second look starts are what this gate walks through, so each of them waits for the gate's word, and its scores are written by hand. No line reads an engine number; the waiting
// screen on the real engine is gate 230's.
// gates/regress/620-the-board-is-full-width-while-a-review-runs.js - WHILE A REVIEW RUNS THE BOARD HAS THE WIDTH OF THE SCREEN, FROM THE FIRST FRAME TO THE LAST, AND NEITHER THE BOARD NOR
// THE PAGE MOVES. TC-RV87a..h, US-R437.
//
// WHY [#557 batch 18 B33, RV87; jobs/the-board-is-full-width-while-a-review-runs-2026-12-24, his answer A to question 322, Thu 24 Dec 2026: "yes, full width"]. The waiting screen gives its
// board the room its words leave (anaBs), and two of its sentences took three lines and two: the board was 289 of 375 on his phone, 226 at 375x667, 127 at 320x568. Both are one line now.
// This gate holds the width against the screen itself, so a longer sentence cannot take it again, whichever sentence it is.
//
// HOW IT READS. From before the review starts a reader on the page looks at every painted frame: the board's box, what the page has to scroll, and which of its states it is in, told by the
// words of its line. The walk: the review of a pasted game of 12 moves, the engine held back (Starting the chess engine), the engine ready (Analyzing move ...), Stop asked and answered with
// Keep going, the second look (Checking mistakes again), the end. Then the other walk (left): a review of a game of 35 moves is running when he starts the review of a saved Coach game, so
// the box says where the first one waits. The taps are real taps. The sentences and the box are found by their words, not by a name in the page.
//  TC-RV87a PRECONDITION every state of the walk was on the screen, each for ten painted frames or more
//  TC-RV87b the board is as wide as the screen gives: 355 or more of his 375 (the browser's page and the installed app), 290 or more at 375x667, 175 or more at 320x568; sideways as it
//           was, as tall as the screen: 352 at 761x375, 328 at 667x375 (his phone with its strips, 336, is in gate 548)
//  TC-RV87c in all the frames of the walk the board has one box, Stop's question included, and the page has nothing to scroll
//  TC-RV87d the sentences: while the engine loads "This can take a minute on a busy phone."; the box "Keep the app open or the review waits.", one line upright (at 320x568 two are let pass:
//           the letters of this machine are a sixth wider than the phone's), "Keep the app open" in its own color
//  TC-RV87e no word of the screen is cut, under the tab bar or under 12 points; Stop and Try it are 44 or more
//  TC-RV87f Stop's question stands whole over the tab bar: its sentence, Stop review and Keep going, both 44 or more and hit where they stand; Keep going takes it away again
//  TC-RV87g with another review left behind the box says "Keep the app open. Your other review waits at move K of 35.", whole, K the move kept; the board as wide as in b, and in one box
//  TC-RV87h zero app errors
// Sizes: kunal761 (his phone, the page in the browser), app (his phone, the installed app), w375h667, se, w761h375 and w667h375 (sideways). CT_G620_GEOS and CT_G620_ONLY=run,left narrow a run
// (a subset is never the whole gate). CT_G620_SHOT (or CT_SHOTS)=<folder> saves pictures.
// NOT COVERED: a review on the server (its box is in the same place and one line; it is not live); an iPad and a computer (gate 548 has their waiting screens).
// CONTROLS: gates/pairs/jobs/the-board-is-full-width-while-a-review-runs-2026-12-24.json.
// CONTROL-RECORD: c9442511 2026-12-24 total=31 red=9 scope=trial:0ae96e10d998 how=#557 RV87 (batch 18, B33), THE TREE BEFORE, CT_G620_GEOS=app,w375h667,se CT_G620_ONLY=run: the board 289 in the installed app on his phone, 226 at 375x667 and 127 at 320x568 - TC-RV87b red at each; c red at each (Stop's question took the page and the board up 54, 54 and 73); d red at each (the two old sentences)
// CONTROL-RECORD: 173ba1ad 2026-12-24 total=31 red=6 scope=trial:ebf4bb274ce8 how=#557 RV87 (batch 18, B33), the break the-long-loading-sentence-again, CT_G620_GEOS=app,w375h667,se CT_G620_ONLY=run: the board 321, 276 and 141 - b and d red at each
// CONTROL-RECORD: 173ba1ad 2026-12-24 total=41 red=4 scope=trial:4dd319c1c5b0 how=#557 RV87 (batch 18, B33), the break stops-question-under-the-puzzle-again, CT_G620_GEOS=kunal761,app,w375h667,se CT_G620_ONLY=run: with the question the page goes up 69 to 98 and the board with it - c red at each, nothing else
// CONTROL-RECORD: 173ba1ad 2026-12-24 total=15 red=2 scope=trial:b21e1a7ee85b how=#557 RV87 (batch 18, B33), the break the-other-reviews-line-takes-the-boards-room, CT_G620_GEOS=app,w375h667 CT_G620_ONLY=left: with another review left behind the board is 340 in the installed app and 277 at 375x667 - g's width red at both
const fs=require('fs');const L=require('../lib');const P=require('../drive/play');const V=require('../drive/review');const E=require('../engine-extract');
const CELL={kunal761:{min:355},app:{min:355,app:1},w375h667:{min:290},se:{min:175},w761h375:{min:352,side:1},w667h375:{min:328,side:1}};
const GEOS=(process.env.CT_G620_GEOS||Object.keys(CELL).join(',')).split(',').map(s=>s.trim()).filter(Boolean),ONLY=(process.env.CT_G620_ONLY||'run,left').split(',');
const SHOT=process.env.CT_G620_SHOT||process.env.CT_SHOTS||'';if(SHOT)fs.mkdirSync(SHOT,{recursive:true});
// ── the games. In SHORT the score after 5.d3 stands 2 under its two neighbors by hand, so the review looks at it again (gate 445 has that rule)
const SHORT=E.parsePGN('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O 7. Re1 a6 8. Bb3 Ba7 9. h3 h6 10. Nbd2 Re8 11. Nf1 Be6 12. Bc2 d5'),ODD=9;
const LONG=E.parsePGN('1. d4 d5 2. c4 dxc4 3. e4 e5 4. Nf3 exd4 5. Qxd4 Qxd4 6. Nxd4 Nf6 7. Bxc4 Nxe4 8. Nc3 Nxc3 9. bxc3 Bc5 10. O-O O-O 11. Bf4 Bd7 12. Rfe1 Rc8 13. Rab1 Nc6 14. Rxb7 Bxd4 15. cxd4 Nxd4 16. h3 g6 17. Rd1 Bc6 18. Rxc7 Rxc7 19. Bxc7 Rc8 20. Be5 Ne6 21. Ba6 Rd8 22. Rxd8+ Nxd8 23. Bd4 Bd5 24. Bxa7 Bxa2 25. f4 Ne6 26. f5 gxf5 27. Bb7 Kf8 28. Kf1 Bc4+ 29. Ke1 f6 30. h4 Nf4 31. Bb8 Ng6 32. g3 Ke7 33. Kd2 f4 34. Bxf4 Nxf4 35. gxf4 Kf7');
const COACH=E.parsePGN('1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. Nbd2 a5 7. O-O Rb8 8. Nd4 exd4 9. Bb5 Bb4 10. Bxc6+ bxc6 11. cxb4 axb4 12. Nb3 Ra8 13. Nxd4 c5 14. Nb5 Bd7 15. Qa4 g5 16. Nxc7+ Qxc7 17. Qxa8+ Bc8 18. Qd5 Nxd5');
const text=(sans)=>sans.map((s,i)=>(i%2===0?(i/2+1)+'. ':'')+s).join(' '),PGN=(sans,b)=>'[White "Sam Rivers"]\n[Black "'+b+'"]\n[Result "1-0"]\n\n'+text(sans)+' 1-0';
const u=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo||'');const key=(fen)=>fen.split(' ').slice(0,4).join(' ');
const MOVES={},SCORE={};   // position -> the engine's two moves (own: its best is the move played; else another legal one, so a move after which the score falls is a slip) and its score, White's side, centipawns
const game=(sans,cp,own)=>{const R=E.loadSANs(sans);if(R.plies.length!==sans.length)throw new Error('a game of this gate does not read: '+R.plies.length+' of '+sans.length);
  R.positions.forEach((q,i)=>{const f=key(E.toFEN(q)),g=E.getLegal(q).map(u),m=R.plies[i]?u(R.plies[i].move):g[0];MOVES[f]=(own?[m,g.find(x=>x!==m)]:[g.find(x=>x!==m),m]).filter(Boolean);SCORE[f]=cp(i);});};
game(COACH,()=>40,true);game(LONG,()=>40,true);game(SHORT,(i)=>i===ODD?200:400);
// ── the stand-in engine: not ready until open() is called; a review's search (depth 16 and more) waits while hold is on, one of the second look (depth 19 and more) while again is on
function fish(cfg){
  const RW=window.Worker;const F=window.__fish={ready:!!cfg.ready,hold:false,again:false,ms:cfg.ms,wait:[],held:[]};F.open=()=>{F.ready=true;F.wait.splice(0).forEach(f=>f());};F.go=()=>{F.hold=F.again=false;F.held.splice(0).forEach(f=>f());};
  window.Worker=function(url,o){if(!/stockfish/i.test(String(url)))return new RW(url,o);
    const w={onmessage:null,onerror:null};let dead=false,fen='',depth=0,run=0,t=null;const hear=[];
    const say=(s)=>{if(dead)return;const e={data:s};if(w.onmessage)w.onmessage(e);hear.forEach(f=>f(e));};
    const end=()=>{if(!run||dead)return;run=0;clearTimeout(t);const k=fen.split(' ').slice(0,4).join(' '),M=cfg.moves[k]||[],v=cfg.score[k]==null?40:cfg.score[k],cp=v*(/ b /.test(fen)?-1:1);
      say('info depth 1 seldepth 1 multipv 1 score cp '+cp+' nodes 20 nps 20000 time 1'+(M[0]?' pv '+M[0]:''));say('info depth '+depth+' seldepth '+depth+' multipv 1 score cp '+cp+' nodes 9000 nps 90000 time 9'+(M[0]?' pv '+M[0]:''));
      if(M[1])say('info depth '+depth+' seldepth '+depth+' multipv 2 score cp '+(cp-9)+' nodes 9000 nps 90000 time 9 pv '+M[1]);say('bestmove '+(M[0]||'(none)'));};
    const due=()=>{if(run&&depth>=16&&(F.hold||(F.again&&depth>=19)))F.held.push(due);else end();};
    w.postMessage=(m)=>{m=String(m);setTimeout(()=>{if(dead)return;if(m==='uci')say('uciok');else if(m==='isready'){if(F.ready)say('readyok');else F.wait.push(()=>say('readyok'));}else if(m==='stop')end();else if(/^position fen /.test(m))fen=m.slice(13).trim();
      else if(/^go/.test(m)){const d=/depth (\d+)/.exec(m);depth=d?+d[1]:12;run=1;clearTimeout(t);t=setTimeout(due,depth>=16?F.ms:15);}},0);};
    w.terminate=()=>{dead=true;clearTimeout(t);};w.addEventListener=(k,f)=>{if(k==='message')hear.push(f);};w.removeEventListener=(k,f)=>{const i=hear.indexOf(f);if(i>=0)hear.splice(i,1);};
    return w;};
}
// ── every painted frame of the waiting screen: its state, the board's box, what the page has to scroll and how far it is scrolled
const WATCH=()=>{window.__rv=[];const q=(s)=>document.querySelector('[data-ct="'+s+'"]');const f=()=>{try{const w=q('ana-wait'),bd=q('ana-board');if(w&&bd){const r=bd.getBoundingClientRect();if(r.width>0){const h=(v)=>Math.round(v*2)/2,p=((q('ana-progress')||{}).textContent||'').trim(),root=document.getElementById('root');
      const st=(/^Starting the chess engine/.test(p)?'start':/^Checking mistakes again/.test(p)?'again':/^Analyzing move /.test(p)?'time':'other')+([...w.querySelectorAll('button')].some(e=>/^Keep going$/.test((e.textContent||'').trim()))?' ask':'');
      const z={st,box:[r.left,r.top,r.width,r.height].map(h).join(' '),w:Math.round(r.width*10)/10,over:Math.max(0,root.scrollHeight-root.clientHeight),at:Math.round(root.scrollTop)};const a=window.__rv,y=a[a.length-1];
      if(y&&y.st===z.st&&y.box===z.box&&y.over===z.over&&y.at===z.at)y.n++;else a.push({...z,n:1});}}}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);};
// ── one reading of the screen
const READ=()=>{const r1=(v)=>Math.round(v*10)/10,R=(e)=>{const r=e.getBoundingClientRect();return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};const tx=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();
  const box=document.querySelector('[data-ct="ana-wait"]');if(!box)return null;const root=document.getElementById('root'),shown=(e)=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const c=getComputedStyle(e);return c.visibility!=='hidden'&&c.display!=='none';};
  const pr=document.createElement('div');pr.style.cssText='position:fixed;visibility:hidden;padding:0 0 env(safe-area-inset-bottom,0px) 0';document.body.appendChild(pr);const ib=parseFloat(getComputedStyle(pr).paddingBottom)||0;pr.remove();
  const bar=document.querySelector('[data-ct="tabbar"]'),side=!!bar&&bar.getAttribute('data-side')==='1',foot=(bar&&!side&&shown(bar))?bar.getBoundingClientRect().top:innerHeight-ib;
  const lines=(e)=>{const g=document.createRange();g.selectNodeContents(e);const T=[...g.getClientRects()].filter(r=>r.width>1.5).map(r=>r.bottom).sort((a,b)=>a-b);let n=0,last=-99;for(const t of T)if(t-last>8){n++;last=t;}return n;};
  const texts=[],cut=[],small=[],out=[];const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);for(let n;(n=w.nextNode());){const s=n.nodeValue.trim();if(!s)continue;const p=n.parentElement;if(!p||!shown(p)||p.closest('[aria-hidden="true"]'))continue;const g=document.createRange();g.selectNodeContents(n);const t=g.getBoundingClientRect();if(t.width<1.5||t.height<1.5)continue;
    const z=parseFloat(getComputedStyle(p).fontSize);texts.push(s);if(z<11.95)small.push(s.slice(0,24)+' '+z);if(t.left<-0.5||t.right>innerWidth+0.5||t.top<-0.5||t.bottom>foot+0.5)out.push(s.slice(0,30));
    for(let a=p;a&&a!==root;a=a.parentElement){const o=getComputedStyle(a),k=a.getBoundingClientRect();if(/hidden|clip/.test(o.overflowX)&&(t.right>k.right+0.6||t.left<k.left-0.6)){cut.push(s.slice(0,28)+' ('+Math.round(t.width)+' in '+Math.round(k.width)+')');break;}if(/hidden|clip/.test(o.overflowY)&&(t.bottom>k.bottom+1.5||t.top<k.top-1.5)){cut.push(s.slice(0,28)+' (below its box)');break;}if(a===box)break;}}
  const by=(re)=>{const a=[...box.querySelectorAll('div,span')].filter(e=>shown(e)&&!e.closest('[aria-hidden="true"]')&&re.test(tx(e)));return a.sort((x,y)=>tx(x).length-tx(y).length||x.getBoundingClientRect().width*x.getBoundingClientRect().height-y.getBoundingClientRect().width*y.getBoundingClientRect().height)[0]||null;};
  const btn=(re)=>{const e=[...box.querySelectorAll('button')].find(x=>shown(x)&&re.test(tx(x)));if(!e)return null;const r=R(e),x=(r.l+r.r)/2,y=(r.t+r.b)/2,h=x>=0&&y>=0&&x<innerWidth&&y<innerHeight?document.elementFromPoint(x,y):null;return {...r,hit:!!h&&(h===e||e.contains(h)),x,y};};
  const kp=by(/^Keep the app open\.? .+/),own=kp&&[...kp.querySelectorAll('*')].find(e=>/^Keep the app open\.?$/.test(tx(e))),ld=by(/^This can take a minute/),qn=by(/^Stop this review\?/),bd=box.querySelector('[data-ct="ana-board"]');
  return {vw:innerWidth,vh:innerHeight,foot:r1(foot),side,board:bd?R(bd):null,line:tx(box.querySelector('[data-ct="ana-progress"]')||document.createElement('i')),time:tx(box.querySelector('[data-ct="ana-engines"]')||document.createElement('i')),
    keep:kp?{...R(kp),s:tx(kp),lines:lines(kp),own:!!own&&getComputedStyle(own).color!==getComputedStyle(kp).color,color:own?getComputedStyle(own).color:null}:null,load:ld?{s:tx(ld),lines:lines(ld)}:null,ask:qn?{...R(qn),s:tx(qn),lines:lines(qn)}:null,
    stop:btn(/^Stop$/),yes:btn(/^Stop review$/),no:btn(/^Keep going$/),try:btn(/^Try it$/),n:texts.length,cut,small,out,over:r1(root.scrollHeight-root.clientHeight),at:r1(root.scrollTop)};};
const LINE=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="ana-progress"]');return e&&e.getBoundingClientRect().width>0?(e.textContent||'').trim():(document.querySelector('[data-ct="rev-summary"]')?'the summary':'');}).catch(()=>'');
const till=async(b,re,ms)=>{const t=Date.now();let s='';for(;;){s=await LINE(b);if(re.test(s))return s;if(Date.now()-t>ms)return null;await b.settle(60);}};
const pct=(s)=>{const m=/(\d+)%$/.exec(s||'');return m?+m[1]:null;};
const past=async(b,p,ms)=>{const t=Date.now();for(;;){const s=await LINE(b);if((pct(s)||0)>=p)return s;if(/summary/.test(s)||Date.now()-t>ms)return null;await b.settle(40);}};
const fishy=(b,f)=>b.page.evaluate((f)=>{const F=window.__fish;if(f.set)Object.assign(F,f.set);if(f.call)F[f.call]();},f);
const shot=async(b,n)=>{if(SHOT)await b.page.screenshot({path:SHOT+'/620-'+n+'.png'}).catch(()=>{});};
const box=(r)=>r?r.l+' to '+r.r+', '+r.t+' to '+r.b:'not there';
const STORE={ct_pool:'3',ct_welcome:'skip',ct_ccuser:'gateme',ct_acctask_swept:'1',ct_bril_reset_v1:'1',ct_coachgames:[{id:'c1',pgn:'[White "You"]\n[Black "Pip"]\n[Result "1-0"]\n[CTCoach "on"]\n\n'+text(COACH)+' 1-0',uc:'w',w:'You',b:'Pip',res:'1-0',n:COACH.length,notes:0,at:1796000000000}]};
const launch=async(k,name,cfg)=>{const o=CELL[k].app?L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name:'620-'+name+'-'+k,store:Object.assign({},STORE,L.HOME_SCREEN_APP.store)})):{geo:k,name:'620-'+name+'-'+k,store:STORE};if(SHOT)o.dpr=2;const b=await L.launch(o);   // pictures at two points to one
  await b.ctx.addInitScript(fish,Object.assign({ms:450,ready:false,moves:MOVES,score:SCORE},cfg));await b.ctx.addInitScript(WATCH);await b.open();return b;};
const paste=async(b,pgn)=>{await V.toList(b);await V.openAdd(b);await b.page.locator('textarea').fill(pgn);await b.settle(150);await b.page.evaluate(()=>{window.__rv=[];});await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:50});};
const tap=async(b,r)=>{if(r)await b.page.mouse.click(r.x,r.y);await b.settle(600);};
// each state stands until the gate lets the review go on, so on a busy machine, whose browser paints few frames, it stands until twelve of them are painted
const stood=async(b,st)=>{const t=Date.now();for(;;){const n=await b.page.evaluate((st)=>window.__rv.filter(f=>f.st===st).reduce((a,f)=>a+f.n,0),st).catch(()=>0);if(n>=12||Date.now()-t>8000)return n;await b.settle(80);}};
const guard=async(T,what,f)=>{try{await f();}catch(e){L.say(false,T+what+' was walked to its end: '+String(e&&e.message||e).replace(/\s+/g,' ').slice(0,220));}};
const whole=(T,id,what,x,more)=>L.say(!!x&&x.n>=5&&!x.cut.length&&!x.small.length&&!x.out.length&&(more||(()=>true))(x),T+id+' '+what+': none of its '+(x?x.n:0)+' texts is cut ('+(x&&x.cut.join(', ')||'none')+'), under the tab bar or off the screen ('+(x&&x.out.join(', ')||'none')+') or under 12 points ('+(x&&x.small.join(', ')||'none')+')',x&&{stop:x.stop&&x.stop.h,tryIt:x.try&&x.try.h});
const frames=async(b,T,k,states)=>{const fr=await b.page.evaluate(()=>window.__rv.slice()),by={};for(const f of fr)by[f.st]=(by[f.st]||0)+f.n;const seen=Object.keys(by).map(s=>s+' '+by[s]).join(', ');
  L.say(states.every(s=>(by[s]||0)>=10),T+'TC-RV87a PRECONDITION every state of the walk was on the screen, in painted frames: '+(seen||'none'),by);
  const min=CELL[k].min,w=fr.map(f=>f.w),lo=Math.min(...w),boxes=[...new Set(fr.map(f=>f.box))],roll=fr.filter(f=>f.over>1||f.at>0),n=fr.reduce((a,f)=>a+f.n,0);
  return {fr,lo,min,boxes,roll,n,wide:fr.length>0&&lo>=min,still:fr.length>0&&boxes.length===1&&!roll.length,say:boxes.length+' box'+(boxes.length===1?'':'es')+' in '+n+' frames ('+fr.map(f=>f.st+': '+f.box+(f.over>1||f.at>0?', '+f.over+' to scroll, at '+f.at:'')+' x'+f.n).slice(0,9).join('; ')+')'};};

// ── run: one review from its first frame to its last
async function run(k){const T=k+' ',C=CELL[k];const b=await launch(k,'run');
  await guard(T,'run',async()=>{await paste(b,PGN(SHORT,'example_player'));
    const s0=await till(b,/^Starting the chess engine/,15000);await b.settle(1300);await stood(b,'start');const S=await b.page.evaluate(READ);await shot(b,k+'-1-the-engine-loads');
    await fishy(b,{call:'open'});const s1=await past(b,30,20000);await fishy(b,{set:{hold:true}});await b.settle(700);await stood(b,'time');const M=await b.page.evaluate(READ);await shot(b,k+'-2-the-moves-are-read');
    if(M)await tap(b,M.stop);await stood(b,'time ask');const A=await b.page.evaluate(READ);await shot(b,k+'-3-stop-asks');if(A)await tap(b,A.no);const K=await b.page.evaluate(READ);
    await fishy(b,{set:{again:true,hold:false}});await fishy(b,{call:'go'});await fishy(b,{set:{again:true}});const s2=await till(b,/^Checking mistakes again|summary/,30000);await b.settle(700);await stood(b,'again');const G=await b.page.evaluate(READ);await shot(b,k+'-4-the-second-look');
    await fishy(b,{call:'go'});const s3=await till(b,/summary/,30000);const F=await frames(b,T,k,['start','time','time ask','again']);
    L.say(F.wide,T+'TC-RV87b the board is '+F.lo+' wide or more in every frame of a screen '+(S?S.vw:'?')+' wide (at least '+F.min+' is asked)',{start:S&&S.board,time:M&&M.board,ask:A&&A.board,again:G&&G.board});
    L.say(F.still&&!!s0&&!!s1&&/^Checking/.test(s2||'')&&!!s3,T+'TC-RV87c from "'+(s0||'the engine never loading')+'" to the summary the board has '+F.say+', and the page has nothing to scroll',{s0,s1,s2,s3});
    L.say(!!S&&S.time==='This can take a minute on a busy phone.'&&!!S.keep&&S.keep.s==='Keep the app open or the review waits.'&&S.keep.own&&(C.side||S.keep.lines===1||(k==='se'&&S.keep.lines===2)),T+'TC-RV87d while the engine loads: "'+(S?S.time:'')+'"; the box: "'+(S&&S.keep?S.keep.s:'not there')+'", '+(S&&S.keep?S.keep.lines+' line(s), "Keep the app open" in '+S.keep.color:''),{keep:S&&S.keep});
    for(const [n,x] of [['while the engine loads',S],['while the moves are read',M],['with the question of Stop',A],['in the second look',G]])whole(T,'TC-RV87e',n,x,n==='with the question of Stop'?null:(x)=>!!x.stop&&x.stop.h>=43.5&&x.stop.hit&&!!x.try&&x.try.h>=43.5&&x.try.hit);
    L.say(!!A&&!!A.ask&&/ picks up here\.$/.test(A.ask.s)&&A.ask.t>=0&&!!A.yes&&!!A.no&&[A.yes,A.no].every(r=>r.h>=43.5&&r.hit&&r.b<=A.foot+0.5&&r.t>=0)&&!!K&&!K.yes&&!K.no&&!!K.stop,T+'TC-RV87f Stop\'s question stands whole over the tab bar (which starts at '+(A?A.foot:'?')+'): its sentence, Stop review at '+box(A&&A.yes)+', Keep going at '+box(A&&A.no)+'; Keep going takes it away',{ask:A&&A.ask,yes:A&&A.yes,no:A&&A.no});});
  L.say(b.errs.length===0,T+'TC-RV87h run: zero app errors',b.errs.slice(0,3));await b.close();}

// ── left: another review runs when he starts this one
async function left(k){const T=k+' ',C=CELL[k];const b=await launch(k,'left',{ready:true,ms:40});
  await guard(T,'left',async()=>{await paste(b,PGN(LONG,'example_player'));const s0=await past(b,32,20000);await fishy(b,{set:{hold:true}});await b.settle(500);
    await P.states['cpu-m0'](b);await P.tapBtn(b,/^More$/,500);await b.tapCt('more-coach-saved');await b.settle(450);await b.page.evaluate(()=>{window.__rv=[];});await b.tapCt('coach-saved-row',0);
    await till(b,/^Analyzing move /,15000);await b.settle(900);await stood(b,'time');const M=await b.page.evaluate(READ);await shot(b,k+'-5-another-review-waits');if(M)await tap(b,M.stop);await stood(b,'time ask');const A=await b.page.evaluate(READ);await shot(b,k+'-6-another-review-waits-stop-asks');if(A)await tap(b,A.no);
    const kept=await b.page.evaluate(()=>{try{const o=JSON.parse(localStorage.getItem('ct_anapart')||'{}');return Object.keys(o).map(x=>Object.keys(o[x].r||{}).filter(i=>o[x].r[i]&&o[x].r[i].ok).length);}catch(e){return null;}}),at=kept&&kept.length===1?Math.ceil(kept[0]/2):null;
    const F=await frames(b,T,k,['time','time ask']);
    L.say(!!s0&&at>0&&!!M&&!!M.keep&&M.keep.s==='Keep the app open. Your other review waits at move '+at+' of 35.'&&M.keep.own,T+'TC-RV87g the box says "'+(M&&M.keep?M.keep.s:'nothing')+'" ('+(M&&M.keep?M.keep.lines:0)+' line(s)), and the phone has kept '+(kept||[]).join(' and ')+' of its 70 half-moves',{keep:M&&M.keep});
    L.say(F.wide,T+'TC-RV87g the board is '+F.lo+' wide or more with it (at least '+F.min+' is asked)',{time:M&&M.board,ask:A&&A.board});L.say(F.still,T+'TC-RV87g it has '+F.say+', and the page has nothing to scroll');
    whole(T,'TC-RV87g','with another review left behind',M);whole(T,'TC-RV87g','and with the question of Stop',A,(x)=>!!x.yes&&!!x.no&&x.yes.hit&&x.no.hit&&x.yes.h>=43.5&&x.no.h>=43.5);});
  L.say(b.errs.length===0,T+'TC-RV87h left: zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{for(const k of GEOS){if(!CELL[k])throw new Error('no size '+k);if(ONLY.includes('run'))await run(k);if(ONLY.includes('left'))await left(k);}},'620-the-board-is-full-width-while-a-review-runs');
