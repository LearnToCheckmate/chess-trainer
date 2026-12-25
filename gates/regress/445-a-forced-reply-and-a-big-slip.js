'use strict';
// gates/regress/445-a-forced-reply-and-a-big-slip.js - RV52. TC-RV445a..TC-RV445m.
//
// WHY [batch 18, jobs/a-forced-reply-carries-its-score-back-before-a-move-is-called-a-slip-2026-12-23; Kunal, bug 6 of 11, about 10am ET Wed 23 Dec 2026; the app
// audit's finding A8-04]. Hamppe v Meitner, Vienna 1872, drawn by endless checks: 14...b6+ is the only move that holds. A Quick review called it an Inaccuracy and
// showed 14...bxc6, which loses, as best; the bar stood at +4.2 for White after it and fell to 0.0 after 15.Kb5, White's only legal move. TWO STEPS:
//   1 A FORCED REPLY CARRIES ITS SCORE BACK. A position with one legal move takes the score found after that move, so the bar does not move on a forced move; and
//     when a check leaves one reply and the score after it is half a pawn or more better for the mover than the review knew, the move played is the best one.
//   2 A DOUBTFUL SCORE IS SEARCHED ONCE MORE. The scores on both sides of it say one side is 1.5 pawns or more ahead, it says 1.5 or more less than both, and a move beside
//     it is graded a slip of 1.5 pawns or more for it. It is searched a few plies deeper, and each of the two slips takes the deeper score where that gives it a milder
//     grade. A slip it does not, and every other move, keeps what it had.
//
// HOW IT READS. node: the app's own grader (gates/engine-extract.js on chess.jsx) over stored numbers, gates/fixtures/445-a-forced-reply-and-a-big-slip.json: the
// audit's game as the app's own search reads it at each depth, and one of his games at Quick; and over numbers written here by hand. The browser: the audit's game REVIEWED FROM NOTHING on the
// bundle under test, at Quick, then read as he reads it - the waiting line, the grade, the bar on every frame of the step over the forced move, the three cards.
//
//   TC-RV445a node  PRECONDITION the games replay, White has one legal move after 14...b6+, and on the first search's numbers alone a Quick review calls 14...b6+ a slip.
//   TC-RV445b node  14...b6+ is Good or better at every depth, and it is the review's own best move there.
//   TC-RV445c node  A FORCED MOVE DOES NOT MOVE THE SCORE: before and after every only move of the fixture, at every depth, the score is one score.
//   TC-RV445d node  WHAT IS ASKED AGAIN: by hand, a winning side that seems to have thrown half its lead away for one move; not a score further out than its neighbours, not
//                   one between level neighbours, not a drop that stays, not a smaller gap, not a mate; and in his own game the positions pinned by hand and no other.
//   TC-RV445e node  THE DEEPER SCORE IS USED WHERE IT IS MILDER: both slips beside it are taken back when it comes back, one step milder when it comes half way, and nothing
//                   at all changes when it stands or falls further. Every other move keeps the grade it had. In his own game 42...Qg3+, called a Mistake on such a score, is
//                   no slip, and 43.Qg2 is one step milder.
//   TC-RV445f node  a position the engine did not finish leaves its slips on the first numbers.
//   TC-RV445g       THE WAITING SCREEN says 'Checking mistakes again' for the last part of a review (the doubtful scores, a threat for each slip), on one line; the words never flash - they
//                   come only when they will stand for a second or more - and the percent never goes back.
//   TC-RV445h       A REVIEW RUN FROM NOTHING: 14...b6+ reads Good or better and its sentence names no better move; the numbers it stored, the second look's among
//                   them, are the fixture's.
//   TC-RV445i       THE BAR DOES NOT MOVE ON THE FORCED REPLY: from 14...b6+ to 15.Kb5 and back every frame prints one number, and the board does not move.
//   TC-RV445j       THE CARDS: after 14...b6+ one card, starting 15.Kb5; before it the first card is 14...b6+, not 14...bxc6.
//   TC-RV445k       A REVIEW HE ALREADY HAS (saved before this, no second look in it) opens with the new grade.
//   TC-RV445m       zero app errors.
// SITUATIONS: his phone 375x761 and 320x568, each: a short game from nothing for the waiting line; and the audit's game, from nothing on his phone and from a saved review at 320x568,
//   with the bar and the cards.
// NOT covered: the deeper levels live (the server review runs the same functions, gate 356; their numbers are the fixture's), the time it adds (claude/agents/rv52/).
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3': the audit's game is reviewed from nothing on the pooled Stockfish path, and what the browser lines say of its grades, the bar and the waiting line is said of that path alone. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: c7e439eb 2026-12-23 total=15 red=6 scope=env:CT_G445_GEOS=node how=RV52 (#557, seat B6) from the breaks of its pairs file, the node half on each broken chess.jsx (CT_SRC): a-big-slip-is-not-searched-again reddens six lines (d twice, e four times); a-forced-reply-keeps-its-own-score four (b reads Inaccuracy with bxc6 best, and c, at Quick and at Deep); the-move-that-holds-is-not-the-best two (b at both). The fourth break, the-bar-reads-the-forced-position-itself, is the screen half's
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8'));
const GEOS=(process.env.CT_G445_GEOS||'node,kunal761,se').split(',');
const GOOD=['Good','Excellent','Best','Great','Brilliant'],SLIP=['Inaccuracy','Miss','Mistake','Blunder'];
const B6=27;                                   // 14...b6+ is the 28th half-move; position 28 is White to move with 15.Kb5 alone
const HIS=FX.his;                              // one of his games at Quick: {pgn,evW,ev2W,bU,aU,ag}
const HIS_ASKED=[51,59,84];                    // the positions its second look asks, by hand: 3.3, 1.7, 4.2 after 26.b3; 1.9, 0.3, 1.9 after 30.Nf3; -2.4, -0.5, -5.0 after 42...Qg3+
const HIS_MOVED=[[83,'42...Qg3+','Mistake',GOOD],[84,'43.Qg2','Blunder',['Mistake']]];   // and the two grades it changes: 1.9 pawns lost on the first numbers, none on the deeper ones
const res={};const rep=(k,pgn)=>res[k]||(res[k]=E.loadSANs(E.parsePGN(pgn)));
const label=(g)=>g&&g.cls?g.cls.label:null;
const has=(n,i)=>typeof n.evW[i]==='number'&&typeof n.evW[i+1]==='number';   // a deeper level holds positions 24 to 31 alone (claude/agents/rv52/window.js)
const graded=(r,n,ag)=>{const X=E.revPairs(r,n,ag||null);return {X,g:r.plies.map((p,i)=>has(n,i)?E.revGradePly(r,X,i,false,null):null)};};
const first=(r,n)=>r.plies.map((p,i)=>!has(n,i)?null:E.sfGradePly(r.positions[i],p.move,n.evW[i],n.evW[i+1],n.ev2W[i],n.bU[i],n.aU[i],null,undefined,false,E.gradeHist(r,n.evW,n.bU,i,null)));   // the review before: each move on its neighbours' scores
// what the page shows
const SEEN=(labels)=>{const o={};const row=document.querySelector('[data-ct="rev-move-line"]');o.line=row?(row.innerText||'').replace(/\s+/g,' ').trim():null;
  if(row){for(const s of row.querySelectorAll('span')){const t=(s.textContent||'').replace(/\s+/g,'').trim();for(const l of labels)if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l)){o.label=l;break;}if(o.label)break;}
    if(!o.label)for(const s of row.querySelectorAll('span[aria-label]')){const a=s.getAttribute('aria-label');if(labels.indexOf(a)>=0&&s.getAttribute('title')===a){o.label=a;break;}}}
  const w=document.querySelector('[data-ct="rev-grade-sheet"] [data-ct="rev-why-txt"]')||document.querySelector('[data-ct="rev-why-txt"]');o.words=w?(w.textContent||'').replace(/\s+/g,' ').trim():null;const s=document.querySelector('[data-ct="rev-grade-sheet"]');o.sheet=s?(s.innerText||'').replace(/\s+/g,' ').trim():null;return o;};
