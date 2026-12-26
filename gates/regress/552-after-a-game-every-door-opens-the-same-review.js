'use strict';
// GEOMETRY [batch 18 B10, PL17]: his phone (kunal761, 375x761 with ct_safe 51,31, R19) for every story: what a review knows does not depend on the screen. The row's words, its state and its
// tap box are read at the narrowest named phone (se, 320x568) and on his phone sideways (w812h375) too, where the moves panel's tip and its chip are drawn.
// INPUT SPACE: three ends of a game - against the computer he gives his queen away and resigns after ten half moves (they are seeded as his kept game, so both launches play the same game), on one
// device a mate in four half moves, on one device a draw agreed after ten; a game in the middle, as White and as Black (seeded the same way); an online game from its record (a stand-in for
// the cloud): running at ten half moves (his phone and sideways), ended by a resignation at ten and at six (six has no row in Your games). NEVER VISITS: a real network, a coach game, a game from a
// photo (gate 97 taps this row for one), a stored review opened a second time (gate 261), the ways back at other sizes (gate 451).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so a review runs on the pooled Stockfish path. Nothing is said of what a grade should be: the two doors' reviews are compared.
// gates/regress/552-after-a-game-every-door-opens-the-same-review.js - AFTER A GAME EVERY DOOR OPENS THE SAME REVIEW. TC-PL17-a..m, US-R367.
//
// WHY [batch 18 PL17; jobs/after-a-game-every-door-opens-the-same-review-2026-12-23, the second app audit's B4-02, 23 Dec 2026]: a finished game had two doors to its review. The magnifier opened
// "You vs Pip, 0-1", "You resigned", with his side marked YOU, and kept his mistake for practice; the row Analyze in the More sheet opened "White vs Black", with no result, nobody marked, and
// kept nothing. In the middle of a game Analyze did the same. The recheck played one bad game twice: one mistake kept by the first door, none by the second.
//  TC-PL17-a (resign, mate, draw) DENOMINATOR: by the magnifier the review names both sides, the result and how the game ended, marks YOU on his side, and (resign, mate) keeps at least one
//            of his moves for practice;
//  TC-PL17-b (resign, mate, draw) by the sheet's row, in a launch of its own, it is the same review: the same names, result, ending, YOU, accuracies, and the same cards kept;
//  TC-PL17-c the resigned game's review is its own card's in Your games by either door (RV79): one card, with the review's counts;
//  TC-PL17-d in the middle, as White: both names and no result (and no star for one), YOU on White, his mistakes so far kept; both ways back say Back to your game, and one tap gives back the
//            same position, moves and sides; nothing of it is left in Your games;
//  TC-PL17-e in the middle, as Black: YOU on Black, and the review's board is drawn from his side;
//  TC-PL17-f (kunal761, w812h375; his rule, the orchestrator's answer of Thu 24 Dec 2026, 10:48am ET: no help from the engine while a game with a person runs) an online game that is still running
//            has no magnifier beside MOVES, and no button on the screen says review, analyze, engine, hint or best move, on the phone he plays on and on a second one that opens the same game;
//            the moment it is over the magnifier is there with Review in the row, and Copy, whose place is the row's right end, and the board have not moved;
//  TC-PL17-g online at the end: the button in the row and the magnifier beside MOVES open the same review: names, 1-0, "Them resigned", YOU;
//  TC-PL17-h online, six half moves (no card in Your games): the result and the ending are said all the same;
//  TC-PL17-i (kunal761, se, w812h375) the More sheet's row reads Review this game, in the middle and at the end, whole, 12 points or more, 44 tall; before the second half move it is off and a
//            tap on it does nothing; no row of the sheet says Analyze;
//  TC-PL17-j (w812h375) the tip under the moves names the row a game has, a running online game's says when it can be reviewed, and a lesson's says Analyze; each is whole;
//  TC-PL17-k a lesson's magnifier is still Analyze and opens the free board, not a review;
//  TC-PL17-l zero app errors in every launch;
//  TC-PL17-m (w812h375, the lead's look of 24 Dec 2026) between the step arrows under an online game's moves stands LIVE while it runs, and the number of its last move, Move 10/10, once it is over.
//            (w1180h820) on an iPad held sideways, from an earlier move, the way to the last one says LIVE while the game runs and Last move when it is over; there, a game that is over says no LIVE.
// CONTROLS: the seven breaks of gates/pairs/jobs/after-a-game-every-door-opens-the-same-review-2026-12-23.json, one for each door and state. A line CONTROL-RECORD stands here for each one that has run.
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
// CONTROL-RECORD: 0b642105 2026-12-25 total=8 red=3 scope=env:CT_G552_ONLY=words,trial:ffb2cb86b37a how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/after-a-game-every-door-opens-the-same-review-2026-12-23.json, break the-row-still-says-analyze: the row in the More sheet keeps the free board's name - red: TC-PL17-i; each of them passes on the code as it stands (43 of 43 in the checks' own run, k1)
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');const P=require('../drive/play');const K=require('../drive/kept');const R=require('../drive/review');const E=require('../engine-extract.js');
const U=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo||'');
const play=(mv)=>{let g=E.initGame();for(const u of mv){const m=E.getLegal(g).find(x=>U(x)===u);if(!m)throw new Error('no such move: '+u);g=E.makeMove(g,m);}return g;};
// he gives his queen away as White, and as Black, so any engine calls that move a blunder; it is his move after each list
const BAD_W=['e2e4','e7e5','d1h5','b8c6','h5e5','c6e5','f2f3','d7d5','a2a3','g8f6'],BAD_B=['e2e4','e7e5','g1f3','d8g5','f3g5','b8c6','g5f3','g8f6','b1c3','f8c5','a2a3'];
const TEN=[['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','c4'],['f8','c5'],['c2','c3'],['g8','f6'],['d2','d3'],['d7','d6']],FOOL=[['f2','f3'],['e7','e5'],['g2','g4'],['d8','h4']];
const TEN_SAN=['e4','e5','Nf3','Nc6','Bc4','Bc5','c3','Nf6','d3','d6'];
const keptRec=(mv,pc)=>({v:1,id:'g552',at:Date.now(),opp:'computer',pc,elo:500,bot:'pip',tc:null,clk:null,start:null,began:true,mv,fen:E.toFEN(play(mv))});
// what the open review says, and what it kept for practice
const read=(b)=>b.page.evaluate(()=>{const T=(e)=>e?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():null,q=(s)=>document.querySelector(s);const sum=q('[data-ct="rev-summary"]'),rv=window.__ctReview;if(!sum||!rv)return null;
  const yous=[...sum.querySelectorAll('span')].filter(e=>/^(YOU|.* \u00b7 you)$/.test((e.textContent||'').trim())&&e.children.length===0).map(e=>{for(let x=e;x&&x!==sum;x=x.parentElement){const m=[...new Set((x.textContent||'').match(/White|Black/g)||[])];if(m.length)return m.length===1?m[0]:'?';}return '?';});   // the side named in the smallest box round it
  let cards=[];try{cards=(JSON.parse(localStorage.getItem('ct_mymistakes')||'[]')||[]).map(c=>c.fen+'|'+c.played+'|'+c.uci).sort();}catch(e){}
  const main=(rv.plies||[]).map(p=>p.san).join(' ');return {players:T(q('[data-ct="sum-players"]')),ended:T(q('[data-ct="rev-ended"]')),you:yous,uc:rv.summary&&rv.summary.userColor||null,acc:rv.summary?[rv.summary.w.accuracy,rv.summary.b.accuracy]:null,
    ratings:[T(q('[data-ct="rev-rating-w"]')),T(q('[data-ct="rev-rating-b"]'))],key:rv.meta&&rv.meta.key||null,moves:main,n:(rv.plies||[]).length,cards,path:rv.engine&&rv.engine.path};});
