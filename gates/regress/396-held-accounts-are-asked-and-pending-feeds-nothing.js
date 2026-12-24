'use strict';
// GEOMETRY [batch 18 B1, RV33]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568), where the one-time question runs out of room first.
// gates/regress/396-held-accounts-are-asked-and-pending-feeds-nothing.js - AN ACCOUNT HELD BEFORE THE QUESTION EXISTED IS ASKED ONCE, AND AN ACCOUNT STILL BEING ASKED ABOUT FEEDS NO POOL. TC-R188d..f, US-R121.
//
// WHY [jobs/follow-a-player-not-reimport-2026-09-23, the checker's gap of 15 Nov 2026 (checkVerdict_orch1115), the part of the job still open on
// 20 Dec 2026]: gate 107's question is asked only of an account NEW at import. peter-patzer, held since 21 Sep, was never asked and stayed his, so
// reviewing one of his games added rows to his mistakes drill (2 in the probe); and a NEW account counted as his while its question stood unanswered.
// WHAT IT ASSERTS (api.chess.com stubbed to 404 so nothing leaves the container; the stored accounts are seeded):
//  (d) at both geometries: a store holding cc:peterpatzer (no answer) and the box's own cc:kunalown (ct_ccuser) asks "Is peterpatzer your account?"
//      with Yes and No at least 44px tall inside the width, and does NOT ask about kunalown; the queue (ct_acctask_pending) holds peterpatzer only.
//  (e) kunal761: No, then a reload: ct_acctmine false, no question again (the once-per-device sweep flag), chip not-his.
//  (f) kunal761: a game of the held account reviewed while its question is UNANSWERED adds nothing to the mistakes drill or the brilliant moves;
//      the DENOMINATOR is the same game from the same account already answered Yes (ct_acctasked), which captures at least one row.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', so the two reviews of (f) run on the pooled Stockfish path. They ask it for one mistake in the fixed game, which the DENOMINATOR line reads; (d) and (e) ask nothing of an engine. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: f3afcb4d 2026-12-20 total=16 red=11 scope=trial:6474ae0b4f2e how=THE PAIRS BREAK held-accounts-never-swept (the launch sweep never queues a held account, i.e. the tree before): the question lines and the reload line are red at kunal761 and se; the real tree reads 17 pass, 0 fail on trial 911920af1b4e (the three other pairs breaks, own-box-account-is-asked and pending-account-feeds-the-pools, each go red on their own lines)
const L=require('../lib');
const PGN=`[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.09.01"]
[White "Jfiddler1112"]
[Black "PeterPatzer"]
[Result "1-0"]
[WhiteElo "1523"]
[BlackElo "1487"]
[TimeControl "600"]
[ECO "C41"]

1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0`;
const ID='cc:peterpatzer';
const mk=(extra)=>({ct_grades2:'0',ct_pool:'3',ct_ccuser:'kunalown',ct_accts:[ID,'cc:kunalown'],ct_acctgames:{[ID]:[{src:'cc',acct:'peterpatzer',pgn:PGN,white:'Jfiddler1112',black:'PeterPatzer',wr:'win',tc:'blitz',date:Date.now()-86400000}],'cc:kunalown':[]},...extra});
async function stub(b){await b.ctx.route(/api\.chess\.com/,(route)=>route.fulfill({status:404,contentType:'application/json',body:'{}'}));}
const ask=(b)=>b.page.evaluate(()=>{const vis=x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0;};
  const leaves=[...document.querySelectorAll('body *')].filter(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&/^Is \S+ your account\?$/.test((x.textContent||'').trim())&&vis(x));
  const leaf=leaves[0];let e=null;if(leaf){e=leaf.parentElement;while(e&&e.querySelectorAll('button').length<2)e=e.parentElement;}
  if(!e)return {names:[],txt:''};
  const r=x=>{const q=x.getBoundingClientRect();return {l:Math.round(q.left),r:Math.round(q.right),h:Math.round(q.height)};};
  const bt=[...e.querySelectorAll('button')];const y=bt.find(x=>/^Yes, it.s mine$/.test((x.innerText||'').trim())),n=bt.find(x=>/^No$/.test((x.innerText||'').trim()));
  return {names:leaves.map(x=>x.textContent.trim()),txt:e.innerText.replace(/\s+/g,' '),yes:y?r(y):null,no:n?r(n):null,vw:innerWidth};});
