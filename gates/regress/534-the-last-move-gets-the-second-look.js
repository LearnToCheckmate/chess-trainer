'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31) and 320x568. What is read is a grade, its words and the bar's number, which no width changes.
// INPUT SPACE. VISITS: Hamppe v Meitner and one of his games cut at every move, as a game in progress stands (gates/fixtures/445-a-forced-reply-and-a-big-slip.json, the numbers of a
//   review at Quick, Deep and Deeper); a game that ended in mate and one in stalemate; the first of them reviewed from nothing by the engine on his phone. NEVER VISITS: the developer
//   switch's games in progress (their review is this one, run again as moves arrive), Deepest, a review stored before this (Kunal's question 557-q-looked-again), a set-up position.
// THE ENGINE BRANCH: ct_pool 3 for the live review; the numbers it stores are the fixture's, whichever path searched them (gate 33).
// gates/regress/534-the-last-move-gets-the-second-look.js - RV73. TC-RV73a..TC-RV73h, story US-R347.
//
// WHY [batch 18, jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23, its first half; the final read of the batch, findings RW3]. RV52 looks past a forced
// reply and looks again at a doubtful score before a move is called a slip. Both need the move after it, and the last move of a game has none - which is where a game in progress opens:
// 14...b6+ as the last move of Hamppe v Meitner read Inaccuracy ("You are losing") beside a bar at 0.0, and Great one move later. Now
//   1 a last position with one legal move is read past that move: one search more, at the review's own depth (entry.ag.e, revEndLook);
//   2 a last score that says 1.5 pawns or more less than the winning one before it is searched again deeper, as a doubtful one inside the game is.
//  a node  PRECONDITION: cut at 14...b6+ White has one legal move, and on the numbers without the look the last move is a slip at Quick and at Deep.
//  b node  with it, 14...b6+ as the last move is Good or better and the best move, at Quick, Deep and Deeper, and no other move's grade changes.
//  c node  WHAT IS ASKED over every cut of the two games: exactly the cuts that leave one legal move, once, at the review's own depth, read past the only moves; nothing where the game is over.
//  d node  his 42...Qg3+ as the last move so far: asked again deeper, no slip on the stored answer; a slip as before when the answer stands or never came.
//  e node  a last slip by a side that was not ahead is not asked, nor is a last move that ended the game.
//  f node  THE SERVER'S REVIEW (functions/review-run.js) with a stand-in engine that answers from the same numbers: the same searches, the same grade.
//  g       LIVE, his phone: the game cut at 14...b6+ reviewed from nothing; the last move reads Good or better, no sentence names a better move, and its score is the bar's.
//  h       320x568: that review stored and opened again: the same grade, nothing searched.
// CONTROL-RECORD: 79bafb5e 2026-12-23 total=10 red=4 scope=env:CT_G534_GEOS=node how=RV73 (#557, seat B6) from the breaks of its pairs file, the node half: the-last-position-is-not-read-past-its-only-move reddens b at Quick and Deep (Inaccuracy), c (118 of 121) and f; a-last-slip-is-not-asked-again two (d); the-server-stops-at-the-last-position one (f)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=18 red=8 scope=trial:feff076b753c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23.json, break the-last-position-is-not-read-past-its-only-move: nothing is searched past the end: 14...b6+ as the last move is an Inaccuracy again, beside a bar at 0.0 - red: TC-RV73b, TC-RV73c, TC-RV73g, TC-RV73h; the real code (bundle 898b9067870c) 18 of 18 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=18 red=2 scope=trial:1a9faa9ac13c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23.json, break a-last-slip-is-not-asked-again: the last score is never doubted: his 42...Qg3+ stays a Mistake while it is the last move - red: TC-RV73d; the real code (bundle 898b9067870c) 18 of 18 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=18 red=1 scope=trial:de4b78074d26 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-second-look-reaches-the-last-move-and-a-review-he-already-has-2026-12-23.json, break the-server-stops-at-the-last-position: the server's review leaves the look past the end out, so a review made there grades the last move differently from the phone - red: TC-RV73f; the real code (bundle 898b9067870c) 18 of 18 in the same run
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8'));
const GEOS=(process.env.CT_G534_GEOS||'node,kunal761,se').split(',');
const GOOD=['Good','Excellent','Best','Great','Brilliant'],SLIP=['Inaccuracy','Miss','Mistake','Blunder'];
const B6=27,HISM=83,HIS=FX.his;   // 14...b6+ is half move 28 of the one game, 42...Qg3+ half move 84 of the other
const play=(pgn)=>E.loadSANs(E.parsePGN(pgn));const A=play(FX.audit.pgn),H=play(HIS.pgn);
// a game as it stood after n half moves, and the numbers a review of it would hold
const cut=(res,n)=>({ok:true,plies:res.plies.slice(0,n),positions:res.positions.slice(0,n+1)});
const nums=(l,n)=>({evW:l.evW.slice(0,n+1),ev2W:l.ev2W.slice(0,n+1),bU:l.bU.slice(0,n),aU:l.aU.slice(0,n)});
const num=(v)=>typeof v==='number';
const label=(g)=>g&&g.cls?g.cls.label:null;
const grades=(r,n,ag)=>{const X=E.revPairs(r,n,ag||null);return {X,g:r.plies.map((p,i)=>num(n.evW[i])&&num(n.evW[i+1])?E.revGradePly(r,X,i,false,null):null)};};
// an engine's answer for a score, in the form a review reads (the side is White's)
const said=(cp,pv)=>({ok:true,mate:Math.abs(cp)>=90000?(cp>0?1:-1)*Math.max(1,Math.round((100000-Math.abs(cp))/100)):null,cp:Math.abs(cp)>=90000?null:cp,cp2:null,mate2:null,alt:null,bestmove:(pv||[])[0]||null,pv:pv||[]});
// both steps over a game cut at its last move: `past` answers the look past the only move, `deep` the deeper one
const steps=async(r,n,past,deep)=>{const asked=[],run=async(ps,slips,own)=>{const o={};for(const p of ps){const q=E.revAt(r,p);asked.push({p,own:!!own,past:q.mv.map(m=>E._moveU(m)),fen:q.fen});const v=own?past:deep;if(num(v))o[p]=said(v,['a2a3']);}return o;};
  const X0=E.revPairs(r,n,null),z=await E.revEndLook(r,X0,run),ag0=z?{i:[],p:{},e:z}:null,X1=E.revPairs(r,n,ag0),k=await E.revLookAgain(r,X1,(i)=>E.revGradePly(r,X1,i,false,null),null,run,16);return {asked,ag:k.ag,z};};
