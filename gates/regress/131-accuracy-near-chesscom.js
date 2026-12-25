'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31) upright, then turned (844x390): the summary shows the accuracy in a card each way.
// INPUT SPACE. VISITS: every move of the 194 games (388 sides) of gates/fixtures/accuracy-vs-chesscom-196.json, each one again made worse by a pawn and by a queen; two of his recorded
//   games (gates/fixtures/kunal) opened as stored reviews in the app. NEVER VISITS: a live engine search (the numbers are recorded ones), a game against the computer, a review by the
//   built-in engine (gate 66 block I reads that accuracy), an iPad.
// THE ENGINE BRANCH: the launch passes ct_pool 3; nothing here depends on it, since both reviews take the cache path (asserted).
// gates/regress/131-accuracy-near-chesscom.js - THE GAME ACCURACY READS CLOSE TO CHESS.COM'S. US-R139 / TC-R207a..c; US-R323 / TC-RV66d..h.
//
// WHY [#557 batch 18 B6, RV66; jobs/game-accuracy-reads-closer-to-chesscoms-2026-12-23]: our number was 4.6 points from chess.com's on average, 246 of 388 within 5, and could not say
// more than 90 (two averages of Lichess's move accuracies, less 10; #550 item (44), Kunal 12 Nov: "Change the formula"). Now it is 100 less 9 times what a side's moves cost on average:
// a move costs the winning chances it lost (18 at most) and half a point more, nothing when it lost nothing; a book move cost nothing, a forced move is not counted.
// WHAT IT READS: chess.jsx through gates/engine-extract.js (gameAcc, accCost, the four numbers), which prints the source md5 it read; CT_SRC selects another chess.jsx. The fixture is the
//   games of his account that gates/measure-accuracy-vs-chesscom.js reviewed in the app (per move: the evaluation before and after, the grade, and whether the move lost anything;
//   per game: the book length and chess.com's own accuracy for each side) - numbers only, no names or links. The screen half reads the bundle under test.
//  a, b, c  the app's number against chess.com's over the 388 sides: the mean distance, how many are within 5, the furthest.
//  d        HELD OUT: the four numbers fitted on four fifths of the games, by this gate's own copy of the formula, and judged on the fifth not seen; three shuffles.
//  e        a side whose moves lost nothing reads the top, and one whose every move lost next to nothing still reads 95 or more; the engine's own move costs nothing.
//  f        a move made worse never raises its side's number: every move of the 388 sides, one at a time, by a pawn and by a queen - a book move too, where the book then ends at it.
//  g        the number on the summary (upright and turned) is gameAcc over the stored engine numbers: a review stored before shows it, and nothing is searched.
//  i        a side whose every move was the only legal one shows "-", not 99.5% (it has no move the number could be worked out from).
//  h        the server's own grader (functions/review-core.gen.js) on the same stored numbers gives the same accuracy.
// KNOW ITS LIMIT: the fixture's evaluations were recorded on build #550; RV52 (a forced reply, a doubtful score) has changed a few since. chess.com's formula is not published, so the
//   distance is measured and not explained; the furthest side (chess.com 62.3) has one Miss and two Inaccuracies by our grades.
// CONTROL-RECORD: 032b2cb2 2026-12-23 total=14 red=5 scope=env:CT_G131_NODE=1 how=#557 batch 18 B6 RV66, the Node half (no screen) on a chess.jsx whose ACC_CAP is 100 and not 18 (CT_SRC): a, b, c red (7.87 away, 197 within 5, the furthest 39.6) and both h lines (the server's copy keeps the rule); with the book moves left out of the count 5 red (4.59, 251, 32.3, d's precondition, and 33 of 886 book moves raise the number); with the engine's own move charged 2 red (e and h)
const L=require('../lib');const RV=require('../drive/review');
const fs=require('fs'),path=require('path');
const E=require('../engine-extract');
const D=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','accuracy-vs-chesscom-196.json'),'utf8'));
const FX=path.join(__dirname,'..','fixtures','kunal');
const shown=(g)=>Math.round(Math.max(15,Math.min(99.5,g==null?100:g))*10)/10;   // the summary's own ends and rounding
const KEEP=['Brilliant','Great'];
// one side of a fixture game: its rows outside the book, as the review keeps them, and how many book moves it made. `cut` ends the book earlier.
const sideOf=(r,side,cut)=>{const m=[];let book=0;const bk=cut==null?r.book:cut;r.an.forEach((o,i)=>{if((i%2===0)!==(side==='w'))return;if(i<bk&&!KEEP.includes(o[2])){book++;return;}
  m.push({i,free:o[3]>=99.995,evalBefore:o[0],evalAfter:o[1],acost:o[3]>=99.995?0:E.accCost(o[0]*100,o[1]*100,side),cls:{label:o[2]}});});return {m,book};};
