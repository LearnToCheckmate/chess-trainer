// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3, so the app runs its POOLED Stockfish path; the
// single-worker and built-in fallbacks are not exercised here (gates 34, 86, 110 and 146 drive them). Its assertions depend on that branch.
// gates/regress/418-a-game-in-progress-keeps-its-review-and-adds-only-the-new-moves.js
// batch 18 RV46 PART 1 (jobs/review-swipe-between-games-in-progress-each-keeping-its-review-2026-12-21), Kunal 21 Dec 2026, from Game
// review on a Daily game in progress: "...as opposed to like coming back then hitting review again and the whole review has to happen
// again ... once [I] swipe out of a game and then swipe back into it with the review, [it] shouldn't have to be redone. It should just pick
// up the latest move ... the rest of it should ... persist". Part 2 (the swipe between games) waits on his OK on mock-ups and is NOT here.
//
// WHAT IT DRIVES, per geometry (kunal761, his phone; se, 320x568), every chess.com request answered by this gate's own route:
//   launch 1  the live-review switch on, game A (gatefriend vs Stranger99, a Daily game in progress) at 6 plies. A tap opens its review.
//             The game then moves on 20 plies (to 26: a Ruy Lopez to 13...Bb7) and the app is opened again (a reload, so only what the
//             phone STORED survives) and A tapped again from the list of games in progress. Batch 17 RV2 took the stored evaluations
//             but showed the full waiting screen whenever more than two 4-position table groups were left to search - so a game that
//             had moved on 20 plies came back through "Analyzing move k of 26" though only its new moves were searched.
//   launch 2  a clean browser reviews the same 26 plies from nothing: the reference.
// TC-R418a  WHICH POSITIONS ARE SEARCHED: of the game's positions, only those from the table group holding the first new one (positions
//           4..26, the group 4..7 searched whole from its cleared start, #377) reach a Stockfish worker; positions 0..3 are not searched.
// TC-R418b  NO WAITING PANEL: the waiting screen (data-ct ana-wait) never shows between the tap and the finished review, and the review
//           itself (its board) is up within 4 s of the tap - the stored review, not a wait on the whole one.
// TC-R418c  THE BOARD IS UNMOVED: from the review's first frame until the new moves are in, every sampled board rect equals the first.
// TC-R418d  A SMALL MARK FOR THE NEW MOVES: while they are analysed a mark (data-ct rev-newmoves, the title row's second line) reads
//           'Adding 10 new moves: k of 10', inside the screen, its k never going back and above 0 before the end, and it is gone once they are in.
//           [RE-KEYED batch 18 RV72: the line counts moves, as the list does - 3 moves reviewed, 13 played; it said 20 new moves for the 20 half-moves.]
// TC-R418e  HIS PLACE: it opens and ends at the game's last move (RV37, his pick A on question 200), the board's pieces at position 26.
// TC-R418f  EARLIER GRADES KEPT, AND EQUAL A FRESH REVIEW: the six plies he had keep their grades, and all 26 grades and evaluations
//           equal launch 2's review of the 26 plies from nothing.
// CT_G418_GEOS=kunal761,se (default both) picks the geometries.
// CONTROL-RECORD: 8be63f1d 2026-12-22 total=21 red=6 scope=trial:4cd3462f91b8 how=THE TREE BEFORE (f712c676's chess.jsx built as a trial): the whole gate at kunal761 and se - TC-R418b (the waiting screen showed, the board up 10377 ms and 9247 ms after the tap), TC-R418c (one reading: no review until the whole was done) and TC-R418d (no mark) red in both; a, e and f green in both (RV2 already searched only 4..26 and kept the grades). Fix trial 35870cbfae43: 11/0 at each geometry
'use strict';
const L=require('../lib');
const SHOTS=process.env.CT_G418_SHOTS==='1';   // screenshots for his look (CT_SHOTS picks the folder); never in a graded run
const GEOS=(process.env.CT_G418_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const SANS=['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Nb8','d4','Nbd7','c4','c6','cxb5','axb5','Nc3','Bb7'];
const pgnOf=(n)=>{let s='';for(let i=0;i<n;i++){if(i%2===0)s+=(i/2+1)+'. ';s+=SANS[i]+' ';}
  return ['[Event "Let\'s Play!"]','[Site "Chess.com"]','[Date "2026.12.20"]','[Round "-"]','[White "gatefriend"]','[Black "Stranger99"]','[Result "*"]','[TimeControl "1/86400"]','',s+'*'].join('\n');};
const gameOf=(n)=>({url:'https://www.chess.com/game/daily/9418',move_by:1797000000,pgn:pgnOf(n),time_control:'1/86400',last_activity:1796900000,rated:true,turn:n%2?'black':'white',start_time:1796500000,time_class:'daily',rules:'chess',white:'https://api.chess.com/pub/player/gatefriend',black:'https://api.chess.com/pub/player/stranger99'});
const STORE={ct_ccuser:'gateme',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:gatefriend'],ct_acctmine:{'cc:gatefriend':false},ct_acctasked:{'cc:gatefriend':1},ct_acctgames:{'cc:gatefriend':[]},ct_pool:'3',ct_bril_reset_v1:'1',ct_live_review:'1'};
function recordPos(){try{const RW=window.Worker;if(!RW||window.__ctPos)return;window.__ctPos=[];
  const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);w.postMessage=function(m){try{const x=/^position fen (\S+)/.exec(String(m));if(x)window.__ctPos.push(x[1]);}catch(e){}return pm.apply(null,arguments);};return w;};
  W.prototype=RW.prototype;window.Worker=W;}catch(e){}}