const SEEN=(labels)=>{const o={};const row=document.querySelector('[data-ct="rev-move-line"]');o.line=row?(row.innerText||'').replace(/\s+/g,' ').trim():null;
  if(row){for(const s of row.querySelectorAll('span')){const t=(s.textContent||'').replace(/\s+/g,'').trim();for(const l of labels)if(t===l||(t.length>l.length&&t.length-l.length<=2&&t.slice(-l.length)===l)){o.label=l;break;}if(o.label)break;}
    if(!o.label)for(const s of row.querySelectorAll('span[aria-label]')){const a=s.getAttribute('aria-label');if(labels.indexOf(a)>=0&&s.getAttribute('title')===a){o.label=a;break;}}}
  const w=document.querySelector('[data-ct="rev-grade-sheet"] [data-ct="rev-why-txt"]')||document.querySelector('[data-ct="rev-why-txt"]');o.words=w?(w.textContent||'').replace(/\s+/g,' ').trim():null;const s=document.querySelector('[data-ct="rev-grade-sheet"]');o.sheet=s?(s.innerText||'').replace(/\s+/g,' ').trim():null;
  const n=document.querySelector('[data-ct="eval-bar-num"]');o.bar=n?(n.innerText||'').trim():null;return o;};
const stored=(b)=>b.page.evaluate(()=>{const v=window.__ctReview;let e=null;try{const E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}');const k=Object.keys(E).sort((x,y)=>(E[y].at||0)-(E[x].at||0))[0];e=k?{k,e:E[k]}:null;}catch(x){}
  const a=v&&v.analysis[v.analysis.length-1];return v?{path:v.engine&&v.engine.path,again:v.engine&&v.engine.again||null,plies:v.plies.length,after:a&&a.evalAfter,k:e&&e.k,e:e&&e.e}:null;});

