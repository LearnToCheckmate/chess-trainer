'use strict';
// gates/regress/445-a-forced-reply-and-a-big-slip.js - RV52. TC-RV445a..TC-RV445m.
//
// WHY [batch 18, jobs/a-forced-reply-carries-its-score-back-before-a-move-is-called-a-slip-2026-12-23; Kunal, bug 6 of 11, about 10am ET Wed 23 Dec 2026; the app
// audit's finding A8-04]. Hamppe v Meitner, Vienna 1872, drawn by endless checks: 14...b6+ is the only move that holds. A Quick review called it an Inaccuracy and
// showed 14...bxc6, which loses, as best; the bar stood at +4.2 for White after it and fell to 0.0 after 15.Kb5, White's only legal move. TWO STEPS:
//   1 A FORCED REPLY CARRIES ITS SCORE BACK. A position with one legal move takes the score found after that move, so the bar does not move on a forced move; and
//     when a check leaves one reply and the score after it is half a pawn or more better for the mover than the review knew, the move played is the best one.
//   2 A BIG SLIP IS SEARCHED AGAIN. A move graded Inaccuracy or worse that swings by 1.5 pawns or more has its position and the one after it searched again, four
//     plies deeper, and is graded on those two scores.
//
// HOW IT READS. node: the app's own grader (gates/engine-extract.js on chess.jsx) over stored numbers, gates/fixtures/445-a-forced-reply-and-a-big-slip.json: the
// audit's game as the app's own search reads it at each depth, and one of his games with its second look. The browser: the audit's game REVIEWED FROM NOTHING on the
// bundle under test, at Quick, then read as he reads it - the waiting line, the grade, the bar on every frame of the step over the forced move, the three cards.
//
//   TC-RV445a node  PRECONDITION the games replay, White has one legal move after 14...b6+, and on the first search's numbers alone a Quick review calls 14...b6+ a slip.
//   TC-RV445b node  14...b6+ is Good or better at every depth, and it is the review's own best move there.
//   TC-RV445c node  A FORCED MOVE DOES NOT MOVE THE SCORE: before and after every only move of the fixture, at every depth, the score is one score.
//   TC-RV445d node  the second look is asked of the big slips and of nothing else: the plies by hand, two positions each.
//   TC-RV445e node  THE DEEPER ANSWER IS KEPT, by hand: a slip that was none, and a blunder that stays one. Every other move keeps the grade it had.
//   TC-RV445f node  a position the engine did not finish leaves its slip on the first numbers.
//   TC-RV445g       THE WAITING SCREEN says 'Checking big mistakes again', on one line, and its percent never goes back.
//   TC-RV445h       A REVIEW RUN FROM NOTHING: 14...b6+ reads Good or better and its sentence names no better move; the numbers it stored are the fixture's.
//   TC-RV445i       THE BAR DOES NOT MOVE ON THE FORCED REPLY: from 14...b6+ to 15.Kb5 and back every frame prints one number, and the board does not move.
//   TC-RV445j       THE CARDS: after 14...b6+ one card, starting 15.Kb5; before it the first card is 14...b6+, not 14...bxc6.
//   TC-RV445k       A REVIEW HE ALREADY HAS (saved before this, no second look in it) opens with the new grade.
//   TC-RV445m       zero app errors.
// SITUATIONS: his phone 375x761 (the review from nothing, the bar, the cards), 320x568 (a short game from nothing for the waiting line; the saved review, the bar).
// NOT covered: the deeper levels live (the server review runs the same functions, gate 356; their numbers are the fixture's), the time it adds (claude/agents/rv52/).
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8'));
const GEOS=(process.env.CT_G445_GEOS||'node,kunal761,se').split(',');
const GOOD=['Good','Excellent','Best','Great','Brilliant'],SLIP=['Inaccuracy','Miss','Mistake','Blunder'];
const B6=27;                                   // 14...b6+ is the 28th half-move; position 28 is White to move with 15.Kb5 alone
const HIS=FX.his;                              // {white,black,pgn,lv,evW,ev2W,bU,aU,ag,pins:{again:[plies],moved:[[ply,name,first,now]],stay:[[ply,name,label]]}}
const res={};const rep=(k,pgn)=>res[k]||(res[k]=E.loadSANs(E.parsePGN(pgn)));
const label=(g)=>g&&g.cls?g.cls.label:null;
const graded=(r,n,ag)=>{const X=E.revPairs(r,n,ag||null);return {X,g:r.plies.map((p,i)=>E.revGradePly(r,X,i,false,null))};};
const first=(r,n)=>r.plies.map((p,i)=>E.sfGradePly(r.positions[i],p.move,n.evW[i],n.evW[i+1],n.ev2W[i],n.bU[i],n.aU[i],null,undefined,false,E.gradeHist(r,n.evW,n.bU,i,null)));   // the review before: each move on its neighbours' scores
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
function watchWait(){window.__ana=[];const read=()=>{const p=document.querySelector('[data-ct="ana-progress"]'),s=document.querySelector('[data-ct="ana-strip"]');if(!p)return;const r=p.getBoundingClientRect(),h=parseFloat(getComputedStyle(p).lineHeight)||r.height;const g=document.createRange();g.selectNodeContents(p);const q=g.getClientRects();
    const t=(p.textContent||'').trim(),a=window.__ana,o={t,v:s?+s.getAttribute('aria-valuenow'):null,lines:new Set([...q].map(x=>Math.round(x.top))).size,left:Math.min(...[...q].map(x=>x.left)),right:Math.max(...[...q].map(x=>x.right)),h};if(!a.length||a[a.length-1].t!==t)a.push(o);};
  const go=()=>{new MutationObserver(read).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-valuenow']});};if(document.documentElement)go();else document.addEventListener('DOMContentLoaded',go);}
const review=(b)=>b.page.evaluate(()=>{const v=window.__ctReview;let e=null;try{const E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const k=Object.keys(E).sort((x,y)=>(E[y].at||0)-(E[x].at||0))[0];e=k?E[k]:null;}catch(x){}
  return v?{path:v.engine&&v.engine.path,plies:v.plies.length,again:v.engine&&v.engine.again||null,evW:e&&e.evW,ag:e&&e.ag}:null;});
const waitLine=(geo,a,W)=>{const again=a.filter(x=>/^Checking big mistakes again/.test(x.t)),v=a.filter(x=>x.v!=null).map(x=>x.v);let back=0;for(let i=1;i<v.length;i++)if(v[i]<v[i-1])back++;
  L.say(again.length>0&&again.every(x=>x.lines===1&&x.left>=0&&x.right<=W),'TC-RV445g '+geo+' the waiting screen says "'+(again[0]?again[0].t:'nothing about it')+'", on one line inside the screen ('+again.length+' reading(s))',again.slice(0,2));
  L.say(v.length>5&&back===0,'TC-RV445g '+geo+' and its percent never goes back ('+v.length+' changes, '+v[0]+' to '+v[v.length-1]+', '+back+' back)',v.slice(-12));};
const SHORT='[White "Opponent"]\n[Black "Kunal"]\n[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';   // 3...Nf6 allows mate: a big slip at every depth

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
      let n=0;const bad=[];for(let i=0;i<A.plies.length;i++){if(E.getLegal(A.positions[i]).length!==1)continue;n++;const q=now.X.P[i],v=E.revBack(q.af,A.positions[i].turn);if(q.bf!==v||(i>0&&now.X.P[i-1].af!==q.bf))bad.push([i,A.plies[i].san,now.X.P[i-1]&&now.X.P[i-1].af,q.bf,q.af]);}
      L.say(n>0&&!bad.length,'TC-RV445c node '+l.name+': over the '+n+' only move(s) of the game the score is the same before and after it (15.Kb5: '+(l.evW[B6+1]/100).toFixed(2)+' and '+(l.evW[B6+2]/100).toFixed(2)+' on the first numbers, '+(x.af/100).toFixed(2)+' now)',bad.slice(0,4));}
    // ── d, e, f. his game: the second look ──
    {const P=HIS.pins,f=first(H,HIS),a=graded(H,HIS,null),b=graded(H,HIS,HIS.ag),ask=E.revAgainAsk(H,a.X,(i)=>a.g[i]);
     const nm=(i)=>(Math.floor(i/2)+1)+(i%2?'...':'.')+H.plies[i].san,ps=[...new Set(P.again.flatMap(i=>[i,E.revAfter(a.X.F,a.X.N,i)]))].filter(p=>!E.revOver(H.positions[p])).sort((x,y)=>x-y);
     L.say(JSON.stringify(ask.i)===JSON.stringify(P.again)&&JSON.stringify(ask.p)===JSON.stringify(ps),'TC-RV445d node the second look is asked of '+ask.i.length+' of his '+H.plies.length+' moves, the big slips by hand ('+ask.i.map(nm).join(', ')+'), and of the position before and after each ('+ask.p.length+')',{asked:ask.i,pinned:P.again,positions:ask.p});
     for(const [i,name,was,now] of P.moved)L.say(nm(i)===name&&label(a.g[i])===was&&label(b.g[i])===now,'TC-RV445e node '+name+' is "'+label(a.g[i])+'" on the first look and "'+label(b.g[i])+'" on the second, pinned '+was+' to '+now+' ('+(a.X.P[i].bf/100).toFixed(1)+' to '+(a.X.P[i].af/100).toFixed(1)+' first, '+(b.X.P[i].bf/100).toFixed(1)+' to '+(b.X.P[i].af/100).toFixed(1)+' four plies deeper)',{loss:[a.g[i].loss,b.g[i].loss]});
     for(const [i,name,lab] of P.stay)L.say(nm(i)===name&&label(a.g[i])===lab&&label(b.g[i])===lab&&b.X.P[i].deep===true,'TC-RV445e node '+name+' is looked at again and stays "'+label(b.g[i])+'"',{loss:[a.g[i].loss,b.g[i].loss]});
     const near=new Set(P.again.flatMap(i=>[i,i+1])),oth=H.plies.map((p,i)=>i).filter(i=>!near.has(i)),mv=oth.filter(i=>label(a.g[i])!==label(b.g[i]));
     L.say(oth.length>20&&!mv.length,'TC-RV445e node and the other '+oth.length+' moves keep the grade they had (moved: '+mv.length+')',mv.map(nm));
     const i=P.moved[0][0],cut={i:HIS.ag.i,p:Object.assign({},HIS.ag.p)};delete cut.p[i+1];const c=graded(H,HIS,cut);
     L.say(label(c.g[i])===P.moved[0][2]&&!c.X.P[i].deep,'TC-RV445f node with the position after it not finished by the engine, '+nm(i)+' keeps its first grade, "'+label(c.g[i])+'"',{deep:!!c.X.P[i].deep});}
  }
  const errs=[];
  const step=async(b,geo)=>{// the bar over the forced move, both ways, and the cards either side
    await R.goPly(b,B6+1);const p0=await settled(b);const fwd=await frames(b,()=>R.goPly(b,B6+2)),p1=await b.page.evaluate(LIVE);const bk=await frames(b,()=>R.goPly(b,B6+1)),p2=await b.page.evaluate(LIVE);
    L.say(!!p0.bar&&fwd.length===1&&fwd[0]===p0.bar&&p1.bar===p0.bar,'TC-RV445i '+geo+' the bar reads '+p0.bar+' after 14...b6+ and prints nothing else on the way over 15.Kb5 ('+fwd.join(' > ')+')',{before:p0.bar,after:p1.bar,frames:fwd});
    L.say(bk.length===1&&bk[0]===p0.bar&&p2.bar===p0.bar,'TC-RV445i '+geo+' nor on the way back ('+bk.join(' > ')+')',bk);
    L.say(!!p0.board&&JSON.stringify(p0.board)===JSON.stringify(p1.board)&&JSON.stringify(p0.board)===JSON.stringify(p2.board),'TC-RV445i '+geo+' and the board does not move or change size ('+(p0.board||[]).join(', ')+')',[p0.board,p1.board,p2.board]);
    L.say(p0.cards.length===1&&/^15\.Kb5, /.test(p0.cards[0])&&p0.cards[0].indexOf(', '+p0.bar)>0,'TC-RV445j '+geo+' after 14...b6+ there is one card, the only move, on the bar\'s score ("'+(p0.cards[0]||'none')+'")',p0.cards);
    await R.goPly(b,B6);const q=await settled(b);L.say(q.cards.length>=2&&/^14\.\.\.b6\+, /.test(q.cards[0])&&q.bar===p0.bar,'TC-RV445j '+geo+' and where it was there to play the first card is 14...b6+ on the same score, before the engine\'s quicker pick ("'+q.cards.join('" / "')+'")',{cards:q.cards,bar:q.bar});};
  const grade=async(b,geo,id,what)=>{await R.goPly(b,B6+1);await R.gradeSheet(b,true);await b.settle(450);const o=await b.page.evaluate(SEEN,[...L.GRADES,'Forced']);await R.gradeSheet(b,false).catch(()=>{});
    L.say(!!o.line&&/b6/.test(o.line)&&GOOD.includes(o.label)&&!/bxc6/.test((o.words||'')+' '+(o.sheet||'')),'TC-RV445'+id+' '+geo+' '+what+' 14...b6+ reads "'+o.label+'" and nothing says another move was better ("'+o.words+'")',o);return o;};
  // ── HIS PHONE: the audit's game, reviewed from nothing ──
  if(GEOS.includes('kunal761')){const geo='kunal761',b=await L.launch(L.geoOpts({geo,name:'g445-review',store:{ct_pool:'3'}}));await b.ctx.addInitScript(watchWait);await b.open();
   try{await R.importPgn(b,FX.audit.pgn);const v=await review(b),a=await b.page.evaluate(()=>window.__ana||[]),W=await b.page.evaluate(()=>innerWidth);waitLine(geo,a,W);
    const q=FX.audit.levels.find(l=>l.lv===0);L.say(!!v&&v.path!=='cache'&&v.path!=='builtin'&&v.plies===36&&JSON.stringify(v.evW)===JSON.stringify(q.evW),'TC-RV445h '+geo+' PRECONDITION the game was reviewed from nothing (path '+(v&&v.path)+') and stored the numbers of the fixture\'s Quick review',v&&{again:v.again,evW:(v.evW||[]).slice(26,31),want:q.evW.slice(26,31)});
    await R.startReview(b);await grade(b,geo,'h','in that review');await step(b,geo);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
   }finally{await b.close();}}
  // ── 320x568: the waiting line on a short game, then a review he already has ──
  if(GEOS.includes('se')){const geo='320x568',q=FX.audit.levels.find(l=>l.lv===0);const old={evW:q.evW,ev2W:q.ev2W,bU:q.bU,aU:q.aU,pvU:q.pvU,thU:{},det:1,at:1766400000000};
   const b=await L.launch(L.geoOpts({geo:'se',name:'g445-saved',store:{ct_pool:'3',ct_evalcache:{[FX.audit.key]:old}}}));await b.ctx.addInitScript(watchWait);await b.open();
   try{await R.importPgn(b,SHORT);const v0=await review(b),a=await b.page.evaluate(()=>window.__ana||[]),W=await b.page.evaluate(()=>innerWidth);L.say(!!v0&&v0.path!=='cache'&&v0.path!=='builtin'&&v0.plies===7&&!!v0.ag&&v0.ag.i.includes(5),'TC-RV445g '+geo+' PRECONDITION a seven-move game was reviewed from nothing (path '+(v0&&v0.path)+') and 3...Nf6, which allows mate, was looked at again',v0&&v0.again);waitLine(geo,a,W);
    await R.importPgn(b,FX.audit.pgn);const v=await review(b);L.say(!!v&&v.path==='cache'&&v.plies===36,'TC-RV445k '+geo+' PRECONDITION the audit\'s game opens from numbers saved before this (path '+(v&&v.path)+')',v&&v.again);
    await R.startReview(b);await grade(b,geo,'k','in the saved review');await step(b,geo);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
   }finally{await b.close();}}
  if(GEOS.includes('kunal761')||GEOS.includes('se'))L.say(errs.length===0,'TC-RV445m '+(GEOS.includes('kunal761')?'kunal761':'320x568')+' zero app errors ('+errs.length+')',errs.slice(0,4));
},'445-a-forced-reply-and-a-big-slip');