const stub=async(b,S)=>{await b.ctx.route(/chess\.com/,async(route)=>{const u=route.request().url();
  const j=(o,st)=>route.fulfill({status:st||200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
  if(/\/games\/archives$/.test(u))return j({archives:[]});
  if(/\/pub\/player\/gatefriend\/games$/.test(u))return j({games:[gameOf(S.plies)]});
  if(/\/pub\/player\/[^/]+\/games$/.test(u))return j({games:[]});
  return j({},404);});};
// one reading: the review (plies, grades, evaluations), where the board is and which game position its pieces show, the waiting
// panel, the new-moves mark, and the game positions posted to Stockfish so far (by index; a posted FEN that is no position of the game -
// a threat search - is left out)
const read=(b)=>b.page.evaluate(()=>{const rv=window.__ctReview;const q=e=>{const x=e.getBoundingClientRect();return {l:Math.round(x.left*10)/10,t:Math.round(x.top*10)/10,w:Math.round(x.width*10)/10,h:Math.round(x.height*10)/10,b:Math.round(x.bottom*10)/10,r:Math.round(x.right*10)/10};};
  const vis=e=>!!e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&!d.closest('[data-ct="ana-wait"]')&&vis(d)).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0]||null;
  const pl=(p)=>{const rows=[];for(let r=0;r<8;r++){let row='',e=0;for(let c=0;c<8;c++){const x=p.board[r][c];if(x){if(e){row+=e;e=0;}row+=x.c==='w'?x.t.toUpperCase():x.t;}else e++;}if(e)row+=e;rows.push(row);}return rows.join('/');};
  let atPly=null;if(g&&rv&&rv.positions){const occ=[...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);const key=a=>a.slice().sort((x,y)=>x-y).join(',');
    const of=(pos,fl)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(pos.board[r][c])o.push(fl?63-(r*8+c):r*8+c);return o;};atPly=[];rv.positions.forEach((p,i)=>{if(key(of(p,false))===key(occ)||key(of(p,true))===key(occ))atPly.push(i);});}
  const PL=rv&&rv.positions?rv.positions.map(pl):[];const posted=(window.__ctPos||[]).slice();
  const mk=document.querySelector('[data-ct="rev-newmoves"]');const rowA=[...document.querySelectorAll('button,[role="button"]')].find(x=>/gatefriend vs Stranger99/.test(x.innerText||''));
  return {plies:rv&&rv.plies?rv.plies.length:null,grades:rv&&rv.analysis?rv.analysis.map(a=>a&&a.cls&&a.cls.label):null,ev:rv&&rv.analysis?rv.analysis.map(a=>a&&a.evalAfter):null,
    board:g?q(g):null,atPly,wait:vis(document.querySelector('[data-ct="ana-wait"]')),mark:vis(mk)?{rect:q(mk),text:(mk.innerText||'').replace(/\s+/g,' ').trim()}:null,
    posted,PL,rowA:rowA?(rowA.innerText||'').replace(/\s+/g,' '):null,vw:innerWidth,vh:innerHeight};});