L.run(async()=>{
  const cutPgn='[White "Hamppe"]\n[Black "Meitner"]\n\n'+A.plies.slice(0,B6+1).map((p,i)=>(i%2?'':(i/2+1)+'. ')+p.san).join(' ')+' *';
  if(GEOS.includes('node')){
    const r=cut(A,B6+1),one=E.getLegal(r.positions[B6+1]);
    const lv=FX.audit.levels.map(l=>({l,n:nums(l,B6+1)})),was=lv.map(x=>label(grades(r,x.n,null).g[B6]));
    L.say(A.plies[B6].san==='b6+'&&one.length===1&&E._moveU(one[0])==='c5b5'&&lv.length>=3&&SLIP.includes(was[0])&&SLIP.includes(was[1]),'TC-RV73a node PRECONDITION cut at 14...b6+ White has one legal move, 15.Kb5, and without the look the last move reads '+lv.map((x,i)=>x.l.name+' "'+was[i]+'"').join(', '));
    // ── b. every depth ──
    for(const {l,n} of lv){const a=await steps(r,n,l.evW[B6+2],null),q=grades(r,n,a.ag),o=grades(r,n,null),g=q.g[B6],moved=q.g.map((x,i)=>label(x)===label(o.g[i])?null:i).filter(i=>i!==null&&i!==B6);
      L.say(GOOD.includes(label(g))&&!g.bestSan&&q.X.P[B6].b==='b7b6'&&moved.length===0,'TC-RV73b node '+l.name+': as the last move 14...b6+ is "'+label(g)+'" and the best move, on the score past 15.Kb5 ('+(l.evW[B6+2]/100).toFixed(2)+'; '+(l.evW[B6+1]/100).toFixed(2)+' without the look), and no other grade changes',{asked:a.asked.map(x=>[x.p,x.own,x.past]),moved});}
    // ── c. what is asked, over every cut of the two games at Quick ──
    {let cuts=0,forced=0,right=0;const bad=[];for(const [res,l] of [[A,FX.audit.levels[0]],[H,HIS]])for(let n=1;n<=res.plies.length;n++){const x=cut(res,n);if(E.revOver(x.positions[n]))continue;cuts++;const lone=E.getLegal(x.positions[n]).length===1,a=await steps(x,nums(l,n),0,null),own=a.asked.filter(q=>q.own);
        let past=null;if(lone){let g=x.positions[n];past=[];for(let k=0;k<8;k++){const m=E.getLegal(g);if(m.length!==1)break;const y=E.makeMove(g,m[0]);if(E.revOver(y))break;past.push(E._moveU(m[0]));g=y;}}
        if(lone&&past.length)forced++;const ok=lone&&past.length?own.length===1&&own[0].p===n&&own[0].past.join()===past.join()&&!!a.ag.e:own.length===0&&!a.ag.e;if(ok)right++;else if(bad.length<5)bad.push({n,lone,own});}
      L.say(cuts>100&&forced>=3&&right===cuts,'TC-RV73c node over the '+cuts+' points of the two games the look past the end is asked at the '+forced+' that leave one legal move, once each, and at no other ('+right+' right)',bad);}
    // ── d. his 42...Qg3+ as the last move so far ──
    {const x=cut(H,HISM+1),n=nums(HIS,HISM+1),ans=HIS.ag.p[HISM+1],o=label(grades(x,n,null).g[HISM]);const back=await steps(x,n,null,ans&&ans[0]),stay=await steps(x,n,null,n.evW[HISM+1]),none=await steps(x,n,null,null);const of=(a)=>label(grades(x,n,a.ag).g[HISM]);
      L.say(H.plies[HISM].san==='Qg3+'&&o==='Mistake'&&back.asked.filter(q=>!q.own).some(q=>q.p===HISM+1)&&back.asked.filter(q=>q.p===HISM+1).length===1,'TC-RV73d node PRECONDITION his 42...Qg3+ as the last move so far is a "'+o+'" on the first numbers, and the score after it is asked again, once',back.asked.map(q=>[q.p,q.own]));
      L.say(GOOD.includes(of(back))&&back.ag.i.includes(HISM),'TC-RV73d node on the deeper answer his own review stored it is "'+of(back)+'"',back.ag.i);
      L.say(of(stay)==='Mistake'&&of(none)==='Mistake','TC-RV73d node and it stays a Mistake where the deeper score stands ("'+of(stay)+'") or the search did not finish ("'+of(none)+'")');}
    // ── e. what is not ──
    {let slips=0,askd=0;for(const [res,l] of [[A,FX.audit.levels[0]],[H,HIS]])for(let n=2;n<=res.plies.length;n++){const x=cut(res,n),m=nums(l,n),X=E.revPairs(x,m,null),g=E.revGradePly(x,X,n-1,false,null),s=x.positions[n-1].turn==='w'?1:-1;if(X.over||!SLIP.includes(label(g))||(g.loss||0)<150||X.F[n-1]||s*X.ev[n-1]>=150)continue;slips++;if(E.revAgainAsk(x,X,(i)=>E.revGradePly(x,X,i,false,null)).p.includes(n))askd++;}
      const mate=play('1. f3 e5 2. g4 Qh4# 0-1'),loyd=play('1. e3 a5 2. Qh5 Ra6 3. Qxa5 h5 4. h4 Rah6 5. Qxc7 f6 6. Qxd7+ Kf7 7. Qxb7 Qd3 8. Qxb8 Qh7 9. Qxc8 Kg6 10. Qe6 1/2-1/2');
      const m1=await steps(mate,{evW:[0,-60,-50,-99900,-99950],ev2W:[0,0,0,0,0],bU:['e2e4','e7e5','e2e4','d8h4'],aU:[null,null,null,null]},0,0),N=loyd.plies.length,m2=await steps(loyd,{evW:new Array(N).fill(900).concat([0]),ev2W:new Array(N+1).fill(880),bU:new Array(N).fill('a2a3'),aU:new Array(N).fill(null)},0,0);
      L.say(slips>5&&askd===0&&mate.ok&&loyd.ok&&N===19&&E.revOver(loyd.positions[N])&&m1.asked.length===0&&m2.asked.length===0,'TC-RV73e node none of these is asked: the '+slips+' cuts of the two games that end on a big slip by a side that was not ahead ('+askd+' asked), a game that ended in mate, a queen up and stalemate',{mate:m1.asked,stalemate:m2.asked});}
    // ── f. the server's review of the cut game, by a stand-in engine that knows these numbers ──
    {const RUN=require('../../functions/review-run.js'),C=require('../../functions/review-core.gen.js');
      for(const l of FX.audit.levels.filter(q=>q.evW.slice(0,B6+3).every(num))){const at={};for(let i=0;i<=B6+2;i++)at[C.toFEN(A.positions[i])]={cp:l.evW[i],pv:(l.pvU&&l.pvU[i])||[l.bU[i]||'a2a3']};const log=[];let fn=null,cur=null;
        const eng={onLine:(f)=>{fn=f;},send:(c)=>{if(/^isready/.test(c))setTimeout(()=>fn('readyok'),0);else if(/^position fen /.test(c))cur=c.slice(13);else if(/^go /.test(c)){const f=cur,k=at[f],dp=+/depth (\d+)/.exec(c)[1];log.push([f,dp,/nodes/.test(c)]);setTimeout(()=>{const s=f.split(' ')[1]==='w'?1:-1,v=k?s*k.cp:0;fn('info depth '+dp+' multipv 1 score '+(Math.abs(v)>=90000?'mate '+(v>0?1:-1)*Math.max(1,Math.round((100000-Math.abs(v))/100)):'cp '+v)+' nodes 10 pv '+(k?k.pv:['0000']).join(' '));fn('bestmove '+(k?k.pv[0]:'0000'));},0);}},quit(){}};
        const o=await RUN.runReview(eng,cutPgn,l.lv),past=C.toFEN(A.positions[B6+2]),n=log.filter(x=>x[0].split(' ').slice(0,4).join(' ')===past.split(' ').slice(0,4).join(' '));
        L.say(GOOD.includes(o.grades[B6])&&!!o.entry.ag&&Array.isArray(o.entry.ag.e)&&n.length===1&&n[0][1]===16+[0,2,4,6][l.lv]&&!n[0][2],'TC-RV73f node '+l.name+': the server\'s review of the cut game searches past 15.Kb5 once, at depth '+(n[0]&&n[0][1])+', and grades 14...b6+ "'+o.grades[B6]+'"',{e:o.entry.ag&&o.entry.ag.e,searches:log.length});}}
  }
  const errs=[];let keep=null;
  const read=async(b,geo,id,what,v)=>{await R.startReview(b);await R.goPly(b,B6+1);await R.gradeSheet(b,true);await b.settle(700);const o=await b.page.evaluate(SEEN,[...L.GRADES,'Forced']);if(process.env.CT_SHOTS)await b.shot('557-rv73-last-move-'+geo).catch(()=>{});await R.gradeSheet(b,false).catch(()=>{});await b.settle(1500);const bar=await b.page.evaluate(()=>{const n=document.querySelector('[data-ct="eval-bar-num"]');return n?(n.innerText||'').trim():null;});
    L.say(!!o.line&&/b6/.test(o.line)&&GOOD.includes(o.label)&&!/bxc6|[Yy]ou are losing|slip/.test((o.words||'')+' '+(o.sheet||'')),'TC-RV73'+id+' '+geo+' '+what+' the last move, 14...b6+, reads "'+o.label+'" and nothing calls it a slip or names a better move ("'+o.words+'")',o);
    L.say(bar!=null&&v&&num(v.after)&&Math.abs(parseFloat(bar.replace('+',''))-v.after)<=0.35,'TC-RV73'+id+' '+geo+' and the score it was graded on ('+(v&&v.after)+') is the bar\'s ('+bar+')',{bar,after:v&&v.after});};
  if(GEOS.includes('kunal761')||GEOS.includes('se')){const geo='kunal761',b=await L.launch({geo,name:'g534-live',store:{ct_pool:'3'}});await b.open();
    try{await R.importPgn(b,cutPgn);const v=await stored(b);keep=v;const q=FX.audit.levels[0];
      L.say(!!v&&v.path!=='cache'&&v.path!=='builtin'&&v.plies===B6+1&&!!v.e&&Array.isArray(v.e.ag&&v.e.ag.e)&&v.e.ag.e[1][0]==='c5b5','TC-RV73g '+geo+' PRECONDITION the game so far was reviewed from nothing (path '+(v&&v.path)+') and its last position read past 15.Kb5 ('+JSON.stringify(v&&v.e&&v.e.ag&&v.e.ag.e&&[v.e.ag.e[0],v.e.ag.e[1].slice(0,4)])+'; the search of that position itself says '+(v&&v.e&&v.e.evW[B6+1])+')',{want:q.evW[B6+1],again:v&&v.again});
      if(GEOS.includes('kunal761'))await read(b,geo,'g','reviewed from nothing',v);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
    }finally{await b.close();}}
  if(GEOS.includes('se')){const geo='320x568';const b=await L.launch({geo:'se',name:'g534-stored',store:{ct_pool:'3',...(keep&&keep.k?{ct_evalcache:{[keep.k]:keep.e}}:{})}});await b.open();
    try{await R.importPgn(b,cutPgn);const v=await stored(b);L.say(!!v&&v.path==='cache','TC-RV73h '+geo+' PRECONDITION that review opens again from what it stored (path '+(v&&v.path)+')',v&&v.again);await read(b,geo,'h','opened again',v);errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
    }finally{await b.close();}}
  if(GEOS.includes('kunal761')||GEOS.includes('se'))L.say(errs.length===0,'TC-RV73 zero app errors ('+errs.length+')',errs.slice(0,4));
},'534-the-last-move-gets-the-second-look');