const LIVE=()=>{const n=document.querySelector('[data-ct="eval-bar-num"]');const c=[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(x=>x.getAttribute('role')==='button');const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];const r=bd?bd.getBoundingClientRect():null;
  return {bar:n?(n.innerText||'').trim():null,cards:c.map(x=>(x.getAttribute('aria-label')||'').replace(/^Line \d+: /,'').replace(/\. Tap to play it$/,'')),board:r?[r.left,r.top,r.width].map(v=>Math.round(v*100)/100):null};};
const settled=async(b)=>{let o=null;for(let k=0;k<80;k++){o=await b.page.evaluate(LIVE);if(o.bar&&o.cards.length)break;await b.page.waitForTimeout(250);}await b.settle(700);return b.page.evaluate(LIVE);};
// every number the bar prints while `act` runs and settles, read on each frame the page draws
const frames=async(b,act)=>{await b.page.evaluate(()=>{window.__bar=[];window.__barOn=true;const f=()=>{if(!window.__barOn)return;const n=document.querySelector('[data-ct="eval-bar-num"]');const t=n?(n.innerText||'').trim():'(no bar)';const a=window.__bar;if(!a.length||a[a.length-1]!==t)a.push(t);requestAnimationFrame(f);};f();});
  await act();await settled(b);await b.settle(900);return b.page.evaluate(()=>{window.__barOn=false;return window.__bar.slice();});};