const worse=(o,side,by)=>{const a=o.evalAfter+(side==='w'?-by:by);return Object.assign({},o,{evalAfter:a,acost:E.accCost(o.evalBefore*100,a*100,side)});};
L.run(async()=>{
  console.log('     source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);
  const S=[];D.forEach((r,g)=>{for(const side of ['w','b']){const cc=side==='w'?r.ccW:r.ccB;if(cc==null)continue;const x=sideOf(r,side);if(!x.m.length)continue;S.push(Object.assign(x,{g,r,side,cc,acc:shown(E.gameAcc(x.m,x.book))}));}});
  const far=(xs,f)=>{let t=0,w5=0,mx=0,at=null;for(const x of xs){const e=Math.abs(f(x)-x.cc);t+=e;if(e<=5)w5++;if(e>mx){mx=e;at=x;}}return {mean:t/xs.length,w5,mx,at};};
  const now=far(S,x=>x.acc);
  L.say(D.length===194&&S.length===388,'TC-R207 PRECONDITION the fixture holds 194 reviewed games and 388 sides with a chess.com number ('+D.length+' games, '+S.length+' sides)',{games:D.length,n:S.length});
  L.say(now.mean<=3.3,'TC-R207a the mean distance from chess.com\'s accuracy is at most 3.3 points ('+now.mean.toFixed(2)+'; the formula before 4.63)',{mean:now.mean});
  L.say(now.w5>=310,'TC-R207b at least 310 of the 388 are within 5 points of chess.com ('+now.w5+'; before 246)',{within5:now.w5});
  L.say(now.mx<=19,'TC-R207c no side is more than 19 points from chess.com (the furthest '+now.mx.toFixed(1)+', ours '+now.at.acc+' against '+now.at.cc+'; before 19.9)',{ours:now.at.acc,cc:now.at.cc});

  // d: this gate's own copy of the formula, checked against the app's, then fitted without the games it is judged on
  const RATE=[];for(let a=7;a<=11.001;a+=0.1)RATE.push(a);const CAP=[14,16,18,20,22],CURVE=[0.0024,0.0026,0.0028,0.003,0.0032],ANY=[0,0.25,0.5,0.75,1];
  const p=(k,e)=>100/(1+Math.exp(-k*100*e));
  const cost=(x,cap,k,any)=>{let t=0,n=x.book;for(const o of x.m){if(o.cls.label==='Forced')continue;n++;if(o.free)continue;const s=x.side==='w'?1:-1;t+=any+Math.min(cap,Math.max(0,p(k,s*o.evalBefore)-p(k,s*o.evalAfter)));}return n?t/n:0;};
  const own=S.filter(x=>Math.abs(shown(100-E.ACC_RATE*cost(x,E.ACC_CAP,E.ACC_CURVE,E.ACC_ANY))-x.acc)>0.05).length;
  L.say(own===0,'TC-RV66d PRECONDITION this gate\'s copy of the formula gives the app\'s number on every one of the '+S.length+' sides ('+own+' differ)');
  const C=[];for(const cap of CAP)for(const k of CURVE)for(const any of ANY)C.push({cap,k,any,c:S.map(x=>cost(x,cap,k,any))});
  let hm=0,h5=0;const used=[];
  for(const seed of [1,2,3]){let z=seed*7919;const rnd=()=>(z=(z*1103515245+12345)%2147483648)/2147483648;const gs=[...new Set(S.map(x=>x.g))].map(g=>[rnd(),g]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),part=new Map(gs.map((g,i)=>[g,i%5]));
    let t=0,w=0;for(let f=0;f<5;f++){let best=null;for(const q of C)for(const a of RATE){let e=0;for(let i=0;i<S.length;i++)if(part.get(S[i].g)!==f)e+=Math.abs(Math.max(15,Math.min(99.5,100-a*q.c[i]))-S[i].cc);if(!best||e<best.e)best={e,a,q};}
      used.push(best.a.toFixed(1)+'/'+best.q.cap+'/'+best.q.k+'/'+best.q.any);for(let i=0;i<S.length;i++)if(part.get(S[i].g)===f){const e=Math.abs(Math.max(15,Math.min(99.5,100-best.a*best.q.c[i]))-S[i].cc);t+=e;if(e<=5)w++;}}
    hm=Math.max(hm,t/S.length);h5=h5?Math.min(h5,w):w;}
  L.note('d: the numbers each fit chose (points off / most a move costs / curve / any loss), the app\'s are '+[E.ACC_RATE,E.ACC_CAP,E.ACC_CURVE,E.ACC_ANY].join('/')+': '+[...new Set(used)].join(', '));
  L.say(hm<=3.6&&h5>=300,'TC-RV66d held out by game, five parts, the worst of three shuffles is '+hm.toFixed(2)+' points away on average (3.6 at most) with '+h5+' of 388 within 5 (300 at least)',{hm,h5});

  // e: no slips
  const clean=S.map(x=>shown(E.gameAcc(x.m.map(o=>Object.assign({},o,{acost:E.accCost(o.evalBefore*100,o.evalBefore*100,x.side)})),x.book))),near=S.map(x=>shown(E.gameAcc(x.m.map(o=>Object.assign({},o,{acost:E.accCost(o.evalBefore*100,o.evalBefore*100-(x.side==='w'?0.01:-0.01),x.side)})),x.book)));
  L.say(Math.min(...clean)>=99.5,'TC-RV66e a side whose moves lost nothing reads 99.5, the most the summary shows (the lowest of '+clean.length+' is '+Math.min(...clean)+')');
  L.say(Math.min(...near)>=95,'TC-RV66e and one whose every move lost next to nothing still reads 95 or more (the lowest '+Math.min(...near)+')');

  // f: one move at a time, made worse
  let walked=0,up=0,down=0,atCap=0,books=0,bUp=0;const bad=[];
  for(const x of S){const was=E.gameAcc(x.m,x.book);
    x.m.forEach((o,k)=>{for(const by of [1,9]){const m=x.m.slice();m[k]=worse(o,x.side,by);const g=E.gameAcc(m,x.book);walked++;if(g>was+1e-9){up++;if(bad.length<5)bad.push({g:x.g,side:x.side,ply:o.i,by,was,now:g});}else if(g<was-1e-9)down++;else atCap++;}});
    x.r.an.forEach((o,i)=>{if((i%2===0)!==(x.side==='w')||i>=x.r.book||KEEP.includes(o[2]))return;const y=sideOf(x.r,x.side,i),k=y.m.findIndex(q=>q.i===i);y.m[k]=worse(y.m[k],x.side,9);books++;const g=E.gameAcc(y.m,y.book);if(g>was+1e-9){bUp++;if(bad.length<5)bad.push({g:x.g,side:x.side,book:i,was,now:g});}});}
  L.say(walked>20000&&down>walked*0.8,'TC-RV66f PRECONDITION '+walked+' walks, one move of one side made worse by a pawn or a queen; '+down+' lower the number and '+atCap+' leave it (a forced move, a move at the most it can cost, or a game already decided)',{walked,down,atCap});
  L.say(up===0,'TC-RV66f a move that loses more never raises the number ('+up+' of '+walked+' did)',bad);
  L.say(books>300&&bUp===0,'TC-RV66f nor does a book move that drops a queen, where the book then ends at it ('+bUp+' of '+books+')',bad);

  // g, h: two of his recorded games, opened as stored reviews
  const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s)),REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
  const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};let G=null;try{G=require('../../functions/review-core.gen.js');}catch(e){}
  const rows=(Q,g,e)=>{const st=Q.pgnStart(g),res=Q.loadSANs(Q.parsePGN(g),st.game),X=Q.revPairs(res,e,null);return {res,out:res.plies.map((pl,i)=>Q.revGradePly(res,X,i,Q.MISSED_BRIL,null))};};
  const read=(g,Q,e)=>{const {res,out}=rows(Q,g,e),bk=E.bookSound(E.openingBookPlies(res.plies.map(q=>q.san),res.positions),(i)=>out[i].cls&&out[i].cls.label),o={};
    for(const sd of ['w','b']){const mine=out.map((a,i)=>({a,i})).filter(q=>res.positions[q.i].turn===sd),m=mine.filter(q=>E.effLabel(q.a.cls,q.i,bk)!=='Book').map(q=>q.a);o[sd]=shown(E.gameAcc(m,mine.length-m.length));o[sd+'n']=m.filter(a=>a.cls.label==='Forced').length+' forced, '+(mine.length-m.length)+' book';}return o;};
  // e, the engine's own move, over the two recorded games: the score after it can read lower than the score before it (the next search sees further), and that costs him nothing
  {let own=0,fell=0,paid=0,slips=0;for(const gi of [20,5]){const {res,out}=rows(E,PGN[gi],REC.games[tag(PGN[gi],'Link')].entry);out.forEach((a,i)=>{const s=res.positions[i].turn==='w'?1:-1,fall=s*(a.evalBefore-a.evalAfter);if(!a.bestSan&&a.loss===0){own++;if(fall>0.05)fell++;if(a.acost!==0)paid++;}else if(a.wdrop>0&&a.acost>=E.ACC_ANY)slips++;});}
    L.say(own>20&&fell>3&&paid===0&&slips>20,'TC-RV66e the engine\'s own move costs nothing ('+own+' in the two games, '+fell+' with a lower score after them, '+paid+' charged), and each of the '+slips+' that lost something does',{own,fell,paid,slips});}
  if(process.env.CT_G131_NODE==='1'){for(const gi of [20,5]){const g=PGN[gi],e=REC.games[tag(g,'Link')].entry,x=read(g,E,e),y=G&&read(g,G,e);L.say(!!y&&y.w===x.w&&y.b===x.b,'TC-RV66h game '+gi+': the server\'s grader on the same numbers gives '+(y&&y.w)+' and '+(y&&y.b)+', the app\'s '+x.w+' and '+x.b,y);}
    L.note('CT_G131_NODE=1: no screen is opened - a try, never the suite');return;}
  const b=await L.launch({geo:'kunal761',name:'g131',store:{ct_pool:'3'}});await b.open();
  for(const gi of [20,5]){const g=PGN[gi],fx=REC.games[tag(g,'Link')],want=read(g,E,fx.entry),srv=G?read(g,G,fx.entry):null;let up1=null,turned=null,eng=null;
    try{await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);await RV.importPgn(b,g,120000);
      const accs=()=>b.page.evaluate(()=>{const o={};for(const s of ['w','b']){const e=[...document.querySelectorAll('[data-ct="rev-acc-'+s+'"]')].find(q=>q.getBoundingClientRect().width>0);o[s]=e?parseFloat(e.innerText):null;}o.side=!!document.querySelector('[data-ct="sum-acc-w"]');return o;});
      up1=await accs();eng=await b.page.evaluate(()=>window.__ctReview&&window.__ctReview.engine&&window.__ctReview.engine.path);
      await b.page.setViewportSize({width:844,height:390});await b.settle(900);turned=await accs();await b.page.setViewportSize({width:375,height:761});await b.settle(600);}catch(e){L.note('game '+gi+': '+String(e).slice(0,160));}
    L.say(eng==='cache'&&!!up1&&!up1.side&&!!turned&&turned.side,'TC-RV66g PRECONDITION game '+gi+' ('+fx.plies+' half moves; White '+want.wn+', Black '+want.bn+') opened as a stored review, nothing searched, upright and turned',{eng,up1,turned});
    L.say(!!up1&&up1.w===want.w&&up1.b===want.b,'TC-RV66g game '+gi+': the summary reads White '+(up1&&up1.w)+' and Black '+(up1&&up1.b)+', the formula on the stored numbers '+want.w+' and '+want.b,{up1,want});
    L.say(!!turned&&turned.w===want.w&&turned.b===want.b,'TC-RV66g game '+gi+': and the same on the phone turned ('+(turned&&turned.w)+' and '+(turned&&turned.b)+')',turned);
    L.say(!!srv&&srv.w===want.w&&srv.b===want.b,'TC-RV66h game '+gi+': the server\'s grader on the same numbers gives '+(srv&&srv.w)+' and '+(srv&&srv.b),srv);}
  // i: a side whose every move was the only legal one [the second reader's finding 14, 24 Dec 2026]: Black's three king moves here; it read 99.5%
  {const pgn='[White "A"]\n[Black "B"]\n[Result "1-0"]\n[SetUp "1"]\n[FEN "7k/8/5K2/8/8/8/8/6R1 b - - 0 1"]\n\n1... Kh7 2. Rh1+ Kg8 3. Rh2 Kf8 4. Rh8# 1-0',st=E.pgnStart(pgn),res=E.loadSANs(E.parsePGN(pgn),st.game),n=res.plies.length,u=res.plies.map(p=>'abcdefgh'[p.move.fc]+(8-p.move.fr)+'abcdefgh'[p.move.tc]+(8-p.move.tr));
    const only=res.positions.slice(0,n).filter((q,i)=>q.turn==='b'&&E.getLegal(q).length===1).length,e={evW:[99700,99700,99800,99800,99900,99900,99950],ev2W:Array(n+1).fill(null),bU:u,aU:Array(n).fill(null),pvU:res.positions.map((q,i)=>u.slice(i)),thU:{},ag:{i:[],p:{}},det:1};let got=null,eng=null;
    try{await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[E.evalCacheKeyOf(res.plies,st.fen),e]);await RV.importPgn(b,pgn,60000);
      got=await b.page.evaluate(()=>{const o={};for(const s of ['w','b']){const e=[...document.querySelectorAll('[data-ct="rev-acc-'+s+'"]')].find(q=>q.getBoundingClientRect().width>0);o[s]=e?(e.innerText||'').replace(/\s+/g,''):null;}return o;});eng=await b.page.evaluate(()=>window.__ctReview&&window.__ctReview.engine&&window.__ctReview.engine.path);}catch(x){L.note('the forced side: '+String(x).slice(0,160));}
    L.say(n===6&&only===3&&eng==='cache'&&!!got&&got.b==='-'&&/^\d+(\.\d)?%$/.test(got.w||''),'TC-RV66i a side whose every move was the only legal one has no accuracy: Black "'+(got&&got.b)+'", White "'+(got&&got.w)+'" ('+only+' of Black\'s moves had no other)',{got,eng,n});}
  L.say(b.errs.length===0,'TC-RV66 zero app errors',b.errs.slice(0,3));
  await b.close();
},'131-accuracy-near-chesscom');