const tapA=async(b,tag)=>{try{const el=b.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first();await el.scrollIntoViewIfNeeded();await el.click({timeout:5000});return true;}catch(e){L.note(tag+' tap A: '+String(e).replace(/\s+/g,' ').slice(0,200));return false;}};
const until=async(b,fn,ms,step)=>{const t0=Date.now();for(;;){const r=await read(b);if(fn(r))return {ok:true,r};if(Date.now()-t0>ms)return {ok:false,r};await b.settle(step||500);}};
const same=(a,c)=>!!a&&!!c&&Math.abs(a.l-c.l)<0.5&&Math.abs(a.t-c.t)<0.5&&Math.abs(a.w-c.w)<0.5&&Math.abs(a.h-c.h)<0.5;
async function run(geo){const tag=geo+' TC-R418';
  const S={plies:6};const b=await L.launch({geo,name:'rv46-'+geo,store:STORE});await b.ctx.addInitScript(recordPos);await stub(b,S);await b.open();await b.tile('Review');
  const w0=await until(b,r=>!!r.rowA,20000);const t0=w0.ok&&await tapA(b,tag);
  const w1=await until(b,r=>r.plies===6&&!!r.grades&&r.grades.length===6&&!r.wait&&!!r.board,150000);await b.settle(2500);const r1=await read(b);
  L.say(!!t0&&w1.ok&&!!r1.grades&&r1.grades.length===6,tag+' PRECONDITION A opens as a 6-ply review ('+(r1.grades||[]).join(',')+')',{plies:r1.plies});
  // the game moves on 20 plies; the app is opened again (only what the phone stored survives) and A tapped from the list
  S.plies=26;await b.open();await b.tile('Review');
  const w2=await until(b,r=>!!r.rowA&&/\b13 moves played/.test(r.rowA),60000,1000);const n0=(await read(b)).posted.length;
  const tA=w2.ok&&await tapA(b,tag);const tt=Date.now();
  let shotMid=false,sawWait=false,first=null,tFirst=null,boards=[],marks=[],rEnd=null,atFirst=null;
  if(tA){for(;;){const r=await read(b);if(r.wait)sawWait=true;
      if(r.board&&r.plies!=null&&!r.wait){if(!first){first=r.board;tFirst=Date.now()-tt;atFirst={at:r.atPly,plies:r.plies};}boards.push(r.board);if(r.mark){marks.push(r.mark);if(SHOTS&&!shotMid&&/: [1-9]\d* of/.test(r.mark.text)){shotMid=true;await b.shot('rv46-'+geo+'-adding-new-moves');}}}
      if(r.plies===26&&r.grades&&r.grades.length===26&&!r.mark&&!r.wait&&r.board){rEnd=r;break;}
      if(Date.now()-tt>180000){rEnd=r;break;}await b.settle(150);}
    await b.settle(1500);rEnd=await read(b);if(SHOTS)await b.shot('rv46-'+geo+'-new-moves-in');}
  const ok26=!!rEnd&&rEnd.plies===26&&!!rEnd.grades&&rEnd.grades.length===26;
  L.say(!!tA&&ok26,tag+' PRECONDITION after the reload the list shows A at 13 moves and a tap ends on its 26-ply review',{listed:w2.ok,plies:rEnd&&rEnd.plies});
  // a: which positions were searched
  const idx=new Set();if(rEnd){const PL=rEnd.PL;rEnd.posted.slice(n0).forEach(f=>{const i=PL.indexOf(f);if(i>=0)idx.add(i);});}
  const srch=[...idx].sort((x,y)=>x-y);const want=[];for(let i=4;i<=26;i++)want.push(i);
  L.say(ok26&&JSON.stringify(srch)===JSON.stringify(want),tag+'a only the new moves are searched: game positions '+(srch.length?srch[0]+'..'+srch[srch.length-1]+' ('+srch.length+')':'none')+' reached Stockfish, expected 4..26 (23: the 20 new and the table group 4..7 they start in, from its cleared start) - positions 0..3 not again',{searched:srch});
  // b: no waiting panel, the review up quickly
  L.say(ok26&&!sawWait&&tFirst!=null&&tFirst<=4000,tag+'b no waiting panel: the waiting screen never showed and the review\'s board was up '+(tFirst==null?'never':tFirst+' ms')+' after the tap (at most 4000)',{sawWait,tFirst});
  // c: the board unmoved
  const moved=boards.filter(x=>!same(x,first));
  L.say(ok26&&boards.length>=3&&moved.length===0&&same(rEnd.board,first),tag+'c the board is unmoved: '+boards.length+' readings from the first frame to the new moves in, every one at '+(first?first.l+','+first.t+' '+first.w+'x'+first.h:'?')+' ('+moved.length+' moved; at the end '+(rEnd&&rEnd.board?rEnd.board.l+','+rEnd.board.t+' '+rEnd.board.w+'x'+rEnd.board.h:'?')+')',{first,moved:moved.slice(0,3),end:rEnd&&rEnd.board});
  // d: a small mark for the new moves, inside the screen, gone at the end
  const mk=marks[0]||null;const inScr=!!mk&&mk.rect.l>=0&&mk.rect.r<=(rEnd?rEnd.vw:375)+0.5&&mk.rect.t>=0&&mk.rect.b<=(rEnd?rEnd.vh:761)+0.5;
  const ks=marks.map(m=>{const x=/: (\d+) of 10$/.exec(m.text);return x?+x[1]:null;});const kOk=ks.length>0&&ks.every(k=>k!=null)&&ks.every((k,i)=>i===0||k>=ks[i-1])&&Math.max(...ks)>0;
  L.say(ok26&&!!mk&&inScr&&/^Adding 10 new moves: \d+ of 10$/.test(mk.text)&&kOk&&!rEnd.mark,tag+'d while they are analysed a mark reads "'+(mk?mk.text:'(none)')+'" inside the screen ('+(mk?mk.rect.l+'..'+mk.rect.r+' x '+mk.rect.t+'..'+mk.rect.b:'')+'), its count only going up ('+(ks.length?ks[0]+' -> '+ks[ks.length-1]:'none')+'), and it is gone once they are in',{marks:marks.length,mk,ks:[...new Set(ks)],endMark:rEnd&&rEnd.mark});
  // e: his place, the last move
  const atEnd=rEnd&&rEnd.atPly;
  L.say(ok26&&Array.isArray(atEnd)&&atEnd.length===1&&atEnd[0]===26,tag+'e his place: it ends at the game\'s last move, the board\'s pieces at position '+(atEnd?atEnd.join('/'):'?')+' of 0..26 (it opened at '+(atFirst&&atFirst.at?atFirst.at.join('/'):'?')+' of 0..'+(atFirst?atFirst.plies:'?')+', the last move he had)',{atFirst,atEnd});
  L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));await b.close();
  // f: the same 26 plies from nothing
  const S2={plies:26};const b2=await L.launch({geo,name:'rv46-fresh-'+geo,store:STORE});await stub(b2,S2);await b2.open();await b2.tile('Review');
  const w5=await until(b2,r=>!!r.rowA,20000);const t5=w5.ok&&await tapA(b2,tag);const w6=await until(b2,r=>r.plies===26&&!!r.grades&&r.grades.length===26&&!r.wait,180000);const g6=w6.r;
  L.say(ok26&&!!t5&&w6.ok&&!!r1.grades&&r1.grades.every((x,i)=>x===rEnd.grades[i])&&JSON.stringify(rEnd.grades)===JSON.stringify(g6.grades)&&JSON.stringify(rEnd.ev)===JSON.stringify(g6.ev),tag+'f the six earlier grades are kept ('+(r1.grades||[]).join(',')+') and all 26 grades and evaluations equal a review of the 26 plies from nothing ('+(rEnd&&rEnd.grades||[]).join(',')+' | '+(g6.grades||[]).join(',')+')',{grown:rEnd&&{g:rEnd.grades,ev:rEnd.ev},fresh:{g:g6.grades,ev:g6.ev}});
  L.say(b2.errs.length===0,tag+' the fresh review: zero app errors',b2.errs.slice(0,3));await b2.close();}
(async()=>{for(const g of GEOS)await run(g);L.done();})().catch(e=>{L.say(false,'TC-R418 harness threw: '+String(e&&e.stack||e).slice(0,400));L.done();});