// the waiting screen, every change of its line and its bar
function watchWait(){window.__ana=[];const read=()=>{const p=document.querySelector('[data-ct="ana-progress"]'),s=document.querySelector('[data-ct="ana-strip"]');if(!p){if(window.__ana.length&&!window.__anaEnd)window.__anaEnd=performance.now();return;}const r=p.getBoundingClientRect(),h=parseFloat(getComputedStyle(p).lineHeight)||r.height;const g=document.createRange();g.selectNodeContents(p);const q=g.getClientRects();
    const t=(p.textContent||'').trim(),a=window.__ana,o={t,at:performance.now(),v:s?+s.getAttribute('aria-valuenow'):null,lines:new Set([...q].map(x=>Math.round(x.top))).size,left:Math.min(...[...q].map(x=>x.left)),right:Math.max(...[...q].map(x=>x.right)),h};if(!a.length||a[a.length-1].t!==t)a.push(o);};
  const go=()=>{new MutationObserver(read).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-valuenow']});};if(document.documentElement)go();else document.addEventListener('DOMContentLoaded',go);}
const review=(b)=>b.page.evaluate(()=>{const v=window.__ctReview;let e=null;try{const E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const k=Object.keys(E).sort((x,y)=>(E[y].at||0)-(E[x].at||0))[0];e=k?E[k]:null;}catch(x){}
  return v?{path:v.engine&&v.engine.path,plies:v.plies.length,again:v.engine&&v.engine.again||null,evW:e&&e.evW,ag:e&&e.ag}:null;});
// how long the words stood, from the first frame that has them to the last frame of the waiting screen; -1 when they never came
const stood=(a,end)=>{const x=a.find(q=>/^Checking mistakes again/.test(q.t));return x?Math.round(end-x.at):-1;};
const waitLine=(geo,a,W,end,must)=>{const again=a.filter(x=>/^Checking mistakes again/.test(x.t)),v=a.filter(x=>x.v!=null).map(x=>x.v),ms=stood(a,end);let back=0;for(let i=1;i<v.length;i++)if(v[i]<v[i-1])back++;
  if(must)L.say(again.length>0&&again.every(x=>x.lines===1&&x.left>=0&&x.right<=W),'TC-RV445g '+geo+' the waiting screen says "'+(again[0]?again[0].t:'nothing about it')+'", on one line inside the screen ('+again.length+' reading(s))',again.slice(0,2));
  L.say(ms===-1||ms>=900,'TC-RV445g '+geo+' '+(must?'and the words stand long enough to read':'the words come for the audit\'s game only if they will stand')+' ('+(ms<0?'they did not come: the last part was short':(ms/1000).toFixed(1)+' s')+')',{ms});
  L.say(v.length>5&&back===0,'TC-RV445g '+geo+' '+(must?'and the':'the')+' percent never goes back ('+v.length+' changes, '+v[0]+' to '+v[v.length-1]+', '+back+' back)',v.slice(-12));};
// each search the app asks for is held back by window.__slow ms, so a short review's last part is long enough for the words on any machine; nothing else about a search changes
function slowGo(){const RW=window.Worker;window.__slow=0;function W(u,o){const w=new RW(u,o),pm=w.postMessage.bind(w);w.postMessage=function(m){if(window.__slow&&/^go /.test(String(m)))setTimeout(()=>pm(m),window.__slow);else pm.apply(null,arguments);};return w;}W.prototype=RW.prototype;window.Worker=W;}
// with CT_SHOTS=<folder> the run saves what he would look at: the waiting line, 14...b6+ with its grade, and the cards where it was there to play
const pic=(b,name)=>process.env.CT_SHOTS?b.shot('557-rv52-'+name).catch(()=>{}):null;
const picWait=async(b,name,done)=>{if(!process.env.CT_SHOTS)return;for(let k=0;k<1200&&!done.v;k++){const t=await b.page.evaluate(()=>{const p=document.querySelector('[data-ct="ana-progress"]');return p?(p.textContent||''):'';}).catch(()=>'');if(/^Checking mistakes again/.test(t)){await pic(b,name);return;}await b.page.waitForTimeout(80);}};
const SHORT='[White "Opponent"]\n[Black "Kunal"]\n[Result "*"]\n\n1. e4 e5 2. Nf3 Qh4 3. Nxh4 d6 4. Qg4 a6 5. Qe2 Be7 *';   // White wins the queen, leaves his own to the bishop with 4.Qg4, and Black does not take it: level between 6 pawns and 13 ahead
/* numbers by hand over a quiet game: White is `base` ahead at every position but the ones a line names, so what is asked and what changes can be read off the line. `ans` is what the
   deeper search says of a position (none: the engine did not finish) */
const QUIET=E.loadSANs(E.parsePGN('[White "A"]\n[Black "B"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d3 d6 6. O-O O-O 7. Re1 a6 8. Bb3 Ba7 9. h3 h6 10. Nbd2 Re8 11. Nf1 Be6 12. Bc2 d5 *'));
const hand=async(at,ans,base)=>{const N=QUIET.plies.length,B=base==null?400:base,n={evW:new Array(N+1).fill(B),ev2W:new Array(N+1).fill(B-10),bU:new Array(N).fill('a2a3'),aU:new Array(N).fill(null)};for(const k in at)n.evW[+k]=at[k];const X=E.revPairs(QUIET,n,null),asked=[];
  const r=await E.revLookAgain(QUIET,X,(i)=>E.revGradePly(QUIET,X,i,false,null),null,async(ps)=>{asked.push(ps.slice());const o={};for(const p of ps)if(ans&&ans[p]!=null)o[p]={ok:true,cp:ans[p],mate:null,bestmove:'a2a4',cp2:0,mate2:null,alt:null,pv:['a2a4']};return o;});
  const Y=E.revPairs(QUIET,n,r.ag),lab=(q)=>QUIET.plies.map((p,i)=>label(E.revGradePly(QUIET,q,i,false,null)));const a=lab(X),b=lab(Y);return {asked,ag:r.ag,a,b,moved:a.map((v,i)=>v===b[i]?null:i).filter(i=>i!==null)};};

L.run(async()=>{
  const A=rep('audit',FX.audit.pgn),H=rep('his',HIS.pgn);
  if(GEOS.includes('node')){
    // ── a. the fixture ──
    {const one=E.getLegal(A.positions[B6+1]),q=FX.audit.levels.find(l=>l.lv===0),f=q?label(first(A,q)[B6]):null;
     L.say(A.ok&&A.plies.length===36&&A.plies[B6].san==='b6+'&&one.length===1&&E.toSAN(A.positions[B6+1],one[0],E.applyMove(A.positions[B6+1].board,one[0]))==='Kb5'&&FX.audit.levels.every(l=>l.evW.length===37)&&H.ok&&HIS.evW.length===H.plies.length+1&&SLIP.includes(f),
       'TC-RV445a node PRECONDITION the two games replay with a number at every position, 15.Kb5 is White\'s only move after 14...b6+, and on the first search\'s numbers alone a Quick review calls 14...b6+ "'+f+'"',{levels:FX.audit.levels.map(l=>l.name),plies:A.plies.length,one:one.length});}
    // ── b, c. every depth ──
    for(const l of FX.audit.levels){const now=graded(A,l,l.ag),was=label(first(A,l)[B6]),x=now.X.P[B6],g=now.g[B6];
      L.say(GOOD.includes(label(g))&&x.b==='b7b6'&&!g.bestSan,'TC-RV445b node '+l.name+': 14...b6+ is "'+label(g)+'" and the review\'s own best move ("'+was+'" on the first numbers, with '+(l.bU[B6]||'none')+' as best)',{bf:x.bf,af:x.af,loss:g.loss});
      let n=0;const bad=[];for(let i=0;i<A.plies.length;i++){if(!has(l,i)||E.getLegal(A.positions[i]).length!==1)continue;n++;const q=now.X.P[i],v=E.revBack(q.af,A.positions[i].turn);if(q.bf!==v||(i>0&&now.X.P[i-1].af!==q.bf))bad.push([i,A.plies[i].san,now.X.P[i-1]&&now.X.P[i-1].af,q.bf,q.af]);}
      L.say(n>0&&!bad.length,'TC-RV445c node '+l.name+': over the '+n+' only move(s) '+(l.to?'among moves '+(l.from/2+1)+' to '+Math.ceil(l.to/2):'of the game')+' the score is the same before and after it (15.Kb5: '+(l.evW[B6+1]/100).toFixed(2)+' and '+(l.evW[B6+2]/100).toFixed(2)+' on the first numbers, '+(x.af/100).toFixed(2)+' now)',bad.slice(0,4));}
    // ── d, e, f. the second look, on numbers by hand (5.d3 is half-move 8, White's, so position 9 is the one after it) and on his game ──
    {const J=JSON.stringify,back=await hand({9:200},{9:390}),still=await hand({9:200},{9:210}),worse=await hand({9:200},{9:-80}),half=await hand({9:200},{9:300}),none=await hand({9:200},{});
     const out=await hand({9:-300},{},20),far=await hand({9:-300},{9:20},-400),step=await hand(Object.fromEntries([...Array(16)].map((_,i)=>[9+i,200])),{}),small=await hand({9:260},{}),mate=await hand({9:-99700},{9:400});
     L.say(SLIP.includes(back.a[8])&&SLIP.includes(back.a[9])&&[back,still,worse,half,none].every(x=>J(x.asked)==='[[9]]'),'TC-RV445d node a score of 2 between two of 4 is searched again, once, for the two slips it makes (5.d3 '+back.a[8]+', 5...d6 '+back.a[9]+')',[back,still,worse,half,none].map(x=>x.asked));
     L.say([out,step,mate].every(x=>SLIP.includes(x.a[8]))&&[out,far,step,small,mate].every(x=>x.asked.length===0),'TC-RV445d node none of these is: 3 behind between two level scores (5.d3 '+out.a[8]+'), a gap in Black\'s lead that White\'s own move made, a drop that stays ('+step.a[8]+'), one only 1.4 less ('+small.a[8]+'), a mate the engine found ('+mate.a[8]+')',{out:out.asked,far:far.asked,step:step.asked,small:small.asked,mate:mate.asked});
     L.say(J(back.ag.i)==='[8,9]'&&J(back.moved)==='[8,9]'&&GOOD.includes(back.b[8])&&GOOD.includes(back.b[9]),'TC-RV445e node when the deeper score is 3.9 the two moves are no slips: 5.d3 '+back.a[8]+' to '+back.b[8]+', 5...d6 '+back.a[9]+' to '+back.b[9]+', and the other '+(QUIET.plies.length-2)+' moves keep their grades',{i:back.ag.i,moved:back.moved});
     L.say(half.moved.length>0&&half.moved.every(i=>i===8||i===9)&&half.moved.every(i=>E.revSev({cls:{label:half.b[i]}})<E.revSev({cls:{label:half.a[i]}})),'TC-RV445e node when it is 3 they are milder: 5.d3 '+half.a[8]+' to '+half.b[8]+', 5...d6 '+half.a[9]+' to '+half.b[9],{moved:half.moved});
     L.say([still,worse].every(x=>x.ag.i.length===0&&x.moved.length===0&&!!x.ag.p[9])&&still.ag.p[9][0]===210,'TC-RV445e node when it stands, or falls further, the answer is kept and no grade moves (5.d3 '+still.b[8]+' and '+worse.b[8]+')',{still:still.moved,worse:worse.moved});
     L.say(none.moved.length===0&&none.ag.i.length===0&&Object.keys(none.ag.p).length===0,'TC-RV445f node with the search not finished 5.d3 keeps its first grade ('+none.b[8]+')',none.ag);
     const a=graded(H,HIS,null),ask=E.revAgainAsk(H,a.X,(i)=>a.g[i]),big=a.g.filter(g=>SLIP.includes(label(g))&&(g.loss||0)>=150).length,cl=(v)=>Math.max(-1000,Math.min(1000,v)),near=(p)=>[p-1,p,p+1].map(q=>cl(HIS.evW[q]));
     L.say(J(ask.p)===J(HIS_ASKED)&&ask.p.every(p=>{const [l,v,r]=near(p),s=l>0?1:-1;return s*l>=150&&s*r>=150&&Math.min(s*l,s*r)-s*v>=150;}),'TC-RV445d node of his game\'s '+big+' big slips the second look asks '+ask.p.length+' positions, those pinned by hand, each between two that put the same side further ahead ('+ask.p.map(p=>'after '+(Math.floor((p-1)/2)+1)+((p-1)%2?'...':'.')+H.plies[p-1].san+': '+near(p).map(v=>(v/100).toFixed(1)).join(', ')).join(' | ')+')',{asked:ask.p,pinned:HIS_ASKED});
     const again=await E.revLookAgain(H,a.X,(i)=>a.g[i],HIS.ag.p,async()=>({}),16),b=graded(H,HIS,HIS.ag),mv=H.plies.map((p,i)=>label(a.g[i])===label(b.g[i])?null:i).filter(i=>i!==null);
     L.say(J(again.ag.i)===J(HIS.ag.i)&&again.searched===0&&J(mv)===J(HIS_MOVED.map(m=>m[0]))&&HIS_MOVED.every(([i,nm,was,now])=>H.plies[i].san===nm.replace(/^\d+\.+/,'')&&label(a.g[i])===was&&now.includes(label(b.g[i]))),'TC-RV445e node on the answers his game\'s review stored, '+HIS_MOVED.map(([i,nm])=>nm+' goes from '+label(a.g[i])+' to '+label(b.g[i])).join(' and ')+', and the other '+(H.plies.length-mv.length)+' moves keep their grades',{moved:mv.map(i=>H.plies[i].san+' '+label(a.g[i])+' '+label(b.g[i])),i:again.ag.i});}
  }
  const errs=[];
  const step=async(b,geo)=>{// the bar over the forced move, both ways, and the cards either side
    await R.goPly(b,B6+1);const p0=await settled(b);const fwd=await frames(b,()=>R.goPly(b,B6+2)),p1=await b.page.evaluate(LIVE);const bk=await frames(b,()=>R.goPly(b,B6+1)),p2=await b.page.evaluate(LIVE);
    L.say(!!p0.bar&&fwd.length===1&&fwd[0]===p0.bar&&p1.bar===p0.bar,'TC-RV445i '+geo+' the bar reads '+p0.bar+' after 14...b6+ and prints nothing else on the way over 15.Kb5 ('+fwd.join(' > ')+')',{before:p0.bar,after:p1.bar,frames:fwd});
    L.say(bk.length===1&&bk[0]===p0.bar&&p2.bar===p0.bar,'TC-RV445i '+geo+' nor on the way back ('+bk.join(' > ')+')',bk);
    L.say(!!p0.board&&JSON.stringify(p0.board)===JSON.stringify(p1.board)&&JSON.stringify(p0.board)===JSON.stringify(p2.board),'TC-RV445i '+geo+' and the board does not move or change size ('+(p0.board||[]).join(', ')+')',[p0.board,p1.board,p2.board]);
    await pic(b,'after-14-b6-'+geo);L.say(p0.cards.length===1&&/^king to b5, /.test(p0.cards[0])&&p0.cards[0].indexOf(', '+E.spoken(p0.bar))>0/* RE-KEYED #557 LS47: a card's name says its move and its score in words */,'TC-RV445j '+geo+' after 14...b6+ there is one card, the only move, on the bar\'s score ("'+(p0.cards[0]||'none')+'")',p0.cards);
    await R.goPly(b,B6);const q=await settled(b);await pic(b,'before-14-b6-'+geo);L.say(q.cards.length>=2&&/^pawn to b6, check, /.test(q.cards[0])&&q.bar===p0.bar,'TC-RV445j '+geo+' and where it was there to play the first card is 14...b6+ on the same score, before the engine\'s quicker pick ("'+q.cards.join('" / "')+'")',{cards:q.cards,bar:q.bar});};
  const grade=async(b,geo,id,what)=>{await R.goPly(b,B6+1);await R.gradeSheet(b,true);await b.settle(450);const o=await b.page.evaluate(SEEN,[...L.GRADES,'Forced']);await R.gradeSheet(b,false).catch(()=>{});
    L.say(!!o.line&&/b6/.test(o.line)&&GOOD.includes(o.label)&&!/bxc6/.test((o.words||'')+' '+(o.sheet||'')),'TC-RV445'+id+' '+geo+' '+what+' 14...b6+ reads "'+o.label+'" and nothing says another move was better ("'+o.words+'")',o);return o;};
  // a short game reviewed from nothing: the score after 4.Qg4 is doubtful, so the waiting screen says it is looked at again; the deeper answer confirms it and no grade moves
  const shortGame=async(b,geo)=>{const done={v:false},w=picWait(b,'checking-again-'+geo,done);await b.page.evaluate(()=>{window.__slow=400;});await R.importPgn(b,SHORT);done.v=true;await w;const v=await review(b),{a,end,W}=await b.page.evaluate(()=>{const x={a:window.__ana||[],end:window.__anaEnd,W:innerWidth};window.__ana=[];window.__anaEnd=0;window.__slow=0;return x;});
    L.say(!!v&&v.path!=='cache'&&v.path!=='builtin'&&v.plies===10&&!!v.ag&&!!v.ag.p[7]&&Object.keys(v.ag.p).length===1&&v.ag.i.length===0,'TC-RV445g '+geo+' PRECONDITION a short game was reviewed from nothing (path '+(v&&v.path)+') and one score, the one after 4.Qg4, a queen left to the bishop that Black did not take, was looked at again and stood',v&&{again:v.again,evW:v.evW,ag:v.ag&&v.ag.i});waitLine(geo,a,W,end,true);};
  // ── HIS PHONE: the audit's game, reviewed from nothing ──
  if(GEOS.includes('kunal761')){const geo='kunal761',b=await L.launch(L.geoOpts({geo,name:'g445-review',store:{ct_pool:'3'}}));await b.ctx.addInitScript(watchWait);await b.ctx.addInitScript(slowGo);await b.open();
   try{await shortGame(b,geo);await R.importPgn(b,FX.audit.pgn);const v=await review(b),{a,end,W}=await b.page.evaluate(()=>({a:window.__ana||[],end:window.__anaEnd,W:innerWidth}));waitLine(geo,a,W,end,false);
    const q=FX.audit.levels.find(l=>l.lv===0);const deepOf=(g)=>g&&g.p?JSON.stringify([g.i,Object.keys(g.p).map(k=>[+k,g.p[k][0],g.p[k][1],g.p[k][2]])]):null;L.say(!!v&&v.path!=='cache'&&v.path!=='builtin'&&v.plies===36&&JSON.stringify(v.evW)===JSON.stringify(q.evW)&&deepOf(v.ag)===deepOf(q.ag),'TC-RV445h '+geo+' PRECONDITION the game was reviewed from nothing (path '+(v&&v.path)+') and stored the numbers of the fixture\'s Quick review, its second look too ('+deepOf(v&&v.ag)+')',v&&{again:v.again,evW:(v.evW||[]).slice(26,31),want:q.evW.slice(26,31),ag:deepOf(q.ag)});
    await R.startReview(b);await grade(b,geo,'h','in that review');await step(b,geo);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
   }finally{await b.close();}}
  // ── 320x568: the waiting line on a short game, then a review he already has ──
  if(GEOS.includes('se')){const geo='320x568',q=FX.audit.levels.find(l=>l.lv===0);const old={evW:q.evW,ev2W:q.ev2W,bU:q.bU,aU:q.aU,pvU:q.pvU,thU:{},det:1,at:1766400000000};
   const b=await L.launch(L.geoOpts({geo:'se',name:'g445-saved',store:{ct_pool:'3',ct_evalcache:{[FX.audit.key]:old}}}));await b.ctx.addInitScript(watchWait);await b.ctx.addInitScript(slowGo);await b.open();
   try{await shortGame(b,geo);
    await R.importPgn(b,FX.audit.pgn);const v=await review(b);L.say(!!v&&v.path==='cache'&&v.plies===36,'TC-RV445k '+geo+' PRECONDITION the audit\'s game opens from numbers saved before this (path '+(v&&v.path)+')',v&&v.again);
    await R.startReview(b);await grade(b,geo,'k','in the saved review');await step(b,geo);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
   }finally{await b.close();}}
  if(GEOS.includes('kunal761')||GEOS.includes('se'))L.say(errs.length===0,'TC-RV445m '+(GEOS.includes('kunal761')?'kunal761':'320x568')+' zero app errors ('+errs.length+')',errs.slice(0,4));
},'445-a-forced-reply-and-a-big-slip');