const store=(b,k)=>b.page.evaluate((k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}},k);
const pools=(b)=>b.page.evaluate(()=>({mis:JSON.parse(localStorage.getItem('ct_mymistakes')||'[]').length,bril:JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]').length}));
async function reviewIt(b){let done=true;try{await b.page.locator('[data-ct="game-row"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(1200);}catch(e){done=false;}return done;}
L.run(async()=>{
  for(const [geo,answer] of [['kunal761','no'],['se',null]]){
    const b=await L.launch(L.geoOpts({geo,name:'held-ask',store:mk({ct_mymistakes:[],ct_mybrilliancies:[]})}));await stub(b);await b.open();
    await b.tile('Review');await b.settle(1500);
    const q=await ask(b),queue=await store(b,'ct_acctask_pending');
    L.say(!!q&&q.names.length>0,geo+': TC-R188d DENOMINATOR a question is on screen at all ("'+(q&&q.txt.slice(0,80))+'")',{q});
    L.say(!!q&&q.names.length===1&&q.names[0]==='Is peterpatzer your account?'&&!!q.yes&&!!q.no,geo+': TC-R188d the held account peterpatzer, which was never asked, is asked "Is peterpatzer your account?" with Yes and No',{q});
    L.say(!!q&&!!q.yes&&!!q.no&&q.yes.h>=44&&q.no.h>=44&&q.yes.l>=0&&q.no.r<=q.vw,geo+': TC-R188d both answers are at least 44px tall and inside the '+(q&&q.vw)+'px width',{q});
    L.say(Array.isArray(queue)&&queue.length===1&&queue[0]===ID&&!(q&&q.names.some(n=>/kunalown/.test(n))),geo+': TC-R188d his own box account kunalown is not asked about (queue '+JSON.stringify(queue)+')',{queue});
    if(answer==='no'&&q&&q.no){
      await b.page.evaluate(()=>{const n=[...document.querySelectorAll('button')].find(x=>/^No$/.test((x.innerText||'').trim()));if(n)n.click();});await b.settle(600);
      const mine=await store(b,'ct_acctmine');
      await b.page.reload();await b.settle(2500);await b.tile('Review');await b.settle(1500);
      const q2=await ask(b),mine2=await store(b,'ct_acctmine'),sw=await b.page.evaluate(()=>localStorage.getItem('ct_acctask_swept'));
      L.say(!!mine&&mine[ID]===false&&!!mine2&&mine2[ID]===false&&sw==='1'&&(q2.names||[]).length===0,geo+': TC-R188e No sets ct_acctmine false and after a reload nothing is asked again (swept flag '+sw+', question names '+JSON.stringify(q2.names)+')',{mine,mine2,sw,q2});
    }
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,geo+': zero app errors',b.errs.slice(0,3));
    await b.close();
  }
  // (f) pending feeds nothing; answered Yes feeds (the denominator)
  {const b=await L.launch({geo:'kunal761',name:'held-pending-review',store:mk({ct_acctasked:{},ct_mymistakes:[],ct_mybrilliancies:[]})});await stub(b);await b.open();
   await b.tile('Review');await b.settle(1500);
   const q=await ask(b);L.say(!!q&&q.names.length===1,'kunal761: TC-R188f PRECONDITION the question is up when the review starts ('+JSON.stringify(q&&q.names)+')');
   const done=await reviewIt(b);const p=await pools(b);const queue=await store(b,'ct_acctask_pending');
   L.say(done&&Array.isArray(queue)&&queue.indexOf(ID)>=0,'kunal761: TC-R188f PRECONDITION the review reached its summary and the question is still unanswered (queue '+JSON.stringify(queue)+')',{done,queue});
   L.say(done&&p.mis===0&&p.bril===0,'kunal761: TC-R188f a game of an account still being asked about adds nothing to his mistakes drill or brilliant moves (mistakes '+p.mis+', brilliant '+p.bril+')',p);
   await b.close();}
  {const b=await L.launch({geo:'kunal761',name:'held-answered-review',store:mk({ct_acctasked:{[ID]:1},ct_acctask_swept:'1',ct_mymistakes:[],ct_mybrilliancies:[]})});await stub(b);await b.open();
   await b.tile('Review');await b.settle(1500);
   const q=await ask(b);const done=await reviewIt(b);const p=await pools(b);
   L.say(done&&(q.names||[]).length===0,'kunal761: TC-R188f DENOMINATOR the same game from the same account, already answered, reached its summary with no question up',{done,names:q.names});
   L.say(done&&p.mis>=1,'kunal761: TC-R188f DENOMINATOR the same review captured at least one mistake once the account is his (mistakes '+p.mis+')',p);
   await b.close();}
},'396-held-accounts-are-asked-and-pending-feeds-nothing');