const rows=(b)=>b.page.evaluate(()=>{try{return (JSON.parse(localStorage.getItem('ct_pasted')||'[]')||[]).map(r=>({id:r.id,here:r.here||null,res:r.res,n:String(r.mv||'').split(' ').filter(Boolean).length,st:r.st||null}));}catch(e){return null;}});
const cards=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-row"]')].filter(c=>c.getBoundingClientRect().height>0).map(c=>(c.innerText||'').replace(/\s+/g,' ').trim()));
const summary=async(b)=>{await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(900);return read(b);};
const same=(p,q)=>['players','ended','uc','moves'].every(k=>p[k]===q[k])&&p.you.join()===q.you.join()&&JSON.stringify(p.acc)===JSON.stringify(q.acc)&&p.ratings.join()===q.ratings.join()&&p.cards.join('\n')===q.cards.join('\n');
const unlike=(p,q)=>Object.keys(p).filter(k=>JSON.stringify(p[k])!==JSON.stringify(q[k])).map(k=>k+': '+JSON.stringify(p[k]).slice(0,90)+' / '+JSON.stringify(q[k]).slice(0,90));
// the ways back out of the summary, by what each says (gate 451 reads their places)
const ways=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;}).map(e=>((e.innerText||'').trim()||e.getAttribute('aria-label')||'').replace(/\s+/g,' ')).map((n,i,a)=>n).filter(n=>/Back to (your game|games)$/.test(n)));
const lab=(b,ct)=>b.page.evaluate((ct)=>{const e=[...document.querySelectorAll('[data-ct="'+ct+'"]')].find(x=>x.getBoundingClientRect().height>0);if(!e)return null;const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
  return {txt:(e.innerText||'').replace(/\s+/g,' ').trim(),name:e.getAttribute('aria-label'),off:!!e.disabled,h:Math.round(r.height*10)/10,w:Math.round(r.width*10)/10,pt:parseFloat(getComputedStyle(e).fontSize),whole:e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1,hit:!!h&&(h===e||e.contains(h))};},ct);
