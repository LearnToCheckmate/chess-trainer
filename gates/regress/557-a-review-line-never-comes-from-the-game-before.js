'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets, R19) and nothing else: the fault is in whose line a sentence reads, and no size of screen changes that.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: two games with recorded engine numbers, so the grades are the recorded ones on every machine - A, the audit's g3-club-a (76 plies), whose 8...exd4 (ply 16) is a Great
//   move that can be taken (9.cxd4), so its second sentence is asked for and kept; and B, game 10 of his corpus (16 plies), whose 8...Nxd5 (ply 16) is its first Great or Brilliant
//   move and cannot be taken, so no second sentence is due there. B after A: pasted, reached by steps and by a jump; and as two games in progress, reached by a swipe.
//   NEVER VISITS: a game B whose move at that place can be taken (the wrong line then stood about three seconds, until B's own came: the same reading, shorter), a Brilliant move's
//   line (the same store, read by the same sentence builder), two different games whose moves are the same to the end (they are one game to this key, and their lines are the same
//   lines), a review that grows while it is open, sideways and tablets, real touch on a device.
// THE ENGINE BRANCH: every launch passes ct_pool '3'. Both reviews open from recorded numbers; the second sentence of A's move is the app's live engine's, waited for: what it says is
// not asserted, only that it is there for A and nowhere in B.
// gates/regress/557-a-review-line-never-comes-from-the-game-before.js - RV83. TC-RV83a..h. US-R372.
//
// WHY [batch 18, jobs/a-review-line-never-comes-from-the-game-before-2026-12-23; the second app audit's B1-04, confirmed by its second reader with two of his games]: a Great or Brilliant
// move gets a second sentence, 'If they take, this follows'. The app kept it by the place of the move in the list, under a key made of the two names and the number of moves, looked at
// only on a Great or Brilliant move and never by the sentence itself. Open one game to such a move, then another at the same place, and the second read the first one's line: 'The only
// good move. If ...Qxh4, 23.gxh4', with nothing on h4. It stayed until he stepped on and back.
//   a  (node) the two games are what this gate takes them for, by the source's own grading; and a game's key is the game: other moves, another key, whatever the names and the length
//   b  pasted, B opened after A and reached BY STEPS from its start: B's sentence at ply 16 has no 'If' line, names no move of A's line, and says so at once and nine seconds on
//   c  pasted, B opened after A and reached BY A JUMP: the same
//   d  (must still) A's own second sentence is there before each of these, and comes again when he is back on A after B
//   e  two games in progress, A then a swipe to B, which opens at its last move, ply 16: the same
// AND WHAT HE OPENED IN ONE GAME [the second reader's findings 2, 24 Dec 2026], over the audit's g4-club-b and g5-long-endgame, whose half move 21 has a better one in both:
//   f  Best tapped on 11.Qb3 of the first: its green arrow and the engine's line are not on the second game's half move 21. One tap left them on in every game opened after it
//   g  one of the three best moves opened at the start position and stepped into, then the other game: it opens on its own start position with no card open. It opened on that line, two moves in
//   h  'Play it out' tapped on A's ply 16, then the swipe to B: its words ('Played out: ...') are not under B's move
// THE INSTRUMENT reads the sentence by the hooks the bubble had before this change (rev-why-txt, rev-move-line) and the place by rev-compact's data-ply; a move named after 'If' is tried
// against the position by this gate's own reading of the rules (gates/engine-extract.js getLegal), never against another output of the sentence builder.
// NOT COVERED: what is listed under NEVER VISITS; the words of the second sentence (gates 21 and 169).
// CONTROLS: gates/pairs/jobs/a-review-line-never-comes-from-the-game-before-2026-12-23.json.
// CONTROL-RECORD: c33d8904 2026-12-24 total=2 red=1 scope=env:CT_G557_ARMS=unit how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-review-line-never-comes-from-the-game-before-2026-12-23.json, break a-game-is-its-two-names-and-its-length: the key is the two names and the number of moves again, so two games of the same players and length share their lines - red: TC-RV83a; the code as it stands 2 of 2 in the same scope
// CONTROL-RECORD: 95f4b987 2026-12-25 total=5 red=2 scope=env:CT_G557_ARMS=opened,trial:f66cd622eb01 how=#557 RV83 (batch 18, B46): the tree with B46's twenty breaks in one bundle, for this arm 540-best-is-switched-on-for-every-move and 557-an-open-line-goes-into-the-next-game: TC-RV83f (the engine's line stands in the next game) and g (a card open at its start) red, the denominators green
// CONTROL-RECORD: 73e3fc34 2026-12-25 total=7 red=1 scope=env:CT_G557_ARMS=swipe,trial:35c34cff2265 how=#557 RV83 (batch 18, B46): the same bundle on the merged tree, break 557-an-open-line-goes-into-the-next-game: TC-RV83h red, A's words 'Played out' stand under B's move
process.env.CT_EXTRACT_ALLOW_STALE='1';
const L=require('../lib');const RV=require('../drive/review');const AG=require('../drive/audit-games');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G557_ARMS||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const AT=16,A_ID='g3-club-a',B_GI=10;
// ── the two games ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const A_PGN=AG.pgn(A_ID);
const KFX=path.join(__dirname,'..','fixtures','kunal');const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const KREC=JSON.parse(fs.readFileSync(path.join(KFX,'kunal-40-evals.json'),'utf8')).games;
const B_PGN=fs.readFileSync(path.join(KFX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s)).find(g=>{const r=KREC[tag(g,'Link')];return !!r&&r.gi===B_GI;})||'';
const B_REC=KREC[tag(B_PGN,'Link')]||null;
const CACHE=()=>Object.assign({},AG.cache([A_ID]),B_REC?{[B_REC.key]:Object.assign({},B_REC.entry,{at:1766400000000})}:{});
const RA=E.loadSANs(E.parsePGN(A_PGN)),RB=B_PGN?E.loadSANs(E.parsePGN(B_PGN)):{plies:[],positions:[]};
const sanOf=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m)).replace(/[+#]$/,'');
// the labels of a recorded game by the source under test (as drive/audit-games.js review builds them; B's record has no kept lines and needs none here)
function labels(R,e){const N=R.plies.length,evW=e.evW.slice();for(let i=0;i<=N;i++)if(E.getStatus(R.positions[i])==='checkmate')evW[i]=R.positions[i].turn==='w'?-99950:99950;
  const X=E.revPairs(R,{evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU},e.ag||null);const A=[];for(let i=0;i<N;i++)A.push(E.revGradePly(R,X,i,true,null));
  let bk=0;try{bk=E.bookSound(E.openingBookPlies(R.plies.map(p=>p.san),R.positions,[]),(i)=>A[i].cls.label)||0;}catch(x){bk=0;}return A.map((a,i)=>E.effLabel(a.cls,i,bk));}
const GB=(l)=>l==='Great'||l==='Brilliant';
function unit(){
  let la=[],lb=[],ta=null,tb=null,err=null;try{const rv=AG.review(E,A_ID);la=rv.plies.map((p,i)=>AG.label(E,rv,i));lb=B_REC?labels(RB,B_REC.entry):[];ta=E.sacTaker(RA.positions[AT-1],RA.plies[AT-1].move);tb=RB.plies[AT-1]?E.sacTaker(RB.positions[AT-1],RB.plies[AT-1].move):'no ply';}catch(e){err=String(e&&e.message||e).slice(0,160);}
  const firstB=lb.findIndex(GB);
  L.say(!err&&RA.plies.length===76&&RB.plies.length===AT&&GB(la[AT-1])&&!!ta&&!!ta.san&&GB(lb[AT-1])&&tb===null&&firstB===AT-1,
    'node TC-RV83a PRECONDITION by the source\'s own grading: A\'s ply '+AT+' ('+(RA.plies[AT-1]&&RA.plies[AT-1].san)+') is '+la[AT-1]+' and can be taken ('+(ta&&ta.san)+'); B has '+RB.plies.length+' plies, its ply '+AT+' ('+(RB.plies[AT-1]&&RB.plies[AT-1].san)+') is '+lb[AT-1]+', cannot be taken and is its first Great or Brilliant move'+(err?' ['+err+']':''),{la:la[AT-1],lb:lb[AT-1],ta:ta&&ta.san,tb,firstB});
  // the key: read from the source, with its one helper
  const K=E.sacKeyOf;const g=(s,st)=>({plies:E.loadSANs(E.parsePGN(s)).plies,startFen:st||'',headers:{White:'Same',Black:'Names'}});
  if(typeof K!=='function'){L.say(false,'node TC-RV83a the key of the kept lines is read from the source (sacKeyOf: not there)');return;}
  const g1=g('1. e4 e5 2. Nf3 Nc6 *'),g2=g('1. d4 d5 2. c4 e6 *'),g1b=g('1. e4 e5 2. Nf3 Nc6 *'),g3=g('1. e4 e5 2. Nf3 Nc6 3. Bb5 *');const nn=(x)=>Object.assign({},x,{headers:{}});
  const FEN='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  const bad=[];if(K(g1)===K(g2))bad.push('two games of the same players and the same length share a key');if(K(g1)!==K(g1b))bad.push('one game read twice has two keys');if(K(nn(g1))===K(nn(g2)))bad.push('two games with no names and the same length share a key');
  if(K(g1)===K(g3))bad.push('a game and the same game a move longer share a key');if(K(g1)===K(Object.assign({},g1,{startFen:FEN.replace('w KQkq','w Kkq')})))bad.push('the same moves from another start share a key');if(K(null)!==null||K({})!==null)bad.push('no review has a key');
  L.say(!bad.length,'node TC-RV83a a game\'s key is the game: other moves or another start give another key whatever the names and the length, the same game the same key ('+K(g1)+', '+K(g2)+')',bad);
}
// ── the screen ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const SAY=()=>{const vis=(s)=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;});const tx=(e)=>e?(e.textContent||'').replace(/\s+/g,' ').trim():null;
  const w=vis('rev-why-txt'),m=vis('rev-move-line'),c=document.querySelector('[data-ct="rev-compact"]'),rv=window.__ctReview;const nm=(k)=>{const e=document.querySelector('[data-ct="'+k+'"] [data-ct^="pbar-name-"]');return e?(e.textContent||'').trim():null;};
  return {why:tx(w),more:w?(w.getAttribute('data-more')||''):'',pending:w?w.getAttribute('data-pending')==='1':null,move:tx(m),ply:c?+c.getAttribute('data-ply'):null,plies:rv&&rv.plies?rv.plies.length:null,path:rv&&rv.engine?rv.engine.path:null,
    best:[...document.querySelectorAll('[data-ct="rev-bestline"]')].filter(e=>e.getBoundingClientRect().height>0).map(tx).join(' '),eng:c?c.getAttribute('data-eng'):null,card:!!vis('rev-line-close'),
    green:[...document.querySelectorAll('svg *')].filter(e=>/^(#5bd16a|rgb\(91, 209, 106\))$/i.test(e.getAttribute('fill')||e.getAttribute('stroke')||'')&&e.getBoundingClientRect().width>1).length,
    own:(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0],q=rv&&c?rv.positions[+c.getAttribute('data-ply')]:null;if(!g||!q)return null;
      const o=[...g.children].slice(0,64).map(k=>k.querySelector('img')?'x':'.').join(''),w=q.board.flat().map(x=>x?'x':'.').join('');return o===w||o===w.split('').reverse().join('');})(),
    names:[nm('pbar-top'),nm('pbar-bottom')].filter(Boolean).sort().join('+'),wait:[...document.querySelectorAll('[data-ct="ana-wait"]')].some(e=>e.getBoundingClientRect().width>0),t:Math.round(performance.now())};};
const say=(b)=>b.page.evaluate(SAY);
const until=async(b,ok,ms,step)=>{const t0=Date.now();for(;;){const r=await say(b);if(ok(r))return {ok:true,r,ms:Date.now()-t0};if(Date.now()-t0>ms)return {ok:false,r,ms:Date.now()-t0};await b.settle(step||250);}};
// A's second sentence: 'If 9.cxd4, ...' - the taker's move by its square, as the sentence prints it
const A_TAKER=(()=>{try{const t=E.sacTaker(RA.positions[AT-1],RA.plies[AT-1].move);return t&&t.san?String(t.san).replace(/[+#]$/,''):null;}catch(e){return null;}})();
const NUM='(?:\\d+)?(?:\\.{1,3}|\u2026)? ?';   // a move as a sentence numbers it: '9.cxd4', '22...Qxh4', '...Qxh4', or bare
const hasLineOfA=(s)=>!!A_TAKER&&new RegExp('\\bIf '+NUM+A_TAKER.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b').test(String(s||''));
// every move a sentence names after 'If': is it one the side to move can play in B after its ply 16? (this gate's own reading of the rules)
const B_AFTER=RB.positions[AT]||null;const B_LEGAL=B_AFTER?new Set(E.getLegal(B_AFTER).map(m=>sanOf(B_AFTER,m))):new Set();
const ifMoves=(s)=>{const out=[];const re=new RegExp('\\bIf '+NUM+'([KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?|O-O(?:-O)?)','g');let m;while((m=re.exec(String(s||''))))out.push(m[1]);return out;};
// B's sentence read four times over nine seconds: no line of A in it, no 'If' move that cannot be played there, and it is B's (its move line says ply 16 of 16)
async function readB(b,T,how){const reads=[];for(const wait of [300,1200,2500,5000]){await b.settle(wait);const r=await say(b);reads.push({at:r.t,why:r.why,more:r.more,ply:r.ply,plies:r.plies,move:r.move});}
  const z=reads[reads.length-1],span=reads.length?reads[reads.length-1].at-reads[0].at:0;const all=(r)=>String(r.why||'')+' '+String(r.more||'');
  L.say(reads.every(r=>r.ply===AT&&r.plies===RB.plies.length&&!!r.why)&&/(Great|Brilliant)(?![a-z])/.test(z.move||'')/* the count stands right behind the word: Great16/16 */&&span>=8000,T+'DENOMINATOR '+how+', B\'s move '+AT+' is on the board ('+(z.move||'').slice(0,40)+'), it has a sentence, and it is read four times over '+Math.round(span/100)/10+' s',reads.map(r=>[r.ply,r.plies,(r.why||'').slice(0,50)]));
  const stale=reads.filter(r=>hasLineOfA(all(r))),wrong=reads.map(r=>ifMoves(all(r)).filter(x=>!B_LEGAL.has(x))).filter(x=>x.length);
  L.say(reads.length===4&&!stale.length&&!wrong.length,T+how+', B\'s sentence carries no line of A (\'If '+A_TAKER+'\') and names no move after \'If\' that cannot be played there, at once and nine seconds on: "'+(z.why||'')+'"',{stale:stale.map(r=>r.why),wrong});
  return reads;}
async function lineOfA(b){await RV.goPly(b,AT);return until(b,r=>r.ply===AT&&hasLineOfA(r.why),25000,300);}
async function pasted(){const G='kunal761 ';RV.keepGradeOpen(true);
  const b=await L.launch({geo:'kunal761',name:'g557-pasted',store:{ct_pool:'3',ct_evalcache:CACHE()}});await b.open();
  try{
    // by steps
    await RV.importPgn(b,A_PGN,120000);await RV.startReview(b);const a1=await lineOfA(b);
    L.say(a1.ok&&a1.r.plies===RA.plies.length&&a1.r.path==='cache',G+'TC-RV83d DENOMINATOR A is open from its recorded numbers and its move '+AT+' has its second sentence after '+a1.ms+' ms: "'+(a1.r.why||'')+'"',{plies:a1.r.plies,path:a1.r.path});
    await RV.importPgn(b,B_PGN,120000);await RV.startReview(b);await RV.navTap(b,'First move').catch(()=>{});await b.settle(400);
    const walk=[];for(let k=0;k<AT+4;k++){const r=await say(b);walk.push(r.ply);if(r.ply>=AT)break;await b.page.locator('[aria-label="Next move"], [title="Next move"]').first().click({timeout:5000});await b.page.waitForTimeout(160);}
    const stepped=walk.length===AT+1&&walk.every((p,i)=>p===i);
    await RV.gradeSheet(b,true);   // the bubble with the sentence: the summary closed it, and stepping does not open it
    L.say(stepped,G+'TC-RV83b DENOMINATOR B is stepped through from its start, one move at a time, to move '+AT+' ('+walk.join(' ')+')',walk);
    await readB(b,G+'TC-RV83b ','reached by steps');
    // by a jump, and A's own line again in between
    await RV.importPgn(b,A_PGN,120000);await RV.startReview(b);const a2=await lineOfA(b);
    L.say(a2.ok,G+'TC-RV83d (must still) back on A after B, its move '+AT+' has its own second sentence again after '+a2.ms+' ms: "'+(a2.r.why||'')+'"',{ply:a2.r.ply});
    await RV.importPgn(b,B_PGN,120000);await RV.startReview(b);const before=await say(b);await RV.goPly(b,AT);const after=await say(b);
    L.say(before.ply!==AT&&after.ply===AT,G+'TC-RV83c DENOMINATOR B is opened again and its move '+AT+' reached in one jump (from '+before.ply+')',{from:before.ply,to:after.ply});
    await readB(b,G+'TC-RV83c ','reached by a jump');
  }catch(e){L.say(false,G+'TC-RV83 the pasted walk stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,G+'TC-RV83 pasted: zero app errors',b.errs.slice(0,3));await b.close();}
// ── what he opened in one game, in the next ─────────────────────────────────────────────────────────────────────────────────────────────────────────
const K1='g4-club-b',K2='g5-long-endgame',KP=21;
async function opened(){const G='kunal761 ';RV.keepGradeOpen(false);
  const b=await L.launch({geo:'kunal761',name:'g557-opened',store:{ct_pool:'3',ct_evalcache:AG.cache([K1,K2])}});await b.open();
  const cards=()=>b.page.waitForFunction(()=>document.querySelectorAll('[data-ct="rev-line-card"][role="button"]').length>=2,null,{timeout:20000}).catch(()=>{});const better=()=>b.page.evaluate((p)=>{const a=window.__ctReview&&window.__ctReview.analysis[p-1];return !!(a&&a.bestMove);},KP);
  try{
    await RV.importPgn(b,AG.pgn(K1),120000);await RV.startReview(b);await RV.goPly(b,KP);await RV.gradeSheet(b,true);await b.settle(300);const a0=await say(b);await RV.gradeTap(b,'rev-best',300);const a1=await until(b,r=>r.green>0&&r.own===true,25000,300);
    L.say(a0.green===0&&a1.ok&&a1.r.eng==='1'&&a1.r.ply===KP,G+'TC-RV83f DENOMINATOR Best tapped at half move '+KP+' of the first game ('+String(a0.move||'').slice(0,24)+'): its line has played, its arrow and the engine\'s line are there ('+a1.r.green+', '+a1.r.eng+')',{ply:a1.r.ply,green:a1.r.green,eng:a1.r.eng});
    await RV.importPgn(b,AG.pgn(K2),120000);await RV.startReview(b);await RV.goPly(b,KP);await b.settle(500);const b1=await say(b),bm=await better();
    L.say(bm&&b1.ply===KP&&b1.own===true&&b1.green===0&&b1.eng==='0'&&!b1.best,G+'TC-RV83f the next game at the same half move, which has a better one too: no green arrow ('+b1.green+'), no engine\'s line ('+b1.eng+')',{ply:b1.ply,bm,best:b1.best});
    await RV.navTap(b,'First move').catch(()=>{});await b.settle(300);await cards();await b.page.locator('[data-ct="rev-line-card"][role="button"]').first().click();await b.settle(250);await b.page.locator('[data-ct="rev-line-next"]').first().click();await b.settle(300);const c1=await say(b);
    await RV.importPgn(b,AG.pgn(K1),120000);await RV.startReview(b);await b.settle(500);const c2=await say(b);
    L.say(c1.ply===0&&c1.card&&c1.own===false&&c2.ply===0&&!c2.card&&c2.own===true,G+'TC-RV83g a best move opened at the start position and stepped into (a card '+(c1.card?'open':'NOT open')+'), then the other game: it opens on its own start position with '+(c2.card?'A CARD OPEN':'no card open'),{c1:[c1.ply,c1.card,c1.own],c2:[c2.ply,c2.card,c2.own]});
  }catch(e){L.say(false,G+'TC-RV83 the walk over what he opened stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,G+'TC-RV83 opened: zero app errors',b.errs.slice(0,3));await b.close();RV.keepGradeOpen(true);}
// ── two games in progress, and a swipe (the stand-in for chess.com and the touch are gate 427's) ────────────────────────────────────────────────────────────────────────────────
const LIVE={A:{id:9557,w:'gatefriend',b:'Stranger99',last:1796900300,sans:RA.plies.map(p=>p.san)},B:{id:9558,w:'gatefriend',b:'Rookroller',last:1796900200,sans:RB.plies.map(p=>p.san)}};
const pgnOf=(g)=>{let s='';g.sans.forEach((x,i)=>{if(i%2===0)s+=(i/2+1)+'. ';s+=x+' ';});return ['[Event "Let\'s Play!"]','[Site "Chess.com"]','[Date "2026.12.20"]','[Round "-"]','[White "'+g.w+'"]','[Black "'+g.b+'"]','[Result "*"]','[TimeControl "1/86400"]','',s+'*'].join('\n');};
const gameOf=(g)=>({url:'https://www.chess.com/game/daily/'+g.id,move_by:1797000000,pgn:pgnOf(g),time_control:'1/86400',last_activity:g.last,rated:true,turn:g.sans.length%2?'black':'white',start_time:1796500000,time_class:'daily',rules:'chess',white:'https://api.chess.com/pub/player/'+g.w.toLowerCase(),black:'https://api.chess.com/pub/player/'+g.b.toLowerCase()});
const stub=async(b)=>{await b.ctx.route(/chess\.com/,async(route)=>{const u=route.request().url();const j=(o,st)=>route.fulfill({status:st||200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
  if(/\/games\/archives$/.test(u))return j({archives:[]});if(/\/pub\/player\/gatefriend\/games$/.test(u))return j({games:[gameOf(LIVE.A),gameOf(LIVE.B)]});if(/\/pub\/player\/[^/]+\/games$/.test(u))return j({games:[]});return j({},404);});};
const touch=async(b,cdp,x0,y0,x1,y1)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y:y0}]});for(let i=1;i<=12;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x0+(x1-x0)*(i/12),y:y0+(y1-y0)*(i/12)}]});await b.page.waitForTimeout(16);}await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
const boardOf=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&!d.closest('[data-ct="ana-wait"]')&&d.getBoundingClientRect().width>0).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const r=g.getBoundingClientRect();return {l:r.left,t:r.top,w:r.width,h:r.height};});
const NAMES={A:['Stranger99','gatefriend'].sort().join('+'),B:['Rookroller','gatefriend'].sort().join('+')};
async function swiped(){const G='kunal761 ';RV.keepGradeOpen(true);
  const b=await L.launch({geo:'kunal761',name:'g557-swipe',store:{ct_ccuser:'gateme',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:gatefriend'],ct_acctmine:{'cc:gatefriend':false},ct_acctasked:{'cc:gatefriend':1},ct_acctgames:{'cc:gatefriend':[]},ct_pool:'3',ct_bril_reset_v1:'1',ct_live_review:'1',ct_evalcache:CACHE()}});
  await stub(b);await b.open();
  try{await b.tile('Review');const cdp=await b.page.context().newCDPSession(b.page);
    const rows=async()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="live-names"]')].filter(e=>e.getBoundingClientRect().width>0).map(e=>(e.textContent||'').trim()));
    let rw=[];for(let t=0;t<20000&&rw.length<2;t+=300){rw=await rows();if(rw.length<2)await b.settle(300);}
    const el=b.page.locator('button,[role="button"]',{hasText:/gatefriend vs Stranger99/}).first();await el.scrollIntoViewIfNeeded();await el.click({timeout:5000});
    const o=await until(b,r=>r.names===NAMES.A&&r.plies===RA.plies.length&&!r.wait&&r.ply!=null,150000,500);await b.settle(1200);
    const a1=o.ok?await lineOfA(b):{ok:false,r:o.r,ms:0};
    L.say(rw.length===2&&o.ok&&a1.ok,G+'TC-RV83e DENOMINATOR two games in progress are listed ('+rw.join(' | ')+'), A is open ('+o.r.names+', '+o.r.plies+' plies) and its move '+AT+' has its second sentence after '+a1.ms+' ms: "'+(a1.r&&a1.r.why||'')+'"',{rows:rw,open:o.ok,path:o.r.path});
    let pw=null;if(a1.ok){await RV.gradeSheet(b,true);await RV.gradeTap(b,'rev-playout',200).catch(e=>L.note(G+String(e).slice(0,140)));pw=await until(b,r=>/^Played out: \S/.test(r.best||''),15000,250);}
    if(o.ok&&a1.ok){const bd=await boardOf(b);const y=bd.t+bd.h*0.5+3;await touch(b,cdp,bd.l+bd.w*0.75,y,bd.l+bd.w*0.25,y);
      const sw=await until(b,r=>r.names===NAMES.B&&r.plies===RB.plies.length&&!r.wait&&r.ply!=null,150000,60);await RV.gradeSheet(b,true);const r0=await say(b);
      L.say(sw.ok&&r0.ply===AT,G+'TC-RV83e DENOMINATOR a swipe across the board goes to B ('+sw.r.names+', '+sw.r.plies+' plies), which opens at its last move, '+r0.ply,{ply:r0.ply,ms:sw.ms});
      L.say(!!pw&&pw.ok&&sw.ok&&r0.ply===AT&&!r0.best&&r0.eng==='0'&&r0.own===true,G+'TC-RV83h A\'s move was played out ("'+String(pw&&pw.r.best||'').slice(0,40)+'"), and under B\'s move there is '+(r0.best?'"'+r0.best.slice(0,40)+'"':'nothing of it')+', on its own position',{best:r0.best,eng:r0.eng,own:r0.own});
      if(sw.ok)await readB(b,G+'TC-RV83e ','reached by a swipe from A');}
  }catch(e){L.say(false,G+'TC-RV83e the swipe walk stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,G+'TC-RV83 swipe: zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{
  if(runs('unit'))unit();
  if(runs('pasted'))await pasted();
  if(runs('opened'))await opened();
  if(runs('swipe'))await swiped();
},'557-a-review-line-never-comes-from-the-game-before');