// the online game, by a stand-in for the cloud (gate 547's): __vc.push is what the server sends next
const STUB=(o)=>{const me={uid:'u-me',name:'Me'},them={uid:'u-them',name:'Them'};const doc={id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:{init:600,inc:0,label:'10 min'},moveAt:Date.now(),clk:{w:600000,b:600000},w:Object.assign({rating:1200},me),b:Object.assign({rating:1250},them)};
  const watch=[];const V=window.__vc={doc,push(d){Object.assign(doc,d);const s=JSON.parse(JSON.stringify(doc));for(const cb of watch)cb(s);}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.push({}),30);return ()=>{};},gamePush:async(id,d)=>{setTimeout(()=>V.push(d),20);return true;},mmFind:async()=>true,mmCancel(){},gameLeave(){watch.length=0;}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const come=async(b,d)=>{await b.page.evaluate((x)=>window.__vc.push(Object.assign({moveAt:Date.now()},x)),d);await b.settle(600);};
const over={result:'1-0',status:'over',endBy:'resign',resignedBy:'b'};   // the other player resigns
L.run(async()=>{const ONLY=process.env.CT_G552_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G552_ONLY=resign,mate,draw,middle,online,words,lesson runs some blocks (controls; never the graded run)
  const start=async(geo,name,store,stub)=>{const b=await L.launch({geo,name:'g552-'+name,store:Object.assign({ct_pool:'3',ct_bril_reset_v1:'1'},store||{})});if(stub)await standIn(b.page,STUB,stub);return b;};
  const errs=async(b,T,name)=>{L.say(b.errs.length===0,T+'l zero app errors, '+name,b.errs.slice(0,3));await b.close();};
  const why=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,220);
  // ---- a finished game, by each of its two doors, each in a launch of its own ----
  const ENDS={
    resign:{say:'resigned with his queen given away',store:()=>({ct_keptgame:keptRec(BAD_W,'w')}),go:async(b)=>{await K.tapRow(b);await P.tapBtn(b,/^More$/,500);await P.tapBtn(b,/^Resign$/,600);await P.tapBtn(b,/^Tap again to resign$/,1200);},players:'You vs Pip \u00b7 0-1',ended:'You resigned',n:10,kept:1,you:'White'},
    mate:{say:'mated in four half moves on one device',store:()=>({}),go:async(b)=>{await P.states['pp-m0'](b);for(const [f,t] of FOOL)await b.move(f,t,300);await b.settle(1200);},players:'White vs Black \u00b7 0-1',ended:'Checkmate',n:4,kept:1,you:'White'},
    draw:{say:'drawn by agreement on one device',store:()=>({}),go:async(b)=>{await P.states['pp-m0'](b);for(const [f,t] of TEN)await b.move(f,t,300);await b.settle(400);await b.tapCt('play-more',500);await b.tapCt('more-draw',600);await b.tapCt('more-draw',1200);},players:'White vs Black \u00b7 1/2-1/2',ended:'Draw agreed',n:10,kept:0,you:'White'}};
  for(const k of Object.keys(ENDS))if(on(k)){const T='kunal761 '+k+': TC-PL17-',X=ENDS[k],r={};
    for(const door of ['magnifier','row']){const b=await start('kunal761',k+'-'+door,X.store());
      try{await b.open();await X.go(b);if(door==='row'){await b.tapCt('play-more',500);await b.tapCt('moves-analyze',150);}else await b.tapCt('play-review',150);
        r[door]=await summary(b);await b.shot('552-'+k+'-'+door);await b.tapCt('rev-summary-back');await b.settle(900);r[door+'Cards']=await cards(b);r[door+'Rows']=await rows(b);
      }catch(e){r[door+'Err']=why(e);}
      await errs(b,T,'the game '+X.say+', by the '+door);}
    const m=r.magnifier,w=r.row,bad=(r.magnifierErr?' (magnifier: '+r.magnifierErr+')':'')+(r.rowErr?' (row: '+r.rowErr+')':'');
    L.say(!!m&&m.players===X.players&&m.ended===X.ended&&m.n===X.n&&m.you.length===1&&m.you[0]===X.you&&m.uc==='w'&&m.cards.length>=X.kept,T+'a DENOMINATOR the game '+X.say+', by the magnifier: "'+(m&&m.players)+'", "'+(m&&m.ended)+'", YOU on '+(m&&m.you.join('+')||'nobody')+', '+(m&&m.cards.length)+' of his moves kept for practice'+bad,m);
    L.say(!!m&&!!w&&same(m,w),T+'b by the row in the More sheet it is the same review: "'+(w&&w.players)+'", "'+(w&&w.ended)+'", YOU on '+(w&&w.you.join('+')||'nobody')+', accuracies '+(w&&w.acc&&w.acc.join(' and '))+', '+(w&&w.cards.length)+' kept for practice'+(m&&w&&!same(m,w)?' - UNLIKE: '+unlike(m,w).join('; '):'')+bad,w);
    if(k==='resign'){const c=r.magnifierCards,d=r.rowCards,q=r.rowRows&&r.rowRows[0];
      L.say(!!c&&c.length===1&&!!d&&d.length===1&&c[0]===d[0]&&!!q&&w.key==='pg:'+q.id&&!!q.st&&q.st.src!=='est'&&/Pip/.test(d[0])&&/LOST/.test(d[0]),T+'c its card in Your games is the same after either door, with that review\'s counts: "'+(d&&d[0])+'"'+bad,{magnifier:c,row:d,key:w&&w.key,rows:r.rowRows});}
  }
  // ---- in the middle of a game ----
  if(on('middle'))for(const [side,mv] of [['w',BAD_W],['b',BAD_B]]){const name=side==='w'?'White':'Black',id=side==='w'?'d':'e',T='kunal761 middle: TC-PL17-',b=await start('kunal761','middle-'+side,{ct_keptgame:keptRec(mv,side)}),r={};
    try{await b.open();await K.tapRow(b);await P.ensureMovesShown(b);await b.settle(300);r.s0=await K.seen(b);await b.tapCt('play-more',500);await b.tapCt('moves-analyze',150);r.rev=await summary(b);r.ways=await ways(b);await b.shot('552-middle-'+side);
      if(side==='b'){await R.startReview(b);r.board=await K.seen(b);await b.tapCt('rev-back',600);}
      await b.tapCt('rev-summary-back');await b.settle(700);await P.ensureMovesShown(b);await b.settle(300);r.s1=await K.seen(b);r.rows=await rows(b);
    }catch(e){r.err=why(e);}
    const v=r.rev,bad=r.err?' ('+r.err+')':'';
    if(side==='w')L.say(!!v&&v.players==='You vs Pip'&&v.ended===null&&v.n===mv.length&&v.you.length===1&&v.you[0]==='White'&&v.uc==='w'&&v.cards.length>=1&&!!r.ways&&r.ways.length>=2&&r.ways.every(x=>/Back to your game$/.test(x))&&K.same(r.s0,r.s1)&&!!r.rows&&r.rows.length===0,
      T+'d as White, ten half moves in: "'+(v&&v.players)+'", no result, YOU on '+(v&&v.you.join('+')||'nobody')+', '+(v&&v.cards.length)+' of his moves kept for practice; '+(r.ways||[]).length+' ways back, each '+[...new Set(r.ways||[])].join(' and ')+'; the game is as it was; '+(r.rows&&r.rows.length)+' of it in Your games'+bad,{rev:v,diff:K.diff(r.s0,r.s1)});
    else L.say(!!v&&v.players==='Pip vs You'&&v.ended===null&&v.n===mv.length&&v.you.length===1&&v.you[0]==='Black'&&v.uc==='b'&&!!r.board&&/^h/.test(r.board.files)&&K.same(r.s0,r.s1),
      T+'e as Black, eleven half moves in: "'+(v&&v.players)+'", YOU on '+(v&&v.you.join('+')||'nobody')+', the review\'s board from his side ('+(r.board&&r.board.files)+'), and the game is as it was'+bad,{rev:v,diff:K.diff(r.s0,r.s1)});
    await errs(b,T,'a game in the middle, as '+name);}
  // ---- online ----
  // his rule: while the game runs nothing on the screen leads to an engine. Read by what the buttons SAY; the page is opened by the game's link both times, which is how a second phone of his joins it.
  // Sideways the moves are drawn when the game was opened upright and the phone is turned (opened sideways the panel is shut), so w812h375 is his phone turned
  if(on('online'))for(const geo of ['kunal761','w812h375']){const T=geo+' online: TC-PL17-',r={};
    const way=(b)=>b.page.evaluate(()=>{const seen=(e)=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';},one=(v)=>Math.round(v*10)/10;const pn=document.querySelector('[data-ct="moves-panel"]');if(!pn)return null;
      const at=(ct)=>{const e=pn.querySelector('[data-ct="'+ct+'"]');if(!e||!seen(e))return null;const q=e.getBoundingClientRect();return {l:one(q.left),r:one(q.right),t:one(q.top)};};const nm=(e)=>(e.getAttribute('aria-label')||e.innerText||'').replace(/\s+/g,' ').trim();
      const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((p,q)=>q.width-p.width)[0];const tip=pn.querySelector('[data-ct="moves-tip"]');
      const pv=[...pn.querySelectorAll('button')].filter(seen).find(e=>nm(e)==='Previous move'),st=pv&&pv.nextElementSibling;   /* what stands right of the arrow back */
      return {step:st&&seen(st)?nm(st):null,moves:((pn.innerText||'').match(/[a-h][1-8]/g)||[]).length,mag:at('moves-analyze'),copy:at('moves-copy'),tip:tip&&seen(tip)?nm(tip):null,board:bd?[one(bd.left),one(bd.top),one(bd.width)].join():null,
        ask:[...document.querySelectorAll('button,[role="button"],a')].filter(seen).map(nm).filter(n=>/review|analy[sz]e|engine|hint|best move/i.test(n))};});
    for(const ph of ['his phone','a second phone']){const b=await start('kunal761','online-'+ph.replace(/ /g,'-')+'-'+geo,{},{}),x=r[ph]={},side=geo==='w812h375';   // the second phone joins by the same link and has nothing of its own kept
      try{await b.open('index.html?g=ABCDE');await b.settle(900);if(side){await b.page.setViewportSize({width:812,height:375});await b.settle(900);}await come(b,{moves:TEN_SAN});x.run=await way(b);await b.shot('552-online-running-'+geo);await come(b,over);x.over=await way(b);await b.shot('552-online-over-'+geo);}catch(e){x.err=why(e);}
      const p=x.run,q=x.over;x.ok=!!p&&p.moves===10&&!!p.copy&&!p.mag&&p.ask.length===0&&!!q&&!!q.mag&&!!q.copy&&q.ask.filter(n=>n==='Review this game').length===2&&q.copy.l===p.copy.l&&(side||q.copy.t===p.copy.t)&&q.mag.r<=q.copy.l+0.6&&q.board===p.board;
      x.say=ph+' ten half moves in ('+(p&&p.moves)+' in the list) '+(p&&p.mag?'A MAGNIFIER':'no magnifier')+' beside MOVES and '+(p&&p.ask.length?'"'+p.ask.join('", "')+'"':'no button')+' that leads to an engine; over, '+(q&&q.mag?'the magnifier':'NO MAGNIFIER')+' left of Copy and "Review this game" on '+(q&&q.ask.length)+' buttons; Copy at '+(p&&p.copy&&p.copy.l)+' and '+(q&&q.copy&&q.copy.l)+', the board at '+(p&&p.board)+' and '+(q&&q.board)+(x.err?' ('+x.err+')':'');
      await errs(b,T,'an online game that runs, then ends, on '+ph);}
    const u=r['his phone'],v=r['a second phone'];
    L.say(u.ok&&v.ok,T+'f no help from the engine while a game with a person runs: on '+u.say+'; on '+v.say,r);
    if(geo==='w812h375')L.say(!!u.run&&u.run.tip==='You can review this game when it is over.'&&!!u.over&&/^Tap .* to review this game move by move\.$/.test(u.over.tip||''),T+'j the tip under an online game\'s moves: "'+(u.run&&u.run.tip)+'" while it runs, "'+(u.over&&u.over.tip)+'" when it is over',{run:u.run&&u.run.tip,over:u.over&&u.over.tip});
    if(geo==='w812h375')L.say(!!u.run&&/^\S LIVE$/.test(u.run.step||'')&&!!u.over&&u.over.step==='Move 10/10',T+'m between the step arrows: "'+(u.run&&u.run.step)+'" while the game runs, "'+(u.over&&u.over.step)+'" when it is over',{run:u.run&&u.run.step,over:u.over&&u.over.step});}
  if(on('online')){const T='w1180h820 online: TC-PL17-',b=await start('w1180h820','online-ipad',{},{}),r={};
    // the list of moves by its name (Moves); what stands in it that is no move is the way to the last one
    const list=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('[role="group"]')].find(e=>e.getAttribute('aria-label')==='Moves'&&e.getBoundingClientRect().height>1);if(!g)return null;const bt=[...g.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>1),mv=(e)=>/^Move \d+, (White|Black): /.test(e.getAttribute('aria-label')||'');
      const cur=bt.find(e=>mv(e)&&e.getAttribute('aria-current')==='true');return {n:bt.filter(mv).length,way:bt.filter(e=>!mv(e)).map(e=>(e.innerText||'').replace(/\s+/g,' ').trim()),at:cur?cur.getAttribute('aria-label'):null};});
    const back=async()=>{await b.page.locator('button[aria-label="Move 2, White: knight to f3"]')/* RE-KEYED #557 LS47: the name says the move in words */.first().click({timeout:8000});await b.settle(500);return list();};
    try{await b.open('index.html?g=ABCDE');await b.settle(900);await come(b,{moves:TEN_SAN});r.run=await back();await come(b,over);r.over=await back();await b.shot('552-online-ipad-over');await b.page.locator('[role="group"][aria-label="Moves"] button').filter({hasText:'Last move'}).first().click({timeout:8000});await b.settle(500);r.end=await list();}catch(e){r.err=why(e);}
    const p=r.run,q=r.over,z=r.end;L.say(!!p&&p.n===10&&/^Move 2, White/.test(p.at||'')&&p.way.join()==='LIVE \u25b8'&&!!q&&/^Move 2, White/.test(q.at||'')&&q.way.join()==='Last move \u25b8'&&!!z&&/^Move 5, Black/.test(z.at||'')&&z.way.length===0,
      T+'m stepped back to move 2 of '+(p&&p.n)+' half moves, the way to the last one says "'+(p&&p.way.join())+'" while the game runs and "'+(q&&q.way.join())+'" when it is over; a tap on it goes to "'+(z&&z.at)+'", and there stands '+(z&&z.way.length?'"'+z.way.join()+'"':'no LIVE')+(r.err?' ('+r.err+')':''),r);
    await errs(b,T,'an online game on an iPad held sideways');}
  if(on('online')){const T='kunal761 online: TC-PL17-',r={};
    // each door in a launch of its own, from the game's own screen. (Opened twice in one launch, the stand-in's account, which has no record, is taken for a deleted one, and he is signed out: the app is right.)
    const at=async(b)=>{await b.open('index.html?g=ABCDE');await b.settle(900);await come(b,{moves:TEN_SAN});await come(b,over);};
    for(const [k,go,nm] of [['end',(b)=>b.page.locator('[data-ct="online-over-actions"] button[aria-label="Review this game"]').first().click({timeout:8000}),'the button in the row'],['chip',(b)=>b.tapCt('moves-analyze',150),'the magnifier beside MOVES']]){const b=await start('kunal761','online-'+k,{},{});
      try{await at(b);await go(b);r[k]=await summary(b);await b.shot('552-online-'+k);}catch(e){r.err=(r.err?r.err+'; ':'')+nm+': '+why(e);}await errs(b,T,'an online game reviewed by '+nm);}
    const e=r.end,c=r.chip,bad=r.err?' ('+r.err+')':'';
    L.say(!!e&&!!c&&e.players==='Me vs Them \u00b7 1-0'&&e.ended==='Them resigned'&&e.uc==='w'&&e.you.join()==='White'&&e.ratings.join()==='1200,1250'&&same(e,c),T+'g at the end the button in the row and the magnifier beside MOVES open the same review: "'+(e&&e.players)+'", "'+(e&&e.ended)+'", ratings '+(e&&e.ratings.join(' and '))+', YOU on '+(e&&e.you.join('+')||'nobody')+(e&&c&&!same(e,c)?' - UNLIKE: '+unlike(e,c).join('; '):'')+bad,{end:e,chip:c});
    const s=await start('kunal761','online-short',{},{}),q={};
    try{await s.open('index.html?g=ABCDE');await s.settle(900);await come(s,{moves:TEN_SAN.slice(0,6)});await come(s,over);await s.page.locator('[data-ct="online-over-actions"] button[aria-label="Review this game"]').first().click({timeout:8000});q.rev=await summary(s);q.rows=await rows(s);}catch(x){q.err=why(x);}
    const h=q.rev;L.say(!!h&&h.n===6&&h.players==='Me vs Them \u00b7 1-0'&&h.ended==='Them resigned'&&h.you.join()==='White'&&!!q.rows&&q.rows.length===0,T+'h six half moves, which have no card in Your games ('+(q.rows&&q.rows.length)+'): "'+(h&&h.players)+'", "'+(h&&h.ended)+'"'+(q.err?' ('+q.err+')':''),h);
    await errs(s,T,'a short online game');}
  // ---- the row's words, and the tip's ----
  if(on('words'))for(const geo of ['kunal761','se','w812h375']){const T=geo+' words: TC-PL17-',b=await start(geo,'words-'+geo),r={};
    const sheet=()=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="more-sheet"]');return s?[...s.querySelectorAll('button')].map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()).filter(Boolean):null;});
    try{await b.open();await P.states['pp-m0'](b);await b.tapCt('play-more',500);r.l0=await lab(b,'moves-analyze');await b.tapCt('moves-analyze',400).catch(()=>{});r.stay=await b.page.evaluate(()=>!!document.querySelector('[data-ct="more-sheet"]')&&!document.querySelector('[data-ct="rev-summary"]'));
      await b.page.mouse.click(8,8);await b.settle(400);for(const [f,t] of FOOL.slice(0,2))await b.move(f,t,300);await b.settle(300);await b.tapCt('play-more',500);r.l1=await lab(b,'moves-analyze');r.s1=await sheet();await b.shot('552-sheet-'+geo);await b.page.mouse.click(8,8);await b.settle(400);
      if(geo==='w812h375')r.tip=await lab(b,'moves-tip');
      for(const [f,t] of FOOL.slice(2))await b.move(f,t,300);await b.settle(1200);await b.tapCt('play-more',500);r.l2=await lab(b,'moves-analyze');r.s2=await sheet();
    }catch(e){r.err=why(e);}
    const good=(x)=>!!x&&x.txt==='Review this game'&&!x.off&&x.whole&&x.pt>=12&&x.h>=44&&x.hit,bad=r.err?' ('+r.err+')':'';
    L.say(!!r.l0&&r.l0.txt==='Review this game'&&r.l0.off&&r.stay===true&&good(r.l1)&&good(r.l2)&&!!r.s1&&!!r.s2&&r.s1.length>=3&&r.s2.length>=3&&![...r.s1,...r.s2].some(x=>/Analy[sz]e/.test(x)),
      T+'i the row before the first move "'+(r.l0&&r.l0.txt)+'", '+(r.l0&&r.l0.off?'off':'ON')+' and a tap on it does nothing; in the middle and at the end "'+(r.l1&&r.l1.txt)+'" and "'+(r.l2&&r.l2.txt)+'", '+(r.l1&&r.l1.h)+' tall, '+(r.l1&&r.l1.pt)+' points; no row says Analyze'+bad,{l0:r.l0,l1:r.l1,l2:r.l2,sheet:r.s1,end:r.s2});
    if(geo==='w812h375')L.say(!!r.tip&&r.tip.txt==='Tap More, then Review this game, to go through it move by move.'&&r.tip.whole&&r.tip.pt>=12,T+'j the tip under a game\'s moves: "'+(r.tip&&r.tip.txt)+'", whole'+bad,r.tip);
    await errs(b,T,'the row at '+geo);}
  // ---- a lesson keeps its own ----
  if(on('lesson')){const T='w812h375 lesson: TC-PL17-',b=await start('w812h375','lesson'),r={};
    try{await b.open();await require('../drive/lesson').states['demo-end'](b);r.tip=await lab(b,'moves-tip');r.chip=await lab(b,'moves-analyze');r.row=await lab(b,'lesson-row-analyze');await b.tapCt(r.row?'lesson-row-analyze':'moves-analyze',900);r.sum=await b.page.locator('[data-ct="rev-summary"]').isVisible().catch(()=>false);r.board=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-toolbar"],[data-ct="ana-row"],[data-ct="rev-row1"]'));await b.shot('552-lesson-board');
    }catch(e){r.err=why(e);}
    const bad=r.err?' ('+r.err+')':'';
    L.say(!r.tip||(/^Tap .* Analyze to go through this line and play on from any point\.$/.test(r.tip.txt)&&r.tip.whole&&r.tip.pt>=12),T+'j a lesson\'s tip: "'+(r.tip?r.tip.txt:'none is drawn here')+'"'+bad,r.tip);
    L.say((!!r.row&&r.row.name==='Analyze this line'||!!r.chip&&r.chip.name==='Analyze this line')&&r.sum===false&&r.board===true,T+'k a lesson\'s magnifier is "'+((r.row||r.chip||{}).name)+'" and opens the free board: a review\'s summary '+(r.sum?'IS UP':'is not up')+bad,{row:r.row,chip:r.chip});
    await errs(b,T,'a lesson');}
},'552');
